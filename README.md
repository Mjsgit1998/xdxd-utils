# xdxd-utils

一个Vue3插件，提供常用的前端工具方法和hooks。

## 安装

```bash
npm install xdxd-utils
# 或
yarn add xdxd-utils
# 或
pnpm add xdxd-utils
```

## 使用方法

### 全局引入

```js
import { createApp } from 'vue'
import App from './App.vue'
import XdxdUtils from 'xdxd-utils'

const app = createApp(App)
app.use(XdxdUtils)
app.mount('#app')
```

### 按需引入

```js
import { utils, hooks } from 'xdxd-utils'

// 使用工具函数
const formattedDate = utils.formatDate(new Date(), 'YYYY-MM-DD')

// 在组件中使用hooks
import { useLocalStorage, useWindowSize } from 'xdxd-utils/hooks'

export default {
  setup() {
    const [theme, setTheme] = useLocalStorage('theme', 'light')
    const windowSize = useWindowSize()
    
    return {
      theme,
      setTheme,
      windowSize
    }
  }
}
```

## 使用示例

### 工具函数示例

```js
import { utils } from 'xdxd-utils'

// 日期时间处理
const formattedDate = utils.formatDate(new Date(), 'YYYY-MM-DD HH:mm:ss')
const timeAgo = utils.getRelativeTime('2023-01-01')
const daysBetween = utils.getDateDiff('2023-01-01', '2023-01-10', 'days')

// 字符串处理
const truncated = utils.truncateString('这是一段很长的文本', 5)
const camelCase = utils.changeCase('hello-world', 'camelCase') // helloWorld
const randomStr = utils.randomString(8, { upper: true, numbers: true })

// 数组操作
const users = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob', role: 'user' },
  { id: 3, name: 'Charlie', role: 'user' }
]
const uniqueUsers = utils.uniqueArray(users, 'role')
const groupedUsers = utils.groupBy(users, 'role')
const sortedUsers = utils.sortArray(users, 'name')

// 颜色处理
const hexColor = utils.rgbToHex(255, 0, 0) // #ff0000
const rgbColor = utils.hexToRgb('#00ff00') // { r: 0, g: 255, b: 0 }
const randomColor = utils.randomColor() // 随机十六进制颜色

// 数据验证
const isEmail = utils.isValidEmail('test@example.com')
const isPhone = utils.isValidPhone('13800138000')
```

### Hooks示例

```js
import { ref } from 'vue'
import {
  useFetch,
  useScroll,
  useClipboard,
  useVModel,
  useHistory
} from 'xdxd-utils/hooks'

export default {
  props: {
    modelValue: String
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    // 网络请求
    const { data, loading, error, fetchData } = useFetch('https://api.example.com/data')
    fetchData()
    
    // 滚动监听
    const { scrollY, isScrollingDown, scrollToTop } = useScroll()
    
    // 剪贴板操作
    const { copy, copied } = useClipboard()
    const copyText = () => copy('要复制的文本')
    
    // 双向绑定
    const inputValue = useVModel(props, emit, 'modelValue')
    
    // 历史记录
    const content = ref('初始内容')
    const { addToHistory, undo, redo, canUndo, canRedo } = useHistory(content.value)
    
    const updateContent = (newContent) => {
      content.value = newContent
      addToHistory(newContent)
    }
    
    return {
      data,
      loading,
      scrollY,
      isScrollingDown,
      scrollToTop,
      copyText,
      copied,
      inputValue,
      content,
      updateContent,
      undo,
      redo,
      canUndo,
      canRedo
    }
  }
}
```

## 功能列表

### 工具函数

#### 日期时间处理
- `formatDate`: 日期格式化
- `getRelativeTime`: 获取相对时间描述（如"刚刚"、"5分钟前"等）
- `getDateDiff`: 计算两个日期之间的差值

#### 基础工具
- `deepClone`: 深拷贝对象
- `debounce`: 防抖函数
- `throttle`: 节流函数
- `isEmpty`: 检查对象是否为空

#### URL处理
- `getUrlParams`: 获取URL参数
- `objectToQueryString`: 对象转查询字符串
- `isValidUrl`: 验证URL格式

#### 字符串处理
- `truncateString`: 截断字符串并添加省略号
- `changeCase`: 转换字符串大小写（支持多种格式）
- `randomString`: 生成随机字符串

#### 数组操作
- `uniqueArray`: 数组去重（支持对象数组）
- `groupBy`: 数组分组
- `sortArray`: 数组排序
- `random`: 生成指定范围内的随机数

#### 颜色处理
- `rgbToHex`: RGB颜色转十六进制
- `hexToRgb`: 十六进制颜色转RGB
- `randomColor`: 生成随机颜色

#### 数据验证
- `isValidEmail`: 验证邮箱格式
- `isValidPhone`: 验证手机号格式（中国大陆）
- `isValidUrl`: 验证URL格式
- `isValidIdCard`: 验证身份证号（中国大陆）

### Hooks

#### 状态管理
- `useLocalStorage`: 本地存储Hook
- `useAsync`: 异步操作状态管理Hook
- `useForm`: 表单验证Hook
- `useVModel`: 双向数据绑定Hook
- `useDebouncedValue`: 防抖值Hook
- `useHistory`: 历史记录Hook

#### UI交互
- `useWindowSize`: 窗口尺寸响应式Hook
- `useCountdown`: 倒计时Hook
- `useScroll`: 滚动监听Hook
- `useClipboard`: 剪贴板操作Hook
- `useKeyboard`: 键盘事件监听Hook
- `useIntersectionObserver`: 元素可见性监听Hook
- `useMediaQuery`: 媒体查询Hook

#### 网络请求
- `useFetch`: 网络请求Hook

### 组件

- `XButton`: 按钮组件
- `XCard`: 卡片组件

## 开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build
```

## 许可证

MIT