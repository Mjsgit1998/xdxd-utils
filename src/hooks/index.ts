import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue';
import type { Ref, ComputedRef } from 'vue';

/**
 * 使用localStorage存储数据的Hook
 * @param key 存储键名
 * @param initialValue 初始值
 * @returns 响应式数据和更新方法
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const getValue = (): T => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading localStorage key', error);
      return initialValue;
    }
  };
  
  const storedValue = ref<T>(getValue()) as Ref<T>;

  const setValue = (value: T) => {
    try {
      storedValue.value = value;
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error setting localStorage key', error);
    }
  };

  return [storedValue, setValue] as const;
}

/**
 * 窗口尺寸响应式Hook
 * @returns 窗口宽高的响应式对象
 */
export function useWindowSize() {
  const windowSize = reactive({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const updateSize = () => {
    windowSize.width = window.innerWidth;
    windowSize.height = window.innerHeight;
  };

  onMounted(() => {
    window.addEventListener('resize', updateSize);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateSize);
  });

  return windowSize;
}

/**
 * 倒计时Hook
 * @param seconds 倒计时秒数
 * @param onFinish 倒计时结束回调
 * @returns 倒计时状态和控制方法
 */
export function useCountdown(seconds: number, onFinish?: () => void) {
  const remainingTime = ref(seconds);
  const isActive = ref(false);
  let intervalId: ReturnType<typeof setInterval> | null = null;

  const start = () => {
    if (isActive.value) return;
    isActive.value = true;
    remainingTime.value = seconds;
    
    intervalId = setInterval(() => {
      remainingTime.value -= 1;
      
      if (remainingTime.value <= 0) {
        stop();
        if (onFinish) onFinish();
      }
    }, 1000);
  };

  const stop = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    isActive.value = false;
  };

  const reset = () => {
    stop();
    remainingTime.value = seconds;
  };

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId);
  });

  const formattedTime = computed(() => {
    const minutes = Math.floor(remainingTime.value / 60);
    const seconds = remainingTime.value % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  return {
    remainingTime,
    isActive,
    formattedTime,
    start,
    stop,
    reset
  };
}

/**
 * 异步操作状态管理Hook
 * @returns 异步操作状态和控制方法
 */
export function useAsync<T, E = Error>() {
  const data = ref<T | null>(null) as Ref<T | null>;
  const loading = ref(false);
  const error = ref<E | null>(null);

  const execute = async (promise: Promise<T>) => {
    loading.value = true;
    error.value = null;
    
    try {
      data.value = await promise;
      return data.value;
    } catch (e) {
      error.value = e as E;
      return null;
    } finally {
      loading.value = false;
    }
  };

  return {
    data,
    loading,
    error,
    execute
  };
}

/**
 * 表单验证Hook
 * @param initialValues 初始表单值
 * @param validationRules 验证规则
 * @returns 表单状态和验证方法
 */
export function useForm<T extends Record<string, any>>(
  initialValues: T,
  validationRules: Record<keyof T, (value: any) => string | null>
) {
  const values = reactive({ ...initialValues }) as T;
  const errors = reactive(Object.keys(initialValues).reduce((acc, key) => {
    acc[key] = null;
    return acc;
  }, {} as Record<string, string | null>));
  const touched = reactive(Object.keys(initialValues).reduce((acc, key) => {
    acc[key] = false;
    return acc;
  }, {} as Record<string, boolean>));

  const validateField = (name: keyof T) => {
    const rule = validationRules[name];
    if (rule) {
      errors[name as string] = rule(values[name]);
    }
    touched[name as string] = true;
  };

  const validateAll = () => {
    Object.keys(values).forEach(key => {
      validateField(key as keyof T);
    });
  };

  const isValid = computed(() => {
    return Object.values(errors).every(error => error === null);
  });

  const reset = () => {
    Object.keys(values).forEach(key => {
      values[key as keyof T] = initialValues[key as keyof T];
      errors[key] = null;
      touched[key] = false;
    });
  };

  // 监听值变化，自动验证已触摸的字段
  Object.keys(values).forEach(key => {
    watch(() => values[key as keyof T], () => {
      if (touched[key]) {
        validateField(key as keyof T);
      }
    });
  });

  return {
    values,
    errors,
    touched,
    validateField,
    validateAll,
    isValid,
    reset
  };
}

/**
 * 网络请求Hook
 * @param url 请求URL
 * @param options 请求选项
 * @returns 请求状态和控制方法
 */
export function useFetch<T>(url: string, options?: RequestInit) {
  const data = ref<T | null>(null) as Ref<T | null>;
  const loading = ref(false);
  const error = ref<Error | null>(null);
  const abortController = new AbortController();

  const fetchData = async (fetchOptions?: RequestInit) => {
    loading.value = true;
    error.value = null;
    
    try {
      const mergedOptions = { 
        ...options, 
        ...fetchOptions,
        signal: abortController.signal 
      };
      
      const response = await fetch(url, mergedOptions);
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      
      const result = await response.json();
      data.value = result;
      return result;
    } catch (e) {
      if ((e as Error).name !== 'AbortError') {
        error.value = e as Error;
      }
      return null;
    } finally {
      loading.value = false;
    }
  };

  const abort = () => {
    abortController.abort();
  };

  onUnmounted(() => {
    abort();
  });

  return {
    data,
    loading,
    error,
    fetchData,
    abort
  };
}

/**
 * 滚动监听Hook
 * @param target 监听的目标元素或选择器
 * @param options 监听选项
 * @returns 滚动状态
 */
export function useScroll(target?: string | HTMLElement | null, options?: {
  throttleDelay?: number;
  offsetTop?: number;
}) {
  const scrollY = ref(0);
  const scrollX = ref(0);
  const isScrolling = ref(false);
  const isScrollingUp = ref(false);
  const isScrollingDown = ref(false);
  const reachedTop = ref(true);
  const reachedBottom = ref(false);
  
  let lastScrollY = 0;
  let scrollTimeout: ReturnType<typeof setTimeout> | null = null;
  let targetElement: HTMLElement | Document | null = null;
  
  const handleScroll = () => {
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
    
    isScrolling.value = true;
    
    const currentScrollY = targetElement === document 
      ? window.scrollY 
      : (targetElement as HTMLElement).scrollTop;
    const currentScrollX = targetElement === document 
      ? window.scrollX 
      : (targetElement as HTMLElement).scrollLeft;
    
    scrollY.value = currentScrollY;
    scrollX.value = currentScrollX;
    
    isScrollingUp.value = currentScrollY < lastScrollY;
    isScrollingDown.value = currentScrollY > lastScrollY;
    
    const offsetTop = options?.offsetTop || 0;
    reachedTop.value = currentScrollY <= offsetTop;
    
    if (targetElement === document) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      reachedBottom.value = Math.abs(currentScrollY - maxScroll) < 5;
    } else if (targetElement) {
      const maxScroll = (targetElement as HTMLElement).scrollHeight - (targetElement as HTMLElement).clientHeight;
      reachedBottom.value = Math.abs(currentScrollY - maxScroll) < 5;
    }
    
    lastScrollY = currentScrollY;
    
    scrollTimeout = setTimeout(() => {
      isScrolling.value = false;
    }, 100);
  };
  
  const throttledScroll = options?.throttleDelay 
    ? throttle(handleScroll, options.throttleDelay) 
    : handleScroll;
  
  onMounted(() => {
    if (typeof target === 'string') {
      const el = document.querySelector(target);
      if (el instanceof HTMLElement) {
        targetElement = el;
      }
    } else if (target instanceof HTMLElement) {
      targetElement = target;
    } else {
      targetElement = document;
    }
    
    if (targetElement) {
      targetElement.addEventListener('scroll', throttledScroll as EventListener);
      // 初始化滚动位置
      handleScroll();
    }
  });
  
  onUnmounted(() => {
    if (targetElement) {
      targetElement.removeEventListener('scroll', throttledScroll as EventListener);
    }
    
    if (scrollTimeout) {
      clearTimeout(scrollTimeout);
    }
  });
  
  const scrollTo = (options: ScrollToOptions) => {
    if (!targetElement) return;
    
    if (targetElement === document) {
      window.scrollTo({
        behavior: 'smooth',
        ...options
      });
    } else {
      (targetElement as HTMLElement).scrollTo({
        behavior: 'smooth',
        ...options
      });
    }
  };
  
  const scrollToTop = () => {
    scrollTo({ top: 0 });
  };
  
  const scrollToBottom = () => {
    if (!targetElement) return;
    
    if (targetElement === document) {
      scrollTo({ top: document.documentElement.scrollHeight });
    } else {
      scrollTo({ top: (targetElement as HTMLElement).scrollHeight });
    }
  };
  
  return {
    scrollY,
    scrollX,
    isScrolling,
    isScrollingUp,
    isScrollingDown,
    reachedTop,
    reachedBottom,
    scrollTo,
    scrollToTop,
    scrollToBottom
  };
}

/**
 * 剪贴板操作Hook
 * @returns 剪贴板操作方法和状态
 */
export function useClipboard() {
  const copied = ref(false);
  const error = ref<Error | null>(null);
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  
  const copy = async (text: string) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      copied.value = false;
      error.value = null;
    }
    
    try {
      await navigator.clipboard.writeText(text);
      copied.value = true;
      
      timeoutId = setTimeout(() => {
        copied.value = false;
      }, 2000);
      
      return true;
    } catch (e) {
      error.value = e as Error;
      return false;
    }
  };
  
  const paste = async (): Promise<string> => {
    try {
      return await navigator.clipboard.readText();
    } catch (e) {
      error.value = e as Error;
      return '';
    }
  };
  
  onUnmounted(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  });
  
  return {
    copied,
    error,
    copy,
    paste
  };
}

/**
 * 键盘事件监听Hook
 * @param keyFilter 要监听的按键或组合键
 * @param handler 事件处理函数
 * @param options 监听选项
 */
export function useKeyboard(
  keyFilter: string | string[],
  handler: (event: KeyboardEvent) => void,
  options: {
    target?: 'document' | 'window' | HTMLElement;
    eventName?: 'keydown' | 'keyup' | 'keypress';
    modifiers?: {
      ctrl?: boolean;
      alt?: boolean;
      shift?: boolean;
      meta?: boolean;
    };
  } = {}
) {
  const {
    target = 'document',
    eventName = 'keydown',
    modifiers = {}
  } = options;
  
  const keysToWatch = Array.isArray(keyFilter) ? keyFilter : [keyFilter];
  
  const eventHandler = (event: KeyboardEvent) => {
    const key = event.key.toLowerCase();
    
    // 检查修饰键
    if (
      (modifiers.ctrl && !event.ctrlKey) ||
      (modifiers.alt && !event.altKey) ||
      (modifiers.shift && !event.shiftKey) ||
      (modifiers.meta && !event.metaKey)
    ) {
      return;
    }
    
    if (keysToWatch.includes(key) || keysToWatch.includes(event.code.toLowerCase())) {
      handler(event);
    }
  };
  
  onMounted(() => {
    let targetElement: Document | Window | HTMLElement;
    
    if (target === 'document') {
      targetElement = document;
    } else if (target === 'window') {
      targetElement = window;
    } else {
      targetElement = target;
    }
    
    targetElement.addEventListener(eventName, eventHandler as EventListener);
  });
  
  onUnmounted(() => {
    let targetElement: Document | Window | HTMLElement;
    
    if (target === 'document') {
      targetElement = document;
    } else if (target === 'window') {
      targetElement = window;
    } else {
      targetElement = target;
    }
    
    targetElement.removeEventListener(eventName, eventHandler as EventListener);
  });
}

/**
 * 元素可见性监听Hook
 * @param targetRef 目标元素引用
 * @param options IntersectionObserver选项
 * @returns 可见性状态
 */
export function useIntersectionObserver(
  targetRef: Ref<HTMLElement | null>,
  options: IntersectionObserverInit = {}
) {
  const isVisible = ref(false);
  const entry = ref<IntersectionObserverEntry | null>(null);
  let observer: IntersectionObserver | null = null;
  
  const stop = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  };
  
  const start = () => {
    if (targetRef.value) {
      stop();
      
      observer = new IntersectionObserver(([e]) => {
        isVisible.value = e.isIntersecting;
        entry.value = e;
      }, options);
      
      observer.observe(targetRef.value);
    }
  };
  
  onMounted(start);
  
  onUnmounted(stop);
  
  watch(
    () => targetRef.value,
    (newValue) => {
      if (newValue) {
        start();
      } else {
        stop();
      }
    }
  );
  
  return {
    isVisible,
    entry,
    stop
  };
}

/**
 * 媒体查询Hook
 * @param query 媒体查询字符串
 * @returns 是否匹配
 */
export function useMediaQuery(query: string) {
  const matches = ref(false);
  let mediaQuery: MediaQueryList | null = null;
  
  const update = () => {
    if (!window) return;
    
    if (!mediaQuery) {
      mediaQuery = window.matchMedia(query);
    }
    
    matches.value = mediaQuery.matches;
  };
  
  onMounted(() => {
    update();
    
    if (mediaQuery) {
      // 使用新的事件监听API或兼容旧API
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', update);
      } else if ('addListener' in mediaQuery) {
        // @ts-ignore - 兼容旧版浏览器
        mediaQuery.addListener(update);
      }
    }
  });
  
  onUnmounted(() => {
    if (mediaQuery) {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', update);
      } else if ('removeListener' in mediaQuery) {
        // @ts-ignore - 兼容旧版浏览器
        mediaQuery.removeListener(update);
      }
    }
  });
  
  return matches;
}

/**
 * 双向数据绑定Hook
 * @param props 组件属性
 * @param emit 事件发射函数
 * @param name 属性名称
 * @returns 可读写的计算属性
 */
export function useVModel<T, K extends string>(
  props: Record<K, T>,
  emit: (event: `update:${K}`, value: T) => void,
  name: K
): ComputedRef<T> {
  return computed({
    get() {
      return props[name];
    },
    set(value) {
      emit(`update:${name}`, value);
    }
  });
}

/**
 * 防抖值Hook
 * @param value 原始值
 * @param delay 延迟时间
 * @returns 防抖后的值
 */
export function useDebouncedValue<T>(value: Ref<T>, delay: number = 300) {
  const debouncedValue = ref(value.value) as Ref<T>;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;
  
  watch(
    value,
    (newValue) => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      timeoutId = setTimeout(() => {
        debouncedValue.value = newValue;
      }, delay);
    },
    { immediate: true }
  );
  
  onUnmounted(() => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  });
  
  return debouncedValue;
}

/**
 * 历史记录Hook
 * @param defaultValue 默认值
 * @param capacity 最大容量
 * @returns 历史记录操作方法
 */
export function useHistory<T>(defaultValue: T, capacity: number = 10) {
  const history = ref<T[]>([defaultValue]) as Ref<T[]>;
  const pointer = ref(0);
  
  const current = computed(() => history.value[pointer.value]);
  
  const canUndo = computed(() => pointer.value > 0);
  const canRedo = computed(() => pointer.value < history.value.length - 1);
  
  const addToHistory = (value: T) => {
    // 如果当前不是最新状态，则删除后面的历史记录
    if (pointer.value < history.value.length - 1) {
      history.value = history.value.slice(0, pointer.value + 1);
    }
    
    // 添加新的历史记录
    history.value.push(value);
    
    // 如果超出容量，则删除最早的历史记录
    if (history.value.length > capacity) {
      history.value.shift();
    } else {
      pointer.value++;
    }
  };
  
  const undo = () => {
    if (canUndo.value) {
      pointer.value--;
      return current.value;
    }
    return current.value;
  };
  
  const redo = () => {
    if (canRedo.value) {
      pointer.value++;
      return current.value;
    }
    return current.value;
  };
  
  const clear = () => {
    history.value = [defaultValue];
    pointer.value = 0;
  };
  
  return {
    current,
    history,
    pointer,
    canUndo,
    canRedo,
    addToHistory,
    undo,
    redo,
    clear
  };
}

// 辅助函数
function throttle(fn: Function, delay: number): Function {
  let lastTime = 0;
  
  return function(this: any, ...args: any[]) {
    const now = Date.now();
    
    if (now - lastTime >= delay) {
      fn.apply(this, args);
      lastTime = now;
    }
  };
}