// 工具函数集合

// ==================== 日期时间处理 ====================

/**
 * 格式化日期
 * @param date 日期对象或时间戳
 * @param format 格式化模板，默认 'YYYY-MM-DD HH:mm:ss'
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: Date | number | string, format: string = 'YYYY-MM-DD HH:mm:ss'): string => {
  const d = new Date(date);
  
  const year = d.getFullYear().toString();
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  const hours = d.getHours().toString().padStart(2, '0');
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const seconds = d.getSeconds().toString().padStart(2, '0');
  
  return format
    .replace(/YYYY/g, year)
    .replace(/MM/g, month)
    .replace(/DD/g, day)
    .replace(/HH/g, hours)
    .replace(/mm/g, minutes)
    .replace(/ss/g, seconds);
};

/**
 * 深拷贝对象
 * @param obj 要拷贝的对象
 * @returns 拷贝后的新对象
 */
export const deepClone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T;
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as unknown as T;
  }
  
  if (obj instanceof Object) {
    const copy = {} as Record<string, any>;
    Object.keys(obj).forEach(key => {
      copy[key] = deepClone((obj as Record<string, any>)[key]);
    });
    return copy as T;
  }
  
  return obj;
};

/**
 * 防抖函数
 * @param fn 要执行的函数
 * @param delay 延迟时间，单位毫秒
 * @returns 防抖处理后的函数
 */
export const debounce = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): ((...args: Parameters<T>) => void) => {
  let timer: ReturnType<typeof setTimeout> | null = null;
  
  return function(this: any, ...args: Parameters<T>): void {
    if (timer) clearTimeout(timer);
    
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    }, delay);
  };
};

/**
 * 节流函数
 * @param fn 要执行的函数
 * @param delay 延迟时间，单位毫秒
 * @returns 节流处理后的函数
 */
export const throttle = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): ((...args: Parameters<T>) => void) => {
  let lastTime = 0;
  
  return function(this: any, ...args: Parameters<T>): void {
    const now = Date.now();
    
    if (now - lastTime >= delay) {
      fn.apply(this, args);
      lastTime = now;
    }
  };
};

/**
 * 获取URL参数
 * @param url URL字符串，默认为当前页面URL
 * @returns 参数对象
 */
export const getUrlParams = (url: string = window.location.href): Record<string, string> => {
  const params: Record<string, string> = {};
  const queryString = url.split('?')[1];
  
  if (!queryString) return params;
  
  const paramPairs = queryString.split('&');
  
  paramPairs.forEach(pair => {
    const [key, value] = pair.split('=');
    if (key) {
      params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    }
  });
  
  return params;
};

/**
 * 生成指定范围内的随机数
 * @param min 最小值
 * @param max 最大值
 * @param isInteger 是否为整数，默认true
 * @returns 随机数
 */
export const random = (min: number, max: number, isInteger: boolean = true): number => {
  const num = Math.random() * (max - min) + min;
  return isInteger ? Math.floor(num) : num;
};

/**
 * 检查对象是否为空
 * @param obj 要检查的对象
 * @returns 是否为空
 */
export const isEmpty = (obj: unknown): boolean => {
  if (obj === null || obj === undefined) return true;
  if (typeof obj === 'string') return obj.trim() === '';
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
};

/**
 * 将对象转换为查询字符串
 * @param obj 要转换的对象
 * @returns 查询字符串
 */
export const objectToQueryString = (obj: Record<string, any>): string => {
  return Object.entries(obj)
    .filter(([_, value]) => value !== null && value !== undefined)
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');
};

/**
 * 获取相对时间描述
 * @param date 日期对象或时间戳
 * @returns 相对时间描述，如"刚刚"、"5分钟前"等
 */
export const getRelativeTime = (date: Date | number | string): string => {
  const now = new Date();
  const targetDate = new Date(date);
  const diff = now.getTime() - targetDate.getTime();
  
  // 转换为秒
  const seconds = Math.floor(diff / 1000);
  
  if (seconds < 60) return '刚刚';
  
  // 转换为分钟
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}分钟前`;
  
  // 转换为小时
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}小时前`;
  
  // 转换为天
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}天前`;
  
  // 转换为月
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}个月前`;
  
  // 转换为年
  const years = Math.floor(months / 12);
  return `${years}年前`;
};

/**
 * 计算两个日期之间的差值
 * @param startDate 开始日期
 * @param endDate 结束日期
 * @param unit 差值单位，可选值：'days'|'hours'|'minutes'|'seconds'|'milliseconds'
 * @returns 差值
 */
export const getDateDiff = (
  startDate: Date | number | string,
  endDate: Date | number | string,
  unit: 'days' | 'hours' | 'minutes' | 'seconds' | 'milliseconds' = 'days'
): number => {
  const start = new Date(startDate).getTime();
  const end = new Date(endDate).getTime();
  const diff = Math.abs(end - start);
  
  switch (unit) {
    case 'days':
      return Math.floor(diff / (1000 * 60 * 60 * 24));
    case 'hours':
      return Math.floor(diff / (1000 * 60 * 60));
    case 'minutes':
      return Math.floor(diff / (1000 * 60));
    case 'seconds':
      return Math.floor(diff / 1000);
    case 'milliseconds':
    default:
      return diff;
  }
};

// ==================== 字符串处理 ====================

/**
 * 截断字符串并添加省略号
 * @param str 要截断的字符串
 * @param maxLength 最大长度
 * @returns 截断后的字符串
 */
export const truncateString = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + '...';
};

/**
 * 转换字符串大小写
 * @param str 要转换的字符串
 * @param type 转换类型：'upper'|'lower'|'capitalize'|'camelCase'|'kebabCase'|'snakeCase'
 * @returns 转换后的字符串
 */
export const changeCase = (str: string, type: 'upper' | 'lower' | 'capitalize' | 'camelCase' | 'kebabCase' | 'snakeCase'): string => {
  if (!str) return '';
  
  switch (type) {
    case 'upper':
      return str.toUpperCase();
    case 'lower':
      return str.toLowerCase();
    case 'capitalize':
      return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    case 'camelCase':
      return str
        .replace(/[\-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '')
        .replace(/^(.)/, (c) => c.toLowerCase());
    case 'kebabCase':
      return str
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[\s_]+/g, '-')
        .toLowerCase();
    case 'snakeCase':
      return str
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .replace(/[\s-]+/g, '_')
        .toLowerCase();
    default:
      return str;
  }
};

/**
 * 生成随机字符串
 * @param length 字符串长度
 * @param includeChars 包含的字符类型，默认为字母和数字
 * @returns 随机字符串
 */
export const randomString = (length: number, includeChars: { upper?: boolean; lower?: boolean; numbers?: boolean; special?: boolean } = { upper: true, lower: true, numbers: true }): string => {
  let chars = '';
  if (includeChars.upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (includeChars.lower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (includeChars.numbers) chars += '0123456789';
  if (includeChars.special) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  if (!chars) chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  return result;
};

// ==================== 数组操作 ====================

/**
 * 数组去重
 * @param arr 要去重的数组
 * @param key 对象数组去重的键名
 * @returns 去重后的数组
 */
export const uniqueArray = <T>(arr: T[], key?: keyof T): T[] => {
  if (!key) {
    return [...new Set(arr)];
  }
  
  const seen = new Set();
  return arr.filter(item => {
    const value = item[key];
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
};

/**
 * 数组分组
 * @param arr 要分组的数组
 * @param key 分组依据的键名或函数
 * @returns 分组后的对象
 */
export const groupBy = <T>(arr: T[], key: keyof T | ((item: T) => string)): Record<string, T[]> => {
  return arr.reduce((result, item) => {
    const groupKey = typeof key === 'function' ? key(item) : String(item[key]);
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {} as Record<string, T[]>);
};

/**
 * 数组排序
 * @param arr 要排序的数组
 * @param key 排序依据的键名
 * @param order 排序顺序，默认为升序
 * @returns 排序后的数组
 */
export const sortArray = <T>(arr: T[], key?: keyof T, order: 'asc' | 'desc' = 'asc'): T[] => {
  const newArr = [...arr];
  
  if (!key) {
    return newArr.sort((a, b) => {
      if (order === 'asc') return (a as any) - (b as any);
      return (b as any) - (a as any);
    });
  }
  
  return newArr.sort((a, b) => {
    const valueA = a[key] as any;
    const valueB = b[key] as any;
    
    if (order === 'asc') {
      return valueA > valueB ? 1 : valueA < valueB ? -1 : 0;
    } else {
      return valueA < valueB ? 1 : valueA > valueB ? -1 : 0;
    }
  });
};

// ==================== 颜色处理 ====================

/**
 * RGB颜色转十六进制
 * @param r 红色通道值 (0-255)
 * @param g 绿色通道值 (0-255)
 * @param b 蓝色通道值 (0-255)
 * @returns 十六进制颜色值
 */
export const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + [r, g, b]
    .map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    })
    .join('');
};

/**
 * 十六进制颜色转RGB
 * @param hex 十六进制颜色值
 * @returns RGB颜色对象
 */
export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      }
    : null;
};

/**
 * 生成随机颜色
 * @param format 颜色格式，'hex'或'rgb'
 * @returns 随机颜色值
 */
export const randomColor = (format: 'hex' | 'rgb' = 'hex'): string => {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  
  if (format === 'hex') {
    return rgbToHex(r, g, b);
  }
  
  return `rgb(${r}, ${g}, ${b})`;
};

// ==================== 数据验证 ====================

/**
 * 验证邮箱格式
 * @param email 邮箱地址
 * @returns 是否有效
 */
export const isValidEmail = (email: string): boolean => {
  const re = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
  return re.test(email);
};

/**
 * 验证手机号格式（中国大陆）
 * @param phone 手机号
 * @returns 是否有效
 */
export const isValidPhone = (phone: string): boolean => {
  const re = /^1[3-9]\d{9}$/;
  return re.test(phone);
};

/**
 * 验证URL格式
 * @param url URL地址
 * @returns 是否有效
 */
export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
};

/**
 * 验证身份证号（中国大陆）
 * @param idCard 身份证号
 * @returns 是否有效
 */
export const isValidIdCard = (idCard: string): boolean => {
  const re = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
  return re.test(idCard);
};

// ==================== 其他工具 ====================