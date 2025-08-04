import type { App } from 'vue';

// 导入工具函数
import * as utils from './utils';

// 导入hooks
import * as hooks from './hooks';

// 导入组件
import * as components from './components';

// 插件安装函数
const install = (app: App): void => {
  // 注册全局组件
  Object.entries(components).forEach(([name, component]) => {
    app.component(name, component);
  });

  // 添加全局属性
  app.config.globalProperties.$xdxdUtils = {
    ...utils
  };
};

// 导出插件
export default { install };

// 导出工具函数和hooks，方便按需引入
export { utils, hooks, components };

// 注意：为了支持子路径导入，如 import { XButton } from 'xdxd-utils/components'
// 需要在package.json中配置exports字段，而不是在这里重复导出