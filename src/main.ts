import { createApp } from "vue";
import "./assets/css/common.scss";
import App from "./App.vue";
import pinia from "./stores/index.js";

const app = createApp(App);
app.use(pinia);
app.mount("#app");
