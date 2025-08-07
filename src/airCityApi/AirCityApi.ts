import { usePlayerStore } from "@/stores";
import axios from "axios";
class AirCityInit {
  constructor() {}

  init(divId: any, iid: any) {
    const apiOptions = {
      onReady: this.onReady,
      onApiVersion: () => {},
      useColorLog: true, //仅用于SDK测试页面，二次开发请设置为false
    };

    const options = {
      domId: divId, //HTML元素ID（它将作为要创建的Video标签的父元素），如果未设置此参数，则不传输视频流，只进行API调用
      iid: iid, //云渲染实例的ID
      apiOptions: apiOptions, //用于指定DigitalTwinAPI的初始化选项
      reset: false, //指定是否重置实例。如果设置reset为true，每次连接（包括刷新）都会得到一个全新的实例
      keyEventTarget: "video", //默认值为'video'，设置键盘交互事件，可选的值：'document'、'video' 、'none'
      useBuiltinCursors: true, //默认值为true，是否使用内置光标。
      urlExtraInfo: {
        //可以在WebSocket URL后面附加其他信息（例如认证信息等）（如果不需要，直接去掉此属性即可）
        //_ip: '192.168.1.4',
        //_token: 'AAABBBCCC'
      },
      ui: {
        startupInfo: true, //默认值为true，初始化过程中是否显示详细信息（如果不需要，直接去掉此属性即可）
        statusIndicator: true, //默认值为true，左上角闪烁的状态指示灯，可以从不同的颜色看出当前的状态
        statusButton: true, //默认值为false，是否在左下角显示信息按钮（如果不需要，直接去掉此属性即可）
        fullscreenButton: true, //默认值为false，是否在右下角显示全屏按钮（如果不需要，直接去掉此属性即可）
        homeButton: true, //默认值为false，是否在左下角显示“回到初始位置”按钮（如果不需要，直接去掉此属性即可）
        taskListBar: 1, //默认值为1，是否在下方显示“任务队列（API调用队列）”信息（0: 永不显示；1: 执行比较耗时的操作时显示；2: 一直显示）
        debugEventsPanel: false, //是否显示事件详细信息（仅用于调试）
        campass: false, //是否显示指北针，如果设置为true就显示，如果设置为false就隐藏，如果没有设置，就保持原状。
        mainUI: false, //是否显示Cloud工具栏，如果设置为true就显示，如果设置为false就隐藏，如果没有设置，就保持原状。
      },
    };

    new DigitalTwinPlayer(HostConfig.Player, options).getAPI();
  }

  async onReady() {
    await __g.reset(1 | 4);
    await __g.settings.setCampassVisible(false);
    await __g.misc.setMainUIVisibility(false);

    const { data: getCountyData }: any = await axios.get(
      "src/data/上海城区_行政边界.geojson"
    );
    const LayerIdObj = {
      polyline: [],
      polygon3d: [],
      polygon: [],
    };
    // 创建数组存放polygon id
    let polygonList: {
      id: string;
      coordinates: any;
      coordinateType: number; //坐标系类型，取值范围：0为Projection类型，1为WGS84类型，2为火星坐标系(GCJ02)，3为百度坐标系(BD09)，默认值：0
      range: number[]; //可视范围：[近裁距离, 远裁距离]，取值范围: [任意负值, 任意正值]
      color: number[]; //多边形的填充颜色
      intensity: number; //亮度
      style: number; //单色 请参照API开发文档选取枚举
      depthTest: boolean; //是否做深度检测 开启后会被地形高度遮挡
      priority: number; //显示优先级 值越大显示越靠上
    }[] = [];

    // 遍历县级数据
    getCountyData.features.forEach(
      (item: { geometry: { coordinates: any[][] } }, index: string) => {
        const coordinates = item.geometry.coordinates[0][0];
        const city_polygon_id = "city_polygon_" + index;
        LayerIdObj.polygon.push(city_polygon_id);

        const city_polygon = {
          id: city_polygon_id,
          coordinates: coordinates.map((coord: any[]) => [coord[0], coord[1]]),
          coordinateType: 0, //坐标系类型，取值范围：0为Projection类型，1为WGS84类型，2为火星坐标系(GCJ02)，3为百度坐标系(BD09)，默认值：0
          range: [1, 10000000], //可视范围：[近裁距离, 远裁距离]，取值范围: [任意负值, 任意正值]
          color: [5 / 255, 50 / 255, 74 / 255, 0.8], //多边形的填充颜色
          intensity: 20, //亮度
          style: 0, //单色 请参照API开发文档选取枚举
          depthTest: false, //是否做深度检测 开启后会被地形高度遮挡
          priority: 1, //显示优先级 值越大显示越靠上
        };
        polygonList.push(city_polygon);
      }
    );
    // 进行添加polygon
    await fdapi.polygon.add(polygonList);

    // const border_coordinates =
    //   getCountyData.features[0].geometry.coordinates[0][0];
    // const city_border = {
    //   id: "city_border", //折线唯一标识id
    //   coordinates: border_coordinates.map((coord) => [coord[0], coord[1]]),
    //   coordinateType: 0, //坐标系类型，取值范围：0为Projection类型，1为WGS84类型，2为火星坐标系(GCJ02)，3为百度坐标系(BD09)，默认值：0
    //   range: [1, 10000000], //可视范围：[近裁距离, 远裁距离]，取值范围: [任意负值, 任意正值]
    //   color: [1, 1, 1, 1], //折线颜色
    //   thickness: 300, //折线宽度
    //   intensity: 10, //亮度
    //   flowRate: 0.1, //流速
    //   shape: 0, //折线类型 0：直线， 1：曲线
    //   depthTest: false, //是否做深度检测 开启后会被地形高度遮挡
    //   style: 4, //折线样式 参考样式枚举：PolylineStyle
    //   tiling: 0.5, //材质贴图平铺比例
    // };
    // await fdapi.polyline.add(city_border);
    usePlayerStore.IsOnReady = true;
  }
}

export default AirCityInit;
