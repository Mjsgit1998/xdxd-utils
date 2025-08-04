/**
 * 格式化日期
 * @param date 日期对象或时间戳
 * @param format 格式化模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的日期字符串
 */
export declare const formatDate: (date: Date | number | string, format?: string) => string;
/**
 * 深拷贝对象
 * @param obj 要拷贝的对象
 * @returns 拷贝后的新对象
 */
export declare const deepClone: <T>(obj: T) => T;
/**
 * 防抖函数
 * @param fn 要执行的函数
 * @param delay 延迟时间，单位毫秒
 * @returns 防抖处理后的函数
 */
export declare const debounce: <T extends (...args: any[]) => any>(fn: T, delay?: number) => ((...args: Parameters<T>) => void);
/**
 * 节流函数
 * @param fn 要执行的函数
 * @param delay 延迟时间，单位毫秒
 * @returns 节流处理后的函数
 */
export declare const throttle: <T extends (...args: any[]) => any>(fn: T, delay?: number) => ((...args: Parameters<T>) => void);
/**
 * 获取URL参数
 * @param url URL字符串，默认为当前页面URL
 * @returns 参数对象
 */
export declare const getUrlParams: (url?: string) => Record<string, string>;
/**
 * 生成指定范围内的随机数
 * @param min 最小值
 * @param max 最大值
 * @param isInteger 是否为整数，默认true
 * @returns 随机数
 */
export declare const random: (min: number, max: number, isInteger?: boolean) => number;
/**
 * 检查对象是否为空
 * @param obj 要检查的对象
 * @returns 是否为空
 */
export declare const isEmpty: (obj: unknown) => boolean;
/**
 * 将对象转换为查询字符串
 * @param obj 要转换的对象
 * @returns 查询字符串
 */
export declare const objectToQueryString: (obj: Record<string, any>) => string;
/**
 * 获取相对时间描述
 * @param date 日期对象或时间戳
 * @returns 相对时间描述，如"刚刚"、"5分钟前"等
 */
export declare const getRelativeTime: (date: Date | number | string) => string;
/**
 * 计算两个日期之间的差值
 * @param startDate 开始日期
 * @param endDate 结束日期
 * @param unit 差值单位，可选值：'days'|'hours'|'minutes'|'seconds'|'milliseconds'
 * @returns 差值
 */
export declare const getDateDiff: (startDate: Date | number | string, endDate: Date | number | string, unit?: "days" | "hours" | "minutes" | "seconds" | "milliseconds") => number;
/**
 * 截断字符串并添加省略号
 * @param str 要截断的字符串
 * @param maxLength 最大长度
 * @returns 截断后的字符串
 */
export declare const truncateString: (str: string, maxLength: number) => string;
/**
 * 转换字符串大小写
 * @param str 要转换的字符串
 * @param type 转换类型：'upper'|'lower'|'capitalize'|'camelCase'|'kebabCase'|'snakeCase'
 * @returns 转换后的字符串
 */
export declare const changeCase: (str: string, type: "upper" | "lower" | "capitalize" | "camelCase" | "kebabCase" | "snakeCase") => string;
/**
 * 生成随机字符串
 * @param length 字符串长度
 * @param includeChars 包含的字符类型，默认为字母和数字
 * @returns 随机字符串
 */
export declare const randomString: (length: number, includeChars?: {
    upper?: boolean;
    lower?: boolean;
    numbers?: boolean;
    special?: boolean;
}) => string;
/**
 * 数组去重
 * @param arr 要去重的数组
 * @param key 对象数组去重的键名
 * @returns 去重后的数组
 */
export declare const uniqueArray: <T>(arr: T[], key?: keyof T) => T[];
/**
 * 数组分组
 * @param arr 要分组的数组
 * @param key 分组依据的键名或函数
 * @returns 分组后的对象
 */
export declare const groupBy: <T>(arr: T[], key: keyof T | ((item: T) => string)) => Record<string, T[]>;
/**
 * 数组排序
 * @param arr 要排序的数组
 * @param key 排序依据的键名
 * @param order 排序顺序，默认为升序
 * @returns 排序后的数组
 */
export declare const sortArray: <T>(arr: T[], key?: keyof T, order?: "asc" | "desc") => T[];
/**
 * RGB颜色转十六进制
 * @param r 红色通道值 (0-255)
 * @param g 绿色通道值 (0-255)
 * @param b 蓝色通道值 (0-255)
 * @returns 十六进制颜色值
 */
export declare const rgbToHex: (r: number, g: number, b: number) => string;
/**
 * 十六进制颜色转RGB
 * @param hex 十六进制颜色值
 * @returns RGB颜色对象
 */
export declare const hexToRgb: (hex: string) => {
    r: number;
    g: number;
    b: number;
} | null;
/**
 * 生成随机颜色
 * @param format 颜色格式，'hex'或'rgb'
 * @returns 随机颜色值
 */
export declare const randomColor: (format?: "hex" | "rgb") => string;
/**
 * 验证邮箱格式
 * @param email 邮箱地址
 * @returns 是否有效
 */
export declare const isValidEmail: (email: string) => boolean;
/**
 * 验证手机号格式（中国大陆）
 * @param phone 手机号
 * @returns 是否有效
 */
export declare const isValidPhone: (phone: string) => boolean;
/**
 * 验证URL格式
 * @param url URL地址
 * @returns 是否有效
 */
export declare const isValidUrl: (url: string) => boolean;
/**
 * 验证身份证号（中国大陆）
 * @param idCard 身份证号
 * @returns 是否有效
 */
export declare const isValidIdCard: (idCard: string) => boolean;
