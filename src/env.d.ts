/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 全局属性扩展
import * as utils from './utils';

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $xdxdUtils: typeof utils;
  }
}