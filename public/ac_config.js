const HostConfig = {
 Player: '127.0.0.1:8085', //视频流IP地址
  Manager:"127.0.0.1:8085",
  // Player: '192.168.1.64:54031', //视频流IP地址
  // Player: '58.250.250.98:53053',
  // InstanceId: '', //访问的实例ID，如果为空会自动寻找空闲实例
  // PakPath: '@path:DTS_Library.pak', //资源路径
  // PakPathHxs: '@path:滑翔伞.pak', //滑翔伞路径
  // PakPathWrj: '@path:盐田低空.pak', //盐田低空无人机
  // pakPathQjd: '@path:Tools.pak',
  // pakPathLeida: '@path:ZhongHang.pak' //雷达
}

//mqtt连接地址
const MqttConfig = {
  brokerUrl: 'ws://159.75.176.172:8083/mqtt',
  Username: 'feiduweb',
  Password: 'FeIdUweb@@2000'
}

//风场路径
const vetorFieldFilePath =
  'C://Users//hxdre//Desktop//盐田风场//py//vectorField//output4547//UVW//20231001//p_vector_20231001.tif'
