import { createApp } from 'vue';
import App from './App.vue';
import XdxdUtils from './index';

const app = createApp(App);

// 使用插件
app.use(XdxdUtils);

app.mount('#app');