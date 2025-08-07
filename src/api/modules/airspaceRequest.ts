// import router from '@/router'
import axios from "axios";
const instance = axios.create({
  baseURL: "airspace",
  timeout: 8000,
});

// 添加请求拦截器
instance.interceptors.request.use(
  function (config: any) {
    return config;
  },
  function (err: any) {
    // 对请求错误做些什么
    return Promise.reject(err);
  }
);

// 添加响应拦截器
instance.interceptors.response.use(
  function (res: { data: { code: number } }): any {
    // 请求成功直接返回，且拔掉了一层
    if (res.data.code == 200) {
      return res.data;
    }
    //请求失败提示
    // ElMessage.error(res.data.message || '请求失败')
    //为了await后面得代码不继续执行了
    return Promise.reject(res.data);
  },
  function (err: any) {
    // ElMessage.error(err.response.data.message || '网络错误')
    return Promise.reject(err);
  }
);
export default instance;
