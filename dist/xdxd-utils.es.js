import { ref as d, reactive as w, onMounted as g, onUnmounted as h, computed as v, watch as M, defineComponent as $, h as y } from "vue";
const D = (e, r = "YYYY-MM-DD HH:mm:ss") => {
  const t = new Date(e), n = t.getFullYear().toString(), o = (t.getMonth() + 1).toString().padStart(2, "0"), a = t.getDate().toString().padStart(2, "0"), s = t.getHours().toString().padStart(2, "0"), u = t.getMinutes().toString().padStart(2, "0"), c = t.getSeconds().toString().padStart(2, "0");
  return r.replace(/YYYY/g, n).replace(/MM/g, o).replace(/DD/g, a).replace(/HH/g, s).replace(/mm/g, u).replace(/ss/g, c);
}, b = (e) => {
  if (e === null || typeof e != "object")
    return e;
  if (e instanceof Date)
    return new Date(e.getTime());
  if (e instanceof Array)
    return e.map((r) => b(r));
  if (e instanceof Object) {
    const r = {};
    return Object.keys(e).forEach((t) => {
      r[t] = b(e[t]);
    }), r;
  }
  return e;
}, O = (e, r = 300) => {
  let t = null;
  return function(...n) {
    t && clearTimeout(t), t = setTimeout(() => {
      e.apply(this, n), t = null;
    }, r);
  };
}, H = (e, r = 300) => {
  let t = 0;
  return function(...n) {
    const o = Date.now();
    o - t >= r && (e.apply(this, n), t = o);
  };
}, _ = (e = window.location.href) => {
  const r = {}, t = e.split("?")[1];
  return t && t.split("&").forEach((o) => {
    const [a, s] = o.split("=");
    a && (r[decodeURIComponent(a)] = decodeURIComponent(s || ""));
  }), r;
}, A = (e, r, t = !0) => {
  const n = Math.random() * (r - e) + e;
  return t ? Math.floor(n) : n;
}, I = (e) => e == null ? !0 : typeof e == "string" ? e.trim() === "" : Array.isArray(e) ? e.length === 0 : typeof e == "object" ? Object.keys(e).length === 0 : !1, z = (e) => Object.entries(e).filter(([r, t]) => t != null).map(([r, t]) => `${encodeURIComponent(r)}=${encodeURIComponent(String(t))}`).join("&"), U = (e) => {
  const r = /* @__PURE__ */ new Date(), t = new Date(e), n = r.getTime() - t.getTime(), o = Math.floor(n / 1e3);
  if (o < 60) return "刚刚";
  const a = Math.floor(o / 60);
  if (a < 60) return `${a}分钟前`;
  const s = Math.floor(a / 60);
  if (s < 24) return `${s}小时前`;
  const u = Math.floor(s / 24);
  if (u < 30) return `${u}天前`;
  const c = Math.floor(u / 30);
  return c < 12 ? `${c}个月前` : `${Math.floor(c / 12)}年前`;
}, Y = (e, r, t = "days") => {
  const n = new Date(e).getTime(), o = new Date(r).getTime(), a = Math.abs(o - n);
  switch (t) {
    case "days":
      return Math.floor(a / (1e3 * 60 * 60 * 24));
    case "hours":
      return Math.floor(a / (1e3 * 60 * 60));
    case "minutes":
      return Math.floor(a / (1e3 * 60));
    case "seconds":
      return Math.floor(a / 1e3);
    case "milliseconds":
    default:
      return a;
  }
}, P = (e, r) => e.length <= r ? e : e.slice(0, r) + "...", V = (e, r) => {
  if (!e) return "";
  switch (r) {
    case "upper":
      return e.toUpperCase();
    case "lower":
      return e.toLowerCase();
    case "capitalize":
      return e.charAt(0).toUpperCase() + e.slice(1).toLowerCase();
    case "camelCase":
      return e.replace(/[\-_\s]+(.)?/g, (t, n) => n ? n.toUpperCase() : "").replace(/^(.)/, (t) => t.toLowerCase());
    case "kebabCase":
      return e.replace(/([a-z])([A-Z])/g, "$1-$2").replace(/[\s_]+/g, "-").toLowerCase();
    case "snakeCase":
      return e.replace(/([a-z])([A-Z])/g, "$1_$2").replace(/[\s-]+/g, "_").toLowerCase();
    default:
      return e;
  }
}, B = (e, r = { upper: !0, lower: !0, numbers: !0 }) => {
  let t = "";
  r.upper && (t += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"), r.lower && (t += "abcdefghijklmnopqrstuvwxyz"), r.numbers && (t += "0123456789"), r.special && (t += "!@#$%^&*()_+-=[]{}|;:,.<>?"), t || (t = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789");
  let n = "";
  for (let o = 0; o < e; o++)
    n += t.charAt(Math.floor(Math.random() * t.length));
  return n;
}, X = (e, r) => {
  if (!r)
    return [...new Set(e)];
  const t = /* @__PURE__ */ new Set();
  return e.filter((n) => {
    const o = n[r];
    return t.has(o) ? !1 : (t.add(o), !0);
  });
}, j = (e, r) => e.reduce((t, n) => {
  const o = typeof r == "function" ? r(n) : String(n[r]);
  return t[o] || (t[o] = []), t[o].push(n), t;
}, {}), K = (e, r, t = "asc") => {
  const n = [...e];
  return r ? n.sort((o, a) => {
    const s = o[r], u = a[r];
    return t === "asc" ? s > u ? 1 : s < u ? -1 : 0 : s < u ? 1 : s > u ? -1 : 0;
  }) : n.sort((o, a) => t === "asc" ? o - a : a - o);
}, C = (e, r, t) => "#" + [e, r, t].map((n) => {
  const o = n.toString(16);
  return o.length === 1 ? "0" + o : o;
}).join(""), R = (e) => {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
  return r ? {
    r: parseInt(r[1], 16),
    g: parseInt(r[2], 16),
    b: parseInt(r[3], 16)
  } : null;
}, k = (e = "hex") => {
  const r = Math.floor(Math.random() * 256), t = Math.floor(Math.random() * 256), n = Math.floor(Math.random() * 256);
  return e === "hex" ? C(r, t, n) : `rgb(${r}, ${t}, ${n})`;
}, W = (e) => /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(e), q = (e) => /^1[3-9]\d{9}$/.test(e), N = (e) => {
  try {
    return new URL(e), !0;
  } catch {
    return !1;
  }
}, Q = (e) => /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(e), Z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  changeCase: V,
  debounce: O,
  deepClone: b,
  formatDate: D,
  getDateDiff: Y,
  getRelativeTime: U,
  getUrlParams: _,
  groupBy: j,
  hexToRgb: R,
  isEmpty: I,
  isValidEmail: W,
  isValidIdCard: Q,
  isValidPhone: q,
  isValidUrl: N,
  objectToQueryString: z,
  random: A,
  randomColor: k,
  randomString: B,
  rgbToHex: C,
  sortArray: K,
  throttle: H,
  truncateString: P,
  uniqueArray: X
}, Symbol.toStringTag, { value: "Module" }));
function J(e, r) {
  const n = d((() => {
    try {
      const a = window.localStorage.getItem(e);
      return a ? JSON.parse(a) : r;
    } catch (a) {
      return console.error("Error reading localStorage key", a), r;
    }
  })());
  return [n, (a) => {
    try {
      n.value = a, window.localStorage.setItem(e, JSON.stringify(a));
    } catch (s) {
      console.error("Error setting localStorage key", s);
    }
  }];
}
function F() {
  const e = w({
    width: window.innerWidth,
    height: window.innerHeight
  }), r = () => {
    e.width = window.innerWidth, e.height = window.innerHeight;
  };
  return g(() => {
    window.addEventListener("resize", r);
  }), h(() => {
    window.removeEventListener("resize", r);
  }), e;
}
function G(e, r) {
  const t = d(e), n = d(!1);
  let o = null;
  const a = () => {
    n.value || (n.value = !0, t.value = e, o = setInterval(() => {
      t.value -= 1, t.value <= 0 && (s(), r && r());
    }, 1e3));
  }, s = () => {
    o && (clearInterval(o), o = null), n.value = !1;
  }, u = () => {
    s(), t.value = e;
  };
  h(() => {
    o && clearInterval(o);
  });
  const c = v(() => {
    const l = Math.floor(t.value / 60), f = t.value % 60;
    return `${l.toString().padStart(2, "0")}:${f.toString().padStart(2, "0")}`;
  });
  return {
    remainingTime: t,
    isActive: n,
    formattedTime: c,
    start: a,
    stop: s,
    reset: u
  };
}
function ee() {
  const e = d(null), r = d(!1), t = d(null);
  return {
    data: e,
    loading: r,
    error: t,
    execute: async (o) => {
      r.value = !0, t.value = null;
      try {
        return e.value = await o, e.value;
      } catch (a) {
        return t.value = a, null;
      } finally {
        r.value = !1;
      }
    }
  };
}
function te(e, r) {
  const t = w({ ...e }), n = w(Object.keys(e).reduce((l, f) => (l[f] = null, l), {})), o = w(Object.keys(e).reduce((l, f) => (l[f] = !1, l), {})), a = (l) => {
    const f = r[l];
    f && (n[l] = f(t[l])), o[l] = !0;
  }, s = () => {
    Object.keys(t).forEach((l) => {
      a(l);
    });
  }, u = v(() => Object.values(n).every((l) => l === null)), c = () => {
    Object.keys(t).forEach((l) => {
      t[l] = e[l], n[l] = null, o[l] = !1;
    });
  };
  return Object.keys(t).forEach((l) => {
    M(() => t[l], () => {
      o[l] && a(l);
    });
  }), {
    values: t,
    errors: n,
    touched: o,
    validateField: a,
    validateAll: s,
    isValid: u,
    reset: c
  };
}
function re(e, r) {
  const t = d(null), n = d(!1), o = d(null), a = new AbortController(), s = async (c) => {
    n.value = !0, o.value = null;
    try {
      const l = {
        ...r,
        ...c,
        signal: a.signal
      }, f = await fetch(e, l);
      if (!f.ok)
        throw new Error(`HTTP error! Status: ${f.status}`);
      const i = await f.json();
      return t.value = i, i;
    } catch (l) {
      return l.name !== "AbortError" && (o.value = l), null;
    } finally {
      n.value = !1;
    }
  }, u = () => {
    a.abort();
  };
  return h(() => {
    u();
  }), {
    data: t,
    loading: n,
    error: o,
    fetchData: s,
    abort: u
  };
}
function ne(e, r) {
  const t = d(0), n = d(0), o = d(!1), a = d(!1), s = d(!1), u = d(!0), c = d(!1);
  let l = 0, f = null, i = null;
  const S = () => {
    f && clearTimeout(f), o.value = !0;
    const m = i === document ? window.scrollY : i.scrollTop, L = i === document ? window.scrollX : i.scrollLeft;
    t.value = m, n.value = L, a.value = m < l, s.value = m > l;
    const x = (r == null ? void 0 : r.offsetTop) || 0;
    if (u.value = m <= x, i === document) {
      const T = document.documentElement.scrollHeight - window.innerHeight;
      c.value = Math.abs(m - T) < 5;
    } else if (i) {
      const T = i.scrollHeight - i.clientHeight;
      c.value = Math.abs(m - T) < 5;
    }
    l = m, f = setTimeout(() => {
      o.value = !1;
    }, 100);
  }, E = r != null && r.throttleDelay ? de(S, r.throttleDelay) : S;
  g(() => {
    if (typeof e == "string") {
      const m = document.querySelector(e);
      m instanceof HTMLElement && (i = m);
    } else e instanceof HTMLElement ? i = e : i = document;
    i && (i.addEventListener("scroll", E), S());
  }), h(() => {
    i && i.removeEventListener("scroll", E), f && clearTimeout(f);
  });
  const p = (m) => {
    i && (i === document ? window.scrollTo({
      behavior: "smooth",
      ...m
    }) : i.scrollTo({
      behavior: "smooth",
      ...m
    }));
  };
  return {
    scrollY: t,
    scrollX: n,
    isScrolling: o,
    isScrollingUp: a,
    isScrollingDown: s,
    reachedTop: u,
    reachedBottom: c,
    scrollTo: p,
    scrollToTop: () => {
      p({ top: 0 });
    },
    scrollToBottom: () => {
      i && p(i === document ? { top: document.documentElement.scrollHeight } : { top: i.scrollHeight });
    }
  };
}
function oe() {
  const e = d(!1), r = d(null);
  let t = null;
  const n = async (a) => {
    t && (clearTimeout(t), e.value = !1, r.value = null);
    try {
      return await navigator.clipboard.writeText(a), e.value = !0, t = setTimeout(() => {
        e.value = !1;
      }, 2e3), !0;
    } catch (s) {
      return r.value = s, !1;
    }
  }, o = async () => {
    try {
      return await navigator.clipboard.readText();
    } catch (a) {
      return r.value = a, "";
    }
  };
  return h(() => {
    t && clearTimeout(t);
  }), {
    copied: e,
    error: r,
    copy: n,
    paste: o
  };
}
function ae(e, r, t = {}) {
  const {
    target: n = "document",
    eventName: o = "keydown",
    modifiers: a = {}
  } = t, s = Array.isArray(e) ? e : [e], u = (c) => {
    const l = c.key.toLowerCase();
    a.ctrl && !c.ctrlKey || a.alt && !c.altKey || a.shift && !c.shiftKey || a.meta && !c.metaKey || (s.includes(l) || s.includes(c.code.toLowerCase())) && r(c);
  };
  g(() => {
    let c;
    n === "document" ? c = document : n === "window" ? c = window : c = n, c.addEventListener(o, u);
  }), h(() => {
    let c;
    n === "document" ? c = document : n === "window" ? c = window : c = n, c.removeEventListener(o, u);
  });
}
function le(e, r = {}) {
  const t = d(!1), n = d(null);
  let o = null;
  const a = () => {
    o && (o.disconnect(), o = null);
  }, s = () => {
    e.value && (a(), o = new IntersectionObserver(([u]) => {
      t.value = u.isIntersecting, n.value = u;
    }, r), o.observe(e.value));
  };
  return g(s), h(a), M(
    () => e.value,
    (u) => {
      u ? s() : a();
    }
  ), {
    isVisible: t,
    entry: n,
    stop: a
  };
}
function se(e) {
  const r = d(!1);
  let t = null;
  const n = () => {
    window && (t || (t = window.matchMedia(e)), r.value = t.matches);
  };
  return g(() => {
    n(), t && (t.addEventListener ? t.addEventListener("change", n) : "addListener" in t && t.addListener(n));
  }), h(() => {
    t && (t.removeEventListener ? t.removeEventListener("change", n) : "removeListener" in t && t.removeListener(n));
  }), r;
}
function ce(e, r, t) {
  return v({
    get() {
      return e[t];
    },
    set(n) {
      r(`update:${t}`, n);
    }
  });
}
function ue(e, r = 300) {
  const t = d(e.value);
  let n = null;
  return M(
    e,
    (o) => {
      n && clearTimeout(n), n = setTimeout(() => {
        t.value = o;
      }, r);
    },
    { immediate: !0 }
  ), h(() => {
    n && clearTimeout(n);
  }), t;
}
function ie(e, r = 10) {
  const t = d([e]), n = d(0), o = v(() => t.value[n.value]), a = v(() => n.value > 0), s = v(() => n.value < t.value.length - 1);
  return {
    current: o,
    history: t,
    pointer: n,
    canUndo: a,
    canRedo: s,
    addToHistory: (i) => {
      n.value < t.value.length - 1 && (t.value = t.value.slice(0, n.value + 1)), t.value.push(i), t.value.length > r ? t.value.shift() : n.value++;
    },
    undo: () => (a.value && n.value--, o.value),
    redo: () => (s.value && n.value++, o.value),
    clear: () => {
      t.value = [e], n.value = 0;
    }
  };
}
function de(e, r) {
  let t = 0;
  return function(...n) {
    const o = Date.now();
    o - t >= r && (e.apply(this, n), t = o);
  };
}
const ye = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  useAsync: ee,
  useClipboard: oe,
  useCountdown: G,
  useDebouncedValue: ue,
  useFetch: re,
  useForm: te,
  useHistory: ie,
  useIntersectionObserver: le,
  useKeyboard: ae,
  useLocalStorage: J,
  useMediaQuery: se,
  useScroll: ne,
  useVModel: ce,
  useWindowSize: F
}, Symbol.toStringTag, { value: "Module" })), fe = $({
  name: "XButton",
  props: {
    type: {
      type: String,
      default: "default",
      validator: (e) => ["default", "primary", "success", "warning", "danger"].includes(e)
    },
    size: {
      type: String,
      default: "medium",
      validator: (e) => ["small", "medium", "large"].includes(e)
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  setup(e, { slots: r }) {
    const t = () => [
      "x-button",
      `x-button--${e.type}`,
      `x-button--${e.size}`,
      { "is-disabled": e.disabled }
    ];
    return () => y(
      "button",
      {
        class: t(),
        disabled: e.disabled
      },
      r.default && r.default()
    );
  }
}), me = $({
  name: "XCard",
  props: {
    title: {
      type: String,
      default: ""
    },
    shadow: {
      type: String,
      default: "always",
      validator: (e) => ["always", "hover", "never"].includes(e)
    }
  },
  setup(e, { slots: r }) {
    return () => y(
      "div",
      {
        class: ["x-card", `x-card--${e.shadow}-shadow`]
      },
      [
        e.title ? y(
          "div",
          { class: "x-card__header" },
          e.title
        ) : null,
        y(
          "div",
          { class: "x-card__body" },
          r.default && r.default()
        )
      ]
    );
  }
}), he = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  XButton: fe,
  XCard: me
}, Symbol.toStringTag, { value: "Module" })), ve = (e) => {
  Object.entries(he).forEach(([r, t]) => {
    e.component(r, t);
  }), e.config.globalProperties.$xdxdUtils = {
    ...Z
  };
}, Se = { install: ve };
export {
  he as components,
  Se as default,
  ye as hooks,
  Z as utils
};
