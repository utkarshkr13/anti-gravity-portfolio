var Yf = { exports: {} }, pu = {};
var ev;
function d2() {
  if (ev) return pu;
  ev = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(s, c, f) {
    var h = null;
    if (f !== void 0 && (h = "" + f), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      f = {};
      for (var m in c)
        m !== "key" && (f[m] = c[m]);
    } else f = c;
    return c = f.ref, {
      $$typeof: l,
      type: s,
      key: h,
      ref: c !== void 0 ? c : null,
      props: f
    };
  }
  return pu.Fragment = i, pu.jsx = r, pu.jsxs = r, pu;
}
var nv;
function h2() {
  return nv || (nv = 1, Yf.exports = d2()), Yf.exports;
}
var bt = h2(), Ff = { exports: {} }, Wt = {};
var av;
function m2() {
  if (av) return Wt;
  av = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), f = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), v = /* @__PURE__ */ Symbol.for("react.suspense"), p = /* @__PURE__ */ Symbol.for("react.memo"), b = /* @__PURE__ */ Symbol.for("react.lazy"), g = /* @__PURE__ */ Symbol.for("react.activity"), w = /* @__PURE__ */ Symbol.for("react.view_transition"), M = Symbol.iterator;
  function R(T) {
    return T === null || typeof T != "object" ? null : (T = M && T[M] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var O = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, X = Object.assign, G = {};
  function D(T, I, z) {
    this.props = T, this.context = I, this.refs = G, this.updater = z || O;
  }
  D.prototype.isReactComponent = {}, D.prototype.setState = function(T, I) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, I, "setState");
  }, D.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function U() {
  }
  U.prototype = D.prototype;
  function k(T, I, z) {
    this.props = T, this.context = I, this.refs = G, this.updater = z || O;
  }
  var L = k.prototype = new U();
  L.constructor = k, X(L, D.prototype), L.isPureReactComponent = !0;
  var P = Array.isArray;
  function W() {
  }
  var at = { H: null, A: null, T: null, S: null }, Et = Object.prototype.hasOwnProperty;
  function Rt(T, I, z) {
    var ht = z.ref;
    return {
      $$typeof: l,
      type: T,
      key: I,
      ref: ht !== void 0 ? ht : null,
      props: z
    };
  }
  function $(T, I) {
    return Rt(T.type, I, T.props);
  }
  function j(T) {
    return typeof T == "object" && T !== null && T.$$typeof === l;
  }
  function Y(T) {
    var I = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(z) {
      return I[z];
    });
  }
  var ut = /\/+/g;
  function rt(T, I) {
    return typeof T == "object" && T !== null && T.key != null ? Y("" + T.key) : I.toString(36);
  }
  function F(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(W, W) : (T.status = "pending", T.then(
          function(I) {
            T.status === "pending" && (T.status = "fulfilled", T.value = I);
          },
          function(I) {
            T.status === "pending" && (T.status = "rejected", T.reason = I);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function tt(T, I, z, ht, St) {
    var Ct = typeof T;
    (Ct === "undefined" || Ct === "boolean") && (T = null);
    var Lt = !1;
    if (T === null) Lt = !0;
    else
      switch (Ct) {
        case "bigint":
        case "string":
        case "number":
          Lt = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case l:
            case i:
              Lt = !0;
              break;
            case b:
              return Lt = T._init, tt(
                Lt(T._payload),
                I,
                z,
                ht,
                St
              );
          }
      }
    if (Lt)
      return St = St(T), Lt = ht === "" ? "." + rt(T, 0) : ht, P(St) ? (z = "", Lt != null && (z = Lt.replace(ut, "$&/") + "/"), tt(St, I, z, "", function(Me) {
        return Me;
      })) : St != null && (j(St) && (St = $(
        St,
        z + (St.key == null || T && T.key === St.key ? "" : ("" + St.key).replace(
          ut,
          "$&/"
        ) + "/") + Lt
      )), I.push(St)), 1;
    Lt = 0;
    var st = ht === "" ? "." : ht + ":";
    if (P(T))
      for (var Mt = 0; Mt < T.length; Mt++)
        ht = T[Mt], Ct = st + rt(ht, Mt), Lt += tt(
          ht,
          I,
          z,
          Ct,
          St
        );
    else if (Mt = R(T), typeof Mt == "function")
      for (T = Mt.call(T), Mt = 0; !(ht = T.next()).done; )
        ht = ht.value, Ct = st + rt(ht, Mt++), Lt += tt(
          ht,
          I,
          z,
          Ct,
          St
        );
    else if (Ct === "object") {
      if (typeof T.then == "function")
        return tt(
          F(T),
          I,
          z,
          ht,
          St
        );
      throw I = String(T), Error(
        "Objects are not valid as a React child (found: " + (I === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : I) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Lt;
  }
  function lt(T, I, z) {
    if (T == null) return T;
    var ht = [], St = 0;
    return tt(T, ht, "", "", function(Ct) {
      return I.call(z, Ct, St++);
    }), ht;
  }
  function dt(T) {
    if (T._status === -1) {
      var I = T._result, z = I();
      z.then(
        function(ht) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ht, z.status === void 0 && (z.status = "fulfilled", z.value = ht));
        },
        function(ht) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ht, z.status === void 0 && (z.status = "rejected", z.reason = ht));
        }
      ), T._status === -1 && (T._status = 0, T._result = z);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var Ut = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var I = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(I)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function $t(T) {
    var I = at.T, z = {};
    z.types = I !== null ? I.types : null, at.T = z;
    try {
      var ht = T(), St = at.S;
      St !== null && St(z, ht), typeof ht == "object" && ht !== null && typeof ht.then == "function" && ht.then(W, Ut);
    } catch (Ct) {
      Ut(Ct);
    } finally {
      I !== null && z.types !== null && (I.types = z.types), at.T = I;
    }
  }
  function Jt(T) {
    var I = at.T;
    if (I !== null) {
      var z = I.types;
      z === null ? I.types = [T] : z.indexOf(T) === -1 && z.push(T);
    } else $t(Jt.bind(null, T));
  }
  var pt = {
    map: lt,
    forEach: function(T, I, z) {
      lt(
        T,
        function() {
          I.apply(this, arguments);
        },
        z
      );
    },
    count: function(T) {
      var I = 0;
      return lt(T, function() {
        I++;
      }), I;
    },
    toArray: function(T) {
      return lt(T, function(I) {
        return I;
      }) || [];
    },
    only: function(T) {
      if (!j(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Wt.Activity = g, Wt.Children = pt, Wt.Component = D, Wt.Fragment = r, Wt.Profiler = c, Wt.PureComponent = k, Wt.StrictMode = s, Wt.Suspense = v, Wt.ViewTransition = w, Wt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = at, Wt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return at.H.useMemoCache(T);
    }
  }, Wt.addTransitionType = Jt, Wt.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Wt.cacheSignal = function() {
    return null;
  }, Wt.cloneElement = function(T, I, z) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ht = X({}, T.props), St = T.key;
    if (I != null)
      for (Ct in I.key !== void 0 && (St = "" + I.key), I)
        !Et.call(I, Ct) || Ct === "key" || Ct === "__self" || Ct === "__source" || Ct === "ref" && I.ref === void 0 || (ht[Ct] = I[Ct]);
    var Ct = arguments.length - 2;
    if (Ct === 1) ht.children = z;
    else if (1 < Ct) {
      for (var Lt = Array(Ct), st = 0; st < Ct; st++)
        Lt[st] = arguments[st + 2];
      ht.children = Lt;
    }
    return Rt(T.type, St, ht);
  }, Wt.createContext = function(T) {
    return T = {
      $$typeof: h,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: f,
      _context: T
    }, T;
  }, Wt.createElement = function(T, I, z) {
    var ht, St = {}, Ct = null;
    if (I != null)
      for (ht in I.key !== void 0 && (Ct = "" + I.key), I)
        Et.call(I, ht) && ht !== "key" && ht !== "__self" && ht !== "__source" && (St[ht] = I[ht]);
    var Lt = arguments.length - 2;
    if (Lt === 1) St.children = z;
    else if (1 < Lt) {
      for (var st = Array(Lt), Mt = 0; Mt < Lt; Mt++)
        st[Mt] = arguments[Mt + 2];
      St.children = st;
    }
    if (T && T.defaultProps)
      for (ht in Lt = T.defaultProps, Lt)
        St[ht] === void 0 && (St[ht] = Lt[ht]);
    return Rt(T, Ct, St);
  }, Wt.createRef = function() {
    return { current: null };
  }, Wt.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Wt.isValidElement = j, Wt.lazy = function(T) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: T },
      _init: dt
    };
  }, Wt.memo = function(T, I) {
    return {
      $$typeof: p,
      type: T,
      compare: I === void 0 ? null : I
    };
  }, Wt.startTransition = $t, Wt.unstable_useCacheRefresh = function() {
    return at.H.useCacheRefresh();
  }, Wt.use = function(T) {
    return at.H.use(T);
  }, Wt.useActionState = function(T, I, z) {
    return at.H.useActionState(T, I, z);
  }, Wt.useCallback = function(T, I) {
    return at.H.useCallback(T, I);
  }, Wt.useContext = function(T) {
    return at.H.useContext(T);
  }, Wt.useDebugValue = function() {
  }, Wt.useDeferredValue = function(T, I) {
    return at.H.useDeferredValue(T, I);
  }, Wt.useEffect = function(T, I) {
    return at.H.useEffect(T, I);
  }, Wt.useEffectEvent = function(T) {
    return at.H.useEffectEvent(T);
  }, Wt.useId = function() {
    return at.H.useId();
  }, Wt.useImperativeHandle = function(T, I, z) {
    return at.H.useImperativeHandle(T, I, z);
  }, Wt.useInsertionEffect = function(T, I) {
    return at.H.useInsertionEffect(T, I);
  }, Wt.useLayoutEffect = function(T, I) {
    return at.H.useLayoutEffect(T, I);
  }, Wt.useMemo = function(T, I) {
    return at.H.useMemo(T, I);
  }, Wt.useOptimistic = function(T, I) {
    return at.H.useOptimistic(T, I);
  }, Wt.useReducer = function(T, I, z) {
    return at.H.useReducer(T, I, z);
  }, Wt.useRef = function(T) {
    return at.H.useRef(T);
  }, Wt.useState = function(T) {
    return at.H.useState(T);
  }, Wt.useSyncExternalStore = function(T, I, z) {
    return at.H.useSyncExternalStore(
      T,
      I,
      z
    );
  }, Wt.useTransition = function() {
    return at.H.useTransition();
  }, Wt.version = "19.3.1", Wt;
}
var lv;
function Ld() {
  return lv || (lv = 1, Ff.exports = m2()), Ff.exports;
}
var ft = Ld(), Vf = { exports: {} }, yu = {}, Qf = { exports: {} }, Zf = {};
var iv;
function g2() {
  return iv || (iv = 1, (function(l) {
    function i(F, tt) {
      var lt = F.length;
      F.push(tt);
      t: for (; 0 < lt; ) {
        var dt = lt - 1 >>> 1, Ut = F[dt];
        if (0 < c(Ut, tt))
          F[dt] = tt, F[lt] = Ut, lt = dt;
        else break t;
      }
    }
    function r(F) {
      return F.length === 0 ? null : F[0];
    }
    function s(F) {
      if (F.length === 0) return null;
      var tt = F[0], lt = F.pop();
      if (lt !== tt) {
        F[0] = lt;
        t: for (var dt = 0, Ut = F.length, $t = Ut >>> 1; dt < $t; ) {
          var Jt = 2 * (dt + 1) - 1, pt = F[Jt], T = Jt + 1, I = F[T];
          if (0 > c(pt, lt))
            T < Ut && 0 > c(I, pt) ? (F[dt] = I, F[T] = lt, dt = T) : (F[dt] = pt, F[Jt] = lt, dt = Jt);
          else if (T < Ut && 0 > c(I, lt))
            F[dt] = I, F[T] = lt, dt = T;
          else break t;
        }
      }
      return tt;
    }
    function c(F, tt) {
      var lt = F.sortIndex - tt.sortIndex;
      return lt !== 0 ? lt : F.id - tt.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      l.unstable_now = function() {
        return f.now();
      };
    } else {
      var h = Date, m = h.now();
      l.unstable_now = function() {
        return h.now() - m;
      };
    }
    var v = [], p = [], b = 1, g = null, w = 3, M = !1, R = !1, O = !1, X = !1, G = typeof setTimeout == "function" ? setTimeout : null, D = typeof clearTimeout == "function" ? clearTimeout : null, U = typeof setImmediate < "u" ? setImmediate : null;
    function k(F) {
      for (var tt = r(p); tt !== null; ) {
        if (tt.callback === null) s(p);
        else if (tt.startTime <= F)
          s(p), tt.sortIndex = tt.expirationTime, i(v, tt);
        else break;
        tt = r(p);
      }
    }
    function L(F) {
      if (O = !1, k(F), !R)
        if (r(v) !== null)
          R = !0, P || (P = !0, j());
        else {
          var tt = r(p);
          tt !== null && rt(L, tt.startTime - F);
        }
    }
    var P = !1, W = -1, at = 5, Et = -1;
    function Rt() {
      return X ? !0 : !(l.unstable_now() - Et < at);
    }
    function $() {
      if (X = !1, P) {
        var F = l.unstable_now();
        Et = F;
        var tt = !0;
        try {
          t: {
            R = !1, O && (O = !1, D(W), W = -1), M = !0;
            var lt = w;
            try {
              e: {
                for (k(F), g = r(v); g !== null && !(g.expirationTime > F && Rt()); ) {
                  var dt = g.callback;
                  if (typeof dt == "function") {
                    g.callback = null, w = g.priorityLevel;
                    var Ut = dt(
                      g.expirationTime <= F
                    );
                    if (F = l.unstable_now(), typeof Ut == "function") {
                      g.callback = Ut, k(F), tt = !0;
                      break e;
                    }
                    g === r(v) && s(v), k(F);
                  } else s(v);
                  g = r(v);
                }
                if (g !== null) tt = !0;
                else {
                  var $t = r(p);
                  $t !== null && rt(
                    L,
                    $t.startTime - F
                  ), tt = !1;
                }
              }
              break t;
            } finally {
              g = null, w = lt, M = !1;
            }
            tt = void 0;
          }
        } finally {
          tt ? j() : P = !1;
        }
      }
    }
    var j;
    if (typeof U == "function")
      j = function() {
        U($);
      };
    else if (typeof MessageChannel < "u") {
      var Y = new MessageChannel(), ut = Y.port2;
      Y.port1.onmessage = $, j = function() {
        ut.postMessage(null);
      };
    } else
      j = function() {
        G($, 0);
      };
    function rt(F, tt) {
      W = G(function() {
        F(l.unstable_now());
      }, tt);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, l.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : at = 0 < F ? Math.floor(1e3 / F) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, l.unstable_next = function(F) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var tt = 3;
          break;
        default:
          tt = w;
      }
      var lt = w;
      w = tt;
      try {
        return F();
      } finally {
        w = lt;
      }
    }, l.unstable_requestPaint = function() {
      X = !0;
    }, l.unstable_runWithPriority = function(F, tt) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var lt = w;
      w = F;
      try {
        return tt();
      } finally {
        w = lt;
      }
    }, l.unstable_scheduleCallback = function(F, tt, lt) {
      var dt = l.unstable_now();
      switch (typeof lt == "object" && lt !== null ? (lt = lt.delay, lt = typeof lt == "number" && 0 < lt ? dt + lt : dt) : lt = dt, F) {
        case 1:
          var Ut = -1;
          break;
        case 2:
          Ut = 250;
          break;
        case 5:
          Ut = 1073741823;
          break;
        case 4:
          Ut = 1e4;
          break;
        default:
          Ut = 5e3;
      }
      return Ut = lt + Ut, F = {
        id: b++,
        callback: tt,
        priorityLevel: F,
        startTime: lt,
        expirationTime: Ut,
        sortIndex: -1
      }, lt > dt ? (F.sortIndex = lt, i(p, F), r(v) === null && F === r(p) && (O ? (D(W), W = -1) : O = !0, rt(L, lt - dt))) : (F.sortIndex = Ut, i(v, F), R || M || (R = !0, P || (P = !0, j()))), F;
    }, l.unstable_shouldYield = Rt, l.unstable_wrapCallback = function(F) {
      var tt = w;
      return function() {
        var lt = w;
        w = tt;
        try {
          return F.apply(this, arguments);
        } finally {
          w = lt;
        }
      };
    };
  })(Zf)), Zf;
}
var ov;
function v2() {
  return ov || (ov = 1, Qf.exports = g2()), Qf.exports;
}
var Kf = { exports: {} }, Zn = {};
var uv;
function p2() {
  if (uv) return Zn;
  uv = 1;
  var l = Ld();
  function i(b) {
    var g = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      g += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        g += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return "Minified React error #" + b + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var s = {
    d: {
      f: r,
      r: function() {
        throw Error(i(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), f = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(b, g, w) {
    var M = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: M == null ? null : M === h ? h : "" + M,
      children: b,
      containerInfo: g,
      implementation: w
    };
  }
  var v = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function p(b, g) {
    if (b === "font") return "";
    if (typeof g == "string")
      return g === "use-credentials" ? g : "";
  }
  return Zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, Zn.browser = function(b) {
    return { $$typeof: f, _reason: b };
  }, Zn.createPortal = function(b, g) {
    var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
      throw Error(i(299));
    return m(b, g, null, w);
  }, Zn.flushSync = function(b) {
    var g = v.T, w = s.p;
    try {
      if (v.T = null, s.p = 2, b) return b();
    } finally {
      v.T = g, s.p = w, s.d.f();
    }
  }, Zn.preconnect = function(b, g) {
    typeof b == "string" && (g ? (g = g.crossOrigin, g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null, s.d.C(b, g));
  }, Zn.prefetchDNS = function(b) {
    typeof b == "string" && s.d.D(b);
  }, Zn.preinit = function(b, g) {
    if (typeof b == "string" && g && typeof g.as == "string") {
      var w = g.as, M = p(w, g.crossOrigin), R = typeof g.integrity == "string" ? g.integrity : void 0, O = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
      w === "style" ? s.d.S(
        b,
        typeof g.precedence == "string" ? g.precedence : void 0,
        {
          crossOrigin: M,
          integrity: R,
          fetchPriority: O
        }
      ) : w === "script" && s.d.X(b, {
        crossOrigin: M,
        integrity: R,
        fetchPriority: O,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0
      });
    }
  }, Zn.preinitModule = function(b, g) {
    if (typeof b == "string")
      if (typeof g == "object" && g !== null) {
        if (g.as == null || g.as === "script") {
          var w = p(
            g.as,
            g.crossOrigin
          );
          s.d.M(b, {
            crossOrigin: w,
            integrity: typeof g.integrity == "string" ? g.integrity : void 0,
            nonce: typeof g.nonce == "string" ? g.nonce : void 0,
            fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
          });
        }
      } else g == null && s.d.M(b);
  }, Zn.preload = function(b, g) {
    if (typeof b == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
      var w = g.as, M = p(w, g.crossOrigin);
      s.d.L(b, w, {
        crossOrigin: M,
        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
        nonce: typeof g.nonce == "string" ? g.nonce : void 0,
        type: typeof g.type == "string" ? g.type : void 0,
        fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
        referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
        imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
        imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
        media: typeof g.media == "string" ? g.media : void 0
      });
    }
  }, Zn.preloadModule = function(b, g) {
    if (typeof b == "string")
      if (g) {
        var w = p(g.as, g.crossOrigin);
        s.d.m(b, {
          as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
          crossOrigin: w,
          integrity: typeof g.integrity == "string" ? g.integrity : void 0,
          nonce: typeof g.nonce == "string" ? g.nonce : void 0,
          fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0
        });
      } else s.d.m(b);
  }, Zn.requestFormReset = function(b) {
    s.d.r(b);
  }, Zn.unstable_batchedUpdates = function(b, g) {
    return b(g);
  }, Zn.useFormState = function(b, g, w) {
    return v.H.useFormState(b, g, w);
  }, Zn.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, Zn.version = "19.3.1", Zn;
}
var rv;
function Tp() {
  if (rv) return Kf.exports;
  rv = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Kf.exports = p2(), Kf.exports;
}
var sv;
function y2() {
  if (sv) return yu;
  sv = 1;
  var l = v2(), i = Ld(), r = Tp();
  function s(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function f(t) {
    for (var e = t, n = e; n && !n.alternate; )
      e = n, (e.flags & 4098) !== 0 && (t = e.return), n = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function m(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function v(t) {
    if (f(t) !== t)
      throw Error(s(188));
  }
  function p(t) {
    var e = t.alternate;
    if (!e) {
      if (e = f(t), e === null) throw Error(s(188));
      return e !== t ? null : t;
    }
    for (var n = t, a = e; ; ) {
      var o = n.return;
      if (o === null) break;
      var u = o.alternate;
      if (u === null) {
        if (a = o.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (o.child === u.child) {
        for (u = o.child; u; ) {
          if (u === n) return v(o), t;
          if (u === a) return v(o), e;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== a.return) n = o, a = u;
      else {
        for (var d = !1, y = o.child; y; ) {
          if (y === n) {
            d = !0, n = o, a = u;
            break;
          }
          if (y === a) {
            d = !0, a = o, n = u;
            break;
          }
          y = y.sibling;
        }
        if (!d) {
          for (y = u.child; y; ) {
            if (y === n) {
              d = !0, n = u, a = o;
              break;
            }
            if (y === a) {
              d = !0, a = u, n = o;
              break;
            }
            y = y.sibling;
          }
          if (!d) throw Error(s(189));
        }
      }
      if (n.alternate !== a) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? t : e;
  }
  function b(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = b(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function g(t, e, n, a, o, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, a, o, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && g(
        t.child,
        e,
        n,
        a,
        o,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function w(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function M(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function R(t) {
    var e = [null, null], n = w(t);
    return n === null || O(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function O(t, e, n, a) {
    for (; n !== null; ) {
      if (n === e) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && O(
        t,
        e,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function X(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(s(559));
    }
  }
  var G = null, D = null;
  function U(t, e, n) {
    return t === n ? !0 : t === e ? (G = t, !0) : !1;
  }
  function k(t, e, n) {
    return t === n ? (D = t, !1) : t === e ? (D !== null && (G = t), !0) : !1;
  }
  function L(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function P(t, e, n) {
    for (var a = 0, o = t; o; o = n(o)) a++;
    o = 0;
    for (var u = e; u; u = n(u)) o++;
    for (; 0 < a - o; ) t = n(t), a--;
    for (; 0 < o - a; ) e = n(e), o--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var W = Object.assign, at = /* @__PURE__ */ Symbol.for("react.element"), Et = /* @__PURE__ */ Symbol.for("react.transitional.element"), Rt = /* @__PURE__ */ Symbol.for("react.portal"), $ = /* @__PURE__ */ Symbol.for("react.fragment"), j = /* @__PURE__ */ Symbol.for("react.strict_mode"), Y = /* @__PURE__ */ Symbol.for("react.profiler"), ut = /* @__PURE__ */ Symbol.for("react.consumer"), rt = /* @__PURE__ */ Symbol.for("react.context"), F = /* @__PURE__ */ Symbol.for("react.forward_ref"), tt = /* @__PURE__ */ Symbol.for("react.suspense"), lt = /* @__PURE__ */ Symbol.for("react.suspense_list"), dt = /* @__PURE__ */ Symbol.for("react.memo"), Ut = /* @__PURE__ */ Symbol.for("react.lazy"), $t = /* @__PURE__ */ Symbol.for("react.activity"), Jt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), pt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), I = /* @__PURE__ */ Symbol.for("react.recoverable"), z = Symbol.iterator;
  function ht(t) {
    return t === null || typeof t != "object" ? null : (t = z && t[z] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var St = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ct(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === St ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case $:
        return "Fragment";
      case Y:
        return "Profiler";
      case j:
        return "StrictMode";
      case tt:
        return "Suspense";
      case lt:
        return "SuspenseList";
      case $t:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Rt:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case ut:
          return (t._context.displayName || "Context") + ".Consumer";
        case F:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case dt:
          return e = t.displayName || null, e !== null ? e : Ct(t.type) || "Memo";
        case Ut:
          e = t._payload, t = t._init;
          try {
            return Ct(t(e));
          } catch {
          }
      }
    return null;
  }
  var Lt = Array.isArray, st = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Mt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Me = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ct = [], xn = -1;
  function ge(t) {
    return { current: t };
  }
  function he(t) {
    0 > xn || (t.current = ct[xn], ct[xn] = null, xn--);
  }
  function zt(t, e) {
    xn++, ct[xn] = t.current, t.current = e;
  }
  var Zt = ge(null), ne = ge(null), pe = ge(null), Fe = ge(null);
  function Ln(t, e) {
    switch (zt(pe, e), zt(ne, t), zt(Zt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? cg(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = cg(e), t = fg(e, t);
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    he(Zt), zt(Zt, t);
  }
  function Ve() {
    he(Zt), he(ne), he(pe);
  }
  function Dn(t) {
    var e = t.memoizedState;
    e !== null && (vo._currentValue = e.memoizedState, zt(Fe, t)), e = Zt.current;
    var n = fg(e, t.type);
    e !== n && (zt(ne, t), zt(Zt, n));
  }
  function cn(t) {
    ne.current === t && (he(Zt), he(ne)), Fe.current === t && (he(Fe), vo._currentValue = Me);
  }
  var fn, Oe;
  function Le(t) {
    if (fn === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        fn = e && e[1] || "", Oe = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + fn + t + Oe;
  }
  var We = !1;
  function mn(t, e) {
    if (!t || We) return "";
    We = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var nt = function() {
                throw Error();
              };
              if (Object.defineProperty(nt.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(nt, []);
                } catch (xt) {
                  var _ = xt;
                }
                Reflect.construct(t, [], nt);
              } else {
                try {
                  nt.call();
                } catch (xt) {
                  _ = xt;
                }
                nt = !1;
                try {
                  var q = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), nt = !0, new t();
                } finally {
                  nt && (q !== void 0 ? Object.defineProperty(t.prototype, "props", q) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (xt) {
                _ = xt;
              }
              (nt = t()) && typeof nt.catch == "function" && nt.catch(function() {
              });
            }
          } catch (xt) {
            if (xt && _ && typeof xt.stack == "string")
              return [xt.stack, _.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var o = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      o && o.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = a.DetermineComponentFrameRoot(), d = u[0], y = u[1];
      if (d && y) {
        var E = d.split(`
`), B = y.split(`
`);
        for (o = a = 0; a < E.length && !E[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; o < B.length && !B[o].includes(
          "DetermineComponentFrameRoot"
        ); )
          o++;
        if (a === E.length || o === B.length)
          for (a = E.length - 1, o = B.length - 1; 1 <= a && 0 <= o && E[a] !== B[o]; )
            o--;
        for (; 1 <= a && 0 <= o; a--, o--)
          if (E[a] !== B[o]) {
            if (a !== 1 || o !== 1)
              do
                if (a--, o--, 0 > o || E[a] !== B[o]) {
                  var Q = `
` + E[a].replace(" at new ", " at ");
                  return t.displayName && Q.includes("<anonymous>") && (Q = Q.replace("<anonymous>", t.displayName)), Q;
                }
              while (1 <= a && 0 <= o);
            break;
          }
      }
    } finally {
      We = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? Le(n) : "";
  }
  function Tn(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Le(t.type);
      case 16:
        return Le("Lazy");
      case 13:
        return t.child !== e && e !== null ? Le("Suspense Fallback") : Le("Suspense");
      case 19:
        return Le("SuspenseList");
      case 0:
      case 15:
        return mn(t.type, !1);
      case 11:
        return mn(t.type.render, !1);
      case 1:
        return mn(t.type, !0);
      case 31:
        return Le("Activity");
      case 30:
        return Le("ViewTransition");
      default:
        return "";
    }
  }
  function gn(t) {
    try {
      var e = "", n = null;
      do
        e += Tn(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var sa = Object.prototype.hasOwnProperty, ta = l.unstable_scheduleCallback, ea = l.unstable_cancelCallback, Ma = l.unstable_shouldYield, ot = l.unstable_requestPaint, _t = l.unstable_now, Dt = l.unstable_getCurrentPriorityLevel, ae = l.unstable_ImmediatePriority, we = l.unstable_UserBlockingPriority, oe = l.unstable_NormalPriority, Pt = l.unstable_LowPriority, jt = l.unstable_IdlePriority, Xt = l.log, _e = l.unstable_setDisableYieldValue, $e = null, Pe = null;
  function Nn(t) {
    if (typeof Xt == "function" && _e(t), Pe && typeof Pe.setStrictMode == "function")
      try {
        Pe.setStrictMode($e, t);
      } catch {
      }
  }
  var Ft = Math.clz32 ? Math.clz32 : tn, Mn = Math.log, Ie = Math.LN2;
  function tn(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Mn(t) / Ie | 0) | 0;
  }
  var en = 256, An = 262144, kn = 4194304;
  function Bn(t) {
    var e = t & 42;
    if (e !== 0) return e;
    switch (t & -t) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return t & -t;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return t & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return t;
    }
  }
  function na(t, e, n) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var o = 0, u = t.suspendedLanes, d = t.pingedLanes;
    t = t.warmLanes;
    var y = a & 134217727;
    return y !== 0 ? (a = y & ~u, a !== 0 ? o = Bn(a) : (d &= y, d !== 0 ? o = Bn(d) : n || (n = y & ~t, n !== 0 && (o = Bn(n))))) : (y = a & ~u, y !== 0 ? o = Bn(y) : d !== 0 ? o = Bn(d) : n || (n = a & ~t, n !== 0 && (o = Bn(n)))), o === 0 ? 0 : e !== 0 && e !== o && (e & u) === 0 && (u = o & -o, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : o;
  }
  function wn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Aa(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var a = 31 - Ft(n), o = 1 << a;
        e |= t[a], n &= ~o;
      }
    return e;
  }
  function aa(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return e + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Wa() {
    var t = kn;
    return kn <<= 1, (kn & 62914560) === 0 && (kn = 4194304), t;
  }
  function Rn(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function vn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function hl(t, e, n, a, o, u) {
    var d = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var y = t.entanglements, E = t.expirationTimes, B = t.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var Q = 31 - Ft(n), nt = 1 << Q;
      y[Q] = 0, E[Q] = -1;
      var _ = B[Q];
      if (_ !== null)
        for (B[Q] = null, Q = 0; Q < _.length; Q++) {
          var q = _[Q];
          q !== null && (q.lane &= -536870913);
        }
      n &= ~nt;
    }
    a !== 0 && se(t, a, 0), u !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(d & ~e));
  }
  function se(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ft(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930;
  }
  function dn(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var a = 31 - Ft(n), o = 1 << a;
      o & e | t[a] & e && (t[a] |= e), n &= ~o;
    }
  }
  function Dl(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : $a(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function $a(t) {
    switch (t) {
      case 2:
        t = 1;
        break;
      case 8:
        t = 4;
        break;
      case 32:
        t = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        t = 128;
        break;
      case 268435456:
        t = 134217728;
        break;
      default:
        t = 0;
    }
    return t;
  }
  function Nl(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ml() {
    var t = Mt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Kg(t.type));
  }
  function gl(t, e) {
    var n = Mt.p;
    try {
      return Mt.p = t, e();
    } finally {
      Mt.p = n;
    }
  }
  var jn = Math.random().toString(36).slice(2), x = "__reactFiber$" + jn, S = "__reactProps$" + jn, Z = "__reactContainer$" + jn, K = "__reactEvents$" + jn, A = "__reactListeners$" + jn, V = "__reactHandles$" + jn, J = "__reactResources$" + jn, it = "__reactMarker$" + jn, gt = "__reactLoad$" + jn;
  function mt(t) {
    delete t[x], delete t[S], delete t[A], delete t[V];
  }
  function vt(t) {
    var e;
    if (e = t[x]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[Z] || n[x]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = Cg(t); t !== null; ) {
            if (n = t[x]) return n;
            t = Cg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function Nt(t) {
    if (t = t[x] || t[Z]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function Tt(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
  }
  function kt(t) {
    var e = t[J];
    return e || (e = t[J] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Vt(t) {
    t[it] = !0;
  }
  function ke(t) {
    t[gt] = void 0;
  }
  var Bt = /* @__PURE__ */ new Set(), nn = {};
  function Ee(t, e) {
    Qe(t, e), Qe(t + "Capture", e);
  }
  function Qe(t, e) {
    for (nn[t] = e, t = 0; t < e.length; t++)
      Bt.add(e[t]);
  }
  var an = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), le = {}, Ge = {};
  function qt(t) {
    return sa.call(Ge, t) ? !0 : sa.call(le, t) ? !1 : an.test(t) ? Ge[t] = !0 : (le[t] = !0, !1);
  }
  var Gt = !1;
  function Sn() {
    var t = Gt;
    return Gt = !1, t;
  }
  function He(t, e, n) {
    if (qt(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, n);
      }
  }
  function pn(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, n);
    }
  }
  function Yt(t, e, n, a) {
    if (a === null) t.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, a);
    }
  }
  function Ae(t) {
    switch (typeof t) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function ln(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Kt(t, e, n) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var o = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return o.call(this);
        },
        set: function(d) {
          n = "" + d, u.call(this, d);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(d) {
          n = "" + d;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Ze(t) {
    if (!t._valueTracker) {
      var e = ln(t) ? "checked" : "value";
      t._valueTracker = Kt(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function It(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), a = "";
    return t && (a = ln(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== n ? (e.setValue(t), !0) : !1;
  }
  var De = /[\n"\\]/g;
  function de(t) {
    return t.replace(
      De,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ye(t, e, n, a, o, u, d, y) {
    t.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? t.type = d : t.removeAttribute("type"), e != null ? d === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : d !== "submit" && d !== "reset" || t.removeAttribute("value"), e != null ? d === "number" && t.value == e ? vl(t, Ae(t.value)) : vl(t, Ae(e)) : n != null ? vl(t, Ae(n)) : a != null && t.removeAttribute("value"), o == null && u != null && (t.defaultChecked = !!u), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? t.name = "" + Ae(y) : t.removeAttribute("name");
  }
  function Ke(t, e, n, a, o, u, d, y) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        Ze(t);
        return;
      }
      n = n != null ? "" + Ae(n) : "", e = e != null ? "" + Ae(e) : n, y || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? o, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = y ? t.checked : !!a, t.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (t.name = d), Ze(t);
  }
  function vl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Kn(t, e, n, a) {
    if (t = t.options, e) {
      e = {};
      for (var o = 0; o < n.length; o++)
        e["$" + n[o]] = !0;
      for (n = 0; n < t.length; n++)
        o = e.hasOwnProperty("$" + t[n].value), t[n].selected !== o && (t[n].selected = o), o && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Ae(n), e = null, o = 0; o < t.length; o++) {
        if (t[o].value === n) {
          t[o].selected = !0, a && (t[o].defaultSelected = !0);
          return;
        }
        e !== null || t[o].disabled || (e = t[o]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function qa(t, e, n) {
    if (e != null && (e = "" + Ae(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Ae(n) : "";
  }
  function Pa(t, e, n, a) {
    if (e == null) {
      if (a != null) {
        if (n != null) throw Error(s(92));
        if (Lt(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), e = n;
    }
    n = Ae(e), t.defaultValue = n, a = t.textContent, a === n && a !== "" && a !== null && (t.value = a), Ze(t);
  }
  function Ga(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Jn = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function be(t, e, n) {
    var a = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, n) : typeof n != "number" || n === 0 || Jn.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function ga(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(s(62));
    if (t = t.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Gt = !0);
      for (var o in e)
        a = e[o], e.hasOwnProperty(o) && n[o] !== a && (be(t, o, a), Gt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && be(t, u, e[u]);
  }
  function Ra(t) {
    if (t.indexOf("-") === -1) return !1;
    switch (t) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var va = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), pl = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function on(t) {
    return pl.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ve() {
  }
  var ja = null;
  function Xa(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var un = null, yt = null;
  function Je(t) {
    var e = Nt(t);
    if (e && (t = e.stateNode)) {
      var n = t[S] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (ye(
            t,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), e = n.name, n.type === "radio" && e != null) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + de(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var a = n[e];
              if (a !== t && a.form === t.form) {
                var o = a[S] || null;
                if (!o) throw Error(s(90));
                ye(
                  a,
                  o.value,
                  o.defaultValue,
                  o.defaultValue,
                  o.checked,
                  o.defaultChecked,
                  o.type,
                  o.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              a = n[e], a.form === t.form && It(a);
          }
          break t;
        case "textarea":
          qa(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && Kn(t, !!n.multiple, e, !1);
      }
    }
  }
  var Ne = !1;
  function Be(t, e, n) {
    if (Ne) return t(e, n);
    Ne = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Ne = !1, (un !== null || yt !== null) && (Br(), un && (e = un, t = yt, yt = un = null, Je(e), t)))
        for (e = 0; e < t.length; e++) Je(t[e]);
    }
  }
  function la(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var a = n[S] || null;
    if (a === null) return null;
    n = a[e];
    t: switch (e) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (a = !a.disabled) || (t = t.type, a = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !a;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function")
      throw Error(
        s(231, e, typeof n)
      );
    return n;
  }
  var je = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Bl = !1;
  if (je)
    try {
      var Oo = {};
      Object.defineProperty(Oo, "passive", {
        get: function() {
          Bl = !0;
        }
      }), window.addEventListener("test", Oo, Oo), window.removeEventListener("test", Oo, Oo);
    } catch {
      Bl = !1;
    }
  var Ul = null, As = null, Uu = null;
  function oh() {
    if (Uu) return Uu;
    var t, e = As, n = e.length, a, o = "value" in Ul ? Ul.value : Ul.textContent, u = o.length;
    for (t = 0; t < n && e[t] === o[t]; t++) ;
    var d = n - t;
    for (a = 1; a <= d && e[n - a] === o[u - a]; a++) ;
    return Uu = o.slice(t, 1 < a ? 1 - a : void 0);
  }
  function Lu(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ku() {
    return !0;
  }
  function uh() {
    return !1;
  }
  function ia(t) {
    function e(n, a, o, u, d) {
      this._reactName = n, this._targetInst = o, this.type = a, this.nativeEvent = u, this.target = d, this.currentTarget = null;
      for (var y in t)
        t.hasOwnProperty(y) && (n = t[y], this[y] = n ? n(u) : u[y]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ku : uh, this.isPropagationStopped = uh, this;
    }
    return W(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = ku);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = ku);
      },
      persist: function() {
      },
      isPersistent: ku
    }), e;
  }
  var Ll = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Hu = ia(Ll), _o = W({}, Ll, { view: 0, detail: 0 }), k1 = ia(_o), Rs, Cs, Do, qu = W({}, _o, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Os,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Do && (Do && t.type === "mousemove" ? (Rs = t.screenX - Do.screenX, Cs = t.screenY - Do.screenY) : Cs = Rs = 0, Do = t), Rs);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Cs;
    }
  }), rh = ia(qu), H1 = W({}, qu, { dataTransfer: 0 }), q1 = ia(H1), G1 = W({}, _o, { relatedTarget: 0 }), zs = ia(G1), j1 = W({}, Ll, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), X1 = ia(j1), Y1 = W({}, Ll, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), F1 = ia(Y1), V1 = W({}, Ll, { data: 0 }), sh = ia(V1), Q1 = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Z1 = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, K1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function J1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = K1[t]) ? !!e[t] : !1;
  }
  function Os() {
    return J1;
  }
  var W1 = W({}, _o, {
    key: function(t) {
      if (t.key) {
        var e = Q1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = Lu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Z1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Os,
    charCode: function(t) {
      return t.type === "keypress" ? Lu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Lu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), $1 = ia(W1), P1 = W({}, qu, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), ch = ia(P1), I1 = W({}, Ll, { submitter: 0 }), ty = ia(I1), ey = W({}, _o, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Os
  }), ny = ia(ey), ay = W({}, Ll, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), ly = ia(ay), iy = W({}, qu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), oy = ia(iy), uy = W({}, Ll, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ry = ia(uy), sy = [9, 13, 27, 32], _s = je && "CompositionEvent" in window, No = null;
  je && "documentMode" in document && (No = document.documentMode);
  var cy = je && "TextEvent" in window && !No, fh = je && (!_s || No && 8 < No && 11 >= No), dh = " ", hh = !1;
  function mh(t, e) {
    switch (t) {
      case "keyup":
        return sy.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function gh(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ki = !1;
  function fy(t, e) {
    switch (t) {
      case "compositionend":
        return gh(e);
      case "keypress":
        return e.which !== 32 ? null : (hh = !0, dh);
      case "textInput":
        return t = e.data, t === dh && hh ? null : t;
      default:
        return null;
    }
  }
  function dy(t, e) {
    if (ki)
      return t === "compositionend" || !_s && mh(t, e) ? (t = oh(), Uu = As = Ul = null, ki = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
          if (e.char && 1 < e.char.length)
            return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return fh && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var hy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
  };
  function vh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!hy[t.type] : e === "textarea";
  }
  function ph(t, e, n, a) {
    un ? yt ? yt.push(a) : yt = [a] : un = a, e = Gr(e, "onChange"), 0 < e.length && (n = new Hu(
      "onChange",
      "change",
      null,
      n,
      a
    ), t.push({ event: n, listeners: e }));
  }
  var Bo = null, Uo = null;
  function my(t) {
    lg(t, 0);
  }
  function Gu(t) {
    var e = Tt(t);
    if (It(e)) return t;
  }
  function yh(t, e) {
    if (t === "change") return e;
  }
  var bh = !1;
  if (je) {
    var Ds;
    if (je) {
      var Ns = "oninput" in document;
      if (!Ns) {
        var xh = document.createElement("div");
        xh.setAttribute("oninput", "return;"), Ns = typeof xh.oninput == "function";
      }
      Ds = Ns;
    } else Ds = !1;
    bh = Ds && (!document.documentMode || 9 < document.documentMode);
  }
  function wh() {
    Bo && (Bo.detachEvent("onpropertychange", Sh), Uo = Bo = null);
  }
  function Sh(t) {
    if (t.propertyName === "value" && Gu(Uo)) {
      var e = [];
      ph(
        e,
        Uo,
        t,
        Xa(t)
      ), Be(my, e);
    }
  }
  function gy(t, e, n) {
    t === "focusin" ? (wh(), Bo = e, Uo = n, Bo.attachEvent("onpropertychange", Sh)) : t === "focusout" && wh();
  }
  function vy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Gu(Uo);
  }
  function py(t, e) {
    if (t === "click") return Gu(e);
  }
  function yy(t, e) {
    if (t === "input" || t === "change")
      return Gu(e);
  }
  function by(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var pa = typeof Object.is == "function" ? Object.is : by;
  function Lo(t, e) {
    if (pa(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var o = n[a];
      if (!sa.call(e, o) || !pa(t[o], e[o]))
        return !1;
    }
    return !0;
  }
  function Bs(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Eh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Th(t, e) {
    var n = Eh(t);
    t = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = t + n.textContent.length, t <= e && a >= e)
          return { node: n, offset: e - t };
        t = a;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Eh(n);
    }
  }
  function Mh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Mh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Ah(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Bs(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Bs(t.document);
    }
    return e;
  }
  function Us(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var xy = je && "documentMode" in document && 11 >= document.documentMode, Hi = null, Ls = null, ko = null, ks = !1;
  function Rh(t, e, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ks || Hi == null || Hi !== Bs(a) || (a = Hi, "selectionStart" in a && Us(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ko && Lo(ko, a) || (ko = a, a = Gr(Ls, "onSelect"), 0 < a.length && (e = new Hu(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: a }), e.target = Hi)));
  }
  function di(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var qi = {
    animationend: di("Animation", "AnimationEnd"),
    animationiteration: di("Animation", "AnimationIteration"),
    animationstart: di("Animation", "AnimationStart"),
    transitionrun: di("Transition", "TransitionRun"),
    transitionstart: di("Transition", "TransitionStart"),
    transitioncancel: di("Transition", "TransitionCancel"),
    transitionend: di("Transition", "TransitionEnd")
  }, Hs = {}, Ch = {};
  je && (Ch = document.createElement("div").style, "AnimationEvent" in window || (delete qi.animationend.animation, delete qi.animationiteration.animation, delete qi.animationstart.animation), "TransitionEvent" in window || delete qi.transitionend.transition);
  function hi(t) {
    if (Hs[t]) return Hs[t];
    if (!qi[t]) return t;
    var e = qi[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in Ch)
        return Hs[t] = e[n];
    return t;
  }
  var zh = hi("animationend"), Oh = hi("animationiteration"), _h = hi("animationstart"), wy = hi("transitionrun"), Sy = hi("transitionstart"), Ey = hi("transitioncancel"), Dh = hi("transitionend"), Nh = /* @__PURE__ */ new Map(), qs = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  qs.push("scrollEnd");
  function Ya(t, e) {
    Nh.set(t, e), Ee(e, [t]);
  }
  var Ty = 0;
  function yl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Za.identifierPrefix;
    var n = Ty++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function Bh(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = io;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = t[n[a]];
        if (o != null) {
          if (o === "none") return "none";
          e = e == null ? o : e + (" " + o);
        }
      }
    return e ?? t.default;
  }
  function bl(t, e) {
    return t = Bh(t), e = Bh(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var ju = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var e = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(e)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Ca = [], Gi = 0, Gs = 0;
  function Xu() {
    for (var t = Gi, e = Gs = Gi = 0; e < t; ) {
      var n = Ca[e];
      Ca[e++] = null;
      var a = Ca[e];
      Ca[e++] = null;
      var o = Ca[e];
      Ca[e++] = null;
      var u = Ca[e];
      if (Ca[e++] = null, a !== null && o !== null) {
        var d = a.pending;
        d === null ? o.next = o : (o.next = d.next, d.next = o), a.pending = o;
      }
      u !== 0 && Uh(n, o, u);
    }
  }
  function Yu(t, e, n, a) {
    Ca[Gi++] = t, Ca[Gi++] = e, Ca[Gi++] = n, Ca[Gi++] = a, Gs |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function js(t, e, n, a) {
    return Yu(t, e, n, a), Fu(t);
  }
  function mi(t, e) {
    return Yu(t, null, null, e), Fu(t);
  }
  function Uh(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var o = !1, u = t.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (o = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, o && e !== null && (o = 31 - Ft(n), t = u.hiddenUpdates, a = t[o], a === null ? t[o] = [e] : a.push(e), e.lane = n | 536870912), u) : null;
  }
  function Fu(t) {
    if (50 < iu)
      throw iu = 0, Nr = null, Error(s(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var ji = {};
  function My(t, e, n, a) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ca(t, e, n, a) {
    return new My(t, e, n, a);
  }
  function Xs(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function xl(t, e) {
    var n = t.alternate;
    return n === null ? (n = ca(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function Lh(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Vu(t, e, n, a, o, u) {
    var d = 0;
    if (a = t, typeof a == "function") Xs(a) && (d = 1);
    else if (typeof a == "string")
      d = Ib(
        t,
        n,
        Zt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case $t:
          return t = ca(31, n, e, o), t.elementType = $t, t.lanes = u, t;
        case $:
          return gi(n.children, o, u, e);
        case j:
          d = 8, o |= 24;
          break;
        case Y:
          return t = ca(12, n, e, o | 2), t.elementType = Y, t.lanes = u, t;
        case tt:
          return t = ca(13, n, e, o), t.elementType = tt, t.lanes = u, t;
        case lt:
          return t = ca(19, n, e, o), t.elementType = lt, t.lanes = u, t;
        case Jt:
        case T:
          return t = o | 32, t = ca(30, n, e, t), t.elementType = T, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case rt:
                d = 10;
                break t;
              case ut:
                d = 9;
                break t;
              case F:
                d = 11;
                break t;
              case dt:
                d = 14;
                break t;
              case Ut:
                d = 16, a = null;
                break t;
            }
          d = 29, n = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ca(d, n, e, o), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function gi(t, e, n, a) {
    return t = ca(7, t, a, e), t.lanes = n, t;
  }
  function Ys(t, e, n) {
    return t = ca(6, t, null, e), t.lanes = n, t;
  }
  function kh(t) {
    var e = ca(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Fs(t, e, n) {
    return e = ca(
      4,
      t.children !== null ? t.children : [],
      t.key,
      e
    ), e.lanes = n, e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, e;
  }
  var Hh = /* @__PURE__ */ new WeakMap();
  function za(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = Hh.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: gn(e)
      }, Hh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: gn(e)
    };
  }
  var Xi = [], Yi = 0, Qu = null, Ho = 0, Oa = [], _a = 0, kl = null, Ia = 1, tl = "";
  function wl(t, e) {
    Xi[Yi++] = Ho, Xi[Yi++] = Qu, Qu = t, Ho = e;
  }
  function qh(t, e, n) {
    Oa[_a++] = Ia, Oa[_a++] = tl, Oa[_a++] = kl, kl = t;
    var a = Ia;
    t = tl;
    var o = 32 - Ft(a) - 1;
    a &= ~(1 << o), n += 1;
    var u = 32 - Ft(e) + o;
    if (30 < u) {
      var d = o - o % 5;
      u = (a & (1 << d) - 1).toString(32), a >>= d, o -= d, Ia = 1 << 32 - Ft(e) + o | n << o | a, tl = u + t;
    } else
      Ia = 1 << u | n << o | a, tl = t;
  }
  function Zu(t) {
    t.return !== null && (wl(t, 1), qh(t, 1, 0));
  }
  function Vs(t) {
    for (; t === Qu; )
      Qu = Xi[--Yi], Xi[Yi] = null, Ho = Xi[--Yi], Xi[Yi] = null;
    for (; t === kl; )
      kl = Oa[--_a], Oa[_a] = null, tl = Oa[--_a], Oa[_a] = null, Ia = Oa[--_a], Oa[_a] = null;
  }
  function Gh(t, e) {
    Oa[_a++] = Ia, Oa[_a++] = tl, Oa[_a++] = kl, Ia = e.id, tl = e.overflow, kl = t;
  }
  var Hn = null, Xe = null, ie = !1, Hl = null, Da = !1, Qs = Error(s(519));
  function ql(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qo(za(e, t)), Qs;
  }
  function jh(t) {
    var e = t.stateNode, n = t.type, a = t.memoizedProps;
    switch (e[x] = t, e[S] = a, n) {
      case "dialog":
        re("cancel", e), re("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        re("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < uu.length; n++)
          re(uu[n], e);
        break;
      case "source":
        re("error", e);
        break;
      case "img":
      case "image":
      case "link":
        re("error", e), re("load", e);
        break;
      case "details":
        re("toggle", e);
        break;
      case "input":
        re("invalid", e), Ke(
          e,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        re("invalid", e);
        break;
      case "textarea":
        re("invalid", e), Pa(e, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || rg(e.textContent, n) ? (a.popover != null && (re("beforetoggle", e), re("toggle", e)), a.onScroll != null && re("scroll", e), a.onScrollEnd != null && re("scrollend", e), a.onClick != null && (e.onclick = ve), e = !0) : e = !1, e || ql(t, !0);
  }
  function Ku(t) {
    for (Hn = t.return; Hn; )
      switch (Hn.tag) {
        case 5:
        case 31:
        case 13:
          Da = !1;
          return;
        case 27:
        case 3:
          Da = !0;
          return;
        default:
          Hn = Hn.return;
      }
  }
  function Fi(t) {
    if (t !== Hn) return !1;
    if (!ie) return Ku(t), ie = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Ef(t.type, t.memoizedProps)), n = !n), n && Xe && ql(t), Ku(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Xe = Rg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Xe = Rg(t);
    } else
      e === 27 ? (e = Xe, ei(t.type) ? (t = Df, Df = null, Xe = t) : Xe = e) : Xe = Hn ? Ba(t.stateNode.nextSibling) : null;
    return !0;
  }
  function vi() {
    Xe = Hn = null, ie = !1;
  }
  function Zs() {
    var t = Hl;
    return t !== null && (ha === null ? ha = t : ha.push.apply(
      ha,
      t
    ), Hl = null), t;
  }
  function qo(t) {
    Hl === null ? Hl = [t] : Hl.push(t);
  }
  var Ks = ge(null), pi = null, Sl = null;
  function Gl(t, e, n) {
    zt(Ks, e._currentValue), e._currentValue = n;
  }
  function El(t) {
    t._currentValue = Ks.current, he(Ks);
  }
  function Ju(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function Js(t, e, n, a) {
    var o = t.child;
    for (o !== null && (o.return = t); o !== null; ) {
      var u = o.dependencies;
      if (u !== null) {
        var d = o.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var y = u;
          u = o;
          for (var E = 0; E < e.length; E++)
            if (y.context === e[E]) {
              u.lanes |= n, y = u.alternate, y !== null && (y.lanes |= n), Ju(
                u.return,
                n,
                t
              ), a || (d = null);
              break t;
            }
          u = y.next;
        }
      } else if (o.tag === 18) {
        if (d = o.return, d === null) throw Error(s(341));
        d.lanes |= n, u = d.alternate, u !== null && (u.lanes |= n), Ju(d, n, t), d = null;
      } else
        o.tag === 13 && o.memoizedState !== null && o.memoizedState.dehydrated === null ? (o.lanes |= n, d = o.alternate, d !== null && (d.lanes |= n), Ju(
          o.return,
          n,
          t
        ), d = o.child, d = d !== null ? d.sibling : null) : d = o.child;
      if (d !== null) d.return = o;
      else
        for (d = o; d !== null; ) {
          if (d === t) {
            d = null;
            break;
          }
          if (o = d.sibling, o !== null) {
            o.return = d.return, d = o;
            break;
          }
          d = d.return;
        }
      o = d;
    }
  }
  function yi(t, e, n, a) {
    t = null;
    for (var o = e, u = !1; o !== null; ) {
      if (!u) {
        if ((o.flags & 524288) !== 0) u = !0;
        else if ((o.flags & 262144) !== 0) break;
      }
      if (o.tag === 10) {
        var d = o.alternate;
        if (d === null) throw Error(s(387));
        if (d = d.memoizedProps, d !== null) {
          var y = o.type;
          pa(o.pendingProps.value, d.value) || (t !== null ? t.push(y) : t = [y]);
        }
      } else if (o === Fe.current) {
        if (d = o.alternate, d === null) throw Error(s(387));
        d.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(vo) : t = [vo]);
      }
      o = o.return;
    }
    return t !== null && Js(
      e,
      t,
      n,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Wu(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!pa(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function bi(t) {
    pi = t, Sl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Xn(t) {
    return Xh(pi, t);
  }
  function $u(t, e) {
    return pi === null && bi(t), Xh(t, e);
  }
  function Xh(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, Sl === null) {
      if (t === null) throw Error(s(308));
      Sl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Sl = Sl.next = e;
    return n;
  }
  var Ay = typeof AbortController < "u" ? AbortController : function() {
    var t = [], e = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        t.push(a);
      }
    };
    this.abort = function() {
      e.aborted = !0, t.forEach(function(n) {
        return n();
      });
    };
  }, Ry = l.unstable_scheduleCallback, Cy = l.unstable_NormalPriority, Cn = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Ws() {
    return {
      controller: new Ay(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Go(t) {
    t.refCount--, t.refCount === 0 && Ry(Cy, function() {
      t.controller.abort();
    });
  }
  function Yh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var jo = null;
  function zy(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Xo = null, $s = 0, xi = 0, Vi = null;
  function Oy(t, e) {
    if (Xo === null) {
      var n = Xo = [];
      $s = 0, xi = mf(), Vi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return $s++, e.then(Fh, Fh), e;
  }
  function Fh() {
    if (--$s === 0 && (jo = null, Xo !== null)) {
      Vi !== null && (Vi.status = "fulfilled");
      var t = Xo;
      Xo = null, xi = 0, Vi = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function _y(t, e) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(o) {
        n.push(o);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var o = 0; o < n.length; o++) (0, n[o])(e);
      },
      function(o) {
        for (a.status = "rejected", a.reason = o, o = 0; o < n.length; o++)
          (0, n[o])(void 0);
      }
    ), a;
  }
  var Vh = st.S;
  st.S = function(t, e) {
    if (km = _t(), typeof e == "object" && e !== null && typeof e.then == "function" && Oy(t, e), jo !== null)
      for (var n = so; n !== null; )
        Yh(n, jo), n = n.next;
    if (n = t.types, n !== null) {
      for (var a = so; a !== null; )
        Yh(a, n), a = a.next;
      if (xi !== 0) {
        a = jo, a === null && (a = jo = []);
        for (var o = 0; o < n.length; o++) {
          var u = n[o];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    Vh !== null && Vh(t, e);
  };
  var wi = ge(null);
  function Ps() {
    var t = wi.current;
    return t !== null ? t : qe.pooledCache;
  }
  function Pu(t, e) {
    e === null ? zt(wi, wi.current) : zt(wi, e.pool);
  }
  function Qh() {
    var t = Ps();
    return t === null ? null : { parent: Cn._currentValue, pool: t };
  }
  var Qi = Error(s(460)), Is = Error(s(474)), Iu = Error(s(542)), tr = { then: function() {
  } };
  function Zh(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Kh(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(ve, ve), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Wh(t), t === void 0 && !("reason" in e) ? Error(s(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ve, ve);
        else {
          if (t = qe, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var o = e;
                o.status = "fulfilled", o.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var o = e;
                o.status = "rejected", o.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Wh(t), t;
        }
        throw Ei = e, Qi;
    }
  }
  function Si(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ei = n, Qi) : n;
    }
  }
  var Ei = null;
  function Jh() {
    if (Ei === null) throw Error(s(459));
    var t = Ei;
    return Ei = null, t;
  }
  function Wh(t) {
    if (t === Qi || t === Iu)
      throw Error(s(483));
  }
  var Zi = null, Yo = 0;
  function er(t) {
    var e = Yo;
    return Yo += 1, Zi === null && (Zi = []), Kh(Zi, t, e);
  }
  function jl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function nr(t, e) {
    throw e.$$typeof === at ? Error(s(525)) : (t = Object.prototype.toString.call(e), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function $h(t) {
    function e(N, C) {
      if (t) {
        var H = N.deletions;
        H === null ? (N.deletions = [C], N.flags |= 16) : H.push(C);
      }
    }
    function n(N, C) {
      if (!t) return null;
      for (; C !== null; )
        e(N, C), C = C.sibling;
      return null;
    }
    function a(N) {
      for (var C = /* @__PURE__ */ new Map(); N !== null; )
        N.key === null ? C.set(N.index, N) : C.set(N.key, N), N = N.sibling;
      return C;
    }
    function o(N, C) {
      return N = xl(N, C), N.index = 0, N.sibling = null, N;
    }
    function u(N, C, H) {
      return N.index = H, t ? (H = N.alternate, H !== null ? (H = H.index, H < C ? (N.flags |= 2, C) : H) : (N.flags |= 134217730, C)) : (N.flags |= 1048576, C);
    }
    function d(N) {
      return t && N.alternate === null && (N.flags |= 134217730), N;
    }
    function y(N, C, H, et) {
      return C === null || C.tag !== 6 ? (C = Ys(H, N.mode, et), C.return = N, C) : (C = o(C, H), C.return = N, C);
    }
    function E(N, C, H, et) {
      var At = H.type;
      return At === $ ? (N = Q(
        N,
        C,
        H.props.children,
        et,
        H.key
      ), jl(N, H), N) : C !== null && (C.elementType === At || typeof At == "object" && At !== null && At.$$typeof === Ut && Si(At) === C.type) ? (C = o(C, H.props), jl(C, H), C.return = N, C) : (C = Vu(
        H.type,
        H.key,
        H.props,
        null,
        N.mode,
        et
      ), jl(C, H), C.return = N, C);
    }
    function B(N, C, H, et) {
      return C === null || C.tag !== 4 || C.stateNode.containerInfo !== H.containerInfo || C.stateNode.implementation !== H.implementation ? (C = Fs(H, N.mode, et), C.return = N, C) : (C = o(C, H.children || []), C.return = N, C);
    }
    function Q(N, C, H, et, At) {
      return C === null || C.tag !== 7 ? (C = gi(
        H,
        N.mode,
        et,
        At
      ), C.return = N, C) : (C = o(C, H), C.return = N, C);
    }
    function nt(N, C, H) {
      if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint")
        return C = Ys(
          "" + C,
          N.mode,
          H
        ), C.return = N, C;
      if (typeof C == "object" && C !== null) {
        switch (C.$$typeof) {
          case Et:
            return H = Vu(
              C.type,
              C.key,
              C.props,
              null,
              N.mode,
              H
            ), jl(H, C), H.return = N, H;
          case Rt:
            return C = Fs(
              C,
              N.mode,
              H
            ), C.return = N, C;
          case Ut:
            return C = Si(C), nt(N, C, H);
        }
        if (Lt(C) || ht(C))
          return C = gi(
            C,
            N.mode,
            H,
            null
          ), C.return = N, C;
        if (typeof C.then == "function")
          return nt(N, er(C), H);
        if (C.$$typeof === rt)
          return nt(
            N,
            $u(N, C),
            H
          );
        nr(N, C);
      }
      return null;
    }
    function _(N, C, H, et) {
      var At = C !== null ? C.key : null;
      if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint")
        return At !== null ? null : y(N, C, "" + H, et);
      if (typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Et:
            return H.key === At ? E(N, C, H, et) : null;
          case Rt:
            return H.key === At ? B(N, C, H, et) : null;
          case Ut:
            return H = Si(H), _(N, C, H, et);
        }
        if (Lt(H) || ht(H))
          return At !== null ? null : Q(N, C, H, et, null);
        if (typeof H.then == "function")
          return _(
            N,
            C,
            er(H),
            et
          );
        if (H.$$typeof === rt)
          return _(
            N,
            C,
            $u(N, H),
            et
          );
        nr(N, H);
      }
      return null;
    }
    function q(N, C, H, et, At) {
      if (typeof et == "string" && et !== "" || typeof et == "number" || typeof et == "bigint")
        return N = N.get(H) || null, y(C, N, "" + et, At);
      if (typeof et == "object" && et !== null) {
        switch (et.$$typeof) {
          case Et:
            return N = N.get(
              et.key === null ? H : et.key
            ) || null, E(C, N, et, At);
          case Rt:
            return N = N.get(
              et.key === null ? H : et.key
            ) || null, B(C, N, et, At);
          case Ut:
            return et = Si(et), q(
              N,
              C,
              H,
              et,
              At
            );
        }
        if (Lt(et) || ht(et))
          return N = N.get(H) || null, Q(C, N, et, At, null);
        if (typeof et.then == "function")
          return q(
            N,
            C,
            H,
            er(et),
            At
          );
        if (et.$$typeof === rt)
          return q(
            N,
            C,
            H,
            $u(C, et),
            At
          );
        nr(C, et);
      }
      return null;
    }
    function xt(N, C, H, et) {
      for (var At = null, fe = null, Ht = C, Qt = C = 0, _n = null; Ht !== null && Qt < H.length; Qt++) {
        Ht.index > Qt ? (_n = Ht, Ht = null) : _n = Ht.sibling;
        var me = _(
          N,
          Ht,
          H[Qt],
          et
        );
        if (me === null) {
          Ht === null && (Ht = _n);
          break;
        }
        t && Ht && me.alternate === null && e(N, Ht), C = u(me, C, Qt), fe === null ? At = me : fe.sibling = me, fe = me, Ht = _n;
      }
      if (Qt === H.length)
        return n(N, Ht), ie && wl(N, Qt), At;
      if (Ht === null) {
        for (; Qt < H.length; Qt++)
          Ht = nt(N, H[Qt], et), Ht !== null && (C = u(
            Ht,
            C,
            Qt
          ), fe === null ? At = Ht : fe.sibling = Ht, fe = Ht);
        return ie && wl(N, Qt), At;
      }
      for (Ht = a(Ht); Qt < H.length; Qt++)
        _n = q(
          Ht,
          N,
          Qt,
          H[Qt],
          et
        ), _n !== null && (t && (me = _n.alternate, me !== null && Ht.delete(me.key === null ? Qt : me.key)), C = u(
          _n,
          C,
          Qt
        ), fe === null ? At = _n : fe.sibling = _n, fe = _n);
      return t && Ht.forEach(function(oi) {
        return e(N, oi);
      }), ie && wl(N, Qt), At;
    }
    function Ot(N, C, H, et) {
      if (H == null) throw Error(s(151));
      for (var At = null, fe = null, Ht = C, Qt = C = 0, _n = null, me = H.next(); Ht !== null && !me.done; Qt++, me = H.next()) {
        Ht.index > Qt ? (_n = Ht, Ht = null) : _n = Ht.sibling;
        var oi = _(N, Ht, me.value, et);
        if (oi === null) {
          Ht === null && (Ht = _n);
          break;
        }
        t && Ht && oi.alternate === null && e(N, Ht), C = u(oi, C, Qt), fe === null ? At = oi : fe.sibling = oi, fe = oi, Ht = _n;
      }
      if (me.done)
        return n(N, Ht), ie && wl(N, Qt), At;
      if (Ht === null) {
        for (; !me.done; Qt++, me = H.next())
          me = nt(N, me.value, et), me !== null && (C = u(me, C, Qt), fe === null ? At = me : fe.sibling = me, fe = me);
        return ie && wl(N, Qt), At;
      }
      for (Ht = a(Ht); !me.done; Qt++, me = H.next())
        me = q(Ht, N, Qt, me.value, et), me !== null && (t && (_n = me.alternate, _n !== null && Ht.delete(
          _n.key === null ? Qt : _n.key
        )), C = u(me, C, Qt), fe === null ? At = me : fe.sibling = me, fe = me);
      return t && Ht.forEach(function(f2) {
        return e(N, f2);
      }), ie && wl(N, Qt), At;
    }
    function ee(N, C, H, et) {
      if (typeof H == "object" && H !== null && H.type === $ && H.key === null && H.props.ref === void 0 && (H = H.props.children), typeof H == "object" && H !== null) {
        switch (H.$$typeof) {
          case Et:
            t: {
              for (var At = H.key; C !== null; ) {
                if (C.key === At) {
                  if (At = H.type, At === $) {
                    if (C.tag === 7) {
                      n(
                        N,
                        C.sibling
                      ), et = o(
                        C,
                        H.props.children
                      ), jl(et, H), et.return = N, N = et;
                      break t;
                    }
                  } else if (C.elementType === At || typeof At == "object" && At !== null && At.$$typeof === Ut && Si(At) === C.type) {
                    n(
                      N,
                      C.sibling
                    ), et = o(C, H.props), jl(et, H), et.return = N, N = et;
                    break t;
                  }
                  n(N, C);
                  break;
                } else e(N, C);
                C = C.sibling;
              }
              H.type === $ ? (et = gi(
                H.props.children,
                N.mode,
                et,
                H.key
              ), jl(et, H), et.return = N, N = et) : (et = Vu(
                H.type,
                H.key,
                H.props,
                null,
                N.mode,
                et
              ), jl(et, H), et.return = N, N = et);
            }
            return d(N);
          case Rt:
            t: {
              for (At = H.key; C !== null; ) {
                if (C.key === At)
                  if (C.tag === 4 && C.stateNode.containerInfo === H.containerInfo && C.stateNode.implementation === H.implementation) {
                    n(
                      N,
                      C.sibling
                    ), et = o(C, H.children || []), et.return = N, N = et;
                    break t;
                  } else {
                    n(N, C);
                    break;
                  }
                else e(N, C);
                C = C.sibling;
              }
              et = Fs(H, N.mode, et), et.return = N, N = et;
            }
            return d(N);
          case Ut:
            return H = Si(H), ee(
              N,
              C,
              H,
              et
            );
        }
        if (Lt(H))
          return xt(
            N,
            C,
            H,
            et
          );
        if (ht(H)) {
          if (At = ht(H), typeof At != "function") throw Error(s(150));
          return H = At.call(H), Ot(
            N,
            C,
            H,
            et
          );
        }
        if (typeof H.then == "function")
          return ee(
            N,
            C,
            er(H),
            et
          );
        if (H.$$typeof === rt)
          return ee(
            N,
            C,
            $u(N, H),
            et
          );
        nr(N, H);
      }
      return typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint" ? (H = "" + H, C !== null && C.tag === 6 ? (n(N, C.sibling), et = o(C, H), et.return = N, N = et) : (n(N, C), et = Ys(H, N.mode, et), et.return = N, N = et), d(N)) : n(N, C);
    }
    return function(N, C, H, et) {
      try {
        Yo = 0;
        var At = ee(
          N,
          C,
          H,
          et
        );
        return Zi = null, At;
      } catch (Ht) {
        if (Ht === Qi || Ht === Iu) throw Ht;
        var fe = ca(29, Ht, null, N.mode);
        return fe.lanes = et, fe.return = N, fe;
      }
    };
  }
  var Ti = $h(!0), Ph = $h(!1), Xl = !1;
  function tc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function ec(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Yl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Fl(t, e, n) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Se & 2) !== 0) {
      var o = a.pending;
      return o === null ? e.next = e : (e.next = o.next, o.next = e), a.pending = e, e = Fu(t), Uh(t, null, n), e;
    }
    return Yu(t, a, e, n), Fu(t);
  }
  function Fo(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, dn(t, n);
    }
  }
  function nc(t, e) {
    var n = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var o = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? o = u = d : u = u.next = d, n = n.next;
        } while (n !== null);
        u === null ? o = u = e : u = u.next = e;
      } else o = u = e;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: o,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var ac = !1;
  function Vo() {
    if (ac) {
      var t = Vi;
      if (t !== null) throw t;
    }
  }
  function Qo(t, e, n, a) {
    ac = !1;
    var o = t.updateQueue;
    Xl = !1;
    var u = o.firstBaseUpdate, d = o.lastBaseUpdate, y = o.shared.pending;
    if (y !== null) {
      o.shared.pending = null;
      var E = y, B = E.next;
      E.next = null, d === null ? u = B : d.next = B, d = E;
      var Q = t.alternate;
      Q !== null && (Q = Q.updateQueue, y = Q.lastBaseUpdate, y !== d && (y === null ? Q.firstBaseUpdate = B : y.next = B, Q.lastBaseUpdate = E));
    }
    if (u !== null) {
      var nt = o.baseState;
      d = 0, Q = B = E = null, y = u;
      do {
        var _ = y.lane & -536870913, q = _ !== y.lane;
        if (q ? (ce & _) === _ : (a & _) === _) {
          _ !== 0 && _ === xi && (ac = !0), Q !== null && (Q = Q.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          t: {
            var xt = t, Ot = y;
            _ = e;
            var ee = n;
            switch (Ot.tag) {
              case 1:
                if (xt = Ot.payload, typeof xt == "function") {
                  nt = xt.call(ee, nt, _);
                  break t;
                }
                nt = xt;
                break t;
              case 3:
                xt.flags = xt.flags & -65537 | 128;
              case 0:
                if (xt = Ot.payload, _ = typeof xt == "function" ? xt.call(ee, nt, _) : xt, _ == null) break t;
                nt = W({}, nt, _);
                break t;
              case 2:
                Xl = !0;
            }
          }
          _ = y.callback, _ !== null && (t.flags |= 64, q && (t.flags |= 8192), q = o.callbacks, q === null ? o.callbacks = [_] : q.push(_));
        } else
          q = {
            lane: _,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, Q === null ? (B = Q = q, E = nt) : Q = Q.next = q, d |= _;
        if (y = y.next, y === null) {
          if (y = o.shared.pending, y === null)
            break;
          q = y, y = q.next, q.next = null, o.lastBaseUpdate = q, o.shared.pending = null;
        }
      } while (!0);
      Q === null && (E = nt), o.baseState = E, o.firstBaseUpdate = B, o.lastBaseUpdate = Q, u === null && (o.shared.lanes = 0), $l |= d, t.lanes = d, t.memoizedState = nt;
    }
  }
  function Ih(t, e) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(e);
  }
  function t0(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Ih(n[t], e);
  }
  var Vl = ge(null), ar = ge(0);
  function e0(t, e) {
    t = Cl, zt(ar, t), zt(Vl, e), Cl = t | e.baseLanes;
  }
  function lc() {
    zt(ar, Cl), zt(Vl, Vl.current);
  }
  function ic() {
    Cl = ar.current, he(Vl), he(ar);
  }
  var Yn = ge(null), Wn = null;
  function Ql(t) {
    var e = t.alternate;
    zt(Fn, Fn.current & 1), zt(Yn, t), Wn === null && (e === null || Vl.current !== null || e.memoizedState !== null) && (Wn = t);
  }
  function oc(t) {
    zt(Fn, Fn.current), zt(Yn, t), Wn === null && (Wn = t);
  }
  function n0(t) {
    t.tag === 22 ? (zt(Fn, Fn.current), zt(Yn, t), Wn === null && (Wn = t)) : Zl();
  }
  function Zl() {
    zt(Fn, Fn.current), zt(Yn, Yn.current);
  }
  function ya(t) {
    he(Yn), Wn === t && (Wn = null), he(Fn);
  }
  var Fn = ge(0);
  function Zo(t, e) {
    zt(Yn, Yn.current), zt(Fn, e);
  }
  function uc(t) {
    he(Fn), he(Yn), Wn === t && (Wn = null);
  }
  function lr(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Of(n) || _f(n)))
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== "independent") {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        e.child.return = e, e = e.child;
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      e.sibling.return = e.return, e = e.sibling;
    }
    return null;
  }
  var Tl = 0, te = null, Ue = null, zn = null, ir = !1, Ki = !1, Mi = !1, or = 0, Ko = 0, Ji = null, Dy = 0;
  function yn() {
    throw Error(s(321));
  }
  function rc(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!pa(t[n], e[n])) return !1;
    return !0;
  }
  function sc(t, e, n, a, o, u) {
    return Tl = u, te = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, st.H = t === null || t.memoizedState === null ? q0 : G0, Mi = !1, u = n(a, o), Mi = !1, Ki && (u = l0(
      e,
      n,
      a,
      o
    )), a0(t), u;
  }
  function a0(t) {
    st.H = hr;
    var e = Ue !== null && Ue.next !== null;
    if (Tl = 0, zn = Ue = te = null, ir = !1, Ko = 0, Ji = null, e) throw Error(s(300));
    t === null || On || (t = t.dependencies, t !== null && Wu(t) && (On = !0));
  }
  function l0(t, e, n, a) {
    te = t;
    var o = 0;
    do {
      if (Ki && (Ji = null), Ko = 0, Ki = !1, 25 <= o) throw Error(s(301));
      if (o += 1, zn = Ue = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      st.H = Gy, u = e(n, a);
    } while (Ki);
    return u;
  }
  function Ny() {
    var t = st.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Jo(e) : e, t = t.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== t && (te.flags |= 1024), e;
  }
  function cc() {
    var t = or !== 0;
    return or = 0, t;
  }
  function fc(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function dc(t) {
    if (ir) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ir = !1;
    }
    Tl = 0, zn = Ue = te = null, Ki = !1, Ko = or = 0, Ji = null;
  }
  function oa() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return zn === null ? te.memoizedState = zn = t : zn = zn.next = t, zn;
  }
  function En() {
    if (Ue === null) {
      var t = te.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ue.next;
    var e = zn === null ? te.memoizedState : zn.next;
    if (e !== null)
      zn = e, Ue = t;
    else {
      if (t === null)
        throw te.alternate === null ? Error(s(467)) : Error(s(310));
      Ue = t, t = {
        memoizedState: Ue.memoizedState,
        baseState: Ue.baseState,
        baseQueue: Ue.baseQueue,
        queue: Ue.queue,
        next: null
      }, zn === null ? te.memoizedState = zn = t : zn = zn.next = t;
    }
    return zn;
  }
  function ur() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Jo(t) {
    var e = Ko;
    return Ko += 1, Ji === null && (Ji = []), t = Kh(Ji, t, e), e = te, (zn === null ? e.memoizedState : zn.next) === null && (e = e.alternate, st.H = e === null || e.memoizedState === null ? q0 : G0), t;
  }
  function rr(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Jo(t);
      if (t.$$typeof === I) return;
      if (t.$$typeof === rt) return Xn(t);
    }
    throw Error(s(438, String(t)));
  }
  function hc(t) {
    var e = null, n = te.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var a = te.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(o) {
          return o.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = ur(), te.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++)
        n[a] = pt;
    return e.index++, n;
  }
  function Ml(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function sr(t) {
    var e = En();
    return mc(e, Ue, t);
  }
  function mc(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = n;
    var o = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (o !== null) {
        var d = o.next;
        o.next = u.next, u.next = d;
      }
      e.baseQueue = o = u, a.pending = null;
    }
    if (u = t.baseState, o === null) t.memoizedState = u;
    else {
      e = o.next;
      var y = d = null, E = null, B = e, Q = !1;
      do {
        var nt = B.lane & -536870913;
        if (nt !== B.lane ? (ce & nt) === nt : (Tl & nt) === nt) {
          var _ = B.revertLane;
          if (_ === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: B.action,
              hasEagerState: B.hasEagerState,
              eagerState: B.eagerState,
              next: null
            }), nt === xi && (Q = !0);
          else if ((Tl & _) === _) {
            B = B.next, _ === xi && (Q = !0);
            continue;
          } else
            nt = {
              lane: 0,
              revertLane: B.revertLane,
              gesture: null,
              action: B.action,
              hasEagerState: B.hasEagerState,
              eagerState: B.eagerState,
              next: null
            }, E === null ? (y = E = nt, d = u) : E = E.next = nt, te.lanes |= _, $l |= _;
          nt = B.action, Mi && n(u, nt), u = B.hasEagerState ? B.eagerState : n(u, nt);
        } else
          _ = {
            lane: nt,
            revertLane: B.revertLane,
            gesture: B.gesture,
            action: B.action,
            hasEagerState: B.hasEagerState,
            eagerState: B.eagerState,
            next: null
          }, E === null ? (y = E = _, d = u) : E = E.next = _, te.lanes |= nt, $l |= nt;
        B = B.next;
      } while (B !== null && B !== e);
      if (E === null ? d = u : E.next = y, !pa(u, t.memoizedState) && (On = !0, Q && (n = Vi, n !== null)))
        throw n;
      t.memoizedState = u, t.baseState = d, t.baseQueue = E, a.lastRenderedState = u;
    }
    return o === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function gc(t) {
    var e = En(), n = e.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch, o = n.pending, u = e.memoizedState;
    if (o !== null) {
      n.pending = null;
      var d = o = o.next;
      do
        u = t(u, d.action), d = d.next;
      while (d !== o);
      pa(u, e.memoizedState) || (On = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u;
    }
    return [u, a];
  }
  function i0(t, e, n) {
    var a = te, o = En(), u = ie;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = e();
    var d = !pa(
      (Ue || o).memoizedState,
      n
    );
    if (d && (o.memoizedState = n, On = !0), o = o.queue, yc(r0.bind(null, a, o, t), [
      t
    ]), t = o.getSnapshot !== e || d || zn !== null && (zn.memoizedState.tag & 1) !== 0, Wi(
      t ? 9 : 8,
      { destroy: void 0 },
      u0.bind(null, a, o, n, e),
      null
    ), t) {
      if (a.flags |= 2048, qe === null) throw Error(s(349));
      u || (Tl & 127) !== 0 || o0(a, e, n);
    }
    return n;
  }
  function o0(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = te.updateQueue, e === null ? (e = ur(), te.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function u0(t, e, n, a) {
    e.value = n, e.getSnapshot = a, s0(e) && c0(t);
  }
  function r0(t, e, n) {
    return n(function() {
      s0(e) && c0(t);
    });
  }
  function s0(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !pa(t, n);
    } catch {
      return !0;
    }
  }
  function c0(t) {
    var e = mi(t, 2);
    e !== null && ma(e, t, 2);
  }
  function vc(t) {
    var e = oa();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Mi) {
        Nn(!0);
        try {
          n();
        } finally {
          Nn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ml,
      lastRenderedState: t
    }, e;
  }
  function f0(t, e, n, a) {
    return t.baseState = n, mc(
      t,
      Ue,
      typeof a == "function" ? a : Ml
    );
  }
  function By(t, e, n, a, o) {
    if (dr(t)) throw Error(s(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: o,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          u.listeners.push(d);
        }
      };
      st.T !== null ? n(!0) : u.isTransition = !1, a(u), n = e.pending, n === null ? (u.next = e.pending = u, d0(e, u)) : (u.next = n.next, e.pending = n.next = u);
    }
  }
  function d0(t, e) {
    var n = e.action, a = e.payload, o = t.state;
    if (e.isTransition) {
      var u = st.T, d = {};
      d.types = u !== null ? u.types : null, st.T = d;
      try {
        var y = n(o, a), E = st.S;
        E !== null && E(d, y), h0(t, e, y);
      } catch (B) {
        pc(t, e, B);
      } finally {
        u !== null && d.types !== null && (u.types = d.types), st.T = u;
      }
    } else
      try {
        u = n(o, a), h0(t, e, u);
      } catch (B) {
        pc(t, e, B);
      }
  }
  function h0(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        m0(t, e, a);
      },
      function(a) {
        return pc(t, e, a);
      }
    ) : m0(t, e, n);
  }
  function m0(t, e, n) {
    e.status = "fulfilled", e.value = n, g0(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, d0(t, n)));
  }
  function pc(t, e, n) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = n, g0(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function g0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function v0(t, e) {
    return e;
  }
  function p0(t, e) {
    if (ie) {
      var n = qe.formState;
      if (n !== null) {
        t: {
          var a = te;
          if (ie) {
            if (Xe) {
              e: {
                for (var o = Xe, u = Da; o.nodeType !== 8; ) {
                  if (!u) {
                    o = null;
                    break e;
                  }
                  if (o = Ba(
                    o.nextSibling
                  ), o === null) {
                    o = null;
                    break e;
                  }
                }
                u = o.data, o = u === "F!" || u === "F" ? o : null;
              }
              if (o) {
                Xe = Ba(
                  o.nextSibling
                ), a = o.data === "F!";
                break t;
              }
            }
            ql(a);
          }
          a = !1;
        }
        a && (e = n[0]);
      }
    }
    return n = oa(), n.memoizedState = n.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: v0,
      lastRenderedState: e
    }, n.queue = a, n = L0.bind(
      null,
      te,
      a
    ), a.dispatch = n, a = vc(!1), u = Ec.bind(
      null,
      te,
      !1,
      a.queue
    ), a = oa(), o = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = o, n = By.bind(
      null,
      te,
      o,
      u,
      n
    ), o.dispatch = n, a.memoizedState = t, [e, n, !1];
  }
  function y0(t) {
    var e = En();
    return b0(e, Ue, t);
  }
  function b0(t, e, n) {
    if (e = mc(
      t,
      e,
      v0
    )[0], t = sr(Ml)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Jo(e);
      } catch (d) {
        throw d === Qi ? Iu : d;
      }
    else a = e;
    e = En();
    var o = e.queue, u = o.dispatch;
    return n !== e.memoizedState && (te.flags |= 2048, Wi(
      9,
      { destroy: void 0 },
      Uy.bind(null, o, n),
      null
    )), [a, u, t];
  }
  function Uy(t, e) {
    t.action = e;
  }
  function x0(t) {
    var e = En(), n = Ue;
    if (n !== null)
      return b0(e, n, t);
    En(), e = e.memoizedState, n = En();
    var a = n.queue.dispatch;
    return n.memoizedState = t, [e, a, !1];
  }
  function Wi(t, e, n, a) {
    return t = { tag: t, create: n, deps: a, inst: e, next: null }, e = te.updateQueue, e === null && (e = ur(), te.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (a = n.next, n.next = t, t.next = a, e.lastEffect = t), t;
  }
  function w0() {
    return En().memoizedState;
  }
  function cr(t, e, n, a) {
    var o = oa();
    te.flags |= t, o.memoizedState = Wi(
      1 | e,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function fr(t, e, n, a) {
    var o = En();
    a = a === void 0 ? null : a;
    var u = o.memoizedState.inst;
    Ue !== null && a !== null && rc(a, Ue.memoizedState.deps) ? o.memoizedState = Wi(e, u, n, a) : (te.flags |= t, o.memoizedState = Wi(
      1 | e,
      u,
      n,
      a
    ));
  }
  function S0(t, e) {
    cr(8390656, 8, t, e);
  }
  function yc(t, e) {
    fr(2048, 8, t, e);
  }
  function Ly(t) {
    te.flags |= 4;
    var e = te.updateQueue;
    if (e === null)
      e = ur(), te.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function E0(t) {
    var e = En().memoizedState;
    return Ly({ ref: e, nextImpl: t }), function() {
      if ((Se & 2) !== 0) throw Error(s(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function T0(t, e) {
    return fr(4, 2, t, e);
  }
  function M0(t, e) {
    return fr(4, 4, t, e);
  }
  function A0(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function() {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return t = t(), e.current = t, function() {
        e.current = null;
      };
  }
  function R0(t, e, n) {
    n = n != null ? n.concat([t]) : null, fr(4, 4, A0.bind(null, e, t), n);
  }
  function bc() {
  }
  function C0(t, e) {
    var n = En();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && rc(e, a[1]) ? a[0] : (n.memoizedState = [t, e], t);
  }
  function z0(t, e) {
    var n = En();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && rc(e, a[1]))
      return a[0];
    if (a = t(), Mi) {
      Nn(!0);
      try {
        t();
      } finally {
        Nn(!1);
      }
    }
    return n.memoizedState = [a, e], a;
  }
  function xc(t, e, n) {
    return n === void 0 || (Tl & 1073741824) !== 0 && (ce & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = qm(), te.lanes |= t, $l |= t, n);
  }
  function O0(t, e, n, a) {
    return pa(n, e) ? n : Vl.current !== null ? (t = xc(t, n, a), pa(t, e) || (On = !0), t) : (Tl & 106) === 0 || (Tl & 1073741824) !== 0 && (ce & 261930) === 0 ? (On = !0, t.memoizedState = n) : (t = qm(), te.lanes |= t, $l |= t, e);
  }
  function _0(t, e, n, a, o) {
    var u = Mt.p;
    Mt.p = u !== 0 && 8 > u ? u : 8;
    var d = st.T, y = {};
    y.types = d !== null ? d.types : null, st.T = y, Ec(t, !1, e, n);
    try {
      var E = o(), B = st.S;
      if (B !== null && B(y, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var Q = _y(
          E,
          a
        );
        Wo(
          t,
          e,
          Q,
          Sa(t)
        );
      } else
        Wo(
          t,
          e,
          a,
          Sa(t)
        );
    } catch (nt) {
      Wo(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: nt },
        Sa()
      );
    } finally {
      Mt.p = u, d !== null && y.types !== null && (d.types = y.types), st.T = d;
    }
  }
  function ky() {
  }
  function wc(t, e, n, a) {
    if (t.tag !== 5) throw Error(s(476));
    var o = D0(t).queue;
    _0(
      t,
      o,
      e,
      Me,
      n === null ? ky : function() {
        return N0(t), n(a);
      }
    );
  }
  function D0(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Me,
      baseState: Me,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ml,
        lastRenderedState: Me
      },
      next: null
    };
    var n = {};
    return e.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ml,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function N0(t) {
    var e = D0(t);
    e.next === null && (e = t.alternate.memoizedState), Wo(
      t,
      e.next.queue,
      {},
      Sa()
    );
  }
  function Sc() {
    return Xn(vo);
  }
  function B0() {
    return En().memoizedState;
  }
  function U0() {
    return En().memoizedState;
  }
  function Hy(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Sa();
          t = Yl(n);
          var a = Fl(e, t, n);
          a !== null && (ma(a, e, n), Fo(a, e, n)), e = { cache: Ws() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function qy(t, e, n) {
    var a = Sa();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, dr(t) ? k0(e, n) : (n = js(t, e, n, a), n !== null && (ma(n, t, a), H0(n, e, a)));
  }
  function L0(t, e, n) {
    var a = Sa();
    Wo(t, e, n, a);
  }
  function Wo(t, e, n, a) {
    var o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (dr(t)) k0(e, o);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var d = e.lastRenderedState, y = u(d, n);
          if (o.hasEagerState = !0, o.eagerState = y, pa(y, d))
            return Yu(t, e, o, 0), qe === null && Xu(), !1;
        } catch {
        }
      if (n = js(t, e, o, a), n !== null)
        return ma(n, t, a), H0(n, e, a), !0;
    }
    return !1;
  }
  function Ec(t, e, n, a) {
    if (a = {
      lane: 2,
      revertLane: mf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, dr(t)) {
      if (e) throw Error(s(479));
    } else
      e = js(
        t,
        n,
        a,
        2
      ), e !== null && ma(e, t, 2);
  }
  function dr(t) {
    var e = t.alternate;
    return t === te || e !== null && e === te;
  }
  function k0(t, e) {
    Ki = ir = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function H0(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, dn(t, n);
    }
  }
  var hr = {
    readContext: Xn,
    use: rr,
    useCallback: yn,
    useContext: yn,
    useEffect: yn,
    useImperativeHandle: yn,
    useLayoutEffect: yn,
    useInsertionEffect: yn,
    useMemo: yn,
    useReducer: yn,
    useRef: yn,
    useState: yn,
    useDebugValue: yn,
    useDeferredValue: yn,
    useTransition: yn,
    useSyncExternalStore: yn,
    useId: yn,
    useHostTransitionStatus: yn,
    useFormState: yn,
    useActionState: yn,
    useOptimistic: yn,
    useMemoCache: yn,
    useCacheRefresh: yn,
    useEffectEvent: yn
  }, q0 = {
    readContext: Xn,
    use: rr,
    useCallback: function(t, e) {
      return oa().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Xn,
    useEffect: S0,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, cr(
        4194308,
        4,
        A0.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return cr(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      cr(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = oa();
      e = e === void 0 ? null : e;
      var a = t();
      if (Mi) {
        Nn(!0);
        try {
          t();
        } finally {
          Nn(!1);
        }
      }
      return n.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, n) {
      var a = oa();
      if (n !== void 0) {
        var o = n(e);
        if (Mi) {
          Nn(!0);
          try {
            n(e);
          } finally {
            Nn(!1);
          }
        }
      } else o = e;
      return a.memoizedState = a.baseState = o, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: o
      }, a.queue = t, t = t.dispatch = qy.bind(
        null,
        te,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = oa();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = vc(t);
      var e = t.queue, n = L0.bind(null, te, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var n = oa();
      return xc(n, t, e);
    },
    useTransition: function() {
      var t = vc(!1);
      return t = _0.bind(
        null,
        te,
        t.queue,
        !0,
        !1
      ), oa().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var a = te, o = oa();
      if (ie) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = e(), qe === null)
          throw Error(s(349));
        (ce & 127) !== 0 || o0(a, e, n);
      }
      o.memoizedState = n;
      var u = { value: n, getSnapshot: e };
      return o.queue = u, S0(r0.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, Wi(
        9,
        { destroy: void 0 },
        u0.bind(
          null,
          a,
          u,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = oa(), e = qe.identifierPrefix;
      if (ie) {
        var n = tl, a = Ia;
        n = (a & ~(1 << 32 - Ft(a) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = or++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = Dy++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Sc,
    useFormState: p0,
    useActionState: p0,
    useOptimistic: function(t) {
      var e = oa();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = Ec.bind(
        null,
        te,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: hc,
    useCacheRefresh: function() {
      return oa().memoizedState = Hy.bind(
        null,
        te
      );
    },
    useEffectEvent: function(t) {
      var e = oa(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((Se & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, G0 = {
    readContext: Xn,
    use: rr,
    useCallback: C0,
    useContext: Xn,
    useEffect: yc,
    useImperativeHandle: R0,
    useInsertionEffect: T0,
    useLayoutEffect: M0,
    useMemo: z0,
    useReducer: sr,
    useRef: w0,
    useState: function() {
      return sr(Ml);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var n = En();
      return O0(
        n,
        Ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = sr(Ml)[0], e = En().memoizedState;
      return [
        typeof t == "boolean" ? t : Jo(t),
        e
      ];
    },
    useSyncExternalStore: i0,
    useId: B0,
    useHostTransitionStatus: Sc,
    useFormState: y0,
    useActionState: y0,
    useOptimistic: function(t, e) {
      var n = En();
      return f0(n, Ue, t, e);
    },
    useMemoCache: hc,
    useCacheRefresh: U0,
    useEffectEvent: E0
  }, Gy = {
    readContext: Xn,
    use: rr,
    useCallback: C0,
    useContext: Xn,
    useEffect: yc,
    useImperativeHandle: R0,
    useInsertionEffect: T0,
    useLayoutEffect: M0,
    useMemo: z0,
    useReducer: gc,
    useRef: w0,
    useState: function() {
      return gc(Ml);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var n = En();
      return Ue === null ? xc(n, t, e) : O0(
        n,
        Ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = gc(Ml)[0], e = En().memoizedState;
      return [
        typeof t == "boolean" ? t : Jo(t),
        e
      ];
    },
    useSyncExternalStore: i0,
    useId: B0,
    useHostTransitionStatus: Sc,
    useFormState: x0,
    useActionState: x0,
    useOptimistic: function(t, e) {
      var n = En();
      return Ue !== null ? f0(n, Ue, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: hc,
    useCacheRefresh: U0,
    useEffectEvent: E0
  };
  function Tc(t, e, n, a) {
    e = t.memoizedState, n = n(a, e), n = n == null ? e : W({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Mc = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var a = Sa(), o = Yl(a);
      o.payload = e, n != null && (o.callback = n), e = Fl(t, o, a), e !== null && (ma(e, t, a), Fo(e, t, a));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var a = Sa(), o = Yl(a);
      o.tag = 1, o.payload = e, n != null && (o.callback = n), e = Fl(t, o, a), e !== null && (ma(e, t, a), Fo(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Sa(), a = Yl(n);
      a.tag = 2, e != null && (a.callback = e), e = Fl(t, a, n), e !== null && (ma(e, t, n), Fo(e, t, n));
    }
  };
  function j0(t, e, n, a, o, u, d) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, d) : e.prototype && e.prototype.isPureReactComponent ? !Lo(n, a) || !Lo(o, u) : !0;
  }
  function X0(t, e, n, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a), e.state !== t && Mc.enqueueReplaceState(e, e.state, null);
  }
  function Ai(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var a in e)
        a !== "ref" && (n[a] = e[a]);
    }
    if (t = t.defaultProps) {
      n === e && (n = W({}, n));
      for (var o in t)
        n[o] === void 0 && (n[o] = t[o]);
    }
    return n;
  }
  function Y0(t) {
    ju(t);
  }
  function F0(t) {
    console.error(t);
  }
  function V0(t) {
    ju(t);
  }
  function mr(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Q0(t, e, n) {
    try {
      var a = t.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Ac(t, e, n) {
    return n = Yl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      mr(t, e);
    }, n;
  }
  function Z0(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function K0(t, e, n, a) {
    var o = n.type.getDerivedStateFromError;
    if (typeof o == "function") {
      var u = a.value;
      t.payload = function() {
        return o(u);
      }, t.callback = function() {
        Q0(e, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (t.callback = function() {
      Q0(e, n, a), typeof o != "function" && (Pl === null ? Pl = /* @__PURE__ */ new Set([this]) : Pl.add(this));
      var y = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function jy(t, e, n, a, o) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = n.alternate, e !== null && yi(
        e,
        n,
        o,
        !0
      ), n = Yn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Wn === null ? Ur() : n.alternate === null && bn === 0 && (bn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, a === tr ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ff(t, a, o)), !1;
          case 22:
            return n.flags |= 65536, a === tr ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), ff(t, a, o)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return ff(t, a, o), Ur(), !1;
    }
    if (ie)
      return e = Yn.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, a !== Qs && (t = Error(s(422), { cause: a }), qo(za(t, n)))) : (a !== Qs && (e = Error(s(423), {
        cause: a
      }), qo(
        za(e, n)
      )), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, a = za(a, n), o = Ac(
        t.stateNode,
        a,
        o
      ), nc(t, o), bn !== 4 && (bn = 2)), !1;
    var u = Error(s(520), { cause: a });
    if (u = za(u, n), lu === null ? lu = [u] : lu.push(u), bn !== 4 && (bn = 2), e === null) return !0;
    a = za(a, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = o & -o, n.lanes |= t, t = Ac(n.stateNode, a, t), nc(n, t), !1;
        case 1:
          if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (Pl === null || !Pl.has(u))))
            return n.flags |= 65536, o &= -o, n.lanes |= o, o = Z0(o), K0(
              o,
              t,
              n,
              a
            ), nc(n, o), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Rc = Error(s(461)), On = !1;
  function Un(t, e, n, a) {
    e.child = t === null ? Ph(e, null, n, a) : Ti(
      e,
      t.child,
      n,
      a
    );
  }
  function J0(t, e, n, a, o) {
    n = n.render;
    var u = e.ref;
    if ("ref" in a) {
      var d = {};
      for (var y in a)
        y !== "ref" && (d[y] = a[y]);
    } else d = a;
    return bi(e), a = sc(
      t,
      e,
      n,
      d,
      u,
      o
    ), y = cc(), t !== null && !On ? (fc(t, e, o), Al(t, e, o)) : (ie && y && Zu(e), e.flags |= 1, Un(t, e, a, o), e.child);
  }
  function W0(t, e, n, a, o) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" && !Xs(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, $0(
        t,
        e,
        u,
        a,
        o
      )) : (t = Vu(
        n.type,
        null,
        a,
        e,
        e.mode,
        o
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Uc(t, o)) {
      var d = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Lo, n(d, a) && t.ref === e.ref)
        return Al(t, e, o);
    }
    return e.flags |= 1, t = xl(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function $0(t, e, n, a, o) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Lo(u, a) && t.ref === e.ref)
        if (On = !1, e.pendingProps = a = u, Uc(t, o))
          (t.flags & 131072) !== 0 && (On = !0);
        else
          return e.lanes = t.lanes, Al(t, e, o);
    }
    return Cc(
      t,
      e,
      n,
      a,
      o
    );
  }
  function P0(t, e, n, a) {
    var o = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, t !== null) {
          for (a = e.child = t.child, o = 0; a !== null; )
            o = o | a.lanes | a.childLanes, a = a.sibling;
          a = o & ~u;
        } else a = 0, e.child = null;
        return I0(
          t,
          e,
          u,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Pu(
          e,
          u !== null ? u.cachePool : null
        ), u !== null ? e0(e, u) : lc(), n0(e);
      else
        return a = e.lanes = 536870912, I0(
          t,
          e,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (Pu(e, u.cachePool), e0(e, u), Zl(), e.memoizedState = null) : (t !== null && Pu(e, null), lc(), Zl());
    return Un(t, e, o, n), e.child;
  }
  function $o(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function I0(t, e, n, a, o) {
    var u = Ps();
    return u = u === null ? null : { parent: Cn._currentValue, pool: u }, e.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, t !== null && Pu(e, null), lc(), n0(e), t !== null && yi(t, e, a, !0), e.childLanes = o, null;
  }
  function gr(t, e) {
    return e = vr(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function tm(t, e, n) {
    return Ti(e, t.child, null, n), t = gr(e, e.pendingProps), t.flags |= 2, ya(e), e.memoizedState = null, t;
  }
  function Xy(t, e, n) {
    var a = e.pendingProps, o = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ie) {
        if (a.mode === "hidden")
          return t = gr(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, $o(null, t);
        if (oc(e), (t = Xe) ? (t = Ag(
          t,
          Da
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: kl !== null ? { id: Ia, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = kh(t), n.return = e, e.child = n, Hn = e, Xe = null)) : t = null, t === null) throw ql(e);
        return e.lanes = 536870912, null;
      }
      return gr(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var d = u.dehydrated;
      if (oc(e), o)
        if (e.flags & 256)
          e.flags &= -257, e = tm(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(s(558));
      else if (On || yi(t, e, n, !1), o = (n & t.childLanes) !== 0, On || o) {
        if (Vl.current === null) {
          if (a = qe, a !== null && (d = Dl(a, n), d !== 0 && d !== u.retryLane))
            throw u.retryLane = d, mi(t, d), ma(a, t, d), Rc;
          Ur();
        }
        e = tm(
          t,
          e,
          n
        );
      } else
        t = u.treeContext, Xe = Ba(d.nextSibling), Hn = e, ie = !0, Hl = null, Da = !1, t !== null && Gh(e, t), e = gr(e, a), e.flags |= 134221824;
      return e;
    }
    return t = xl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function $i(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Cc(t, e, n, a, o) {
    return bi(e), n = sc(
      t,
      e,
      n,
      a,
      void 0,
      o
    ), a = cc(), t !== null && !On ? (fc(t, e, o), Al(t, e, o)) : (ie && a && Zu(e), e.flags |= 1, Un(t, e, n, o), e.child);
  }
  function em(t, e, n, a, o, u) {
    return bi(e), e.updateQueue = null, n = l0(
      e,
      a,
      n,
      o
    ), a0(t), a = cc(), t !== null && !On ? (fc(t, e, u), Al(t, e, u)) : (ie && a && Zu(e), e.flags |= 1, Un(t, e, n, u), e.child);
  }
  function nm(t, e, n, a, o) {
    if (bi(e), e.stateNode === null) {
      var u = ji, d = n.contextType;
      typeof d == "object" && d !== null && (u = Xn(d)), u = new n(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Mc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, tc(e), d = n.contextType, u.context = typeof d == "object" && d !== null ? Xn(d) : ji, u.state = e.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (Tc(
        e,
        n,
        d,
        a
      ), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (d = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), d !== u.state && Mc.enqueueReplaceState(u, u.state, null), Qo(e, a, u, o), Vo(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var y = e.memoizedProps, E = Ai(n, y);
      u.props = E;
      var B = u.context, Q = n.contextType;
      d = ji, typeof Q == "object" && Q !== null && (d = Xn(Q));
      var nt = n.getDerivedStateFromProps;
      Q = typeof nt == "function" || typeof u.getSnapshotBeforeUpdate == "function", y = e.pendingProps !== y, Q || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (y || B !== d) && X0(
        e,
        u,
        a,
        d
      ), Xl = !1;
      var _ = e.memoizedState;
      u.state = _, Qo(e, a, u, o), Vo(), B = e.memoizedState, y || _ !== B || Xl ? (typeof nt == "function" && (Tc(
        e,
        n,
        nt,
        a
      ), B = e.memoizedState), (E = Xl || j0(
        e,
        n,
        E,
        a,
        _,
        B,
        d
      )) ? (Q || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = B), u.props = a, u.state = B, u.context = d, a = E) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, ec(t, e), d = e.memoizedProps, Q = Ai(n, d), u.props = Q, nt = e.pendingProps, _ = u.context, B = n.contextType, E = ji, typeof B == "object" && B !== null && (E = Xn(B)), y = n.getDerivedStateFromProps, (B = typeof y == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (d !== nt || _ !== E) && X0(
        e,
        u,
        a,
        E
      ), Xl = !1, _ = e.memoizedState, u.state = _, Qo(e, a, u, o), Vo();
      var q = e.memoizedState;
      d !== nt || _ !== q || Xl || t !== null && t.dependencies !== null && Wu(t.dependencies) ? (typeof y == "function" && (Tc(
        e,
        n,
        y,
        a
      ), q = e.memoizedState), (Q = Xl || j0(
        e,
        n,
        Q,
        a,
        _,
        q,
        E
      ) || t !== null && t.dependencies !== null && Wu(t.dependencies)) ? (B || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, q, E), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        q,
        E
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || d === t.memoizedProps && _ === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === t.memoizedProps && _ === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = q), u.props = a, u.state = q, u.context = E, a = Q) : (typeof u.componentDidUpdate != "function" || d === t.memoizedProps && _ === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || d === t.memoizedProps && _ === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, $i(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Ti(
      e,
      t.child,
      null,
      o
    ), e.child = Ti(
      e,
      null,
      n,
      o
    )) : Un(t, e, n, o), e.memoizedState = u.state, t = e.child) : t = Al(
      t,
      e,
      o
    ), t;
  }
  function am(t, e, n, a) {
    return vi(), e.flags |= 256, Un(t, e, n, a), e.child;
  }
  var zc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Oc(t) {
    return { baseLanes: t, cachePool: Qh() };
  }
  function _c(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= wa), t;
  }
  function lm(t, e, n) {
    var a = e.pendingProps, o = !1, u = (e.flags & 128) !== 0, d;
    if ((d = u) || (d = t !== null && t.memoizedState === null ? !1 : (Fn.current & 2) !== 0), d && (o = !0, e.flags &= -129), d = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ie) {
        if (o ? Ql(e) : Zl(), (t = Xe) ? (t = Ag(
          t,
          Da
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: kl !== null ? { id: Ia, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = kh(t), n.return = e, e.child = n, Hn = e, Xe = null)) : t = null, t === null) throw ql(e);
        return _f(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, o ? (Zl(), o = e.mode, u = vr(
        { mode: "hidden", children: u },
        o
      ), a = gi(
        a,
        o,
        n,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = Oc(n), a.childLanes = _c(
        t,
        d,
        n
      ), e.memoizedState = zc, $o(null, a)) : (Ql(e), Dc(e, u));
    }
    var y = t.memoizedState;
    if (y !== null) {
      var E = y.dehydrated;
      if (E !== null)
        return Yy(
          t,
          e,
          u,
          d,
          a,
          E,
          y,
          n
        );
    }
    return o ? (Zl(), o = a.fallback, u = e.mode, y = t.child, E = y.sibling, a = xl(y, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = y.subtreeFlags & 1206910976, E !== null ? o = xl(E, o) : (o = gi(
      o,
      u,
      n,
      null
    ), o.flags |= 2), o.return = e, a.return = e, a.sibling = o, e.child = a, $o(null, a), a = e.child, o = t.child.memoizedState, o === null ? o = Oc(n) : (u = o.cachePool, u !== null ? (y = Cn._currentValue, u = u.parent !== y ? { parent: y, pool: y } : u) : u = Qh(), o = {
      baseLanes: o.baseLanes | n,
      cachePool: u
    }), a.memoizedState = o, a.childLanes = _c(
      t,
      d,
      n
    ), e.memoizedState = zc, $o(t.child, a)) : (Ql(e), n = t.child, t = n.sibling, n = xl(n, {
      mode: "visible",
      children: a.children
    }), n.return = e, n.sibling = null, t !== null && (d = e.deletions, d === null ? (e.deletions = [t], e.flags |= 16) : d.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Dc(t, e) {
    return e = vr(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function vr(t, e) {
    return t = ca(22, t, null, e), t.lanes = 0, t;
  }
  function pr(t, e, n) {
    return Ti(e, t.child, null, n), t = Dc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function Yy(t, e, n, a, o, u, d, y) {
    if (n)
      return e.flags & 256 ? (Ql(e), e.flags &= -257, pr(
        t,
        e,
        y
      )) : e.memoizedState !== null ? (Zl(), e.child = t.child, e.flags |= 128, null) : (Zl(), u = o.fallback, d = e.mode, o = vr(
        { mode: "visible", children: o.children },
        d
      ), u = gi(
        u,
        d,
        y,
        null
      ), u.flags |= 2, o.return = e, u.return = e, o.sibling = u, e.child = o, Ti(e, t.child, null, y), o = e.child, o.memoizedState = Oc(y), o.childLanes = _c(
        t,
        a,
        y
      ), e.memoizedState = zc, $o(null, o));
    if (Ql(e), _f(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var E = a.dgst;
      return a = E, a !== "" && (o = Error(s(419)), o.stack = "", o.digest = a, qo({ value: o, source: null, stack: null })), pr(
        t,
        e,
        y
      );
    }
    if (On || yi(t, e, y, !1), a = (y & t.childLanes) !== 0, On || a) {
      if (Vl.current !== null)
        return pr(
          t,
          e,
          y
        );
      if (a = qe, a !== null && (o = Dl(
        a,
        y
      ), o !== 0 && o !== d.retryLane))
        throw d.retryLane = o, mi(t, o), ma(a, t, o), Rc;
      return Of(u) || Ur(), pr(
        t,
        e,
        y
      );
    }
    return Of(u) ? (e.flags |= 192, e.child = t.child, null) : (t = d.treeContext, Xe = Ba(u.nextSibling), Hn = e, ie = !0, Hl = null, Da = !1, t !== null && Gh(e, t), e = Dc(
      e,
      o.children
    ), e.flags |= 134221824, e);
  }
  function im(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Ju(t.return, e, n);
  }
  function om(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && lr(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function yr(t, e, n, a, o, u) {
    var d = t.memoizedState;
    d === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: o,
      treeForkCount: u
    } : (d.isBackwards = e, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = n, d.tailMode = o, d.treeForkCount = u);
  }
  function Nc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Bc(t, e, n) {
    var a = e.pendingProps, o = a.revealOrder, u = a.tail;
    a = a.children;
    var d = Fn.current;
    if (e.flags & 128)
      return Zo(e, d), null;
    var y = (d & 2) !== 0;
    if (y ? (d = d & 1 | 2, e.flags |= 128) : d &= 1, Zo(e, d), o === "backwards" && t !== null ? (Nc(t), Un(t, e, a, n), Nc(t)) : Un(t, e, a, n), a = ie ? Ho : 0, !y && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && im(t, n, e);
        else if (t.tag === 19)
          im(t, n, e);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (o) {
      case "backwards":
        n = om(e.child), n === null ? (o = e.child, e.child = null) : (o = n.sibling, n.sibling = null, Nc(e)), yr(
          e,
          !0,
          o,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, o = e.child, e.child = null; o !== null; ) {
          if (t = o.alternate, t !== null && lr(t) === null) {
            e.child = o;
            break;
          }
          t = o.sibling, o.sibling = n, n = o, o = t;
        }
        yr(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "together":
        yr(
          e,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        e.memoizedState = null;
        break;
      default:
        n = om(e.child), n === null ? (o = e.child, e.child = null) : (o = n.sibling, n.sibling = null), yr(
          e,
          !1,
          o,
          n,
          u,
          a
        );
    }
    return e.child;
  }
  function um(t, e, n) {
    var a = e.pendingProps;
    return Gl(e, e.type, a.value), Un(t, e, a.children, n), e.child;
  }
  function Al(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), $l |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (yi(
          t,
          e,
          n,
          !1
        ), (n & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(s(153));
    if (e.child !== null) {
      for (t = e.child, n = xl(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = xl(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Uc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Wu(t)));
  }
  function Fy(t, e, n) {
    switch (e.tag) {
      case 3:
        Ln(e, e.stateNode.containerInfo), Gl(e, Cn, t.memoizedState.cache), vi();
        break;
      case 27:
      case 5:
        Dn(e);
        break;
      case 4:
        Ln(e, e.stateNode.containerInfo);
        break;
      case 10:
        Gl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, oc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ql(e), e.flags |= 128, null;
          a = yi(
            t,
            e,
            n,
            !1
          );
          var o = e.child.childLanes;
          return a || (n & o) !== 0 ? lm(t, e, n) : (Ql(e), t = Al(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        Ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return Bc(
            t,
            e,
            n
          );
        if (o = (t.flags & 128) !== 0, a = (n & e.childLanes) !== 0, a || (yi(
          t,
          e,
          n,
          !1
        ), a = (n & e.childLanes) !== 0), o) {
          if (a)
            return Bc(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), Zo(e, Fn.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, P0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Gl(e, Cn, t.memoizedState.cache);
    }
    return Al(t, e, n);
  }
  function rm(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        On = !0;
      else {
        if (!Uc(t, n) && (e.flags & 128) === 0)
          return On = !1, Fy(
            t,
            e,
            n
          );
        On = (t.flags & 131072) !== 0;
      }
    else
      On = !1, ie && (e.flags & 1048576) !== 0 && qh(e, Ho, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Si(e.elementType), e.type = t, typeof t == "function")
            Xs(t) ? (a = Ai(t, a), e.tag = 1, e = nm(
              null,
              e,
              t,
              a,
              n
            )) : (e.tag = 0, e = Cc(
              null,
              e,
              t,
              a,
              n
            ));
          else {
            if (t != null) {
              var o = t.$$typeof;
              if (o === F) {
                e.tag = 11, e = J0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (o === dt) {
                e.tag = 14, e = W0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (o === rt) {
                e.tag = 10, e.type = t, e = um(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = Ct(t) || t, Error(s(306, e, ""));
          }
        }
        return e;
      case 0:
        return Cc(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return a = e.type, o = Ai(
          a,
          e.pendingProps
        ), nm(
          t,
          e,
          a,
          o,
          n
        );
      case 3:
        t: {
          if (Ln(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          o = u.element, ec(t, e), Qo(e, a, null, n);
          var d = e.memoizedState;
          if (a = d.cache, Gl(e, Cn, a), a !== u.cache && Js(
            e,
            [Cn],
            n,
            !0
          ), Vo(), a = d.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = am(
                t,
                e,
                a,
                n
              );
              break t;
            } else if (a !== o) {
              o = za(
                Error(s(424)),
                e
              ), qo(o), e = am(
                t,
                e,
                a,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Xe = Ba(t.firstChild), Hn = e, ie = !0, Hl = null, Da = !0, n = Ph(
                e,
                null,
                a,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (vi(), a === o) {
              e = Al(
                t,
                e,
                n
              );
              break t;
            }
            Un(t, e, a, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return $i(t, e), t === null ? (n = Ng(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : ie || (e.stateNode = dg(
          e.type,
          e.pendingProps,
          pe.current,
          e
        )) : e.memoizedState = Ng(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Dn(e), t === null && ie && (a = e.stateNode = zg(
          e.type,
          e.pendingProps,
          pe.current
        ), Hn = e, Da = !0, o = Xe, ei(e.type) ? (Df = o, Xe = Ba(a.firstChild)) : Xe = o), Un(
          t,
          e,
          e.pendingProps.children,
          n
        ), $i(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ie && ((o = a = Xe) && (a = Hb(
          a,
          e.type,
          e.pendingProps,
          Da
        ), a !== null ? (e.stateNode = a, Hn = e, Xe = Ba(a.firstChild), Da = !1, o = !0) : o = !1), o || ql(e)), Dn(e), o = e.type, u = e.pendingProps, d = t !== null ? t.memoizedProps : null, a = u.children, Ef(o, u) ? a = null : d !== null && Ef(o, d) && (e.flags |= 32), e.memoizedState !== null && (o = sc(
          t,
          e,
          Ny,
          null,
          null,
          n
        ), vo._currentValue = o), $i(t, e), Un(t, e, a, n), e.child;
      case 6:
        return t === null && ie && ((t = n = Xe) && (n = qb(
          n,
          e.pendingProps,
          Da
        ), n !== null ? (e.stateNode = n, Hn = e, Xe = null, t = !0) : t = !1), t || ql(e)), null;
      case 13:
        return lm(t, e, n);
      case 4:
        return Ln(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Ti(
          e,
          null,
          a,
          n
        ) : Un(t, e, a, n), e.child;
      case 11:
        return J0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return a = e.pendingProps, $i(t, e), Un(t, e, a, n), e.child;
      case 8:
        return Un(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Un(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return um(t, e, n);
      case 9:
        return o = e.type._context, a = e.pendingProps.children, bi(e), o = Xn(o), a = a(o), e.flags |= 1, Un(t, e, a, n), e.child;
      case 14:
        return W0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return $0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Bc(t, e, n);
      case 31:
        return Xy(t, e, n);
      case 22:
        return P0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return bi(e), a = Xn(Cn), t === null ? (o = Ps(), o === null && (o = qe, u = Ws(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= n), o = u), e.memoizedState = { parent: a, cache: o }, tc(e), Gl(e, Cn, o)) : ((t.lanes & n) !== 0 && (ec(t, e), Qo(e, null, null, n), Vo()), o = t.memoizedState, u = e.memoizedState, o.parent !== a ? (o = { parent: a, cache: a }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), Gl(e, Cn, a)) : (a = u.cache, Gl(e, Cn, a), a !== o.cache && Js(
          e,
          [Cn],
          n,
          !0
        ))), Un(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 30:
        return e.stateNode === null && (e.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ie && Zu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : $i(t, e), Un(t, e, a.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function Rl(t) {
    t.flags |= 4;
  }
  function Lc(t, e, n, a, o) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = n === null ? kg(e, a) : kg(e, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (t.flags |= 16777216, (o & 335544128) === o)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Ym()) t.flags |= 8192;
        else
          throw Ei = tr, Is;
    } else t.flags &= -16777217;
  }
  function sm(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Hg(e))
      if (Ym()) t.flags |= 8192;
      else
        throw Ei = tr, Is;
  }
  function br(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Wa() : 536870912, t.lanes |= e, no |= e);
  }
  function Po(t, e) {
    if (!ie)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = t.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (e = t.tail, n = null; e !== null; )
            e.alternate !== null && (n = e), e = e.sibling;
          n === null ? t.tail = null : n.sibling = null;
      }
  }
  function Ye(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, a = 0;
    if (e)
      for (var o = t.child; o !== null; )
        n |= o.lanes | o.childLanes, a |= o.subtreeFlags & 1206910976, a |= o.flags & 1206910976, o.return = t, o = o.sibling;
    else
      for (o = t.child; o !== null; )
        n |= o.lanes | o.childLanes, a |= o.subtreeFlags, a |= o.flags, o.return = t, o = o.sibling;
    return t.subtreeFlags |= a, t.childLanes = n, e;
  }
  function Vy(t, e, n) {
    var a = e.pendingProps;
    switch (Vs(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ye(e), null;
      case 1:
        return Ye(e), null;
      case 3:
        return n = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), El(Cn), Ve(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (Fi(e) ? Rl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Zs())), Ye(e), null;
      case 26:
        var o = e.type, u = e.memoizedState;
        return t === null ? (Rl(e), u !== null ? (Ye(e), sm(e, u)) : (Ye(e), Lc(
          e,
          o,
          null,
          a,
          n
        ))) : u ? u !== t.memoizedState ? (Rl(e), Ye(e), sm(e, u)) : (Ye(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Rl(e), Ye(e), Lc(
          e,
          o,
          t,
          a,
          n
        )), null;
      case 27:
        if (cn(e), n = pe.current, o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Rl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return Ye(e), e.subtreeFlags &= -33554433, null;
          }
          t = Zt.current, Fi(e) ? jh(e) : (t = zg(o, a, n), e.stateNode = t, Rl(e));
        }
        return Ye(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(e), o = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Rl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return Ye(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = Zt.current, Fi(e))
            jh(e);
          else {
            var d = su(
              pe.current
            );
            switch (u) {
              case 1:
                u = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  o
                );
                break;
              case 2:
                u = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  o
                );
                break;
              default:
                switch (o) {
                  case "svg":
                    u = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      o
                    );
                    break;
                  case "math":
                    u = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      o
                    );
                    break;
                  case "script":
                    u = d.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? d.createElement("select", {
                      is: a.is
                    }) : d.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? d.createElement(o, { is: a.is }) : d.createElement(o);
                }
            }
            u[x] = e, u[S] = a;
            t: for (d = e.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                u.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === e) break t;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === e)
                  break t;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            e.stateNode = u;
            t: switch (Qn(u, o, a), o) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && Rl(e);
          }
        }
        return Ye(e), e.subtreeFlags &= -33554433, Lc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Rl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(s(166));
          if (t = pe.current, Fi(e)) {
            if (t = e.stateNode, n = e.memoizedProps, a = null, o = Hn, o !== null)
              switch (o.tag) {
                case 27:
                case 5:
                  a = o.memoizedProps;
              }
            t[x] = e, t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || rg(t.nodeValue, n)), t || ql(e, !0);
          } else
            t = su(t).createTextNode(
              a
            ), t[x] = e, e.stateNode = t;
        }
        return Ye(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Fi(e), n !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[x] = e;
            } else
              vi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ye(e), t = !1;
          } else
            n = Zs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (ya(e), e) : (ya(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(s(558));
        }
        return Ye(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (o = Fi(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!o) throw Error(s(318));
              if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(s(317));
              o[x] = e;
            } else
              vi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ye(e), o = !1;
          } else
            o = Zs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
          if (!o)
            return e.flags & 256 ? (ya(e), e) : (ya(e), null);
        }
        return ya(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = a !== null, t = t !== null && t.memoizedState !== null, n && (a = e.child, o = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (o = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== o && (a.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), br(e, e.updateQueue), Ye(e), null);
      case 4:
        return Ve(), t === null && yf(e.stateNode.containerInfo), e.flags |= 67108864, Ye(e), null;
      case 10:
        return El(e.type), Ye(e), null;
      case 19:
        if (uc(e), a = e.memoizedState, a === null) return Ye(e), null;
        if (o = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (o) Po(a, !1);
          else {
            if (bn !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = lr(t), u !== null) {
                  for (e.flags |= 128, Po(a, !1), t = u.updateQueue, e.updateQueue = t, br(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    Lh(n, t), n = n.sibling;
                  return Zo(
                    e,
                    Fn.current & 1 | 2
                  ), ie && wl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && _t() > _r && (e.flags |= 128, o = !0, Po(a, !1), e.lanes = 4194304);
          }
        else {
          if (!o)
            if (t = lr(u), t !== null) {
              if (e.flags |= 128, o = !0, t = t.updateQueue, e.updateQueue = t, br(e, t), Po(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !ie)
                return Ye(e), null;
            } else
              2 * _t() - a.renderingStartTime > _r && n !== 536870912 && (e.flags |= 128, o = !0, Po(a, !1), e.lanes = 4194304);
          a.isBackwards ? (u.sibling = e.child, e.child = u) : (t = a.last, t !== null ? t.sibling = u : e.child = u, a.last = u);
        }
        if (a.tail !== null) {
          t = a.tail;
          t: {
            for (n = t; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break t;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = _t(), t.sibling = null, u = Fn.current, u = o ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ie ? Zo(e, u) : (n = u, zt(Yn, e), zt(Fn, n), Wn === null && (Wn = e)), ie && wl(e, a.treeForkCount), t;
        }
        return Ye(e), null;
      case 22:
      case 23:
        return ya(e), ic(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Ye(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ye(e), n = e.updateQueue, n !== null && br(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== n && (e.flags |= 2048), t !== null && he(wi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), El(Cn), Ye(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Ye(e), null;
    }
    throw Error(s(156, e.tag));
  }
  function Qy(t, e) {
    switch (Vs(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return El(Cn), Ve(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return cn(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ya(e), e.alternate === null)
            throw Error(s(340));
          vi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ya(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(s(340));
          vi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return uc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ve(), null;
      case 10:
        return El(e.type), null;
      case 22:
      case 23:
        return ya(e), ic(), t !== null && he(wi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return El(Cn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cm(t, e) {
    switch (Vs(e), e.tag) {
      case 3:
        El(Cn), Ve();
        break;
      case 26:
      case 27:
      case 5:
        cn(e);
        break;
      case 4:
        Ve();
        break;
      case 31:
        e.memoizedState !== null && ya(e);
        break;
      case 13:
        ya(e);
        break;
      case 19:
        uc(e);
        break;
      case 10:
        El(e.type);
        break;
      case 22:
      case 23:
        ya(e), ic(), t !== null && he(wi);
        break;
      case 24:
        El(Cn);
    }
  }
  function Io(t, e) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var o = a.next;
        n = o;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var u = n.create, d = n.inst;
            a = u(), d.destroy = a;
          }
          n = n.next;
        } while (n !== o);
      }
    } catch (y) {
      Ce(e, e.return, y);
    }
  }
  function Kl(t, e, n) {
    try {
      var a = e.updateQueue, o = a !== null ? a.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var d = a.inst, y = d.destroy;
            if (y !== void 0) {
              d.destroy = void 0, o = e;
              var E = n, B = y;
              try {
                B();
              } catch (Q) {
                Ce(
                  o,
                  E,
                  Q
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (Q) {
      Ce(e, e.return, Q);
    }
  }
  function fm(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        t0(e, n);
      } catch (a) {
        Ce(t, t.return, a);
      }
    }
  }
  function dm(t, e, n) {
    n.props = Ai(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ce(t, e, a);
    }
  }
  function el(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            var o = t.stateNode, u = yl(t.memoizedProps, o);
            (o.ref === null || o.ref.name !== u) && (o.ref = bg(u)), a = o.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var d = new Ea(t);
              g(
                t.child,
                !1,
                Lb,
                d,
                void 0,
                void 0
              ), t.stateNode = d;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(a) : n.current = a;
      }
    } catch (y) {
      Ce(t, e, y);
    }
  }
  function Vn(t, e) {
    var n = t.ref, a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (o) {
          Ce(t, e, o);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (o) {
          Ce(t, e, o);
        }
      else n.current = null;
  }
  function xr(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        Mg(
          t.stateNode,
          e[n]
        );
  }
  function hm(t) {
    for (var e = t.return; e !== null && (Hc(e) && Mg(t.stateNode, e.stateNode), !kc(e)); )
      e = e.return;
  }
  function tu(t) {
    for (var e = t.return; e !== null && (Hc(e) && kb(t.stateNode, e.stateNode), !kc(e)); )
      e = e.return;
  }
  function kc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Hc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function qc(t) {
    var e = t.type, n = t.memoizedProps, a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break t;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (o) {
      Ce(t, t.return, o);
    }
  }
  function Gc(t, e, n) {
    try {
      var a = t.stateNode;
      yb(a, t.type, n, e), a[S] = e;
    } catch (o) {
      Ce(t, t.return, o);
    }
  }
  function mm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ei(t.type) || t.tag === 4;
  }
  function jc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || mm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ei(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Xc(t, e, n, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(o, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(o), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = ve)), xr(t, a), Gt = !0;
    else if (o !== 4 && (o === 27 && (xr(t, a), a = null, ei(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (Xc(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        Xc(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function wr(t, e, n, a) {
    var o = t.tag;
    if (o === 5 || o === 6)
      o = t.stateNode, e ? n.insertBefore(o, e) : n.appendChild(o), xr(t, a), Gt = !0;
    else if (o !== 4 && (o === 27 && (xr(t, a), a = null, ei(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (wr(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        wr(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function gm(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var a = t.type, o = e.attributes; o.length; )
        e.removeAttributeNode(o[0]);
      Qn(e, a, n), e[x] = t, e[S] = n;
    } catch (u) {
      Ce(t, t.return, u);
    }
  }
  var Sr = !1, ba = null;
  function vm(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Sr = !0);
  }
  var nl = null;
  function pm() {
    var t = nl;
    return nl = null, t;
  }
  var fa = 0;
  function Pi(t, e, n, a, o) {
    return fa = 0, ym(
      t.child,
      e,
      n,
      a,
      o
    );
  }
  function ym(t, e, n, a, o) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var d = t.stateNode;
        if (a !== null) {
          var y = Af(d);
          a.push(y), y.view && (u = !0);
        } else
          u || Af(d).view && (u = !0);
        Sr = !0, pg(
          d,
          fa === 0 ? e : e + "_" + fa,
          n
        ), fa++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && o || ym(
        t.child,
        e,
        n,
        a,
        o
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function al(t, e) {
    for (; t !== null; )
      t.tag === 5 ? yg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || al(
        t.child,
        e
      )), t = t.sibling;
  }
  function Er(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Er(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(s(544));
          var n = e.name;
          e = bl(e.default, e.share), e !== "none" && (Pi(
            t,
            n,
            e,
            null,
            !1
          ) || al(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Yc(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, a = t.memoizedProps, o = yl(a, n), u = bl(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? Pi(t, o, u, null, !1) ? (Er(t), n.paired || e || oo(t, a.onEnter)) : al(t.child, !1) : Er(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Yc(t, e), t = t.sibling;
    else Er(t);
  }
  function Fc(t) {
    if (ba !== null && ba.size !== 0) {
      var e = ba;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var o = e.get(a);
                if (o !== void 0) {
                  var u = bl(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (Pi(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, o.paired = u, u.paired = o, oo(t, n.onShare)) : al(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Fc(t);
          }
          t = t.sibling;
        }
    }
  }
  function Vc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = yl(e, t.stateNode), a = ba !== null ? ba.get(n) : void 0, o = bl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      o !== "none" && (Pi(t, n, o, null, !1) ? a !== void 0 ? (o = t.stateNode, a.paired = o, o.paired = a, ba.delete(n), oo(t, e.onShare)) : oo(t, e.onExit) : al(t.child, !1)), ba !== null && Fc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vc(t), t = t.sibling;
    else
      ba !== null && Fc(t);
  }
  function bm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = yl(e, t.stateNode);
        e = bl(e.default, e.update), t.flags &= -5, e !== "none" && Pi(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && bm(t);
      t = t.sibling;
    }
  }
  function Qc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, al(t.child, !1));
          }
          Qc(t);
        }
        t = t.sibling;
      }
  }
  function Tr(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, al(t.child, !1), Qc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Tr(t), t = t.sibling;
    else Qc(t);
  }
  function xm(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? al(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && xm(t), t = t.sibling;
  }
  function Zc(t, e, n, a, o, u, d) {
    for (var y = !1; e !== null; ) {
      if (e.tag === 5) {
        var E = e.stateNode;
        if (u !== null && fa < u.length) {
          var B = u[fa], Q = Af(E);
          (B.view || Q.view) && (y = !0);
          var nt;
          if (nt = (t.flags & 4) === 0)
            if (Q.clip) nt = !0;
            else {
              nt = B.rect;
              var _ = Q.rect;
              nt = nt.y !== _.y || nt.x !== _.x || nt.height !== _.height || nt.width !== _.width;
            }
          nt && (t.flags |= 4), Q.abs ? Q = !B.abs : (B = B.rect, Q = Q.rect, Q = B.height !== Q.height || B.width !== Q.width), Q && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && pg(
          E,
          fa === 0 ? n : n + "_" + fa,
          o
        ), y && (t.flags & 4) !== 0 || (nl === null && (nl = []), nl.push(
          E,
          fa === 0 ? a : a + "_" + fa,
          e.memoizedProps
        )), fa++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && d ? t.flags |= e.flags & 32 : Zc(
        t,
        e.child,
        n,
        a,
        o,
        u,
        d
      ) && (y = !0));
      e = e.sibling;
    }
    return y;
  }
  function wm(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, a = t.stateNode, o = yl(n, a), u = bl(n.default, n.update), d;
        d = t.memoizedState, t.memoizedState = null, a = t;
        var y = t.child;
        fa = 0, o = Zc(
          a,
          y,
          o,
          o,
          u,
          d,
          !1
        ), (t.flags & 4) !== 0 && o && oo(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && wm(t);
      t = t.sibling;
    }
  }
  var qn = !1, Te = !1, ll = !1, Kc = !1, Sm = typeof WeakSet == "function" ? WeakSet : Set, Gn = null, il = !1, eu = !1, Mr = !1, Jc = !1;
  function Zy(t, e, n) {
    if (t = t.containerInfo, wf = po, t = Ah(t), Us(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var o = a.getSelection && a.getSelection();
          if (o && o.rangeCount !== 0) {
            a = o.anchorNode;
            var u = o.anchorOffset, d = o.focusNode;
            o = o.focusOffset;
            try {
              a.nodeType, d.nodeType;
            } catch {
              a = null;
              break t;
            }
            var y = 0, E = -1, B = -1, Q = 0, nt = 0, _ = t, q = null;
            e: for (; ; ) {
              for (var xt; _ !== a || u !== 0 && _.nodeType !== 3 || (E = y + u), _ !== d || o !== 0 && _.nodeType !== 3 || (B = y + o), _.nodeType === 3 && (y += _.nodeValue.length), (xt = _.firstChild) !== null; )
                q = _, _ = xt;
              for (; ; ) {
                if (_ === t) break e;
                if (q === a && ++Q === u && (E = y), q === d && ++nt === o && (B = y), (xt = _.nextSibling) !== null) break;
                _ = q, q = _.parentNode;
              }
              _ = xt;
            }
            a = E === -1 || B === -1 ? null : { start: E, end: B };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Sf = { focusedElem: t, selectionRange: a }, po = !1, n = (n & 335544064) === n, Gn = e, e = n ? 9270 : 1024; Gn !== null; ) {
      if (t = Gn, n && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && Vc(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && vm(t), Ar(n);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Vc(a), Ar(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && vm(t), Ar(n);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Gn = a) : (n && bm(t), Ar(n));
      }
    }
    ba = null;
  }
  function Ar(t) {
    for (; Gn !== null; ) {
      var e = Gn, n = t, a = e.alternate, o = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((o & 1024) !== 0 && a !== null) {
            n = void 0, o = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var d = Ai(
                e.type,
                o
              );
              n = u.getSnapshotBeforeUpdate(
                d,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (y) {
              Ce(e, e.return, y);
            }
          }
          break;
        case 3:
          if ((o & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, n = a.nodeType, n === 9)
              zf(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  zf(a);
                  break;
                default:
                  a.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n && a !== null && (n = yl(
            a.memoizedProps,
            a.stateNode
          ), o = e.memoizedProps, o = bl(o.default, o.update), o !== "none" && Pi(
            a,
            n,
            o,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((o & 1024) !== 0) throw Error(s(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Gn = a;
        break;
      }
      Gn = e.return;
    }
  }
  function Em(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ol(t, n), a & 4 && Io(5, n);
        break;
      case 1:
        if (ol(t, n), a & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (d) {
              Ce(n, n.return, d);
            }
          else {
            var o = Ai(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                o,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              Ce(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && fm(n), a & 512 && el(n, n.return);
        break;
      case 3:
        if (ol(t, n), a & 64 && (t = n.updateQueue, t !== null)) {
          if (e = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            t0(t, e);
          } catch (d) {
            Ce(n, n.return, d);
          }
        }
        break;
      case 27:
        e === null && a & 4 && gm(n);
      case 26:
      case 5:
        ol(t, n), e === null && a & 4 && qc(n), a & 512 && el(n, n.return);
        break;
      case 12:
        ol(t, n);
        break;
      case 31:
        ol(t, n), a & 4 && Rm(t, n);
        break;
      case 13:
        ol(t, n), a & 4 && Cm(t, n), a & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = ib.bind(
          null,
          n
        ), Gb(t, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || qn, !a) {
          var u = e !== null && e.memoizedState !== null || Te;
          e = qn, o = Te, qn = a, (Te = u) && !o ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Qa(
            t,
            n,
            a
          )) : ol(t, n), qn = e, Te = o;
        }
        break;
      case 30:
        ol(t, n), a & 512 && el(n, n.return);
        break;
      case 7:
        a & 512 && el(n, n.return);
      default:
        ol(t, n);
    }
  }
  function Wc(t, e) {
    for (t = t.child; t !== null; )
      Tm(t, e), t = t.sibling;
  }
  function Tm(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var o = t.stateNode, u = t.memoizedProps.style, d = u != null && u.hasOwnProperty("display") ? u.display : null;
            o.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
          }
        } catch (E) {
          Ce(t, t.return, E);
        }
        $c(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Gt = !0;
        } catch (E) {
          Ce(t, t.return, E);
        }
        break;
      case 18:
        try {
          var y = t.stateNode;
          e ? vg(y, !0) : vg(t.stateNode, !1);
        } catch (E) {
          Ce(t, t.return, E);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Wc(t, e);
        break;
      default:
        Wc(t, e);
    }
  }
  function $c(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, a = e;
          switch (n.tag) {
            case 4:
              Tm(n, a);
              break t;
            case 22:
              n.memoizedState === null && $c(n, a);
              break t;
            default:
              $c(n, a);
          }
        }
        t = t.sibling;
      }
  }
  function Mm(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, Mm(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && mt(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var rn = null, da = !1;
  function Fa(t, e, n) {
    for (n = n.child; n !== null; )
      Am(t, e, n), n = n.sibling;
  }
  function Am(t, e, n) {
    if (Pe && typeof Pe.onCommitFiberUnmount == "function")
      try {
        Pe.onCommitFiberUnmount($e, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Te || Vn(n, e), Fa(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Te && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Te || Vn(n, e), tu(n);
        var a = rn, o = da;
        ei(n.type) && (rn = n.stateNode, da = !1), Fa(
          t,
          e,
          n
        ), Og(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), rn = a, da = o;
        break;
      case 5:
        Te || Vn(n, e), tu(n);
      case 6:
        if (n.tag === 6 && tu(n), a = rn, o = da, rn = null, Fa(
          t,
          e,
          n
        ), rn = a, da = o, rn !== null)
          if (da)
            try {
              (rn.nodeType === 9 ? rn.body : rn.nodeName === "HTML" ? rn.ownerDocument.body : rn).removeChild(n.stateNode), Gt = !0;
            } catch (u) {
              Ce(
                n,
                e,
                u
              );
            }
          else
            try {
              rn.removeChild(n.stateNode), Gt = !0;
            } catch (u) {
              Ce(
                n,
                e,
                u
              );
            }
        break;
      case 18:
        rn !== null && (da ? (t = rn, gg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), yo(t)) : gg(rn, n.stateNode));
        break;
      case 4:
        a = rn, o = da, rn = n.stateNode.containerInfo, da = !0, Fa(
          t,
          e,
          n
        ), rn = a, da = o;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Kl(2, n, e), Te || Kl(4, n, e), Fa(
          t,
          e,
          n
        );
        break;
      case 1:
        Te || (Vn(n, e), a = n.stateNode, typeof a.componentWillUnmount == "function" && dm(
          n,
          e,
          a
        )), Fa(
          t,
          e,
          n
        );
        break;
      case 21:
        Fa(
          t,
          e,
          n
        );
        break;
      case 22:
        Te = (a = Te) || n.memoizedState !== null, Fa(
          t,
          e,
          n
        ), Te = a;
        break;
      case 30:
        Vn(n, e), Fa(
          t,
          e,
          n
        );
        break;
      case 7:
        Te || Vn(n, e), Fa(
          t,
          e,
          n
        );
        break;
      default:
        Fa(
          t,
          e,
          n
        );
    }
  }
  function Rm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        yo(t);
      } catch (n) {
        Ce(e, e.return, n);
      }
    }
  }
  function Cm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        yo(t);
      } catch (n) {
        Ce(e, e.return, n);
      }
  }
  function Ky(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Sm()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Sm()), e;
      default:
        throw Error(s(435, t.tag));
    }
  }
  function Rr(t, e) {
    var n = Ky(t);
    e.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var o = ob.bind(null, t, a);
        a.then(o, o);
      }
    });
  }
  function ua(t, e, n) {
    var a = e.deletions;
    if (a !== null)
      for (var o = 0; o < a.length; o++) {
        var u = a[o], d = t, y = e, E = y;
        t: for (; E !== null; ) {
          switch (E.tag) {
            case 27:
              if (ei(E.type)) {
                rn = E.stateNode, da = !1;
                break t;
              }
              break;
            case 5:
              rn = E.stateNode, da = !1;
              break t;
            case 3:
            case 4:
              rn = E.stateNode.containerInfo, da = !0;
              break t;
          }
          E = E.return;
        }
        if (rn === null) throw Error(s(160));
        Am(d, y, u), rn = null, da = !1, d = u.alternate, d !== null && (d.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        zm(e, t, n), e = e.sibling;
  }
  var Va = null;
  function zm(t, e, n) {
    var a = t.alternate, o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (o & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var d = a[u];
            d.ref.impl = d.nextImpl;
          }
        ua(e, t, n), ra(t), o & 4 && (Kl(3, t, t.return), Io(3, t), Kl(5, t, t.return));
        break;
      case 1:
        ua(e, t, n), ra(t), o & 512 && (Te || a === null || Vn(a, a.return)), o & 64 && qn && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (u = Va, ua(e, t, n), ra(t), o & 512 && (Te || a === null || Vn(a, a.return)), o & 4)
          if (o = a !== null ? a.memoizedState : null, n = t.memoizedState, a === null)
            if (n === null)
              if (t.stateNode === null)
                if (qn)
                  t.stateNode = dg(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, o = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = o.getElementsByTagName("title")[0], (!a || a[it] || a[x] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = o.createElement(e), o.head.insertBefore(
                          a,
                          o.querySelector("head > title")
                        )), Qn(a, e, n), a[x] = t, Vt(a), e = a;
                        break t;
                      case "link":
                        if (u = Lg(
                          "link",
                          "href",
                          o
                        ).get(e + (n.href || ""))) {
                          for (d = 0; d < u.length; d++)
                            if (a = u[d], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(d, 1);
                              break e;
                            }
                        }
                        a = o.createElement(e), Qn(a, e, n), o.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = Lg(
                          "meta",
                          "content",
                          o
                        ).get(e + (n.content || ""))) {
                          for (d = 0; d < u.length; d++)
                            if (a = u[d], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(d, 1);
                              break e;
                            }
                        }
                        a = o.createElement(e), Qn(a, e, n), o.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, e));
                    }
                    a[x] = t, Vt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                qn || Lf(u, t.type, t.stateNode);
            else
              t.stateNode = Ug(
                u,
                n,
                t.memoizedProps
              );
          else
            o !== n ? (o === null ? (e = a.stateNode, e === null || Te || e.parentNode.removeChild(e)) : o.count--, n === null ? qn || Lf(u, t.type, t.stateNode) : Ug(u, n, t.memoizedProps)) : n === null && t.stateNode !== null && Gc(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        ua(e, t, n), ra(t), o & 512 && (Te || a === null || Vn(a, a.return)), a !== null && o & 4 && Gc(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = ll, ll = !1, ua(e, t, n), ll = u, ra(t), o & 512 && (Te || a === null || Vn(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Ga(e, ""), Gt = !0;
          } catch (Q) {
            Ce(t, t.return, Q);
          }
        }
        o & 4 && t.stateNode != null && (e = t.memoizedProps, Gc(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), o & 1024 && (Kc = !0);
        break;
      case 6:
        if (ua(e, t, n), ra(t), o & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, Gt = !0;
          } catch (Q) {
            Ce(t, t.return, Q);
          }
        }
        break;
      case 3:
        if (Gt = !1, Xr = null, u = Va, Va = cu(e.containerInfo), ua(e, t, n), Va = u, ra(t), o & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            yo(e.containerInfo);
          } catch (Q) {
            Ce(t, t.return, Q);
          }
        Kc && (Kc = !1, Om(t)), Gt = !1;
        break;
      case 4:
        o = ll, ll = qn, a = Sn(), u = Va, Va = cu(
          t.stateNode.containerInfo
        ), ua(e, t, n), ra(t), Va = u, Gt && eu && (Mr = !0), Gt = a, ll = o;
        break;
      case 12:
        ua(e, t, n), ra(t);
        break;
      case 31:
        ua(e, t, n), ra(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Rr(t, e)));
        break;
      case 13:
        ua(e, t, n), ra(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Or = _t()), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Rr(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, d = a !== null && a.memoizedState !== null;
        var y = qn, E = Te, B = ll;
        qn = y || u, ll = B || u, Te = E || d, ua(e, t, n), Te = E, ll = B, qn = y, ra(t), o & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || d || qn || Te || (e = d || Te, n = qn, a = Te, qn = u || qn, Te = e, Jl(t, 2), qn = n, Te = a), !u && ll || Wc(t, u)), o & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, Rr(t, n))));
        break;
      case 19:
        ua(e, t, n), ra(t), o & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Rr(t, e)));
        break;
      case 30:
        o & 512 && (Te || a === null || Vn(a, a.return)), o = Sn(), u = eu, d = (n & 335544064) === n, y = t.memoizedProps, eu = d && bl(
          y.default,
          y.update
        ) !== "none", ua(e, t, n), ra(t), d && a !== null && Gt && (t.flags |= 4), eu = u, Gt = o;
        break;
      case 21:
        break;
      case 7:
        o & 512 && (Te || a === null || Vn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        ua(e, t, n), ra(t);
    }
  }
  function ra(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if (mm(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var o = t.return; o !== null; ) {
          if (Hc(o)) {
            var u = o.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (kc(o)) break;
          o = o.return;
        }
        var d = a;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var y = n.stateNode, E = jc(t);
            wr(
              t,
              E,
              y,
              d
            );
            break;
          case 5:
            var B = n.stateNode;
            n.flags & 32 && (Ga(B, ""), n.flags &= -33);
            var Q = jc(t);
            wr(
              t,
              Q,
              B,
              d
            );
            break;
          case 3:
          case 4:
            var nt = n.stateNode.containerInfo, _ = jc(t);
            Xc(
              t,
              _,
              nt,
              d
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (q) {
        Ce(t, t.return, q);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Om(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Om(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, po = !0, e.reset(), po = !1), t = t.sibling;
      }
  }
  function Ii(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        _m(e, t), e = e.sibling;
    else wm(e);
  }
  function _m(t, e) {
    var n = t.alternate;
    if (n === null) Yc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Jc = il = !1, pm(), Ii(e, t), !il && !Mr) {
            if (t = nl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                n = t[a];
                var o = t[a + 1];
                yg(n, t[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + o + ")"
                  }
                );
              }
            t = e.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), t.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Jc = !0;
          }
          nl = null;
          break;
        case 5:
          Ii(e, t);
          break;
        case 4:
          a = il, il = !1, Ii(e, t), il && (Mr = !0), il = a;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Yc(t, !1) : Ii(e, t));
          break;
        case 30:
          a = il, o = pm(), il = !1, Ii(e, t), il && (t.flags |= 4);
          var u = t.memoizedProps, d = t.stateNode;
          e = yl(u, d), d = yl(n.memoizedProps, d);
          var y = bl(u.default, u.update);
          y === "none" ? e = !1 : (u = n.memoizedState, n.memoizedState = null, n = t.child, fa = 0, e = Zc(
            t,
            n,
            e,
            d,
            y,
            u,
            !0
          ), fa !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (oo(
            t,
            t.memoizedProps.onUpdate
          ), nl = o) : o !== null && (o.push.apply(o, nl), nl = o), il = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ii(e, t);
      }
  }
  function ol(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        Em(t, e.alternate, e), e = e.sibling;
  }
  function Jl(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, a = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Kl(4, n, n.return), Jl(
            n,
            a
          );
          break;
        case 1:
          Vn(n, n.return);
          var o = n.stateNode;
          typeof o.componentWillUnmount == "function" && dm(
            n,
            n.return,
            o
          ), Jl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Og(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Vn(n, n.return), n.tag !== 5 && n.tag !== 27 || tu(n), Jl(
            n,
            a
          );
          break;
        case 6:
          tu(n);
          break;
        case 26:
          Vn(n, n.return), o = n.stateNode, n.memoizedState !== null || o === null || Te || o.parentNode.removeChild(o), Jl(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Jl(
            n,
            a
          );
          break;
        case 30:
          Vn(n, n.return), Jl(
            n,
            a
          );
          break;
        case 7:
          Vn(n, n.return);
        default:
          Jl(
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Qa(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var a = e.alternate, o = t, u = e, d = u.flags, y = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          Qa(
            o,
            u,
            n
          ), Io(4, u);
          break;
        case 1:
          if (Qa(
            o,
            u,
            n
          ), a = u, o = a.stateNode, typeof o.componentDidMount == "function")
            try {
              o.componentDidMount();
            } catch (Q) {
              Ce(a, a.return, Q);
            }
          if (a = u, o = a.updateQueue, o !== null) {
            var E = a.stateNode;
            try {
              var B = o.shared.hiddenCallbacks;
              if (B !== null)
                for (o.shared.hiddenCallbacks = null, o = 0; o < B.length; o++)
                  Ih(B[o], E);
            } catch (Q) {
              Ce(a, a.return, Q);
            }
          }
          y && d & 64 && fm(u), el(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && gm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || hm(u), Qa(
            o,
            u,
            n
          ), y && a === null && d & 4 && qc(u), el(u, u.return);
          break;
        case 6:
          hm(u);
          break;
        case 26:
          E = u.stateNode, u.memoizedState !== null || E === null || qn || Lf(
            cu(E.ownerDocument),
            u.type,
            E
          ), Qa(
            o,
            u,
            n
          ), y && a === null && d & 4 && qc(u), el(u, u.return);
          break;
        case 12:
          Qa(
            o,
            u,
            n
          );
          break;
        case 31:
          Qa(
            o,
            u,
            n
          ), y && d & 4 && Rm(o, u);
          break;
        case 13:
          Qa(
            o,
            u,
            n
          ), y && d & 4 && Cm(o, u);
          break;
        case 22:
          u.memoizedState === null && Qa(
            o,
            u,
            n
          ), el(u, u.return);
          break;
        case 30:
          Qa(
            o,
            u,
            n
          ), el(u, u.return);
          break;
        case 7:
          el(u, u.return);
        default:
          Qa(
            o,
            u,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Pc(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && Go(n));
  }
  function Ic(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Go(t));
  }
  function Na(t, e, n, a) {
    var o = (n & 335544064) === n;
    if (e.subtreeFlags & (o ? 10262 : 10256))
      for (e = e.child; e !== null; )
        Dm(
          t,
          e,
          n,
          a
        ), e = e.sibling;
    else o && xm(e);
  }
  function Dm(t, e, n, a) {
    var o = (n & 335544064) === n;
    o && e.alternate === null && e.return !== null && e.return.alternate !== null && Tr(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Na(
          t,
          e,
          n,
          a
        ), u & 2048 && Io(9, e);
        break;
      case 1:
        Na(
          t,
          e,
          n,
          a
        );
        break;
      case 3:
        Na(
          t,
          e,
          n,
          a
        ), o && Jc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Go(u)));
        break;
      case 12:
        if (u & 2048) {
          Na(
            t,
            e,
            n,
            a
          ), u = e.stateNode;
          try {
            var d = e.memoizedProps, y = d.id, E = d.onPostCommit;
            typeof E == "function" && E(
              y,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (B) {
            Ce(e, e.return, B);
          }
        } else
          Na(
            t,
            e,
            n,
            a
          );
        break;
      case 31:
        Na(
          t,
          e,
          n,
          a
        );
        break;
      case 13:
        Na(
          t,
          e,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        d = e.stateNode, y = e.alternate, e.memoizedState !== null ? (o && y !== null && y.memoizedState === null && Tr(y), d._visibility & 2 ? Na(
          t,
          e,
          n,
          a
        ) : nu(
          t,
          e
        )) : (o && y !== null && y.memoizedState !== null && Tr(e), d._visibility & 2 ? Na(
          t,
          e,
          n,
          a
        ) : (d._visibility |= 2, to(
          t,
          e,
          n,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Pc(y, e);
        break;
      case 24:
        Na(
          t,
          e,
          n,
          a
        ), u & 2048 && Ic(e.alternate, e);
        break;
      case 30:
        o && (u = e.alternate, u !== null && (al(u.child, !0), al(e.child, !0))), Na(
          t,
          e,
          n,
          a
        );
        break;
      default:
        Na(
          t,
          e,
          n,
          a
        );
    }
  }
  function to(t, e, n, a, o) {
    for (o = o && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, d = e, y = n, E = a, B = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          to(
            u,
            d,
            y,
            E,
            o
          ), Io(8, d);
          break;
        case 23:
          break;
        case 22:
          var Q = d.stateNode;
          d.memoizedState !== null ? Q._visibility & 2 ? to(
            u,
            d,
            y,
            E,
            o
          ) : nu(
            u,
            d
          ) : (Q._visibility |= 2, to(
            u,
            d,
            y,
            E,
            o
          )), o && B & 2048 && Pc(
            d.alternate,
            d
          );
          break;
        case 24:
          to(
            u,
            d,
            y,
            E,
            o
          ), o && B & 2048 && Ic(d.alternate, d);
          break;
        default:
          to(
            u,
            d,
            y,
            E,
            o
          );
      }
      e = e.sibling;
    }
  }
  function nu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, a = e, o = a.flags;
        switch (a.tag) {
          case 22:
            nu(n, a), o & 2048 && Pc(
              a.alternate,
              a
            );
            break;
          case 24:
            nu(n, a), o & 2048 && Ic(a.alternate, a);
            break;
          default:
            nu(n, a);
        }
        e = e.sibling;
      }
  }
  var Ri = 8192;
  function Ci(t, e, n) {
    if (t.subtreeFlags & Ri)
      for (t = t.child; t !== null; )
        Nm(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function Nm(t, e, n) {
    switch (t.tag) {
      case 26:
        Ci(
          t,
          e,
          n
        ), t.flags & Ri && (t.memoizedState !== null ? t2(
          n,
          Va,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Gg(n, t)));
        break;
      case 5:
        Ci(
          t,
          e,
          n
        ), t.flags & Ri && (t = t.stateNode, (e & 335544128) === e && Gg(n, t));
        break;
      case 3:
      case 4:
        var a = Va;
        Va = cu(t.stateNode.containerInfo), Ci(
          t,
          e,
          n
        ), Va = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ri, Ri = 16777216, Ci(
          t,
          e,
          n
        ), Ri = a) : Ci(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Ri) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var o = t.stateNode;
          o.paired = null, ba === null && (ba = /* @__PURE__ */ new Map()), ba.set(a, o);
        }
        Ci(
          t,
          e,
          n
        );
        break;
      default:
        Ci(
          t,
          e,
          n
        );
    }
  }
  function Bm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function au(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          Gn = a, Lm(
            a,
            t
          );
        }
      Bm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Um(t), t = t.sibling;
  }
  function Um(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        au(t), t.flags & 2048 && Kl(9, t, t.return);
        break;
      case 3:
        au(t);
        break;
      case 12:
        au(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Cr(t)) : au(t);
        break;
      default:
        au(t);
    }
  }
  function Cr(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          Gn = a, Lm(
            a,
            t
          );
        }
      Bm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Kl(8, e, e.return), Cr(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, Cr(e));
          break;
        default:
          Cr(e);
      }
      t = t.sibling;
    }
  }
  function Lm(t, e) {
    for (; Gn !== null; ) {
      var n = Gn;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Kl(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Go(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Gn = a;
      else
        t: for (n = t; Gn !== null; ) {
          a = Gn;
          var o = a.sibling, u = a.return;
          if (Mm(a), a === n) {
            Gn = null;
            break t;
          }
          if (o !== null) {
            o.return = u, Gn = o;
            break t;
          }
          Gn = u;
        }
    }
  }
  var Jy = {
    getCacheForType: function(t) {
      var e = Xn(Cn), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return Xn(Cn).controller.signal;
    }
  }, Wy = typeof WeakMap == "function" ? WeakMap : Map, Se = 0, qe = null, ue = null, ce = 0, Re = 0, xa = null, Wl = !1, eo = !1, tf = !1, Cl = 0, bn = 0, $l = 0, zi = 0, zr = 0, wa = 0, no = 0, lu = null, ha = null, ef = !1, Or = 0, km = 0, _r = 1 / 0, Dr = null, Pl = null, hn = 0, Za = null, Oi = null, ul = 0, nf = 0, af = null, Hm = null, ao = null, lo = null, io = null, iu = 0, Nr = null;
  function Sa() {
    return (Se & 2) !== 0 && ce !== 0 ? ce & -ce : st.T !== null ? mf() : ml();
  }
  function qm() {
    if (wa === 0)
      if ((ce & 536870912) === 0 || ie) {
        var t = An;
        An <<= 1, (An & 3932160) === 0 && (An = 262144), wa = t;
      } else wa = 536870912;
    return t = Yn.current, t !== null && (t.flags |= 32), wa;
  }
  function oo(t, e) {
    if (e != null) {
      var n = t.stateNode, a = n.ref;
      a === null && (a = n.ref = bg(
        yl(t.memoizedProps, n)
      )), lo === null && (lo = []), lo.push(e.bind(null, a));
    }
  }
  function ma(t, e, n) {
    (t === qe && (Re === 2 || Re === 9) || t.cancelPendingCommit !== null) && (uo(t, 0), Il(
      t,
      ce,
      wa,
      !1
    )), vn(t, n), ((Se & 2) === 0 || t !== qe) && (t === qe && ((Se & 2) === 0 && (zi |= n), bn === 4 && Il(
      t,
      ce,
      wa,
      !1
    )), rl(t));
  }
  function Gm(t, e, n) {
    if ((Se & 6) !== 0) throw Error(s(327));
    var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || wn(t, e), o = a ? Iy(t, e) : of(t, e, !0), u = a;
    do {
      if (o === 0) {
        eo && !a && Il(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, u && !$y(n)) {
          o = of(t, e, !1), u = !1;
          continue;
        }
        if (o === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var d = 0;
          else
            d = t.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            e = d;
            t: {
              var y = t;
              o = lu;
              var E = y.current.memoizedState.isDehydrated;
              if (E && (uo(y, d).flags |= 256), d = of(
                y,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (tf && !E) {
                  y.errorRecoveryDisabledLanes |= u, zi |= u, o = 4;
                  break t;
                }
                u = ha, ha = o, u !== null && (ha === null ? ha = u : ha.push.apply(
                  ha,
                  u
                ));
              }
              o = d;
            }
            if (u = !1, o !== 2) continue;
          }
        }
        if (o === 1) {
          uo(t, 0), Il(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = o, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Il(
                a,
                e,
                wa,
                !Wl
              );
              break t;
            case 2:
              ha = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && (o = Or + 300 - _t(), 10 < o)) {
            if (Il(
              a,
              e,
              wa,
              !Wl
            ), na(a, 0, !0) !== 0) break t;
            ul = e, a.timeoutHandle = Mf(
              jm.bind(
                null,
                a,
                n,
                ha,
                Dr,
                ef,
                e,
                wa,
                zi,
                no,
                Wl,
                u,
                "Throttled",
                -0,
                0
              ),
              o
            );
            break t;
          }
          jm(
            a,
            n,
            ha,
            Dr,
            ef,
            e,
            wa,
            zi,
            no,
            Wl,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    rl(t);
  }
  function jm(t, e, n, a, o, u, d, y, E, B, Q, nt, _, q) {
    t.timeoutHandle = -1;
    var xt = e.subtreeFlags, Ot = (u & 335544064) === u;
    if (nt = null, (Ot || xt & 8192 || (xt & 16785408) === 16785408) && (nt = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ve
    }, ba = null, Nm(
      e,
      u,
      nt
    ), Ot && (xt = nt, Ot = t.containerInfo, Ot = (Ot.nodeType === 9 ? Ot : Ot.ownerDocument).__reactViewTransition, Ot != null && (xt.count++, xt.waitingForViewTransition = !0, xt = hu.bind(xt), Ot.finished.then(xt, xt))), xt = (u & 62914560) === u ? Or - _t() : (u & 4194048) === u ? km - _t() : 0, xt = e2(
      nt,
      xt
    ), xt !== null)) {
      ul = u, t.cancelPendingCommit = xt(
        Jm.bind(
          null,
          t,
          e,
          u,
          n,
          a,
          o,
          d,
          y,
          E,
          B,
          Q,
          nt,
          null,
          _,
          q
        )
      ), Il(t, u, d, !B);
      return;
    }
    Jm(
      t,
      e,
      u,
      n,
      a,
      o,
      d,
      y,
      E,
      B,
      Q,
      nt
    );
  }
  function $y(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var o = n[a], u = o.getSnapshot;
          o = o.value;
          try {
            if (!pa(u(), o)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = e.child, e.subtreeFlags & 16384 && n !== null)
        n.return = e, e = n;
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    }
    return !0;
  }
  function Il(t, e, n, a) {
    e = Aa(t, e), e &= ~zr, e &= ~zi, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var o = e; 0 < o; ) {
      var u = 31 - Ft(o), d = 1 << u;
      a[u] = -1, o &= ~d;
    }
    n !== 0 && se(t, n, e);
  }
  function Br() {
    return (Se & 6) === 0 ? (ou(0), !1) : !0;
  }
  function lf() {
    if (ue !== null) {
      if (Re === 0)
        var t = ue.return;
      else
        t = ue, Sl = pi = null, dc(t), Zi = null, Yo = 0, t = ue;
      for (; t !== null; )
        cm(t.alternate, t), t = t.return;
      ue = null;
    }
  }
  function uo(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, wb(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), ul = 0, lf(), qe = t, ue = n = xl(t.current, null), ce = e, Re = 0, xa = null, Wl = !1, eo = wn(t, e), tf = !1, no = wa = zr = zi = $l = bn = 0, ha = lu = null, ef = !1, Cl = Aa(t, e), Xu(), n;
  }
  function Xm(t, e) {
    te = null, st.H = hr, e === Qi || e === Iu ? (e = Jh(), Re = 3) : e === Is ? (e = Jh(), Re = 4) : Re = e === Rc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, xa = e, ue === null && (bn = 1, mr(
      t,
      za(e, t.current)
    ));
  }
  function Ym() {
    var t = Yn.current;
    return t === null ? !0 : (ce & 4194048) === ce ? Wn === null : (ce & 62914560) === ce || (ce & 536870912) !== 0 ? t === Wn : !1;
  }
  function Fm() {
    var t = st.H;
    return st.H = hr, t === null ? hr : t;
  }
  function Vm() {
    var t = st.A;
    return st.A = Jy, t;
  }
  function Ur() {
    bn = 4, Wl || (ce & 4194048) !== ce && Yn.current !== null || (eo = !0), ($l & 134217727) === 0 && (zi & 134217727) === 0 || qe === null || Il(
      qe,
      ce,
      wa,
      !1
    );
  }
  function of(t, e, n) {
    var a = Se;
    Se |= 2;
    var o = Fm(), u = Vm();
    (qe !== t || ce !== e) && (Dr = null, uo(t, e)), e = !1;
    var d = bn;
    t: do
      try {
        if (Re !== 0 && ue !== null) {
          var y = ue, E = xa;
          switch (Re) {
            case 8:
              lf(), d = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Yn.current === null && (e = !0);
              var B = Re;
              if (Re = 0, xa = null, ro(t, y, E, B), n && eo) {
                d = 0;
                break t;
              }
              break;
            default:
              B = Re, Re = 0, xa = null, ro(t, y, E, B);
          }
        }
        Py(), d = bn;
        break;
      } catch (Q) {
        Xm(t, Q);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Sl = pi = null, Se = a, st.H = o, st.A = u, ue === null && (qe = null, ce = 0, Xu()), d;
  }
  function Py() {
    for (; ue !== null; ) Qm(ue);
  }
  function Iy(t, e) {
    var n = Se;
    Se |= 2;
    var a = Fm(), o = Vm();
    qe !== t || ce !== e ? (Dr = null, _r = _t() + 500, uo(t, e)) : eo = wn(
      t,
      e
    );
    t: do
      try {
        if (Re !== 0 && ue !== null) {
          e = ue;
          var u = xa;
          e: switch (Re) {
            case 1:
              Re = 0, xa = null, ro(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Zh(u)) {
                Re = 0, xa = null, Zm(e);
                break;
              }
              e = function() {
                Re !== 2 && Re !== 9 || qe !== t || (Re = 7), rl(t);
              }, u.then(e, e);
              break t;
            case 3:
              Re = 7;
              break t;
            case 4:
              Re = 5;
              break t;
            case 7:
              Zh(u) ? (Re = 0, xa = null, Zm(e)) : (Re = 0, xa = null, ro(t, e, u, 7));
              break;
            case 5:
              var d = null;
              switch (ue.tag) {
                case 26:
                  d = ue.memoizedState;
                case 5:
                case 27:
                  var y = ue;
                  if (d ? Hg(d) : y.stateNode.complete) {
                    Re = 0, xa = null;
                    var E = y.sibling;
                    if (E !== null) ue = E;
                    else {
                      var B = y.return;
                      B !== null ? (ue = B, Lr(B)) : ue = null;
                    }
                    break e;
                  }
              }
              Re = 0, xa = null, ro(t, e, u, 5);
              break;
            case 6:
              Re = 0, xa = null, ro(t, e, u, 6);
              break;
            case 8:
              lf(), bn = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        tb();
        break;
      } catch (Q) {
        Xm(t, Q);
      }
    while (!0);
    return Sl = pi = null, st.H = a, st.A = o, Se = n, ue !== null ? 0 : (qe = null, ce = 0, Xu(), bn);
  }
  function tb() {
    for (; ue !== null && !Ma(); )
      Qm(ue);
  }
  function Qm(t) {
    var e = rm(t.alternate, t, Cl);
    t.memoizedProps = t.pendingProps, e === null ? Lr(t) : ue = e;
  }
  function Zm(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = em(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ce
        );
        break;
      case 11:
        e = em(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ce
        );
        break;
      case 5:
        dc(e);
        var a = e;
        a === Hn && (ie ? (Ku(a), a.tag === 5 && a.stateNode != null && (Xe = a.stateNode)) : (Ku(a), ie = !0));
      default:
        cm(n, e), e = ue = Lh(e, Cl), e = rm(n, e, Cl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Lr(t) : ue = e;
  }
  function ro(t, e, n, a) {
    Sl = pi = null, dc(e), Zi = null, Yo = 0;
    var o = e.return;
    try {
      if (jy(
        t,
        o,
        e,
        n,
        ce
      )) {
        bn = 1, mr(
          t,
          za(n, t.current)
        ), ue = null;
        return;
      }
    } catch (u) {
      if (o !== null) throw ue = o, u;
      bn = 1, mr(
        t,
        za(n, t.current)
      ), ue = null;
      return;
    }
    e.flags & 32768 ? (ie || a === 1 ? t = !0 : eo || (ce & 536870912) !== 0 ? t = !1 : (Wl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Yn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Km(e, t)) : Lr(e);
  }
  function Lr(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Km(
          e,
          Wl
        );
        return;
      }
      t = e.return;
      var n = Vy(
        e.alternate,
        e,
        Cl
      );
      if (n !== null) {
        ue = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        ue = e;
        return;
      }
      ue = e = t;
    } while (e !== null);
    bn === 0 && (bn = 5);
  }
  function Km(t, e) {
    do {
      var n = Qy(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, ue = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        ue = t;
        return;
      }
      ue = t = n;
    } while (t !== null);
    bn = 6, ue = null;
  }
  function Jm(t, e, n, a, o, u, d, y, E, B, Q, nt) {
    t.cancelPendingCommit = null;
    do
      kr();
    while (hn !== 0);
    if ((Se & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      t === qe && (ue = qe = null, ce = 0), Oi = e, Za = t, ul = n, af = o, Hm = a, eb(
        t,
        e,
        n,
        d,
        y,
        E,
        nt
      );
    }
  }
  function eb(t, e, n, a, o, u, d) {
    var y = e.lanes | e.childLanes;
    if (nf = y, y |= Gs, hl(
      t,
      n,
      y,
      a,
      o,
      u
    ), lo = null, (n & 335544064) === n ? (io = zy(t), a = 10262) : (io = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, ub(oe, function() {
      return cf(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Sr = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = st.T, st.T = null, o = Mt.p, Mt.p = 2, u = Se, Se |= 4;
      try {
        Zy(t, e, n);
      } finally {
        Se = u, Mt.p = o, st.T = a;
      }
    }
    hn = 1, Sr ? ao = Rb(
      d,
      t.containerInfo,
      io,
      uf,
      rf,
      ab,
      sf,
      cf,
      nb
    ) : (uf(), rf(), sf());
  }
  function nb(t) {
    if (hn !== 0) {
      var e = Za.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function ab() {
    hn === 3 && (hn = 0, _m(Oi, Za), hn = 4);
  }
  function uf() {
    if (hn === 1) {
      hn = 0;
      var t = Za, e = Oi, n = ul, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = st.T, st.T = null;
        var o = Mt.p;
        Mt.p = 2;
        var u = Se;
        Se |= 4;
        try {
          eu = Mr = !1, zm(e, t, n), n = Sf;
          var d = Ah(t.containerInfo), y = n.focusedElem, E = n.selectionRange;
          if (d !== y && y && y.ownerDocument && Mh(
            y.ownerDocument.documentElement,
            y
          )) {
            if (E !== null && Us(y)) {
              var B = E.start, Q = E.end;
              if (Q === void 0 && (Q = B), "selectionStart" in y)
                y.selectionStart = B, y.selectionEnd = Math.min(
                  Q,
                  y.value.length
                );
              else {
                var nt = y.ownerDocument || document, _ = nt && nt.defaultView || window;
                if (_.getSelection) {
                  var q = _.getSelection(), xt = y.textContent.length, Ot = Math.min(E.start, xt), ee = E.end === void 0 ? Ot : Math.min(E.end, xt);
                  !q.extend && Ot > ee && (d = ee, ee = Ot, Ot = d);
                  var N = Th(
                    y,
                    Ot
                  ), C = Th(
                    y,
                    ee
                  );
                  if (N && C && (q.rangeCount !== 1 || q.anchorNode !== N.node || q.anchorOffset !== N.offset || q.focusNode !== C.node || q.focusOffset !== C.offset)) {
                    var H = nt.createRange();
                    H.setStart(N.node, N.offset), q.removeAllRanges(), Ot > ee ? (q.addRange(H), q.extend(C.node, C.offset)) : (H.setEnd(C.node, C.offset), q.addRange(H));
                  }
                }
              }
            }
            for (nt = [], q = y; q = q.parentNode; )
              q.nodeType === 1 && nt.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < nt.length; y++) {
              var et = nt[y];
              et.element.scrollLeft = et.left, et.element.scrollTop = et.top;
            }
          }
          po = !!wf, Sf = wf = null;
        } finally {
          Se = u, Mt.p = o, st.T = a;
        }
      }
      t.current = e, hn = 2;
    }
  }
  function rf() {
    if (hn === 2) {
      hn = 0;
      var t = Za, e = Oi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = st.T, st.T = null;
        var a = Mt.p;
        Mt.p = 2;
        var o = Se;
        Se |= 4;
        try {
          Em(t, e.alternate, e);
        } finally {
          Se = o, Mt.p = a, st.T = n;
        }
      }
      hn = 3;
    }
  }
  function sf() {
    if (hn === 4 || hn === 3) {
      hn = 0;
      var t = ao;
      ao = null, ot();
      var e = Za, n = Oi, a = ul, o = Hm, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? hn = 5 : (hn = 0, Oi = Za = null, Wm(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (Pl = null), Nl(a), n = n.stateNode, Pe && typeof Pe.onCommitFiberRoot == "function")
        try {
          Pe.onCommitFiberRoot(
            $e,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (o !== null) {
        n = st.T, u = Mt.p, Mt.p = 2, st.T = null;
        try {
          for (var d = e.onRecoverableError, y = 0; y < o.length; y++) {
            var E = o[y];
            d(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          st.T = n, Mt.p = u;
        }
      }
      if (o = lo, d = io, io = null, o !== null && (lo = null, d === null && (d = []), t !== null))
        for (E = 0; E < o.length; E++)
          n = (0, o[E])(
            d
          ), n !== void 0 && t.finished.finally(n);
      (ul & 3) !== 0 && kr(), rl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Nr ? iu++ : (iu = 0, Nr = e) : (iu = 0, Nr = null), ou(0);
    }
  }
  function Wm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Go(e)));
  }
  function kr() {
    return ao !== null && (ao.skipTransition(), ao = null), uf(), rf(), sf(), cf();
  }
  function cf() {
    if (hn !== 5) return !1;
    var t = Za, e = nf;
    nf = 0;
    var n = Nl(ul), a = st.T, o = Mt.p;
    try {
      Mt.p = 32 > n ? 32 : n, st.T = null, n = af, af = null;
      var u = Za, d = ul;
      if (hn = 0, Oi = Za = null, ul = 0, (Se & 6) !== 0) throw Error(s(331));
      var y = Se;
      if (Se |= 4, Um(u.current), Dm(
        u,
        u.current,
        d,
        n
      ), Se = y, ou(0, !1), Pe && typeof Pe.onPostCommitFiberRoot == "function")
        try {
          Pe.onPostCommitFiberRoot($e, u);
        } catch {
        }
      return !0;
    } finally {
      Mt.p = o, st.T = a, Wm(t, e);
    }
  }
  function $m(t, e, n) {
    e = za(n, e), e = Ac(t.stateNode, e, 2), t = Fl(t, e, 2), t !== null && (vn(t, 2), rl(t));
  }
  function Ce(t, e, n) {
    if (t.tag === 3)
      $m(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          $m(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Pl === null || !Pl.has(a))) {
            t = za(n, t), n = Z0(2), a = Fl(e, n, 2), a !== null && (K0(
              n,
              a,
              e,
              t
            ), vn(a, 2), rl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ff(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Wy();
      var o = /* @__PURE__ */ new Set();
      a.set(e, o);
    } else
      o = a.get(e), o === void 0 && (o = /* @__PURE__ */ new Set(), a.set(e, o));
    o.has(n) || (tf = !0, o.add(n), t = lb.bind(null, t, e, n), e.then(t, t));
  }
  function lb(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, qe === t && (ce & n) === n && ((bn === 4 || bn === 3 && (ce & 62914560) === ce && 300 > _t() - Or) && (Se & 2) === 0 ? uo(t, 0) : zr |= n, no === ce && (no = 0)), rl(t);
  }
  function Pm(t, e) {
    e === 0 && (e = Wa()), t = mi(t, e), t !== null && (vn(t, e), rl(t));
  }
  function ib(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), Pm(t, n);
  }
  function ob(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, o = t.memoizedState;
        o !== null && (n = o.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(s(314));
    }
    a !== null && a.delete(e), Pm(t, n);
  }
  function ub(t, e) {
    return ta(t, e);
  }
  var so = null, co = null, df = !1, Hr = !1, hf = !1, ti = 0;
  function rl(t) {
    t !== co && t.next === null && (co === null ? so = co = t : co = co.next = t), Hr = !0, df || (df = !0, sb());
  }
  function ou(t, e) {
    if (!hf && Hr) {
      hf = !0;
      do
        for (var n = !1, a = so; a !== null; ) {
          if (t !== 0) {
            var o = a.pendingLanes;
            if (o === 0) var u = 0;
            else {
              var d = a.suspendedLanes, y = a.pingedLanes;
              u = (1 << 31 - Ft(42 | t) + 1) - 1, u &= o & ~(d & ~y), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, ng(a, u));
          } else
            u = ce, u = na(
              a,
              a === qe ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || wn(a, u) || (n = !0, ng(a, u));
          a = a.next;
        }
      while (n);
      hf = !1;
    }
  }
  function rb() {
    Im();
  }
  function Im() {
    Hr = df = !1;
    var t = 0;
    ti !== 0 && xb() && (t = ti);
    for (var e = _t(), n = null, a = so; a !== null; ) {
      var o = a.next, u = tg(a, e);
      u === 0 ? (a.next = null, n === null ? so = o : n.next = o, o === null && (co = n)) : (n = a, (t !== 0 || (u & 3) !== 0) && (Hr = !0)), a = o;
    }
    hn !== 0 && hn !== 5 || ou(t), ti !== 0 && (ti = 0);
  }
  function tg(t, e) {
    for (var n = t.suspendedLanes, a = t.pingedLanes, o = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var d = 31 - Ft(u), y = 1 << d, E = o[d];
      E === -1 ? ((y & n) === 0 || (y & a) !== 0) && (o[d] = aa(y, e)) : E <= e && (t.expiredLanes |= y), u &= ~y;
    }
    if (e = qe, n = ce, n = na(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, n === 0 || t === e && (Re === 2 || Re === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ea(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || wn(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (a !== null && ea(a), Nl(n)) {
        case 2:
        case 8:
          n = we;
          break;
        case 32:
          n = oe;
          break;
        case 268435456:
          n = jt;
          break;
        default:
          n = oe;
      }
      return a = eg.bind(null, t), n = ta(n, a), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return a !== null && a !== null && ea(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function eg(t, e) {
    if (hn !== 0 && hn !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (kr() && t.callbackNode !== n)
      return null;
    var a = ce;
    return a = na(
      t,
      t === qe ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Gm(t, a, e), tg(t, _t()), t.callbackNode != null && t.callbackNode === n ? eg.bind(null, t) : null);
  }
  function ng(t, e) {
    if (kr()) return null;
    Gm(t, e, !0);
  }
  function sb() {
    Sb(function() {
      (Se & 6) !== 0 ? ta(
        ae,
        rb
      ) : Im();
    });
  }
  function mf() {
    if (ti === 0) {
      var t = xi;
      t === 0 && (t = en, en <<= 1, (en & 261888) === 0 && (en = 256)), ti = t;
    }
    return ti;
  }
  function ag(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : on(t);
  }
  function cb(t, e, n, a, o) {
    if (e === "submit" && n && n.stateNode === o) {
      var u = ag(
        (o[S] || null).action
      ), d = a.submitter;
      d && (e = (e = d[S] || null) ? ag(e.formAction) : d.getAttribute("formAction"), e !== null && (u = e, d = null));
      var y = new Hu(
        "action",
        "action",
        null,
        a,
        o
      );
      t.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ti !== 0) {
                  var E = new FormData(o, d);
                  wc(
                    n,
                    {
                      pending: !0,
                      data: E,
                      method: o.method,
                      action: u
                    },
                    null,
                    E
                  );
                }
              } else
                typeof u == "function" && (y.preventDefault(), E = new FormData(o, d), wc(
                  n,
                  {
                    pending: !0,
                    data: E,
                    method: o.method,
                    action: u
                  },
                  u,
                  E
                ));
            },
            currentTarget: o
          }
        ]
      });
    }
  }
  for (var gf = 0; gf < qs.length; gf++) {
    var vf = qs[gf], fb = vf.toLowerCase(), db = vf[0].toUpperCase() + vf.slice(1);
    Ya(
      fb,
      "on" + db
    );
  }
  Ya(zh, "onAnimationEnd"), Ya(Oh, "onAnimationIteration"), Ya(_h, "onAnimationStart"), Ya("dblclick", "onDoubleClick"), Ya("focusin", "onFocus"), Ya("focusout", "onBlur"), Ya(wy, "onTransitionRun"), Ya(Sy, "onTransitionStart"), Ya(Ey, "onTransitionCancel"), Ya(Dh, "onTransitionEnd"), Qe("onMouseEnter", ["mouseout", "mouseover"]), Qe("onMouseLeave", ["mouseout", "mouseover"]), Qe("onPointerEnter", ["pointerout", "pointerover"]), Qe("onPointerLeave", ["pointerout", "pointerover"]), Ee(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Ee(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Ee("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Ee(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Ee(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Ee(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var uu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), hb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(uu)
  );
  function lg(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n], o = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var d = a.length - 1; 0 <= d; d--) {
            var y = a[d], E = y.instance, B = y.currentTarget;
            if (y = y.listener, E !== u && o.isPropagationStopped())
              break t;
            u = y, o.currentTarget = B;
            try {
              u(o);
            } catch (Q) {
              ju(Q);
            }
            o.currentTarget = null, u = E;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (y = a[d], E = y.instance, B = y.currentTarget, y = y.listener, E !== u && o.isPropagationStopped())
              break t;
            u = y, o.currentTarget = B;
            try {
              u(o);
            } catch (Q) {
              ju(Q);
            }
            o.currentTarget = null, u = E;
          }
      }
    }
  }
  function re(t, e) {
    var n = e[K];
    n === void 0 && (n = e[K] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    n.has(a) || (ig(e, t, 2, !1), n.add(a));
  }
  function pf(t, e, n) {
    var a = 0;
    e && (a |= 4), ig(
      n,
      t,
      a,
      e
    );
  }
  var qr = "_reactListening" + Math.random().toString(36).slice(2);
  function yf(t) {
    if (!t[qr]) {
      t[qr] = !0, Bt.forEach(function(n) {
        n !== "selectionchange" && (hb.has(n) || pf(n, !1, t), pf(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[qr] || (e[qr] = !0, pf("selectionchange", !1, e));
    }
  }
  function ig(t, e, n, a) {
    switch (Kg(e)) {
      case 2:
        var o = i2;
        break;
      case 8:
        o = o2;
        break;
      default:
        o = Hf;
    }
    n = o.bind(
      null,
      e,
      n,
      t
    ), o = void 0, !Bl || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (o = !0), a ? o !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: o
    }) : t.addEventListener(e, n, !0) : o !== void 0 ? t.addEventListener(e, n, {
      passive: o
    }) : t.addEventListener(e, n, !1);
  }
  function bf(t, e, n, a, o) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var y = a.stateNode.containerInfo;
          if (y === o) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var E = d.tag;
              if ((E === 3 || E === 4) && d.stateNode.containerInfo === o)
                return;
              d = d.return;
            }
          for (; y !== null; ) {
            if (d = vt(y), d === null) return;
            if (E = d.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              a = u = d;
              continue t;
            }
            y = y.parentNode;
          }
        }
        a = a.return;
      }
    Be(function() {
      var B = u, Q = Xa(n), nt = [];
      t: {
        var _ = Nh.get(t);
        if (_ !== void 0) {
          var q = Hu, xt = t;
          switch (t) {
            case "keypress":
              if (Lu(n) === 0) break t;
            case "keydown":
            case "keyup":
              q = $1;
              break;
            case "focusin":
              xt = "focus", q = zs;
              break;
            case "focusout":
              xt = "blur", q = zs;
              break;
            case "beforeblur":
            case "afterblur":
              q = zs;
              break;
            case "click":
              if (n.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              q = rh;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = q1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = ny;
              break;
            case zh:
            case Oh:
            case _h:
              q = X1;
              break;
            case Dh:
              q = ly;
              break;
            case "scroll":
            case "scrollend":
              q = k1;
              break;
            case "wheel":
              q = oy;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = F1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = ch;
              break;
            case "submit":
              q = ty;
              break;
            case "toggle":
            case "beforetoggle":
              q = ry;
          }
          var Ot = (e & 4) !== 0, ee = !Ot && (t === "scroll" || t === "scrollend"), N = Ot ? _ !== null ? _ + "Capture" : null : _;
          Ot = [];
          for (var C = B, H; C !== null; ) {
            var et = C;
            if (H = et.stateNode, et = et.tag, et !== 5 && et !== 26 && et !== 27 || H === null || N === null || (et = la(C, N), et != null && Ot.push(
              ru(C, et, H)
            )), ee) break;
            C = C.return;
          }
          0 < Ot.length && (_ = new q(
            _,
            xt,
            null,
            n,
            Q
          ), nt.push({ event: _, listeners: Ot }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (q = t === "mouseover" || t === "pointerover", _ = t === "mouseout" || t === "pointerout", q && n !== ja && (xt = n.relatedTarget || n.fromElement) && (vt(xt) || xt[Z]))
            break t;
          (_ || q) && (xt = Q.window === Q ? Q : (q = Q.ownerDocument) ? q.defaultView || q.parentWindow : window, _ ? (q = n.relatedTarget || n.toElement, _ = B, q = q ? vt(q) : null, q !== null && (ee = f(q), Ot = q.tag, q !== ee || Ot !== 5 && Ot !== 27 && Ot !== 6) && (q = null)) : (_ = null, q = B), _ !== q && (Ot = rh, et = "onMouseLeave", N = "onMouseEnter", C = "mouse", (t === "pointerout" || t === "pointerover") && (Ot = ch, et = "onPointerLeave", N = "onPointerEnter", C = "pointer"), ee = _ == null ? xt : Tt(_), H = q == null ? xt : Tt(q), xt = new Ot(
            et,
            C + "leave",
            _,
            n,
            Q
          ), xt.target = ee, xt.relatedTarget = H, et = null, vt(Q) === B && (Ot = new Ot(
            N,
            C + "enter",
            q,
            n,
            Q
          ), Ot.target = H, Ot.relatedTarget = ee, et = Ot), ee = et, Ot = _ && q ? P(
            _,
            q,
            mb
          ) : null, _ !== null && og(
            nt,
            xt,
            _,
            Ot,
            !1
          ), q !== null && ee !== null && og(
            nt,
            ee,
            q,
            Ot,
            !0
          )));
        }
        t: {
          if (_ = B ? Tt(B) : window, q = _.nodeName && _.nodeName.toLowerCase(), q === "select" || q === "input" && _.type === "file")
            var At = yh;
          else if (vh(_))
            if (bh)
              At = yy;
            else {
              At = vy;
              var fe = gy;
            }
          else
            q = _.nodeName, !q || q.toLowerCase() !== "input" || _.type !== "checkbox" && _.type !== "radio" ? B && Ra(B.elementType) && (At = yh) : At = py;
          if (At && (At = At(t, B))) {
            ph(
              nt,
              At,
              n,
              Q
            );
            break t;
          }
          fe && fe(t, _, B);
        }
        switch (fe = B ? Tt(B) : window, t) {
          case "focusin":
            (vh(fe) || fe.contentEditable === "true") && (Hi = fe, Ls = B, ko = null);
            break;
          case "focusout":
            ko = Ls = Hi = null;
            break;
          case "mousedown":
            ks = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ks = !1, Rh(nt, n, Q);
            break;
          case "selectionchange":
            if (xy) break;
          case "keydown":
          case "keyup":
            Rh(nt, n, Q);
        }
        var Ht;
        if (_s)
          t: {
            switch (t) {
              case "compositionstart":
                var Qt = "onCompositionStart";
                break t;
              case "compositionend":
                Qt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Qt = "onCompositionUpdate";
                break t;
            }
            Qt = void 0;
          }
        else
          ki ? mh(t, n) && (Qt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (Qt = "onCompositionStart");
        Qt && (fh && n.locale !== "ko" && (ki || Qt !== "onCompositionStart" ? Qt === "onCompositionEnd" && ki && (Ht = oh()) : (Ul = Q, As = "value" in Ul ? Ul.value : Ul.textContent, ki = !0)), fe = Gr(B, Qt), 0 < fe.length && (Qt = new sh(
          Qt,
          t,
          null,
          n,
          Q
        ), nt.push({ event: Qt, listeners: fe }), Ht ? Qt.data = Ht : (Ht = gh(n), Ht !== null && (Qt.data = Ht)))), (Ht = cy ? fy(t, n) : dy(t, n)) && (Qt = Gr(B, "onBeforeInput"), 0 < Qt.length && (fe = new sh(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          Q
        ), nt.push({
          event: fe,
          listeners: Qt
        }), fe.data = Ht)), cb(
          nt,
          t,
          B,
          n,
          Q
        );
      }
      lg(nt, e);
    });
  }
  function ru(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Gr(t, e) {
    for (var n = e + "Capture", a = []; t !== null; ) {
      var o = t, u = o.stateNode;
      if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = la(t, n), o != null && a.unshift(
        ru(t, o, u)
      ), o = la(t, e), o != null && a.push(
        ru(t, o, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function mb(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function og(t, e, n, a, o) {
    for (var u = e._reactName, d = []; n !== null && n !== a; ) {
      var y = n, E = y.alternate, B = y.stateNode;
      if (y = y.tag, E !== null && E === a) break;
      y !== 5 && y !== 26 && y !== 27 || B === null || (E = B, o ? (B = la(n, u), B != null && d.unshift(
        ru(n, B, E)
      )) : o || (B = la(n, u), B != null && d.push(
        ru(n, B, E)
      ))), n = n.return;
    }
    d.length !== 0 && t.push({ event: e, listeners: d });
  }
  var gb = /\r\n?/g, vb = /\u0000|\uFFFD/g;
  function ug(t) {
    return (typeof t == "string" ? t : "" + t).replace(gb, `
`).replace(vb, "");
  }
  function rg(t, e) {
    return e = ug(e), ug(t) === e;
  }
  function ze(t, e, n, a, o, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Ga(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Ga(t, "" + a);
        else return;
        break;
      case "className":
        pn(t, "class", a);
        break;
      case "tabIndex":
        pn(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        pn(t, n, a);
        break;
      case "style":
        ga(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          pn(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = on(a), t.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (n === "formAction" ? (e !== "input" && ze(t, e, "name", o.name, o, null), ze(
            t,
            e,
            "formEncType",
            o.formEncType,
            o,
            null
          ), ze(
            t,
            e,
            "formMethod",
            o.formMethod,
            o,
            null
          ), ze(
            t,
            e,
            "formTarget",
            o.formTarget,
            o,
            null
          )) : (ze(t, e, "encType", o.encType, o, null), ze(t, e, "method", o.method, o, null), ze(t, e, "target", o.target, o, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = on(a), t.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (t.onclick = ve);
        return;
      case "onScroll":
        a != null && re("scroll", t);
        return;
      case "onScrollEnd":
        a != null && re("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(s(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        n = on(a), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, a) : t.removeAttribute(n);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        a && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? t.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? t.setAttribute(n, a) : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? t.setAttribute(n, a) : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? t.removeAttribute(n) : t.setAttribute(n, a);
        break;
      case "popover":
        re("beforetoggle", t), re("toggle", t), He(t, "popover", a);
        break;
      case "xlinkActuate":
        Yt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Yt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Yt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Yt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Yt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Yt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Yt(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Yt(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Yt(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        He(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = va.get(n) || n, He(t, n, a);
        else return;
    }
    Gt = !0;
  }
  function xf(t, e, n, a, o, u) {
    switch (n) {
      case "style":
        ga(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (o.children != null) throw Error(s(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Ga(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Ga(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && re("scroll", t);
        return;
      case "onScrollEnd":
        a != null && re("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ve);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!nn.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), u = n.slice(2, o ? n.length - 7 : void 0), e = t[S] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(u, e, o), typeof a == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(u, a, o);
              break t;
            }
            Gt = !0, n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : He(t, n, a);
          }
        return;
    }
    Gt = !0;
  }
  function Qn(t, e, n) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        re("error", t), re("load", t);
        var a = !1, o = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var d = n[u];
            if (d != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  o = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  ze(t, e, u, d, n, null);
              }
          }
        o && ze(t, e, "srcSet", n.srcSet, n, null), a && ze(t, e, "src", n.src, n, null);
        return;
      case "input":
        re("invalid", t);
        var y = u = d = o = null, E = null, B = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var Q = n[a];
            if (Q != null)
              switch (a) {
                case "name":
                  o = Q;
                  break;
                case "type":
                  d = Q;
                  break;
                case "checked":
                  E = Q;
                  break;
                case "defaultChecked":
                  B = Q;
                  break;
                case "value":
                  u = Q;
                  break;
                case "defaultValue":
                  y = Q;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (Q != null)
                    throw Error(s(137, e));
                  break;
                default:
                  ze(t, e, a, Q, n, null);
              }
          }
        Ke(
          t,
          u,
          y,
          E,
          B,
          d,
          o,
          !1
        );
        return;
      case "select":
        re("invalid", t), a = d = u = null;
        for (o in n)
          if (n.hasOwnProperty(o) && (y = n[o], y != null))
            switch (o) {
              case "value":
                u = y;
                break;
              case "defaultValue":
                d = y;
                break;
              case "multiple":
                a = y;
              default:
                ze(t, e, o, y, n, null);
            }
        e = u, n = d, t.multiple = !!a, e != null ? Kn(t, !!a, e, !1) : n != null && Kn(t, !!a, n, !0);
        return;
      case "textarea":
        re("invalid", t), u = o = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (y = n[d], y != null))
            switch (d) {
              case "value":
                a = y;
                break;
              case "defaultValue":
                o = y;
                break;
              case "children":
                u = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(s(91));
                break;
              default:
                ze(t, e, d, y, n, null);
            }
        Pa(t, a, o, u);
        return;
      case "option":
        for (E in n)
          n.hasOwnProperty(E) && (a = n[E], a != null) && (E === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : ze(t, e, E, a, n, null));
        return;
      case "dialog":
        re("beforetoggle", t), re("toggle", t), re("cancel", t), re("close", t);
        break;
      case "iframe":
      case "object":
        re("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < uu.length; a++)
          re(uu[a], t);
        break;
      case "image":
        re("error", t), re("load", t);
        break;
      case "details":
        re("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        re("error", t), re("load", t);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (B in n)
          if (n.hasOwnProperty(B) && (a = n[B], a != null))
            switch (B) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, e));
              default:
                ze(t, e, B, a, n, null);
            }
        return;
      default:
        if (Ra(e)) {
          for (Q in n)
            n.hasOwnProperty(Q) && (a = n[Q], a !== void 0 && xf(
              t,
              e,
              Q,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (y in n)
      n.hasOwnProperty(y) && (a = n[y], a != null && ze(t, e, y, a, n, null));
  }
  var pb = {};
  function yb(t, e, n, a) {
    switch (e) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var o = null, u = null, d = null, y = null, E = null, B = null, Q = null;
        for (q in n) {
          var nt = n[q];
          if (n.hasOwnProperty(q) && nt != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = nt;
              default:
                a.hasOwnProperty(q) || ze(t, e, q, null, a, nt);
            }
        }
        for (var _ in a) {
          var q = a[_];
          if (nt = n[_], a.hasOwnProperty(_) && (q != null || nt != null))
            switch (_) {
              case "type":
                q !== nt && (Gt = !0), u = q;
                break;
              case "name":
                q !== nt && (Gt = !0), o = q;
                break;
              case "checked":
                q !== nt && (Gt = !0), B = q;
                break;
              case "defaultChecked":
                q !== nt && (Gt = !0), Q = q;
                break;
              case "value":
                q !== nt && (Gt = !0), d = q;
                break;
              case "defaultValue":
                q !== nt && (Gt = !0), y = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(s(137, e));
                break;
              default:
                q !== nt && ze(
                  t,
                  e,
                  _,
                  q,
                  a,
                  nt
                );
            }
        }
        ye(
          t,
          d,
          y,
          E,
          B,
          Q,
          u,
          o
        );
        return;
      case "select":
        q = d = y = _ = null;
        for (u in n)
          if (E = n[u], n.hasOwnProperty(u) && E != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                q = E;
              default:
                a.hasOwnProperty(u) || ze(
                  t,
                  e,
                  u,
                  null,
                  a,
                  E
                );
            }
        for (o in a)
          if (u = a[o], E = n[o], a.hasOwnProperty(o) && (u != null || E != null))
            switch (o) {
              case "value":
                u !== E && (Gt = !0), _ = u;
                break;
              case "defaultValue":
                u !== E && (Gt = !0), y = u;
                break;
              case "multiple":
                u !== E && (Gt = !0), d = u;
              default:
                u !== E && ze(
                  t,
                  e,
                  o,
                  u,
                  a,
                  E
                );
            }
        e = y, n = d, a = q, _ != null ? Kn(t, !!n, _, !1) : !!a != !!n && (e != null ? Kn(t, !!n, e, !0) : Kn(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        q = _ = null;
        for (y in n)
          if (o = n[y], n.hasOwnProperty(y) && o != null && !a.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                ze(t, e, y, null, a, o);
            }
        for (d in a)
          if (o = a[d], u = n[d], a.hasOwnProperty(d) && (o != null || u != null))
            switch (d) {
              case "value":
                o !== u && (Gt = !0), _ = o;
                break;
              case "defaultValue":
                o !== u && (Gt = !0), q = o;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(s(91));
                break;
              default:
                o !== u && ze(t, e, d, o, a, u);
            }
        qa(t, _, q);
        return;
      case "option":
        for (var xt in n)
          _ = n[xt], n.hasOwnProperty(xt) && _ != null && !a.hasOwnProperty(xt) && (xt === "selected" ? t.selected = !1 : ze(
            t,
            e,
            xt,
            null,
            a,
            _
          ));
        for (E in a)
          _ = a[E], q = n[E], a.hasOwnProperty(E) && _ !== q && (_ != null || q != null) && (E === "selected" ? (_ !== q && (Gt = !0), t.selected = _ && typeof _ != "function" && typeof _ != "symbol") : ze(
            t,
            e,
            E,
            _,
            a,
            q
          ));
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var Ot in n)
          _ = n[Ot], n.hasOwnProperty(Ot) && _ != null && !a.hasOwnProperty(Ot) && ze(t, e, Ot, null, a, _);
        for (B in a)
          if (_ = a[B], q = n[B], a.hasOwnProperty(B) && _ !== q && (_ != null || q != null))
            switch (B) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(s(137, e));
                break;
              default:
                ze(
                  t,
                  e,
                  B,
                  _,
                  a,
                  q
                );
            }
        return;
      default:
        if (Ra(e)) {
          for (var ee in n)
            _ = n[ee], n.hasOwnProperty(ee) && _ !== void 0 && !a.hasOwnProperty(ee) && xf(
              t,
              e,
              ee,
              void 0,
              a,
              _
            );
          for (Q in a)
            _ = a[Q], q = n[Q], !a.hasOwnProperty(Q) || _ === q || _ === void 0 && q === void 0 || xf(
              t,
              e,
              Q,
              _,
              a,
              q
            );
          return;
        }
    }
    for (var N in n)
      _ = n[N], n.hasOwnProperty(N) && _ != null && !a.hasOwnProperty(N) && ze(t, e, N, null, a, _);
    for (nt in a)
      _ = a[nt], q = n[nt], !a.hasOwnProperty(nt) || _ === q || _ == null && q == null || ze(t, e, nt, _, a, q);
  }
  function sg(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function bb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var o = n[a], u = o.transferSize, d = o.initiatorType, y = o.duration;
        if (u && y && sg(d)) {
          for (d = 0, y = o.responseEnd, a += 1; a < n.length; a++) {
            var E = n[a], B = E.startTime;
            if (B > y) break;
            var Q = E.transferSize, nt = E.initiatorType;
            Q && sg(nt) && (E = E.responseEnd, d += Q * (E < y ? 1 : (y - B) / (E - B)));
          }
          if (--a, e += 8 * (u + d) / (o.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var wf = null, Sf = null;
  function su(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function cg(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function fg(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function dg(t, e, n, a) {
    return n = su(
      n
    ).createElement(t), n[x] = a, n[S] = e, Qn(n, t, e), Vt(n), n;
  }
  function Ef(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Tf = null;
  function xb() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Tf ? !1 : (Tf = t, !0) : (Tf = null, !1);
  }
  var Mf = typeof setTimeout == "function" ? setTimeout : void 0, wb = typeof clearTimeout == "function" ? clearTimeout : void 0, hg = typeof Promise == "function" ? Promise : void 0, mg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Mf, Sb = typeof queueMicrotask == "function" ? queueMicrotask : typeof hg < "u" ? function(t) {
    return hg.resolve(null).then(t).catch(Eb);
  } : Mf;
  function Eb(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ei(t) {
    return t === "head";
  }
  function gg(t, e) {
    var n = e, a = 0;
    do {
      var o = n.nextSibling;
      if (t.removeChild(n), o && o.nodeType === 8)
        if (n = o.data, n === "/$" || n === "/&") {
          if (a === 0) {
            t.removeChild(o), yo(e);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Nf(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Nf(n);
          for (var u = n.firstChild; u; ) {
            var d = u.nextSibling, y = u.nodeName;
            u[it] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = d;
          }
        } else
          n === "body" && Nf(t.ownerDocument.body);
      n = o;
    } while (n);
    yo(e);
  }
  function vg(t, e) {
    var n = t;
    t = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (t === 0) break;
          t--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
      n = a;
    } while (n);
  }
  function pg(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var o = a = 0; o < e.length; o++) {
          var u = e[o];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function yg(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Tb(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function Af(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return Tb(e, n, t);
  }
  function Mb(t) {
    return t.documentElement.clientHeight;
  }
  function Ab(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Rb(t, e, n, a, o, u, d, y, E) {
    var B = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var Q = B.startViewTransition({
        update: function() {
          var _ = B.defaultView, q = _.navigation && _.navigation.transition, xt = B.fonts.status;
          a();
          var Ot = [];
          if (xt === "loaded" && (Mb(B), B.fonts.status === "loading" && Ot.push(B.fonts.ready)), xt = Ot.length, t !== null)
            for (var ee = t.suspenseyImages, N = 0, C = 0; C < ee.length; C++) {
              var H = ee[C];
              if (!H.complete) {
                var et = H.getBoundingClientRect();
                if (0 < et.bottom && 0 < et.right && et.top < _.innerHeight && et.left < _.innerWidth) {
                  if (N += qg(H), N > Yr) {
                    Ot.length = xt;
                    break;
                  }
                  H = new Promise(
                    Ab.bind(H)
                  ), Ot.push(H);
                }
              }
            }
          if (0 < Ot.length)
            return _ = Promise.race([
              Promise.all(Ot),
              new Promise(function(At) {
                return setTimeout(At, 500);
              })
            ]).then(o, o), (q ? Promise.allSettled([q.finished, _]) : _).then(u, u);
          if (o(), q)
            return q.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      B.__reactViewTransition = Q;
      var nt = [];
      return Q.ready.then(
        function() {
          for (var _ = B.documentElement.getAnimations({
            subtree: !0
          }), q = 0; q < _.length; q++) {
            var xt = _[q], Ot = xt.effect, ee = Ot.pseudoElement;
            if (ee != null && ee.startsWith("::view-transition")) {
              nt.push(xt), xt = Ot.getKeyframes();
              for (var N = ee = void 0, C = !0, H = 0; H < xt.length; H++) {
                var et = xt[H], At = et.width;
                if (ee === void 0) ee = At;
                else if (ee !== At) {
                  C = !1;
                  break;
                }
                if (At = et.height, N === void 0) N = At;
                else if (N !== At) {
                  C = !1;
                  break;
                }
                delete et.width, delete et.height, et.transform === "none" && delete et.transform;
              }
              C && ee !== void 0 && N !== void 0 && (Ot.setKeyframes(xt), C = getComputedStyle(
                Ot.target,
                Ot.pseudoElement
              ), C.width !== ee || C.height !== N) && (C = xt[0], C.width = ee, C.height = N, C = xt[xt.length - 1], C.width = ee, C.height = N, Ot.setKeyframes(xt));
            }
          }
          d();
        },
        function(_) {
          B.__reactViewTransition === Q && (B.__reactViewTransition = null);
          try {
            typeof _ == "object" && _ !== null && _.name === "InvalidStateError" && (_.message === "View transition was skipped because document visibility state is hidden." || _.message === "Skipping view transition because document visibility state has become hidden." || _.message === "Skipping view transition because viewport size changed." || _.message === "Transition was aborted because of invalid state") && (_ = null), _ !== null && E(_);
          } finally {
            a(), o(), d();
          }
        }
      ), Q.finished.finally(function() {
        for (var _ = 0; _ < nt.length; _++)
          nt[_].cancel();
        B.__reactViewTransition === Q && (B.__reactViewTransition = null), y();
      }), Q;
    } catch {
      return a(), o(), d(), null;
    }
  }
  function _i(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  _i.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : W({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, _i.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), a = [], o = 0; o < n.length; o++) {
      var u = n[o].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(n[o]);
    }
    return a;
  }, _i.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function bg(t) {
    return {
      name: t,
      group: new _i("group", t),
      imagePair: new _i("image-pair", t),
      old: new _i("old", t),
      new: new _i("new", t)
    };
  }
  function Ea(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ea.prototype.addEventListener = function(t, e, n) {
    var a = null, o = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (wg(u, t, e, n) === -1) {
        var d = this, y = e;
        n != null && typeof n != "boolean" && n.once === !0 && (y = function(E) {
          d.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, E) : e.handleEvent(E);
        }), a !== null && (o = d.removeEventListener.bind(
          d,
          t,
          e,
          n
        ), a.addEventListener("abort", o, { once: !0 }), o = a.removeEventListener.bind(a, "abort", o)), a = fo(n), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: y,
          cleanup: o
        }), g(
          this._fragmentFiber.child,
          !1,
          Cb,
          t,
          y,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Cb(t, e, n, a) {
    return X(t).addEventListener(
      e,
      n,
      a
    ), !1;
  }
  Ea.prototype.removeEventListener = function(t, e, n) {
    var a = this._eventListeners;
    if (a !== null && (e = wg(
      a,
      t,
      e,
      n
    ), e !== -1)) {
      var o = a[e];
      n = o.attachedListener;
      var u = o.cleanup;
      o = fo(o.optionsOrUseCapture), g(
        this._fragmentFiber.child,
        !1,
        zb,
        t,
        n,
        o
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function zb(t, e, n, a) {
    return X(t).removeEventListener(
      e,
      n,
      a
    ), !1;
  }
  function fo(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function xg(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function wg(t, e, n, a) {
    if (t.length === 0) return -1;
    a = xg(a);
    for (var o = 0; o < t.length; o++) {
      var u = t[o];
      if (u.type === e && u.listener === n && xg(u.optionsOrUseCapture) === a)
        return o;
    }
    return -1;
  }
  Ea.prototype.dispatchEvent = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = X(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var o = 0; o < n.length; o++) {
          var u = n[o];
          a.addEventListener(
            u.type,
            u.attachedListener,
            fo(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), n)
        for (o = 0; o < n.length; o++)
          u = n[o], a.removeEventListener(
            u.type,
            u.attachedListener,
            fo(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ea.prototype.focus = function(t) {
    g(
      this._fragmentFiber.child,
      !0,
      Sg,
      t,
      void 0,
      void 0
    );
  };
  function Sg(t, e) {
    return t.tag === 6 ? !1 : (t = X(t), jb(t, e));
  }
  Ea.prototype.focusLast = function(t) {
    var e = [];
    g(
      this._fragmentFiber.child,
      !0,
      Rf,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !Sg(e[n], t); n--) ;
  };
  function Rf(t, e) {
    return e.push(t), !1;
  }
  Ea.prototype.blur = function() {
    var t = w(
      this._fragmentFiber
    );
    t !== null && (t = X(t), t = su(t).activeElement, t !== null && g(
      this._fragmentFiber.child,
      !1,
      Ob,
      t,
      void 0,
      void 0
    ));
  };
  function Ob(t, e) {
    return t.tag === 6 ? !1 : (t = X(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ea.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), g(
      this._fragmentFiber.child,
      !1,
      _b,
      t,
      void 0,
      void 0
    );
  };
  function _b(t, e) {
    return t.tag === 6 || (t = X(t), e.observe(t)), !1;
  }
  Ea.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), g(
        this._fragmentFiber.child,
        !1,
        Db,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < Ka.length; n++) {
        var a = Ka[n];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ka[e++] = a;
      }
      Ka.length = e;
    }
  };
  function Db(t, e) {
    return t.tag === 6 || (t = X(t), e.unobserve(t)), !1;
  }
  var Ka = [], Cf = !1;
  function Nb(t, e, n) {
    Ka.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Cf || (Cf = !0, Xb(function() {
      Cf = !1;
      var a = Ka;
      Ka = [];
      for (var o = 0; o < a.length; o++) {
        var u = a[o];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Ea.prototype.getClientRects = function() {
    var t = [];
    return g(
      this._fragmentFiber.child,
      !1,
      Bb,
      t,
      void 0,
      void 0
    ), t;
  };
  function Bb(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = X(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ea.prototype.getRootNode = function(t) {
    var e = w(
      this._fragmentFiber
    );
    return e === null ? this : X(e).getRootNode(t);
  }, Ea.prototype.compareDocumentPosition = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    g(
      this._fragmentFiber.child,
      !1,
      Rf,
      n,
      void 0,
      void 0
    );
    var a = X(e);
    if (n.length === 0) {
      if (n = a, M(this._fragmentFiber)) {
        t: {
          for (e = this._fragmentFiber.return; e !== null; ) {
            if (e.tag === 4) {
              e = e.stateNode.containerInfo;
              break t;
            }
            if (e.tag === 3 || e.tag === 5 || e.tag === 27)
              break;
            e = e.return;
          }
          e = null;
        }
        e != null && (n = e);
      }
      e = this._fragmentFiber;
      var o = a = n.compareDocumentPosition(t);
      return n === t ? o = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = R(e)[1], n === null ? o = Node.DOCUMENT_POSITION_PRECEDING : (t = X(n).compareDocumentPosition(
        t
      ), o = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), o |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = X(n[0]), o = X(n[n.length - 1]);
    var u = M(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(o) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = e.compareDocumentPosition(t), y = o.compareDocumentPosition(t), E = d & Node.DOCUMENT_POSITION_CONTAINED_BY || y & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return y = a && u && d & Node.DOCUMENT_POSITION_FOLLOWING && y & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && o === t || E || y ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && o === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ub(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ub(t, e, n, a, o) {
    var u = vt(o);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === e || u.alternate === e)) {
              n = !0;
              break t;
            }
            u = u.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = o.ownerDocument, o === u || o === u.documentElement || o === u.body;
      t: {
        for (u = e, e = w(e); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== e && u.alternate !== e)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === n) && (e = P(
      n,
      u,
      L
    ), e === null ? e = !1 : (g(
      e,
      !0,
      U,
      u,
      n
    ), u = G, G = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = P(
      a,
      u,
      L
    ), e === null ? e = !1 : (g(
      e,
      !0,
      k,
      u,
      a
    ), u = G, D = G = null, e = u !== null)), e) : !1;
  }
  function Eg(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ea.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(s(566));
    var e = [];
    g(
      this._fragmentFiber.child,
      !1,
      Rf,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var a = R(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || w(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = X(a), Eg(t, n);
        return;
      }
      if (a = X(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = n ? e.length - 1 : 0; a !== (n ? -1 : e.length); ) {
      var o = e[a];
      o.tag === 6 ? (o = X(o), Eg(o, n)) : X(o).scrollIntoView(t), a += n ? -1 : 1;
    }
  };
  function Lb(t, e) {
    return t = X(t), Tg(t, e), !1;
  }
  function Tg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Mg(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        t.addEventListener(
          o.type,
          o.attachedListener,
          fo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      for (var d = 0, y = 0; y < Ka.length; y++) {
        var E = Ka[y];
        (E.fragmentInstance !== e || E.observer !== u || E.instance !== t) && (Ka[d++] = E);
      }
      Ka.length = d, u.observe(t);
    }), Tg(t, e));
  }
  function kb(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        t.removeEventListener(
          o.type,
          o.attachedListener,
          fo(o.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Nb(
        e,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function zf(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          zf(n), mt(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function Hb(t, e, n, a) {
    for (; t.nodeType === 1; ) {
      var o = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[it])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== o.rel || t.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || t.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || t.getAttribute("title") !== (o.title == null ? null : o.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (o.src == null ? null : o.src) || t.getAttribute("type") !== (o.type == null ? null : o.type) || t.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = o.name == null ? null : "" + o.name;
        if (o.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Ba(t.nextSibling), t === null) break;
    }
    return null;
  }
  function qb(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ba(t.nextSibling), t === null)) return null;
    return t;
  }
  function Ag(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ba(t.nextSibling), t === null)) return null;
    return t;
  }
  function Of(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function _f(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Gb(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading")
      e();
    else {
      var a = function() {
        e(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), t._reactRetry = a;
    }
  }
  function Ba(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var Df = null;
  function Rg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Ba(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Cg(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else n !== "/$" && n !== "/&" || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function jb(t, e) {
    function n() {
      a = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var a = !1;
    try {
      t.ownerDocument.addEventListener("focus", n, !0), (t.focus || HTMLElement.prototype.focus).call(t, e);
    } finally {
      t.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function Xb(t) {
    mg(function() {
      mg(function(e) {
        return t(e);
      });
    });
  }
  function zg(t, e, n) {
    switch (e = su(n), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(s(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(s(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(s(454));
        return t;
      default:
        throw Error(s(451));
    }
  }
  function Og(t, e, n) {
    for (var a in n) {
      var o = n[a];
      n.hasOwnProperty(a) && o != null && ze(t, e, a, null, pb, o);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ve && (t.onclick = null), mt(t);
  }
  function Nf(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    mt(t);
  }
  var Ua = /* @__PURE__ */ new Map(), _g = /* @__PURE__ */ new Set();
  function cu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var zl = Mt.d;
  Mt.d = {
    f: Yb,
    r: Fb,
    D: Vb,
    C: Qb,
    L: Zb,
    m: Kb,
    X: Wb,
    S: Jb,
    M: $b
  };
  function Yb() {
    var t = zl.f(), e = Br();
    return t || e;
  }
  function Fb(t) {
    var e = Nt(t);
    e !== null && e.tag === 5 && e.type === "form" ? N0(e) : zl.r(t);
  }
  var ho = typeof document > "u" ? null : document;
  function Dg(t, e, n) {
    var a = ho;
    if (a && typeof e == "string" && e) {
      var o = de(e);
      o = 'link[rel="' + t + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), _g.has(o) || (_g.add(o), t = { rel: t, crossOrigin: n, href: e }, a.querySelector(o) === null && (e = a.createElement("link"), Qn(e, "link", t), Vt(e), a.head.appendChild(e)));
    }
  }
  function Vb(t) {
    zl.D(t), Dg("dns-prefetch", t, null);
  }
  function Qb(t, e) {
    zl.C(t, e), Dg("preconnect", t, e);
  }
  function Zb(t, e, n) {
    zl.L(t, e, n);
    var a = ho;
    if (a && t && e) {
      var o = 'link[rel="preload"][as="' + de(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + de(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + de(
        n.imageSizes
      ) + '"]')) : o += '[href="' + de(t) + '"]';
      var u = o;
      switch (e) {
        case "style":
          u = mo(t);
          break;
        case "script":
          u = go(t);
      }
      if (!(Ua.has(u) || (t = W(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Ua.set(u, t), a.querySelector(o) !== null || e === "style" && a.querySelector(fu(u)) || e === "script" && a.querySelector(du(u))))) {
        var d = a.createElement("link");
        Qn(d, "link", t), e === "style" && (d[gt] = !0, d.onload = d.onerror = function() {
          ke(d);
        }), Vt(d), a.head.appendChild(d);
      }
    }
  }
  function Kb(t, e) {
    zl.m(t, e);
    var n = ho;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", o = 'link[rel="modulepreload"][as="' + de(a) + '"][href="' + de(t) + '"]', u = o;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = go(t);
      }
      if (!Ua.has(u) && (t = W({ rel: "modulepreload", href: t }, e), Ua.set(u, t), n.querySelector(o) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(du(u)))
              return;
        }
        a = n.createElement("link"), Qn(a, "link", t), Vt(a), n.head.appendChild(a);
      }
    }
  }
  function Jb(t, e, n) {
    zl.S(t, e, n);
    var a = ho;
    if (a && t) {
      var o = kt(a).hoistableStyles, u = mo(t);
      e = e || "default";
      var d = o.get(u);
      if (!d) {
        var y = { loading: 0, preload: null };
        if (d = a.querySelector(
          fu(u)
        ))
          y.loading = 5;
        else {
          t = W(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Ua.get(u)) && Bf(t, n);
          var E = d = a.createElement("link");
          Vt(E), Qn(E, "link", t), E._p = new Promise(function(B, Q) {
            E.onload = B, E.onerror = Q;
          }), E.addEventListener("load", function() {
            y.loading |= 1;
          }), E.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, jr(d, e, a);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: y
        }, o.set(u, d);
      }
    }
  }
  function Wb(t, e) {
    zl.X(t, e);
    var n = ho;
    if (n && t) {
      var a = kt(n).hoistableScripts, o = go(t), u = a.get(o);
      u || (u = n.querySelector(du(o)), u || (t = W({ src: t, async: !0 }, e), (e = Ua.get(o)) && Uf(t, e), u = n.createElement("script"), Vt(u), Qn(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(o, u));
    }
  }
  function $b(t, e) {
    zl.M(t, e);
    var n = ho;
    if (n && t) {
      var a = kt(n).hoistableScripts, o = go(t), u = a.get(o);
      u || (u = n.querySelector(du(o)), u || (t = W({ src: t, async: !0, type: "module" }, e), (e = Ua.get(o)) && Uf(t, e), u = n.createElement("script"), Vt(u), Qn(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(o, u));
    }
  }
  function Ng(t, e, n, a) {
    var o = (o = pe.current) ? cu(o) : null;
    if (!o) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = mo(n.href), e = kt(
          o
        ).hoistableStyles, a = e.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = mo(n.href);
          var u = kt(
            o
          ).hoistableStyles, d = u.get(t);
          if (d || (o = o.ownerDocument || o, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, d), (u = o.querySelector(
            fu(t)
          )) ? u._p || (d.instance = u, d.state.loading = 5) : (u = Ua.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ua.set(t, u)), Pb(
            o,
            t,
            u,
            d.state
          ))), e && a === null)
            throw Error(s(528, ""));
          return d;
        }
        if (e && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = go(n), e = kt(
          o
        ).hoistableScripts, a = e.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(s(444, t));
    }
  }
  function mo(t) {
    return 'href="' + de(t) + '"';
  }
  function fu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Bg(t) {
    return W({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Pb(t, e, n, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[gt] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[gt] = !0, e.onload = e.onerror = ke.bind(null, e), Qn(e, "link", n), Vt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function go(t) {
    return '[src="' + de(t) + '"]';
  }
  function du(t) {
    return "script[async]" + t;
  }
  function Ug(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + de(n.href) + '"]'
          );
          if (a)
            return e.instance = a, Vt(a), a;
          var o = W({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Vt(a), Qn(a, "style", o), jr(a, n.precedence, t), e.instance = a;
        case "stylesheet":
          o = mo(n.href);
          var u = t.querySelector(
            fu(o)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Vt(u), u;
          a = Bg(n), (o = Ua.get(o)) && Bf(a, o), u = (t.ownerDocument || t).createElement("link"), Vt(u);
          var d = u;
          return d._p = new Promise(function(y, E) {
            d.onload = y, d.onerror = E;
          }), Qn(u, "link", a), e.state.loading |= 4, jr(u, n.precedence, t), e.instance = u;
        case "script":
          return u = go(n.src), (o = t.querySelector(
            du(u)
          )) ? (e.instance = o, Vt(o), o) : (a = n, (o = Ua.get(u)) && (a = W({}, n), Uf(a, o)), t = t.ownerDocument || t, o = t.createElement("script"), Vt(o), Qn(o, "link", a), t.head.appendChild(o), e.instance = o);
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, jr(a, n.precedence, t));
    return e.instance;
  }
  function jr(t, e, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), o = a.length ? a[a.length - 1] : null, u = o, d = 0; d < a.length; d++) {
      var y = a[d];
      if (y.dataset.precedence === e) u = y;
      else if (u !== o) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Bf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Uf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Xr = null;
  function Lg(t, e, n) {
    if (Xr === null) {
      var a = /* @__PURE__ */ new Map(), o = Xr = /* @__PURE__ */ new Map();
      o.set(n, a);
    } else
      o = Xr, a = o.get(n), a || (a = /* @__PURE__ */ new Map(), o.set(n, a));
    if (a.has(t)) return a;
    for (a.set(t, null), n = n.getElementsByTagName(t), o = 0; o < n.length; o++) {
      var u = n[o];
      if (!(u[it] || u[x] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = u.getAttribute(e) || "";
        d = t + d;
        var y = a.get(d);
        y ? y.push(u) : a.set(d, [u]);
      }
    }
    return a;
  }
  function Lf(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function Ib(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
          break;
        return !0;
      case "link":
        if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
          break;
        return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
      case "script":
        if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
          return !0;
    }
    return !1;
  }
  function kg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Hg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function qg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Gg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += qg(e), t.suspenseyImages.push(e)), t = n2.bind(t), e.decode().then(t, t));
  }
  function t2(t, e, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var o = mo(a.href), u = e.querySelector(
          fu(o)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = hu.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = u, Vt(u);
          return;
        }
        u = e.ownerDocument || e, a = Bg(a), (o = Ua.get(o)) && Bf(a, o), u = u.createElement("link"), Vt(u);
        var d = u;
        d._p = new Promise(function(y, E) {
          d.onload = y, d.onerror = E;
        }), Qn(u, "link", a), n.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = hu.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var Yr = 0;
  function e2(t, e) {
    return t.stylesheets && t.count === 0 && Vr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (t.stylesheets && Vr(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Yr === 0 && (Yr = 62500 * bb());
      var o = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Vr(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Yr ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(o);
      };
    } : null;
  }
  function jg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Vr(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function hu() {
    this.count--, jg(this);
  }
  function n2() {
    this.imgCount--, jg(this);
  }
  var Fr = null;
  function Vr(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Fr = /* @__PURE__ */ new Map(), e.forEach(a2, t), Fr = null, hu.call(t));
  }
  function a2(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Fr.get(t);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Fr.set(t, n);
        for (var o = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < o.length; u++) {
          var d = o[u];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      o = e.instance, d = o.getAttribute("data-precedence"), u = n.get(d) || a, u === a && n.set(null, o), n.set(d, o), this.count++, a = hu.bind(this), o.addEventListener("load", a), o.addEventListener("error", a), u ? u.parentNode.insertBefore(o, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4;
    }
  }
  var vo = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: Me,
    _currentValue2: Me,
    _threadCount: 0
  };
  function l2(t, e, n, a, o, u, d, y, E) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rn(0), this.hiddenUpdates = Rn(null), this.identifierPrefix = a, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Xg(t, e, n, a, o, u, d, y, E, B, Q, nt) {
    return t = new l2(
      t,
      e,
      n,
      d,
      E,
      B,
      Q,
      nt,
      y
    ), e = 1, u === !0 && (e |= 24), u = ca(3, null, null, e), t.current = u, u.stateNode = t, e = Ws(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: e
    }, tc(u), t;
  }
  function Yg(t) {
    return t ? (t = ji, t) : ji;
  }
  function Fg(t, e, n, a, o, u) {
    o = Yg(o), a.context === null ? a.context = o : a.pendingContext = o, a = Yl(e), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = Fl(t, a, e), n !== null && (ma(n, t, e), Fo(n, t, e));
  }
  function Vg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function kf(t, e) {
    Vg(t, e), (t = t.alternate) && Vg(t, e);
  }
  function Qg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = mi(t, 67108864);
      e !== null && ma(e, t, 67108864), kf(t, 67108864);
    }
  }
  function Zg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Sa();
      e = $a(e);
      var n = mi(t, e);
      n !== null && ma(n, t, e), kf(t, e);
    }
  }
  var po = !0;
  function i2(t, e, n, a) {
    var o = st.T;
    st.T = null;
    var u = Mt.p;
    try {
      Mt.p = 2, Hf(t, e, n, a);
    } finally {
      Mt.p = u, st.T = o;
    }
  }
  function o2(t, e, n, a) {
    var o = st.T;
    st.T = null;
    var u = Mt.p;
    try {
      Mt.p = 8, Hf(t, e, n, a);
    } finally {
      Mt.p = u, st.T = o;
    }
  }
  function Hf(t, e, n, a) {
    if (po) {
      var o = qf(a);
      if (o === null)
        bf(
          t,
          e,
          a,
          Qr,
          n
        ), Jg(t, a);
      else if (r2(
        o,
        t,
        e,
        n,
        a
      ))
        a.stopPropagation();
      else if (Jg(t, a), e & 4 && -1 < u2.indexOf(t)) {
        for (; o !== null; ) {
          var u = Nt(o);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var d = Bn(u.pendingLanes);
                  if (d !== 0) {
                    var y = u;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; d; ) {
                      var E = 1 << 31 - Ft(d);
                      y.entanglements[1] |= E, d &= ~E;
                    }
                    rl(u), (Se & 6) === 0 && (_r = _t() + 500, ou(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = mi(u, 2), y !== null && ma(y, u, 2), Br(), kf(u, 2);
            }
          if (u = qf(a), u === null && bf(
            t,
            e,
            a,
            Qr,
            n
          ), u === o) break;
          o = u;
        }
        o !== null && a.stopPropagation();
      } else
        bf(
          t,
          e,
          a,
          null,
          n
        );
    }
  }
  function qf(t) {
    return t = Xa(t), Gf(t);
  }
  var Qr = null;
  function Gf(t) {
    if (Qr = null, t = vt(t), t !== null) {
      var e = f(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (t = h(e), t !== null) return t;
          t = null;
        } else if (n === 31) {
          if (t = m(e), t !== null) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Qr = t, null;
  }
  function Kg(t) {
    switch (t) {
      case "beforetoggle":
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "seeked":
      case "submit":
      case "toggle":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (Dt()) {
          case ae:
            return 2;
          case we:
            return 8;
          case oe:
          case Pt:
            return 32;
          case jt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var jf = !1, ni = null, ai = null, li = null, mu = /* @__PURE__ */ new Map(), gu = /* @__PURE__ */ new Map(), ii = [], u2 = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Jg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        ni = null;
        break;
      case "dragenter":
      case "dragleave":
        ai = null;
        break;
      case "mouseover":
      case "mouseout":
        li = null;
        break;
      case "pointerover":
      case "pointerout":
        mu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        gu.delete(e.pointerId);
    }
  }
  function vu(t, e, n, a, o, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [o]
    }, e !== null && (e = Nt(e), e !== null && Qg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t);
  }
  function r2(t, e, n, a, o) {
    switch (e) {
      case "focusin":
        return ni = vu(
          ni,
          t,
          e,
          n,
          a,
          o
        ), !0;
      case "dragenter":
        return ai = vu(
          ai,
          t,
          e,
          n,
          a,
          o
        ), !0;
      case "mouseover":
        return li = vu(
          li,
          t,
          e,
          n,
          a,
          o
        ), !0;
      case "pointerover":
        var u = o.pointerId;
        return mu.set(
          u,
          vu(
            mu.get(u) || null,
            t,
            e,
            n,
            a,
            o
          )
        ), !0;
      case "gotpointercapture":
        return u = o.pointerId, gu.set(
          u,
          vu(
            gu.get(u) || null,
            t,
            e,
            n,
            a,
            o
          )
        ), !0;
    }
    return !1;
  }
  function Wg(t) {
    var e = vt(t.target);
    if (e !== null) {
      var n = f(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, gl(t.priority, function() {
              Zg(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = m(n), e !== null) {
            t.blockedOn = e, gl(t.priority, function() {
              Zg(n);
            });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Zr(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = qf(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        ja = a, n.target.dispatchEvent(a), ja = null;
      } else
        return e = Nt(n), e !== null && Qg(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function $g(t, e, n) {
    Zr(t) && n.delete(e);
  }
  function s2() {
    jf = !1, ni !== null && Zr(ni) && (ni = null), ai !== null && Zr(ai) && (ai = null), li !== null && Zr(li) && (li = null), mu.forEach($g), gu.forEach($g);
  }
  function Kr(t, e) {
    t.blockedOn === e && (t.blockedOn = null, jf || (jf = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      s2
    )));
  }
  var Jr = null;
  function Pg(t) {
    Jr !== t && (Jr = t, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Jr === t && (Jr = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], a = t[e + 1], o = t[e + 2];
          if (typeof a != "function") {
            if (Gf(a || n) === null)
              continue;
            break;
          }
          var u = Nt(n);
          u !== null && (t.splice(e, 3), e -= 3, wc(
            u,
            {
              pending: !0,
              data: o,
              method: n.method,
              action: a
            },
            a,
            o
          ));
        }
      }
    ));
  }
  function yo(t) {
    function e(E) {
      return Kr(E, t);
    }
    ni !== null && Kr(ni, t), ai !== null && Kr(ai, t), li !== null && Kr(li, t), mu.forEach(e), gu.forEach(e);
    for (var n = 0; n < ii.length; n++) {
      var a = ii[n];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ii.length && (n = ii[0], n.blockedOn === null); )
      Wg(n), n.blockedOn === null && ii.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var o = n[a], u = n[a + 1], d = o[S] || null;
        if (typeof u == "function")
          d || Pg(n);
        else if (d) {
          var y = null;
          if (u && u.hasAttribute("formAction")) {
            if (o = u, d = u[S] || null)
              y = d.formAction;
            else if (Gf(o) !== null) continue;
          } else y = d.action;
          typeof y == "function" ? n[a + 1] = y : (n.splice(a, 3), a -= 3), Pg(n);
        }
      }
  }
  function Ig() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(d) {
            return o = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      o !== null && (o(), o = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, o = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), o !== null && (o(), o = null);
      };
    }
  }
  function Xf(t) {
    this._internalRoot = t;
  }
  Wr.prototype.render = Xf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(s(409));
    var n = e.current, a = Sa();
    Fg(n, a, t, e, null, null);
  }, Wr.prototype.unmount = Xf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Fg(t.current, 2, null, t, null, null), Br(), e[Z] = null;
    }
  };
  function Wr(t) {
    this._internalRoot = t;
  }
  Wr.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ml();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < ii.length && e !== 0 && e < ii[n].priority; n++) ;
      ii.splice(n, 0, t), n === 0 && Wg(t);
    }
  };
  var tv = i.version;
  if (tv !== "19.3.1")
    throw Error(
      s(
        527,
        tv,
        "19.3.1"
      )
    );
  Mt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = p(e), t = t !== null ? b(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var c2 = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: st,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var $r = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!$r.isDisabled && $r.supportsFiber)
      try {
        $e = $r.inject(
          c2
        ), Pe = $r;
      } catch {
      }
  }
  return yu.createRoot = function(t, e) {
    if (!c(t)) throw Error(s(299));
    var n = !1, a = "", o = Y0, u = F0, d = V0;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (d = e.onRecoverableError)), e = Xg(
      t,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      o,
      u,
      d,
      Ig
    ), t[Z] = e.current, yf(t), new Xf(e);
  }, yu.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(s(299));
    var a = !1, o = "", u = Y0, d = F0, y = V0, E = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (y = n.onRecoverableError), n.formState !== void 0 && (E = n.formState)), e = Xg(
      t,
      1,
      !0,
      e,
      n ?? null,
      a,
      o,
      E,
      u,
      d,
      y,
      Ig
    ), e.context = Yg(null), n = e.current, a = Sa(), a = $a(a), o = Yl(a), o.callback = null, Fl(n, o, a), n = a, e.current.lanes = n, vn(e, n), rl(e), t[Z] = e.current, yf(t), new Wr(e);
  }, yu.version = "19.3.1", yu;
}
var cv;
function b2() {
  if (cv) return Vf.exports;
  cv = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Vf.exports = y2(), Vf.exports;
}
var kd = b2(), x2 = Tp();
const Mu = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function ri(l, i) {
  const r = [];
  let s = 0, c = 0;
  for (let f = 0; f < l.length; f++) {
    const h = l[f];
    h === "(" ? s++ : h === ")" ? s-- : h === i && s === 0 && (r.push(l.slice(c, f)), c = f + 1);
  }
  return r.push(l.slice(c)), r.map((f) => f.trim()).filter(Boolean);
}
const Ru = (l, i) => l.endsWith("%") ? i * parseFloat(l) / 100 : parseFloat(l) || 0;
function bo(l, i) {
  if (!l) return i / 2;
  const r = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(l);
  return r ? i * Number(r[1]) / 100 + (r[2] === "-" ? -1 : 1) * Number(r[3]) : /^-?[\d.]/.test(l) ? Ru(l, i) : l === "left" || l === "top" ? 0 : l === "right" || l === "bottom" ? i : i / 2;
}
function Hd(l, i, r) {
  let [s, c, f, h] = ri(l, " ");
  return h ? [s === "right" ? i - bo(c, i) : bo(c, i), f === "bottom" ? r - bo(h, r) : bo(h, r)] : ((s === "top" || s === "bottom" || c === "left" || c === "right") && ([s, c] = [c, s]), [bo(s, i), bo(c, r)]);
}
const fv = /* @__PURE__ */ new WeakMap();
function Mo(l, i = "") {
  const r = fv.get(l);
  if (r && r.key === i) return r.ok;
  let s = !1;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const f = c.getContext("2d", { willReadFrequently: !0 });
    f && (f.drawImage(l, 0, 0, 1, 1), f.getImageData(0, 0, 1, 1), s = !0);
  } catch {
  }
  return fv.set(l, { key: i, ok: s }), s;
}
const Jf = /* @__PURE__ */ new WeakMap();
function qd(l, i) {
  if (l.complete) return l.naturalWidth > 0;
  if (!i) return !1;
  let r = Jf.get(l);
  if (!r) {
    const s = r = /* @__PURE__ */ new Set();
    Jf.set(l, s), l.addEventListener(
      "load",
      () => {
        Jf.delete(l), s.forEach((c) => c());
      },
      { once: !0 }
    );
  }
  return r.add(i), !1;
}
const w2 = (l) => {
  try {
    const i = new URL(l, location.href);
    return i.protocol === "data:" || i.protocol === "blob:" || i.origin === location.origin;
  } catch {
    return !1;
  }
}, Pr = /* @__PURE__ */ new Map();
function Mp(l) {
  let i = Pr.get(l);
  return i || (Pr.size > 200 && Pr.clear(), i = new Image(), w2(l) || (i.crossOrigin = "anonymous"), i.decoding = "async", i.src = l, Pr.set(l, i)), i;
}
function dv(l, i, r, s, c, f, h) {
  const m = h.objectFit;
  let v = c.w, p = c.h;
  if (m !== "fill") {
    const M = Math.min(c.w / r, c.h / s), R = m === "cover" ? Math.max(c.w / r, c.h / s) : m === "none" ? 1 : m === "scale-down" ? Math.min(1, M) : M;
    v = r * R, p = s * R;
  }
  const [b, g] = Hd(h.objectPosition, c.w - v, c.h - p), w = f > 0 || v > c.w + 0.5 || p > c.h + 0.5;
  w && (l.save(), l.beginPath(), l.roundRect(c.x, c.y, c.w, c.h, f), l.clip()), l.drawImage(i, c.x + b, c.y + g, v, p), w && l.restore();
}
const hv = /* @__PURE__ */ new WeakMap();
let mv = !1;
function S2(l, i, r, s, c, f) {
  if (mv) return;
  const h = `${r}|${f}|${Math.round(s.w)}x${Math.round(s.h)}`;
  let m = hv.get(i);
  if (!m || m.key !== h) {
    const v = i.cloneNode(!0), p = [i, ...i.querySelectorAll("*")], b = [v, ...v.querySelectorAll("*")];
    p.forEach((w, M) => {
      const R = getComputedStyle(w), O = b[M];
      O.removeAttribute("class"), O.style.fill = R.fill, O.style.stroke = R.stroke, O.style.animation = "none";
    }), v.setAttribute("xmlns", "http://www.w3.org/2000/svg"), v.setAttribute("width", String(s.w)), v.setAttribute("height", String(s.h)), v.style.color = r;
    const g = new Image();
    g.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(v))}`, m = { key: h, image: g }, hv.set(i, m);
  }
  qd(m.image, c) && (Mo(m.image) ? l.drawImage(m.image, s.x, s.y, s.w, s.h) : mv = !0);
}
function gv(l, i) {
  const r = [];
  for (const s of l) {
    const c = ri(s, " "), f = [];
    for (; c.length && /^-?[\d.]+(%|px)$/.test(c[c.length - 1]); ) f.unshift(c.pop());
    if (!c.length) continue;
    const h = c.join(" ").replace(/currentcolor/gi, i);
    f.length || r.push({ color: h, at: null, px: !1 });
    for (const m of f) r.push({ color: h, at: parseFloat(m), px: m.endsWith("px") });
  }
  return r.length > 1 ? r : null;
}
function E2(l, i) {
  const r = /^url\((['"]?)(.*)\1\)$/.exec(l);
  if (r) return { kind: "url", src: r[2] };
  const s = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(l);
  if (!s) return null;
  const c = !!s[1], f = ri(s[3], ","), h = f[0] ?? "", m = h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), v = m === "" && h !== "";
  if (s[2] === "linear") {
    let R = Math.PI, O = "", X = v;
    if (/^to\s/.test(m)) {
      const D = /top/.test(m) ? "t" : /bottom/.test(m) ? "b" : "", U = /left/.test(m) ? "l" : /right/.test(m) ? "r" : "";
      D && U ? O = D + U : R = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[D || U] ?? Math.PI, X = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)) {
      const D = parseFloat(m);
      R = m.endsWith("turn") ? D * Math.PI * 2 : m.endsWith("grad") ? D * Math.PI / 200 : m.endsWith("rad") ? D : D * Math.PI / 180, X = !0;
    }
    const G = gv(X ? f.slice(1) : f, i);
    return G && { kind: "linear", repeating: c, stops: G, angle: R, corner: O };
  }
  const p = v || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m), [b = "", g = "center"] = p ? m.split(/\s*\bat\s+/) : [], w = b.match(/-?[\d.]+(px|%)/g) ?? [], M = gv(p ? f.slice(1) : f, i);
  return M && {
    kind: "radial",
    repeating: c,
    stops: M,
    circle: /circle/.test(b) || w.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(b)?.[0] ?? "farthest-corner",
    size: w,
    at: g
  };
}
const Ir = /* @__PURE__ */ new Map();
function T2(l) {
  const i = l.backgroundImage, r = /currentcolor/i.test(i) ? `${i}|${l.color}` : i;
  let s = Ir.get(r);
  return s || (Ir.size > 300 && Ir.clear(), s = ri(i, ",").map((c) => E2(c, l.color)), Ir.set(r, s)), s;
}
function vv(l) {
  const i = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(l);
  if (i) return `rgba(${i[1]}, ${i[2]}, ${i[3]}, 0)`;
  const r = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(l);
  return r ? `${r[1]} / 0)` : l;
}
function pv(l, i, r, s = 1) {
  const c = l.map((b) => b.at === null ? null : b.px ? b.at / Math.max(i, 1e-6) : b.at / 100);
  c[0] === null && (c[0] = 0), c[c.length - 1] === null && (c[c.length - 1] = 1);
  for (let b = 1; b < c.length; b++) {
    if (c[b] === null) {
      let g = b;
      for (; c[g] === null; ) g++;
      const w = c[b - 1], M = Math.max(c[g], w);
      for (let R = b; R < g; R++) c[R] = w + (M - w) * (R - b + 1) / (g - b + 1);
    }
    c[b] = Math.max(c[b], c[b - 1]);
  }
  let f = [];
  l.forEach((b, g) => {
    const w = c[g], M = l[g - 1], R = l[g + 1], O = !Mu(b.color), X = O && !!M && Mu(M.color), G = O && !!R && Mu(R.color);
    X && f.push([w, vv(M.color)]), G && f.push([w, vv(R.color)]), !X && !G && f.push([w, b.color]);
  });
  let h = f[0][0], m = f[f.length - 1][0];
  const v = m - h;
  if (r && v > 1e-4) {
    const b = Math.floor(-h / v), g = Math.ceil((s - h) / v) - b;
    if (g > 200) return null;
    const w = f;
    f = [];
    for (let M = b; M < b + g; M++) for (const [R, O] of w) f.push([R + M * v, O]);
    h += b * v, m = h + g * v;
  }
  const p = Math.max(m - h, 0.02 / Math.max(i, 1e-6));
  return { from: h, to: h + p, stops: f.map(([b, g]) => [Math.min(1, Math.max(0, (b - h) / p)), g]) };
}
function M2(l, i, r, s) {
  if (i.kind === "linear") {
    let R = i.angle;
    if (i.corner) {
      const P = Math.atan2(s, r);
      R = { tr: P, br: Math.PI - P, bl: Math.PI + P, tl: -P }[i.corner] ?? P;
    }
    const O = Math.sin(R), X = Math.cos(R), G = Math.abs(r * O) + Math.abs(s * X), D = pv(i.stops, G, i.repeating);
    if (!D) return;
    const U = (P) => r / 2 + O * G * (P - 0.5), k = (P) => s / 2 - X * G * (P - 0.5), L = l.createLinearGradient(U(D.from), k(D.from), U(D.to), k(D.to));
    for (const [P, W] of D.stops) L.addColorStop(P, W);
    l.fillStyle = L, l.fillRect(0, 0, r, s);
    return;
  }
  const [c, f] = Hd(i.at, r, s), h = [Math.abs(c), Math.abs(r - c)], m = [Math.abs(f), Math.abs(s - f)], v = i.extent.startsWith("closest") ? Math.min : Math.max;
  let p = v(...h), b = v(...m);
  if (i.size.length ? (p = Ru(i.size[0], r), b = i.size[1] ? Ru(i.size[1], s) : p) : i.circle ? p = b = i.extent.endsWith("corner") ? Math.hypot(p, b) : v(p, b) : i.extent.endsWith("corner") && (p *= Math.SQRT2, b *= Math.SQRT2), p < 0.01 || b < 0.01) return;
  const g = pv(i.stops, p, i.repeating, Math.hypot(Math.max(...h) / p, Math.max(...m) / b));
  if (!g) return;
  const w = Math.max(0, p * g.from), M = l.createRadialGradient(0, 0, w, 0, 0, Math.max(p * g.to, w + 1e-3));
  for (const [R, O] of g.stops) M.addColorStop(R, O);
  l.save(), l.translate(c, f), l.scale(1, b / p), l.fillStyle = M, l.fillRect(-c, -f * p / b, r, s * p / b), l.restore();
}
function A2(l, i, r, s, c) {
  const f = T2(i), h = ri(i.backgroundSize, ","), m = ri(i.backgroundPosition, ","), v = ri(i.backgroundRepeat, ",");
  for (let p = f.length - 1; p >= 0; p--) {
    const b = f[p];
    if (!b) continue;
    let g = null, w = r.w, M = r.h;
    if (b.kind === "url") {
      if (g = Mp(b.src), !qd(g, c) || !Mo(g)) continue;
      w = g.naturalWidth, M = g.naturalHeight;
    }
    const R = h[p % h.length] ?? "auto";
    if (R === "cover" || R === "contain") {
      const j = (R === "cover" ? Math.max : Math.min)(r.w / w, r.h / M);
      w *= j, M *= j;
    } else {
      const [j = "auto", Y = "auto"] = ri(R, " "), ut = w / M;
      j !== "auto" && (w = Ru(j, r.w)), Y !== "auto" && (M = Ru(Y, r.h)), g && j !== "auto" && Y === "auto" && (M = w / ut), g && j === "auto" && Y !== "auto" && (w = M * ut);
    }
    if (!(w >= 0.5 && M >= 0.5)) continue;
    const [O, X] = Hd(m[p % m.length] ?? "0% 0%", r.w - w, r.h - M), G = v[p % v.length] ?? "repeat", [D, U = D] = G.split(" "), k = G !== "repeat-y" && D !== "no-repeat", L = G !== "repeat-x" && U !== "no-repeat", P = r.x + O, W = r.y + X, at = k ? Math.floor((s.x - P) / w) : 0, Et = k ? Math.floor((s.x + s.w - P - 0.01) / w) : 0, Rt = L ? Math.floor((s.y - W) / M) : 0, $ = L ? Math.floor((s.y + s.h - W - 0.01) / M) : 0;
    if (!((Et - at + 1) * ($ - Rt + 1) > 400))
      try {
        for (let j = Rt; j <= $; j++)
          for (let Y = at; Y <= Et; Y++)
            l.save(), l.translate(P + Y * w, W + j * M), g ? l.drawImage(g, 0, 0, w, M) : M2(l, b, w, M), l.restore();
      } catch {
        l.restore();
      }
  }
}
function R2(l, i, r, s, c, f, h, m) {
  const v = i.textContent ?? "";
  let p = v.replace(/\s+/g, " ").trim();
  if (!p) return;
  m.selectNodeContents(i);
  const b = [...m.getClientRects()].filter((U) => U.width > 0.5);
  if (!b.some(h)) return;
  const g = r.textTransform;
  g === "uppercase" ? p = p.toLocaleUpperCase(f) : g === "lowercase" ? p = p.toLocaleLowerCase(f) : g === "capitalize" && (p = p.replace(/(^|\s)(\S)/g, (U, k, L) => k + L.toUpperCase()));
  const w = r.direction === "rtl";
  l.font = `${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`, "letterSpacing" in l && (l.letterSpacing = r.letterSpacing === "normal" ? "0px" : r.letterSpacing), l.direction = w ? "rtl" : "ltr", l.textAlign = "left", l.fillStyle = r.color, l.textBaseline = "alphabetic";
  const M = l.measureText("Hgİş"), R = M.fontBoundingBoxAscent, O = M.fontBoundingBoxDescent, X = l.measureText(" ").width, G = p.split(" ");
  let D = 0;
  b.forEach((U, k) => {
    let L = "";
    if (k === b.length - 1) L = G.slice(D).join(" ");
    else
      for (; D < G.length; ) {
        const at = L ? `${L} ${G[D]}` : G[D];
        if (L && l.measureText(at).width > U.width + 1) break;
        L = at, D++;
      }
    if (!L || !h(U)) return;
    const P = k === 0 && !w && /^\s/.test(v) && U.width - l.measureText(L).width > X * 0.5 ? X : 0, W = U.top - c + (U.height - (R + O)) / 2 + R;
    l.fillText(L, U.left - s + P, W);
  });
}
let Ol;
function C2(l, i, r, s) {
  const c = l.getTransform(), f = c.a, h = c.d, m = Math.max(0, Math.floor(i.x * f + c.e)), v = Math.max(0, Math.floor(i.y * h + c.f)), p = Math.min(l.canvas.width, Math.ceil((i.x + i.w) * f + c.e)) - m, b = Math.min(l.canvas.height, Math.ceil((i.y + i.h) * h + c.f)) - v;
  if (p < 1 || b < 1) return;
  const g = Math.ceil(s * f * 3);
  Ol ??= document.createElement("canvas"), Ol.width = p + 2 * g, Ol.height = b + 2 * g;
  const w = Ol.getContext("2d");
  w && (w.imageSmoothingEnabled = !1, w.drawImage(l.canvas, m, v, p, b, g, g, p, b), w.drawImage(Ol, g, g, 1, b, 0, g, g, b), w.drawImage(Ol, g + p - 1, g, 1, b, g + p, g, g, b), w.drawImage(Ol, 0, g, p + 2 * g, 1, 0, 0, p + 2 * g, g), w.drawImage(Ol, 0, g + b - 1, p + 2 * g, 1, 0, g + b, p + 2 * g, g), l.save(), l.beginPath(), l.roundRect(i.x, i.y, i.w, i.h, r), l.clip(), l.setTransform(1, 0, 0, 1, 0, 0), l.globalAlpha = 1, l.clearRect(m, v, p, b), l.filter = `blur(${s * f}px)`, l.drawImage(Ol, m - g, v - g), l.restore());
}
function z2(l, i) {
  const r = l.position !== "static", s = (r || i) && l.zIndex !== "auto" && parseInt(l.zIndex, 10) || 0;
  return s ? [s < 0 ? 0 : 3, s] : [r || l.opacity !== "1" || l.transform !== "none" || l.filter !== "none" || l.isolation === "isolate" || (l.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function O2(l, i) {
  if (!l || l === "none") return null;
  const r = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(l);
  if (r) {
    const O = new Path2D();
    return O.addPath(new Path2D(r[1]), new DOMMatrix().translate(i.x, i.y)), O;
  }
  const s = /^inset\((.*)\)$/s.exec(l);
  if (!s) return null;
  const [c, f = ""] = s[1].split(/\s+round\s+/), h = (O, X) => O.endsWith("%") ? parseFloat(O) / 100 * X : parseFloat(O) || 0, m = c.trim().split(/\s+/), v = h(m[0], i.h), p = h(m[1] ?? m[0], i.w), b = h(m[2] ?? m[0], i.h), g = h(m[3] ?? m[1] ?? m[0], i.w), w = Math.max(0, i.w - g - p), M = Math.max(0, i.h - v - b), R = new Path2D();
  return R.roundRect(i.x + g, i.y + v, w, M, Math.min(f ? h(f.trim().split(/\s+/)[0], Math.min(w, M)) : 0, w / 2, M / 2)), R;
}
const yv = (l) => l.width <= 0 || l.height <= 0 || l.width <= 1 && l.height <= 1;
let Wf;
function _2(l) {
  if (Wf?.of === l) return Wf.is;
  let i;
  try {
    i = Intl.getCanonicalLocales(l)[0];
  } catch {
  }
  return Wf = { of: l, is: i }, i;
}
function Ts(l, i, r) {
  const { origin: s, region: c, pinnedIn: f, skip: h, onStale: m, cacheKey: v = document.documentElement.className, found: p } = r, b = s.left, g = s.top, w = [], M = (D) => !c || D.right > c.left && D.left < c.right && D.bottom > c.top && D.top < c.bottom, R = _2(document.documentElement.lang), O = document.createRange(), X = (D, U, k = !1, L = getComputedStyle(D), P) => {
    if (h?.(D) || L.display === "none" || L.visibility === "hidden") return;
    const W = U * Number(L.opacity);
    if (W < 0.01) return;
    if (!k && D !== i && (L.position === "fixed" || L.position === "sticky")) {
      w.push({ element: D, opacity: U }), p?.pinned.push(D);
      return;
    }
    const at = () => {
      const j = /flex|grid/.test(L.display), Y = [];
      for (const ut of D.childNodes) {
        if (!(ut instanceof Element)) {
          Y.push({ node: ut, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const rt = getComputedStyle(ut);
        let F;
        if (rt.position !== "fixed" && rt.position !== "sticky" && rt.display !== "contents" && (F = ut.getBoundingClientRect(), yv(F) || !M(F)))
          continue;
        const [tt, lt] = z2(rt, j);
        Y.push({ node: ut, childStyle: rt, layer: tt, z: lt, rect: F });
      }
      Y.sort((ut, rt) => ut.layer - rt.layer || ut.z - rt.z);
      for (const { node: ut, childStyle: rt, rect: F } of Y)
        rt ? X(ut, W, !1, rt, F) : ut.nodeType === Node.TEXT_NODE && (l.globalAlpha = W, R2(l, ut, L, b, g, R, M, O));
    };
    if (L.display === "contents") {
      at();
      return;
    }
    const Et = P ?? D.getBoundingClientRect();
    if (yv(Et) || !M(Et)) return;
    if (p) {
      if (k) p.touched = !0;
      else if (!p.loose) {
        const j = D.style;
        p.loose = L.animationName !== "none" || L.backgroundImage !== "none" && L.backgroundAttachment.includes("fixed") || !!j && !!(j.transform || j.translate || j.rotate || j.scale);
      }
    }
    const Rt = { x: Et.left - b, y: Et.top - g, w: Et.width, h: Et.height }, $ = O2(L.clipPath, Rt);
    $ && (l.save(), l.clip($));
    try {
      G(D, L, Et, Rt, W, at);
    } finally {
      $ && l.restore();
    }
  }, G = (D, U, k, L, P, W) => {
    const at = Math.min(parseFloat(U.borderTopLeftRadius) || 0, k.width / 2, k.height / 2), Et = /blur\(([\d.]+)px\)/.exec(U.backdropFilter);
    Et && C2(l, L, at, Number(Et[1])), l.globalAlpha = P;
    const Rt = U.backgroundClip !== "text";
    if (Rt && Mu(U.backgroundColor) && (l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, at), l.fillStyle = U.backgroundColor, l.fill()), Rt && U.backgroundImage !== "none") {
      const Y = { ...L };
      c && (Y.x = Math.max(L.x, c.left - b), Y.y = Math.max(L.y, c.top - g), Y.w = Math.min(L.x + L.w, c.right - b) - Y.x, Y.h = Math.min(L.y + L.h, c.bottom - g) - Y.y);
      const ut = U.backgroundAttachment.includes("fixed") ? { x: -b, y: -g, w: innerWidth, h: innerHeight } : L;
      l.save(), l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, at), l.clip(), A2(l, U, ut, Y, m), l.restore();
    }
    const $ = parseFloat(U.borderTopWidth) || 0;
    if ($ > 0 && U.borderTopStyle !== "none" && Mu(U.borderTopColor) && (l.beginPath(), l.roundRect(L.x + $ / 2, L.y + $ / 2, L.w - $, L.h - $, Math.max(0, at - $ / 2)), l.lineWidth = $, l.strokeStyle = U.borderTopColor, l.setLineDash(U.borderTopStyle === "dashed" ? [4, 3] : []), l.stroke(), l.setLineDash([])), D instanceof SVGSVGElement) {
      S2(l, D, U.color, L, m, v);
      return;
    }
    if (D instanceof HTMLCanvasElement) {
      D.width && D.height && Mo(D) && l.drawImage(D, L.x, L.y, L.w, L.h);
      return;
    }
    if (D instanceof HTMLImageElement) {
      const Y = D.currentSrc || D.src;
      if (!Y) return;
      const ut = D.complete && D.naturalWidth && Mo(D, Y) ? D : Mp(Y);
      qd(ut, m) && Mo(ut, Y) && dv(l, ut, ut.naturalWidth, ut.naturalHeight, L, at, U);
      return;
    }
    if (D instanceof HTMLVideoElement) {
      D.readyState >= 2 && D.videoWidth && Mo(D, D.currentSrc) && dv(l, D, D.videoWidth, D.videoHeight, L, at, U);
      return;
    }
    const j = D !== i && U.overflow !== "visible" && D !== document.body && D !== document.documentElement;
    j && (l.save(), l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, at), l.clip()), W(), j && l.restore();
  };
  X(i, 1);
  for (let D = 0; D < w.length; D++) {
    if (f) {
      const U = w[D].element.getBoundingClientRect();
      if (!(U.right > f.left && U.left < f.right && U.bottom > f.top && U.top < f.bottom)) continue;
    }
    X(w[D].element, w[D].opacity, !0);
  }
  l.globalAlpha = 1;
}
function D2(l, i, r, s, c) {
  Ts(l, i, {
    ...c,
    origin: r,
    region: { left: r.left - s, top: r.top - s, right: r.left + r.width + s, bottom: r.top + r.height + s }
  });
}
function Ja(l, i, { omega: r, zeta: s }, c) {
  const f = l.x - i;
  if (s > 0.9995) {
    const v = l.v + r * f, p = Math.exp(-r * c);
    l.x = i + (f + v * c) * p, l.v = (l.v - r * v * c) * p;
  } else {
    const v = r * Math.sqrt(1 - s * s), p = (l.v + s * r * f) / v, b = Math.exp(-s * r * c), g = Math.cos(v * c), w = Math.sin(v * c), M = (f * g + p * w) * b;
    l.x = i + M, l.v = b * v * (p * g - f * w) - s * r * M;
  }
  const h = Math.max(1, Math.abs(i)), m = Math.abs(l.x - i) < 5e-4 * h && Math.abs(l.v) < 5e-3 * h;
  return m && (l.x = i, l.v = 0), !m;
}
const Au = {
  /** One press, at the centre of the light. Presses that land before the last has faded add up, to `stack` presses at most. */
  amount: 3.55,
  stack: 3,
  /**
   * A choice made inside an open surface: this much of a press, and a light of its own size. It
   * is a wide, soft light around the choice (`selectReach` at first, `selectSpread` more as it
   * fades, both × the control's height) and it leaves as the surface starts back in.
   */
  select: 0.45,
  selectReach: 1.6,
  selectSpread: 1.2,
  /** A choice's light is gone once the surface is this far back in (0–1 of the way open; higher = it leaves sooner). */
  selectLeave: 0.5,
  /** The light's reach at first, and how much further it spreads as it fades (both × the control's height). */
  reach: 1.65,
  spread: 3,
  /** It stays for at least this long (seconds), comes up at `riseSpeed`, fades at `fadeSpeed` and spreads at `spreadSpeed` (springs: higher = faster). */
  hold: 0.2,
  riseSpeed: 60,
  fadeSpeed: 5.5,
  spreadSpeed: 5,
  /**
   * The press that opens a surface: its light grows with the surface until it covers it whole
   * (its reach ends at `cover` × the surface's diagonal). It lets go once the surface is this
   * far open (0–1) and fades at `coverFadeSpeed`: a flash, not a wash.
   */
  cover: 0.9,
  coverUntil: 0.1,
  coverFadeSpeed: 10,
  /** How much of the light spills past an open surface's edge (0 = none). */
  halo: 0.35
}, xe = {
  /**
   * How much of a neighbour shows on the rim's line (1 at most: the line is the rim light's own,
   * as thin as the one that leans towards the cursor), and in the band that begins inside it.
   */
  line: 1,
  band: 0.7,
  /**
   * How deep that band goes: this × the glass's shorter half (or its reach, on taller glass).
   * The rim's edge looks `reach` far; the look shortens with depth and ends here, so a
   * neighbour's picture fills the band where it is near and thins out where the rim turns
   * away from it: a crescent on a round glass.
   */
  depth: 0.58,
  /** How fast the picture fades from the rim inwards, an exponent (1 = evenly, higher = it keeps closer to the rim). */
  fall: 1,
  /** How soft the picture is: the patch each point gathers, × the reach (0 = a sharp mirror). */
  soft: 1,
  /** How much more than its plain difference from the surface a neighbour counts. */
  gain: 1.8,
  /** How much a darker neighbour dims the rim (× the above; 0 = not at all). */
  dim: 0.65,
  /**
   * Glass that lies on a picture (a photo, a coloured block) mirrors what differs from that
   * picture, not from the page: what is under it shows through and is no neighbour, so the tint
   * covers the glass to its edge. The picture counts from this much difference from the page's
   * surface (0–1; below it, it is a neighbour's colour reaching in), and in full from `underFull`.
   */
  under: 0.08,
  underFull: 0.24,
  /** How far the rim's edge looks: this × the glass's height, between `reachMin` and `reachMax` px. */
  reach: 0.55,
  reachMin: 24,
  reachMax: 96,
  /** What a point gathers along its look: shares from its near part, from further out and from its far end. */
  near: 0.25,
  mid: 0.35,
  far: 0.4,
  /** The rim light's far side: its brightness (× the lit side's), and how much of the surroundings' colour it takes (0 = always white). */
  bounce: 0.6,
  tint: 1
}, bd = { ...Au, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...Au });
({ ...bd });
const sl = {
  /** How white the glass is under the pointer at full light (0–1): on a light page, and on a dark one. */
  strength: 0.3,
  strengthDark: 0.16,
  /** How much of the full light a press brings. */
  press: 1,
  /** The light's radius: `size ×` the glass's longer side, between `sizeMin` and `sizeMax` px. */
  size: 0.9,
  sizeMin: 36,
  sizeMax: 180,
  /** A press comes up in about `rise` seconds, overshooting a little (`riseBounce`: 0 = none), and sinks back in `fade` seconds, without bounce. */
  rise: 0.24,
  riseBounce: 0.2,
  fade: 0.42
}, cl = {
  press: { omega: 16, zeta: 0.6 },
  hoverX: { omega: 17, zeta: 0.42 },
  hoverY: { omega: 12, zeta: 0.34 },
  /** A droplet separating from the body: slow, one small overshoot. */
  dropletOut: { omega: 5, zeta: 0.72 },
  /** The droplet melting back in (pointer leaves or presses). */
  dropletIn: { omega: 13, zeta: 0.7 },
  /** A row of droplets budding off (BUD): the body pulling back, a droplet on its way out, and all of it going back in. */
  budBody: { omega: 9, zeta: 0.6 },
  budOut: { omega: 10.8, zeta: 0.75 },
  budIn: { omega: 31.46, zeta: 1 }
}, sn = {
  /**
   * Glass whose longer side is at most this (px) is small: it follows the pointer from the point
   * it was pressed at. Larger glass moves only once the pointer is past its edge, by how far past.
   */
  smallUntil: 72,
  /** The furthest the pull moves small glass, px: `smallReach + smallReachPerPx × its longer side`. */
  smallReach: 4,
  smallReachPerPx: 0.15,
  /** The same for larger glass, `reachMax` at most. */
  reach: 3,
  reachPerPx: 0.04,
  reachMax: 10,
  /** How fast the band stiffens: 0.55 is a scroll view's. */
  resistance: 0.55,
  /** Following the pointer takes `follow + followPerPx × the longer side` seconds, without bounce (larger glass is heavier). */
  follow: 0.18,
  followPerPx: 5e-4,
  /** Let go: back to rest in about `release` seconds, overshooting like gel (`releaseBounce`: 0 = none, towards 1 = more). */
  release: 0.5,
  releaseBounce: 0.42,
  /**
   * The stretch along one axis: `stretch × the pull ÷ the glass's size that way`, plus
   * `stretchPerSpeed ×` the pull's own speed and `stretchPerDrift ×` the speed the glass's place
   * on the page moves at (px/s). Small glass stretches by `smallStretchMax` at most, larger by
   * `stretchMax`. Across, the glass thins by the square root of the stretch.
   */
  stretch: 0.5,
  stretchPerSpeed: 7e-5,
  stretchPerDrift: 5e-5,
  smallStretchMax: 0.2,
  stretchMax: 0.12,
  /** The drift speed is smoothed in at this rate while held, and dies out at `driftOut` (per second). */
  driftIn: 12,
  driftOut: 10
}, si = {
  on: !0,
  /**
   * How soft the bridge is: `reach ×` the shorter glass's height, between `reachMin` and
   * `reachMax` px. Two glasses begin to melt once the gap between them is under this (it eases in
   * until the gap is half of it), and join into one once the gap is under half of it.
   */
  reach: 1.2,
  reachMin: 2,
  reachMax: 6,
  /**
   * How much of the light of a press on one glass runs on into a glass it has melted into, once
   * the bridge between them has some body (0 = none: each keeps its own light; 1 = all of it, as
   * one body). Short of that, the light crosses only where the two meet.
   */
  light: 0.07,
  /** That light fades as it goes into the other glass, as a reflection would: it is down to a third this far from where the two meet (× that glass's half height). */
  lightFade: 1
};
function Ap(l) {
  return Math.min(Math.max(si.reach * l, si.reachMin), Math.max(si.reachMin, si.reachMax));
}
const fl = {
  /**
   * The body has pulled back for this long (seconds) before the first droplet shows. The others
   * follow it together, `lead` later, each of them `stagger` after the one before: the first is
   * out and free of the body while the rest are still a small cluster at its end.
   */
  wait: 0.117,
  lead: 0.05,
  stagger: 0.02,
  /** Where the others start from: this share of the way from the first droplet's place to their own (0 = all out of the first, 1 = each in its place). */
  from: 0.5,
  /** A droplet's size as it comes out (× its own). It is full size this far along its way (0–1), each one after the first that much later. */
  seed: 0.35,
  grown: 0.55,
  grownStep: 0.05,
  /** The furthest a droplet swings past its place (× its way there). The canvas keeps room for it. */
  overshoot: 0.06,
  /** The bridge between a droplet and what it buds from: its softness at most, × the glass's height at rest. */
  softness: 0.26
}, $f = /* @__PURE__ */ new WeakSet(), Rp = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function bv(l, i, r = 0.55) {
  return i > 0 ? Math.sign(l) * i * (1 - 1 / (Math.abs(l) * r / i + 1)) : 0;
}
const In = (l, i, r) => l + (i - l) * r, wt = (l, i = 0, r = 1) => Math.max(i, Math.min(r, l)), dl = (l, i, r) => {
  const s = wt((r - l) / (i - l));
  return s * s * (3 - 2 * s);
}, xo = (l, i, r) => [In(l[0], i[0], r), In(l[1], i[1], r), In(l[2], i[2], r)], N2 = (l) => `rgb(${Math.round(l[0] * 255)} ${Math.round(l[1] * 255)} ${Math.round(l[2] * 255)})`, B2 = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function Gd(l) {
  for (let i = l; i; i = i.parentElement) {
    const r = getComputedStyle(i).backgroundColor;
    if (B2(r)) return r;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const Eu = 120, xv = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], U2 = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, L2 = `#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  float border = min(min(px.x, px.y), min(uSize.x - px.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    outsideCol *= share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;
function k2() {
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!i) return null;
  const r = (x, S) => {
    const Z = i.createShader(x);
    return Z ? (i.shaderSource(Z, S), i.compileShader(Z), Z) : null;
  }, s = r(i.VERTEX_SHADER, U2), c = r(i.FRAGMENT_SHADER, L2), f = i.createProgram();
  if (!s || !c || !f) return null;
  if (i.attachShader(f, s), i.attachShader(f, c), i.linkProgram(f), !i.getProgramParameter(f, i.LINK_STATUS)) {
    for (const x of [s, c]) i.getShaderParameter(x, i.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", i.getShaderInfoLog(x));
    return null;
  }
  i.useProgram(f), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const h = i.getAttribLocation(f, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = () => {
    const x = document.createElement("canvas");
    return { canvas: x, ctx: x.getContext("2d") };
  }, v = (x) => {
    i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, x ? i.LINEAR_MIPMAP_LINEAR : i.LINEAR);
  }, p = (x) => {
    const S = i.createTexture();
    return i.bindTexture(i.TEXTURE_2D, S), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(4)), v(x), x && i.generateMipmap(i.TEXTURE_2D), S;
  }, b = m(), g = (x, S, Z, K) => {
    const A = S.width, V = S.height;
    if (!x.tex || x.w !== A || x.h !== V ? (x.tex && i.deleteTexture(x.tex), x.tex = i.createTexture(), i.bindTexture(i.TEXTURE_2D, x.tex), v(Z), i.texStorage2D(i.TEXTURE_2D, Z ? Math.floor(Math.log2(Math.max(A, V))) + 1 : 1, i.RGBA8, A, V), x.w = A, x.h = V, K = null) : i.bindTexture(i.TEXTURE_2D, x.tex), K && b.ctx) {
      const J = Math.min(A, Math.max(b.canvas.width, K.w)), it = Math.min(V, Math.max(b.canvas.height, K.h));
      (b.canvas.width !== J || b.canvas.height !== it) && (b.canvas.width = J, b.canvas.height = it), K = { x: Math.min(K.x, A - J), y: Math.min(K.y, V - it), w: J, h: it };
      const gt = b.ctx;
      gt.globalCompositeOperation = "copy", gt.imageSmoothingEnabled = !1, gt.drawImage(S, K.x, K.y, K.w, K.h, 0, 0, K.w, K.h), i.texSubImage2D(i.TEXTURE_2D, 0, K.x, V - K.y - K.h, i.RGBA, i.UNSIGNED_BYTE, b.canvas);
    } else
      K = null, i.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, i.RGBA, i.UNSIGNED_BYTE, S);
    return Z && i.generateMipmap(i.TEXTURE_2D), K ?? null;
  }, w = m(), M = m();
  if (!w.ctx || !M.ctx) return null;
  const R = 12, O = /* @__PURE__ */ new Map();
  let X = 0;
  const G = (x, S) => {
    const Z = m();
    return Z.canvas.width = x, Z.canvas.height = S, Z;
  }, D = (x, S, Z, K) => {
    const A = `${x}x${S}|${Z}x${K}`;
    let V = O.get(A);
    if (!V) {
      if (O.size >= R) {
        let J = "", it = 1 / 0;
        for (const [mt, vt] of O) vt.used < it && ([J, it] = [mt, vt.used]);
        const gt = O.get(J);
        for (const mt of gt ? [gt.back, gt.front] : []) mt && (mt.canvas.width = mt.canvas.height = 0);
        O.delete(J);
      }
      O.set(A, V = { back: G(x, S), front: null, used: 0 });
    }
    return Z && !V.front && (V.front = G(Z, K)), V.used = ++X, V;
  }, U = { most: 2 }, k = (x, S) => {
    const Z = x.refraction;
    if (!Z || x.blob?.material || wt(Z.blurMix ?? 1) < 1) return 0;
    const K = Math.max(0, Z.blur ?? 0) * Math.min(1, Math.max(0.05, x.tune?.frostEdge ?? 1)) * S;
    return K > 0 ? wt(Math.floor(Math.log2(K * 0.8) - 0.5), 0, U.most) : 0;
  }, L = /* @__PURE__ */ new Map(), P = m();
  if (!P.ctx) return null;
  const W = [], at = /* @__PURE__ */ new Map(), Et = 0.5, Rt = 400, $ = 2e3;
  let j = !1, Y = !1;
  const ut = { back: p(!0), front: p(!1) };
  i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, ut.front), i.activeTexture(i.TEXTURE0);
  const rt = 120;
  i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !0), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), i.uniform1i(i.getUniformLocation(f, "uBack"), 0), i.uniform1i(i.getUniformLocation(f, "uFront"), 1), i.uniform1i(i.getUniformLocation(f, "uAround"), 2);
  const F = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  i.uniform1i(i.getUniformLocation(f, "uFrostPic"), 3);
  const tt = i.getUniformLocation(f, "uFrostPass");
  let lt = 0;
  const dt = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, Ut = (x, S) => {
    if (dt.broken) return !1;
    if (dt.tex && dt.w >= x && dt.h >= S) return !0;
    const Z = Math.max(dt.w, x), K = Math.max(dt.h, S);
    return dt.tex && i.deleteTexture(dt.tex), dt.tex = i.createTexture(), i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, dt.tex), v(!1), i.texStorage2D(i.TEXTURE_2D, 1, i.RGBA8, Z, K), dt.fbo ??= i.createFramebuffer(), i.bindFramebuffer(i.FRAMEBUFFER, dt.fbo), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, dt.tex, 0), dt.broken = i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE, i.bindFramebuffer(i.FRAMEBUFFER, null), dt.w = Z, dt.h = K, !dt.broken;
  }, $t = /* @__PURE__ */ new Map(), Jt = (x) => ($t.has(x) || $t.set(x, i.getUniformLocation(f, x)), $t.get(x) ?? null), pt = [], T = [], I = [], z = (x, S, Z, K, A) => {
    T.push(x), I.push(Z === void 0 ? 1 : K === void 0 ? 2 : A === void 0 ? 3 : 4), pt.push(S, Z ?? 0, K ?? 0, A ?? 0);
  }, ht = /* @__PURE__ */ new Map(), St = () => {
    for (let x = 0; x < T.length; x++) {
      const S = x * 4, Z = pt[S], K = pt[S + 1], A = pt[S + 2], V = pt[S + 3];
      let J = ht.get(T[x]);
      if (J && J[0] === Z && J[1] === K && J[2] === A && J[3] === V) continue;
      J ? [J[0], J[1], J[2], J[3]] = [Z, K, A, V] : ht.set(T[x], J = [Z, K, A, V]);
      const it = Jt(T[x]);
      I[x] === 1 ? i.uniform1f(it, Z) : I[x] === 2 ? i.uniform2f(it, Z, K) : I[x] === 3 ? i.uniform3f(it, Z, K, A) : i.uniform4f(it, Z, K, A, V);
    }
  }, Ct = /* @__PURE__ */ new WeakMap(), Lt = /* @__PURE__ */ new Set(), st = window.matchMedia("(prefers-reduced-motion: reduce)");
  let Mt = !1;
  const Me = document.createElement("canvas");
  Me.width = Me.height = 1;
  const ct = Me.getContext("2d", { willReadFrequently: !0 }), xn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, ge = /* @__PURE__ */ new Map(), he = (x) => {
    if (!ct) return [1, 1, 1, 1];
    const S = xn.test(x) && !/currentcolor/i.test(x), Z = S ? ge.get(x) : void 0;
    if (Z) return [Z[0], Z[1], Z[2], Z[3]];
    const K = document.createElement("span");
    K.style.color = x, document.body.appendChild(K);
    const A = getComputedStyle(K).color;
    K.remove(), ct.clearRect(0, 0, 1, 1), ct.fillStyle = A, ct.fillRect(0, 0, 1, 1);
    const [V, J, it, gt] = ct.getImageData(0, 0, 1, 1).data;
    return S && (ge.size > 400 && ge.clear(), ge.set(x, [V / 255, J / 255, it / 255, gt / 255])), [V / 255, J / 255, it / 255, gt / 255];
  }, zt = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Zt = { x: 0, y: 0, over: null, id: -1 }, ne = /* @__PURE__ */ new Map();
  let pe = !1;
  const Fe = (x) => x.canvas.parentElement, Ln = (x) => !!x.blob && Math.abs(Zt.x - (x.sx - x.bodyX + x.blob.x)) <= x.blob.hx && Math.abs(Zt.y - (x.sy + x.blob.y)) <= x.blob.hy, Ve = (x, S) => {
    if ((Math.abs(Zt.x - S.sx) > S.hx || Math.abs(Zt.y - S.sy) > S.hy) && !Ln(S)) return !1;
    if (S.free) return !0;
    const Z = Fe(x);
    return !!Z && Zt.over instanceof Node && Z.contains(Zt.over) && !Z.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Dn = (x) => {
    const S = Fe(x);
    for (const [Z, K] of ne) {
      const A = Fe(Z);
      if (Z !== x && !K.free && Z.visible && S && A && A !== S && S.contains(A) && Ve(Z, K)) return !1;
    }
    return !0;
  }, cn = (x, S, Z) => {
    const K = ne.get(x);
    if (!K) return !1;
    const A = K.press || K.key, V = A ? sl.press : 0;
    if (Z) {
      const J = K.glow.x !== V;
      return K.glow.x = V, K.glow.v = 0, J;
    }
    return Ja(K.glow, V, A ? { omega: 2 * Math.PI / Math.max(sl.rise, 0.01), zeta: wt(1 - sl.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(sl.fade, 0.01), zeta: 1 }, S);
  }, fn = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Oe = /* @__PURE__ */ new Map(), Le = (x) => {
    if (x <= 0) return Au;
    if (x >= 1) return bd;
    const S = { ...Au };
    for (const Z of Object.keys(S)) S[Z] = In(Au[Z], bd[Z], x);
    return S;
  }, We = (x, S, Z, K, A, V = !1) => {
    const J = Fe(x);
    if (!J) return null;
    let it = Oe.get(x);
    it || Oe.set(x, it = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const gt = J.getBoundingClientRect();
    it.glow.x < 0.08 && (it.spread.x = it.spread.v = 0), it.x = S === void 0 ? 0 : wt(S - (gt.left + gt.width / 2), -gt.width / 2, gt.width / 2), it.y = Z === void 0 ? 0 : wt(Z - (gt.top + gt.height / 2), -gt.height / 2, gt.height / 2), it.choice = !!K, it.halo = V, it.height = (K ?? A ?? J).offsetHeight, it.small = K ? 0 : 1 - dl(2, 2.4, (A ?? J).offsetWidth / Math.max(it.height, 1));
    const mt = Le(it.small);
    return it.level = Math.min(Math.max(it.glow.x, 0) + (K ? mt.select : 1), mt.stack), it.hold = mt.hold, se(), it;
  }, mn = (x, S, Z) => {
    const K = Oe.get(x);
    if (!K) return !1;
    if (Z) {
      const mt = K.glow.x !== 0;
      return K.glow.x = K.glow.v = K.spread.x = K.spread.v = K.hold = 0, mt;
    }
    const A = K.by !== -1 || K.key || K.hold > 0, V = K.hold > 0;
    K.hold = Math.max(0, K.hold - S);
    const J = Le(K.small), it = Ja(K.glow, A ? K.level : 0, { omega: A ? J.riseSpeed : J.fadeSpeed, zeta: 1 }, S), gt = Ja(K.spread, A || K.glow.x > 4e-3 ? 1 : 0, { omega: J.spreadSpeed, zeta: 1 }, S);
    return V || it || gt && K.glow.x > 4e-3;
  }, Tn = (x) => {
    const S = Oe.get(x);
    if (!S || S.glow.x <= 4e-3) return;
    const Z = Le(S.small), K = Math.max(0.5, x.grow ?? 1), A = wt(S.spread.x), V = S.choice ? Z.selectReach + Z.selectSpread * A : Z.reach + Z.spread * A;
    return { x: S.x / K, y: S.y / K, r: S.height * V, amount: Math.max(0, S.glow.x) * Z.amount, blob: 1, halo: S.halo ? { around: "body", amount: Z.halo } : void 0 };
  }, gn = /* @__PURE__ */ new Map(), sa = (x) => {
    let S = gn.get(x);
    return S || gn.set(x, S = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), S;
  }, ta = (x, S) => {
    const Z = x.getBoundingClientRect();
    return { x: Z.left + Z.width / 2 - S.x.x, y: Z.top + Z.height / 2 - S.y.x };
  }, ea = (x, S) => {
    S.by = null, x.held = !1;
  }, Ma = (x, S, Z) => {
    const K = gn.get(x);
    if (!K && x.grow === void 0) return !1;
    const A = Fe(x);
    if (!A) return !1;
    const V = K ?? sa(x);
    V.by && x.pull !== !0 && ea(x, V);
    let J = 1, it = 1, gt = !1;
    if (Z)
      V.x.x = V.x.v = V.y.x = V.y.v = V.driftX = V.driftY = 0;
    else if (V.by || V.x.x !== 0 || V.y.x !== 0 || V.x.v !== 0 || V.y.v !== 0 || V.driftX !== 0 || V.driftY !== 0) {
      const nn = Math.max(A.offsetWidth, 1), Ee = Math.max(A.offsetHeight, 1), Qe = Math.max(nn, Ee), an = Qe <= sn.smallUntil;
      let le = 0, Ge = 0;
      const qt = V.by;
      if (qt) {
        const Kt = ta(A, V), Ze = an ? qt.nowX - qt.x - (Kt.x - qt.cx) : qt.nowX - wt(qt.nowX, Kt.x - nn / 2, Kt.x + nn / 2), It = an ? qt.nowY - qt.y - (Kt.y - qt.cy) : qt.nowY - wt(qt.nowY, Kt.y - Ee / 2, Kt.y + Ee / 2), De = an ? sn.smallReach + sn.smallReachPerPx * Qe : Math.min(sn.reachMax, sn.reach + sn.reachPerPx * Qe);
        le = bv(Ze, De, sn.resistance), Ge = bv(It, De, sn.resistance), S > 0 && (V.driftX += ((Kt.x - qt.lastX) / S - V.driftX) * Math.min(1, S * sn.driftIn), V.driftY += ((Kt.y - qt.lastY) / S - V.driftY) * Math.min(1, S * sn.driftIn)), qt.lastX = Kt.x, qt.lastY = Kt.y;
      } else
        V.driftX = Math.abs(V.driftX) < 1 ? 0 : V.driftX * Math.exp(-S * sn.driftOut), V.driftY = Math.abs(V.driftY) < 1 ? 0 : V.driftY * Math.exp(-S * sn.driftOut);
      const Gt = qt ? { omega: 2 * Math.PI / (sn.follow + sn.followPerPx * qt.size), zeta: 1 } : { omega: 2 * Math.PI / sn.release, zeta: 1 - sn.releaseBounce }, Sn = Ja(V.x, le, Gt, S), He = Ja(V.y, Ge, Gt, S), pn = an ? sn.smallStretchMax : sn.stretchMax, Yt = (Kt, Ze, It) => Math.min(pn, sn.stretch * Math.abs(Kt.x) / Ze + sn.stretchPerSpeed * Math.abs(Kt.v) + sn.stretchPerDrift * Math.abs(It)), Ae = Yt(V.x, nn, V.driftX), ln = Yt(V.y, Ee, V.driftY);
      J = (1 + Ae) / Math.sqrt(1 + ln), it = (1 + ln) / Math.sqrt(1 + Ae), gt = !!qt || Sn || He || V.driftX !== 0 || V.driftY !== 0;
    }
    const mt = Math.abs(V.x.x) > 0.01 || Math.abs(V.y.x) > 0.01, vt = `${V.x.x.toFixed(3)}px`, Nt = `${V.y.x.toFixed(3)}px`, Tt = mt ? V.own ? `calc(${V.own[0]} + ${vt}) calc(${V.own[1] ?? "0px"} + ${Nt})` : `${vt} ${Nt}` : "", kt = x.grow ?? 1, Vt = Math.abs(J - 1) < 1e-4 && Math.abs(it - 1) < 1e-4, ke = Vt ? kt === 1 ? "" : kt.toFixed(4) : `${(kt * J).toFixed(5)} ${(kt * it).toFixed(5)}`;
    (Tt !== V.moved || ke !== V.scaled) && (gt = !0), Tt !== V.moved && (A.style.translate = V.moved = Tt), ke !== V.scaled && (A.style.scale = V.scaled = ke);
    const Bt = x.pulled ?? (x.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return Bt.x = mt ? V.x.x : 0, Bt.y = mt ? V.y.x : 0, Bt.sx = Vt ? 1 : J, Bt.sy = Vt ? 1 : it, gt;
  }, ot = (x) => {
    const S = zt.x - x.screenX, Z = zt.y - x.screenY, K = Math.hypot(S, Z), A = x.cursorLight ? zt.mix : 0;
    return { aim: A > 0 && K > 0.5 ? Math.round(Math.atan2(Z, S) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: A };
  }, _t = (x, S) => {
    const Z = S.pointerLight !== !1 ? wt(x.glow.x) : 0;
    if (Z <= 0) return null;
    const K = 0.2126 * S.surface[0] + 0.7152 * S.surface[1] + 0.0722 * S.surface[2], A = x.onBlob && x.blob ? Math.max(x.blob.hx, x.blob.hy) : Math.max(S.hx, S.hy), V = wt(sl.size * 2 * A, sl.sizeMin, Math.max(sl.sizeMin, sl.sizeMax));
    return [x.x, x.y, V, Z * wt(In(sl.strengthDark, sl.strength, dl(0.25, 0.6, K)))];
  }, Dt = 4, ae = Array.from(
    { length: Dt },
    (x, S) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((Z) => `${Z}[${S}]`)
  ), we = Array.from({ length: Dt }, (x, S) => `uNearPair[${S}]`), oe = ae[0].length * 4 + 2, Pt = (x) => x.refraction ? x.strength * Math.max(0, x.tune?.mirror ?? 1) * wt((1 - x.refraction.frost) / 0.4) : 0, jt = (x) => {
    const S = x.reflection ? wt(x.reflection.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)) : 0;
    return { deep: Math.max(0.01, xe.depth) * Math.max(1, Math.min(x.hx, x.hy, S || 1 / 0)), reach: Pt(x) > 0 && x.reflection ? S : 0, soft: Math.max(0, xe.soft) * S };
  }, Xt = /* @__PURE__ */ new Map();
  let _e = /* @__PURE__ */ new Set(), $e = !1;
  const Pe = (x, S) => {
    const Z = Fe(x);
    if (!Z || !S || S.width < 2 || S.height < 2) return null;
    const K = S.scale && S.scale > 0 ? S.scale : 1, A = Math.max(0, Math.min(S.radius, S.hx - 0.5, S.hy - 0.5)), V = S.refraction ? (S.band ?? 0) * S.unit : 0;
    return {
      v: x,
      m: S,
      host: Z,
      g: K,
      sx: S.screenX,
      sy: S.screenY,
      x: S.screenX + S.bodyX * K,
      y: S.screenY,
      hx: Math.max(S.hx, 0.5 * S.unit) * K,
      hy: Math.max(S.hy, 0.5 * S.unit) * K,
      r: A * K,
      fr: Math.min(Math.max(A, V), Math.max(0, Math.min(S.hx, S.hy) - 0.5)) * K,
      rest: Eu * S.unit * K,
      du: S.unit * K
    };
  }, Nn = (x, S, Z, K, A) => {
    const V = 1 / x.du, J = S.m, it = J.refraction, gt = J.border ? Math.max(0, J.borderWidth ?? 1) : 0, mt = J.border ?? J.color;
    A.push((S.x - x.sx) * V, (S.y - x.sy) * V, S.hx * V, S.hy * V), A.push(S.r * V, S.fr * V, Math.max(Z * V, 1e-3), Math.max(J.bevel, 2) * S.du * V), A.push(J.color[0], J.color[1], J.color[2], it ? wt(it.frost) : 0), A.push(mt[0], mt[1], mt[2], gt > 0 ? wt(J.borderAlpha ?? 1) : 0), A.push((it?.refract ?? 0) * S.du * V, it ? 1 : 0, gt * S.g * V, ot(J).aim), A.push(J.shadow * J.strength, J.shadowSoftness * S.du * V, J.shadowOffset * S.du * V, S.du * V);
    const vt = jt(J), Nt = Pt(x.m);
    A.push(vt.deep * S.g * V, vt.reach * S.g * V, vt.soft * S.g * V, Nt > 0 ? Pt(J) / Nt : 0);
    const Tt = J.glow ?? Tn(S.v);
    Tt ? A.push((S.sx + Tt.x * S.g - x.sx) * V, (S.sy + Tt.y * S.g - x.sy) * V, Tt.r * S.g * V, Math.max(0, Tt.amount)) : A.push(0, 0, 1, 0);
    const kt = ne.get(S.v), Vt = kt ? _t(kt, J) : null;
    Vt ? A.push((S.sx + Vt[0] * S.g - x.sx) * V, (S.sy + Vt[1] * S.g - x.sy) * V, Vt[2] * S.g * V, Vt[3]) : A.push(0, 0, 1, 0), A.push(x.host.compareDocumentPosition(S.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, K);
  }, Ft = (x) => {
    const S = [], Z = /* @__PURE__ */ new Set();
    for (const J of Lt) {
      if (J.button !== !0 || !J.visible) continue;
      Z.add(J);
      let it = x.get(J);
      it === void 0 && x.set(J, it = J.lens(!1));
      const gt = Pe(J, it);
      gt && S.push(gt);
    }
    _e = Z;
    const K = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Set();
    for (const J of S) {
      const it = [];
      for (const Tt of S) {
        if (Tt === J || J.host.contains(Tt.host) || Tt.host.contains(J.host)) continue;
        const kt = Ap(Math.min(J.rest, Tt.rest));
        if (kt <= 0) continue;
        const Vt = Math.max(Math.abs(Tt.x - J.x) - J.hx - Tt.hx, Math.abs(Tt.y - J.y) - J.hy - Tt.hy), ke = kt * (1 - dl(0.5, 1, Vt / kt));
        ke > 0.05 && it.push({ b: Tt, gap: Vt, k: ke, join: (1 - dl(kt / 4, kt / 2, Vt)) * wt(si.light) });
      }
      it.sort((Tt, kt) => Tt.gap - kt.gap);
      const gt = [], mt = [];
      for (const { b: Tt, k: kt, join: Vt } of it.slice(0, Dt))
        Nn(J, Tt, kt, Vt, gt), mt.push(Tt.host);
      const vt = Xt.get(J.v);
      ((vt?.length ?? 0) !== gt.length || gt.some((Tt, kt) => Tt !== vt[kt])) && K.add(J.v), gt.length ? (Xt.set(J.v, gt), V.add(J.v)) : Xt.delete(J.v);
      const Nt = J.v.near ?? [];
      (Nt.length !== mt.length || mt.some((Tt) => !Nt.includes(Tt))) && (J.v.near = mt.length ? mt : void 0, A.add(J.v));
    }
    for (const J of [...Xt.keys()])
      V.has(J) || (Xt.delete(J), K.add(J));
    return { changed: K, regrouped: A };
  }, Mn = { grain: 32, most: 0.85 }, Ie = (x, S, Z, K, A, V) => {
    const J = S.refraction;
    if (!J?.part || V || (J.blur ?? 0) > 0 || (J.radial ?? 0) > 0 || J.bezel && J.bezel.depth > 0 || J.magnify <= -1 || S.blob || S.droplet && S.droplet.r > 0 || S.droplets?.length || x.button === !0 && si.on && Xt.get(x)?.length) return null;
    const it = S.unit, gt = J.magnify >= 0 ? 1 : 1 / (1 + J.magnify), mt = Math.max(S.hx, it / 2) + 2, vt = Math.max(S.hy, it / 2) + 2, Nt = Math.abs(J.refract) * (1 + 0.35 * Math.abs(J.dispersion)) * it, Tt = Math.max(J.blurCenter, J.blurEdge) + Math.log2(Math.max(it * Z / 2.27, 1e-3)), kt = 2 ** (Math.ceil(Math.max(Tt, 0)) + 2) + 4, Vt = (Qe, an, le) => {
      const Ge = Math.max(0, Math.floor(wt(Qe * Z, 0, le) - kt)), qt = Math.min(le, Math.ceil(wt(an * Z, 0, le) + kt)), Gt = Math.min(le, Math.ceil((qt - Ge) / Mn.grain) * Mn.grain);
      return [Math.max(0, Math.min(Ge, le - Gt)), Gt];
    }, [ke, Bt] = Vt(S.cx + Math.min(0, gt * (S.bodyX - mt)) - Nt, S.cx + Math.max(0, gt * (S.bodyX + mt)) + Nt, K), [nn, Ee] = Vt(S.cy - gt * vt - Nt, S.cy + gt * vt + Nt, A);
    return Bt * Ee < Mn.most * K * A ? { x: ke, y: nn, w: Bt, h: Ee } : null;
  }, tn = (x, S) => !x || !!S && x.x <= S.x && x.y <= S.y && x.x + x.w >= S.x + S.w && x.y + x.h >= S.y + S.h, en = { pad: 3, most: 0.85 }, An = (x, S, Z, K, A, V) => {
    if (A || V || x.blob || x.droplet && x.droplet.r > 0 || x.droplets?.length) return null;
    const J = x.unit, it = Math.max(x.hx / J, 0.5), gt = Math.max(x.hy / J, 0.5);
    let mt = it, vt = gt, Nt = gt;
    if (x.shadow * x.strength > 0) {
      const Qe = x.shadowSoftness, an = x.shadowOffset;
      if (!(Qe > 0) || !Number.isFinite(an)) return null;
      mt = it + 1.5 * Qe, vt = gt + Math.max(0, Qe - an, 1.5 * Qe - 1.6 * an), Nt = gt + Math.max(0, Qe + an, 1.5 * Qe + 1.6 * an);
    }
    const Tt = J * S, kt = (x.cx + x.bodyX) / J, Vt = x.cy / J, ke = Math.max(0, Math.floor((kt - mt) * Tt) - en.pad), Bt = Math.min(Z, Math.ceil((kt + mt) * Tt) + en.pad), nn = Math.max(0, Math.floor((Vt - vt) * Tt) - en.pad), Ee = Math.min(K, Math.ceil((Vt + Nt) * Tt) + en.pad);
    return Bt > ke && Ee > nn && (Bt - ke) * (Ee - nn) < en.most * Z * K ? { x: ke, y: nn, w: Bt - ke, h: Ee - nn } : null;
  }, kn = (x, S, Z, K) => {
    const A = K !== void 0 ? K : x.lens(S);
    let V = Ct.get(x);
    if (V || Ct.set(x, V = { sent: [], box: "" }), !A || A.width < 2 || A.height < 2) {
      x.ctx.clearRect(0, 0, x.canvas.width, x.canvas.height), V.sent.length = 0;
      return;
    }
    const J = `${A.left}|${A.top}|${A.width}|${A.height}`;
    if (J !== V.box) {
      V.box = J;
      const yt = x.canvas.style;
      yt.left = `${A.left}px`, yt.top = `${A.top}px`, yt.width = `${A.width}px`, yt.height = `${A.height}px`;
    }
    const it = Math.min(window.devicePixelRatio || 1, 2), gt = Math.max(2, Math.round(A.width * it)), mt = Math.max(2, Math.round(A.height * it));
    (x.canvas.width !== gt || x.canvas.height !== mt) && (x.canvas.width = gt, x.canvas.height = mt, V.sent.length = 0);
    const vt = A.unit, Nt = A.refraction;
    let Tt = !0, kt, Vt;
    const ke = !!Nt && Nt.paint.length > 1, Bt = k(A, it), nn = Nt?.part ? Ie(x, A, it, gt, mt, Bt) : null;
    if (Nt) {
      kt = L.get(x), kt || L.set(x, kt = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const yt = performance.now(), Je = kt.w === gt && kt.h === mt && kt.skip === Bt, Ne = tn(kt.held, nn);
      if (Tt = !Z && Je && Ne && yt - kt.at < rt, !Tt) {
        const Be = Bt ? Math.max(2, Math.ceil(gt / 2 ** Bt)) : gt, la = Bt ? Math.max(2, Math.ceil(mt / 2 ** Bt)) : mt, je = D(Be, la, ke ? gt : 0, ke ? mt : 0);
        je.back.ctx.setTransform(1, 0, 0, 1, 0, 0), je.back.ctx.clearRect(0, 0, Be, la), Bt ? je.back.ctx.setTransform(Be / A.width, 0, 0, la / A.height, 0, 0) : je.back.ctx.setTransform(it, 0, 0, it, 0, 0), ke && je.front && (je.front.ctx.setTransform(1, 0, 0, 1, 0, 0), je.front.ctx.clearRect(0, 0, gt, mt), je.front.ctx.setTransform(it, 0, 0, it, 0, 0)), Tt = Nt.paint(je.back.ctx, (je.front ?? M).ctx) === !1 && Je && Ne, Tt || (Vt = je, kt.w = gt, kt.h = mt, kt.skip = Bt, kt.at = yt);
      }
    }
    pt.length = T.length = I.length = 0;
    const Ee = Nt ? wt((1 - Nt.frost) / 0.4) : 0, Qe = A.strength * Math.max(0, A.tune?.mirror ?? 1) * Ee, an = Qe > 1e-3 ? A.reflection : void 0;
    if (S && A.reflection && !an) {
      const yt = at.get(x);
      yt && (yt.due = !0);
    }
    let le;
    if (an) {
      let yt = at.get(x);
      yt || at.set(x, yt = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Je = yt, Ne = wt(an.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)), Be = Math.max(2, Math.ceil((A.width + 2 * Ne) * Et)), la = Math.max(2, Math.ceil((A.height + 2 * Ne) * Et)), je = performance.now();
      if ((S || an.live && Z || yt.w !== Be || yt.h !== la || yt.reach !== Ne) && (yt.due = !0), yt.due && yt.w && j && !an.live && je - yt.at < $)
        yt.busy = !0;
      else if (yt.due && yt.w && je - yt.at < Rt)
        yt.timer || (yt.timer = window.setTimeout(
          () => {
            Je.timer = 0, at.get(x) === Je && (x.repaint = !0, se());
          },
          Rt - (je - yt.at)
        ));
      else if (yt.due) {
        yt.due = !1, (P.canvas.width !== Be || P.canvas.height !== la) && (P.canvas.width = Be, P.canvas.height = la);
        const Bl = P.ctx;
        Bl.setTransform(1, 0, 0, 1, 0, 0), Bl.clearRect(0, 0, Be, la), Bl.setTransform(Et, 0, 0, Et, Ne * Et, Ne * Et), an.paint(Bl, Ne), le = yt, yt.w = Be, yt.h = la, yt.at = je, yt.left = A.left, yt.top = A.top, yt.reach = Ne, W.push(yt), Tt = !1;
      }
      z("uAroundBox", (yt.left - A.left - yt.reach) / vt, (yt.top - A.top - yt.reach) / vt, yt.w / Et / vt, yt.h / Et / vt), z("uAroundScale", Et * vt), z("uReach", Ne / vt);
    } else
      z("uAroundBox", 0, 0, 1, 1), z("uAroundScale", 1), z("uReach", 0);
    z("uTextured", Nt ? 1 : 0), z("uRefract", Nt?.refract ?? 0), z("uMag", Nt?.magnify ?? 0), z("uDisp", Nt?.dispersion ?? 0), z("uBlurCenter", Nt?.blurCenter ?? 0), z("uBlurEdge", Nt?.blurEdge ?? 0), z("uBlurShift", Math.log2(Math.max(vt * it / 2.27, 1e-3))), z("uFrost", Nt?.frost ?? 0), z("uBackSkip", Bt), z("uFrostBlur", Math.max(0, Nt?.blur ?? 0) / vt), z("uFrostMix", wt(Nt?.blurMix ?? 1));
    const Ge = Math.max(0, Nt?.radial ?? 0);
    z("uRadial", Ge * window.innerWidth / vt, Ge * window.innerHeight / vt);
    const qt = Nt?.bezel && Nt.bezel.depth > 0 ? Nt.bezel : void 0;
    z("uBezel", qt ? qt.depth / vt : 0, qt ? qt.bend / vt : 0, qt ? wt(qt.zoom ?? 1, 0.25, 8) : 1, qt ? Math.max(0, qt.split ?? 0) : 0), z("uBezelShine", qt ? wt(qt.shine ?? 0) : 0), z("uCssPx", 1 / vt), z("uSize", gt, mt), z("uUnit", vt * it), z("uDevicePx", 1 / (vt * it)), z("uCenter", A.cx / vt, A.cy / vt), z("uHalf", Math.max(A.hx / vt, 0.5), Math.max(A.hy / vt, 0.5));
    const Gt = Math.max(0, Math.min(A.radius, A.hx - 0.5, A.hy - 0.5) / vt);
    z("uRadius", Gt);
    const Sn = Nt ? qt ? qt.depth / vt : A.band ?? 0 : 0;
    z("uBand", Sn);
    const He = (yt) => Math.min(Math.max(yt, Sn), Math.max(0, (Math.min(A.hx, A.hy) - 0.5) / vt));
    z("uFieldRadius", He(Gt));
    const [pn, Yt, Ae, ln] = A.corners ? A.corners.map((yt) => Math.max(0, Math.min(yt, A.hx - 0.5, A.hy - 0.5) / vt)) : [Gt, Gt, Gt, Gt];
    z("uCorners", pn, Yt, Ae, ln), z("uFieldCorners", He(pn), He(Yt), He(Ae), He(ln)), z("uBodyX", A.bodyX / vt), z("uDrop", (A.droplet?.x ?? 0) / vt, (A.droplet?.r ?? 0) / vt, (A.droplet?.k ?? 0) / vt);
    const Kt = A.droplets, Ze = Kt ? Math.min(xv.length, Kt.length) : 0;
    z("uDropCount", Ze);
    for (let yt = 0; yt < Ze; yt++) z(xv[yt], Kt[yt].x / vt, Kt[yt].y / vt, Kt[yt].r / vt, Kt[yt].k / vt);
    const It = A.blob;
    z("uBlob", (It?.x ?? 0) / vt, (It?.y ?? 0) / vt, (It?.hx ?? 0) / vt, (It?.hy ?? 0) / vt), z("uBlobShape", (It?.r ?? 0) / vt, (It?.k ?? 0) / vt), z("uBlobNeck", (It?.neck?.x ?? 0) / vt, (It?.neck?.w ?? 0) / vt), z("uBlobFade", It?.fade?.amount ?? 0, It?.fade?.reach ?? 0.5);
    const De = It?.material;
    z("uBlobMat", wt(De?.frost ?? 0), Math.max(0, De?.blur ?? 0) / vt, Math.max(0.05, De?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, De?.bendDepth ?? 1)), z("uBlobLine", Math.max(0, De?.borderWidth ?? 0) / vt, wt(De?.borderAlpha ?? 0), De ? 1 : 0, wt(De?.borderShade ?? 1));
    const de = De?.color ?? A.color;
    z("uBlobLook", de[0], de[1], de[2], Math.max(0, De?.saturation ?? A.tune?.saturation ?? 1)), z("uBevel", Math.max(A.bevel, 2));
    const ye = A.tune ?? {};
    z("uRim", 0.55 * A.strength * (ye.rim ?? 1)), z("uCaustic", 0.08 * A.strength * (ye.caustic ?? 1)), z("uInner", 0.1 * A.strength * (ye.inner ?? 1)), z("uTopRefl", 0.3 * A.strength * (ye.reflection ?? 1)), z("uTopBase", 0.02 * A.strength * (ye.reflection ?? 1)), z("uRimWidth", Math.max(0.05, ye.rimWidth ?? 1)), z("uFresnel", 0.02 * (ye.fresnel ?? 1));
    const Ke = A.reflection ? wt(A.reflection.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)) : 0, vl = Math.max(0.01, xe.depth) * Math.max(1, Math.min(A.hx, A.hy, Ke || 1 / 0)) / vt;
    z("uMirror", wt(xe.line) * Qe, xe.band * Qe, vl, wt(xe.dim)), z("uSoft", Math.max(0, xe.soft) * Ke / vt);
    const Kn = Math.max(xe.near + xe.mid + xe.far, 1e-3);
    z("uSeen", xe.near / Kn, xe.mid / Kn, xe.far / Kn, Math.max(0, xe.gain)), z("uBounce", Math.max(0, xe.bounce), wt(xe.tint) * Ee), z("uFall", Math.max(0.05, xe.fall)), z("uUnder", Math.max(0, xe.under), Math.max(xe.under + 1e-3, xe.underFull)), z("uBendCurve", Math.max(0.05, ye.bendCurve ?? 1.6)), z("uEdgeBand", 0.35 * Math.max(0.05, ye.bendDepth ?? 1)), z("uSaturation", Math.max(0, ye.saturation ?? 1)), z("uFrostEdge", Math.max(0.05, ye.frostEdge ?? 1)), z("uShadow", A.shadow * A.strength), z("uShadowSoft", A.shadowSoftness), z("uShadowOffset", A.shadowOffset), z("uShadowFlush", A.shadowFlush ? 1 : 0), z("uSurface", ...A.surface), z("uColor", ...A.color), z("uEdgeClear", A.edgeClear), z("uBorder", ...A.border ?? A.color);
    const qa = A.outline && A.outline.alpha > 0 ? Math.max(0, A.outline.width) : 0;
    z("uBorderWidth", A.border ? (Math.max(0, A.borderWidth ?? 1) + qa) / vt : 0), z("uOutline", ...A.outline?.color ?? A.color, qa ? wt(A.outline.alpha) : 0), z("uOutlineWidth", qa / vt), z("uBorderAlpha", wt(A.borderAlpha ?? 1));
    const { aim: Pa, mix: Ga } = ot(A);
    z("uLightDir", Math.cos(Pa), Math.sin(Pa)), z("uLightMix", Ga);
    const Jn = A.glow ?? Tn(x);
    z("uGlow", (Jn?.x ?? 0) / vt, (Jn?.y ?? 0) / vt, (Jn?.r ?? 0) / vt, Math.max(0, Jn?.amount ?? 0)), z("uGlowHalo", Jn?.halo ? Jn.halo.around === "blob" && It ? 2 : 1 : 0, wt(Jn?.halo?.amount ?? 0)), z("uGlowBlob", wt(Jn?.blob ?? 1));
    let be = ne.get(x);
    const ga = A.lightOf && A.lightOf !== x ? ne.get(A.lightOf) : void 0;
    if (ga)
      be = { ...ga, x: ga.x + ga.sx - ga.bodyX - A.screenX, y: ga.y + ga.sy - A.screenY };
    else if (A.pointerLight !== !1) {
      if (!be) {
        const Je = Fe(x);
        be = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Je && getComputedStyle(Je).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, ne.set(x, be);
      }
      be.sx = A.screenX + A.bodyX, be.sy = A.screenY, be.hx = A.hx, be.hy = A.hy, be.bodyX = A.bodyX, be.blob = It ? { x: It.x, y: It.y, hx: It.hx, hy: It.hy } : null;
      const yt = be.press || Zt.id !== -1 && Ve(x, be) && Dn(x);
      yt !== be.press && (pe = !0, yt && (be.x = Zt.x - A.screenX, be.y = Zt.y - A.screenY, be.onBlob = Ln(be) && (Math.abs(Zt.x - be.sx) > be.hx || Math.abs(Zt.y - be.sy) > be.hy))), be.press = yt;
    }
    const Ra = be ? _t(be, A) : null;
    Ra ? z("uLight", Ra[0] / vt, Ra[1] / vt, Ra[2] / vt, Ra[3]) : z("uLight", 0, 0, 1, 0);
    const va = x.button === !0 && si.on ? Xt.get(x) : void 0, pl = va ? Math.min(Dt, va.length / oe) : 0;
    z("uNearCount", pl), pl && z("uNearFade", Math.max(0.01, si.lightFade));
    for (let yt = 0; yt < pl; yt++) {
      const Je = ae[yt];
      for (let Ne = 0; Ne < Je.length; Ne++) {
        const Be = yt * oe + Ne * 4;
        z(Je[Ne], va[Be], va[Be + 1], va[Be + 2], va[Be + 3]);
      }
      z(we[yt], va[yt * oe + oe - 2], va[yt * oe + oe - 1]);
    }
    if (Tt && V.sent.length === pt.length && pt.every((yt, Je) => yt === V.sent[Je])) return;
    V.sent = pt.slice(), (l.width < gt || l.height < mt) && (l.width = Math.max(l.width, gt), l.height = Math.max(l.height, mt)), i.viewport(0, 0, gt, mt), i.activeTexture(i.TEXTURE0), kt && Vt ? kt.held = g(kt.back, Vt.back.canvas, !0, nn) : i.bindTexture(i.TEXTURE_2D, kt?.back.tex ?? ut.back), i.activeTexture(i.TEXTURE1), kt && Vt?.front && ke ? g(kt.front, Vt.front.canvas, !1) : i.bindTexture(i.TEXTURE_2D, ke && kt?.front.tex || ut.front), i.activeTexture(i.TEXTURE2), le ? g(le.pic, P.canvas, !0) : i.bindTexture(i.TEXTURE_2D, an && at.get(x)?.pic.tex || ut.back), St();
    const on = Nt && !It?.material ? Math.max(0, Nt.blur ?? 0) * Math.min(1, Math.max(0.05, ye.frostEdge ?? 1)) * it : 0, ve = on >= F.sigma && 4 * A.hx * A.hy * it * it >= F.area ? Math.min(F.most, Math.floor(on / F.texel)) : 0, ja = ve >= 2 ? Math.ceil(gt / ve) + 1 : 0, Xa = ve >= 2 ? Math.ceil(mt / ve) + 1 : 0;
    if (ve >= 2 && Ut(ja, Xa)) {
      const yt = 1 / (ve * dt.w), Je = 1 / (ve * dt.h);
      i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, ut.front), i.bindFramebuffer(i.FRAMEBUFFER, dt.fbo), i.invalidateFramebuffer(i.FRAMEBUFFER, [i.COLOR_ATTACHMENT0]), i.viewport(0, 0, ja, Xa), i.uniform4f(tt, 1, ve, yt, Je), i.drawArrays(i.TRIANGLES, 0, 3), i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, gt, mt), i.bindTexture(i.TEXTURE_2D, dt.tex), i.uniform4f(tt, 2, ve, yt, Je), lt = 2;
    } else lt && (i.uniform4f(tt, 0, 1, 0, 0), lt = 0);
    const un = An(A, it, gt, mt, pl, !!Jn?.halo);
    un && (i.enable(i.SCISSOR_TEST), i.scissor(un.x, mt - un.y - un.h, un.w, un.h)), i.drawArrays(i.TRIANGLES, 0, 3), x.ctx.clearRect(0, 0, gt, mt), un ? (i.disable(i.SCISSOR_TEST), x.ctx.drawImage(l, un.x, l.height - mt + un.y, un.w, un.h, un.x, un.y, un.w, un.h)) : x.ctx.drawImage(l, 0, l.height - mt, gt, mt, 0, 0, gt, mt), x.drawn?.();
  }, Bn = /* @__PURE__ */ new Set(), na = (x) => {
    let S = !1;
    for (const Z of [...Bn])
      Z(x) ? S = !0 : Bn.delete(Z);
    return S;
  };
  let wn = !1, Aa = 0;
  const aa = (x) => {
    const S = Aa ? Math.min((x - Aa) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Aa = x, wn = na(S), wn ? requestAnimationFrame(aa) : Aa = 0;
  }, Wa = () => {
    wn || !Bn.size || (wn = !0, requestAnimationFrame(aa));
  };
  let Rn = 0, vn = 0;
  const hl = (x) => {
    if (Rn = 0, Mt) return;
    const S = vn ? Math.min((x - vn) / 1e3, 1 / 30) : 1 / 60;
    vn = x;
    const Z = st.matches, K = zt.active && !Z ? 1 : 0, A = zt.mix;
    zt.mix += (K - zt.mix) * Math.min(1, S * 6), Math.abs(zt.mix - K) < 2e-3 && (zt.mix = K);
    const V = zt.moved || zt.mix !== A;
    zt.moved = !1;
    let J = zt.mix !== K;
    j = Y || J, na(S) && (J = j = !0);
    const it = [];
    let gt = $e;
    $e = !1;
    for (const mt of Lt) {
      const vt = mt.step(S, Z), Nt = Ma(mt, S, Z), Tt = vt || Nt, kt = cn(mt, S, Z), Vt = mn(mt, S, Z), ke = kt || Vt;
      (Tt || ke) && (J = j = !0);
      const Bt = mt.button === !0;
      if (Bt && mt.visible !== _e.has(mt) && (gt = !0), !mt.visible) continue;
      const nn = mt.repaint === !0;
      if (Tt || ke || mt.dirty || nn || V) {
        const Ee = mt.dirty;
        mt.dirty = !1, mt.repaint = !1, Bt ? it.push({ v: mt, refresh: Ee, repaint: Tt || Ee || nn }) : kn(mt, Ee, Tt || Ee || nn);
      }
    }
    if (it.length || gt) {
      const mt = /* @__PURE__ */ new Map();
      for (const Tt of it) mt.set(Tt.v, Tt.v.lens(Tt.refresh));
      const { changed: vt, regrouped: Nt } = Ft(mt);
      for (const Tt of it) kn(Tt.v, Tt.refresh, Tt.repaint || Nt.has(Tt.v), mt.get(Tt.v));
      for (const Tt of vt) Tt.visible && !it.some((kt) => kt.v === Tt) && kn(Tt, !1, Nt.has(Tt), mt.get(Tt));
    }
    if (pe && (J = !0), pe = !1, J) for (const mt of W) mt.busy = !0;
    if (W.length = 0, Y = J, J) se();
    else {
      Rn || (vn = 0);
      let mt = !1;
      for (const [vt, Nt] of at)
        Nt.busy && (Nt.busy = !1, Nt.due = !0, Nt.at = 0, vt.repaint = !0, mt = !0);
      mt && se();
    }
  }, se = () => {
    !Rn && !Mt && (Rn = requestAnimationFrame(hl));
  }, dn = () => {
    for (const x of Lt) x.dirty = !0;
    se();
  };
  window.addEventListener(
    "pointermove",
    (x) => {
      x.pointerType === "mouse" && (zt.x = x.clientX, zt.y = x.clientY, zt.active = !0, zt.moved = !0, se());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    zt.active = !1, zt.moved = !0, se();
  }), window.addEventListener(
    "pointerdown",
    (x) => {
      if (x.button !== 0 || st.matches || !(x.target instanceof Node) || $f.has(x)) return;
      let S = null, Z = null;
      for (const V of Lt) {
        const J = Fe(V);
        if (!(V.pull !== !0 || !J || !J.contains(x.target) || J.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (gn.get(V)?.by) return;
          (!Z || Z.contains(J)) && (S = V, Z = J);
        }
      }
      if (!S || !Z) return;
      const K = sa(S);
      if (!K.moved) {
        const V = getComputedStyle(Z).translate;
        K.own = !V || V === "none" ? null : V.split(" ");
      }
      const A = ta(Z, K);
      K.by = { id: x.pointerId, x: x.clientX, y: x.clientY, nowX: x.clientX, nowY: x.clientY, cx: A.x, cy: A.y, lastX: A.x, lastY: A.y, size: Math.max(Z.offsetWidth, Z.offsetHeight) }, K.driftX = K.driftY = 0, S.held = !0, se();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (x) => {
      for (const S of gn.values())
        S.by?.id === x.pointerId && (S.by.nowX = x.clientX, S.by.nowY = x.clientY, se());
    },
    { passive: !0, capture: !0 }
  );
  const Dl = (x) => {
    for (const [S, Z] of gn)
      Z.by?.id === x.pointerId && (ea(S, Z), se());
  };
  window.addEventListener("pointerup", Dl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Dl, { passive: !0, capture: !0 });
  const $a = () => {
    zt.moved = !0, se();
  };
  window.addEventListener(
    "pointermove",
    (x) => {
      x.pointerId === Zt.id && (Zt.x = x.clientX, Zt.y = x.clientY, Zt.over = x.target, $a());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (x) => {
      x.button !== 0 || $f.has(x) || (Zt.x = x.clientX, Zt.y = x.clientY, Zt.over = x.target, Zt.id = x.pointerId, $a());
    },
    { passive: !0, capture: !0 }
  );
  const Nl = (x) => {
    if (x.pointerId === Zt.id) {
      Zt.id = -1;
      for (const S of ne.values()) S.press = !1;
      $a();
    }
  };
  window.addEventListener("pointerup", Nl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Nl, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (x) => {
      if (x.button !== 0 || $f.has(x) || !(x.target instanceof Node)) return;
      const S = x.target instanceof Element ? x.target.closest(fn) : null, Z = S && !S.matches('[data-disabled], [aria-disabled="true"]') ? S : null;
      let K = null, A = null;
      for (const J of Lt) {
        const it = Fe(J);
        !it || it.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (J.button === !0 ? !(J.pressArea ?? it).contains(x.target) : !Z || J.choices === !1 || !J.visible || !it.contains(Z)) || (!A || A.contains(it)) && (K = J, A = it);
      }
      const V = K && We(K, x.clientX, x.clientY, K.button === !0 ? void 0 : Z ?? void 0);
      V && (V.by = x.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const ml = (x) => {
    for (const S of Oe.values())
      S.by === x.pointerId && (S.by = -1, se());
  };
  window.addEventListener("pointerup", ml, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", ml, { passive: !0, capture: !0 });
  const gl = (x) => {
    if (x.key !== " " && x.key !== "Enter") return;
    const S = x.type === "keydown";
    if (S && x.repeat) return;
    if (!S) {
      for (const it of Oe.values()) it.key = !1;
      return se();
    }
    const Z = document.activeElement;
    if (!Z) return;
    const K = Z.closest(fn), A = K && !K.matches('[data-disabled], [aria-disabled="true"]') ? K : null;
    let V = null, J = null;
    for (const it of Lt) {
      const gt = Fe(it);
      if (!(!gt || gt.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (it.button === !0) {
          if (!Z.contains(it.canvas)) continue;
          const mt = We(it);
          mt && (mt.key = !0);
        } else A && it.choices !== !1 && it.visible && gt.contains(A) && (!J || J.contains(gt)) && (V = it, J = gt);
    }
    if (V && A) {
      const it = A.getBoundingClientRect(), gt = We(V, it.left + it.width / 2, it.top + it.height / 2, A);
      gt && (gt.key = !0);
    }
    se();
  };
  window.addEventListener("keydown", gl, !0), window.addEventListener("keyup", gl, !0), window.addEventListener(
    "focusout",
    () => {
      for (const x of Oe.values()) x.key = !1;
      se();
    },
    !0
  );
  const jn = (x) => {
    if (x.key !== " " && x.key !== "Enter") return;
    const S = x.type === "keydown";
    if (S && x.repeat) return;
    const Z = document.activeElement;
    for (const [K, A] of ne) {
      const V = S && !A.free && !!Z && Z.contains(K.canvas);
      V && !A.key && !A.press && (A.x = A.bodyX, A.y = 0), A.key = V;
    }
    se();
  };
  return window.addEventListener("keydown", jn, !0), window.addEventListener("keyup", jn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const x of ne.values()) x.key = !1;
      se();
    },
    !0
  ), new MutationObserver(dn).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(dn).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", dn), window.addEventListener("resize", dn, { passive: !0 }), l.addEventListener("webglcontextlost", () => {
    Mt = !0;
    for (const x of Lt)
      x.lost(), x.ctx.clearRect(0, 0, x.canvas.width, x.canvas.height);
    for (const [x, S] of gn) {
      const Z = Fe(x);
      x.held = !1, Z && S.moved && (Z.style.translate = ""), Z && S.scaled && (Z.style.scale = "");
    }
    gn.clear(), Wa(), cs = void 0;
  }), {
    add: (x) => {
      Lt.add(x), $e = !0, se();
    },
    remove: (x) => {
      Lt.delete(x), ne.delete(x), Oe.delete(x), x.button === !0 && ($e = !0, se()), Xt.delete(x), _e.delete(x), x.near = void 0;
      const S = gn.get(x);
      if (S) {
        gn.delete(x), x.held = !1;
        const A = Fe(x);
        A && S.moved && (A.style.translate = ""), A && S.scaled && (A.style.scale = "");
      }
      const Z = at.get(x);
      Z && (at.delete(x), clearTimeout(Z.timer), i.deleteTexture(Z.pic.tex));
      const K = L.get(x);
      K && (L.delete(x), i.deleteTexture(K.back.tex), i.deleteTexture(K.front.tex));
    },
    wake: se,
    light: (x, S) => {
      x.button === !0 || S?.press ? We(x, void 0, void 0, void 0, S?.on, S?.press === !0 && x.button !== !0) : We(x, void 0, void 0, S?.on ?? Fe(x) ?? void 0);
    },
    lit: (x) => (Oe.get(x)?.glow.x ?? 0) > 4e-3 || (ne.get(x)?.glow.x ?? 0) > 4e-3,
    drive: (x) => (Bn.add(x), Mt ? Wa() : se(), () => {
      Bn.delete(x);
    }),
    resolveColor: he
  };
}
let cs;
function Nu() {
  return typeof window > "u" ? null : (cs === void 0 && (cs = k2()), cs);
}
const wv = 1.08, H2 = 1.04, Sv = 0.08, q2 = 6, G2 = 0.25, Ev = /* @__PURE__ */ new WeakMap(), Tv = 0.16, Mv = 0.15, ts = { x: 24, y: 20 }, bu = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, fs = { after: 120, apart: 50 };
let Av = 0, Cp = 0;
function j2(l, i) {
  const r = () => {
    const s = Math.max(Av, Cp + fs.after) - performance.now();
    if (s > 0) return l(window.setTimeout(r, s));
    Av = performance.now() + fs.apart, l(0), i();
  };
  l(window.setTimeout(r, fs.after));
}
const Pf = 24, If = 128, X2 = `
${Rp}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
function xd(l, i) {
  if (Object.is(l, i)) return !0;
  if (Array.isArray(l) && Array.isArray(i)) return l.length === i.length && l.every((c, f) => xd(c, i[f]));
  if (!ft.isValidElement(l) || !ft.isValidElement(i) || l.type !== i.type || l.key !== i.key) return !1;
  const r = l.props, s = i.props;
  for (const c of /* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(s)])) {
    const f = r[c], h = s[c];
    if (c === "children") {
      if (!xd(f, h)) return !1;
    } else if ((c === "icon" || (f === null || typeof f != "object") && typeof f != "function" || (h === null || typeof h != "object") && typeof h != "function") && !Object.is(f, h) && !(typeof f == "function" && typeof h == "function"))
      return !1;
  }
  return !0;
}
function zp({ children: l }) {
  const [i, r] = ft.useState({ look: l, turn: 0 }), s = Array.isArray(l);
  if (!s && !xd(i.look, l) && r({ look: l, turn: i.turn + 1 }), s) return /* @__PURE__ */ bt.jsx(bt.Fragment, { children: l.map((c, f) => /* @__PURE__ */ bt.jsx(zp, { children: c }, f)) });
  if (i.turn === 0 || l === null || l === void 0 || typeof l == "boolean") return /* @__PURE__ */ bt.jsx(bt.Fragment, { children: l });
  if (typeof l == "string" || typeof l == "number") {
    const c = String(l);
    return /* @__PURE__ */ bt.jsxs(bt.Fragment, { children: [
      /* @__PURE__ */ bt.jsx("span", { "aria-hidden": !0, children: Array.from(c, (f, h) => /* @__PURE__ */ bt.jsx("span", { "data-glass-letter": "", style: { "--glass-c": h }, children: f }, h)) }, i.turn),
      /* @__PURE__ */ bt.jsx("span", { className: "sr-only", children: c })
    ] });
  }
  return /* @__PURE__ */ bt.jsx("span", { "data-glass-in": "", style: { display: "inline-flex" }, children: l }, i.turn);
}
const ds = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
function Y2({ word: l, shown: i, keep: r = !1, children: s }) {
  const c = ft.useRef(null), f = ft.useRef(null), [h, m] = ft.useState();
  if (ft.useLayoutEffect(() => {
    const b = c.current, g = f.current;
    if (!b) return;
    const w = () => {
      const R = parseFloat(getComputedStyle(b).width), O = g ? parseFloat(getComputedStyle(g).width) : 0;
      R > 0 && (O > 0 || !g) && m((X) => X && X.word === R && X.icon === O ? X : { word: R, icon: O });
    };
    w();
    const M = new ResizeObserver(w);
    return M.observe(b), g && M.observe(g), () => M.disconnect();
  }, [r]), r) {
    const b = `max(var(--glass-open, 0), ${i ? 1 : 0})`;
    return /* @__PURE__ */ bt.jsxs("span", { className: "inline-flex items-center", children: [
      s,
      /* @__PURE__ */ bt.jsx(
        "span",
        {
          "aria-hidden": !i,
          className: `block overflow-hidden transition-[width,opacity] ${ds}`,
          style: h ? { width: `calc(${h.word}px * ${b})`, opacity: b } : { maxWidth: `calc(999px * ${b})`, opacity: b },
          children: /* @__PURE__ */ bt.jsx("span", { ref: c, className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap", children: l })
        }
      )
    ] });
  }
  const v = h || i ? "" : "w-0", p = `col-start-1 row-start-1 transition-opacity ${ds}`;
  return /* @__PURE__ */ bt.jsxs("span", { className: `relative grid items-center overflow-hidden transition-[width] ${ds}`, style: { width: h && (i ? h.word : h.icon) }, children: [
    /* @__PURE__ */ bt.jsx("span", { "aria-hidden": !i, className: `block ${p} ${v}`, style: { opacity: i ? 1 : 0 }, children: /* @__PURE__ */ bt.jsx("span", { ref: c, className: "block w-max whitespace-nowrap", children: l }) }),
    /* @__PURE__ */ bt.jsx("span", { ref: f, "aria-hidden": i, className: `flex w-max items-center justify-self-start ${p}`, style: { opacity: i ? 0 : 1 }, children: s })
  ] });
}
const td = /* @__PURE__ */ new WeakSet();
function F2(l) {
  const i = Nu();
  if (!i || td.has(l)) return;
  td.add(l);
  const r = /* @__PURE__ */ new Map();
  let s = 0;
  i.drive((c) => {
    let f = !1;
    const h = l.querySelectorAll("[data-glass-host]");
    for (const m of l.matches("[data-glass-host]") ? [l, ...h] : h) {
      const v = m.getBoundingClientRect(), p = `${v.left.toFixed(2)}|${v.top.toFixed(2)}|${v.width.toFixed(2)}|${v.height.toFixed(2)}`;
      p !== r.get(m) && (r.set(m, p), m.dispatchEvent(new Event("glass-measure")), f = !0);
    }
    return s = f ? 0 : s + c, s < 0.25 && l.isConnected ? !0 : (td.delete(l), !1);
  });
}
function Op() {
  return /* @__PURE__ */ bt.jsx("style", { href: "liquid-glass", precedence: "default", children: X2 });
}
function _p({
  material: l = "clear",
  droplet: i = "none",
  tint: r = 0.6,
  blur: s = 0,
  backdrop: c,
  live: f = !1,
  slack: h = 0,
  except: m,
  trigger: v,
  disabled: p = !1,
  swell: b = !0,
  pulse: g,
  pulseHold: w,
  pull: M = !0,
  restHeight: R,
  optics: O
}) {
  const X = ft.useRef(null), G = ft.useRef(i);
  G.current = i;
  const D = Math.max(0, typeof h == "number" ? h : h.x ?? 0), U = Math.max(0, typeof h == "number" ? h : h.y ?? 0), k = typeof h == "object" && !!h.fixedWidth, L = ft.useRef({ tint: r, blur: s, optics: O, restHeight: R });
  L.current = { tint: r, blur: s, optics: O, restHeight: R };
  const P = ft.useRef(null);
  ft.useEffect(() => P.current?.(), [i, r, s, O, R]);
  const W = ft.useRef(null), at = ft.useRef(w);
  at.current = w;
  const Et = ft.useRef(null), Rt = ft.useRef(i);
  ft.useEffect(() => {
    const j = Rt.current;
    Rt.current = i, j !== i && j !== "none" && i !== "none" && Et.current?.();
  }, [i]);
  const $ = ft.useRef(g);
  return ft.useEffect(() => {
    Object.is($.current, g) || ($.current = g, W.current?.());
  }, [g]), ft.useEffect(() => {
    const j = X.current, Y = j?.parentElement, ut = j?.getContext("2d"), rt = p ? null : Nu();
    if (!j || !Y || !ut || !rt) return;
    const F = l === "clear";
    let tt = 0, lt = 0, dt = !1, Ut = null, $t = null, Jt = [1, 1, 1], pt = [
      [1, 1, 1],
      [1, 1, 1]
    ], T = null, I = 1, z = null, ht = !1, St = 1, Ct = !1, Lt = !1, st = !1, Mt = !1, Me = !1;
    const ct = {
      canvas: document.createElement("canvas"),
      ctx: null,
      key: "",
      at: 0,
      stale: !0,
      /** The surface colour the picture was last filled with. */
      fill: "",
      // Where the glass and the page were when the picture was taken, and what the walk found:
      // elements pinned to the viewport, and whether everything else scrolls as one piece.
      size: "",
      lx: 0,
      ly: 0,
      sx: 0,
      sy: 0,
      pinned: [],
      /** Those of them the glass touched when the picture was taken, the only ones painted into it, and where, measured from the glass's place then. */
      painted: [],
      pins: [],
      rigid: !1,
      // A picture with room to spare (`slack`): how much each way (device px), the scale and offset
      // it was drawn at, and the part of the page it holds, measured from where the glass was.
      ex: 0,
      ey: 0,
      a: 1,
      d: 1,
      e: 0,
      f: 0,
      box: { left: 0, top: 0, right: 0, bottom: 0 },
      /** The size of the glass's canvas and the place the picture was read from, the last time it was. */
      read: "",
      /** A scroll asked for the frame being drawn: the page went by as one piece, nothing behind the glass changed. */
      scrolled: !1,
      timer: 0,
      /** The glass this one melted into when the picture was taken (COHESION): left out of it. */
      near: void 0
    }, xn = { x: 0, v: 0 }, ge = { x: 0, v: 0 }, he = { x: 0, v: 0 }, zt = { x: 1, v: 0 }, Zt = { x: 0, v: 0 };
    let ne = [];
    const pe = [], Fe = (Ft, Mn, Ie, tn) => {
      const en = `${Mn.toFixed(1)}|${Ie.toFixed(3)}|${tn.toFixed(3)}`;
      if (pe[Ft] === en) return;
      pe[Ft] = en;
      const An = ne[Ft].el.style;
      An.setProperty("--glass-drop-x", `${Mn.toFixed(1)}px`), An.setProperty("--glass-drop-size", Ie.toFixed(3)), An.setProperty("--glass-drop-out", tn.toFixed(3));
    };
    let Ln = 0, Ve = 0;
    const Dn = [];
    let cn = 0, fn = 0, Oe = 0, Le = !1;
    const We = () => {
      Le = !1, Mt ? (ge.v += ts.x, he.v += ts.y) : Oe = Tv;
    };
    let mn = 0, Tn = 0, gn = "", sa = "", ta = "";
    const ea = (Ft) => {
      gn !== Ft && (gn = Ft, Ft ? Y.style.setProperty("--glass-bend", Ft) : Y.style.removeProperty("--glass-bend"));
    }, Ma = () => 1 + 2 * q2 / Math.max(tt, 1), ot = {
      canvas: j,
      ctx: ut,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: b,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: M && b,
      grow: 1,
      step: (Ft, Mn) => {
        if (Mn) {
          xn.x = ge.x = he.x = xn.v = ge.v = he.v = 0, Zt.x = dt && G.current === "apart" ? 1 : 0, Zt.v = 0;
          for (const se of Dn)
            se.x = Zt.x, se.v = 0;
          return cn = Zt.x ? 0 : 1, Tn = Mt ? 1 : 0, fn = Oe = mn = 0, Le = !1, ea(""), zt.x = 1, ot.grow = 1, St !== 1 && (ot.dirty = !0), St = 1, !1;
        }
        const Ie = fn > 0;
        fn = Math.max(0, fn - Ft);
        const tn = Oe > 0;
        Oe = Math.max(0, Oe - Ft);
        const en = Mt || Ie || tn ? 1 : 0, An = st || b && ot.held === !0 || Ie, kn = An ? Math.min(wv, Ma()) : en ? Math.min(H2, Ma()) : 1, Bn = Ja(xn, An ? 1 : 0, cl.press, Ft), na = Ja(ge, en, cl.hoverX, Ft), wn = Ja(he, en, cl.hoverY, Ft), Aa = Ja(zt, kn, cl.press, Ft), aa = G.current === "apart" && ot.visible && !st, Wa = ne.length > 0;
        let Rn = dt ? Ja(Zt, aa ? 1 : 0, Wa ? aa ? cl.budBody : cl.budIn : aa ? cl.dropletOut : cl.dropletIn, Ft) : !1;
        Ve = Wa && aa ? Ve + Ft : 0;
        for (let se = 0; se < ne.length; se++) {
          const dn = aa && Ve >= fl.wait + (se ? fl.lead + (se - 1) * fl.stagger : 0);
          (Ja(Dn[se] ??= { x: 0, v: 0 }, dn ? 1 : 0, dn ? cl.budOut : cl.budIn, Ft) || aa && !dn) && (Rn = !0);
        }
        cn = wt(cn + (aa ? -1 : 1) * Ft * 12), Le && (aa || Zt.x < Mv) && We(), mn = wt(mn + ((Ie ? 1 : 0) - mn) * Math.min(1, Ft * (Ie ? bu.in : bu.out))), !Ie && mn < 4e-3 && (mn = 0), Tn = wt(Tn + (en - Tn) * Math.min(1, Ft * (en > Tn ? bu.even : bu.back)));
        const vn = mn * bu.amount * 2 * Sv;
        ea(mn ? `${(1 + vn * (ge.x - Tn) * lt / Math.max(tt, 1)).toFixed(4)} ${(1 + vn * (he.x - Tn)).toFixed(4)}` : ""), ot.grow = zt.x;
        const hl = 1 - St > 4e-3;
        return St = hl ? St + (1 - St) * Math.min(1, Ft * 14) : 1, Bn || na || wn || Aa || Rn || Ie || tn || Le || mn > 0 || hl || F && f && ot.visible;
      },
      lens: (Ft) => {
        if (Ft) {
          tt = Y.offsetWidth, lt = Y.offsetHeight;
          const le = getComputedStyle(Y), Ge = (Yt) => Yt.endsWith("%") ? Math.min(tt, lt) * parseFloat(Yt) / 100 : parseFloat(Yt) || 0, qt = Ge(le.borderTopLeftRadius);
          Ut = qt >= Math.min(tt, lt) / 2 - 0.5 ? null : qt;
          const Gt = [qt, Ge(le.borderTopRightRadius), Ge(le.borderBottomRightRadius), Ge(le.borderBottomLeftRadius)];
          $t = Ut !== null && Gt.some((Yt) => Math.abs(Yt - qt) > 0.01) ? Gt : null;
          const Sn = dt, He = G.current === "none" ? [] : [...Y.children].filter((Yt) => Yt.hasAttribute("data-glass-drop"));
          dt = He.length > 0, ne = He.length > 1 ? He.map((Yt) => ({ x: Yt.offsetLeft + Y.clientLeft + Yt.offsetWidth / 2 - tt / 2, y: Yt.offsetTop + Y.clientTop + Yt.offsetHeight / 2 - lt / 2, r: Yt.offsetWidth / 2, el: Yt })).sort((Yt, Ae) => Yt.x - Ae.x).slice(0, 4) : [], pe.length = 0, Ln = ne.length ? Math.max(0, tt / 2 - (ne[0].x - ne[0].r - Math.max(0, ne[1].x - ne[1].r - ne[0].x - ne[0].r))) : 0, dt !== Sn && rt.wake();
          const pn = rt.resolveColor(Gd(Y.parentElement));
          if (Jt = [pn[0], pn[1], pn[2]], F) {
            const Yt = L.current.optics, Ae = 0.2126 * Jt[0] + 0.7152 * Jt[1] + 0.0722 * Jt[2], ln = Yt?.tintColor || getComputedStyle(Y).getPropertyValue("--glass-tint").trim() || (Ae > 0.5 ? "" : Yt?.dark?.tintColor ?? ""), Kt = ln ? rt.resolveColor(ln) : null, Ze = Kt ? [Kt[0], Kt[1], Kt[2]] : Ae > 0.5 ? [1, 1, 1] : [0, 0, 0], It = 0.2126 * Ze[0] + 0.7152 * Ze[1] + 0.0722 * Ze[2] > 0.5 ? "light" : "dark";
            Y.dataset.glassTone !== It && (Y.dataset.glassTone = It), ht = It === "dark", pt = [Ze, Ze];
            const De = ht ? { ...Yt, ...Yt?.dark } : Yt, de = De?.borderColor && (De.borderAlpha ?? 0) > 0 ? rt.resolveColor(De.borderColor) : null;
            T = de ? [[de[0], de[1], de[2]], [de[0], de[1], de[2]]] : null, I = de ? wt((De?.borderAlpha ?? 0) * de[3]) : 1;
            const ye = (De?.outlineAlpha ?? 0) > 0 ? rt.resolveColor(De?.outlineColor || "#000000") : null;
            z = ye ? { color: [ye[0], ye[1], ye[2]], alpha: wt((De?.outlineAlpha ?? 0) * ye[3]) } : null, St = 1, Lt = !0;
          } else {
            const Yt = "glassReady" in Y.dataset, Ae = Y.style.transition;
            Y.style.transition = "none", Yt && delete Y.dataset.glassReady;
            const ln = getComputedStyle(Y), Kt = rt.resolveColor(ln.backgroundColor), Ze = ln.borderTopStyle === "solid" && parseFloat(ln.borderTopWidth) || 0, It = rt.resolveColor(ln.borderTopColor), De = ln.backgroundImage !== "none" || ln.borderTopStyle !== "solid" && ln.borderTopStyle !== "none";
            Yt && (Y.dataset.glassReady = "", getComputedStyle(Y).backgroundColor), Y.style.transition = Ae;
            const de = xo(Jt, [Kt[0], Kt[1], Kt[2]], Kt[3]), ye = Ze > 0 && It[3] > 0.02 ? xo(de, [It[0], It[1], It[2]], It[3]) : null;
            Ct = De || Kt[3] < 0.02 && !ye;
            const Ke = Lt ? xo(pt[0], pt[1], St) : de, vl = Lt && T ? xo(T[0], T[1], St) : ye ?? de, Kn = Lt && (Ke.some((qa, Pa) => Math.abs(qa - de[Pa]) > 4e-3) || !!T != !!ye);
            pt = [Ke, de], T = ye ? [vl, ye] : null, St = Kn ? 0 : 1, Lt = !0, Kn && rt.wake();
          }
        }
        if (tt < 2 || lt < 2) return null;
        if (Ct)
          return Me && (Me = !1, delete Y.dataset.glassReady), null;
        const Mn = wt(xn.x, -0.12, 1.15), Ie = Math.max(0.5, zt.x), tn = In(1, Math.min(wv, Ma()), Mn) / Ie, en = lt * Sv / Ie, An = ne.length > 0, kn = dt ? wt(Zt.x, 0, An ? 1.2 : 1.06) : 0, Bn = An ? Ln * kn : lt * (1 + G2) * kn, na = Math.max(1, L.current.restHeight ?? lt), wn = lt / 2 * tn + en * he.x, Aa = (tt / 2 - lt / 2) * tn + en * In(ge.x - he.x, ge.x * 0.5, dl(0, 0.15, kn)), aa = An ? Math.ceil((ne[ne.length - 1].x - (tt / 2 - Ln)) * fl.overshoot) + 2 : 0, Wa = Math.max(tt / 2 * tn + en * ge.x, !An && kn > 1e-3 ? Aa + wn : 0), Rn = ot.pulled?.sx ?? 1, vn = ot.pulled?.sy ?? 1, hl = Rn === 1 && vn === 1 ? 0 : Math.max(tt, lt) <= sn.smallUntil ? sn.smallStretchMax : sn.stretchMax, se = b ? Math.ceil(Ap(lt) / 4) + 3 : 0, dn = L.current.optics, Dl = (dn?.shadow ?? 1) > 0, $a = (b ? 34 : 34 * 0.6) * Math.max(0.05, dn?.shadowSoftness ?? 1) * 1.5, Nl = ((b ? 22 : 22 * 0.5) * Math.max(0, dn?.shadowOffset ?? 1) * 1.6 + $a) / Eu, ml = Dl && (dn?.shadowSoftness ?? 1) > 1 ? Math.ceil(na * $a / Eu) + 8 : 0, gl = dn?.bendMode !== "bezel" ? 0 : dn.bendDepth === void 0 ? Math.min(0.3 * Math.min(tt, lt), 36) : wt(dn.bendDepth) * Math.min(tt, lt) / 2, jn = gl > 0 ? { depth: gl, bend: (dn?.refraction ?? 2) * 0.5 * gl, zoom: dn?.zoom, split: 0.2 * Math.max(0, dn?.dispersion ?? 0.6), shine: dn?.rimShine } : void 0, x = jn && jn.bend < 0 ? Math.ceil(-jn.bend) + 2 : 0, S = Math.max(8, Math.ceil(Wa * (1 + hl) - tt / 2 + 2), se, aa, ml, x), Z = Math.max(10, Math.ceil(wn * (1 + hl) - lt / 2 + 2), se, Math.ceil(ml / 3), x), K = Math.max(Dl ? Math.round(na * Math.max(0.8, Nl + 0.08) + 4) + (ml ? 8 : 0) : Z, x), A = Z + (D > 0 || U > 0 ? (Pf - (Math.ceil(lt) + Z + K) % Pf) % Pf : 0), V = D > 0 && !k ? (If - (Math.ceil(tt) + 2 * S) % If) % If : 0, J = `${S + tt / 2}px ${A + lt / 2}px`, it = Rn === 1 && vn === 1 ? "" : `${(1 / Rn).toFixed(6)} ${(1 / vn).toFixed(6)}`;
        (it !== sa || it && J !== ta) && (j.style.transformOrigin = ta = J, j.style.scale = sa = it);
        const gt = Y.getBoundingClientRect(), mt = wt(xn.x), vt = na / Eu, Nt = In(Eu * 0.42, 62, mt), Tt = Ut === null ? 999 : Ut * (wn / (lt / 2)), kt = $t ? $t.map((le) => le * (wn / (lt / 2))) : void 0, { tint: Vt, blur: ke, optics: Bt } = L.current, nn = Math.max(wt(Bt?.light ?? 1, 0, 3), 1e-4), Ee = lt * 0.34 * vn * dl(0, 0.15, kn) * (1 - dl(0.8, 1, kn)), Qe = Math.hypot(wn * vn, Bn * tn * Rn / 2) - wn * vn, an = An ? ne.flatMap((le, Ge) => {
          const qt = Math.min(Dn[Ge]?.x ?? 0, 1 + fl.overshoot), Gt = In(fl.seed, 1, dl(0, Math.min(1, fl.grown + Ge * fl.grownStep), qt)), Sn = In(In(ne[0].x, le.x, wt(fl.from)), le.x, qt);
          if (Fe(Ge, Sn - le.x, Gt, wt(qt)), qt <= 1e-3) return [];
          const He = na * fl.softness * dl(0, 0.15, qt) * (1 - dl(0.8, 1, qt));
          return [{ x: Sn, y: le.y, r: le.r * Gt, k: He * (1 - 0.6 * cn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -S - Y.clientLeft,
          top: -A - Y.clientTop,
          width: tt + 2 * S + V,
          height: lt + A + K,
          unit: vt,
          cx: S + tt / 2,
          cy: A + lt / 2,
          hx: ((tt / 2 - Bn / 2) * tn + en * ge.x) * Rn,
          hy: wn * vn,
          radius: Tt,
          corners: kt,
          bodyX: -Bn / 2 * tn * Rn,
          droplets: an,
          droplet: !An && kn > 1e-3 ? {
            x: Aa * Rn,
            r: wn * vn,
            k: In(Ee, Math.min(Ee, 4 * Qe), cn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (Ut === null ? Nt : Math.min(Nt, Tt / vt * 1.2)) * Math.max(0.05, Bt?.bevel ?? 1),
          band: Ut === null || dt ? void 0 : Nt * 0.35 * Math.max(0.05, Bt?.bendDepth ?? 1),
          shadow: 0.12 * In(0.55, 1, mt) * Math.max(0, Bt?.shadow ?? 1) / nn,
          shadowSoftness: 34 * In(0.6, 1, mt) * Math.max(0.05, Bt?.shadowSoftness ?? 1),
          shadowOffset: 22 * In(0.5, 1, mt) * Math.max(0, Bt?.shadowOffset ?? 1),
          shadowFlush: Bt?.shadowFlush,
          strength: nn,
          tune: Bt && {
            rim: Bt.rim,
            rimWidth: Bt.rimWidth,
            fresnel: Bt.fresnel,
            inner: Bt.inner,
            reflection: Bt.reflection,
            caustic: Bt.caustic,
            mirror: Bt.mirror,
            bendCurve: Bt.bendCurve,
            bendDepth: Bt.bendDepth,
            saturation: Bt.saturation,
            frostEdge: Bt.frostEdge
          },
          color: xo(pt[0], pt[1], St),
          border: T ? xo(T[0], T[1], St) : void 0,
          borderAlpha: F ? I : void 0,
          borderWidth: F ? Bt?.borderWidth : void 0,
          outline: F && z ? { ...z, width: Math.max(0, Bt?.outlineWidth ?? 1) } : void 0,
          surface: Jt,
          edgeClear: 0.2,
          cursorLight: Bt?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: F ? {
            height: na,
            live: f,
            paint: (le, Ge) => {
              const qt = Y.getBoundingClientRect(), Gt = { left: qt.left + (qt.width - tt) / 2 - S, top: qt.top + (qt.height - lt) / 2 - A, width: tt + 2 * S + V, height: lt + A + K };
              D2(le, (c ? Y.closest(c) : null) ?? document.body, Gt, Ge, {
                skip: (Sn) => Sn === Y || Sn.hasAttribute("data-glass-skip") || !!m && Sn.matches(m),
                onStale: Dt
              });
            }
          } : void 0,
          refraction: F ? {
            paint: (le) => {
              le.translate(S, A);
              const Ge = N2(Jt), qt = Ge !== ct.fill;
              ct.fill = Ge, le.fillStyle = Ge, le.fillRect(-S, -A, tt + 2 * S + V, lt + A + K);
              const Gt = (c ? Y.closest(c) : null) ?? document.body, Sn = Y.getBoundingClientRect(), He = Sn.left + (Sn.width - tt) / 2, pn = Sn.top + (Sn.height - lt) / 2, Yt = le.canvas, Ae = `${Yt.width}:${Yt.height}:${Math.round(He * 2)}:${Math.round(pn * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, ln = performance.now();
              ct.ctx || (ct.ctx = ct.canvas.getContext("2d"));
              const Kt = { left: He - S, top: pn - A, right: He + tt + S, bottom: pn + lt + K }, Ze = He - ct.lx + scrollX - ct.sx, It = pn - ct.ly + scrollY - ct.sy, De = ct.pinned.filter((on) => {
                const ve = on.getBoundingClientRect();
                return ve.width > 0 && ve.height > 0 && ve.right > Kt.left && ve.left < Kt.right && ve.bottom > Kt.top && ve.top < Kt.bottom;
              }), de = scrollX === ct.sx && scrollY === ct.sy ? De.every((on) => ct.painted.includes(on)) : ct.rigid && !De.length && !ct.pins.some((on) => on.right > Ze - S && on.left < Ze + tt + S && on.bottom > It - A && on.top < It + lt + K), ye = !f && de && ct.size === `${Yt.width}:${Yt.height}` && Math.abs(Ze) < 0.05 && Math.abs(It) < 0.05, Ke = le.getTransform(), vl = Ae !== ct.key, Kn = !f && ct.ex + ct.ey > 0 && de && Ke.a === ct.a && Ke.d === ct.d && Ze - S > ct.box.left - 0.05 && It - A > ct.box.top - 0.05 && Ze + tt + S < ct.box.right + 0.05 && It + lt + K < ct.box.bottom + 0.05, qa = ct.scrolled;
              ct.scrolled = !1, ct.near !== ot.near && (ct.near = ot.near, ct.stale = !0);
              const Pa = ln - ct.at > (f ? 12 : 120), Ga = ye && qa, Jn = !!ct.ctx && (ct.stale || (Kn ? qt : vl && !ye || Pa && !Ga));
              if (clearTimeout(ct.timer), ct.timer = 0, ct.ctx && Jn) {
                ct.stale = !1, ct.key = Ae, ct.at = ln, ct.size = `${Yt.width}:${Yt.height}`, ct.lx = He, ct.ly = pn, ct.sx = scrollX, ct.sy = scrollY;
                const on = f ? 0 : D, ve = f ? 0 : U, ja = Math.round(on * Ke.a), Xa = Math.round(ve * Ke.d);
                ct.ex = ja, ct.ey = Xa, ct.a = Ke.a, ct.d = Ke.d, ct.e = Ke.e, ct.f = Ke.f, ct.box = { left: -S - on, top: -A - ve, right: tt + S + on, bottom: lt + K + ve };
                const un = { left: Kt.left - on, top: Kt.top - ve, right: Kt.right + on, bottom: Kt.bottom + ve };
                (ct.canvas.width !== Yt.width + 2 * ja || ct.canvas.height !== Yt.height + 2 * Xa) && (ct.canvas.width = Yt.width + 2 * ja, ct.canvas.height = Yt.height + 2 * Xa);
                const yt = ct.ctx;
                yt.setTransform(1, 0, 0, 1, 0, 0), yt.clearRect(0, 0, ct.canvas.width, ct.canvas.height), yt.setTransform(Ke.a, Ke.b, Ke.c, Ke.d, Ke.e + ja, Ke.f + Xa);
                const Je = { pinned: [], touched: !1, loose: !1 };
                Ts(yt, Gt, {
                  origin: { left: He, top: pn },
                  region: un,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Kt,
                  skip: (Ne) => Ne === Y || Ne.hasAttribute("data-glass-skip") || !!ot.near?.includes(Ne) || !!m && Ne.matches(m),
                  onStale: () => {
                    ct.stale = !0, ot.dirty = !0, rt.wake();
                  },
                  found: Je
                }), ct.pinned = Je.pinned, ct.rigid = !Je.loose, ct.painted = [], ct.pins = [];
                for (const Ne of Je.touched ? Je.pinned : []) {
                  const Be = Ne.getBoundingClientRect();
                  Be.width > 0 && Be.height > 0 && Be.right > Kt.left && Be.left < Kt.right && Be.bottom > Kt.top && Be.top < Kt.bottom && (ct.painted.push(Ne), ct.pins.push({ left: Be.left - He, top: Be.top - pn, right: Be.right - He, bottom: Be.bottom - pn }));
                }
              }
              le.save(), le.setTransform(1, 0, 0, 1, 0, 0);
              const be = Kn && !Jn, ga = be ? -Math.round(ct.ex + ct.a * Ze + ct.e - Ke.e) : -ct.ex, Ra = be ? -Math.round(ct.ey + ct.d * It + ct.f - Ke.f) : -ct.ey;
              le.drawImage(ct.canvas, ga, Ra), le.restore(), (be ? !ye || !qa && ln - ct.at > fs.after : Ga && Pa && !Jn) && j2(
                (on) => ct.timer = on,
                () => {
                  ct.stale = !0, ot.repaint = !0, rt.wake();
                }
              );
              const va = `${Yt.width}:${Yt.height}:${ga}:${Ra}`, pl = va !== ct.read;
              return ct.read = va, be && pl && (Cp = ln), Jn || qt || pl;
            },
            refract: In(44, 37, mt) * Math.max(0, Bt?.refraction ?? 1),
            magnify: Math.max(0, Bt?.magnify ?? 0),
            dispersion: Math.max(0, Bt?.dispersion ?? 0.12),
            blurCenter: Math.max(0, Bt?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, Bt?.clearBlurEdge ?? 2.2),
            frost: wt(ht ? Bt?.dark?.tint ?? Vt : Vt),
            blur: ke,
            blurMix: Bt?.frostMix,
            radial: Bt?.bendMode === "radial" ? 0.065 * Math.max(0, Bt?.refraction ?? 1) : void 0,
            bezel: jn
          } : void 0,
          screenX: gt.left + gt.width / 2,
          screenY: gt.top + gt.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: gt.width / Math.max(tt * Rn, 1e-3)
        };
      },
      drawn: () => {
        Me || (Me = !0, Y.dataset.glassReady = "");
      },
      lost: () => {
        delete Y.dataset.glassReady, ot.grow = 1;
      }
    }, _t = () => Y.matches(":disabled, [aria-disabled='true']"), Dt = () => {
      ot.dirty = !0, rt.wake();
    };
    P.current = Dt, Et.current = () => {
      !b || Y.matches(":disabled") || (dt && G.current === "merged" && Zt.x >= Mv ? Le = !0 : We(), Dt());
    }, W.current = () => {
      !b || Y.matches(":disabled") || (Mt && (ge.v += ts.x, he.v += ts.y), fn = Math.max(0, at.current ?? Tv), rt.light(ot), Dt());
    }, Ev.set(Y, () => {
      rt.light(ot), Dt();
    });
    const ae = () => Ev.delete(Y), we = () => {
      !b || _t() || (st = !0, rt.wake());
    }, oe = () => {
      st = !1, rt.wake();
    }, Pt = (Ft) => {
      !b || Ft.pointerType !== "mouse" || _t() || (Mt = !0, Dt());
    }, jt = () => {
      st = !1, Mt = !1, Dt();
    }, Xt = (v ? Y.closest(v) : null) ?? Y;
    Xt !== Y && (ot.pressArea = Xt), Xt.addEventListener("pointerdown", we), Xt.addEventListener("pointerup", oe), Xt.addEventListener("pointercancel", oe), Xt.addEventListener("pointerenter", Pt), Xt.addEventListener("pointerleave", jt);
    const _e = new IntersectionObserver(([Ft]) => {
      ot.visible = Ft.isIntersecting, Dt();
    });
    _e.observe(Y);
    const $e = new ResizeObserver(Dt);
    $e.observe(Y), Y.addEventListener("glass-measure", Dt);
    const Pe = new MutationObserver(Dt);
    Pe.observe(Y, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const Nn = (Ft) => {
      const Mn = Ft.target instanceof Element ? Ft.target : null;
      if (!Mn) ct.scrolled = !0;
      else if (Mn.contains(Y)) ct.stale = !0;
      else {
        const Ie = Mn.getBoundingClientRect(), tn = j.getBoundingClientRect();
        if (!(Ie.right > tn.left && Ie.left < tn.right && Ie.bottom > tn.top && Ie.top < tn.bottom)) return;
      }
      ot.repaint = !0, rt.wake();
    };
    return F && addEventListener("scroll", Nn, { passive: !0, capture: !0 }), rt.add(ot), () => {
      rt.remove(ot), clearTimeout(ct.timer), ut.clearRect(0, 0, j.width, j.height), _e.disconnect(), $e.disconnect(), Y.removeEventListener("glass-measure", Dt), Pe.disconnect(), removeEventListener("scroll", Nn, { capture: !0 }), Xt.removeEventListener("pointerdown", we), Xt.removeEventListener("pointerup", oe), Xt.removeEventListener("pointercancel", oe), Xt.removeEventListener("pointerenter", Pt), Xt.removeEventListener("pointerleave", jt), delete Y.dataset.glassReady, delete Y.dataset.glassTone, Y.style.removeProperty("--glass-bend");
      for (const Ft of ne) for (const Mn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Ft.el.style.removeProperty(Mn);
      j.style.scale = "", P.current = null, W.current = null, Et.current = null, ae();
    };
  }, [l, c, f, D, U, k, m, v, p, b, M]), /* @__PURE__ */ bt.jsxs(bt.Fragment, { children: [
    /* @__PURE__ */ bt.jsx(Op, {}),
    /* @__PURE__ */ bt.jsx(
      "canvas",
      {
        ref: X,
        "aria-hidden": !0,
        style: { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 }
      }
    )
  ] });
}
const $n = {
  span: 420,
  reach: 1.15,
  peek: 0.08,
  tight: 28,
  pull: 0.16,
  falloff: 0.45,
  haze: 16,
  crest: 22,
  trough: 8,
  wake: 14,
  split: 2
}, V2 = 120, Q2 = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, Z2 = `#version 300 es
precision highp float;
in vec2 vUV;
out vec4 outColor;
uniform sampler2D uPage;
uniform vec2  uRes;     // the field, CSS px
uniform float uDpr;
uniform vec2  uO;       // the point, CSS px from the field's top left
uniform float uSpan;    // the length the lean is measured by, CSS px
uniform float uReach;   // where the field ends, CSS px from the point
uniform float uScale;   // 0..1, how hard the page moves, by the span
uniform float uGather;  // 0..1, pull towards the point (a lean its caller drives: up to 2)
uniform float uHaze;    // 0..1, how much the gather softens
uniform float uFront;   // the crest, CSS px from the point
uniform float uWidth;   // crest half-width, CSS px
uniform float uRing;    // 0..1, ripple strength (fades as it travels)
uniform vec2  uLean;    // the pull at the point, and the share of the span it fades over
uniform vec4  uWave;    // the haze, the crest, the trough and the wake, CSS px
uniform float uSplit;   // how far apart the colours are read at the crest, CSS px
uniform vec4  uKeep;    // what is left as it is: its centre and its half size, CSS px (no size: nothing is)
uniform float uKeepR;   // its corner radius, CSS px

vec4 page(vec2 p, float lod) {
  return textureLod(uPage, clamp(p / uRes, vec2(0.0), vec2(1.0)), lod);
}

vec4 soft(vec2 p, float r) {
  if (r < 0.4) return page(p, 0.0);
  float lod = max(0.0, log2(r * uDpr / 5.0));
  vec4 acc = page(p, lod);
  for (int i = 1; i < 16; i++) {
    float fi = float(i);
    float a = fi * 2.39996;
    acc += page(p + vec2(cos(a), sin(a)) * sqrt(fi / 16.0) * r, lod);
  }
  return acc / 16.0;
}

void main() {
  vec2 px = vUV * uRes;
  vec2 d = px - uO;
  float dist = length(d);
  vec2 dir = dist > 0.001 ? d / dist : vec2(0.0);
  // The field ends where nothing is moved any more: past it the page itself shows.
  float within = 1.0 - smoothstep(0.6 * uReach, uReach, dist);

  // Gather: read further out near the point, so the page there is drawn in towards it. The
  // softening rings it: the point is where something is about to stand, and the blur comes in around it.
  float near = exp(-dist / (uLean.y * uSpan));
  vec2 move = d * uGather * uLean.x * near;
  float blur = uHaze * uWave.x * uScale * near * near * smoothstep(48.0, 48.0 + 0.22 * uSpan, dist);

  // The crest pushes the page on as it passes and a weaker trough behind it pulls back, so the
  // surface ripples and springs flat. It runs out of the point, every way alike.
  float u = (dist - uFront) / uWidth;
  float crest = exp(-u * u);
  float trough = exp(-pow((u + 2.6) / 1.4, 2.0));
  move -= dir * (crest * uWave.y - trough * uWave.z) * uRing * uScale;
  // Heaviest just behind the crest, easing out ahead of it and over a longer run behind.
  blur += uWave.w * uScale * uRing * exp(-pow((u * 0.5 + 0.2) / 0.9, 2.0));

  move *= within;
  blur *= within;

  // The picture shows only where it differs from the page under it.
  float shown = smoothstep(0.2, 1.2, length(move) + blur);
  // What was pressed is left as it is, live: the page leans in around it.
  if (uKeep.z > 0.0) {
    vec2 q = abs(px - uKeep.xy) - uKeep.zw + uKeepR;
    shown *= smoothstep(-0.5, 0.5, length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uKeepR);
  }
  // Where it does not show, the picture is not read at all. (Only this: the lines above stay as
  // they are written. Keeping the ripple's own lines for when a ripple runs would spare three
  // exponentials a pixel, and the compiler then rounds one value in two million another way.)
  if (shown <= 0.0) {
    outColor = vec4(0.0);
    return;
  }

  vec2 sp = px + move;
  vec4 col = soft(sp, blur);

  // A hairline of colour either side of the crest, as soft as the page around it.
  float split = crest * uRing * uSplit * uScale * within;
  if (split > 0.3) {
    float lod = max(0.0, log2(blur * uDpr / 5.0));
    col.r = page(sp + dir * split, lod).r;
    col.b = page(sp - dir * split, lod).b;
  }

  outColor = vec4(col.rgb * shown, shown);
}`, es = 0.19;
function K2(l, i, r, s) {
  const c = (m) => m * l * Math.exp(-m / r) + i * Math.exp(-2 * m / r);
  if (l * r / Math.E + i * Math.exp(-96 / r) < es) return 0;
  if (c(s) >= es) return s;
  let f = Math.min(r, s);
  if (c(f) < es) return f;
  let h = s;
  for (let m = 0; m < 24; m++) {
    const v = (f + h) / 2;
    c(v) >= es ? f = v : h = v;
  }
  return h;
}
let wo;
function Dp() {
  if (wo !== void 0) return wo;
  wo = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), r = document.createElement("canvas"), s = r.getContext("2d");
  if (!i || !s) return null;
  const c = (b, g) => {
    const w = i.createShader(b);
    return w ? (i.shaderSource(w, g), i.compileShader(w), w) : null;
  }, f = c(i.VERTEX_SHADER, Q2), h = c(i.FRAGMENT_SHADER, Z2), m = i.createProgram();
  if (!f || !h || !m) return null;
  if (i.attachShader(m, f), i.attachShader(m, h), i.linkProgram(m), !i.getProgramParameter(m, i.LINK_STATUS)) {
    for (const b of [f, h]) i.getShaderParameter(b, i.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", i.getShaderInfoLog(b));
    return null;
  }
  i.useProgram(m), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const v = i.getAttribLocation(m, "aPos");
  i.enableVertexAttribArray(v), i.vertexAttribPointer(v, 2, i.FLOAT, !1, 0, 0), i.uniform1i(i.getUniformLocation(m, "uPage"), 0);
  const p = {};
  for (const b of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) p[b] = i.getUniformLocation(m, b);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-glass-gather", ""), l.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    To?.end(), wo = null;
  }), wo = { canvas: l, gl: i, at: p, tex: null, tw: 0, th: 0, picture: r, ctx: s }, wo;
}
let To = null;
function J2(l, i, r, s) {
  if (!W2()) return null;
  const c = Nu(), f = Dp();
  if (!c || !f) return null;
  const { canvas: h, gl: m, at: v, picture: p, ctx: b } = f, g = Math.max(120, i.span ?? $n.span), w = g * $n.reach, M = Math.max(0, Math.floor(l.x - w)), R = Math.max(0, Math.ceil(i.above ?? 0), Math.floor(l.y - w)), O = Math.min(innerWidth, Math.ceil(l.x + w)), X = Math.min(innerHeight, Math.ceil(l.y + w)), G = O - M, D = X - R;
  if (G < 8 || D < 8) return null;
  const U = Math.min(2, devicePixelRatio || 1), k = To?.gather ?? 0;
  To?.end();
  const L = (z) => z.hasAttribute("data-glass-skip") || !!i.skip?.(z);
  let P = !1;
  const W = () => {
    P = !1, b.setTransform(U, 0, 0, U, 0, 0), b.fillStyle = Gd(document.body), b.fillRect(0, 0, G, D), Ts(b, document.body, { origin: { left: M, top: R }, region: { left: M, top: R, right: O, bottom: X }, skip: L, onStale: () => {
      P = !0;
    } }), m.texSubImage2D(m.TEXTURE_2D, 0, 0, 0, m.RGBA, m.UNSIGNED_BYTE, p), m.generateMipmap(m.TEXTURE_2D);
  }, at = () => document.getAnimations().some((z) => {
    if (z.playState !== "running") return !1;
    const ht = z.effect?.target;
    if (!ht) return !1;
    for (let Ct = ht; Ct; Ct = Ct.parentElement) if (L(Ct)) return !1;
    const St = ht.getBoundingClientRect();
    return St.width > 0 && St.height > 0 && St.right > M && St.left < O && St.bottom > R && St.top < X;
  });
  p.width = Math.round(G * U), p.height = Math.round(D * U), h.width = p.width, h.height = p.height, h.style.left = `${M}px`, h.style.top = `${R}px`, h.style.width = `${G}px`, h.style.height = `${D}px`, m.viewport(0, 0, h.width, h.height), m.activeTexture(m.TEXTURE0), !f.tex || f.tw !== p.width || f.th !== p.height ? (f.tex && m.deleteTexture(f.tex), f.tex = m.createTexture(), m.bindTexture(m.TEXTURE_2D, f.tex), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_S, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_T, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MAG_FILTER, m.LINEAR), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MIN_FILTER, m.LINEAR_MIPMAP_LINEAR), m.texStorage2D(m.TEXTURE_2D, Math.floor(Math.log2(Math.max(p.width, p.height))) + 1, m.RGBA8, p.width, p.height), f.tw = p.width, f.th = p.height) : m.bindTexture(m.TEXTURE_2D, f.tex), W();
  let Et = performance.now();
  const Rt = wt(g / 600, 0.25, 1), $ = 0.5 * w / Math.sqrt($n.tight);
  m.uniform2f(v.uRes, G, D), m.uniform1f(v.uDpr, U), m.uniform2f(v.uO, l.x - M, l.y - R), m.uniform1f(v.uSpan, g), m.uniform1f(v.uReach, w), m.uniform1f(v.uScale, Rt), m.uniform1f(v.uWidth, $);
  const j = $n.pull, Y = $n.falloff * g, ut = (i.haze ?? $n.haze) * Rt;
  m.uniform2f(v.uLean, j, $n.falloff), m.uniform4f(v.uWave, i.haze ?? $n.haze, $n.crest, $n.trough, $n.wake), m.uniform1f(v.uSplit, $n.split);
  const rt = i.keep && parseFloat(getComputedStyle(i.keep).borderTopLeftRadius) || 0;
  let F = "";
  const tt = () => {
    const z = i.keep?.getBoundingClientRect(), ht = z ? `${z.left},${z.top},${z.width},${z.height}` : "";
    !z || ht === F || (F = ht, m.uniform4f(v.uKeep, z.left + z.width / 2 - M, z.top + z.height / 2 - R, z.width / 2, z.height / 2), m.uniform1f(v.uKeepR, Math.min(z.width / 2, z.height / 2, rt)));
  };
  m.uniform4f(v.uKeep, 0, 0, 0, 0), m.uniform1f(v.uKeepR, 0), tt();
  const lt = performance.now();
  let dt = !1, Ut = () => {
  };
  const $t = () => {
    dt || (dt = !0, Ut(), removeEventListener("scroll", Jt, { capture: !0 }), removeEventListener("resize", $t), h.remove(), To === pt && (To = null));
  }, Jt = () => {
    s?.() || $t();
  }, pt = { end: $t, gather: k };
  To = pt;
  let T = !0;
  const I = () => {
    if (dt) return !1;
    const z = performance.now();
    s?.() || (P ? W() : z - Et >= V2 && (Et = z, at() && W())), i.keep?.isConnected && !s?.() && tt();
    const ht = r(z - lt, k, w);
    if (!ht)
      return $t(), !1;
    pt.gather = ht.gather;
    const St = ht.ring > 0 ? w : K2(Math.abs(ht.gather) * j, Math.abs(ht.haze) * ut, Y, w);
    if (St <= 0)
      return T || (T = !0, m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT)), !0;
    T = !1, m.uniform1f(v.uGather, ht.gather), m.uniform1f(v.uHaze, ht.haze), m.uniform1f(v.uFront, ht.front), m.uniform1f(v.uRing, ht.ring), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT);
    const Ct = Math.max(0, Math.floor((l.x - M - St - 1) * U)), Lt = Math.min(h.width, Math.ceil((l.x - M + St + 1) * U)), st = Math.max(0, Math.floor((l.y - R - St - 1) * U)), Mt = Math.min(h.height, Math.ceil((l.y - R + St + 1) * U)), Me = Lt - Ct < h.width || Mt - st < h.height;
    return Me && (m.enable(m.SCISSOR_TEST), m.scissor(Ct, h.height - Mt, Math.max(0, Lt - Ct), Math.max(0, Mt - st))), m.drawArrays(m.TRIANGLES, 0, 3), Me && m.disable(m.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Jt, { capture: !0, passive: !0 }), addEventListener("resize", $t), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT), document.body.appendChild(h), Ut = c.drive(I), { end: $t, canvas: h };
}
function W2() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!Nu() && !!Dp();
}
const Rv = 2;
function $2(l, i = {}) {
  let r = 0, s = 0, c = 0, f = 0, h = !1;
  const m = J2(
    l,
    i,
    (v, p, b) => ({ gather: r, haze: s, front: c * b, ring: f }),
    () => h
  );
  return m && {
    lean: (v, p = v) => {
      r = wt(v, 0, Rv), s = wt(p);
    },
    ripple: (v, p) => {
      c = wt(v), f = wt(p, 0, Rv);
    },
    still: () => {
      h = !0;
    },
    end: m.end,
    canvas: m.canvas
  };
}
const Cv = {
  colorful: {
    colors: [
      [255, 201, 21],
      [126, 196, 255],
      [180, 40, 230],
      [235, 100, 160],
      [255, 176, 122],
      [154, 160, 255],
      [127, 217, 238]
    ],
    ahead: [255, 122, 182],
    behind: [90, 190, 255]
  },
  green: {
    colors: [
      [53, 186, 0],
      [140, 235, 90],
      [0, 196, 110],
      [190, 250, 130],
      [40, 160, 60],
      [110, 225, 160],
      [90, 210, 40]
    ],
    ahead: [196, 255, 120],
    behind: [0, 150, 70]
  }
};
function P2(l) {
  const i = {
    type: l,
    anticipation: 0.5,
    travel: 2.28,
    launchGap: 0,
    linger: -0.35,
    rimFade: 3.03,
    returnSpeed: 1.45,
    pull: 24,
    inhale: 56,
    gatherGlow: 0.33,
    gatherDots: 1,
    amplitude: 34,
    lensWidth: 150,
    aberration: 0.78,
    swell: 22,
    blur: 18,
    blurAhead: 90,
    blurBehind: 240,
    lead: 130,
    tail: 300,
    strength: 0.92,
    rimWidth: 14,
    rimUnevenness: 1,
    rimStrength: 0.82,
    rimSoftness: 343,
    cornerRadius: 62,
    rimPulse: 0.6,
    hairlineWidth: 1.5,
    hairlineOpacity: 0.9,
    hairlineWhite: 0.95,
    hairlineLinger: 0.47,
    hairlineFade: 3,
    orientation: 0.5,
    particleCount: 64,
    particleSize: 1.8,
    particleReach: 150,
    particleFlight: 30,
    particleGap: 24,
    particleLife: 2.19,
    particleSpread: 1,
    palette: Cv.colorful
  };
  return l !== "center" ? i : {
    ...i,
    anticipation: 0.25,
    travel: 3.43,
    rimFade: 2.51,
    hairlineLinger: 0.96,
    strength: 0.6,
    rimStrength: 0.6,
    aberration: 0,
    gatherGlow: 0,
    gatherDots: 0,
    particleCount: 89,
    particleLife: 3.93,
    particleSpread: 0.64,
    palette: Cv.green,
    cornerRadius: 48,
    pull: 14.4,
    inhale: 33.6,
    amplitude: 20.4,
    lensWidth: 90,
    swell: 13.2,
    blur: 10.8,
    blurAhead: 54,
    blurBehind: 144,
    lead: 78,
    tail: 180,
    rimSoftness: 205.8,
    particleReach: 90,
    particleFlight: 18,
    particleGap: 11
  };
}
function Np(l) {
  return l.anticipation + Math.max(l.travel * 0.6, l.linger + l.rimFade, l.linger + l.hairlineLinger + l.hairlineFade, l.particleLife);
}
function jd(l, i, r, s) {
  const c = (f, h, m) => {
    const v = 1 - f;
    return 3 * v * v * f * h + 3 * v * f * f * m + f * f * f;
  };
  return (f) => {
    if (f <= 0) return 0;
    if (f >= 1) return 1;
    let h = 0, m = 1;
    for (let v = 0; v < 24; v++) {
      const p = (h + m) / 2;
      c(p, l, r) < f ? h = p : m = p;
    }
    return c((h + m) / 2, i, s);
  };
}
const Bp = jd(0.22, 1, 0.36, 1);
let xu = [0.22, 1, 0.36, 1], zv = Bp;
function I2(l) {
  const i = l.easeX1 ?? 0.22, r = l.easeY1 ?? 1, s = l.easeX2 ?? 0.36, c = l.easeY2 ?? 1;
  return i === 0.22 && r === 1 && s === 0.36 && c === 1 ? Bp : ((i !== xu[0] || r !== xu[1] || s !== xu[2] || c !== xu[3]) && (xu = [i, r, s, c], zv = jd(Math.min(Math.max(i, 0), 1), r, Math.min(Math.max(s, 0), 1), c)), zv);
}
const Ov = jd(0.42, 0, 0.58, 1), Pn = (l, i, r) => {
  const s = Math.min(Math.max((r - l) / (i - l), 0), 1);
  return s * s * (3 - 2 * s);
};
function Up() {
  return {
    ox: 0,
    oy: 0,
    tilt: 0,
    spine: 0,
    radius: 0,
    moved: 0,
    squash: 1,
    time: 0,
    energy: 0,
    swell: 0,
    width: 0,
    height: 0,
    gravity: 0,
    glow: 0,
    clearRadius: 0,
    hairClearRadius: 0,
    rim: 0,
    sparkle: 0,
    flying: 0,
    launched: !1,
    hasCleared: !1,
    ring: !1,
    sideways: !1,
    hold: 0
  };
}
const ys = 60, tx = 1.4, ex = 0.22, nx = 0.5, ax = 100, lx = 0.45, ix = 0.2, ox = 0.55;
function ux(l, i, r, s, c, f, h) {
  const m = Np(c), v = Math.min(Math.max(l, 0), 1) * m, p = v - c.anticipation, b = Pn(0, Math.max(c.anticipation, 1e-3), v), g = Math.min(Math.max(p / c.travel, 0), 1), w = I2(c)(g), M = c.type === "center", R = c.type === "horizontal", O = M ? 1 : tx, X = i.x + i.w / 2, G = i.y + i.h / 2, D = Math.min(i.w, i.h) / 2, U = R ? i.h : i.w, k = M ? 0 : Math.max(0, U / 2 - D), L = R ? Math.PI / 2 : 0, P = Math.cos(L), W = Math.sin(L);
  let at = 0;
  const Et = at * U / 2 * c.orientation, Rt = at * c.orientation * lx, $ = L + Rt, j = Pn(0, 0.45, w), Y = Math.cos($), ut = Math.sin($);
  let rt = 0;
  for (let I = 0; I < 4; I++) {
    const z = (I & 1 ? r : 0) - X - Et * P, ht = (I & 2 ? s : 0) - G - Et * W;
    rt = Math.max(rt, Math.hypot((Y * z + ut * ht) * O, -ut * z + Y * ht));
  }
  const F = rt + (c.swell + ys) * O, tt = 1 - Pn(ix, ox, g), lt = D + Math.max(c.launchGap, 0), dt = p < 0 ? lt + c.inhale * (1 - b) : lt + (F + ax - lt) * w, Ut = Math.min(nx * Math.max(c.gatherGlow, 0), 1), $t = D - c.rimSoftness, Jt = rt + (c.rimSoftness + c.swell) * O, pt = h ?? Up(), T = Pn(0, 0.1, w);
  return pt.ox = X + Et * T * P, pt.oy = G + Et * T * W, pt.tilt = L + Rt * T, pt.spine = k * (1 - j), pt.radius = dt, pt.moved = w, pt.squash = 1 + (O - 1) * Pn(0, 0.5, w), pt.time = v, pt.energy = Pn(0, 0.05, g) * tt, pt.swell = c.swell * Pn(0, 0.3, w), pt.width = r, pt.height = s, pt.gravity = c.pull * b * (1 - Pn(0, ex, p)), pt.glow = p < 0 ? Ut * b : (Ut + (1 - Ut) * Pn(0, 0.07, g)) * tt, pt.clearRadius = $t + (Jt - $t) * Ov((p - c.linger) / Math.max(c.rimFade, 0.01)), pt.hairClearRadius = $t + (Jt - $t) * Ov((p - c.linger - c.hairlineLinger) / Math.max(c.hairlineFade, 0.01)), pt.rim = c.rimStrength * Pn(0, 0.1, g) * (1 - Pn(0.9, 1, v / m)), pt.sparkle = Pn(0, Math.max(c.anticipation, 1e-3) * 0.35, v), pt.flying = Math.max(p, 0), pt.launched = p > 0, pt.hasCleared = dt > F, pt.ring = M, pt.sideways = R, pt.hold = M ? D : 0, pt;
}
const Ro = 7, rx = new Float32Array(Ro * 3), ed = (l, i, r) => {
  const s = Math.sin(l * i + r) * 43758.5453;
  return s - Math.floor(s);
};
function sx(l, i, r, s, c) {
  const f = Math.max(i / 2 - s, 0), h = Math.max(r / 2 - s, 0), m = 4 * (f + h + 0.5 * Math.PI * s), v = rx;
  for (let p = 0; p < Ro; p++) {
    const b = ed(p, 12.9898, 1.3), g = ed(p, 78.233, 4.1), w = ed(p, 39.425, 2.7), M = m * (p + 0.35 * b) / Ro + l * (-22 + 44 * g) * (1 + 2 * c), R = m / Ro * (0.2 + 0.25 * w), O = (0.25 + 0.3 * c) * Math.sin(l * (1.1 + 1.2 * b) * (1 + c) + p * 2.4);
    v[p * 3] = M, v[p * 3 + 1] = R, v[p * 3 + 2] = (0.2 + 2.6 * g) * (1 + O);
  }
  return v;
}
const cx = 0.22, fx = 0.3, ns = (l, i, r) => {
  const s = Math.sin(l * 12.9898 + i * 78.233 + r * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
function dx(l) {
  const i = [];
  for (let r = 0; r < Math.round(l.particleCount); r++) {
    const s = r + 1, c = (h) => s * h % 1, f = c(0.5497004779);
    i.push({
      index: s,
      column: (c(0.7548776662) * 2 - 1) * 0.92,
      heading: c(0.7548776662) * 2 * Math.PI,
      pace: 0.35 + 0.72 * Math.sqrt(c(0.8191725134)),
      drift: 15 + 50 * c(0.6710436067),
      sway: 3 + 11 * c(0.4142135624),
      swayRate: 2.5 + 3.5 * c(0.7320508076),
      twinkleRate: 8 + 12 * c(0.2360679775),
      phase: c(0.6180339887) * 2 * Math.PI,
      life: l.particleLife * (0.4 + 0.6 * c(0.6457513111)),
      size: l.particleSize * (0.55 + 0.45 * f * f),
      brightness: 0.3 + 0.7 * c(0.6055512755),
      hop: 0.16 + 0.14 * c(0.1231056256),
      hopOffset: c(0.472135955)
    });
  }
  return i;
}
function hx(l, i, r, s, c = { x: 0, y: 0, a: 0 }) {
  const f = 0.5 + 0.5 * Math.sin(i.time * l.twinkleRate + l.phase), h = l.brightness * (0.7 + 0.3 * f), m = Math.min(Math.max(s.particleSpread, 0), 1), v = r.x + r.w / 2, p = r.y + r.h / 2;
  if (!i.launched) {
    const U = i.time / l.hop + l.hopOffset, k = Math.floor(U), L = U - k, P = Pn(0, 0.25, L) * (1 - Pn(0.55, 1, L)), W = 1 - Pn(s.anticipation * 0.75, s.anticipation, i.time), at = i.sparkle * P * W * h * s.gatherDots;
    if (i.ring) {
      const pt = ns(l.index, k, 1) * 2 * Math.PI, T = Math.min(r.w, r.h) / 2 + s.particleGap + s.particleFlight, z = T + Math.max(s.particleReach - T, 0) * ns(l.index, k, 2) - s.particleFlight * L * L;
      return c.x = v + Math.cos(pt) * z, c.y = p + Math.sin(pt) * z, c.a = at, c;
    }
    const Et = (i.sideways ? r.h : r.w) / 2, Rt = (i.sideways ? r.w : r.h) / 2, $ = (ns(l.index, k, 1) * 2 - 1) * (Et + 24), j = s.particleGap + s.particleFlight, Y = j + Math.max(s.particleReach - j, 0) * ns(l.index, k, 2), ut = Math.min(r.w, r.h) / 2, rt = Rt + Y, F = Math.min(Math.max($, -Et + ut), Et - ut), tt = i.sideways ? v + rt : v + $, lt = i.sideways ? p + $ : p - rt, dt = (i.sideways ? v + Rt : v + F) - tt, Ut = (i.sideways ? p + F : p - Rt) - lt, $t = Math.max(Math.hypot(dt, Ut), 1), Jt = s.particleFlight * L * L;
    return c.x = tt + dt / $t * Jt, c.y = lt + Ut / $t * Jt, c.a = at, c;
  }
  const g = (1 - Pn(l.life * 0.55, l.life, i.flying)) * h, w = l.sway * Math.sin(l.swayRate * i.flying + l.phase) * Math.min(i.flying / 0.25, 1);
  if (i.ring) {
    const U = Math.min(r.w, r.h) / 2, k = U + ((i.radius - U) * l.pace + l.drift * i.flying) * m, L = Math.cos(l.heading), P = Math.sin(l.heading);
    return c.x = i.ox + L * k - P * w, c.y = i.oy + P * k + L * w, c.a = g, c;
  }
  const M = Math.min(r.w, r.h) / 2, R = 1 + cx * i.moved * l.pace * m, O = l.column * (i.sideways ? r.h : r.w) / 2 * R + w, X = (M + (i.radius - M) * l.pace * m) * (1 - fx * l.column * l.column) + l.drift * i.flying * m, G = Math.cos(i.tilt), D = Math.sin(i.tilt);
  return c.x = i.ox + G * O + D * X, c.y = i.oy + D * O - G * X, c.a = g, c;
}
function nd(l) {
  const i = (v) => {
    const p = v / 255;
    return p <= 0.04045 ? p / 12.92 : Math.pow((p + 0.055) / 1.055, 2.4);
  }, [r, s, c] = [i(l[0]), i(l[1]), i(l[2])], f = Math.cbrt(0.4122214708 * r + 0.5363325363 * s + 0.0514459929 * c), h = Math.cbrt(0.2119034982 * r + 0.6806995451 * s + 0.1073969566 * c), m = Math.cbrt(0.0883024619 * r + 0.2817188376 * s + 0.6299787005 * c);
  return [0.2104542553 * f + 0.793617785 * h - 0.0040720468 * m, 1.9779984951 * f - 2.428592205 * h + 0.4505937099 * m, 0.0259040371 * f + 0.7827717662 * h - 0.808675766 * m];
}
const ad = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, mx = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uStep;
uniform float uSigma;
out vec4 outColor;
void main() {
  float r = ceil(uSigma * 3.0);
  vec4 acc = vec4(0.0);
  float wsum = 0.0;
  for (float i = -48.0; i <= 48.0; i += 1.0) {
    if (abs(i) > r) continue;
    float w = exp(-0.5 * i * i / (uSigma * uSigma));
    acc += texture(uTex, vUv + uStep * i) * w;
    wsum += w;
  }
  outColor = acc / wsum;
}`, gx = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, vx = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec2 uPx;
uniform float uF[19];
uniform sampler2D uC0;
uniform sampler2D uC1;
uniform sampler2D uC2;
uniform sampler2D uR0;
uniform sampler2D uR1;
uniform sampler2D uR2;
uniform int uContent;
uniform int uRevealed;
uniform int uLens;
uniform int uLive;
uniform int uSame;
uniform int uRound;
uniform float uFloor;
uniform float uRelease;
uniform float uAmplitude;
uniform float uLensWidth;
uniform float uAberration;
uniform float uBlur;
uniform float uBlurAhead;
uniform float uBlurBehind;
uniform float uNear;
uniform vec3 uPal[9];
uniform int uPalCount;
uniform vec3 uAhead;
uniform vec3 uBehind;
uniform float uLead;
uniform float uTail;
uniform float uStrength;
uniform float uRimWidth;
uniform float uRimSoftness;
uniform float uCorner;
uniform float uUneven;
uniform float uPulse;
uniform float uHairW;
uniform float uHairO;
uniform float uHairWhite;
uniform vec3 uLumps[${Ro}];
out vec4 outColor;

const float coverZone = ${ys.toFixed(1)};
const float PI = 3.14159265;

struct Field { float d; vec2 n; vec2 q; vec2 raw; float g; };

float heldAt(vec2 p) {
  if (uF[16] <= 0.0) return 1.0;
  return smoothstep(uF[16] * 0.9, uF[16] * 1.8, length(p - vec2(uF[0], uF[1])));
}

Field fieldAt(vec2 p) {
  vec2 raw = p - vec2(uF[0], uF[1]);
  float cs = cos(uF[14]), sn = sin(uF[14]);
  vec2 q = vec2(cs * raw.x + sn * raw.y, -sn * raw.x + cs * raw.y);
  float spine = uF[2], radius = uF[3], squash = uF[4], time = uF[5], swell = uF[7];
  float mx = q.x * squash;
  vec2 v = vec2(max(abs(mx) - spine, 0.0), q.y);
  float l = max(length(v), 1e-3);
  vec2 grad = vec2(v.x * sign(q.x) * squash, v.y) / l;
  float g = max(length(grad), 1e-3);
  float bend;
  if (uF[15] > 0.5) {
    float a = atan(q.y, q.x);
    bend = 0.62 * sin(2.0 * a + time * 1.1) + 0.38 * sin(3.0 * a - time * 1.5 + 1.7);
  } else {
    float s = mx * 0.0058;
    bend = 0.62 * sin(s + time * 1.1) + 0.38 * sin(s * 2.1 - time * 1.5 + 1.7);
  }
  vec2 n = grad / g;
  Field o;
  o.d = (l - radius) / g + swell * bend;
  o.n = vec2(cs * n.x - sn * n.y, sn * n.x + cs * n.y);
  o.q = q;
  o.raw = raw;
  o.g = g;
  return o;
}

/* The progressive blur, as the stacked blurred copies: near over sharp, far
   over that, each taking over where the last ends.

   Every read names its level. These calls sit inside branches that differ
   from one pixel to the next, where the derivatives a plain texture() picks
   its mip level from are undefined: along each branch's boundary it would
   read a far smaller level, and draw the boundary as a thin dotted line. */
vec3 side(sampler2D a, sampler2D b, sampler2D c, vec2 s, float tn, float tf) {
  vec2 uv = clamp(s, vec2(0.5), uSize - 0.5) / uSize;
  vec3 col = textureLod(a, uv, 0.0).rgb;
  if (tn > 0.0) col = mix(col, textureLod(b, uv, 0.0).rgb, tn);
  if (tf > 0.0) col = mix(col, textureLod(c, uv, 0.0).rgb, tf);
  return col;
}

const vec3 spectrum[5] = vec3[5](
  vec3(0.571, 0.0, 0.0), vec3(0.343, 0.206, 0.0), vec3(0.086, 0.588, 0.086), vec3(0.0, 0.206, 0.343), vec3(0.0, 0.0, 0.571)
);

vec3 lensed(int which, vec2 s, vec2 split, float tn, float tf) {
  if (dot(split, split) < 0.0625) {
    return which == 0 ? side(uC0, uC1, uC2, s, tn, tf) : side(uR0, uR1, uR2, s, tn, tf);
  }
  vec3 o = vec3(0.0);
  for (int i = 0; i < 5; i++) {
    float along = float(i) / 4.0 * 2.0 - 1.0;
    vec3 c = which == 0 ? side(uC0, uC1, uC2, s + split * along, tn, tf) : side(uR0, uR1, uR2, s + split * along, tn, tf);
    o += c * spectrum[i];
  }
  return o;
}

float continuousRectSDF(vec2 p, vec2 halfSize, float radius) {
  float a = min(radius * 1.528665, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - a);
  if (q.x <= 0.0 || q.y <= 0.0) return max(abs(p.x) - halfSize.x, abs(p.y) - halfSize.y);
  const float n = 3.26;
  vec2 u = q / a;
  float norm = pow(pow(u.x, n) + pow(u.y, n), 1.0 / n);
  vec2 gg = pow(u / max(norm, 1e-4), vec2(n - 1.0));
  return (norm - 1.0) * a / max(length(gg), 1e-3);
}

/* The area's edge: the continuous corners of an iOS screen, or the circular
   ones CSS draws. */
float edgeSDF(vec2 p, vec2 halfSize, float radius) {
  if (uRound == 0) return continuousRectSDF(p, halfSize, radius);
  float r = min(radius, min(halfSize.x, halfSize.y));
  vec2 q = abs(p) - (halfSize - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

vec2 perimeterAt(vec2 p, vec2 halfSize, float r) {
  float ex = max(halfSize.x - r, 0.0);
  float ey = max(halfSize.y - r, 0.0);
  float arc = 0.5 * PI * r;
  float P = 4.0 * (ex + ey + arc);
  float ax = abs(p.x), ay = abs(p.y);
  if (ax > ex && ay > ey) {
    vec2 v = p - vec2(sign(p.x) * ex, sign(p.y) * ey);
    float a, base;
    if (p.x >= 0.0 && p.y < 0.0) { a = atan(v.x, -v.y); base = ex; }
    else if (p.x >= 0.0) { a = atan(v.y, v.x); base = ex + arc + 2.0 * ey; }
    else if (p.y >= 0.0) { a = atan(-v.x, v.y); base = 3.0 * ex + 2.0 * arc + 2.0 * ey; }
    else { a = atan(-v.y, -v.x); base = 3.0 * ex + 3.0 * arc + 4.0 * ey; }
    return vec2(base + r * clamp(a, 0.0, 0.5 * PI), P);
  }
  bool sideHit = ax > ex ? true : (ay > ey ? false : (halfSize.x - ax) < (halfSize.y - ay));
  if (sideHit) return vec2(p.x >= 0.0 ? ex + arc + (p.y + ey) : 3.0 * ex + 3.0 * arc + 2.0 * ey + (ey - p.y), P);
  return vec2(p.y < 0.0 ? (p.x >= 0.0 ? p.x : P + p.x) : ex + 2.0 * arc + 2.0 * ey + (ex - p.x), P);
}

float rimThickness(float s, float P) {
  float t = 0.08;
  for (int i = 0; i < ${Ro}; i++) {
    float ds = s - uLumps[i].x;
    ds -= P * floor(ds / P + 0.5);
    float k = ds / uLumps[i].y;
    t += uLumps[i].z * exp(-k * k);
  }
  return t / 1.0498;
}

float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5; }

vec3 paletteAt(float u) {
  float x = fract(u) * float(uPalCount);
  int i = min(int(x), uPalCount - 1);
  int j = i + 1 == uPalCount ? 0 : i + 1;
  float m = fract(x);
  m = m * m * (3.0 - 2.0 * m);
  return mix(uPal[i], uPal[j], m);
}

vec3 oklabToSRGB(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  vec3 lin = clamp(vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  ), 0.0, 1.0);
  return mix(12.92 * lin, 1.055 * pow(lin, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), lin));
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uPx.y - gl_FragCoord.y) * (uSize.x / uPx.x);

  if (uLive == 0) {
    outColor = vec4(uRevealed == 1 ? textureLod(uR0, p / uSize, 0.0).rgb : textureLod(uC0, p / uSize, 0.0).rgb, 1.0);
    return;
  }

  Field w = fieldAt(p);
  float energy = uF[6], gravity = uF[10];
  float held = heldAt(p);

  // ─── The two screens, through the swell (waveLens) ───
  vec2 s = p;
  vec2 split = vec2(0.0);
  if (uLens == 1) {
    float u = w.d / (uLensWidth * (w.d > 0.0 ? 0.85 : 1.5));
    float lift = exp(-u * u);
    float r = max(length(w.raw), 1.0);
    vec2 swollen = w.n * energy * uAmplitude * lift * held;
    vec2 inward = w.raw / r;
    s = p - swollen + inward * gravity * exp(-r / 900.0) * held;
    split = (swollen - inward * gravity * exp(-r / 240.0) * held) * uAberration;
  }
  // The progressive blur, read where the pixel is (waveBlurMask).
  float bu = w.d / (w.d > 0.0 ? uBlurAhead : uBlurBehind);
  float radius = energy * uBlur * exp(-bu * bu) * held;
  float tn = clamp(radius / max(uNear, 1e-3), 0.0, 1.0);
  tn = tn * tn * (3.0 - 2.0 * tn);
  float tf = clamp((radius - uNear) / max(uBlur - uNear, 1e-3), 0.0, 1.0);
  tf = tf * tf * (3.0 - 2.0 * tf);

  float cover = 1.0;
  if (uContent == 1 && uF[17] > 0.5) cover = smoothstep(-coverZone, coverZone, w.d);
  if (uContent == 0) cover = 0.0;

  // How much of this pixel the canvas owns. All of it when opaque; over a
  // page, only what the wave changes: where the lens moves, splits or blurs
  // the screen, and where the revealed screen has taken over from the
  // content the page is still showing. Each reaches 1 well before its
  // effect can be seen, so the hand-over to the page has no seam.
  float own = uFloor;
  if (own < 1.0) {
    float moved = max(smoothstep(0.03, 0.4, length(s - p)), smoothstep(0.03, 0.4, length(split)));
    own = max(own, max(moved, smoothstep(0.0, 0.6, radius)));
    // (Ours, for a whole page: behind the front the page itself is the revealed screen already, so
    // the canvas lets go of it uRelease points behind the front. 0: it keeps all of it, as the package does.)
    float kept = uRelease > 0.0 ? smoothstep(-uRelease - 40.0, -uRelease, w.d) : 1.0;
    if (uSame == 0 && uContent == 1) own = max(own, (1.0 - smoothstep(0.9, 1.0, cover)) * kept);
  }

  vec3 col = vec3(0.0);
  if (own > 0.0) {
    if (uSame == 1) {
      col = lensed(0, s, split, tn, tf);
    } else {
      bool showRevealed = uRevealed == 1 && w.d <= coverZone + 6.0 && cover < 1.0;
      if (showRevealed) col = lensed(1, s, split, tn, tf);
      if (cover > 0.0) col = mix(col, lensed(0, s, split, tn, tf), cover);
    }
  }

  // ─── The colour (waveBand) ───
  float d = w.d, time = uF[5], glow = uF[11], rim = uF[13];
  vec2 c = p - uSize * 0.5;
  float inset = max(-edgeSDF(c, uSize * 0.5, uCorner), 0.0);
  bool nearEdge = rim > 0.0 && inset < max(uRimWidth * 2.2 * (1.0 + 1.9 * uUneven), uHairW * 0.5 + 0.75);
  if (glow <= 0.0 && !nearEdge) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  bool ring = uF[15] > 0.5;
  float turn = atan(w.q.y, w.q.x);
  float along = w.q.x * 0.0068;
  float lobes = ring
    ? 0.5 + 0.5 * sin(2.0 * turn + time * 1.4) * cos(turn - time * 0.7 + 1.2)
    : 0.5 + 0.5 * sin(along * 1.3 + time * 1.4) * cos(along * 0.6 - time * 0.7 + 1.2);
  float bandA = 0.0;
  if (glow > 0.0 && d < uLead) {
    if (d >= 0.0) {
      float k = 1.0 - d / uLead;
      bandA = k * k * k * (k * (k * 6.0 - 15.0) + 10.0);
    } else {
      bandA = pow(1.0 - clamp(-d / (uTail * mix(0.6, 1.3, lobes)), 0.0, 1.0), 2.3);
    }
    bandA *= glow * uStrength * mix(0.6, 1.0, exp(-inset / 140.0)) * held;
  }
  float aroundA = atan(c.y / uSize.y, c.x / uSize.x);
  float rimA = 0.0;
  float hairA = 0.0;
  float shimmer = 0.5;
  if (nearEdge) {
    vec2 edge = perimeterAt(c, uSize * 0.5, uCorner);
    float thickness = 1.0;
    if (uUneven > 0.0) thickness = max(1.0 + (rimThickness(edge.x, edge.y) - 1.0) * uUneven, 0.04);
    float hk = inset / (uRimWidth * thickness);
    float hug = exp(-hk * hk);
    float reached = 1.0 - smoothstep(-uLead * 0.7, uLead * 0.5, d);
    float kept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[12]) / w.g);
    shimmer = 0.5 + 0.5 * sin(time * 3.4 - edge.x / edge.y * 4.0 * PI);
    rimA = hug * reached * kept * rim * mix(1.0, 0.7 + 0.3 * shimmer, uPulse);
    if (uHairW > 0.0) {
      float line = 1.0 - smoothstep(uHairW * 0.5, uHairW * 0.5 + 0.75, inset);
      float hairKept = smoothstep(-uRimSoftness, uRimSoftness, d + (uF[3] - uF[18]) / w.g);
      hairA = line * reached * hairKept * rim * uHairO
        * mix(0.5, 1.0, smoothstep(0.1, 1.5, thickness))
        * mix(1.0, 0.55 + 0.45 * shimmer, uPulse);
    }
  }
  float a = 1.0 - (1.0 - bandA) * (1.0 - rimA);
  float total = 1.0 - (1.0 - a) * (1.0 - hairA);
  if (total <= 0.0005) {
    outColor = vec4((col + dither(gl_FragCoord.xy) / 255.0) * own, own);
    return;
  }
  float flow = 0.62 + (ring ? turn / (2.0 * PI) : along * 0.2) + time * 0.13 + d * 0.0015 + (ring ? 0.0 : 0.05 * sin(w.q.y * 0.009 + time));
  vec3 lab = paletteAt(flow);
  lab = mix(lab, uAhead, 0.5 * exp(-pow((d - 30.0) / 50.0, 2.0)));
  lab = mix(lab, uBehind, 0.5 * exp(-pow((d + 84.0) / 72.0, 2.0)));
  lab.yz *= 1.22;
  lab = mix(lab, vec3(0.99, 0.0, 0.0), 0.7 * exp(-pow((d + 8.0) / 26.0, 2.0)));
  vec3 rimLab = paletteAt(aroundA / (2.0 * PI) + time * (0.12 + 0.25 * uPulse) + inset * 0.0012);
  rimLab.yz *= 1.1;
  lab = mix(lab, rimLab, rimA / (rimA + bandA + 1e-4));
  vec3 rgb = oklabToSRGB(lab);
  if (hairA > 0.0) {
    vec3 hair = mix(oklabToSRGB(rimLab), vec3(1.0), uHairWhite * (0.5 + 0.5 * shimmer));
    rgb = (rgb * a * (1.0 - hairA) + hair * hairA) / total;
  }
  float noise = dither(gl_FragCoord.xy) * 2.0 / 255.0;
  // The colour over the screens, as the band view over the transition —
  // premultiplied, so it lies as well over the page where the canvas is clear.
  float over = clamp(total + noise, 0.0, 1.0);
  outColor = vec4(col * own * (1.0 - over) + clamp(rgb + noise, 0.0, 1.0) * over, 1.0 - (1.0 - own) * (1.0 - over));
}`, px = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, yx = `#version 300 es
precision highp float;
in float vA;
uniform float uScale;
uniform float uPoint;
out vec4 outColor;
void main() {
  float a = fract(vA);
  float size = floor(vA) / 10.0;
  float r = length(gl_PointCoord - 0.5) * uPoint;
  float edge = size * uScale * 0.5;
  float cov = clamp(edge - r + 0.5, 0.0, 1.0);
  outColor = vec4(vec3(1.0) * a * cov, a * cov);
}`;
function _v(l, i, r) {
  const s = l.createShader(i);
  if (l.shaderSource(s, r), l.compileShader(s), !l.getShaderParameter(s, l.COMPILE_STATUS))
    throw new Error(`${i === l.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${l.isContextLost() ? "context lost" : l.getShaderInfoLog(s)}`);
  return s;
}
function as(l, i, r) {
  const s = l.createProgram();
  if (l.attachShader(s, _v(l, l.VERTEX_SHADER, i)), l.attachShader(s, _v(l, l.FRAGMENT_SHADER, r)), l.bindAttribLocation(s, 0, "aPos"), l.bindAttribLocation(s, 0, "aDot"), l.linkProgram(s), !l.getProgramParameter(s, l.LINK_STATUS)) throw new Error(l.getProgramInfoLog(s) || "link");
  const c = /* @__PURE__ */ new Map();
  return { p: s, loc: (h) => (c.has(h) || c.set(h, l.getUniformLocation(s, h)), c.get(h)) };
}
const bx = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], Di = 7;
function Dv(l) {
  const i = l;
  return {
    w: i.naturalWidth || i.videoWidth || i.displayWidth || i.width || 1,
    h: i.naturalHeight || i.videoHeight || i.displayHeight || i.height || 1
  };
}
class xx {
  constructor(i, r = {}) {
    this.canvas = i, this.screens = { content: null, revealed: null }, this.blank = null, this.sizePt = { w: 1, h: 1 }, this.farBlur = -1, this.field = new Float32Array(19), this.dotsSize = 0, this.pal = new Float32Array(27), this.palKey = null, this.ahead = new Float32Array(3), this.behind = new Float32Array(3), this.scratches = /* @__PURE__ */ new Map(), this.alpha = !!r.alpha;
    const s = i.getContext("webgl2", {
      antialias: !1,
      premultipliedAlpha: !0,
      alpha: this.alpha,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: !1
    });
    if (this.ok = !!s, this.gl = s, !s) {
      this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null;
      return;
    }
    this.main = as(s, ad, vx), this.blur = as(s, ad, mx), this.copy = as(s, ad, gx), this.dot = as(s, px, yx), this.quad = s.createBuffer(), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.bufferData(s.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), s.STATIC_DRAW), this.dots = s.createBuffer();
  }
  /** True once the browser has taken the context away; make a new renderer
      on the canvas when `webglcontextrestored` fires. */
  get lost() {
    return !this.ok || this.gl.isContextLost();
  }
  /** The largest picture a screen can hold, per side, in pixels. */
  get maxTextureSize() {
    return this.ok ? this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) : 0;
  }
  /** Whether a screen has been given for this slot. */
  has(i) {
    return !!this.screens[i];
  }
  texture(i, r, s, c = !1) {
    const f = this.gl, h = f.createTexture();
    return f.bindTexture(f.TEXTURE_2D, h), f.pixelStorei(f.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s ? f.texImage2D(f.TEXTURE_2D, 0, f.RGBA, f.RGBA, f.UNSIGNED_BYTE, s) : f.texImage2D(f.TEXTURE_2D, 0, f.RGBA, i, r, 0, f.RGBA, f.UNSIGNED_BYTE, null), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MIN_FILTER, c ? f.LINEAR_MIPMAP_LINEAR : f.LINEAR), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_MAG_FILTER, f.LINEAR), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_S, f.CLAMP_TO_EDGE), f.texParameteri(f.TEXTURE_2D, f.TEXTURE_WRAP_T, f.CLAMP_TO_EDGE), c && f.generateMipmap(f.TEXTURE_2D), h;
  }
  target(i, r) {
    const s = this.gl, c = this.texture(i, r), f = s.createFramebuffer();
    return s.bindFramebuffer(s.FRAMEBUFFER, f), s.framebufferTexture2D(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, c, 0), { tex: c, fb: f, w: i, h: r };
  }
  drop(i) {
    i && (this.gl.deleteTexture(i.tex), this.gl.deleteFramebuffer(i.fb));
  }
  quadDraw(i) {
    const r = this.gl;
    r.useProgram(i.p), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.enableVertexAttribArray(0), r.vertexAttribPointer(0, 2, r.FLOAT, !1, 0, 0), r.drawArrays(r.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(i, r, s, c, f) {
    const h = this.gl, m = r / this.sizePt.w, v = c * m, p = Math.max(1, Math.round(v / 5)), b = Math.max(1, Math.round(r / p)), g = Math.max(1, Math.round(s / p));
    let w = f;
    (!w || w.w !== b || w.h !== g) && (this.drop(w), w = this.target(b, g));
    const M = this.scratch(b, g);
    h.viewport(0, 0, b, g), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.activeTexture(h.TEXTURE0), h.bindTexture(h.TEXTURE_2D, i), h.useProgram(this.copy.p), h.uniform1i(this.copy.loc("uTex"), 0), h.uniform1f(this.copy.loc("uLod"), Math.log2(p)), this.quadDraw(this.copy);
    const R = v / p;
    return h.useProgram(this.blur.p), h.uniform1i(this.blur.loc("uTex"), 0), h.uniform1f(this.blur.loc("uSigma"), Math.max(R, 0.01)), h.bindFramebuffer(h.FRAMEBUFFER, M.fb), h.bindTexture(h.TEXTURE_2D, w.tex), h.uniform2f(this.blur.loc("uStep"), 1 / b, 0), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.bindTexture(h.TEXTURE_2D, M.tex), h.uniform2f(this.blur.loc("uStep"), 0, 1 / g), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, null), w;
  }
  scratch(i, r) {
    const s = `${i}x${r}`;
    let c = this.scratches.get(s);
    return c || (c = this.target(i, r), this.scratches.set(s, c)), c;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(i, r, s, c, f = "content") {
    if (!this.ok) return;
    const h = this.gl, { w: m, h: v } = Dv(i);
    this.sizePt.w = r, this.sizePt.h = s;
    let p = this.screens[f];
    p && (p.w !== m || p.h !== v) && (this.dropScreen(p), p = null), p ? (h.bindTexture(h.TEXTURE_2D, p.sharp), h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), h.texImage2D(h.TEXTURE_2D, 0, h.RGBA, h.RGBA, h.UNSIGNED_BYTE, i), h.generateMipmap(h.TEXTURE_2D)) : p = { sharp: this.texture(m, v, i, !0), near: null, far: null, w: m, h: v }, p.near = this.blurred(p.sharp, p.w, p.h, Di, p.near), p.far = this.blurred(p.sharp, p.w, p.h, Math.max(c, Di), p.far), this.screens[f] = p, this.farBlur = c;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(i, r) {
    this.sizePt.w = Math.max(i, 1), this.sizePt.h = Math.max(r, 1);
  }
  /** Lets a screen go: the revealed one, to go back to one screen on both
      sides, or the content, to draw the colour alone. */
  clearScreen(i) {
    this.ok && (this.dropScreen(this.screens[i]), this.screens[i] = null);
  }
  dropScreen(i) {
    i && (this.gl.deleteTexture(i.sharp), this.drop(i.near), this.drop(i.far));
  }
  /** Writes `source` over part of a screen, its top left corner at pixel
      (x, y): a part of the element that changes while the wave is out, such
      as a canvas animating under it. Call `reblur` once the frame's patches
      are in, so the blurred copies carry them too. */
  patchScreen(i, r, s, c) {
    if (!this.ok) return;
    const f = this.screens[i];
    if (!f) return;
    const { w: h, h: m } = Dv(r);
    if (s < 0 || c < 0 || s + h > f.w || c + m > f.h) return;
    const v = this.gl;
    v.bindTexture(v.TEXTURE_2D, f.sharp), v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), v.texSubImage2D(v.TEXTURE_2D, 0, s, c, v.RGBA, v.UNSIGNED_BYTE, r), v.generateMipmap(v.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(i) {
    if (!this.ok) return;
    const r = this.screens[i];
    r && (r.near = this.blurred(r.sharp, r.w, r.h, Di, r.near), r.far = this.blurred(r.sharp, r.w, r.h, Math.max(this.farBlur, Di), r.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(i) {
    if (!(!this.ok || i === this.farBlur)) {
      this.farBlur = i;
      for (const r of [this.screens.content, this.screens.revealed])
        r && (r.far = this.blurred(r.sharp, r.w, r.h, Math.max(i, Di), r.far));
    }
  }
  /** Empties the canvas: over a page, the page alone shows. */
  clear() {
    if (!this.ok) return;
    const i = this.gl;
    i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, this.canvas.width, this.canvas.height), i.clearColor(0, 0, 0, 0), i.clear(i.COLOR_BUFFER_BIT);
  }
  /** A single clear texel, bound where a screen is missing. */
  blankTexture() {
    if (!this.blank) {
      const i = this.gl;
      this.blank = i.createTexture(), i.bindTexture(i.TEXTURE_2D, this.blank), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(4)), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.NEAREST);
    }
    return this.blank;
  }
  /** One frame. `front` null draws the content at rest — or, over a page,
        nothing: the page is the picture.
  
        Without a content screen an opaque renderer has nothing to draw; one
        over a page draws the colour, the rim and the dots alone. */
  render(i, r, s, c, f = {}) {
    if (!this.ok) return;
    const h = this.screens.content;
    if (!h && !this.alpha) return;
    if (!i && this.alpha) {
      this.clear();
      return;
    }
    const m = f.same ? h : this.screens.revealed ?? h, v = this.gl, p = this.canvas.width, b = this.canvas.height;
    v.bindFramebuffer(v.FRAMEBUFFER, null), v.viewport(0, 0, p, b), v.disable(v.BLEND);
    const g = this.main;
    v.useProgram(g.p);
    const w = h ? null : this.blankTexture();
    for (let k = 0; k < 6; k++) {
      const L = k < 3 ? h : m, P = L ? k % 3 === 0 ? L.sharp : k % 3 === 1 ? L.near.tex : L.far.tex : w;
      v.activeTexture(v.TEXTURE0 + k), v.bindTexture(v.TEXTURE_2D, P), v.uniform1i(g.loc(bx[k]), k);
    }
    v.uniform2f(g.loc("uSize"), this.sizePt.w, this.sizePt.h), v.uniform2f(g.loc("uPx"), p, b);
    const M = !!i;
    if (v.uniform1i(g.loc("uLive"), M ? 1 : 0), !i) {
      v.uniform1i(g.loc("uRevealed"), 0), this.quadDraw(g);
      return;
    }
    const R = h ? Math.min(Math.max(f.gain ?? 1, 0), 1) : 0, O = i.energy * R, X = i.gravity * R, G = this.field;
    G[0] = i.ox, G[1] = i.oy, G[2] = i.spine, G[3] = i.radius, G[4] = i.squash, G[5] = i.time, G[6] = O, G[7] = i.swell, G[8] = i.width, G[9] = i.height, G[10] = X, G[11] = i.glow, G[12] = i.clearRadius, G[13] = i.rim, G[14] = i.tilt, G[15] = i.ring ? 1 : 0, G[16] = i.hold, G[17] = i.launched ? 1 : 0, G[18] = i.hairClearRadius, v.uniform1fv(g.loc("uF"), G);
    const D = O > 0;
    v.uniform1i(g.loc("uContent"), i.hasCleared ? 0 : 1), v.uniform1i(g.loc("uRevealed"), i.launched ? 1 : 0), v.uniform1i(g.loc("uLens"), D || X > 0 ? 1 : 0), v.uniform1i(g.loc("uSame"), f.same || m === h ? 1 : 0), v.uniform1i(g.loc("uRound"), f.round ? 1 : 0), v.uniform1f(g.loc("uFloor"), Math.min(Math.max(f.floor ?? (this.alpha ? 0 : 1), 0), 1)), v.uniform1f(g.loc("uRelease"), Math.max(f.release ?? 0, 0)), v.uniform1f(g.loc("uAmplitude"), r.amplitude), v.uniform1f(g.loc("uLensWidth"), r.lensWidth), v.uniform1f(g.loc("uAberration"), r.aberration), v.uniform1f(g.loc("uBlur"), D ? Math.max(r.blur, Di) : 0), v.uniform1f(g.loc("uBlurAhead"), r.blurAhead), v.uniform1f(g.loc("uBlurBehind"), r.blurBehind), v.uniform1f(g.loc("uNear"), Di);
    const U = Math.min(r.palette.colors.length, 9);
    if (this.palKey !== r.palette) {
      this.palKey = r.palette;
      for (let k = 0; k < U; k++) this.pal.set(nd(r.palette.colors[k]), k * 3);
      this.ahead.set(nd(r.palette.ahead)), this.behind.set(nd(r.palette.behind));
    }
    if (v.uniform3fv(g.loc("uPal"), this.pal), v.uniform1i(g.loc("uPalCount"), Math.max(U, 1)), v.uniform3fv(g.loc("uAhead"), this.ahead), v.uniform3fv(g.loc("uBehind"), this.behind), v.uniform1f(g.loc("uLead"), r.lead), v.uniform1f(g.loc("uTail"), r.tail), v.uniform1f(g.loc("uStrength"), r.strength), v.uniform1f(g.loc("uRimWidth"), r.rimWidth), v.uniform1f(g.loc("uRimSoftness"), r.rimSoftness), v.uniform1f(g.loc("uCorner"), r.cornerRadius), v.uniform1f(g.loc("uUneven"), r.rimUnevenness), v.uniform1f(g.loc("uPulse"), r.rimPulse), v.uniform1f(g.loc("uHairW"), r.hairlineWidth), v.uniform1f(g.loc("uHairO"), r.hairlineOpacity), v.uniform1f(g.loc("uHairWhite"), r.hairlineWhite), v.uniform3fv(g.loc("uLumps"), s), this.quadDraw(g), c && c.count > 0) {
      const k = this.dot;
      v.enable(v.BLEND), v.blendFunc(v.ONE, v.ONE_MINUS_SRC_ALPHA), v.useProgram(k.p), v.uniform2f(k.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const L = p / this.sizePt.w;
      v.uniform1f(k.loc("uScale"), L), v.uniform1f(k.loc("uPoint"), Math.ceil((r.particleSize + 1) * L) + 2), v.bindBuffer(v.ARRAY_BUFFER, this.dots), this.dotsSize < c.data.length && (v.bufferData(v.ARRAY_BUFFER, c.data.byteLength, v.DYNAMIC_DRAW), this.dotsSize = c.data.length), v.bufferSubData(v.ARRAY_BUFFER, 0, c.data, 0, c.count * 3), v.enableVertexAttribArray(0), v.vertexAttribPointer(0, 3, v.FLOAT, !1, 0, 0), v.drawArrays(v.POINTS, 0, c.count), v.disable(v.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(i, r, s, c, f = {}) {
    if (!this.ok) return;
    const h = this.gl;
    h.enable(h.SCISSOR_TEST), h.scissor(0, 0, 1, 1), this.render(i, r, s, c, f), h.disable(h.SCISSOR_TEST), this.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const i = this.gl;
    this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = { content: null, revealed: null }, this.blank && i.deleteTexture(this.blank), this.blank = null;
    for (const r of this.scratches.values()) this.drop(r);
    this.scratches.clear();
    for (const r of [this.main, this.blur, this.copy, this.dot]) i.deleteProgram(r.p);
    i.deleteBuffer(this.quad), i.deleteBuffer(this.dots);
  }
}
const wx = ["top", "bottom", "left", "right", "center"], Lp = {
  look: "wave",
  wave: {},
  letGo: 240,
  from: "top",
  colors: null,
  edge: 0,
  tones: 1,
  soft: 0,
  dusk: 0,
  wake: 600,
  line: 30,
  dots: 0.5,
  linger: 0.5,
  drag: 0.2,
  dragCurve: 3,
  dragHaze: 1,
  warm: 3e3,
  gather: 1500,
  hold: 1.35,
  strike: 1.8,
  sink: 0,
  beat: 0,
  snap: 700,
  ripple: 1,
  rippleRun: 900,
  release: 1200,
  run: 1700,
  ramp: 140,
  peek: 0.08,
  tight: 15,
  curve: 0.4,
  alpha: 1.1,
  brightness: 1.8,
  dim: 1.8,
  swell: 0.3,
  palette: {
    a: [0.3868, 0.4775, 0.9051],
    b: [0.3987, 0.2431, 0.0931],
    c: [0.5, 0.5, 0.5],
    d: [0.4333, 0.0268, 0.7671]
  }
}, Sx = `
html[data-sweep] { view-transition-name: root !important; }
html[data-sweep] [data-sweep-unnamed] { view-transition-name: none !important; }
html[data-sweep] [data-glass-gather] { view-transition-name: sweep-lean !important; }
html[data-sweep] [data-sweep-band] { view-transition-name: sweep-band !important; }
html[data-sweep] [data-sweep-kept] { view-transition-name: sweep-keep !important; }
@keyframes sweep-hold { from { opacity: 1; } to { opacity: 1; } }
html[data-sweep]::view-transition { pointer-events: none; }
html[data-sweep]::view-transition-group(*) { animation: sweep-hold 86400s linear both; }
html[data-sweep]::view-transition-image-pair(*) { isolation: auto; }
html[data-sweep]::view-transition-old(*),
html[data-sweep]::view-transition-new(*) { animation: none; mix-blend-mode: normal; opacity: 1; }
html[data-sweep]::view-transition-old(root) { z-index: 2; }
html[data-sweep]::view-transition-new(root) { z-index: 1; }
html[data-sweep]::view-transition-group(sweep-lean) { z-index: 2147483645; }
html[data-sweep]::view-transition-group(sweep-band) { z-index: 2147483646; }
html[data-sweep]::view-transition-group(sweep-keep) { z-index: 2147483647; }
html[data-sweep]::view-transition-old(sweep-lean),
html[data-sweep]::view-transition-old(sweep-band),
html[data-sweep]::view-transition-old(sweep-keep) { display: none; }
html[data-sweep]::view-transition-old(sweep-keep):only-child { display: block; }
`, kp = 200, bs = ["pointerdown", "wheel", "keydown"], Ex = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, Tx = `
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform float uProgress;    // 0..1 along the travel
uniform float uAlpha;
uniform float uTight;
uniform vec2  uTravel;      // where the crest starts and ends, in screens from the side it leaves
uniform float uFrom;        // 0 top, 1 bottom, 2 left, 3 right, 4 a ring from uOrigin
uniform vec2  uOrigin;      // where the ring opens, in pixels from the top left corner
uniform float uEdge;        // how far in from the edges its colour is left, in pixels (0: none)
uniform float uWake;        // how long the wake behind the front is, in pixels (0: a crest)
uniform float uLine;        // how thick the pale line at the front is, in pixels
uniform float uDots;        // how many specks of light the wake carries, 0..1
uniform float uDpr;
uniform float uLinger;      // how far past an edge the front is when its colour has gone, in screens
uniform vec4  uUnder;       // what a ring comes out from under: its centre and half size, in pixels (no size: nothing)
uniform float uUnderR;      // its corner radius, in pixels
uniform float uUnderA;      // 0..1, how much of it is still kept clear of the band
uniform float uDusk;        // 0..1, how much the page away from uOrigin darkens (while it leans in)
uniform float uTones;       // how far the colours run across the band and along it
uniform float uStops;       // 1: four colours of its own, 0: the palette
uniform vec3  uC0;
uniform vec3  uC1;
uniform vec3  uC2;
uniform vec3  uC3;
uniform float uHue;
uniform float uBrightness;
uniform float uSwell;
uniform float uCurve;       // how far the ends trail the middle, in screen heights
uniform float uCenter;      // where the curve centres, 0..1 across
uniform vec3  uPalA;
uniform vec3  uPalB;
uniform vec3  uPalC;
uniform vec3  uPalD;

#define PI 3.14159265359

vec3 pal(float t) {
  if (uStops < 0.5) return uPalA + uPalB * cos(2.0 * PI * (uPalC * t + uPalD));
  // Four colours in a ring, each run into the next.
  float f = fract(t) * 4.0;
  float k = smoothstep(0.0, 1.0, fract(f));
  if (f < 1.0) return mix(uC0, uC1, k);
  if (f < 2.0) return mix(uC1, uC2, k);
  if (f < 3.0) return mix(uC2, uC3, k);
  return mix(uC3, uC0, k);
}

// The page under the band darkens a little while it leans in, least at the point it leans towards.
vec4 dusked(vec4 c) {
  if (uDusk <= 0.0) return c;
  vec2 at = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float near = exp(-distance(at, uOrigin) / (0.45 * min(uRes.x, uRes.y)));
  return vec4(c.rgb, c.a + (1.0 - c.a) * uDusk * (1.0 - near));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 s = vec2(uv.x, 1.0 - uv.y);   // from the top left corner
  // What a ring comes out from under is left clear: the band is drawn around it, not over it.
  float clear = 1.0;
  if (uUnder.z > 0.0) {
    vec2 q = abs(s * uRes - uUnder.xy) - uUnder.zw + uUnderR;
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uUnderR;
    clear = mix(1.0, smoothstep(-0.5 * uDpr, 0.5 * uDpr, edge), uUnderA);
  }
  float pos = uTravel.x + uProgress * (uTravel.y - uTravel.x);
  float cross = s.x;
  float unit = uRes.y;   // what d is measured in, in pixels
  float d;
  if (uFrom > 3.5) {
    // A ring: how far out from where it opened, in screen heights.
    d = distance(s * uRes, uOrigin) / uRes.y - pos;
  } else {
    // A band: away from the side it leaves, down the screen from the top.
    bool sideways = uFrom > 1.5;
    float axis = sideways ? s.x : s.y;
    if (sideways) cross = s.y;
    if (mod(uFrom, 2.0) > 0.5) axis = 1.0 - axis;
    float shape = sideways ? uRes.x / uRes.y : uRes.y / uRes.x;
    if (sideways) unit = uRes.x;

    // The ends trail the middle on a parabola.
    float c = (cross - uCenter) / 0.5;
    float cc = clamp(c, -1.0, 1.0);
    d = axis - pos + uCurve * cc * cc;
    // Measured square to the band, not along its travel: its slanted ends would come out thinner.
    // Past the end of the curve (a band centred on something near a side of the screen runs
    // straight from there on) the measure is let go over a quarter of the screen, not at once:
    // the band would change its width along a line.
    float bend = 2.0 * uCurve * cc / 0.5 * (1.0 - smoothstep(1.0, 1.5, abs(c))) * shape;
    d /= sqrt(1.0 + bend * bend);
  }
  if (uWake > 0.5 && uStops > 0.5) {
    // A front with a wake. From the front back: a pale line, the light colour, the vivid one,
    // then the deep one thinning out; ahead of it, a faint dark haze.
    float far = d * unit;
    vec2 at = s * uRes;
    float turn = uFrom > 3.5 ? atan(at.y - uOrigin.y, at.x - uOrigin.x) / (2.0 * PI) : cross;
    float uneven = 1.0 + uTones * (sin(turn * 2.0 * PI * 3.0 + uTime * 0.6) * 0.18 + sin(turn * 2.0 * PI * 7.0 - uTime * 0.4) * 0.08);
    float b = max(-far, 0.0) / (uWake * uneven);
    float a = max(far, 0.0) / (uWake * 0.3);
    vec3 wakeCol = b < 0.07 ? mix(uC3, uC2, b / 0.07) : b < 0.22 ? mix(uC2, uC1, (b - 0.07) / 0.15) : mix(uC1, uC0, clamp((b - 0.22) / 0.4, 0.0, 1.0));
    float wakeA = step(far, 0.0) * min(0.9 * exp(-b * 4.5) + 0.35 * (1.0 - smoothstep(0.35, 1.0, b)), 1.0);
    float hazeA = step(0.0, far) * 0.45 * exp(-a * a * 1.6);
    vec3 rgb = uC0 * 0.45 * hazeA + wakeCol * wakeA;
    float alpha = hazeA + wakeA;

    // Specks of light in the wake, each in a cell of its own, coming and going.
    vec2 cell = floor(at / (16.0 * uDpr));
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    vec2 spot = (cell + 0.2 + 0.6 * vec2(fract(h * 17.0), fract(h * 71.0))) * 16.0 * uDpr;
    float speck = step(1.0 - uDots * 0.35, h) * (1.0 - smoothstep(0.5 * uDpr, 1.5 * uDpr, distance(at, spot)));
    speck *= (0.5 + 0.5 * sin(uTime * 3.0 + h * 40.0)) * step(far, 0.0) * (1.0 - smoothstep(0.1, 1.0, b));
    rgb = rgb * (1.0 - speck) + vec3(speck);
    alpha = alpha * (1.0 - speck) + speck;

    // The colour it leaves on the edges of the screen: pale as it arrives, then vivid, then deep, then gone.
    float behindIt = max(-d, 0.0);
    float inset = min(min(at.x, uRes.x - at.x), min(at.y, uRes.y - at.y)) / max(uEdge, 1.0);
    float age = clamp(behindIt / uLinger, 0.0, 1.0);
    vec3 rimCol = age < 0.12 ? mix(uC3, uC2, age / 0.12) : age < 0.4 ? mix(uC2, uC1, (age - 0.12) / 0.28) : mix(uC1, uC0, (age - 0.4) / 0.6);
    rimCol = mix(rimCol, uC0, clamp(inset * 0.6, 0.0, 1.0));
    float rimA = exp(-inset * inset) * smoothstep(0.0, 0.04, behindIt) * (1.0 - smoothstep(0.55, 1.0, age)) * step(0.5, uEdge);
    rgb = rgb * (1.0 - rimA) + rimCol * rimA;
    alpha = alpha * (1.0 - rimA) + rimA;

    // The line at the front, over all of it.
    float line = 0.85 * exp(-far * far / (uLine * uLine));
    rgb = rgb * (1.0 - line) + mix(uC3, vec3(1.0), 0.6) * line;
    alpha = alpha * (1.0 - line) + line;

    float k = min(uAlpha, 1.0);
    gl_FragColor = dusked(vec4(rgb * uBrightness * k, alpha * k) * clear);
    return;
  }

  float band = exp(-d * d * uTight);

  // The slope of the crest, as if it stood up from the page: the colours turn with it.
  float slope = -2.0 * d * uTight * band;
  vec3 N = normalize(vec3(0.0, -slope * 0.18, 1.0));

  // A short, faint wake behind the crest, and a halo while it is mid-screen.
  float behind = max(-d, 0.0);
  float trail = smoothstep(0.0, 0.08, behind) * (1.0 - smoothstep(0.12, 0.65, behind)) * 0.10;
  float halo = exp(-d * d * 2.5) * 0.05 * 4.0 * uProgress * (1.0 - uProgress);
  // The colour it leaves on the edges of the screen, where it has passed.
  vec2 px = s * uRes;
  float inset = min(min(px.x, uRes.x - px.x), min(px.y, uRes.y - px.y)) / max(uEdge, 1.0);
  float rim = exp(-inset * inset) * smoothstep(0.0, 0.12, behind) * step(0.5, uEdge);
  float intensity = clamp(max(band, trail) + halo * (1.0 - band) + rim, 0.0, 1.0);

  float ripple = sin(cross * 12.0 + uv.y * 3.0 + uTime * 0.40) * 0.015;
  float t = N.y * 0.08 + uv.y * 0.90 + cross * 0.16 + ripple + uHue + uTime * 0.04;
  // Several tones at once: the colours run across the band, front to back, and drift along it.
  float along = uFrom > 3.5 ? atan(s.y * uRes.y - uOrigin.y, s.x * uRes.x - uOrigin.x) / (2.0 * PI) : cross;
  t += uTones * (d * 2.4 + sin(along * 2.0 * PI * 2.0 + uTime * 0.30) * 0.14 + sin(along * 2.0 * PI * 5.0 - uTime * 0.22) * 0.06);
  // Neighbouring hues run into one another instead of standing in lanes (less so with tones on: they would run into one).
  float near = mix(0.18, 0.05, clamp(uTones, 0.0, 1.0));
  vec3 col = (pal(t) * 0.50 + pal(t - near) * 0.25 + pal(t + near) * 0.25) * uBrightness;

  vec3 H = normalize(normalize(vec3(0.35, 0.55, 0.9)) + vec3(0.0, 0.0, 1.0));
  float fresnel = pow(1.0 - clamp(N.z, 0.0, 1.0), 3.0);
  float spec = pow(clamp(dot(N, H), 0.0, 1.0), 80.0);

  // Weaker as it comes on and as it leaves the screen.
  float entry = mix(0.2, 1.0, 4.0 * uProgress * (1.0 - uProgress));
  float bodyA = intensity * uAlpha * entry;
  float high = band * uAlpha * entry * uSwell;
  vec3 emit = (col * fresnel * 0.55 + vec3(spec) * 1.1) * high;
  gl_FragColor = dusked(vec4(col * bodyA + emit, min(bodyA + (fresnel * 0.4 + spec * 0.9) * high, 1.0)) * clear);
}`;
let So;
function Mx() {
  if (So !== void 0) return So;
  So = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!i) return null;
  const r = (v, p) => {
    const b = i.createShader(v);
    return b ? (i.shaderSource(b, p), i.compileShader(b), b) : null;
  }, s = r(i.VERTEX_SHADER, Ex), c = r(i.FRAGMENT_SHADER, Tx), f = i.createProgram();
  if (!s || !c || !f) return null;
  if (i.attachShader(f, s), i.attachShader(f, c), i.linkProgram(f), !i.getProgramParameter(f, i.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", i.getShaderInfoLog(c)), null;
  i.useProgram(f), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), i.STATIC_DRAW);
  const h = i.getAttribLocation(f, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = {};
  for (const v of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) m[v] = i.getUniformLocation(f, v);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    l.remove(), So = void 0;
  }), Hp(), So = { canvas: l, gl: i, at: m, hue: Math.random() * 0.4, born: performance.now() }, So;
}
function Hp() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const l = document.createElement("style");
  l.setAttribute("data-sweep-css", ""), l.textContent = Sx, document.head.appendChild(l);
}
function xs(l) {
  const i = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let r = i.nextNode();
  for (; r; ) {
    let s = !0;
    if (!l.has(r) && !r.hasAttribute("data-glass-gather") && !r.hasAttribute("data-sweep-band")) {
      const c = getComputedStyle(r), f = c.getPropertyValue("view-transition-name");
      f && f !== "none" && (r.setAttribute("data-sweep-unnamed", ""), l.add(r)), s = c.display !== "none";
    }
    r = s ? i.nextNode() : Ax(i);
  }
}
function Ax(l) {
  do
    if (l.nextSibling()) return l.currentNode;
  while (l.parentNode());
  return null;
}
function qp(l) {
  for (const i of l) i.removeAttribute("data-sweep-unnamed");
  l.clear();
}
let wu;
const Rx = 393 * 852, Cx = 9e6, zx = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function Ox() {
  if (wu !== void 0) return wu;
  wu = null;
  const l = document.createElement("canvas"), i = new xx(l, { alpha: !0 });
  if (!i.ok) return null;
  l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const r = () => {
    const c = document.createElement("canvas");
    return c.setAttribute("aria-hidden", "true"), c.setAttribute("data-glass-skip", ""), c.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", c;
  }, s = { canvas: l, renderer: i, pictures: [r(), r()], cut: null };
  l.addEventListener("webglcontextlost", () => {
    l.remove();
    for (const c of s.pictures) c.remove();
    wu = void 0;
  }), Hp();
  try {
    const c = document.createElement("style");
    c.setAttribute("data-sweep-cut", ""), document.head.appendChild(c);
    const f = c.sheet;
    f && (f.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), f.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), s.cut = [f.cssRules[0], f.cssRules[1]]);
  } catch {
  }
  return wu = s, s;
}
const _x = (l) => {
  const [i, r, s] = jp(l);
  return [i * 255, r * 255, s * 255];
}, ls = (l, i, r) => [l[0] + (i[0] - l[0]) * r, l[1] + (i[1] - l[1]) * r, l[2] + (i[2] - l[2]) * r];
function Dx(l, i) {
  if (l) {
    const [s, c, f, h] = [0, 1, 2, 3].map((m) => _x(l[m % l.length]));
    return { colors: [c, f, s, h, c, ls(f, h, 0.5), ls(c, s, 0.5)], ahead: h, behind: s };
  }
  const r = (s) => [0, 1, 2].map((c) => wt(i.a[c] + i.b[c] * Math.cos(2 * Math.PI * (i.c[c] * s + i.d[c]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((s) => r(s / 7)), ahead: ls(r(0.2), [255, 255, 255], 0.45), behind: ls(r(0.7), [0, 0, 0], 0.3) };
}
function Nx({ point: l, keep: i, under: r, span: s, above: c, work: f, change: h, S: m, from: v, colors: p, taken: b, engine: g, w }) {
  Bi = !0;
  const M = i instanceof HTMLElement ? i : null, R = M?.contains(document.activeElement) ? document.activeElement : null;
  M && (M.inert = !0);
  const O = () => {
    !M || !M.inert || (M.inert = !1, R?.isConnected && document.activeElement === document.body && R.focus({ preventScroll: !0 }));
  }, { canvas: X, renderer: G, pictures: D } = w, U = document.documentElement, k = innerWidth, L = innerHeight, P = b?.lean.canvas.isConnected ? b : null;
  let W = P ? P.lean : Yp(l, s, i, c);
  const at = P?.gather ?? 0, Et = P?.haze ?? 0, Rt = Fp(i, l, m.sink, at), $ = () => m.beat > 0 ? Co(m.beat) : void 0, j = v === "center", Y = j ? "center" : v === "left" || v === "right" ? "horizontal" : "vertical", ut = v === "right", rt = v === "top", F = wt(Math.sqrt(k * L / Rx), 0.6, 2.2), tt = k / F, lt = L / F, dt = P2(Y), Ut = dt;
  for (const [ot, _t] of Object.entries({ ...zx, ...m.wave })) typeof _t == "number" && Number.isFinite(_t) && (Ut[ot] = _t);
  dt.palette = Dx(p, m.palette), dt.cornerRadius = 0, dt.hairlineWidth /= Math.sqrt(F), dt.particleSize /= Math.sqrt(F);
  const $t = Np(dt), Jt = dx(dt), pt = { data: new Float32Array(Jt.length * 3), count: 0 }, T = Up(), I = { x: 0, y: 0, a: 0 }, z = j && r?.isConnected ? r.getBoundingClientRect() : null, ht = ut ? k - l.x : l.x, St = rt ? L - l.y : l.y;
  let Ct;
  if (j) Ct = z && z.width > 0 ? { x: z.left, y: z.top, w: z.width, h: z.height } : { x: ht - 29 * F, y: St - 29 * F, w: 58 * F, h: 58 * F };
  else if (Y === "horizontal") {
    const ot = Math.min(L * 0.5, 240 * F);
    Ct = { x: -20 * F, y: St - ot / 2, w: 40 * F, h: ot };
  } else {
    const ot = Math.min(k - 48 * F, 345 * F);
    Ct = { x: ht - ot / 2, y: L - 20 * F, w: ot, h: 40 * F };
  }
  const Lt = { x: Ct.x / F, y: Ct.y / F, w: Ct.w / F, h: Ct.h / F }, st = Math.min(2, devicePixelRatio || 1, Math.sqrt(Cx / (k * L))), Mt = Math.max(1, Math.round(k * st)), Me = Math.max(1, Math.round(L * st)), ct = (ot) => ot.hasAttribute("data-glass-skip") || ot === i, xn = (ot, _t) => {
    const Dt = D[ot];
    Dt.isConnected || document.body.appendChild(Dt), (Dt.width !== Mt || Dt.height !== Me) && (Dt.width = Mt, Dt.height = Me);
    const ae = Dt.getContext("2d");
    return ae ? (ae.setTransform(ut ? -st : st, 0, 0, rt ? -st : st, ut ? Mt : 0, rt ? Me : 0), ae.globalAlpha = 1, ae.fillStyle = Gd(document.body), ae.fillRect(0, 0, k, L), Ts(ae, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: k, bottom: L }, skip: ct }), G.setScreen(Dt, tt, lt, dt.blur, _t), !0) : !1;
  };
  X.width = Mt, X.height = Me, X.style.width = `${k}px`, X.style.height = `${L}px`, X.style.transform = ut || rt ? `scale(${ut ? -1 : 1}, ${rt ? -1 : 1})` : "", G.clear();
  const ge = (ot = 0, _t = 0) => {
    const Dt = T.radius - ys;
    if (Dt <= 0) return "none";
    const ae = [], we = (jt, Xt) => ae.push(`${(jt - ot).toFixed(1)}px ${(Xt - _t).toFixed(1)}px`);
    for (const [jt, Xt] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) we(jt * k, Xt * L);
    const oe = Math.cos(T.tilt), Pt = Math.sin(T.tilt);
    for (let jt = 0; jt <= 56; jt++) {
      const Xt = jt / 56 * Math.PI * 2, _e = ((Math.cos(Xt) >= 0 ? T.spine : -T.spine) + Dt * Math.cos(Xt)) / T.squash, $e = Dt * Math.sin(Xt), Pe = (T.ox + oe * _e - Pt * $e) * F, Nn = (T.oy + Pt * _e + oe * $e) * F;
      we(ut ? k - Pe : Pe, rt ? L - Nn : Nn);
    }
    return `polygon(evenodd, ${ae.join(", ")})`;
  }, he = ys + dt.swell + 12;
  let zt = "waiting";
  const Zt = performance.now();
  let ne = 0, pe = 0, Fe = 0, Ln = 1, Ve = { gather: at, haze: Et }, Dn = !1, cn = null, fn = null;
  const Oe = /* @__PURE__ */ new Set(), Le = () => {
    for (const ot of w.cut ?? []) ot.style.clipPath = "";
  }, We = () => {
    const ot = !!cn && !T.hasCleared;
    cn?.skipTransition(), W?.end(), W = null, O(), ot && Dn && (Dn = !1, xn(1, "content"));
  }, mn = (ot) => {
    We(), ot instanceof PointerEvent && ot.isPrimary && ot.button === 0 && Xp(ot);
  }, Tn = () => {
    cn = null, fn?.cancel(), fn = null, Le();
    for (const ot of bs) removeEventListener(ot, mn, !0);
    U.removeAttribute("data-sweep"), qp(Oe), i?.removeAttribute("data-sweep-kept"), zt === "run" && We();
  }, gn = () => {
    Fe = performance.now(), Ln = Ve.gather, zt = "run";
  }, sa = (ot) => ot.catch(() => {
  }).then(() => {
    We(), Dn = !1, xn(0, "content"), requestAnimationFrame(gn);
  }), ta = () => {
    zt = "turn", W?.still(), xn(0, "content"), document.body.appendChild(X), xs(Oe), U.setAttribute("data-sweep", ""), z && i?.setAttribute("data-sweep-kept", "");
    let ot = Promise.resolve(), _t = !1;
    const Dt = document.startViewTransition(async () => {
      ot = Promise.resolve().then(h), _t = !await Promise.race([ot.then(() => !0, () => !0), Co(kp).then(() => !1)]), _t || (Dn = xn(1, "revealed"), xs(Oe));
    });
    cn = Dt, Dt.finished.catch(() => {
    }).then(Tn), Dt.ready.then(
      () => {
        if (_t) {
          Dt.skipTransition(), sa(ot);
          return;
        }
        if (z)
          try {
            fn = U.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), fn.pause();
          } catch {
          }
        for (const ae of bs) addEventListener(ae, mn, { capture: !0, passive: !0 });
        gn();
      },
      () => {
        sa(ot);
      }
    );
  }, ea = () => {
    W?.end(), W = null, Rt.end(), cn?.skipTransition(), Le(), G.lost || G.clear(), X.remove(), Bi = !1, O();
  };
  Promise.all([f, Co(m.gather)]).then($).then(
    () => {
      ne = performance.now(), pe = Ve.gather, zt = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ea
  );
  const Ma = z ? Math.max(...[z.left, z.right].flatMap((ot) => [z.top, z.bottom].map((_t) => Math.hypot(ot - (z.left + z.width / 2), _t - (z.top + z.height / 2))))) : 0;
  return g.drive(() => {
    if (!Bi) return !1;
    const ot = performance.now();
    let { gather: _t, haze: Dt } = Ve;
    if (zt === "waiting" || zt === "snap") {
      const ae = wt((ot - Zt) / (m.gather + m.beat));
      if (_t = at + Math.max(0, m.hold - at) * ka(ae) * ae, Dt = Et, zt === "snap") {
        const we = Math.max(m.strike, pe), oe = we > 0 ? m.snap * (1 - pe / we) : 0, Pt = oe > 0 ? wt((ot - ne) / oe) : 1;
        if (_t = pe + (we - pe) * Gp(Pt), Dt = Et + (1 - Et) * ka(Pt), Pt >= 1)
          return Ve = { gather: _t, haze: Dt }, W?.lean(_t, Dt), Rt.to(_t), ta(), !0;
      }
    } else if (zt === "run") {
      if (G.lost)
        return ea(), !1;
      const ae = ot - Fe, we = wt(ae / ($t * 1e3)), oe = Math.max(0, 1 - ae / Math.max(1, m.letGo)) ** 2;
      if (_t = Ln * oe, Dt = Math.min(1, Ln) * oe, we >= 1)
        return ea(), !1;
      if (ux(we, Lt, tt, lt, dt, null, T), cn) {
        if (T.hasCleared) We();
        else if (w.cut) {
          w.cut[0].style.clipPath = ge();
          const jt = W?.canvas.getBoundingClientRect();
          w.cut[1].style.clipPath = jt ? ge(jt.left, jt.top) : "";
        }
        fn && (fn.currentTime = ka(wt((T.radius * F - Ma - 24) / (0.3 * L))) * 1e3);
      }
      let Pt = 0;
      for (const jt of Jt)
        hx(jt, T, Lt, dt, I), !(I.a <= 2e-3) && (pt.data[Pt * 3] = I.x, pt.data[Pt * 3 + 1] = I.y, pt.data[Pt * 3 + 2] = Math.floor(jt.size * 10) + Math.min(I.a, 0.999), Pt++);
      pt.count = Pt, G.setSize(tt, lt), G.setBlur(dt.blur), G.render(T, dt, sx(we * $t, tt, lt, 0, dt.rimPulse), pt, { floor: 0, gain: 1, round: !0, same: !Dn, release: Dn ? he : 0 });
    }
    return Ve = { gather: _t, haze: Dt }, W?.lean(_t, Dt), Rt.to(_t), !0;
  }), !0;
}
const ka = (l) => l * l * (3 - 2 * l), Gp = (l) => 1 - (1 - l) ** 3, jp = (l) => {
  const i = l.replace("#", ""), r = parseInt(i.length === 3 ? i.replace(/./g, "$&$&") : i, 16) || 0;
  return [(r >> 16) / 255, (r >> 8 & 255) / 255, (r & 255) / 255];
}, Co = (l) => new Promise((i) => setTimeout(i, l));
function Xp(l) {
  const i = (c) => {
    if (s(), c.target !== document.documentElement) return;
    const f = document.elementFromPoint(l.clientX, l.clientY);
    !(f instanceof HTMLElement) || f === document.documentElement || (c.stopImmediatePropagation(), f.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), f.click());
  }, r = setTimeout(() => s(), 1500), s = () => {
    clearTimeout(r), removeEventListener("click", i, !0);
  };
  addEventListener("click", i, !0);
}
function Bx({ zone: l, along: i, lag: r, center: s, sideways: c, far: f }) {
  const v = r + l, p = Math.ceil((v + l + 1.5 * i) / 4), b = p * 4, g = document.createElement("canvas");
  g.width = c ? p : 96, g.height = c ? 96 : p;
  const w = g.getContext("2d");
  if (!w) return null;
  const M = w.createImageData(g.width, g.height);
  for (let X = 0; X < 96; X++) {
    const G = wt(((X + 0.5) / 96 - s) / 0.5, -1, 1), D = v - r * G * G;
    for (let U = 0; U < p; U++) {
      const k = wt(((U + 0.5) * 4 - D + l) / (2 * l)), L = f ? p - 1 - U : U;
      M.data[(c ? X * g.width + L : L * g.width + X) * 4 + 3] = Math.round(255 * k * k * (3 - 2 * k));
    }
  }
  w.putImageData(M, 0, 0);
  const R = g.toDataURL("image/png"), O = new Image();
  return O.src = R, O.decode?.().catch(() => {
  }), { url: R, length: b, crest: v, read: O };
}
let Bi = !1;
const Ux = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, Yp = (l, i, r, s) => $2(l, { span: i ?? Math.min(innerWidth, innerHeight), keep: r, above: s, skip: r && ((c) => c === r) });
function Fp(l, i, r, s) {
  const c = r > 0 && l instanceof HTMLElement ? l : null;
  if (!c) return { to: (m) => {
  }, end: () => {
  } };
  const f = c.getBoundingClientRect(), h = { origin: c.style.transformOrigin, transform: c.style.transform };
  return c.style.transformOrigin = `${i.x - f.left}px ${i.y - f.top}px`, {
    to: (m) => {
      c.style.transform = `scale(${(1 / (1 + r * $n.pull * Math.max(0, m - s))).toFixed(4)})`;
    },
    end: () => {
      c.style.transformOrigin = h.origin, c.style.transform = h.transform;
    }
  };
}
let Nv = null;
function Lx({ at: l, keep: i, under: r = i, span: s, above: c, tune: f, work: h, change: m, ...v }) {
  const p = { ...Lp, ...f }, b = v.from ?? p.from, g = v.colors !== void 0 ? v.colors : p.colors, w = Nv;
  Nv = null;
  const M = Ux() && !Bi ? Nu() : null, R = M && (v.look ?? p.look) === "wave" ? Ox() : null;
  if (M && R) return Nx({ point: l, keep: i, under: r, span: s, above: c, work: h, change: m, S: p, from: b, colors: g?.length ? g : null, taken: w, engine: M, w: R });
  const O = M && Mx();
  if (!M || !O)
    return w?.lean.end(), !1;
  Bi = !0;
  const X = i instanceof HTMLElement ? i : null, G = X?.contains(document.activeElement) ? document.activeElement : null;
  X && (X.inert = !0);
  const { canvas: D, gl: U, at: k } = O, L = document.documentElement, P = innerWidth, W = innerHeight, at = Math.min(2, devicePixelRatio || 1), Et = w?.lean.canvas.isConnected ? w : null;
  let Rt = Et ? Et.lean : Yp(l, s, i, c);
  const $ = Et?.gather ?? 0, j = Et?.haze ?? 0, Y = Fp(i, l, p.sink, $), ut = () => p.beat > 0 ? Co(p.beat) : void 0, rt = g?.length ? g : null, F = b === "center", tt = b === "left" || b === "right", lt = b === "bottom" || b === "right", dt = p.wake > 0 && !!rt, Ut = Math.max(0.2, p.linger), $t = dt ? Ut : Math.max(0.2, Math.sqrt(4.6 / p.tight)), Jt = Math.hypot(Math.max(l.x, P - l.x), Math.max(l.y, W - l.y)) / W, pt = F ? { start: 0, end: Jt + $t } : { start: -0.2, end: 1 + $t + p.curve }, T = wt(tt ? l.y / W : l.x / P), I = (ot, _t) => {
    const Dt = lt ? 1 - _t : _t;
    return tt ? [Dt * P, ot * W] : [ot * P, Dt * W];
  }, z = (ot, _t = 0, Dt = 0) => {
    const ae = pt.start + (pt.end - pt.start) * ot, we = [], oe = (Pt, jt) => we.push(`${(Pt - _t).toFixed(1)}px ${(jt - Dt).toFixed(1)}px`);
    if (F) {
      const Pt = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [jt, Xt] of Pt) oe(jt * P, Xt * W);
      for (let jt = 0; jt <= 48; jt++) {
        const Xt = jt / 48 * Math.PI * 2;
        oe(l.x + Math.cos(Xt) * ae * W, l.y + Math.sin(Xt) * ae * W);
      }
      return `polygon(evenodd, ${we.join(", ")})`;
    }
    for (let Pt = 0; Pt <= 32; Pt++) {
      const jt = -0.02 + 1.04 * Pt / 32, Xt = wt((jt - T) / 0.5, -1, 1);
      oe(...I(jt, ae - p.curve * Xt * Xt));
    }
    return oe(...I(1.02, ae + 3)), oe(...I(-0.02, ae + 3)), `polygon(${we.join(", ")})`;
  }, ht = tt ? P : W, St = F ? 0 : Math.max(0, p.soft) * 0.5 * ht / Math.sqrt(p.tight), Ct = St > 0 ? Bx({ zone: St, along: ht, lag: p.curve * ht, center: T, sideways: tt, far: lt }) : null, Lt = ((F ? Jt : 1 + p.curve + St / ht) - pt.start) / (pt.end - pt.start);
  D.width = Math.round(P * at), D.height = Math.round(W * at), D.style.width = `${P}px`, D.style.height = `${W}px`, U.viewport(0, 0, D.width, D.height), U.uniform2f(k.uRes, D.width, D.height), U.uniform1f(k.uTight, p.tight), U.uniform2f(k.uTravel, pt.start, pt.end), U.uniform1f(k.uHue, O.hue), U.uniform1f(k.uBrightness, L.getAttribute("data-theme") === "dark" ? p.dim : p.brightness), U.uniform1f(k.uSwell, p.swell), U.uniform1f(k.uCurve, p.curve), U.uniform1f(k.uCenter, T), U.uniform1f(k.uFrom, wx.indexOf(b)), U.uniform2f(k.uOrigin, l.x * at, l.y * at), U.uniform1f(k.uEdge, p.edge * at), U.uniform1f(k.uTones, p.tones), U.uniform1f(k.uWake, p.wake * at), U.uniform1f(k.uLine, Math.max(0.5, p.line) * at), U.uniform1f(k.uDots, p.dots), U.uniform1f(k.uDpr, at), U.uniform1f(k.uLinger, Ut);
  const st = F && r ? r.getBoundingClientRect() : null, Mt = () => {
    const ot = r?.isConnected ? r.getBoundingClientRect() : null;
    if (!r || !ot || ot.width <= 0) return;
    const _t = Math.min(ot.width / 2, ot.height / 2, parseFloat(getComputedStyle(r).borderTopLeftRadius) || 0);
    U.uniform4f(k.uUnder, (ot.left + ot.width / 2) * at, (ot.top + ot.height / 2) * at, ot.width / 2 * at, ot.height / 2 * at), U.uniform1f(k.uUnderR, _t * at);
  };
  U.uniform4f(k.uUnder, 0, 0, 0, 0), st && Mt();
  const Me = st ? Math.max(Math.hypot(st.left - l.x, st.top - l.y), Math.hypot(st.right - l.x, st.top - l.y), Math.hypot(st.left - l.x, st.bottom - l.y), Math.hypot(st.right - l.x, st.bottom - l.y)) : 0, ct = [(Me + 24) / (pt.end * W), (Me + 24) / (pt.end * W) + 0.3 / pt.end].map((ot) => wt(ot, 0, 0.98)), xn = (ot) => 1 - ka(wt((ot - ct[0]) / Math.max(1e-3, ct[1] - ct[0])));
  if (U.uniform1f(k.uStops, rt ? 1 : 0), rt) for (let ot = 0; ot < 4; ot++) U.uniform3f(k[`uC${ot}`], ...jp(rt[ot % rt.length]));
  const { a: ge, b: he, c: zt, d: Zt } = p.palette;
  U.uniform3f(k.uPalA, ge[0], ge[1], ge[2]), U.uniform3f(k.uPalB, he[0], he[1], he[2]), U.uniform3f(k.uPalC, zt[0], zt[1], zt[2]), U.uniform3f(k.uPalD, Zt[0], Zt[1], Zt[2]), U.clearColor(0, 0, 0, 0), U.clear(U.COLOR_BUFFER_BIT), document.body.appendChild(D);
  const ne = p.hold >= p.strike;
  let pe = "waiting";
  const Fe = performance.now();
  let Ln = 0, Ve = 0, Dn = 0, cn = 1, fn = 1, Oe = { gather: $, haze: j, progress: 0, strength: 0 }, Le = null, We = [];
  const mn = /* @__PURE__ */ new Set(), Tn = () => {
    Le?.skipTransition(), Rt?.end(), Rt = null;
  }, gn = (ot) => {
    Tn(), ot instanceof PointerEvent && ot.isPrimary && ot.button === 0 && Xp(ot);
  }, sa = () => {
    Le = null;
    for (const ot of We) ot.cancel();
    We = [];
    for (const ot of bs) removeEventListener(ot, gn, !0);
    L.removeAttribute("data-sweep"), qp(mn), i?.removeAttribute("data-sweep-kept"), pe === "run" && Tn();
  }, ta = () => {
    Dn = performance.now(), cn = Oe.strength, fn = Oe.gather, pe = "run";
  }, ea = () => {
    pe = "turn", Rt?.still(), xs(mn), L.setAttribute("data-sweep", ""), st && i?.setAttribute("data-sweep-kept", "");
    let ot = Promise.resolve(), _t = !1;
    const Dt = document.startViewTransition(async () => {
      ot = Promise.resolve().then(m), _t = !await Promise.race([ot.then(() => !0, () => !0), Co(kp).then(() => !1)]), _t || xs(mn);
    });
    Le = Dt, Dt.finished.catch(() => {
    }).then(sa), Dt.ready.then(
      () => {
        if (_t) {
          Dt.skipTransition(), ot.catch(() => {
          }).then(() => {
            Tn(), requestAnimationFrame(ta);
          });
          return;
        }
        const ae = (jt, Xt = 0, _e = 0) => {
          try {
            const $e = L.animate({ clipPath: [z(0, Xt, _e), z(1, Xt, _e)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: jt });
            $e.pause(), We.push($e);
          } catch {
          }
        }, we = (jt, Xt = 0, _e = 0) => {
          if (!Ct) return !1;
          try {
            const $e = (Mn) => {
              const Ie = (pt.start + (pt.end - pt.start) * Mn) * ht - Ct.crest, tn = lt ? ht - Ie - Ct.length : Ie;
              return tt ? `${(tn - Xt).toFixed(1)}px ${-_e}px` : `${-Xt}px ${(tn - _e).toFixed(1)}px`;
            }, Pe = tt ? `${Ct.length}px ${W}px` : `${P}px ${Ct.length}px`, Nn = `url("${Ct.url}")`, Ft = L.animate(
              { maskImage: [Nn, Nn], maskSize: [Pe, Pe], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [$e(0), $e(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: jt }
            );
            return Ft.pause(), We.push(Ft), !0;
          } catch {
            return !1;
          }
        }, oe = (jt, Xt = 0, _e = 0) => {
          we(jt, Xt, _e) || ae(jt, Xt, _e);
        };
        oe("::view-transition-old(root)");
        const Pt = Rt?.canvas.getBoundingClientRect();
        if (Pt && oe("::view-transition-new(sweep-lean)", Pt.left, Pt.top), st)
          try {
            const jt = L.animate({ opacity: [1, 1, 0, 0], offset: [0, ct[0], ct[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            jt.pause(), We.push(jt);
          } catch {
          }
        for (const jt of bs) addEventListener(jt, gn, { capture: !0, passive: !0 });
        ta();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => ot.catch(() => {
      }).then(() => {
        Tn(), ta();
      })
    );
  }, Ma = () => {
    Rt?.end(), Rt = null, Y.end(), Le?.skipTransition(), D.remove(), Bi = !1, X && (X.inert = !1, G?.isConnected && document.activeElement === document.body && G.focus({ preventScroll: !0 }));
  };
  return Promise.all([h, Co(p.gather)]).then(ut).then(
    () => {
      Ln = performance.now(), Ve = Oe.gather, pe = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    Ma
  ), M.drive(() => {
    if (!Bi) return !1;
    const ot = performance.now();
    let { gather: _t, haze: Dt, progress: ae, strength: we } = Oe, oe = { along: 0, ring: 0 };
    if (pe === "waiting" || pe === "snap") {
      const Pt = wt((ot - Fe) / (p.gather + p.beat));
      if (_t = $ + Math.max(0, p.hold - $) * ka(Pt) * Pt, Dt = ne ? Math.max(j, Math.min(1, _t)) : j, we = (ne ? 1 : 0.55) * ka(Pt), ae = p.peek * ka(Pt), pe === "snap") {
        const jt = Math.max(p.strike, Ve), Xt = jt > 0 ? p.snap * (1 - Ve / jt) : 0, _e = Xt > 0 ? wt((ot - Ln) / Xt) : 1;
        _t = Ve + (jt - Ve) * Gp(_e), Dt = j + (1 - j) * ka(_e), we = Math.max(we, ka(_e)), _e >= 1 && ea();
      }
    } else if (pe === "run") {
      const Pt = ot - Dn, jt = wt(Pt / p.run), Xt = Math.max(0, 1 - Pt / p.release) ** 2;
      _t = fn * Xt, Dt = Math.min(1, fn) * Xt;
      const _e = p.rippleRun > 0 ? wt(Pt / p.rippleRun) : 1;
      oe = { along: $n.peek + (1 - $n.peek) * (1 - (1 - _e) ** 2.4), ring: p.ripple * (1 - _e) ** 1.2 * ka(wt(Pt / p.ramp)) }, ae = p.peek + (1 - p.peek) * (1 - (1 - jt) ** 2.4), we = (dt ? 1 - ka(wt((jt - 0.7) / 0.3)) : (1 - jt) ** 1.2) * (cn + (1 - cn) * ka(wt(Pt / p.ramp)));
      for (const $e of We) $e.currentTime = wt(ae) * 1e3;
      if (Le && ae >= Lt && Tn(), jt >= 1)
        return Ma(), !1;
    }
    return Oe = { gather: _t, haze: Dt, progress: ae, strength: we }, Rt?.lean(_t, Dt), Y.to(_t), Rt?.ripple(oe.along, oe.ring), U.uniform1f(k.uTime, (ot - O.born) / 1e3), U.uniform1f(k.uProgress, ae), U.uniform1f(k.uAlpha, wt(we * p.alpha, 0, 1.5)), U.uniform1f(k.uUnderA, pe === "run" ? xn(ae) : 1), U.uniform1f(k.uDusk, wt(p.dusk) * wt(_t)), st && Mt(), U.clear(U.COLOR_BUFFER_BIT), U.drawArrays(U.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function kx(l, i = Lp.from) {
  const r = l.getBoundingClientRect(), s = i === "center" && l.matches('[role="slider"]'), c = { x: s ? r.right - r.height / 2 : r.left + r.width / 2, y: r.top + r.height / 2 };
  let f = 0;
  for (const b of document.querySelectorAll("[data-sweep-above]")) f = Math.max(f, b.getBoundingClientRect().bottom);
  const h = f < c.y ? f : 0, m = i === "top" ? { x: c.x, y: h } : i === "bottom" ? { x: c.x, y: innerHeight } : i === "left" ? { x: 0, y: c.y } : i === "right" ? { x: innerWidth, y: c.y } : c, v = i === "center" && f < c.y ? (c.y - f) / $n.reach : 1 / 0, p = s && l.querySelector('[data-glass-slide="disc"]') || l;
  return { at: m, keep: l.closest("[data-sweep-keep]") ?? l, under: p, span: Math.min(innerWidth, innerHeight, v), above: h, from: i };
}
const Hx = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, qx = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, Bv = { duration: 0.25, gap: 0.01 }, Gx = 0.25, jx = 0.54, Xx = 0.6, Yx = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, is = (l) => `linear-gradient(${l},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, Fx = {
  maskImage: `${is("to right")},${is("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${is("to right")},${is("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, Uv = { scale: "var(--glass-bend, 1)" }, ld = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Xd = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, Vx = () => /* @__PURE__ */ bt.jsxs("svg", { ...Xd, strokeWidth: "2", children: [
  /* @__PURE__ */ bt.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ bt.jsx("path", { d: "m11 5 7 7-7 7" })
] }), Qx = () => /* @__PURE__ */ bt.jsx("svg", { ...Xd, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ bt.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), Zx = () => /* @__PURE__ */ bt.jsx("svg", { ...Xd, strokeWidth: "2.5", children: /* @__PURE__ */ bt.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function Kx({
  children: l,
  onAction: i,
  onActionError: r,
  pendingLabel: s,
  successLabel: c,
  errorLabel: f,
  resetAfter: h = 0,
  resetKey: m,
  icon: v,
  sweep: p = !1,
  material: b = "clear",
  size: g = "md",
  tint: w,
  disabled: M = !1,
  className: R = "",
  type: O = "button",
  ...X
}) {
  const G = Hx[g], [D, U] = ft.useState("idle"), [k, L] = ft.useState(!1), [P, W] = ft.useState(!1), [at, Et] = ft.useState(), [Rt, $] = ft.useState(0), j = ft.useRef(null), Y = ft.useRef(!0), ut = D === "pending" ? s ?? l : D === "success" ? c ?? l : k ? f ?? l : l;
  ft.useEffect(() => {
    const Jt = j.current;
    if (!Jt) return;
    const pt = new ResizeObserver(() => Et(Jt.offsetWidth));
    return pt.observe(Jt), () => pt.disconnect();
  }, []), ft.useEffect(() => (Y.current = !0, () => {
    Y.current = !1;
  }), []), ft.useEffect(() => {
    if (D !== "success" || !h) return;
    const Jt = setTimeout(() => U("idle"), h);
    return () => clearTimeout(Jt);
  }, [D, h]);
  const rt = ft.useRef(0), F = ft.useRef(m);
  ft.useEffect(() => {
    Object.is(F.current, m) || (F.current = m, rt.current++, U("idle"), L(!1));
  }, [m]);
  const tt = (Jt) => {
    if (D !== "idle" || M) return;
    const pt = ++rt.current, T = () => Y.current && pt === rt.current;
    W(!0), L(!1), U("pending");
    const I = new Promise((st) => st(i())), z = () => {
      T() && (U("success"), $((st) => st + 1));
    }, ht = (st) => {
      T() && (U("idle"), L(!0)), r?.(st);
    }, St = p === !0 ? {} : p || null;
    if (!St) return void I.then(z, ht);
    const Ct = () => {
      let st;
      return x2.flushSync(() => {
        z(), st = St.change?.();
      }), st;
    }, Lt = kx(Jt, St.from);
    b === "clear" && (Lt.under = null), Lx({ ...Lt, colors: St.colors, look: St.look, tune: St.tune, work: I, change: Ct }) ? I.catch(ht) : I.then(Ct, ht);
  }, lt = P ? { "data-glass-in": "" } : {}, dt = typeof ut == "string", Ut = P ? dt ? Bv.duration + Bv.gap * Math.max(0, Array.from(ut).length - 1) : Gx : 0, $t = Math.max(Ut, P ? jx : 0) + Xx;
  return /* @__PURE__ */ bt.jsxs(
    "button",
    {
      type: O,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": D,
      "aria-busy": D === "pending",
      "aria-disabled": D !== "idle" || void 0,
      disabled: M,
      onClick: (Jt) => tt(Jt.currentTarget),
      style: { paddingRight: G.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${G.host} ${qx[b]} ${R}`,
      ...X,
      children: [
        /* @__PURE__ */ bt.jsx(_p, { material: b, tint: w, droplet: D === "idle" ? "apart" : "merged", pulse: Rt, pulseHold: $t }),
        /* @__PURE__ */ bt.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: Yx }),
        /* @__PURE__ */ bt.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${ld}`, style: { width: at, ...Fx, ...Uv }, children: [
          /* @__PURE__ */ bt.jsx("span", { ref: j, className: "invisible absolute", children: ut }),
          dt ? /* @__PURE__ */ bt.jsx("span", { children: Array.from(ut, (Jt, pt) => /* @__PURE__ */ bt.jsx("span", { ...P ? { "data-glass-letter": "" } : {}, style: { "--glass-c": pt }, children: Jt }, pt)) }, D) : /* @__PURE__ */ bt.jsx("span", { ...lt, children: ut }, D)
        ] }),
        /* @__PURE__ */ bt.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${ld}`, style: { width: D === "idle" ? G.apart - G.merged : 0 } }),
        D === "idle" && /* @__PURE__ */ bt.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: G.cap } }),
        /* @__PURE__ */ bt.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${ld} ${G.drop}`, style: { ...Uv, translate: D === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ bt.jsx("span", { className: "flex", ...lt, children: D === "pending" ? /* @__PURE__ */ bt.jsx(Qx, {}) : D === "success" ? /* @__PURE__ */ bt.jsx(Zx, {}) : v ?? /* @__PURE__ */ bt.jsx(Vx, {}) }, D) }),
        /* @__PURE__ */ bt.jsx("span", { className: "sr-only", children: l }),
        /* @__PURE__ */ bt.jsx("span", { role: "status", className: "sr-only", children: D === "pending" ? s ?? "" : D === "success" ? c ?? "" : k ? f ?? "" : "" })
      ]
    }
  );
}
var Jx = 4, Vp = (l, i) => !!(l.compareDocumentPosition(i) & Jx), Qp = (l, i) => Vp(l, i) ? -1 : 1, Wx = 16, $x = 32;
function Px(l) {
  let i = l.length < Wx ? null : l[0].el.parentNode;
  for (; i && !l.every(({ el: r }) => i.contains(r)); )
    i = i.parentNode;
  if (i) {
    const r = new Map(
      l.map((h) => [h.el, h])
    ), s = [], c = l[0].el.ownerDocument.createTreeWalker(i, 1);
    let f = l.length * $x;
    for (let h = i; h && f--; h = c.nextNode()) {
      const m = r.get(h);
      if (m && s.push(m) === l.length)
        return s;
    }
  }
  return l.sort((r, s) => Qp(r.el, s.el));
}
function Ix() {
  const l = /* @__PURE__ */ new Map();
  let i, r = [], s = !1, c;
  const f = /* @__PURE__ */ new Set(), h = (b) => l.get(b.key) === b;
  function m(b, g) {
    c ??= new MutationObserver(() => i = void 0);
    const w = g[g.length - 1]?.el;
    for (const { el: M } of b)
      for (let R = M.parentNode; R && !f.has(R) && (f.add(R), c.observe(R, { childList: !0 }), !R.contains(w)); R = R.parentNode)
        ;
  }
  function v() {
    const b = [...l.values()], g = Px(b.filter((w) => w.el.isConnected));
    return g.length < b.length ? g : (typeof MutationObserver < "u" && (c?.disconnect(), f.clear(), m(g, g)), i = g);
  }
  function p(b) {
    const g = r.filter(h);
    if (g.some((M) => !M.el.isConnected))
      return;
    const w = b.filter(h);
    if (!(g.length * Math.log2(w.length + 2) > w.length)) {
      for (const M of g) {
        let R = 0, O = w.length;
        for (; R < O; ) {
          const X = R + O >> 1;
          Vp(w[X].el, M.el) ? R = X + 1 : O = X;
        }
        w.splice(R, 0, M);
      }
      return c && m(g, w), w;
    }
  }
  return {
    /** The entries in the page, in document order. Shared until one is added, removed or moved. */
    list() {
      return c?.takeRecords().length && (i = void 0), i && (r.length || s) && (i = p(i)), r = [], s = !1, i ?? v();
    },
    /** Adds an entry, or replaces the one with its key. Returns its removal. */
    add(b) {
      return i && l.has(b.key) && (s = !0), l.set(b.key, b), i && r.push(b), () => {
        h(b) && (l.delete(b.key), s = !0, l.size || (c?.disconnect(), f.clear(), i = void 0));
      };
    },
    get: (b) => l.get(b),
    size: () => l.size
  };
}
var Zp = (l) => l.isTrusted;
function tw(l, i) {
  setTimeout(() => {
    l.defaultPrevented || i();
  });
}
var ew = /* @__PURE__ */ new Set();
function nw(l) {
  for (let i = l; i; i = i.parentElement)
    if (ew.has(i))
      return !0;
  return !1;
}
function aw(l, i) {
  return l !== void 0 && i === void 0;
}
var Yd = /* @__PURE__ */ new WeakMap();
function Lv(l) {
  return l ? Yd.get(l)?.internals : void 0;
}
var id = /* @__PURE__ */ new Map();
function lw(l) {
  if (typeof document > "u")
    return "";
  if (!id.has(l)) {
    const i = Object.assign(document.createElement("input"), { type: l });
    i.name = "message", i.required = !0, id.set(l, i.validationMessage);
  }
  return id.get(l);
}
var iw = /* @__PURE__ */ new Set([
  "text",
  "search",
  "url",
  "tel",
  "email",
  "password",
  "date",
  "month",
  "week",
  "time",
  "datetime-local",
  "number"
]), ow = /* @__PURE__ */ new WeakSet(), uw = (l) => Array.from(
  l.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (i) => i.form === l && (i.type === "submit" || i.type === "image")
), rw = (l) => l.filter(
  (i) => i instanceof HTMLInputElement && iw.has(i.type)
);
function sw(l) {
  if (!l)
    return;
  const i = uw(l);
  if (i) {
    i.disabled || i.click();
    return;
  }
  rw(Array.from(l.elements)).filter((r) => !ow.has(r)).length <= 1 && l.requestSubmit();
}
function cw(l, i = ["input", "change"]) {
  !l || nw(l) || queueMicrotask(() => {
    l.isConnected && (i.includes("input") && l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), i.includes("change") && l.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function fw(l) {
  for (let i = l.parentElement; i; i = i.parentElement) {
    if (!(i instanceof HTMLFieldSetElement) || !i.disabled)
      continue;
    if (!i.querySelector(":scope > legend")?.contains(l))
      return !0;
  }
  return !1;
}
var dw = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function hw(l, i) {
  const r = [], s = (f) => {
    f.target === l.form && tw(f, () => {
      i.reset(), i.write();
    });
  };
  l.ownerDocument.addEventListener("reset", s, !0), r.push(
    () => l.ownerDocument.removeEventListener("reset", s, !0)
  );
  const c = () => i.focus();
  return l.addEventListener("focus", c), r.push(() => l.removeEventListener("focus", c)), r.push(Kp(l, i.disabled)), () => r.forEach((f) => f());
}
var kv = /* @__PURE__ */ new WeakMap();
function Kp(l, i) {
  let r, s, c = !0;
  const f = () => {
    if (s) {
      s.disconnect();
      for (let v = l.parentElement; v?.closest("fieldset"); v = v.parentElement)
        s.observe(v, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const m = fw(l);
    m !== r && i(r = m);
  }, h = () => {
    c && (typeof MutationObserver < "u" && (s = new MutationObserver(f)), f(), kv.set(l, f));
  };
  return l.isConnected ? h() : queueMicrotask(h), () => {
    c = !1, s?.disconnect(), kv.delete(l);
  };
}
var _l = (l) => l.disabled || l.formDisabled, mw = (l, i) => Kp(l, (r) => i.set({ formDisabled: r }));
function gw(l, i) {
  const r = () => {
    const f = i.checked();
    l.checked !== f && (l.checked = f);
    const h = i.indeterminate?.() ?? !1;
    l.indeterminate !== h && (l.indeterminate = h);
  };
  r();
  const s = [
    i.subscribe(r),
    hw(l, { ...i, write: r })
  ], c = (f) => {
    const h = i.control?.();
    !h || Hv(h) || (f.preventDefault(), i.focus(), i.activate?.(f));
  };
  return l.addEventListener("click", c), s.push(() => l.removeEventListener("click", c)), queueMicrotask(() => {
    const f = i.control?.();
    f && !Hv(f) && s.push(bw(f, () => yw(l)));
  }), () => s.forEach((f) => f());
}
function vw(l, i) {
  const r = Yd.get(l);
  return r ? r.bind(l, r.internals, i) : () => {
  };
}
var pw = 0;
function Hv(l) {
  return l instanceof HTMLButtonElement || l instanceof HTMLInputElement || l instanceof HTMLSelectElement || l instanceof HTMLTextAreaElement || l instanceof HTMLMeterElement || l instanceof HTMLOutputElement || l instanceof HTMLProgressElement || Yd.has(l);
}
function yw(l) {
  const i = [], r = l.closest("label");
  return r?.control === l && i.push(r), l.id && l.getRootNode().querySelectorAll(`label[for="${CSS.escape(l.id)}"]`).forEach((c) => {
    c !== r && c.control === l && i.push(c);
  }), i.sort(Qp);
}
function bw(l, i, r = l) {
  let s;
  const c = () => {
    const f = l.getAttribute("aria-labelledby");
    if (l.hasAttribute("aria-label") || f !== null && f !== s)
      return;
    const h = i();
    for (const v of h)
      v.id || (v.id = `ui-sdk-label-${++pw}`);
    const m = h.map((v) => v.id).join(" ");
    if (!m) {
      s !== void 0 && l.removeAttribute("aria-labelledby"), s = void 0;
      return;
    }
    s = m, f !== m && l.setAttribute("aria-labelledby", m);
  };
  return queueMicrotask(c), r.addEventListener("focusin", c), () => r.removeEventListener("focusin", c);
}
var ws = /* @__PURE__ */ new Set();
function Fd(l) {
  ws.add(l), queueMicrotask(() => {
    ws.delete(l) && l();
  });
}
function xw() {
  for (const l of ws)
    ws.delete(l), l();
}
var od = /* @__PURE__ */ new WeakMap();
function ww(l, i) {
  const r = od.get(l);
  if (r)
    return void r.push(i);
  const s = [i];
  od.set(l, s), Fd(() => {
    od.delete(l);
    const c = {};
    for (const f of s)
      f(c);
    l.set(c);
  });
}
function Sw(l, i, { now: r = !1 } = {}) {
  const s = (c) => r ? l.set({ [i]: c }) : ww(l, (f) => f[i] = c);
  return s(!0), () => s(!1);
}
var Ew = /* @__PURE__ */ new Set([
  "image-load",
  "image-error",
  "imperative",
  "item-removed",
  "unmount",
  "reset",
  "restore",
  "timeout",
  "resize",
  "page-hide"
]), ui;
function Tw(l, i) {
  if (ui === "agent")
    return ui;
  if (Ew.has(l))
    return "programmatic";
  if (i) {
    const r = i();
    return r === "programmatic" && ui ? ui : r;
  }
  return ui ?? "programmatic";
}
function Vd(l, i) {
  const r = ui;
  ui = l;
  try {
    return i();
  } finally {
    ui = r;
  }
}
function Mw(l, i, r = !0) {
  if (!r)
    return { ...l, source: i };
  let s = !1;
  return {
    ...l,
    source: i,
    cancel: () => {
      s = !0;
    },
    get canceled() {
      return s;
    }
  };
}
function Qd(l) {
  return l.tagName === "BUTTON" ? "button" : l.matches("a[href]") ? "link" : "other";
}
function Aw(l) {
  return {
    role: (i, r) => l(i, r) === "other" ? "button" : void 0,
    roles: ["button"]
  };
}
function Rw(l, i) {
  const r = l === "button", s = l === "unknown", c = r || s, f = i.disabled && !i.focusable, m = f && !c ? "-1" : l === "other" ? "0" : void 0;
  return {
    type: c ? i.type : void 0,
    disabled: c && f ? "" : void 0,
    "aria-disabled": i.disabled && (s || !(r && f)) ? "true" : void 0,
    tabindex: i.tabindex ?? m
  };
}
function Jp(l, i) {
  Zp(l) ? Vd("keyboard", () => i.click()) : i.click();
}
function Cw(l, i) {
  l.target !== i || Qd(i) !== "other" || (l.key === "Enter" ? (l.preventDefault(), l.repeat || Jp(l, i)) : l.key === " " && l.preventDefault());
}
function zw(l, i) {
  l.target === i && l.key === " " && Qd(i) === "other" && Jp(l, i);
}
function Wp(l, i, r) {
  if (i === "both")
    return Ow(l, r) ?? (l === "Home" ? "first" : l === "End" ? "last" : void 0);
  const s = i === "vertical" ? "ArrowDown" : r ? "ArrowLeft" : "ArrowRight", c = i === "vertical" ? "ArrowUp" : r ? "ArrowRight" : "ArrowLeft";
  if (l === s)
    return 1;
  if (l === c)
    return -1;
  if (l === "Home")
    return "first";
  if (l === "End")
    return "last";
}
function Ow(l, i) {
  if (l === "ArrowDown" || l === (i ? "ArrowLeft" : "ArrowRight"))
    return 1;
  if (l === "ArrowUp" || l === (i ? "ArrowRight" : "ArrowLeft"))
    return -1;
}
function _w(l, i = null) {
  const r = l.filter((c) => c.focusable);
  if (i !== null && r.some((c) => c.key === i))
    return i;
  const s = r.filter((c) => !c.disabled);
  return (s.find((c) => c.preferred) ?? s[0] ?? r[0])?.key ?? null;
}
function Dw(l, i) {
  return l === "Home" || l === "End" ? !0 : l === "ArrowUp" || l === "ArrowDown" ? i.usesUpDown : l !== "ArrowLeft" && l !== "ArrowRight" || i.start === null || i.end === null ? !1 : i.start !== i.end ? !0 : l === (i.rtl ? "ArrowRight" : "ArrowLeft") ? i.start > 0 : i.end < i.length;
}
function Nw(l, i, r, s) {
  if (i === "first")
    return 0;
  if (i === "last")
    return r - 1;
  const c = l + i;
  return s ? (c % r + r) % r : Math.max(0, Math.min(r - 1, c));
}
var Bw = typeof window < "u" && typeof document < "u";
function Zd(l) {
  return !!l && Bw && getComputedStyle(l).direction === "rtl";
}
var qv = !1;
function Uw(l) {
  l();
}
var Gv = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), ud = /* @__PURE__ */ new WeakMap();
function $p(l) {
  if (ud.has(l))
    return ud.get(l);
  let i;
  for (let s = l; s && !i; s = s.defaultView?.frameElement?.ownerDocument)
    i = s.head?.querySelector('meta[property="csp-nonce"]');
  const r = i ? i.nonce || i.getAttribute("nonce") || "" : null;
  return ud.set(l, r), r;
}
function Lw(l, i, r) {
  if (!l.head)
    return;
  const s = l.defaultView;
  $p(l) === "" && s && "adoptedStyleSheets" in l ? Hw(l, s, i, r) : kw(l, i, r);
}
var rd = /* @__PURE__ */ new WeakMap();
function kw(l, i, r) {
  const s = l.getElementById(i);
  if (s) {
    if (rd.get(s) === r)
      return;
    s.textContent !== r && (s.textContent = r), rd.set(s, r);
    return;
  }
  const c = l.createElement("style");
  c.id = i;
  const f = $p(l);
  f && (c.nonce = f), c.textContent = r, rd.set(c, r);
  const h = l.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  h.length ? h[h.length - 1].after(c) : l.head.prepend(c);
}
function Hw(l, i, r, s) {
  let c = Gv().get(l);
  c || Gv().set(l, c = /* @__PURE__ */ new Map());
  let f = c.get(r);
  f || c.set(r, f = { sheet: new i.CSSStyleSheet(), css: "" }), f.css !== s && (f.sheet.replaceSync(s), f.css = s), l.adoptedStyleSheets.includes(f.sheet) || (l.adoptedStyleSheets = [...l.adoptedStyleSheets, f.sheet]);
}
function qw(l) {
  Lw(
    l,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function Gw(l, i, r, s) {
  return l.addEventListener(i, r, s), () => l.removeEventListener(i, r, s);
}
function jw(l) {
  const i = "nativeEvent" in l ? l.nativeEvent : l;
  return i.isComposing === !0 || i.keyCode === 229;
}
var Ss = /* @__PURE__ */ new WeakSet();
function Ui(l, i) {
  return Object.is(l, i) ? !0 : !Array.isArray(l) || !Array.isArray(i) || l.length !== i.length || Ss.has(l) || Ss.has(i) ? !1 : l.every((r, s) => Object.is(r, i[s]));
}
var jv = (l) => {
  if (typeof l != "object" || l === null)
    return !1;
  const i = Object.getPrototypeOf(l);
  return i === Object.prototype || i === null;
};
function Xw(l, i) {
  return wd(l, i, void 0);
}
function wd(l, i, r) {
  if (Object.is(l, i))
    return !0;
  const s = Array.isArray(l) && Array.isArray(i);
  if (!s && !(jv(l) && jv(i)))
    return !1;
  if (r) {
    for (let f = 0; f < r.length; f += 2)
      if (r[f] === l && r[f + 1] === i)
        return !0;
  }
  const c = r ?? [];
  c.push(l, i);
  try {
    if (s) {
      const v = l, p = i;
      if (v.length !== p.length || Ss.has(v) || Ss.has(p))
        return !1;
      for (let b = 0; b < v.length; b++)
        if (!wd(v[b], p[b], c))
          return !1;
      return !0;
    }
    const f = l, h = i, m = Object.keys(f);
    if (m.length !== Object.keys(h).length)
      return !1;
    for (const v of m)
      if (!(v in h) || !wd(f[v], h[v], c))
        return !1;
    return !0;
  } finally {
    c.length -= 2;
  }
}
function Yw(l, i) {
  let r = l, s = 0, c = 0, f, h, m = !1, v;
  const p = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Map();
  let g;
  const w = {
    get() {
      return v ?? M();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(O, X = !1) {
      if (f && !X && !m) {
        const k = M();
        if (k !== r) {
          const L = { ...k };
          for (const P in O)
            delete L[P];
          w.set(L, !0);
        }
      }
      const G = [];
      for (const k in O)
        Ui(r[k], O[k]) || G.push(k);
      if (!G.length)
        return;
      const D = r;
      r = { ...r, ...O };
      const U = G.every((k) => i.includes(k));
      R(G, D, U, X);
    },
    subscribe(O) {
      return p.add(O), () => {
        p.delete(O);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(O) {
      g = O;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(O) {
      f = O;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(O, X) {
      const G = v;
      v = O;
      try {
        return X();
      } finally {
        v = G;
      }
    }
  };
  function M() {
    if (!f || m)
      return r;
    m = !0;
    let O;
    try {
      O = f(r);
    } finally {
      m = !1;
    }
    if (!O)
      return r;
    if (h?.state === r && h.over === O)
      return h.result;
    let X = r;
    for (const G in O)
      if (!Ui(r[G], O[G])) {
        X = { ...r, ...O };
        break;
      }
    return h = { state: r, over: O, result: X }, X;
  }
  function R(O, X, G, D) {
    G || s++, D || c++;
    const U = (k) => k(G, D, O);
    p.forEach(U);
    for (const [k, L] of b)
      (!O.length || O.some((P) => !Object.hasOwn(k, P))) && L.forEach(U);
    g?.(O, X, U);
  }
  return Li.set(w, {
    state: () => r,
    renders: () => s,
    writes: () => c,
    touch: () => R([], r, !1, !1),
    skipping: b
  }), w;
}
var Li = /* @__PURE__ */ new WeakMap();
function Kd(l, i, r) {
  return Jd(Li.get(l).skipping, i, r);
}
function Jd(l, i, r) {
  let s = l.get(i);
  return s || l.set(i, s = /* @__PURE__ */ new Set()), s.add(r), () => {
    s.delete(r), !s.size && l.get(i) === s && l.delete(i);
  };
}
var os = (l) => Li.get(l).state(), Pp = (l) => Li.get(l).renders(), Fw = (l, i) => {
  Li.set(l, Li.get(i));
}, Vw = (l) => Li.get(l).touch(), Cu = (l) => l.owner, Ha = (l) => Cu(l).slots[l.slot], fi = (l, i) => ({
  id: l.id,
  key: l.key,
  props: i,
  api: l.api
}), Xv = (l, i = l.props) => ({
  el: l.el,
  id: l.id,
  key: l.key,
  props: i,
  store: l.store,
  api: l.api
});
function Ip(l) {
  const { parts: i } = l.owner, r = `${l.slot}:${l.key}`;
  i.has(r) || i.set(r, l), l.leases++;
  let s = !0;
  return () => {
    if (!s || (s = !1, --l.leases))
      return;
    const { owner: c } = l;
    c.released.length || queueMicrotask(() => t1(c)), c.released.push(l);
  };
}
function Qw(l) {
  const { owner: i } = l;
  i.released.length || queueMicrotask(() => t1(i)), i.released.push(l);
}
function t1(l) {
  for (const i of l.released) {
    const r = `${i.slot}:${i.key}`;
    !i.leases && l.parts.get(r) === i && l.parts.delete(r);
  }
  l.released = [];
}
function Sd(l, i = l.props, r = l.store.get()) {
  const s = Ha(l), c = fi(l, i), f = s.attrs?.(r, c), h = s.role, m = typeof h == "function" ? h(r, c) : h, { name: v } = Cu(l), p = {
    "data-slot": l.slot === "root" ? v : `${v}-${l.slot}`,
    ...h === void 0 ? void 0 : { role: m },
    ...f
  };
  return h !== void 0 && (p.role = m), s1(l, p);
}
var e1 = /* @__PURE__ */ new Set([
  "aria-label",
  "aria-labelledby",
  "aria-description",
  "title",
  "autocomplete",
  "autocapitalize",
  "autocorrect",
  "spellcheck",
  "inputmode",
  "enterkeyhint"
]);
function Zw(l, i) {
  let r;
  for (const s in l)
    l[s] !== void 0 && e1.has(s) && i(s) && ((r ??= { ...l })[s] = void 0);
  return r ?? l;
}
var n1 = (l) => typeof l == "string" && l.split(/\s+/).every((i) => i.startsWith("ui-sdk-"));
function Yv(l, i = l.props, r = l.store.get()) {
  return Ha(l).state?.(r, fi(l, i)) ?? {};
}
function Ed(l, i = l.props, r = l.store.get()) {
  return Ha(l).present?.(r, fi(l, i)) ?? !0;
}
function Kw(l, i = l.props) {
  return s1(
    l,
    Ha(l).live?.read(l.store.get(), fi(l, i)) ?? {}
  );
}
var Jw = (l) => Ha(l).direct?.names, Ww = (l, i = l.props) => Ha(l).selects?.selection(l, i) ?? "", $w = {};
function a1(l, i, r = l.props) {
  const s = Ha(l).selects, c = [
    Ip(l),
    s ? s.subscribe(l, i, r) : Kd(l.store, $w, i)
  ];
  return () => c.forEach((f) => f());
}
function l1(l) {
  const { on: i, press: r } = Ha(l), s = {};
  for (const c in i) {
    const f = i[c];
    s[c] = (h) => {
      h.defaultPrevented || oS(h) || (Cu(l).sleeping?.wake(), f(h, Xv(l)));
    };
  }
  return typeof r == "function" && !s.click && (s.click = (c) => {
    c.defaultPrevented || (Cu(l).sleeping?.wake(), r(Xv(l), c));
  }), s;
}
function Pw(l, i) {
  l.props !== i && (l.props = i, i1(l));
}
function i1(l) {
  l.propsListeners?.forEach((i) => i());
}
function o1(l, i) {
  const r = l.propsListeners ??= /* @__PURE__ */ new Set();
  return r.add(i), () => {
    r.delete(i);
  };
}
var Fv = /* @__PURE__ */ new WeakMap();
function Iw(l) {
  const i = Ha(l);
  let r = Fv.get(i);
  return r === void 0 && (r = !!i.attrs && "hidden" in i.attrs(l.store.get(), fi(l, l.props)), Fv.set(i, r)), r;
}
function tS(l, i, r = { by: "core" }) {
  const s = l, { parts: c } = s.owner, f = `${l.slot}:${l.key}`;
  !l.el && (c.get(f) ?? s) === s && (c.delete(f), c.set(f, s));
  const h = {};
  l.el = i, s.binding = h;
  const m = [Ip(s)];
  Iw(l) && qw(i.ownerDocument);
  for (const [w, M] of Object.entries(l1(l)))
    (r.by === "core" || r.attaches !== "all" && !r.attaches.includes(w)) && m.push(Gw(i, w, M));
  const v = Ha(l);
  v.live && m.push(v.live.attach(l, i)), r.by === "framework" && v.direct && m.push(v.direct.attach(l, i));
  const p = v.asleep?.(i, l);
  p && m.push(p);
  const b = () => {
    const w = v.bind?.(i, l);
    w && m.push(w);
  }, { sleeping: g } = s.owner;
  return g && v.bind ? (g.binds.add(b), m.push(() => g.binds.delete(b))) : b(), v.attrs && typeof MutationObserver < "u" && m.push(nS(s, i)), () => {
    m.forEach((w) => w()), s.binding === h && (l.el = s.binding = void 0, s.own !== void 0 && Md(s));
  };
}
function u1(l, i) {
  const r = l;
  if (r.ref)
    return r.ref;
  let s = null, c = () => {
  };
  return r.ref = (f) => {
    f !== s && (c(), s = f, c = f ? tS(l, f, i) : () => {
    });
  };
}
var Td = [
  "aria-activedescendant",
  "aria-controls",
  "aria-describedby",
  "aria-details",
  "aria-errormessage",
  "aria-flowto",
  "aria-labelledby",
  "aria-owns",
  "for",
  "headers"
], r1 = (l) => Ha(l).attrs?.(
  l.store.get(),
  fi(l, { ...l.props, id: void 0 })
).id;
function s1(l, i) {
  const { owner: r } = l;
  if (!r.named?.size || !Td.some((f) => i[f]))
    return i;
  const s = eS(r, l.store);
  if (!s.size)
    return i;
  const c = { ...i };
  for (const f of Td) {
    const h = c[f];
    h && (c[f] = h.split(" ").map((m) => s.get(m) ?? m).join(" "));
  }
  return c;
}
function eS(l, i) {
  const r = Pp(i);
  if (l.aliases?.version === r)
    return l.aliases.map;
  const s = /* @__PURE__ */ new Map();
  for (const c of l.named) {
    const f = r1(c);
    f !== void 0 && f !== c.own && s.set(f, c.own);
  }
  return l.aliases = { version: r, map: s }, s;
}
function nS(l, i) {
  (i.hasAttribute("id") || l.own !== void 0) && Md(l);
  const r = new MutationObserver(() => Md(l));
  return r.observe(i, { attributeFilter: ["id"] }), () => r.disconnect();
}
function Md(l) {
  const { owner: i } = l;
  i.unread || (i.unread = /* @__PURE__ */ new Set(), Fd(() => aS(i, l.store))), i.unread.add(l);
}
function aS(l, i) {
  const r = l.unread;
  l.unread = void 0;
  let s = l.renamed === !0;
  l.renamed = void 0;
  for (const c of r)
    s = c1(c, c.el && lS(c.el)) || s;
  s && Vw(i);
}
var lS = (l) => l.localName === "form" ? l.getAttribute("id") : l.id;
function iS(l, i) {
  l.el || typeof i != "string" || !Ha(l).attrs || c1(l, i) && (Cu(l).renamed = !0);
}
function c1(l, i) {
  const r = r1(l), s = i && i !== r ? i : void 0;
  if (s === l.own)
    return !1;
  const { owner: c } = l;
  return l.own = s, c.named ??= /* @__PURE__ */ new Set(), s === void 0 ? c.named.delete(l) : c.named.add(l), c.aliases = void 0, r !== void 0;
}
function oS(l) {
  return (l.type === "keydown" || l.type === "keyup") && jw(l);
}
var us = (l) => typeof l == "object" && l !== null && !Array.isArray(l), Vv = /* @__PURE__ */ new WeakMap();
function f1(l) {
  const i = Vv.get(l);
  if (i)
    return i;
  const r = {
    selectors: /* @__PURE__ */ new Map(),
    selecting: /* @__PURE__ */ new Map()
  };
  return Vv.set(l, r), l.setFanout((s, c, f) => {
    const h = l.get();
    for (const m of s) {
      const v = r.selecting.get(m);
      if (!v)
        continue;
      const p = (g) => r.selectors.get(`${String(m)}:${g}`)?.forEach(f), b = c[m];
      for (const [g, w] of v)
        g(b, h[m], p) === !0 && w.forEach(f);
    }
  }), r;
}
function sd(l) {
  const i = Object.entries(l).filter(
    ([, c]) => us(c) || typeof c == "function" || c.length > 0
  ), r = (c, f) => us(c) ? c.values(f) : typeof c == "function" ? c(f) : c, s = (c, f) => {
    const h = fi(c, f);
    return i.map(
      ([m, v]) => [m, r(v, h)]
    );
  };
  return {
    /**
     * The values a part reads each key it lists by, an empty list for a key it
     * never reads. A key it doesn't list, it reads whole.
     */
    reading(c, f) {
      const h = fi(c, f);
      return new Map(
        Object.entries(l).flatMap(
          ([m, v]) => us(v) ? [] : [[m, r(v, h)]]
        )
      );
    },
    /** The values a part selects on, which it subscribes again for when they change. */
    selection(c, f) {
      const h = s(c, f);
      return h.length ? JSON.stringify(h) : "";
    },
    /**
     * Runs `listener` when a change can affect the part: a key it selects on
     * took or left one of its values, or any other key changed. Every part of
     * the slot skips the listed keys as one group.
     */
    subscribe(c, f, h) {
      const m = [Kd(c.store, l, f)];
      for (const [v, p] of s(c, h)) {
        const b = l[v], g = us(b) ? b.moved : Rd;
        m.push(
          ...p.map(
            (w) => Ad(c.store, v, w, f, g)
          )
        ), g !== Rd && m.push(d1(c.store, v, g, f));
      }
      return () => m.forEach((v) => v());
    }
  };
}
function Ad(l, i, r, s, c = Rd) {
  const f = d1(l, i, c, () => {
  }), h = Jd(
    f1(l).selectors,
    `${String(i)}:${r}`,
    s
  );
  return () => {
    h(), f();
  };
}
function d1(l, i, r, s) {
  const { selecting: c } = f1(l);
  let f = c.get(i);
  f || c.set(i, f = /* @__PURE__ */ new Map());
  const h = Jd(f, r, s);
  return () => {
    h(), !f.size && c.get(i) === f && c.delete(i);
  };
}
function Rd(l, i, r) {
  if (l == null ? l = Qv(i, l) : i == null && (i = Qv(l, i)), Cd(l) && Cd(i)) {
    for (const f in l)
      (!Object.hasOwn(i, f) || !Object.is(l[f], i[f])) && r(f);
    for (const f in i)
      Object.hasOwn(l, f) || r(f);
    return;
  }
  if (!Array.isArray(l) || !Array.isArray(i))
    return [l, i].forEach(r);
  let s = 0, c = 0;
  for (; s < l.length && l[s] === i[s]; )
    s++;
  for (; c < l.length - s && c < i.length - s && l[l.length - 1 - c] === i[i.length - 1 - c]; )
    c++;
  for (const f of [l, i])
    for (let h = s; h < f.length - c; h++)
      r(f[h]);
}
var Cd = (l) => !!l && Object.getPrototypeOf(l) === Object.prototype, uS = [], rS = {}, Qv = (l, i) => Array.isArray(l) ? uS : Cd(l) ? rS : i, sS = (l) => !!l.props.disabled?.(), cS = (l) => l.props.focusable?.() ?? !0;
function fS(l) {
  let i = !1;
  return () => {
    i || (i = !0, queueMicrotask(() => {
      i = !1, l();
    }));
  };
}
var dS = { stop: !0 };
function hS(l, i, r) {
  const s = [
    Kd(l, dS, r),
    Ad(l, "stop", i, r),
    Ad(l, "stop", null, r)
  ];
  return () => s.forEach((c) => c());
}
function mS(l, i) {
  if (!(l instanceof HTMLInputElement || l instanceof HTMLTextAreaElement) || l.selectionStart === null)
    return;
  const r = i ? l.value.length : 0;
  l.setSelectionRange(r, r);
}
function gS(l, i) {
  return i instanceof HTMLInputElement || i instanceof HTMLTextAreaElement ? Dw(l.key, {
    start: i.selectionStart,
    end: i.selectionEnd,
    length: i.value.length,
    rtl: Zd(i),
    usesUpDown: i instanceof HTMLTextAreaElement || i.type === "number"
  }) : !1;
}
function vS() {
  let l;
  return (i, r) => (l === void 0 && r && (l = i), l === i);
}
function pS(l, i) {
  const { store: r } = l, s = i.key, c = i.remember ?? !0, f = Ix(), h = vS();
  let m = null, v = !1;
  const p = ($) => {
    v = !0, r.set({ [s]: $ }), v = !1;
  };
  let b = null, g = null;
  const w = () => i.orientation?.() ?? "vertical", M = ($) => i.disabled?.($) ?? !1, R = ($) => i.focusable?.($) ?? !0, O = ($) => i.preferred?.($) ?? !1;
  function X($ = O) {
    const j = f.list();
    if (!j.length || b && !j.some(({ part: ut }) => ut.key === b.key && R(ut)))
      return;
    const Y = j.map(({ part: ut }) => ({
      key: ut.key,
      disabled: M(ut),
      focusable: R(ut),
      preferred: $(ut)
    }));
    return _w(Y, m);
  }
  function G() {
    const $ = X();
    $ !== void 0 && p($);
  }
  let D = !1, U = !1;
  function k($) {
    U ||= $, !D && (D = !0, Fd(() => {
      D = !1, G(), W(), U && i.onItemsChange?.(), U = !1;
    }));
  }
  function L($, j) {
    const Y = b = { key: $, from: j }, ut = m;
    c && (m = $), p($), setTimeout(() => {
      W(), b === Y && (b = null, m === $ && (m = ut), k(!1));
    });
  }
  const P = ($) => ($.focus(), $.ownerDocument.activeElement === $);
  function W() {
    if (!b)
      return;
    const $ = f.list().find(({ part: ut }) => ut.key === b.key);
    if (!$ || !R($.part))
      return;
    const j = $.el.ownerDocument.activeElement;
    (!(j === b.from || j === null || j === $.el.ownerDocument.body) || P($.el)) && (b = null);
  }
  let at = r.get()[s];
  l.onDestroy(
    r.subscribe(() => {
      const $ = at;
      at = r.get()[s], at === null && $ !== null && !v && (m = null), at === $ && f.size() && k(!1);
    })
  );
  function Et() {
    return f.list().filter(({ part: $ }) => R($)).map(({ part: $, el: j }) => ({ key: $.key, props: $.props, el: j }));
  }
  const Rt = {
    /** Joins a bound part to the group. Call it from the item slot's `bind` and return its cleanup. */
    bind($, j) {
      const Y = f.add({ key: j.key, el: $, part: j });
      if (b?.left && b.from === $) {
        const dt = b.key;
        b.key = j.key, m === dt && (m = j.key), r.get()[s] === dt && p(j.key), $.ownerDocument.activeElement === $ && (g = $);
      }
      const ut = () => {
        g = $, c && Rt.remember(j.key);
      }, rt = () => {
        g === $ && (g = null);
      };
      $.addEventListener("focus", ut), $.addEventListener("blur", rt);
      let F = M(j), tt = O(j);
      const lt = o1(j, () => {
        M(j) === F && O(j) === tt || (F = M(j), tt = O(j), k(!1));
      });
      return k(!0), () => {
        lt(), $.removeEventListener("focus", ut), $.removeEventListener("blur", rt);
        const dt = $.ownerDocument, Ut = !!dt && (dt.activeElement === $ || g === $ && dt.activeElement === dt.body);
        if (g === $ && (g = null), Y(), Ut && !b && r.get()[s] === j.key) {
          const $t = b = { key: j.key, from: $, left: !0 };
          setTimeout(() => {
            b === $t && (b = null, k(!1));
          });
        }
        k(!0);
      };
    },
    /** The item's `tabindex`: `"0"` for the item with the stop, `"-1"` for the rest. Pure, so `attrs` can call it. */
    tabIndex($, j) {
      const Y = $[s] ?? null;
      if (Y !== null)
        return Y === j.key ? "0" : "-1";
      const ut = i.claims ? i.claims($, j) : !M(j) && R(j);
      return h(j.key, ut) ? "0" : "-1";
    },
    /**
     * Moves focus for a key pressed on an item's element. Returns the key it
     * moved to, the key it moved from and whether Shift was held, so the
     * caller can extend a selection, or `undefined` when the key isn't the
     * group's. At either end without `loop`, `key` is `from`.
     */
    keydown($, j) {
      if ($.defaultPrevented || $.altKey)
        return;
      const Y = Et(), ut = Y.find((lt) => lt.el === j);
      if (!ut)
        return;
      const rt = Zd(j);
      let F;
      if (i.move)
        F = i.move($, { from: ut, items: Y, rtl: rt });
      else if (!$.ctrlKey && !$.metaKey) {
        const lt = Wp($.key, w(), rt);
        lt !== void 0 && (F = Y[Nw(
          Y.indexOf(ut),
          lt,
          Y.length,
          i.loop?.() ?? !1
        )]?.key);
      }
      if (F === void 0)
        return;
      $.preventDefault();
      const tt = Y.find((lt) => lt.key === F);
      return (!tt || tt !== ut && !P(tt.el)) && L(F, j), { key: F, from: ut.key, shift: $.shiftKey };
    },
    /** The items that can take focus now, in document order, with their elements. */
    items: Et,
    /**
     * Focuses an item, or the one with the stop, or the first. An item that
     * isn't rendered or focusable yet takes the stop now and focus once it can.
     */
    focus($) {
      if ($ !== void 0) {
        const Y = f.list().find(({ part: ut }) => ut.key === $);
        if (Y && R(Y.part) && P(Y.el))
          return;
        L(
          $,
          typeof document > "u" ? null : document.activeElement
        );
        return;
      }
      const j = f.list();
      (j.find((Y) => Y.key === at) ?? j[0])?.el.focus();
    },
    /**
     * Moves the stop to an item as if focus had landed on it, for an item
     * whose focus went elsewhere, like a menubar trigger whose menu took it.
     * A group that doesn't `remember` ignores it, since its stop follows the
     * preferred item.
     */
    remember($) {
      c && (m = $, p($));
    },
    /** Moves the stop to where the group's rules put it now. It also runs on its own after items join or leave and after state changes. */
    check: G,
    /**
     * Where the group's rules would put the stop if `preferred` said which
     * items are preferred, like the tab a value from options selects, without
     * moving it. Undefined while the bound items can't decide it, like when
     * none is preferred yet: the item may be about to bind, as when its value
     * changed, and the group decides once it has.
     */
    stopFor: ($) => f.list().some(({ part: j }) => $(j)) ? X($) : void 0
  };
  return Rt;
}
var Bu = /* @__PURE__ */ new WeakMap(), ci, hs = !1;
function yS(l) {
  l();
}
function bS(l) {
  const i = ci, r = { starts: [] };
  ci = r;
  let s;
  try {
    s = l();
  } finally {
    ci = i;
  }
  return Bu.set(s, r), i ? i.starts.push(() => (zd(s), () => Wd(s))) : !hs && typeof document < "u" && zd(s), s;
}
function xS(l) {
  const i = hs;
  hs = !0;
  try {
    return l();
  } finally {
    hs = i;
  }
}
function h1(l) {
  ci && ci.starts.push(l);
}
function wS(l, i) {
  const r = ci, s = { starts: [] };
  ci = s;
  try {
    i();
  } finally {
    ci = r;
  }
  const c = Bu.get(l);
  if (c) {
    c.starts.push(...s.starts);
    for (const f of c.stops ? s.starts : []) {
      const h = f();
      h && c.stops.push(h);
    }
  }
}
function zd(l) {
  const i = Bu.get(l);
  if (!i || i.stops)
    return;
  const r = i.stops = [];
  for (const s of i.starts) {
    const c = s();
    c && r.push(c);
  }
}
function Wd(l) {
  const i = Bu.get(l), r = i?.stops;
  r && (i.stops = void 0, r.forEach((s) => s()));
}
function SS(l) {
  Wd(l), Bu.delete(l);
}
var ES = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), TS = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function Zv(l, i) {
  l?.[ES]?.(i);
}
function Kv(l, i) {
  l?.[TS]?.(i);
}
function MS(l, i) {
  let r = l.options().controller, s = !1;
  h1(() => (s = !0, Zv(r, i), () => {
    s = !1, Kv(r, i);
  })), l.onOptions(({ controller: c }) => {
    c !== r && (Kv(r, i), r = c, s && Zv(c, i));
  });
}
var Od = /* @__PURE__ */ new WeakMap();
function AS(l, i) {
  let r = Od.get(l);
  r || Od.set(l, r = []), r.push(i);
}
function RS(l, i, r) {
  AS(l.store, {
    from: "options",
    keys: i,
    derive: r
  });
}
function CS(l, i, r, s) {
  const c = Od.get(l);
  if (!c)
    return r;
  let f = r ?? {};
  for (const h of c) {
    if (!r && h.from === "state")
      continue;
    const m = { ...s, ...f }, v = h.from === "state" ? l.view(m, () => h.derive(m)) : h.derive(f, s, i);
    f = { ...f };
    for (const p of h.keys)
      v && p in v ? f[p] = v[p] : h.from === "state" && (f[p] = m[p]);
  }
  return r || Object.keys(f).length ? f : void 0;
}
var ms = {}, Su = /* @__PURE__ */ new Set(), zS = /* @__PURE__ */ new WeakMap();
function OS(l, i, r) {
  let s, c;
  const f = () => {
    s?.(), s = void 0, c && Su.delete(c), c = void 0;
  };
  h1(() => {
    if (ms.add)
      s = ms.add(l, i, r);
    else if (typeof document < "u" && (Su.add(c = new WeakRef(l)), zS.set(
      l,
      () => s = ms.add?.(l, i, r)
    ), Su.size % 1e3 === 0))
      for (const h of Su)
        h.deref() || Su.delete(h);
    return f;
  });
}
function m1(l) {
  const i = l.slots((h) => h), r = l.name, s = l.label ?? r, c = (h) => {
    let m = h;
    const v = h.id, p = Yw(
      { ...l.state(m), ...l.sync?.(m) },
      l.live ?? []
    ), b = [], g = [], w = Object.create(
      i
    ), M = /* @__PURE__ */ new Set();
    function R(j) {
      M.has(j) || (M.add(j), Object.assign(w, j.slots), at(), j.extend?.(P));
    }
    const O = {
      name: r,
      label: s,
      slots: w,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: X } = O;
    function G(j = {}) {
      return j.id ?? (j.value == null ? "" : String(j.value));
    }
    let D;
    function U(j, Y = {}, ut = !1) {
      const rt = G(Y), F = `${j}:${rt}`;
      let tt = X.get(F);
      if (!tt)
        X.set(
          F,
          tt = {
            slot: j,
            key: rt,
            id: v,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return P;
            },
            store: p,
            props: Y,
            el: void 0,
            owner: O,
            leases: 0
          }
        ), ut && Qw(tt);
      else if (ut)
        return tt;
      return tt.props = Y, i1(tt), tt;
    }
    function k(j, Y) {
      if (Y === void 0) {
        for (const rt of X.values())
          if (rt.slot === j && rt.el?.isConnected)
            return rt.el;
        return;
      }
      const ut = X.get(`${j}:${Y}`)?.el;
      return ut?.isConnected ? ut : void 0;
    }
    const L = {
      id: v,
      label: s,
      store: p,
      options: () => m,
      onOptions: (j) => g.push(j),
      onDestroy: (j) => b.push(j),
      parts: () => X.values(),
      element: k,
      props: (j, Y = "") => {
        const ut = D?.[j];
        return ut && G(ut) === Y ? ut : X.get(`${j}:${Y}`)?.props;
      }
    };
    let P;
    function W() {
      P = l.api(L), MS(L, P);
    }
    function at() {
      const { sleeping: j } = O;
      if (j) {
        O.sleeping = void 0, wS($, W);
        for (const Y of [...j.binds])
          Y();
      }
    }
    l.asleep?.(m) ? O.sleeping = { wake: at, binds: /* @__PURE__ */ new Set() } : W();
    let Et = !1;
    const Rt = (j, Y) => CS(p, j, l.sync?.(j), Y), $ = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: r,
      id: v,
      get: p.get,
      subscribe: p.subscribe,
      get api() {
        return at(), P;
      },
      part: U,
      use: R,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(j) {
        const Y = Rt({ ...j, id: v }, p.get()), ut = p.get();
        for (const rt in Y)
          if (!Ui(ut[rt], Y[rt]))
            return { ...ut, ...Y };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view(j, Y, ut) {
        const rt = D;
        D = ut;
        try {
          return p.view(j, Y);
        } finally {
          D = rt;
        }
      },
      setOptions(j) {
        const Y = os(p);
        m = j.id === v ? j : { ...j, id: v }, O.sleeping && !l.asleep(m) && at();
        const rt = Rt(m, Y);
        let F;
        {
          for (const lt of g)
            F = lt(m, rt) ?? F;
          const tt = os(p) === Y ? rt : Rt(m, os(p));
          tt && Vd(F, () => p.set(tt, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (j) => l.state({ ...j, id: v }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow(j) {
        let Y, ut;
        const rt = (F = os(p), tt) => {
          if (tt)
            return Rt({ ...tt, id: v }, F);
          if (Et)
            return ut;
          const lt = j();
          return (Y?.options !== lt || Y.state !== F) && (Y = { options: lt, state: F }, ut = Rt({ ...lt, id: v }, F)), ut;
        };
        return p.follow(rt), rt;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        Et || (Et = !0, SS($), yS(() => b.forEach((j) => j())));
      }
    };
    return Fw($, p), OS($, X, l), $;
  }, f = (h) => bS(() => c(h));
  return Object.defineProperty(f, "name", { value: r }), Object.assign(f, {
    options: l.options,
    slots: i
  });
}
var Jv = /* @__PURE__ */ new WeakMap();
function g1(l) {
  let i = Jv.get(l);
  if (!i) {
    const { options: r, slots: s = {} } = l;
    i = {
      options: { debug: "boolean", ...r },
      slots: Object.fromEntries(
        Object.entries(s).map(([c, f]) => [
          c,
          f.props ?? {}
        ])
      )
    }, Jv.set(l, i);
  }
  return i;
}
var gs = (l) => Pp(l), Wv = (l, i) => l.elements[i] ?? (l.bound ? "button" : "unknown"), cd = (l) => l === "horizontal" ? "vertical" : "horizontal", Ao = (l) => l.disabled || l.formDisabled, zo = (l, i) => !!(i.disabled || i.groupDisabled || Ao(l)), v1 = (l, i) => !zo(l, i) || (i.focusableWhenDisabled ?? !0), _S = /* @__PURE__ */ new Set([
  "Enter",
  " ",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight"
]);
function DS(l) {
  const { store: i, options: r, props: s } = l, c = () => i.get().orientation, f = pS(l, {
    slot: "button",
    key: "stop",
    orientation: c,
    loop: () => r().loop ?? !0,
    disabled: sS,
    focusable: cS
  }), h = /* @__PURE__ */ new Map();
  function m(w, M) {
    if (w.shiftKey || h.get(M)?.(w))
      return;
    const R = f.keydown(w, M), O = R && R.key !== R.from && f.items().find((G) => G.key === R.key);
    if (!O)
      return;
    const X = Wp(w.key, c(), Zd(M));
    mS(
      O.el,
      X === "last" || typeof X == "number" && X > 0
    );
  }
  const v = {
    bind: f.bind,
    claim: (w) => f.tabIndex(i.get(), w) === "0",
    queueCheck: fS(f.check),
    keydown: m,
    stop: () => i.get().stop,
    follow: (w, M) => hS(i, w, M),
    orientation: c,
    disabled: () => Ao(i.get())
  }, p = { ...v, disabled: () => !0 }, b = (w, M) => s(w, M) ?? {};
  function g(w, M, R) {
    const { slot: O, key: X } = w, G = () => zo(i.get(), b(O, X)), D = () => v1(i.get(), b(O, X)), U = f.bind(M, { key: X, props: { disabled: G, focusable: D } });
    let k = [G(), D()];
    const L = o1(w, () => {
      k[0] === G() && k[1] === D() || (k = [G(), D()], v.queueCheck());
    });
    R && h.set(M, R);
    const P = (at) => {
      if (G()) {
        if (at instanceof KeyboardEvent) {
          if (!_S.has(at.key))
            return;
          m(at, M), R?.(at) || at.preventDefault(), at.stopImmediatePropagation();
          return;
        }
        at.type !== "pointerdown" && at.preventDefault(), at.stopImmediatePropagation();
      }
    }, W = ["click", "pointerdown", "keydown"];
    for (const at of W)
      M.addEventListener(at, P, !0);
    return () => {
      L(), U(), h.get(M) === R && h.delete(M);
      for (const at of W)
        M.removeEventListener(at, P, !0);
    };
  }
  return {
    focus: () => f.focus(),
    internal: {
      orientation: c,
      scope: v,
      // The scope for toggles and toggle groups in a group, disabled or not.
      scopeIn: (w) => w ? p : v,
      join: g,
      isStop: (w, M) => f.tabIndex(i.get(), {
        key: w,
        props: { disabled: () => !M }
      }) === "0",
      // Arrow keys from any item, after the item's own handlers, so a component
      // rendered through it, like a number field, keeps the keys it uses.
      keydown: (w) => m(w, w.target),
      setElement(w, M) {
        const R = Qd(M), { elements: O } = i.get();
        (O[w] ?? "button") !== R && i.set({ elements: { ...O, [w]: R } });
      }
    }
  };
}
var NS = DS;
function fd(l, i, r, s) {
  const c = zo(l, r), f = v1(l, r);
  return {
    disabled: c,
    focusable: f,
    tabindex: f ? s.internal.isStop(i, !c) ? "0" : "-1" : void 0,
    data: {
      "data-disabled": c ? "" : void 0,
      "data-orientation": l.orientation
    }
  };
}
var $v = (l) => ({
  orientation: l.orientation === "vertical" ? "vertical" : "horizontal",
  disabled: !!l.disabled
}), BS = /* @__PURE__ */ m1({
  name: "toolbar",
  options: {
    orientation: "string",
    loop: "boolean",
    disabled: "boolean",
    controller: "value"
  },
  state: (l) => ({
    ...$v(l),
    formDisabled: !1,
    stop: null,
    elements: {},
    bound: !1
  }),
  sync: $v,
  api: NS,
  slots: (l) => ({
    root: l({
      role: "toolbar",
      keys: (i) => [
        ...i.orientation === "vertical" ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"],
        "Home",
        "End"
      ],
      state: (i) => ({
        orientation: i.orientation,
        disabled: Ao(i)
      }),
      attrs: (i) => ({
        "aria-orientation": i.orientation,
        "data-orientation": i.orientation,
        "data-disabled": Ao(i) ? "" : void 0
      }),
      on: {
        keydown: (i, { api: r }) => r.internal.keydown(i)
      },
      bind: (i, { store: r }) => {
        const s = [
          Sw(r, "bound", { now: !0 }),
          mw(i, r)
        ];
        return () => s.forEach((c) => c());
      }
    }),
    button: l({
      ...Aw((i, { key: r }) => Wv(i, r)),
      focus: "roving",
      press: {
        none: "The author's click does the work, and Enter and Space on other elements send one."
      },
      props: {
        id: "id",
        disabled: "boolean",
        focusableWhenDisabled: "boolean",
        // From the group the item sits in.
        groupDisabled: { kind: "boolean", from: "group.disabled" }
      },
      // Buttons rendered as other elements record which in `elements`, each
      // reading only its own entry.
      selects: sd({
        stop: ({ key: i }) => [i, null],
        elements: ({ key: i }) => [i]
      }),
      state: (i, { props: r }) => ({
        disabled: zo(i, r),
        orientation: i.orientation
      }),
      attrs: (i, { key: r, props: s, api: c }) => {
        const f = fd(i, r, s, c);
        return {
          ...Rw(Wv(i, r), {
            type: "button",
            disabled: f.disabled,
            focusable: f.focusable,
            tabindex: f.tabindex
          }),
          ...f.data
        };
      },
      on: {
        keydown: (i, { el: r }) => Cw(i, r),
        keyup: (i, { el: r }) => zw(i, r)
      },
      bind(i, r) {
        return r.api.internal.setElement(r.key, i), r.api.internal.join(r, i);
      }
    }),
    link: l({
      props: {
        id: "id",
        groupDisabled: { kind: "boolean", from: "group.disabled" }
      },
      selects: sd({
        stop: ({ key: i }) => [i, null],
        elements: [],
        bound: []
      }),
      state: (i, { props: r }) => ({
        disabled: zo(i, r),
        orientation: i.orientation
      }),
      attrs: (i, { key: r, props: s, api: c }) => {
        const f = fd(i, r, s, c);
        return {
          tabindex: f.tabindex,
          "aria-disabled": f.disabled ? "true" : void 0,
          ...f.data
        };
      },
      bind: (i, r) => r.api.internal.join(r, i)
    }),
    // A text field. Arrows move its caret, and leave it only from the end they point at.
    input: l({
      props: {
        id: "id",
        disabled: "boolean",
        focusableWhenDisabled: "boolean",
        // From the group the item sits in.
        groupDisabled: { kind: "boolean", from: "group.disabled" }
      },
      selects: sd({
        stop: ({ key: i }) => [i, null],
        elements: [],
        bound: []
      }),
      state: (i, { props: r }) => ({
        disabled: zo(i, r),
        orientation: i.orientation
      }),
      attrs: (i, { key: r, props: s, api: c }) => {
        const f = fd(i, r, s, c), h = f.disabled && !f.focusable;
        return {
          tabindex: f.tabindex,
          disabled: h ? "" : void 0,
          // A field that keeps focus while disabled can't be edited either.
          readonly: f.disabled && !h ? "" : void 0,
          "aria-disabled": f.disabled && !h ? "true" : void 0,
          ...f.data
        };
      },
      bind: (i, r) => r.api.internal.join(r, i, (s) => gS(s, i))
    }),
    group: l({
      role: "group",
      props: { id: "id", disabled: "boolean" },
      state: (i, { props: r }) => ({
        disabled: !!r.disabled || Ao(i),
        orientation: i.orientation
      }),
      attrs: (i, { props: r }) => ({
        "data-disabled": r.disabled || Ao(i) ? "" : void 0,
        "data-orientation": i.orientation
      })
    }),
    separator: l({
      role: "separator",
      state: (i) => ({ orientation: cd(i.orientation) }),
      attrs: (i) => ({
        "aria-orientation": cd(i.orientation),
        "data-orientation": cd(i.orientation)
      })
    })
  })
}), $d = BS;
function US(l) {
  return {
    "data-checked": l === !0 ? "" : void 0,
    "data-unchecked": l === !1 ? "" : void 0,
    "data-indeterminate": l === "indeterminate" ? "" : void 0
  };
}
var Pd = "pointer", _d = !1, Pv = !1, zu = "mouse", Dd = !1, LS = () => Dd = !1, Es = null, kS = () => Es = null;
function p1(l) {
  l.key !== "Enter" && l.key !== " " || (Es = l.target, setTimeout(kS));
}
function HS(l) {
  p1(l);
  const i = l.metaKey || l.ctrlKey || l.altKey || /^(Meta|Control|Alt|Shift)$/.test(l.key);
  (l.key === "Tab" || !i) && (Pd = "keyboard");
}
function Iv(l) {
  if (Pd = "pointer", !("pointerType" in l)) {
    Dd || (zu = "touch");
    return;
  }
  Dd = !0, setTimeout(LS);
  const i = l.pointerType;
  zu = b1(l) ? "virtual" : i === "touch" || i === "pen" ? i : "mouse";
}
function y1() {
  _d || typeof document > "u" || (_d = !0, document.addEventListener("keydown", HS, !0), document.addEventListener("keyup", p1, !0), document.addEventListener("pointerdown", Iv, !0), document.addEventListener("touchstart", Iv, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (l) => {
    l.target;
  }));
}
function qS() {
  _d || Pv || (Pv = !0, queueMicrotask(y1));
}
function b1(l) {
  return l.type === "pointermove" ? !1 : l.width === 0 && l.height === 0 && l.pressure === 0 ? !0 : l.pointerType === "mouse" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0;
}
function GS(l) {
  return l.detail > 0 ? zu : !!Es && Es.contains(l.target) ? "keyboard" : "virtual";
}
var tp = () => Pd === "keyboard" ? "keyboard" : zu;
function jS(l) {
  if (y1(), !l)
    return tp();
  if (!Zp(l))
    return "programmatic";
  if (l.type.startsWith("key"))
    return "keyboard";
  if (l.type.startsWith("touch"))
    return "touch";
  if (l.type === "click")
    return GS(l);
  const i = l.pointerType;
  return i === "mouse" || i === "touch" || i === "pen" ? b1(l) ? "virtual" : i : "button" in l ? zu : tp();
}
var vs = /* @__PURE__ */ new WeakMap();
function ep(l, i) {
  vs.get(l)?.();
  const r = l.getAnimations?.({ subtree: !0 }).filter(np), s = r?.every((h) => Nd(h) !== l);
  if (l.setAttribute("data-starting-style", ""), r && s)
    for (const h of l.getAnimations({ subtree: !0 }))
      np(h) && !r.some((m) => XS(h, m)) && h.finish();
  let c;
  const f = requestAnimationFrame(
    () => c = setTimeout(() => {
      l.removeAttribute("data-starting-style");
    })
  );
  return () => {
    cancelAnimationFrame(f), clearTimeout(c), l.removeAttribute("data-starting-style");
  };
}
var np = (l) => "transitionProperty" in l, Nd = (l) => l.effect?.target, XS = (l, i) => Nd(l) === Nd(i) && l.transitionProperty === i.transitionProperty;
function ap(l) {
  return l.split(",").map((i) => {
    const r = parseFloat(i) || 0;
    return i.trim().endsWith("ms") ? r / 1e3 : r;
  });
}
function YS(l) {
  return Math.max(
    lp(getComputedStyle(l)),
    lp(getComputedStyle(l, "::backdrop"))
  );
}
function lp(l) {
  const i = (r, s, c = "1") => {
    const f = ap(r), h = ap(s), m = c.split(",").map((v) => v.trim() === "infinite" ? 1 : parseFloat(v) || 1);
    return f.map(
      (v, p) => (v * (m[p % m.length] ?? 1) + (h[p % h.length] ?? 0)) * 1e3
    );
  };
  return Math.max(
    0,
    ...i(l.transitionDuration, l.transitionDelay),
    ...i(
      l.animationDuration,
      l.animationDelay,
      l.animationIterationCount
    )
  );
}
function FS(l) {
  let i = 0;
  for (const r of l) {
    const s = r.effect?.getComputedTiming(), c = Number(s?.endTime);
    !s || !Number.isFinite(c) || (i = Math.max(i, c - (Number(s.localTime) || 0)));
  }
  return i;
}
function VS(l, i) {
  let r = !1;
  const s = l.getAnimations({ subtree: !0 }), c = () => {
    r || (r = !0, clearTimeout(f), i());
  }, f = s.length ? setTimeout(c, Math.max(YS(l), FS(s)) + 50) : void 0;
  return s.length ? Promise.allSettled(s.map((h) => h.finished)).then(
    c
  ) : Uw(c), () => {
    r = !0, clearTimeout(f);
  };
}
function QS(l, i) {
  vs.get(l)?.(), l.removeAttribute("data-starting-style"), l.setAttribute("data-ending-style", "");
  const r = l.hasAttribute("inert");
  l.setAttribute("inert", "");
  const s = l.ownerDocument?.defaultView?.MutationObserver;
  let c = !1;
  const f = s && new s(() => c = !0);
  f?.observe(l, { attributeFilter: ["inert"] });
  let h = 0;
  const m = () => {
    cancelAnimationFrame(h), vs.delete(l), l.removeAttribute("data-ending-style"), c ||= !!f?.takeRecords().length, f?.disconnect(), c || l.toggleAttribute("inert", r);
  };
  let v = !1;
  const p = VS(l, () => {
    if (!v)
      return m(), i();
    vs.set(l, m), h = requestAnimationFrame(() => {
      h = requestAnimationFrame(m);
    }), i();
  });
  return v = !0, () => {
    p(), m();
  };
}
var ZS = (l) => `${l[0].toUpperCase()}${l.slice(1)}`, KS = (l, i) => `on${ZS(l)}${i}`;
function JS(l, i) {
  const { store: r, options: s } = l, c = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.onOptions((m, v) => {
    if (!v)
      return;
    let p;
    for (const [b, g] of c)
      b in v && (Ui(v[b], g.value) && (p = g.source), c.delete(b));
    return p;
  }), (m, v, p) => {
    if (h.has(m) && Ui(h.get(m), v))
      return !1;
    const b = (f.get(m) ?? 0) + 1;
    f.set(m, b);
    const g = r.get()[m];
    if (Ui(g, v))
      return !1;
    const { reason: w, event: M } = p, R = Mw(
      p,
      p.source ?? i(w, M)
    );
    R.source;
    const O = s(), X = O[m] !== void 0, G = h.has(m), D = h.get(m);
    h.set(m, v);
    try {
      Vd(R.source, () => {
        const U = KS(m, "Change"), k = O[U];
        if (typeof k == "function") {
          const P = qv && !!M?.defaultPrevented;
          k(v, R);
        }
        const L = f.get(m) !== b;
        !R.canceled && !X && !L && r.set({ [m]: v });
      });
    } finally {
      G ? h.set(m, D) : h.delete(m);
    }
    return R.canceled ? !1 : (ms.change?.(l.id, m, v, R, g), X && c.set(m, { value: v, source: R.source }), !0);
  };
}
var WS = (l, i) => Tw(l, i && (() => jS(i)));
function $S() {
  return qS(), WS;
}
function PS(l, i = $S()) {
  return JS(l, i);
}
function IS(l) {
  return {
    read: l,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(i, r) {
      const s = `live:${i.id}`, c = () => op(r, Kw(i), s);
      c();
      const f = a1(i, c);
      return () => {
        f(), op(r, {}, s);
      };
    }
  };
}
var ip = /* @__PURE__ */ new WeakMap(), dd = /* @__PURE__ */ new WeakMap();
function op(l, i, r = "render") {
  tE(l, i, r, !1);
}
function tE(l, i, r, s) {
  eE(l, i, r, s);
}
function eE(l, i, r, s) {
  const c = ip.get(l) ?? {}, f = c[r] ?? /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = i.style === void 0 ? [] : iE(i.style);
  for (const [w, M] of m)
    h.set(`style:${w}`, M);
  for (const [w, M] of Object.entries(i))
    M !== void 0 && w !== "style" && h.set(w, M);
  const v = h.has("id") || f.has("id") ? l.getAttribute("id") : null, p = aE(v, c, r);
  p && h.delete("id");
  const b = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Map();
  for (const w of /* @__PURE__ */ new Set([...h.keys(), ...f.keys()])) {
    if (!e1.has(w))
      continue;
    const M = l.getAttribute(w);
    g.set(w, M), !(M === null || M === h.get(w) || w === "aria-labelledby" && n1(M)) && (Object.values(c).some((R) => R.get(w) === M) || b.add(w));
  }
  for (const w of b)
    h.delete(w);
  for (const w of f.keys())
    if (!(h.has(w) || b.has(w) || w === "id" && p)) {
      if (w.startsWith("style:")) {
        l.style.removeProperty(w.slice(6));
        continue;
      }
      {
        l.removeAttribute(w), up(l, r, w, null);
        continue;
      }
    }
  for (const [w, M] of m)
    l.style.getPropertyValue(w) !== M && l.style.setProperty(w, M);
  for (const [w, M] of Object.entries(i)) {
    if (M === void 0 || !h.has(w))
      continue;
    const R = w === "id" ? v : g.has(w) ? g.get(w) : l.getAttribute(w);
    R !== (f.get(w) ?? null) && up(l, r, w, R), R !== M && (w === "value" && lE(l) && l.value !== M && (l.value = M), l.setAttribute(w, M));
  }
  c[r] = h, ip.set(l, c);
}
function up(l, i, r, s) {
  const c = s == null || r === "id" ? void 0 : Td.includes(r) ? nE(s) : s;
  if (c === void 0)
    return void dd.get(l)?.[i]?.delete(r);
  let f = dd.get(l);
  f || dd.set(l, f = {}), (f[i] ??= /* @__PURE__ */ new Map()).set(r, c);
}
var nE = (l) => l.split(/\s+/).filter((i) => i && !i.startsWith("ui-sdk-")).join(" ") || void 0;
function aE(l, i, r) {
  return l === null || l === i[r]?.get("id") ? !1 : !l.startsWith("ui-sdk-") || Object.values(i).some((s) => s.get("id") === l);
}
var lE = (l) => l.localName === "textarea" || l.localName === "input" && l.type !== "file";
function iE(l) {
  const i = [];
  for (const r of l.split(";")) {
    const s = r.indexOf(":");
    s > 0 && i.push([
      r.slice(0, s).trim(),
      r.slice(s + 1).trim()
    ]);
  }
  return i;
}
function oE(l) {
  const i = l;
  return !!(i?.isDefaultPrevented?.() ?? i?.defaultPrevented);
}
function x1(...l) {
  const i = {};
  for (const r of l)
    for (const s in r) {
      const c = r[s];
      if (c === void 0)
        continue;
      const f = i[s];
      f === void 0 ? i[s] = c : s === "className" && f ? i.className = `${f} ${c}` : s === "style" && f ? i.style = uE(f, c) : s === "ref" && f ? i.ref = rE(f, c) : /^on[A-Z]/.test(s) && typeof f == "function" && typeof c == "function" ? i[s] = (...h) => {
        c(...h), oE(h[0]) || f(...h);
      } : i[s] = c;
    }
  return i;
}
function uE(l, i) {
  if (typeof l != "function" && typeof i != "function")
    return { ...l, ...i };
  const r = (s, c) => typeof s == "function" ? s(c) : s;
  return (s) => ({
    ...r(l, s),
    ...r(i, s)
  });
}
var rp = /* @__PURE__ */ new WeakMap();
function hd(l, i) {
  if (typeof l == "function")
    return l(i);
  l && (l.current = i);
}
function rE(l, i) {
  if (!l || !i)
    return l ?? i;
  let r = rp.get(l);
  r || rp.set(l, r = /* @__PURE__ */ new WeakMap());
  let s = r.get(i);
  return s || (s = (c) => {
    const f = [hd(l, c), hd(i, c)];
    return () => f.forEach(
      (h, m) => typeof h == "function" ? h() : hd(m ? i : l, null)
    );
  }, r.set(i, s)), s;
}
function Id(l) {
  let i = l, r = i;
  for (; r?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    i = r._init(r._payload), r = i;
  return i;
}
function w1(l, i, r, s = {}) {
  if (typeof i.className == "function" && (i = { ...i, className: i.className(s) }), typeof i.style == "function" && (i = { ...i, style: i.style(s) }), typeof i.children == "function" && (i = { ...i, children: i.children(s) }), typeof r == "function")
    return r(i, s);
  const c = Id(r);
  return c ? ft.cloneElement(
    c,
    x1(i, c.props)
  ) : ft.createElement(l, i);
}
var S1 = (l, i = "") => Object.fromEntries(
  l.split(" ").map((r) => [r.toLowerCase(), i + r])
), E1 = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ S1(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, sE = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), rs = /* @__PURE__ */ new Map();
function cE(l) {
  let i = rs.get(l);
  if (i)
    return i;
  i = {};
  for (const r of l.split(";")) {
    const s = r.indexOf(":");
    if (s === -1)
      continue;
    const c = r.slice(0, s).trim();
    i[c.startsWith("--") ? c : c.replace(/-(\w)/g, (f, h) => h.toUpperCase())] = r.slice(s + 1).trim();
  }
  return rs.size >= 500 && rs.clear(), rs.set(l, i), i;
}
var T1 = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ S1(
    "Click KeyDown KeyUp ContextMenu PointerDown MouseDown PointerUp PointerMove",
    "on"
  ),
  {
    dblclick: "onDoubleClick",
    focusin: "onFocus",
    focusout: "onBlur",
    input: "onChange",
    submit: "onSubmit"
  }
), M1 = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(T1)
};
function fE(l) {
  const i = {};
  for (const r in l) {
    const s = l[r];
    s !== void 0 && (i[E1[r] ?? r] = sE.has(r) ? !0 : r === "style" ? cE(s) : s);
  }
  return i;
}
function A1(l, i) {
  const r = `ui-sdk-${ft.useId()}`, s = (R = {}) => xS(
    () => l({
      ...i,
      ...R,
      controller: void 0,
      id: r
    })
  ), [c, f] = ft.useState(() => s());
  ft.useLayoutEffect(() => zd(c), [c]);
  const h = { ...i, id: r }, m = mE(i), v = c.get(), p = th(m, () => c.preview(h)), b = p && {
    options: h,
    outers: m,
    base: v,
    state: p,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  ft.useLayoutEffect(() => {
    dE(c, h, b, m);
  });
  const g = ft.useRef({ mounted: 0, destroyed: !1 });
  ft.useEffect(() => {
    const R = g.current;
    return R.mounted++, Tu.delete(c), sp?.unregister(R), R.destroyed && (R.destroyed = !1, f(s(yE(l, c, i)))), () => {
      R.mounted--, queueMicrotask(() => {
        if (R.mounted || R.destroyed)
          return;
        Wd(c);
        const O = () => {
          R.destroyed = !0, c.destroy();
        };
        nh.has(c) ? ah(c) ? pE(c, O) : O() : sp?.register(R, c, R);
      });
    };
  }, [c]), ft.useEffect(() => xw());
  const w = ft.useMemo(() => ({
    primitive: l,
    instance: c,
    get state() {
      return eh(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return c.api;
    }
  }), [c]);
  if (!b)
    return w;
  const M = gE(w, {});
  return Ou.set(M, b), M;
}
var Ou = /* @__PURE__ */ new WeakMap(), ps;
function dE(l, i, r, s) {
  r && (r.handed = !0);
  const c = ps;
  ps = r;
  try {
    th(s, () => l.setOptions(i));
  } finally {
    ps = c;
  }
}
var R1 = /* @__PURE__ */ new WeakMap();
function hE(l, i) {
  return R1.set(i, l), i;
}
function mE(l) {
  let i;
  for (const r in l) {
    const s = R1.get(l[r]);
    s && (i ??= []).push(s);
  }
  return i;
}
function th(l, i) {
  if (!l)
    return i();
  let r = i;
  for (const s of l) {
    const c = r;
    r = () => _u(s, c);
  }
  return r();
}
function gE(l, i) {
  const r = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(l),
    ...Object.getOwnPropertyDescriptors(i),
    state: { get: () => eh(r), enumerable: !0 }
  }), s = Ou.get(l);
  return s && Ou.set(r, s), r;
}
function vE(l, i, r, s = {}) {
  const c = l.instance.part(i, r);
  return _u(
    l,
    (f) => C1(c, c.props, s, f)
  );
}
function eh(l) {
  const { instance: i } = l, r = i.get(), s = Ou.get(l);
  return !s || s.handed ? r : (s.base !== r && (s.base = r, s.state = th(
    s.outers,
    () => i.preview(s.options)
  )), s.state ?? r);
}
function _u(l, i, r) {
  const s = eh(l);
  return s === l.instance.get() && !r ? i(s) : l.instance.view(s, () => i(s), r);
}
var nh = /* @__PURE__ */ new WeakMap(), ah = (l) => !!nh.get(l)?.isConnected, sp = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (l) => l.destroy()
), Tu = /* @__PURE__ */ new Map(), md;
function pE(l, i) {
  Tu.set(l, i), md ??= setInterval(() => {
    for (const [r, s] of Tu)
      ah(r) || (Tu.delete(r), s());
    Tu.size || (clearInterval(md), md = void 0);
  }, 1e3);
}
function yE(l, i, r) {
  const s = g1(l).options, c = i.get(), f = {};
  for (const h in c) {
    const m = `default${h[0].toUpperCase()}${h.slice(1)}`;
    m in s && r[h] === void 0 && (f[m] = c[h]);
  }
  return f;
}
var cp = /* @__PURE__ */ new WeakMap();
function bE(l) {
  let i = cp.get(l);
  if (i)
    return i;
  const r = u1(l, M1);
  let s = !1;
  return i = (c) => {
    if (s = !c, c)
      return r(c);
    queueMicrotask(() => {
      s && r(null);
    });
  }, cp.set(l, i), i;
}
function C1(l, i, r, s) {
  iS(l, r.id);
  const c = {};
  for (const [h, m] of Object.entries(l1(l))) {
    const v = T1[h];
    v && (c[v] = (p) => {
      m(p.nativeEvent), p.nativeEvent.defaultPrevented && !p.isDefaultPrevented() && p.preventDefault();
    });
  }
  const f = Zw(
    Sd(l, i, s),
    (h) => r[E1[h] ?? h] != null
  );
  return x1(c, r, fE(f), {
    id: r.id,
    ref: bE(l)
  });
}
function xE(l, i, r = []) {
  const s = Object.keys(l);
  return s.length === Object.keys(i).length && s.every((c) => l[c] === i[c] || r.includes(c));
}
var gd = /* @__PURE__ */ new WeakMap();
function wE(l, i) {
  for (const r in { ...l, ...i })
    if (!(typeof l[r] == "function" && typeof i[r] == "function") && !Ui(l[r], i[r]))
      return !0;
  return !1;
}
function SE(l, i, r, s) {
  const { instance: c } = l, [, f] = ft.useReducer((M) => M + 1, 0), h = c.part(i, r, !0), m = _u(
    l,
    (M) => ({
      handle: l,
      around: s,
      props: r,
      snapshot: Yv(h, r, M),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: Sd(h, r, M),
      present: Ed(h, r, M),
      version: gs(c)
    }),
    s
  ), v = new Proxy(m.snapshot, {
    get(M, R) {
      return typeof R == "string" && m.read.add(R), M[R];
    }
  }), p = ft.useRef(m), b = Ou.get(l);
  b && !b.handed && b.pending.add(p);
  const g = ft.useCallback(
    (M, R = !1) => {
      const O = p.current;
      _u(
        O.handle,
        (G) => {
          if (O.read.size) {
            const U = Yv(
              h,
              O.props,
              G
            );
            for (const k of O.read)
              if (!Xw(U[k], O.snapshot[k]))
                return O.snapshot = U, !0;
          }
          const D = Ed(h, O.props, G);
          return D !== O.present ? !0 : gs(c) === O.version && !R ? !1 : (O.version = gs(c), D && !xE(
            Sd(h, O.props, G),
            O.attrs,
            M ? void 0 : Jw(h)
          ));
        },
        O.around
      ) && f();
    },
    [c, h]
  );
  ft.useLayoutEffect(() => {
    const M = h.props !== r && wE(h.props, r);
    Pw(h, r), b?.pending.delete(p), h.el && !ah(c) && nh.set(c, h.el), p.current = m, g(!0), M && gd.get(c)?.forEach((R) => R());
  });
  const w = Ww(h, r);
  return ft.useLayoutEffect(() => {
    const M = () => g(!0, !0);
    let R = gd.get(c);
    R || gd.set(c, R = /* @__PURE__ */ new Set()), R.add(M);
    const O = a1(
      h,
      () => {
        ps?.pending.has(p) || g(!1);
      },
      p.current.props
    );
    return () => {
      R.delete(M), O();
    };
  }, [h, w, g]), v;
}
var vd = (l) => typeof l == "object" ? l.kind : l, fp = (l, i) => {
  if (typeof l != "object")
    return;
  const [r, s = i] = l.from.split(".");
  return { slot: r, prop: s };
}, ss = (l) => l.replace(/(^|-)(\w)/g, (i, r, s) => s.toUpperCase());
function pd(l, i) {
  const r = {}, s = {};
  for (const c in l)
    (c in i ? r : s)[c] = l[c];
  return [r, s];
}
var dp = /* @__PURE__ */ new WeakMap();
function lh(l) {
  let i = dp.get(l);
  return i || dp.set(
    l,
    i = {
      context: ft.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), i;
}
function EE({
  handle: l,
  children: i
}) {
  const { context: r } = lh(l.primitive), s = ft.useMemo(() => ({ handle: l, around: {} }), [l]);
  return /* @__PURE__ */ bt.jsx(r.Provider, { value: s, children: i });
}
function Du(l, i, r, s = {}, c = "div") {
  const f = typeof l == "function" ? l : l.primitive, { context: h, provides: m, keyed: v } = lh(f), p = ft.useContext(h), b = typeof l == "function" ? p?.handle : l;
  if (!b)
    throw new Error(
      `The ${f.name} ${i} part must be used inside its root.`
    );
  const { render: g, ...w } = s, M = ft.useMemo(
    () => ({ handle: b, around: {} }),
    [b]
  ), R = p?.handle === b ? p : M, O = v.has(i) ? { ...r, value: r.id } : r, X = m.has(i) ? {
    handle: b,
    around: { ...R.around, [i]: O },
    shown: { ...R.shown, [i]: r }
  } : R, G = SE(
    b,
    i,
    r,
    X.shown
  ), D = b.instance.part(i, r, !0);
  ft.useLayoutEffect(() => () => u1(D, M1)(null), [D]);
  const U = _u(
    b,
    (L) => {
      if (!Ed(D, r, L))
        return;
      const P = Id(g), W = ft.isValidElement(P) ? P.props.id : void 0, at = W === void 0 ? w : { ...w, id: W };
      return C1(D, r, at, L);
    },
    X.shown
  ), k = U ? w1(c, U, g, G) : null;
  return X === p ? k : /* @__PURE__ */ bt.jsx(h.Provider, { value: X, children: k });
}
function z1(l, i) {
  const r = g1(l), { context: s, provides: c, keyed: f } = lh(l);
  for (const [p, b] of Object.entries(r.slots))
    for (const g in b) {
      const w = fp(b[g], g);
      w && c.add(w.slot), vd(b[g]) === "key" && f.add(p);
    }
  const h = ss(l.name ?? ""), m = {};
  function v(p) {
    const [b, g] = pd(p, r.options), w = A1(
      l,
      b
    );
    return i.root ? Du(
      w,
      "root",
      ...pd(g, r.slots.root ?? {}),
      i.root
    ) : /* @__PURE__ */ bt.jsx(EE, { handle: w, children: p.children });
  }
  v.displayName = h, m.Root = v;
  for (const [p, b] of Object.entries(i)) {
    if (p === "root")
      continue;
    const g = r.slots[p] ?? {}, w = Object.keys(g).filter((O) => vd(g[O]) === "id"), M = Object.keys(g).find((O) => vd(g[O]) === "key"), R = (O) => {
      const [X, G] = pd(O, g);
      O.id !== void 0 && (G.id = O.id);
      for (const U of w) {
        const k = ft.useId();
        X[U] ??= k;
      }
      const D = ft.useContext(s);
      M && (X.id ??= D?.handle.api?.internal.keyOf(X[M]));
      for (const U in g) {
        const k = g[U], L = fp(k, U);
        if (!L || X[U] !== void 0)
          continue;
        const P = D?.around[L.slot];
        if (!P && k.required)
          throw new Error(
            `<${R.displayName}> must be used inside <${h}${ss(L.slot)}>.`
          );
        X[U] = P?.[L.prop];
      }
      return Du(
        l,
        p,
        X,
        G,
        b
      );
    };
    R.displayName = h + ss(p), m[ss(p)] = R;
  }
  return m;
}
var TE = ft.createContext(null), ME = ft.createContext(!1), Ms = z1($d, {
  button: "button",
  link: "a",
  input: "input",
  separator: "div"
});
function AE({
  orientation: l,
  loop: i,
  disabled: r,
  controller: s,
  debug: c,
  ...f
}) {
  const h = A1($d, {
    orientation: l,
    loop: i,
    disabled: r,
    controller: s,
    debug: c
  });
  return /* @__PURE__ */ bt.jsx(TE.Provider, { value: h, children: Du(h, "root", {}, f) });
}
var RE = Ms.Button;
Ms.Link;
Ms.Input;
function CE({
  disabled: l,
  children: i,
  ...r
}) {
  const s = (c) => /* @__PURE__ */ bt.jsx(ME.Provider, { value: c.disabled, children: typeof i == "function" ? i(c) : i });
  return Du(
    $d,
    "group",
    { id: ft.useId(), disabled: l },
    { ...r, children: s }
  );
}
Ms.Separator;
const zE = ["--glass-ride-x", "--glass-ride-y", "--glass-zoom", "--glass-clip", "--glass-soft"], yd = { duration: 0.4, gap: 0.01, blur: 10 }, OE = `
${Rp}
${[...zE, "--glass-list-lit"].map((l) => `@property ${l}{syntax:'*';inherits:false}`).join(`
`)}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item]){--glass-in:clamp(0,calc((var(--glass-items,0) - var(--glass-i,0) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${yd.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${yd.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${yd.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:glass-hold 60s linear forwards}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation:none}
}
`, _E = ft.createContext(null), DE = { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 };
function NE({ popup: l }) {
  const i = ft.useRef(null);
  return ft.useEffect(() => l.setTrigger(i.current), [l]), /* @__PURE__ */ bt.jsxs(bt.Fragment, { children: [
    /* @__PURE__ */ bt.jsx(Op, {}),
    /* @__PURE__ */ bt.jsx("style", { href: "liquid-glass-popup", precedence: "default", children: OE }),
    /* @__PURE__ */ bt.jsx("canvas", { ref: i, "aria-hidden": !0, style: DE })
  ] });
}
const O1 = ft.createContext({ size: "md", vertical: !1 }), Bd = ft.createContext(!1);
function hp({ children: l, orientation: i, disabled: r, loop: s, ...c }) {
  return ft.useContext(Bd) ? /* @__PURE__ */ bt.jsx(CE, { disabled: r, ...c, children: l }) : /* @__PURE__ */ bt.jsx(AE, { orientation: i, disabled: r, loop: s, ...c, children: /* @__PURE__ */ bt.jsx(Bd.Provider, { value: !0, children: l }) });
}
const mp = {
  sm: { pad: "p-0.5", stacked: "rounded-[16px]" },
  md: { pad: "p-1", stacked: "rounded-[20px]" },
  lg: { pad: "p-1", stacked: "rounded-[24px]" }
}, BE = {
  sm: "h-7 min-w-7 gap-1.5 px-3 text-[13px] [&_svg]:size-3.5",
  md: "h-8 min-w-8 gap-2 px-3.5 text-sm [&_svg]:size-4",
  lg: "h-10 min-w-10 gap-2 px-4.5 text-[15px] [&_svg]:size-[18px]"
}, UE = { sm: 12, md: 14, lg: 18 }, LE = { sm: 6, md: 8, lg: 8 }, kE = 1200, HE = { shadowOffset: 0.35, shadowSoftness: 0.35 }, qE = "bg-white text-neutral-900", GE = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
};
function _1({
  children: l,
  orientation: i = "horizontal",
  size: r = "md",
  material: s = "tinted",
  tint: c,
  disabled: f,
  loop: h,
  tempo: m,
  className: v = "",
  ...p
}) {
  const b = i === "vertical", g = ft.useContext(_E);
  if (ft.Children.toArray(l).some((R) => ft.isValidElement(R) && R.type === _1))
    return /* @__PURE__ */ bt.jsx(hp, { orientation: i, disabled: f, loop: h, "data-glass-tempo": m, className: `inline-flex shrink-0 gap-2 ${b ? "flex-col items-stretch" : "items-center"} ${v}`, ...p, children: l });
  const w = s === "tinted" && !/(^|\s)!?bg-/.test(v) ? qE : "", M = /(^|\s)!?rounded-/.test(v) ? "" : b ? mp[r].stacked : "rounded-full";
  return /* @__PURE__ */ bt.jsxs(
    hp,
    {
      orientation: i,
      disabled: f,
      loop: h,
      "data-glass-host": "",
      "data-glass-tempo": m,
      "data-glass-fill": g && s === "tinted" ? "" : void 0,
      className: `inline-flex shrink-0 ${b ? "flex-col items-stretch" : "items-center"} ${M} ${mp[r].pad} font-semibold whitespace-nowrap select-none ${GE[s]} ${w} ${v}`,
      ...p,
      children: [
        g ? /* @__PURE__ */ bt.jsx(NE, { popup: g }) : /* @__PURE__ */ bt.jsx(_p, { material: s, tint: c, optics: b ? HE : void 0 }),
        /* @__PURE__ */ bt.jsx(O1.Provider, { value: { size: r, vertical: b }, children: l })
      ]
    }
  );
}
function gp({ children: l, asChild: i = !1, reveal: r, className: s = "", type: c = "button", ...f }) {
  const { size: h } = ft.useContext(O1), m = ft.useContext(Bd), v = `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full ${BE[h]} outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40 [&_svg]:shrink-0`, [p, b] = ft.useState(!1), g = ft.useRef(0);
  ft.useEffect(() => () => clearTimeout(g.current), []);
  const w = r !== void 0 && !i, M = (W, at, Et = 0) => {
    clearTimeout(g.current);
    const Rt = () => {
      b(at), F2(W.closest('[role="toolbar"]') ?? W.closest("[data-glass-host]") ?? W);
    };
    Et ? g.current = window.setTimeout(Rt, Et) : Rt();
  }, { onPointerEnter: R, onPointerLeave: O, onFocus: X, onBlur: G, style: D, ...U } = f, k = w ? {
    "aria-label": r,
    ...U,
    style: { "--glass-gap": `${LE[h]}px`, ...D, paddingInline: `calc(${UE[h]}px * max(var(--glass-open, 0), ${p ? 1 : 0}))` },
    onPointerEnter: (W) => (R?.(W), M(W.currentTarget, !0)),
    // (A finger leaves as it lifts: the word stays a moment, long enough to be read.)
    onPointerLeave: (W) => (O?.(W), M(W.currentTarget, !1, W.pointerType === "touch" ? kE : 0)),
    onFocus: (W) => (X?.(W), W.currentTarget.matches(":focus-visible") && M(W.currentTarget, !0)),
    onBlur: (W) => (G?.(W), M(W.currentTarget, !1))
  } : f, L = w ? `transition-[padding] ${ds}` : "", P = w ? /* @__PURE__ */ bt.jsx(Y2, { word: r, shown: p, keep: !0, children: l }) : /* @__PURE__ */ bt.jsx(zp, { children: l });
  if (m)
    return /* @__PURE__ */ bt.jsx(RE, { render: i ? ft.Children.only(l) : void 0, type: c, className: `${v} ${L} ${s}`, ...k, children: i ? void 0 : P });
  if (i) {
    const W = ft.Children.only(l);
    return ft.cloneElement(W, { ...f, className: `${v} ${W.props.className ?? ""} ${s}` });
  }
  return /* @__PURE__ */ bt.jsx("button", { type: c, className: `${v} ${L} ${s}`, ...k, children: P });
}
function vp(l) {
  if (l !== null)
    return l === "indeterminate" ? "indeterminate" : l !== "false";
}
function jE(l) {
  const i = l.checked ?? l.defaultChecked ?? !1;
  return {
    checked: i,
    initial: i,
    disabled: !!l.disabled,
    readOnly: !!l.readOnly,
    required: !!l.required,
    name: l.name,
    value: l.value ?? "on",
    form: l.form,
    formDisabled: !1
  };
}
function XE(l) {
  return {
    disabled: !!l.disabled,
    readOnly: !!l.readOnly,
    required: !!l.required,
    name: l.name,
    value: l.value ?? "on",
    form: l.form,
    // Like the native `defaultChecked`, changing it changes what a reset returns to.
    ...l.defaultChecked === void 0 ? {} : { initial: l.defaultChecked },
    ...l.checked === void 0 ? {} : { checked: l.checked }
  };
}
function YE({
  store: l,
  element: i,
  options: r
}, s, c) {
  const f = () => {
    const p = i("root");
    return Lv(p) ? p : i("input");
  }, h = () => {
    const p = i("root");
    return Lv(p)?.form ?? i("input")?.form ?? c?.owner()?.formOwner();
  };
  function m(p, b) {
    const g = c?.owner();
    return c && g ? c.write(g, p, b) : s("checked", p, b);
  }
  function v(p, { reason: b = "imperative", event: g } = {}) {
    const w = l.get();
    if (_l(w) || w.readOnly)
      return !1;
    const M = m(p, { reason: b, event: g });
    return M && b !== "restore" && cw(f()), M;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => l.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (p, b) => v(p, b),
    // An indeterminate checkbox becomes checked.
    toggle(p = {}) {
      return v(l.get().checked !== !0, p);
    },
    focus: () => i("root")?.focus(),
    form: h,
    internal: {
      // The state a form restores after a reload, as `String(checked)` saved
      // it. The browser restores a disabled or read-only control too, as a native one.
      restore(p) {
        m(p === "indeterminate" ? "indeterminate" : p === "true", {
          reason: "restore"
        });
      },
      reset() {
        c?.owner() || aw(r().checked, r().defaultChecked) || s("checked", l.get().initial, { reason: "reset" });
      },
      setFormDisabled(p) {
        l.set({ formDisabled: p });
      },
      root: () => i("root")
    }
  };
}
var pp = (l) => l instanceof HTMLButtonElement, FE = (l) => ({
  checked: l.checked === !0,
  disabled: _l(l),
  readOnly: l.readOnly,
  required: l.required
}), D1 = (l) => ({
  ...US(l.checked),
  "data-disabled": _l(l) ? "" : void 0,
  "data-readonly": l.readOnly ? "" : void 0,
  "data-required": l.required ? "" : void 0
});
function VE(l, i, r) {
  return {
    // The control itself: a button in React and Vue, the custom element on the web.
    root: i({
      role: "checkbox",
      focus: "tab-stop",
      state: r,
      attrs: (s) => ({
        type: "button",
        "aria-checked": s.checked === "indeterminate" ? "mixed" : String(s.checked),
        "aria-readonly": s.readOnly ? "true" : void 0,
        "aria-required": s.required ? "true" : void 0,
        // Custom elements and fieldsets disable without the native attribute.
        "aria-disabled": _l(s) ? "true" : void 0,
        disabled: s.disabled ? "" : void 0,
        tabindex: _l(s) ? void 0 : "0",
        ...D1(s)
      }),
      press: ({ api: s }, c) => {
        c?.preventDefault(), s.toggle({ reason: "press", event: c });
      },
      on: {
        keydown: (s, { api: c, el: f }) => {
          s.key === "Enter" ? (s.preventDefault(), s.repeat || sw(c.form())) : s.key === " " && !pp(f) && s.preventDefault();
        },
        keyup: (s, { api: c, el: f }) => {
          s.key === " " && !pp(f) && c.toggle({ reason: "press", event: s });
        }
      },
      bind: (s, { api: c, store: f }) => vw(s, {
        value: () => f.get().checked === !0 && f.get().name !== void 0 ? f.get().value : null,
        state: () => String(f.get().checked),
        restore: c.internal.restore,
        valueMissing: () => f.get().required && f.get().checked !== !0,
        message: () => lw("checkbox"),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled,
        subscribe: f.subscribe
      })
    }),
    // React and Vue: the native input that takes part in the form.
    input: i({
      attrs: (s) => ({
        type: "checkbox",
        name: s.name,
        value: s.value,
        form: s.form,
        // The default checkedness, which the server renders and a form reset returns to.
        checked: s.initial === !0 ? "" : void 0,
        required: s.required ? "" : void 0,
        disabled: s.disabled ? "" : void 0,
        "aria-hidden": "true",
        tabindex: "-1",
        style: dw
      }),
      bind: (s, { api: c, store: f }) => gw(s, {
        checked: () => f.get().checked === !0,
        indeterminate: () => f.get().checked === "indeterminate",
        subscribe: f.subscribe,
        focus: c.focus,
        control: c.internal.root,
        activate: (h) => c.toggle({ reason: "press", event: h }),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled
      })
    })
  };
}
function ih(l) {
  const i = l.group?.();
  if (!i)
    return;
  const r = !!l.parent;
  return {
    checked: r ? i.parentChecked() : i.checked(l.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: r ? void 0 : l.name ?? i.name(),
    disabled: !!l.disabled || i.disabled(),
    readOnly: !!l.readOnly || i.readOnly(),
    form: l.form ?? i.form()
  };
}
function QE(l) {
  const i = ih(l);
  return i ? {
    ...i,
    required: !!l.required,
    value: l.value ?? "on"
  } : XE(l);
}
function ZE(l) {
  const { store: i, element: r, options: s } = l, c = PS(l), f = () => s().group?.(), h = () => !!s().parent, m = YE(
    l,
    c,
    {
      owner: f,
      write(g, w, M) {
        const { reason: R, event: O } = M, X = {
          reason: R === "press" ? "item-press" : R,
          event: O
        };
        return (h() ? g.setAll(
          w === !0 && !g.allEnabledChecked(),
          X
        ) : g.setChild(i.get().value, w === !0, X)) ? (c(
          "checked",
          h() ? g.parentChecked() : g.checked(i.get().value),
          M
        ), !0) : !1;
      }
    }
  );
  let v = !1;
  const p = (g, w) => w === !1 && g !== !1 && !!r("indicator");
  RS(
    l,
    ["exiting"],
    (g, w) => "checked" in g && g.checked !== w.checked ? { exiting: p(w.checked, g.checked) } : void 0
  );
  let b = i.get().checked;
  return i.subscribe(() => {
    const { checked: g } = i.get();
    if (g === b)
      return;
    const w = b;
    b = g, v = !0, i.set({ exiting: p(w, g) });
  }), {
    ...m,
    isChanged: () => v,
    internal: {
      ...m.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(g) {
        const w = f();
        if (!w)
          return () => {
          };
        const M = () => {
          const { name: k, disabled: L, readOnly: P, form: W } = ih(s());
          i.set({
            checked: h() ? w.parentChecked() : w.checked(i.get().value),
            controls: h() && w.childIds() || void 0,
            name: k,
            disabled: L,
            readOnly: P,
            form: W
          });
        }, R = w.subscribe(M);
        if (M(), h())
          return R;
        const O = () => w.register(i.get().value, g, () => _l(i.get()));
        let X = O(), { value: G } = i.get(), D = _l(i.get());
        const U = i.subscribe(() => {
          const k = i.get();
          k.value !== G ? (G = k.value, X(), X = O()) : _l(k) !== D && w.internal.refreshChildren(), D = _l(k);
        });
        return () => {
          R(), U(), X();
        };
      },
      finishExit() {
        i.set({ exiting: !1 });
      }
    }
  };
}
var KE = ZE, yp = (l) => ({
  ...FE(l),
  indeterminate: l.checked === "indeterminate"
}), JE = /* @__PURE__ */ m1({
  name: "checkbox",
  options: {
    checked: vp,
    defaultChecked: vp,
    onCheckedChange: "callback",
    disabled: "boolean",
    readOnly: "boolean",
    required: "boolean",
    name: "string",
    value: "string",
    form: "string",
    controller: "value",
    parent: "boolean",
    // Internal: passed by renderers.
    group: "value"
  },
  state: (l) => {
    const i = ih(l);
    return {
      ...jE(i ? { ...l, ...i } : l),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: QE,
  api: KE,
  slots: (l) => {
    const { root: i, input: r } = VE("checkbox", l, yp);
    return {
      root: l({
        ...i,
        // A parent checkbox points at the checkboxes it controls.
        live: IS((s) => ({ "aria-controls": s.controls })),
        bind: (s, c) => {
          const f = c.api.internal.joinGroup(s), h = i.bind?.(s, c);
          return () => {
            h?.(), f();
          };
        }
      }),
      input: r,
      indicator: l({
        props: { keepMounted: "boolean" },
        present: (s, { props: c }) => !!c.keepMounted || s.checked !== !1 || s.exiting,
        state: yp,
        attrs: (s) => D1(s),
        bind(s, { api: c, store: f, props: h }) {
          let m, v = f.get().checked !== !1;
          v && c.isChanged() && (m = ep(s));
          const p = f.subscribe(() => {
            const { checked: b, exiting: g } = f.get();
            s.toggleAttribute("data-checked", b === !0), s.toggleAttribute("data-unchecked", b === !1), s.toggleAttribute(
              "data-indeterminate",
              b === "indeterminate"
            ), b !== !1 !== v && (v = b !== !1, m?.(), m = void 0, v ? m = ep(s) : (g || h.keepMounted) && (m = QS(s, () => {
              m = void 0, c.internal.finishExit();
            })));
          });
          return () => {
            p(), m?.();
          };
        }
      })
    };
  },
  agent: { actions: ["setChecked"] }
}), N1 = JE, WE = ft.createContext(null), $E = () => () => {
}, PE = () => 0;
function IE(l) {
  return t3(ft.useContext(WE));
}
function t3(l, i) {
  const r = l ? () => gs(l.instance) : PE;
  return ft.useSyncExternalStore(
    l ? l.instance.subscribe : $E,
    r,
    r
  ), l ? {
    name: l.name,
    disabled: l.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (s) => {
      const c = s["aria-labelledby"], f = vE(
        l,
        "control",
        { id: s.id, describedBy: s["aria-describedby"] },
        {
          ...s,
          id: void 0,
          "aria-labelledby": n1(c) ? void 0 : c
        }
      );
      return {
        ...f,
        "aria-labelledby": f["aria-labelledby"] ?? c,
        "data-slot": s["data-slot"]
      };
    }
  } : null;
}
function e3(l, i) {
  const r = Id(i), s = ft.isValidElement(r) ? r.props["aria-describedby"] : void 0;
  if (s === void 0 || !ft.isValidElement(r))
    return [l, r];
  const c = ft.cloneElement(r, {
    "aria-describedby": void 0
  });
  return [{ ...l, "aria-describedby": s }, c];
}
function n3(l, i, r, s) {
  return !l && !s ? r : (c, f) => {
    const [h, m] = l ? e3(c, r) : [c, r];
    return ft.createElement(
      ft.Fragment,
      null,
      w1(i, l ? l.props(h) : h, m, f),
      s
    );
  };
}
var B1 = z1(N1, { root: "button", indicator: "span" }), a3 = ft.createContext(null);
function l3() {
  return Du(N1, "input", {}, {}, "input");
}
function i3({
  disabled: l,
  name: i,
  render: r,
  ...s
}) {
  const c = ft.useContext(a3), f = IE(), h = c ? null : f;
  return /* @__PURE__ */ bt.jsx(
    B1.Root,
    {
      ...s,
      disabled: l || h?.disabled,
      name: i ?? h?.name,
      group: c ? hE(c, () => c.api) : void 0,
      render: n3(h, "button", r, /* @__PURE__ */ bt.jsx(l3, {}))
    }
  );
}
B1.Indicator;
function bp(l, i, r, s, c, f) {
  const h = Math.max(0, Math.min(f, s / 2, c / 2));
  l.beginPath(), l.roundRect(i, r, Math.max(s, 0), Math.max(c, 0), h);
}
function o3(l, i) {
  return {
    ...l,
    refraction: l.refraction * i,
    restRefraction: l.restRefraction * i,
    bevelWidth: l.bevelWidth * i,
    shadowSoftness: l.shadowSoftness * i,
    shadowOffset: l.shadowOffset * i
  };
}
function xp(l, i, r, s, c) {
  const f = l.x - i;
  if (s > 0.9995) {
    const m = l.v + r * f, v = Math.exp(-r * c);
    l.x = i + (f + m * c) * v, l.v = (l.v - r * m * c) * v;
  } else {
    const m = r * Math.sqrt(1 - s * s), v = (l.v + s * r * f) / m, p = Math.exp(-s * r * c), b = Math.cos(m * c), g = Math.sin(m * c), w = (f * b + v * g) * p;
    l.x = i + w, l.v = p * m * (v * b - f * g) - s * r * w;
  }
  const h = Math.abs(l.x - i) < 5e-4 * Math.max(1, Math.abs(i)) && Math.abs(l.v) < 5e-3;
  return h && (l.x = i, l.v = 0), !h;
}
const wp = { omega: 16, zeta: 0.6 }, La = (l, i, r) => l + (i - l) * r, U1 = (l) => Math.max(0, Math.min(1, l)), L1 = {
  refraction: 37,
  restRefraction: 6,
  bevelWidth: 62,
  cornerRadius: 126,
  magnification: 0,
  dispersion: 0.12,
  blurCenter: 0.35,
  blurEdge: 2.2,
  frostBlur: 4,
  rimIntensity: 0.55,
  topReflection: 0.3,
  innerShading: 0.1,
  causticStrength: 0.08,
  shadowOpacity: 0.12,
  shadowSoftness: 34,
  shadowOffset: 22
};
function u3(l, i, r, s, c = L1) {
  const f = Math.max(-0.12, Math.min(1.15, l)), h = U1(l), m = La(i.w / 2, r.w / 2, f), v = La(i.h / 2, r.h / 2, f), p = s * (1 - h), b = 1 - p;
  return {
    hx: m,
    hy: v,
    radius: Math.min(La(i.h / 2, c.cornerRadius, h), Math.min(m, v) - 1),
    bevel: Math.max(La(i.h * 0.42, c.bevelWidth, h), 2),
    refract: La(c.restRefraction, c.refraction, h) * La(0.06, 1, b),
    mag: c.magnification * h,
    disp: c.dispersion * b,
    blurCenter: La(c.blurCenter, c.frostBlur, p),
    blurEdge: La(c.blurEdge, c.frostBlur, p),
    frost: p,
    rim: c.rimIntensity * La(0.04, 1, b),
    caustic: c.causticStrength * b,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: c.innerShading * b,
    topRefl: c.topReflection * b,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: c.shadowOpacity * La(0.55, 1, h) * b,
    shadowSoftness: c.shadowSoftness * La(0.6, 1, h),
    shadowOffset: c.shadowOffset * La(0.5, 1, h)
  };
}
function r3(l) {
  const i = ft.useRef(null), r = ft.useRef(l);
  r.current = l;
  const s = ft.useRef(null);
  ft.useEffect(() => {
    const h = i.current;
    if (!h) return;
    let m = !1;
    return import("./runtime-BueC8VKA.mjs").then(({ getGlassRuntime: v }) => v()).then((v) => v.createView(h, () => r.current)).then((v) => {
      m ? v.dispose() : s.current = v;
    }).catch((v) => console.warn("Liquid glass renderer unavailable", v)), () => {
      m = !0, s.current?.dispose(), s.current = null;
    };
  }, []), ft.useEffect(() => {
    s.current?.invalidate();
  });
  const c = ft.useCallback(() => s.current?.invalidate(), []), f = ft.useCallback(() => s.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: i, invalidate: c, stats: f };
}
function s3(l, i) {
  const [r, s] = ft.useState(l);
  return ft.useEffect(() => s(l), [l]), [r, (f) => {
    s(f), i?.(f);
  }];
}
const c3 = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", f3 = { sm: 18, md: 22, lg: 28 }, Ta = 100, Ni = { x: 40, top: 40, bottom: 120 }, Eo = 1.2, d3 = 0.55;
function h3({
  box: l,
  radius: i,
  on: r,
  pressed: s,
  swell: c,
  color: f,
  drawMark: h
}) {
  const m = l / Ta, v = ft.useRef({ fill: { x: r ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), p = { width: (Ta + Ni.x * 2) * m, height: (Ta + Ni.top + Ni.bottom) * m }, { canvasRef: b } = r3({
    ...p,
    unit: m,
    cursorLight: !0,
    step(w, M) {
      const R = v.current;
      if (M)
        return R.fill = { x: r ? 1 : 0, v: 0 }, R.press = { x: s() ? 1 : 0, v: 0 }, !1;
      const O = xp(R.fill, r ? 1 : 0, 18, 1, w), X = xp(R.press, s() ? 1 : 0, wp.omega, wp.zeta, w);
      return O || X;
    },
    draw(w, M, R) {
      const O = v.current, X = Ni.x * m, G = Ni.top * m, D = i / Ta * l;
      bp(w, X, G, l, l, D), w.fillStyle = R.well, w.fill();
      const U = U1(O.fill.x);
      U > 0 && (w.save(), w.globalAlpha = U, bp(w, X, G, l, l, D), w.fillStyle = f ?? R.accent, w.fill(), h(w, U, X + l / 2, G + l / 2, l, R), w.restore());
      const k = o3(L1, Ta * Eo * c / 120), L = { ...k, restRefraction: k.refraction * d3, cornerRadius: i * Eo * c }, P = u3(O.press.x, { w: Ta * Eo, h: Ta * Eo }, { w: Ta * Eo * c, h: Ta * Eo * c }, 0, L);
      return P.radius = i * (P.hy / (Ta / 2)), { ...P, x: Ni.x + Ta / 2, y: Ni.top + Ta / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ bt.jsx(
    "canvas",
    {
      ref: b,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * m, top: -40 * m, ...p }
    }
  );
}
function m3({
  checked: l = !0,
  onChange: i,
  label: r = "Remember this device",
  description: s,
  theme: c,
  color: f,
  shape: h = "rounded",
  size: m = "md",
  disabled: v = !1,
  name: p,
  swell: b = 1.18
}) {
  const g = ft.useId(), [w, M] = s3(l, i), R = f3[m], O = ft.useRef(!1), X = h3({
    box: R,
    radius: h === "circle" ? Ta / 2 : 30,
    on: w,
    pressed: () => O.current,
    swell: b,
    color: f,
    drawMark(G, D, U, k, L) {
      if (D <= 0.02) return;
      const P = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([Et, Rt]) => [U + Et * L, k + Rt * L]), W = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), at = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]);
      G.save(), G.strokeStyle = "#ffffff", G.lineWidth = L * 0.13, G.lineCap = "round", G.lineJoin = "round", G.setLineDash([W + at, W + at]), G.lineDashOffset = (W + at) * (1 - D), G.beginPath(), G.moveTo(P[0][0], P[0][1]), G.lineTo(P[1][0], P[1][1]), G.lineTo(P[2][0], P[2][1]), G.stroke(), G.restore();
    }
  });
  return /* @__PURE__ */ bt.jsxs("div", { "data-theme": c, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ bt.jsx(
      i3,
      {
        id: g,
        checked: w,
        onCheckedChange: (G) => M(G === !0),
        disabled: v,
        name: p,
        onPointerDown: () => O.current = !0,
        onPointerUp: () => O.current = !1,
        onPointerLeave: () => O.current = !1,
        onPointerCancel: () => O.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${c3}`,
        style: { width: R, height: R, borderRadius: h === "circle" ? R / 2 : R * 0.3 },
        children: X
      }
    ),
    r && /* @__PURE__ */ bt.jsxs("label", { htmlFor: g, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: R }, children: [
      /* @__PURE__ */ bt.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: r }),
      s && /* @__PURE__ */ bt.jsx("span", { className: "text-[12px] text-neutral-500", children: s })
    ] })
  ] });
}
const Sp = document.getElementById("glass-hero-actions");
function g3() {
  const l = document.getElementById("about"), i = l?.querySelector("h2");
  l?.scrollIntoView({ behavior: "instant", block: "start" }), i?.focus({ preventScroll: !0 });
}
function v3() {
  return /* @__PURE__ */ bt.jsx("div", { className: "portal-entry", children: /* @__PURE__ */ bt.jsx(Kx, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
  }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: g3 }, children: "Explore the portfolio" }) });
}
Sp && kd.createRoot(Sp).render(/* @__PURE__ */ bt.jsx(v3, {}));
const Ud = document.getElementById("glass-contact-topic");
function p3() {
  const [l, i] = ft.useState(!1);
  return ft.useEffect(() => {
    const r = Ud?.closest("form"), s = () => i(!1);
    return r?.addEventListener("reset", s), () => r?.removeEventListener("reset", s);
  }, []), /* @__PURE__ */ bt.jsx(m3, { checked: l, onChange: i, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
Ud && kd.createRoot(Ud).render(/* @__PURE__ */ bt.jsx(p3, {}));
const Ep = document.getElementById("glass-music-controls");
Ep && kd.createRoot(Ep).render(
  /* @__PURE__ */ bt.jsxs(_1, { size: "lg", "aria-label": "Browse albums", children: [
    /* @__PURE__ */ bt.jsx(gp, { id: "musicPrev", "aria-label": "Previous album", children: "‹" }),
    /* @__PURE__ */ bt.jsx(gp, { id: "musicNext", "aria-label": "Next album", children: "›" })
  ] })
);
export {
  $f as H,
  sl as L,
  Ja as s
};
