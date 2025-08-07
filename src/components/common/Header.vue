<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
const requireImg = (imgPath) => {
  return new URL(`../assets/images/${imgPath}`, import.meta.url).href;
};

// const playerStore = usePlayerStore();

//天气类型
const WeatherType = ref([
  {
    name: "晴天",
    icon: requireImg("tool/晴天.png"),
  },
  {
    name: "多云",
    icon: requireImg("tool/阴天.png"),
  },
  {
    name: "小雨",
    icon: requireImg("tool/小雨.png"),
  },
  {
    name: "小雪",
    icon: requireImg("tool/小雪.png"),
  },
  {
    name: "晴转多云",
    icon: requireImg("tool/晴转多云.png"),
  },
  {
    name: "阴",
    icon: requireImg("tool/阴天.png"),
  },
  {
    name: "中雨",
    icon: requireImg("tool/中雨.png"),
  },
  {
    name: "中雪",
    icon: requireImg("tool/中雪.png"),
  },
  {
    name: "小雪转晴",
    icon: requireImg("tool/小雪转晴.png"),
  },
  {
    name: "小雨转晴",
    icon: requireImg("tool/小雨转晴.png"),
  },
  {
    name: "大雨",
    icon: requireImg("tool/大雨.png"),
  },
  {
    name: "大雪",
    icon: requireImg("tool/大雪.png"),
  },
  {
    name: "雾",
    icon: requireImg("tool/雾.png"),
  },
  {
    name: "霾",
    icon: requireImg("tool/雾霾.png"),
  },
  {
    name: "暴雨",
    icon: requireImg("tool/暴雨.png"),
  },
  {
    name: "暴雪",
    icon: requireImg("tool/暴雪.png"),
  },
]);
</script>
<template>
  <div class="header">
    <p class="logo" @click="reset">
      <img src="@img/header/logo3.png" />
    </p>
    <div class="left">
      <p>
        <span>{{ curTime }}</span>
        <span>{{ curDate }}</span>
      </p>
      <p>
        <!-- <span><img :src="getUrl()" /></span> -->
        <span>{{ WeatherData?.now?.text }}</span>
        <!-- <span>&nbsp;{{ WeatherData?.now?.temp }}°C&nbsp;</span>
        <span>&nbsp;风向：{{ WeatherData?.now?.windDir }}&nbsp;</span>
        <span>&nbsp;风力：{{ WeatherData?.now?.windScale }}级&nbsp;</span> -->
        <span>&nbsp;20°C&nbsp;</span>
        <span>&nbsp;风向：北风&nbsp;</span>
        <span>&nbsp;风力：3级&nbsp;</span>
      </p>
    </div>
    <div class="right">
      <p @click="UIClick">
        <el-tooltip
          class="box-item"
          effect="dark"
          content="UI显隐"
          placement="bottom"
        >
          <img
            class="active"
            src="@img/header/tool_icon01_active.png"
            v-if="!UIShow"
          />
          <img class="normal" src="@img/header/tool_icon01.png" v-else />
        </el-tooltip>
      </p>
      <p @click="eleMapClick">
        <el-tooltip
          class="box-item"
          effect="dark"
          content="加载vtpk"
          placement="bottom"
        >
          <img
            class="active"
            src="@img/header/tool_icon02_active.png"
            v-if="eleMap"
          />
          <img class="normal" src="@img/header/tool_icon02.png" v-else />
        </el-tooltip>
      </p>
      <p @click="LayerTreeClick">
        <el-tooltip
          class="box-item"
          effect="dark"
          content="图层树"
          placement="bottom"
        >
          <img
            class="active"
            src="@img/header/tool_icon03_active.png"
            v-if="LayerTreeShow"
          />
          <img class="normal" src="@img/header/tool_icon03.png" v-else />
        </el-tooltip>
      </p>
      <p @click="AnimationClick">
        <el-tooltip
          class="box-item"
          effect="dark"
          content="导览"
          placement="bottom"
        >
          <img
            class="active"
            src="@img/header/tool_icon04_active.png"
            v-if="AnimationShow"
          />
          <img class="normal" src="@img/header/tool_icon04.png" v-else />
        </el-tooltip>
      </p>
      <p @click="WeatherClick">
        <el-tooltip
          class="box-item"
          effect="dark"
          content="气象"
          placement="bottom"
        >
          <img
            class="active"
            src="@img/header/tool_icon05_active.png"
            v-if="WeatherShow"
          />
          <img class="normal" src="@img/header/tool_icon05.png" v-else />
        </el-tooltip>
      </p>
      <p>
        <el-tooltip
          class="box-item"
          effect="dark"
          content="头像"
          placement="bottom"
        >
          <img src="@img/header/avatar.png" />
        </el-tooltip>
      </p>
    </div>
  </div>
</template>
<style scoped lang="scss">
.header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 85px;
  z-index: 10;
  display: flex;
  align-items: center;
  padding: 0 35px 10px 10px;
  justify-content: space-between;
  background: linear-gradient(
    to bottom,
    rgba(23, 46, 75, 1) 0%,
    rgba(23, 46, 75, 0.5) 100%
  );

  &::after {
    position: absolute;
    content: "";
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url("@img/header/header_bg3.png") no-repeat center/cover;
  }

  .logo {
    z-index: 9;
    position: absolute;
    top: 18px;
    left: 50%;
    transform: translateX(-50%);

    img {
      height: 35px;
    }
  }

  .left {
    position: relative;
    z-index: 1;
    display: flex;

    p:first-child {
      position: relative;
      padding: 0 35px;
      display: flex;
      flex-direction: column;

      span:first-child {
        font-size: 18px;
        font-family: "DINAlternate";
      }

      span:last-child {
        font-size: 14px;
        color: #b4cfe1;
      }

      &::after {
        position: absolute;
        content: "";
        right: 0;
        top: 8px;
        width: 1px;
        height: 36px;
        background: linear-gradient(
          180deg,
          rgba(173, 225, 255, 0) 0%,
          rgba(173, 225, 255, 0) 1%,
          #ade1ff 48%,
          rgba(173, 225, 255, 0) 100%
        );
      }
    }

    p:last-child {
      display: flex;
      align-items: center;
      padding: 10px 20px 0;

      span:first-child {
        width: 30px;
        height: 28px;
        margin-bottom: 3px;
        margin-right: 5px;
        img {
          width: 100%;
          height: 100%;
        }
      }

      // span:last-child {
      //   margin-left: 5px;
      //   font-size: 18px;
      //   font-family: 'DINAlternate';
      // }
    }
  }

  .right {
    position: relative;
    z-index: 1;
    display: flex;
    align-items: flex-end;

    p {
      width: 43px;
      height: 33px;
      margin: 0 10px;
      cursor: pointer;

      &:last-child {
        width: 38px;
        height: 38px;
      }

      img {
        display: block;
        width: 100%;
      }

      .active {
        margin-top: -5px;
      }
    }
  }
}
</style>
