import type { Ref, ComputedRef } from 'vue';
/**
 * 使用localStorage存储数据的Hook
 * @param key 存储键名
 * @param initialValue 初始值
 * @returns 响应式数据和更新方法
 */
export declare function useLocalStorage<T>(key: string, initialValue: T): readonly [Ref<T, T>, (value: T) => void];
/**
 * 窗口尺寸响应式Hook
 * @returns 窗口宽高的响应式对象
 */
export declare function useWindowSize(): {
    width: number;
    height: number;
};
/**
 * 倒计时Hook
 * @param seconds 倒计时秒数
 * @param onFinish 倒计时结束回调
 * @returns 倒计时状态和控制方法
 */
export declare function useCountdown(seconds: number, onFinish?: () => void): {
    remainingTime: Ref<number, number>;
    isActive: Ref<boolean, boolean>;
    formattedTime: ComputedRef<string>;
    start: () => void;
    stop: () => void;
    reset: () => void;
};
/**
 * 异步操作状态管理Hook
 * @returns 异步操作状态和控制方法
 */
export declare function useAsync<T, E = Error>(): {
    data: Ref<T | null, T | null>;
    loading: Ref<boolean, boolean>;
    error: [E | null] extends [Ref<any, any>] ? import("@vue/shared").IfAny<Ref<any, any> & E, Ref<Ref<any, any> & E, Ref<any, any> & E>, Ref<any, any> & E> : Ref<import("vue").UnwrapRef<E> | null, E | import("vue").UnwrapRef<E> | null>;
    execute: (promise: Promise<T>) => Promise<T | null>;
};
/**
 * 表单验证Hook
 * @param initialValues 初始表单值
 * @param validationRules 验证规则
 * @returns 表单状态和验证方法
 */
export declare function useForm<T extends Record<string, any>>(initialValues: T, validationRules: Record<keyof T, (value: any) => string | null>): {
    values: T;
    errors: Record<string, string | null>;
    touched: Record<string, boolean>;
    validateField: (name: keyof T) => void;
    validateAll: () => void;
    isValid: ComputedRef<boolean>;
    reset: () => void;
};
/**
 * 网络请求Hook
 * @param url 请求URL
 * @param options 请求选项
 * @returns 请求状态和控制方法
 */
export declare function useFetch<T>(url: string, options?: RequestInit): {
    data: Ref<T | null, T | null>;
    loading: Ref<boolean, boolean>;
    error: Ref<Error | null, Error | null>;
    fetchData: (fetchOptions?: RequestInit) => Promise<any>;
    abort: () => void;
};
/**
 * 滚动监听Hook
 * @param target 监听的目标元素或选择器
 * @param options 监听选项
 * @returns 滚动状态
 */
export declare function useScroll(target?: string | HTMLElement | null, options?: {
    throttleDelay?: number;
    offsetTop?: number;
}): {
    scrollY: Ref<number, number>;
    scrollX: Ref<number, number>;
    isScrolling: Ref<boolean, boolean>;
    isScrollingUp: Ref<boolean, boolean>;
    isScrollingDown: Ref<boolean, boolean>;
    reachedTop: Ref<boolean, boolean>;
    reachedBottom: Ref<boolean, boolean>;
    scrollTo: (options: ScrollToOptions) => void;
    scrollToTop: () => void;
    scrollToBottom: () => void;
};
/**
 * 剪贴板操作Hook
 * @returns 剪贴板操作方法和状态
 */
export declare function useClipboard(): {
    copied: Ref<boolean, boolean>;
    error: Ref<Error | null, Error | null>;
    copy: (text: string) => Promise<boolean>;
    paste: () => Promise<string>;
};
/**
 * 键盘事件监听Hook
 * @param keyFilter 要监听的按键或组合键
 * @param handler 事件处理函数
 * @param options 监听选项
 */
export declare function useKeyboard(keyFilter: string | string[], handler: (event: KeyboardEvent) => void, options?: {
    target?: 'document' | 'window' | HTMLElement;
    eventName?: 'keydown' | 'keyup' | 'keypress';
    modifiers?: {
        ctrl?: boolean;
        alt?: boolean;
        shift?: boolean;
        meta?: boolean;
    };
}): void;
/**
 * 元素可见性监听Hook
 * @param targetRef 目标元素引用
 * @param options IntersectionObserver选项
 * @returns 可见性状态
 */
export declare function useIntersectionObserver(targetRef: Ref<HTMLElement | null>, options?: IntersectionObserverInit): {
    isVisible: Ref<boolean, boolean>;
    entry: Ref<{
        readonly boundingClientRect: {
            readonly bottom: number;
            readonly height: number;
            readonly left: number;
            readonly right: number;
            readonly top: number;
            readonly width: number;
            readonly x: number;
            readonly y: number;
            toJSON: () => any;
        };
        readonly intersectionRatio: number;
        readonly intersectionRect: {
            readonly bottom: number;
            readonly height: number;
            readonly left: number;
            readonly right: number;
            readonly top: number;
            readonly width: number;
            readonly x: number;
            readonly y: number;
            toJSON: () => any;
        };
        readonly isIntersecting: boolean;
        readonly rootBounds: {
            readonly bottom: number;
            readonly height: number;
            readonly left: number;
            readonly right: number;
            readonly top: number;
            readonly width: number;
            readonly x: number;
            readonly y: number;
            toJSON: () => any;
        } | null;
        readonly target: Element;
        readonly time: DOMHighResTimeStamp;
    } | null, IntersectionObserverEntry | {
        readonly boundingClientRect: {
            readonly bottom: number;
            readonly height: number;
            readonly left: number;
            readonly right: number;
            readonly top: number;
            readonly width: number;
            readonly x: number;
            readonly y: number;
            toJSON: () => any;
        };
        readonly intersectionRatio: number;
        readonly intersectionRect: {
            readonly bottom: number;
            readonly height: number;
            readonly left: number;
            readonly right: number;
            readonly top: number;
            readonly width: number;
            readonly x: number;
            readonly y: number;
            toJSON: () => any;
        };
        readonly isIntersecting: boolean;
        readonly rootBounds: {
            readonly bottom: number;
            readonly height: number;
            readonly left: number;
            readonly right: number;
            readonly top: number;
            readonly width: number;
            readonly x: number;
            readonly y: number;
            toJSON: () => any;
        } | null;
        readonly target: Element;
        readonly time: DOMHighResTimeStamp;
    } | null>;
    stop: () => void;
};
/**
 * 媒体查询Hook
 * @param query 媒体查询字符串
 * @returns 是否匹配
 */
export declare function useMediaQuery(query: string): Ref<boolean, boolean>;
/**
 * 双向数据绑定Hook
 * @param props 组件属性
 * @param emit 事件发射函数
 * @param name 属性名称
 * @returns 可读写的计算属性
 */
export declare function useVModel<T, K extends string>(props: Record<K, T>, emit: (event: `update:${K}`, value: T) => void, name: K): ComputedRef<T>;
/**
 * 防抖值Hook
 * @param value 原始值
 * @param delay 延迟时间
 * @returns 防抖后的值
 */
export declare function useDebouncedValue<T>(value: Ref<T>, delay?: number): Ref<T, T>;
/**
 * 历史记录Hook
 * @param defaultValue 默认值
 * @param capacity 最大容量
 * @returns 历史记录操作方法
 */
export declare function useHistory<T>(defaultValue: T, capacity?: number): {
    current: ComputedRef<T>;
    history: Ref<T[], T[]>;
    pointer: Ref<number, number>;
    canUndo: ComputedRef<boolean>;
    canRedo: ComputedRef<boolean>;
    addToHistory: (value: T) => void;
    undo: () => T;
    redo: () => T;
    clear: () => void;
};
