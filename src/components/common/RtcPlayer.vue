<script setup>
import { ref, onMounted } from "vue";
import AirCityInit from "@/airCityApi/AirCityApi.ts";
const airCityInit = new AirCityInit();
onMounted(() => {
  airCityInit.init("myPlayer", HostConfig.InstanceId);
});
</script>
<template>
  <div id="myPlayer" class="player"></div>
</template>
<style scoped lang="scss">
.player {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
