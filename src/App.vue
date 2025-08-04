<template>
  <div class="app-container">
    <h1>XDXD Utils 示例</h1>
    
    <section>
      <h2>组件示例</h2>
      <div class="component-demo">
        <h3>按钮组件</h3>
        <div class="button-group">
          <XButton>默认按钮</XButton>
          <XButton type="primary">主要按钮</XButton>
          <XButton type="success">成功按钮</XButton>
          <XButton type="warning">警告按钮</XButton>
          <XButton type="danger">危险按钮</XButton>
        </div>
        
        <h3>卡片组件</h3>
        <XCard title="卡片标题">
          <p>这是一个卡片内容示例</p>
        </XCard>
      </div>
    </section>
    
    <section>
      <h2>Hooks示例</h2>
      <div class="hooks-demo">
        <div class="hook-item">
          <h3>useCountdown</h3>
          <p>倒计时: {{ formattedTime }}</p>
          <div class="button-group">
            <XButton type="primary" @click="startCountdown">开始</XButton>
            <XButton @click="stopCountdown">暂停</XButton>
            <XButton @click="resetCountdown">重置</XButton>
          </div>
        </div>
        
        <div class="hook-item">
          <h3>useWindowSize</h3>
          <p>窗口宽度: {{ windowSize.width }}px</p>
          <p>窗口高度: {{ windowSize.height }}px</p>
        </div>
      </div>
    </section>
    
    <section>
      <h2>工具函数示例</h2>
      <div class="utils-demo">
        <div class="util-item">
          <h3>formatDate</h3>
          <p>当前日期: {{ currentDate }}</p>
        </div>
        
        <div class="util-item">
          <h3>random</h3>
          <p>随机数(1-100): {{ randomNumber }}</p>
          <XButton @click="generateRandom">生成新随机数</XButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
// 在开发环境中使用相对路径导入
import { XButton, XCard } from './components';
import { useCountdown, useWindowSize } from './hooks';
import { formatDate, random } from './utils';

// 注释：实际用户使用时应该按照以下方式导入
// import { XButton, XCard } from 'xdxd-utils/components';
// import { useCountdown, useWindowSize } from 'xdxd-utils/hooks';
// import { utils } from 'xdxd-utils';
// const { formatDate, random } = utils;

// useCountdown示例
const { formattedTime, start: startCountdown, stop: stopCountdown, reset: resetCountdown } = useCountdown(60);

// useWindowSize示例
const windowSize = useWindowSize();

// formatDate示例
const currentDate = ref(formatDate(new Date()));

// random示例
const randomNumber = ref(random(1, 100));
const generateRandom = () => {
  randomNumber.value = random(1, 100);
};

// 每秒更新当前时间
onMounted(() => {
  setInterval(() => {
    currentDate.value = formatDate(new Date());
  }, 1000);
});
</script>

<style scoped>
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

section {
  margin-bottom: 30px;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 8px;
}

h1 {
  text-align: center;
  margin-bottom: 30px;
}

h2 {
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.hook-item, .util-item {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 6px;
}

/* 简单的组件样式 */
:deep(.x-button) {
  padding: 8px 16px;
  border-radius: 4px;
  border: 1px solid #ddd;
  cursor: pointer;
  transition: all 0.3s;
}

:deep(.x-button--default) {
  background-color: #fff;
  color: #333;
}

:deep(.x-button--primary) {
  background-color: #409eff;
  color: #fff;
  border-color: #409eff;
}

:deep(.x-button--success) {
  background-color: #67c23a;
  color: #fff;
  border-color: #67c23a;
}

:deep(.x-button--warning) {
  background-color: #e6a23c;
  color: #fff;
  border-color: #e6a23c;
}

:deep(.x-button--danger) {
  background-color: #f56c6c;
  color: #fff;
  border-color: #f56c6c;
}

:deep(.x-card) {
  border-radius: 4px;
  border: 1px solid #ebeef5;
  background-color: #fff;
  overflow: hidden;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

:deep(.x-card__header) {
  padding: 18px 20px;
  border-bottom: 1px solid #ebeef5;
  box-sizing: border-box;
  font-weight: bold;
}

:deep(.x-card__body) {
  padding: 20px;
}
</style>