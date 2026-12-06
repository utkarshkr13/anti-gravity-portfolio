var Hf = { exports: {} }, go = {};
var _g;
function pb() {
  if (_g) return go;
  _g = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), u = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(r, c, d) {
    var h = null;
    if (d !== void 0 && (h = "" + d), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      d = {};
      for (var m in c)
        m !== "key" && (d[m] = c[m]);
    } else d = c;
    return c = d.ref, {
      $$typeof: l,
      type: r,
      key: h,
      ref: c !== void 0 ? c : null,
      props: d
    };
  }
  return go.Fragment = u, go.jsx = s, go.jsxs = s, go;
}
var Ng;
function yb() {
  return Ng || (Ng = 1, Hf.exports = pb()), Hf.exports;
}
var Wt = yb(), kf = { exports: {} }, Jt = {};
var Dg;
function bb() {
  if (Dg) return Jt;
  Dg = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), u = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), p = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), w = /* @__PURE__ */ Symbol.for("react.view_transition"), z = Symbol.iterator;
  function D(T) {
    return T === null || typeof T != "object" ? null : (T = z && T[z] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var B = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, Z = Object.assign, F = {};
  function N(T, J, R) {
    this.props = T, this.context = J, this.refs = F, this.updater = R || B;
  }
  N.prototype.isReactComponent = {}, N.prototype.setState = function(T, J) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, J, "setState");
  }, N.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function L() {
  }
  L.prototype = N.prototype;
  function q(T, J, R) {
    this.props = T, this.context = J, this.refs = F, this.updater = R || B;
  }
  var H = q.prototype = new L();
  H.constructor = q, Z(H, N.prototype), H.isPureReactComponent = !0;
  var P = Array.isArray;
  function lt() {
  }
  var ut = { H: null, A: null, T: null, S: null }, Et = Object.prototype.hasOwnProperty;
  function _t(T, J, R) {
    var st = R.ref;
    return {
      $$typeof: l,
      type: T,
      key: J,
      ref: st !== void 0 ? st : null,
      props: R
    };
  }
  function Lt(T, J) {
    return _t(T.type, J, T.props);
  }
  function tt(T) {
    return typeof T == "object" && T !== null && T.$$typeof === l;
  }
  function K(T) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(R) {
      return J[R];
    });
  }
  var vt = /\/+/g;
  function rt(T, J) {
    return typeof T == "object" && T !== null && T.key != null ? K("" + T.key) : J.toString(36);
  }
  function V(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(lt, lt) : (T.status = "pending", T.then(
          function(J) {
            T.status === "pending" && (T.status = "fulfilled", T.value = J);
          },
          function(J) {
            T.status === "pending" && (T.status = "rejected", T.reason = J);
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
  function I(T, J, R, st, bt) {
    var Mt = typeof T;
    (Mt === "undefined" || Mt === "boolean") && (T = null);
    var Dt = !1;
    if (T === null) Dt = !0;
    else
      switch (Mt) {
        case "bigint":
        case "string":
        case "number":
          Dt = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case l:
            case u:
              Dt = !0;
              break;
            case x:
              return Dt = T._init, I(
                Dt(T._payload),
                J,
                R,
                st,
                bt
              );
          }
      }
    if (Dt)
      return bt = bt(T), Dt = st === "" ? "." + rt(T, 0) : st, P(bt) ? (R = "", Dt != null && (R = Dt.replace(vt, "$&/") + "/"), I(bt, J, R, "", function(Me) {
        return Me;
      })) : bt != null && (tt(bt) && (bt = Lt(
        bt,
        R + (bt.key == null || T && T.key === bt.key ? "" : ("" + bt.key).replace(
          vt,
          "$&/"
        ) + "/") + Dt
      )), J.push(bt)), 1;
    Dt = 0;
    var it = st === "" ? "." : st + ":";
    if (P(T))
      for (var St = 0; St < T.length; St++)
        st = T[St], Mt = it + rt(st, St), Dt += I(
          st,
          J,
          R,
          Mt,
          bt
        );
    else if (St = D(T), typeof St == "function")
      for (T = St.call(T), St = 0; !(st = T.next()).done; )
        st = st.value, Mt = it + rt(st, St++), Dt += I(
          st,
          J,
          R,
          Mt,
          bt
        );
    else if (Mt === "object") {
      if (typeof T.then == "function")
        return I(
          V(T),
          J,
          R,
          st,
          bt
        );
      throw J = String(T), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Dt;
  }
  function nt(T, J, R) {
    if (T == null) return T;
    var st = [], bt = 0;
    return I(T, st, "", "", function(Mt) {
      return J.call(R, Mt, bt++);
    }), st;
  }
  function dt(T) {
    if (T._status === -1) {
      var J = T._result, R = J();
      R.then(
        function(st) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = st, R.status === void 0 && (R.status = "fulfilled", R.value = st));
        },
        function(st) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = st, R.status === void 0 && (R.status = "rejected", R.reason = st));
        }
      ), T._status === -1 && (T._status = 0, T._result = R);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var Ht = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var J = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent(J)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function It(T) {
    var J = ut.T, R = {};
    R.types = J !== null ? J.types : null, ut.T = R;
    try {
      var st = T(), bt = ut.S;
      bt !== null && bt(R, st), typeof st == "object" && st !== null && typeof st.then == "function" && st.then(lt, Ht);
    } catch (Mt) {
      Ht(Mt);
    } finally {
      J !== null && R.types !== null && (J.types = R.types), ut.T = J;
    }
  }
  function Kt(T) {
    var J = ut.T;
    if (J !== null) {
      var R = J.types;
      R === null ? J.types = [T] : R.indexOf(T) === -1 && R.push(T);
    } else It(Kt.bind(null, T));
  }
  var mt = {
    map: nt,
    forEach: function(T, J, R) {
      nt(
        T,
        function() {
          J.apply(this, arguments);
        },
        R
      );
    },
    count: function(T) {
      var J = 0;
      return nt(T, function() {
        J++;
      }), J;
    },
    toArray: function(T) {
      return nt(T, function(J) {
        return J;
      }) || [];
    },
    only: function(T) {
      if (!tt(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return Jt.Activity = v, Jt.Children = mt, Jt.Component = N, Jt.Fragment = s, Jt.Profiler = c, Jt.PureComponent = q, Jt.StrictMode = r, Jt.Suspense = p, Jt.ViewTransition = w, Jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ut, Jt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return ut.H.useMemoCache(T);
    }
  }, Jt.addTransitionType = Kt, Jt.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Jt.cacheSignal = function() {
    return null;
  }, Jt.cloneElement = function(T, J, R) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var st = Z({}, T.props), bt = T.key;
    if (J != null)
      for (Mt in J.key !== void 0 && (bt = "" + J.key), J)
        !Et.call(J, Mt) || Mt === "key" || Mt === "__self" || Mt === "__source" || Mt === "ref" && J.ref === void 0 || (st[Mt] = J[Mt]);
    var Mt = arguments.length - 2;
    if (Mt === 1) st.children = R;
    else if (1 < Mt) {
      for (var Dt = Array(Mt), it = 0; it < Mt; it++)
        Dt[it] = arguments[it + 2];
      st.children = Dt;
    }
    return _t(T.type, bt, st);
  }, Jt.createContext = function(T) {
    return T = {
      $$typeof: h,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: d,
      _context: T
    }, T;
  }, Jt.createElement = function(T, J, R) {
    var st, bt = {}, Mt = null;
    if (J != null)
      for (st in J.key !== void 0 && (Mt = "" + J.key), J)
        Et.call(J, st) && st !== "key" && st !== "__self" && st !== "__source" && (bt[st] = J[st]);
    var Dt = arguments.length - 2;
    if (Dt === 1) bt.children = R;
    else if (1 < Dt) {
      for (var it = Array(Dt), St = 0; St < Dt; St++)
        it[St] = arguments[St + 2];
      bt.children = it;
    }
    if (T && T.defaultProps)
      for (st in Dt = T.defaultProps, Dt)
        bt[st] === void 0 && (bt[st] = Dt[st]);
    return _t(T, Mt, bt);
  }, Jt.createRef = function() {
    return { current: null };
  }, Jt.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Jt.isValidElement = tt, Jt.lazy = function(T) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: T },
      _init: dt
    };
  }, Jt.memo = function(T, J) {
    return {
      $$typeof: y,
      type: T,
      compare: J === void 0 ? null : J
    };
  }, Jt.startTransition = It, Jt.unstable_useCacheRefresh = function() {
    return ut.H.useCacheRefresh();
  }, Jt.use = function(T) {
    return ut.H.use(T);
  }, Jt.useActionState = function(T, J, R) {
    return ut.H.useActionState(T, J, R);
  }, Jt.useCallback = function(T, J) {
    return ut.H.useCallback(T, J);
  }, Jt.useContext = function(T) {
    return ut.H.useContext(T);
  }, Jt.useDebugValue = function() {
  }, Jt.useDeferredValue = function(T, J) {
    return ut.H.useDeferredValue(T, J);
  }, Jt.useEffect = function(T, J) {
    return ut.H.useEffect(T, J);
  }, Jt.useEffectEvent = function(T) {
    return ut.H.useEffectEvent(T);
  }, Jt.useId = function() {
    return ut.H.useId();
  }, Jt.useImperativeHandle = function(T, J, R) {
    return ut.H.useImperativeHandle(T, J, R);
  }, Jt.useInsertionEffect = function(T, J) {
    return ut.H.useInsertionEffect(T, J);
  }, Jt.useLayoutEffect = function(T, J) {
    return ut.H.useLayoutEffect(T, J);
  }, Jt.useMemo = function(T, J) {
    return ut.H.useMemo(T, J);
  }, Jt.useOptimistic = function(T, J) {
    return ut.H.useOptimistic(T, J);
  }, Jt.useReducer = function(T, J, R) {
    return ut.H.useReducer(T, J, R);
  }, Jt.useRef = function(T) {
    return ut.H.useRef(T);
  }, Jt.useState = function(T) {
    return ut.H.useState(T);
  }, Jt.useSyncExternalStore = function(T, J, R) {
    return ut.H.useSyncExternalStore(
      T,
      J,
      R
    );
  }, Jt.useTransition = function() {
    return ut.H.useTransition();
  }, Jt.version = "19.3.1", Jt;
}
var Bg;
function xd() {
  return Bg || (Bg = 1, kf.exports = bb()), kf.exports;
}
var xt = xd(), qf = { exports: {} }, vo = {}, Xf = { exports: {} }, Gf = {};
var Ug;
function xb() {
  return Ug || (Ug = 1, (function(l) {
    function u(V, I) {
      var nt = V.length;
      V.push(I);
      t: for (; 0 < nt; ) {
        var dt = nt - 1 >>> 1, Ht = V[dt];
        if (0 < c(Ht, I))
          V[dt] = I, V[nt] = Ht, nt = dt;
        else break t;
      }
    }
    function s(V) {
      return V.length === 0 ? null : V[0];
    }
    function r(V) {
      if (V.length === 0) return null;
      var I = V[0], nt = V.pop();
      if (nt !== I) {
        V[0] = nt;
        t: for (var dt = 0, Ht = V.length, It = Ht >>> 1; dt < It; ) {
          var Kt = 2 * (dt + 1) - 1, mt = V[Kt], T = Kt + 1, J = V[T];
          if (0 > c(mt, nt))
            T < Ht && 0 > c(J, mt) ? (V[dt] = J, V[T] = nt, dt = T) : (V[dt] = mt, V[Kt] = nt, dt = Kt);
          else if (T < Ht && 0 > c(J, nt))
            V[dt] = J, V[T] = nt, dt = T;
          else break t;
        }
      }
      return I;
    }
    function c(V, I) {
      var nt = V.sortIndex - I.sortIndex;
      return nt !== 0 ? nt : V.id - I.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var d = performance;
      l.unstable_now = function() {
        return d.now();
      };
    } else {
      var h = Date, m = h.now();
      l.unstable_now = function() {
        return h.now() - m;
      };
    }
    var p = [], y = [], x = 1, v = null, w = 3, z = !1, D = !1, B = !1, Z = !1, F = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function q(V) {
      for (var I = s(y); I !== null; ) {
        if (I.callback === null) r(y);
        else if (I.startTime <= V)
          r(y), I.sortIndex = I.expirationTime, u(p, I);
        else break;
        I = s(y);
      }
    }
    function H(V) {
      if (B = !1, q(V), !D)
        if (s(p) !== null)
          D = !0, P || (P = !0, tt());
        else {
          var I = s(y);
          I !== null && rt(H, I.startTime - V);
        }
    }
    var P = !1, lt = -1, ut = 5, Et = -1;
    function _t() {
      return Z ? !0 : !(l.unstable_now() - Et < ut);
    }
    function Lt() {
      if (Z = !1, P) {
        var V = l.unstable_now();
        Et = V;
        var I = !0;
        try {
          t: {
            D = !1, B && (B = !1, N(lt), lt = -1), z = !0;
            var nt = w;
            try {
              e: {
                for (q(V), v = s(p); v !== null && !(v.expirationTime > V && _t()); ) {
                  var dt = v.callback;
                  if (typeof dt == "function") {
                    v.callback = null, w = v.priorityLevel;
                    var Ht = dt(
                      v.expirationTime <= V
                    );
                    if (V = l.unstable_now(), typeof Ht == "function") {
                      v.callback = Ht, q(V), I = !0;
                      break e;
                    }
                    v === s(p) && r(p), q(V);
                  } else r(p);
                  v = s(p);
                }
                if (v !== null) I = !0;
                else {
                  var It = s(y);
                  It !== null && rt(
                    H,
                    It.startTime - V
                  ), I = !1;
                }
              }
              break t;
            } finally {
              v = null, w = nt, z = !1;
            }
            I = void 0;
          }
        } finally {
          I ? tt() : P = !1;
        }
      }
    }
    var tt;
    if (typeof L == "function")
      tt = function() {
        L(Lt);
      };
    else if (typeof MessageChannel < "u") {
      var K = new MessageChannel(), vt = K.port2;
      K.port1.onmessage = Lt, tt = function() {
        vt.postMessage(null);
      };
    } else
      tt = function() {
        F(Lt, 0);
      };
    function rt(V, I) {
      lt = F(function() {
        V(l.unstable_now());
      }, I);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(V) {
      V.callback = null;
    }, l.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ut = 0 < V ? Math.floor(1e3 / V) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, l.unstable_next = function(V) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = w;
      }
      var nt = w;
      w = I;
      try {
        return V();
      } finally {
        w = nt;
      }
    }, l.unstable_requestPaint = function() {
      Z = !0;
    }, l.unstable_runWithPriority = function(V, I) {
      switch (V) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          V = 3;
      }
      var nt = w;
      w = V;
      try {
        return I();
      } finally {
        w = nt;
      }
    }, l.unstable_scheduleCallback = function(V, I, nt) {
      var dt = l.unstable_now();
      switch (typeof nt == "object" && nt !== null ? (nt = nt.delay, nt = typeof nt == "number" && 0 < nt ? dt + nt : dt) : nt = dt, V) {
        case 1:
          var Ht = -1;
          break;
        case 2:
          Ht = 250;
          break;
        case 5:
          Ht = 1073741823;
          break;
        case 4:
          Ht = 1e4;
          break;
        default:
          Ht = 5e3;
      }
      return Ht = nt + Ht, V = {
        id: x++,
        callback: I,
        priorityLevel: V,
        startTime: nt,
        expirationTime: Ht,
        sortIndex: -1
      }, nt > dt ? (V.sortIndex = nt, u(y, V), s(p) === null && V === s(y) && (B ? (N(lt), lt = -1) : B = !0, rt(H, nt - dt))) : (V.sortIndex = Ht, u(p, V), D || z || (D = !0, P || (P = !0, tt()))), V;
    }, l.unstable_shouldYield = _t, l.unstable_wrapCallback = function(V) {
      var I = w;
      return function() {
        var nt = w;
        w = I;
        try {
          return V.apply(this, arguments);
        } finally {
          w = nt;
        }
      };
    };
  })(Gf)), Gf;
}
var Lg;
function wb() {
  return Lg || (Lg = 1, Xf.exports = xb()), Xf.exports;
}
var Yf = { exports: {} }, Zn = {};
var Hg;
function Sb() {
  if (Hg) return Zn;
  Hg = 1;
  var l = xd();
  function u(x) {
    var v = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        v += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return "Minified React error #" + x + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var r = {
    d: {
      f: s,
      r: function() {
        throw Error(u(522));
      },
      D: s,
      C: s,
      L: s,
      m: s,
      X: s,
      S: s,
      M: s
    },
    p: 0,
    findDOMNode: null
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(x, v, w) {
    var z = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: z == null ? null : z === h ? h : "" + z,
      children: x,
      containerInfo: v,
      implementation: w
    };
  }
  var p = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(x, v) {
    if (x === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return Zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Zn.browser = function(x) {
    return { $$typeof: d, _reason: x };
  }, Zn.createPortal = function(x, v) {
    var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(u(299));
    return m(x, v, null, w);
  }, Zn.flushSync = function(x) {
    var v = p.T, w = r.p;
    try {
      if (p.T = null, r.p = 2, x) return x();
    } finally {
      p.T = v, r.p = w, r.d.f();
    }
  }, Zn.preconnect = function(x, v) {
    typeof x == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(x, v));
  }, Zn.prefetchDNS = function(x) {
    typeof x == "string" && r.d.D(x);
  }, Zn.preinit = function(x, v) {
    if (typeof x == "string" && v && typeof v.as == "string") {
      var w = v.as, z = y(w, v.crossOrigin), D = typeof v.integrity == "string" ? v.integrity : void 0, B = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      w === "style" ? r.d.S(
        x,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: z,
          integrity: D,
          fetchPriority: B
        }
      ) : w === "script" && r.d.X(x, {
        crossOrigin: z,
        integrity: D,
        fetchPriority: B,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, Zn.preinitModule = function(x, v) {
    if (typeof x == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var w = y(
            v.as,
            v.crossOrigin
          );
          r.d.M(x, {
            crossOrigin: w,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && r.d.M(x);
  }, Zn.preload = function(x, v) {
    if (typeof x == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var w = v.as, z = y(w, v.crossOrigin);
      r.d.L(x, w, {
        crossOrigin: z,
        integrity: typeof v.integrity == "string" ? v.integrity : void 0,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0,
        type: typeof v.type == "string" ? v.type : void 0,
        fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0,
        referrerPolicy: typeof v.referrerPolicy == "string" ? v.referrerPolicy : void 0,
        imageSrcSet: typeof v.imageSrcSet == "string" ? v.imageSrcSet : void 0,
        imageSizes: typeof v.imageSizes == "string" ? v.imageSizes : void 0,
        media: typeof v.media == "string" ? v.media : void 0
      });
    }
  }, Zn.preloadModule = function(x, v) {
    if (typeof x == "string")
      if (v) {
        var w = y(v.as, v.crossOrigin);
        r.d.m(x, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: w,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else r.d.m(x);
  }, Zn.requestFormReset = function(x) {
    r.d.r(x);
  }, Zn.unstable_batchedUpdates = function(x, v) {
    return x(v);
  }, Zn.useFormState = function(x, v, w) {
    return p.H.useFormState(x, v, w);
  }, Zn.useFormStatus = function() {
    return p.H.useHostTransitionStatus();
  }, Zn.version = "19.3.1", Zn;
}
var kg;
function Qv() {
  if (kg) return Yf.exports;
  kg = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (u) {
        console.error(u);
      }
  }
  return l(), Yf.exports = Sb(), Yf.exports;
}
var qg;
function Eb() {
  if (qg) return vo;
  qg = 1;
  var l = wb(), u = xd(), s = Qv();
  function r(t) {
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
  function d(t) {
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
  function p(t) {
    if (d(t) !== t)
      throw Error(r(188));
  }
  function y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(r(188));
      return e !== t ? null : t;
    }
    for (var n = t, a = e; ; ) {
      var i = n.return;
      if (i === null) break;
      var o = i.alternate;
      if (o === null) {
        if (a = i.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (i.child === o.child) {
        for (o = i.child; o; ) {
          if (o === n) return p(i), t;
          if (o === a) return p(i), e;
          o = o.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = i, a = o;
      else {
        for (var f = !1, g = i.child; g; ) {
          if (g === n) {
            f = !0, n = i, a = o;
            break;
          }
          if (g === a) {
            f = !0, a = i, n = o;
            break;
          }
          g = g.sibling;
        }
        if (!f) {
          for (g = o.child; g; ) {
            if (g === n) {
              f = !0, n = o, a = i;
              break;
            }
            if (g === a) {
              f = !0, a = o, n = i;
              break;
            }
            g = g.sibling;
          }
          if (!f) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? t : e;
  }
  function x(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = x(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function v(t, e, n, a, i, o) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, a, i, o) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        n,
        a,
        i,
        o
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
  function z(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function D(t) {
    var e = [null, null], n = w(t);
    return n === null || B(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function B(t, e, n, a) {
    for (; n !== null; ) {
      if (n === e) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && B(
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
  function Z(t) {
    switch (t.tag) {
      case 5:
      case 27:
      case 6:
        return t.stateNode;
      case 3:
        return t.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var F = null, N = null;
  function L(t, e, n) {
    return t === n ? !0 : t === e ? (F = t, !0) : !1;
  }
  function q(t, e, n) {
    return t === n ? (N = t, !1) : t === e ? (N !== null && (F = t), !0) : !1;
  }
  function H(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function P(t, e, n) {
    for (var a = 0, i = t; i; i = n(i)) a++;
    i = 0;
    for (var o = e; o; o = n(o)) i++;
    for (; 0 < a - i; ) t = n(t), a--;
    for (; 0 < i - a; ) e = n(e), i--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var lt = Object.assign, ut = /* @__PURE__ */ Symbol.for("react.element"), Et = /* @__PURE__ */ Symbol.for("react.transitional.element"), _t = /* @__PURE__ */ Symbol.for("react.portal"), Lt = /* @__PURE__ */ Symbol.for("react.fragment"), tt = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), vt = /* @__PURE__ */ Symbol.for("react.consumer"), rt = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), I = /* @__PURE__ */ Symbol.for("react.suspense"), nt = /* @__PURE__ */ Symbol.for("react.suspense_list"), dt = /* @__PURE__ */ Symbol.for("react.memo"), Ht = /* @__PURE__ */ Symbol.for("react.lazy"), It = /* @__PURE__ */ Symbol.for("react.activity"), Kt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), J = /* @__PURE__ */ Symbol.for("react.recoverable"), R = Symbol.iterator;
  function st(t) {
    return t === null || typeof t != "object" ? null : (t = R && t[R] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var bt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Mt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === bt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Lt:
        return "Fragment";
      case K:
        return "Profiler";
      case tt:
        return "StrictMode";
      case I:
        return "Suspense";
      case nt:
        return "SuspenseList";
      case It:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case _t:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case vt:
          return (t._context.displayName || "Context") + ".Consumer";
        case V:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case dt:
          return e = t.displayName || null, e !== null ? e : Mt(t.type) || "Memo";
        case Ht:
          e = t._payload, t = t._init;
          try {
            return Mt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Dt = Array.isArray, it = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, St = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Me = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ot = [], xn = -1;
  function ge(t) {
    return { current: t };
  }
  function he(t) {
    0 > xn || (t.current = ot[xn], ot[xn] = null, xn--);
  }
  function At(t, e) {
    xn++, ot[xn] = t.current, t.current = e;
  }
  var Qt = ge(null), ne = ge(null), pe = ge(null), Fe = ge(null);
  function Ln(t, e) {
    switch (At(pe, e), At(ne, t), At(Qt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Xm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Xm(e), t = Gm(e, t);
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
    he(Qt), At(Qt, t);
  }
  function Ve() {
    he(Qt), he(ne), he(pe);
  }
  function Nn(t) {
    var e = t.memoizedState;
    e !== null && (mu._currentValue = e.memoizedState, At(Fe, t)), e = Qt.current;
    var n = Gm(e, t.type);
    e !== n && (At(ne, t), At(Qt, n));
  }
  function cn(t) {
    ne.current === t && (he(Qt), he(ne)), Fe.current === t && (he(Fe), mu._currentValue = Me);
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
              var $ = function() {
                throw Error();
              };
              if (Object.defineProperty($.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct($, []);
                } catch (pt) {
                  var C = pt;
                }
                Reflect.construct(t, [], $);
              } else {
                try {
                  $.call();
                } catch (pt) {
                  C = pt;
                }
                $ = !1;
                try {
                  var k = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), $ = !0, new t();
                } finally {
                  $ && (k !== void 0 ? Object.defineProperty(t.prototype, "props", k) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (pt) {
                C = pt;
              }
              ($ = t()) && typeof $.catch == "function" && $.catch(function() {
              });
            }
          } catch (pt) {
            if (pt && C && typeof pt.stack == "string")
              return [pt.stack, C.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var i = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      i && i.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = a.DetermineComponentFrameRoot(), f = o[0], g = o[1];
      if (f && g) {
        var E = f.split(`
`), _ = g.split(`
`);
        for (i = a = 0; a < E.length && !E[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < _.length && !_[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === E.length || i === _.length)
          for (a = E.length - 1, i = _.length - 1; 1 <= a && 0 <= i && E[a] !== _[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (E[a] !== _[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || E[a] !== _[i]) {
                  var G = `
` + E[a].replace(" at new ", " at ");
                  return t.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", t.displayName)), G;
                }
              while (1 <= a && 0 <= i);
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
  var sa = Object.prototype.hasOwnProperty, ta = l.unstable_scheduleCallback, ea = l.unstable_cancelCallback, Ma = l.unstable_shouldYield, at = l.unstable_requestPaint, Ct = l.unstable_now, zt = l.unstable_getCurrentPriorityLevel, ae = l.unstable_ImmediatePriority, we = l.unstable_UserBlockingPriority, ue = l.unstable_NormalPriority, $t = l.unstable_LowPriority, Xt = l.unstable_IdlePriority, Gt = l.log, _e = l.unstable_setDisableYieldValue, $e = null, Ie = null;
  function Dn(t) {
    if (typeof Gt == "function" && _e(t), Ie && typeof Ie.setStrictMode == "function")
      try {
        Ie.setStrictMode($e, t);
      } catch {
      }
  }
  var jt = Math.clz32 ? Math.clz32 : tn, Mn = Math.log, Pe = Math.LN2;
  function tn(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Mn(t) / Pe | 0) | 0;
  }
  var en = 256, An = 262144, Hn = 4194304;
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
    var i = 0, o = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~o, a !== 0 ? i = Bn(a) : (f &= g, f !== 0 ? i = Bn(f) : n || (n = g & ~t, n !== 0 && (i = Bn(n))))) : (g = a & ~o, g !== 0 ? i = Bn(g) : f !== 0 ? i = Bn(f) : n || (n = a & ~t, n !== 0 && (i = Bn(n)))), i === 0 ? 0 : e !== 0 && e !== i && (e & o) === 0 && (o = i & -i, n = e & -e, o >= n || o === 32 && (n & 4194048) !== 0) ? e : i;
  }
  function wn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Aa(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var a = 31 - jt(n), i = 1 << a;
        e |= t[a], n &= ~i;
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
    var t = Hn;
    return Hn <<= 1, (Hn & 62914560) === 0 && (Hn = 4194304), t;
  }
  function Rn(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function vn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function hl(t, e, n, a, i, o) {
    var f = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var g = t.entanglements, E = t.expirationTimes, _ = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var G = 31 - jt(n), $ = 1 << G;
      g[G] = 0, E[G] = -1;
      var C = _[G];
      if (C !== null)
        for (_[G] = null, G = 0; G < C.length; G++) {
          var k = C[G];
          k !== null && (k.lane &= -536870913);
        }
      n &= ~$;
    }
    a !== 0 && se(t, a, 0), o !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= o & ~(f & ~e));
  }
  function se(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - jt(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930;
  }
  function dn(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var a = 31 - jt(n), i = 1 << a;
      i & e | t[a] & e && (t[a] |= e), n &= ~i;
    }
  }
  function Nl(t, e) {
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
  function Dl(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function ml() {
    var t = St.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Tg(t.type));
  }
  function gl(t, e) {
    var n = St.p;
    try {
      return St.p = t, e();
    } finally {
      St.p = n;
    }
  }
  var Gn = Math.random().toString(36).slice(2), b = "__reactFiber$" + Gn, S = "__reactProps$" + Gn, Y = "__reactContainer$" + Gn, j = "__reactEvents$" + Gn, M = "__reactListeners$" + Gn, X = "__reactHandles$" + Gn, Q = "__reactResources$" + Gn, et = "__reactMarker$" + Gn, ft = "__reactLoad$" + Gn;
  function ct(t) {
    delete t[b], delete t[S], delete t[M], delete t[X];
  }
  function ht(t) {
    var e;
    if (e = t[b]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[Y] || n[b]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = lg(t); t !== null; ) {
            if (n = t[b]) return n;
            t = lg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function Ot(t) {
    if (t = t[b] || t[Y]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function wt(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(r(33));
  }
  function Bt(t) {
    var e = t[Q];
    return e || (e = t[Q] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Ft(t) {
    t[et] = !0;
  }
  function He(t) {
    t[ft] = void 0;
  }
  var Nt = /* @__PURE__ */ new Set(), nn = {};
  function Ee(t, e) {
    Qe(t, e), Qe(t + "Capture", e);
  }
  function Qe(t, e) {
    for (nn[t] = e, t = 0; t < e.length; t++)
      Nt.add(e[t]);
  }
  var an = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), le = {}, Xe = {};
  function kt(t) {
    return sa.call(Xe, t) ? !0 : sa.call(le, t) ? !1 : an.test(t) ? Xe[t] = !0 : (le[t] = !0, !1);
  }
  var qt = !1;
  function Sn() {
    var t = qt;
    return qt = !1, t;
  }
  function ke(t, e, n) {
    if (kt(e))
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
  function Zt(t, e, n) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, o = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(f) {
          n = "" + f, o.call(this, f);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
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
      t._valueTracker = Zt(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Pt(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), a = "";
    return t && (a = ln(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== n ? (e.setValue(t), !0) : !1;
  }
  var Ne = /[\n"\\]/g;
  function de(t) {
    return t.replace(
      Ne,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ye(t, e, n, a, i, o, f, g) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? vl(t, Ae(t.value)) : vl(t, Ae(e)) : n != null ? vl(t, Ae(n)) : a != null && t.removeAttribute("value"), i == null && o != null && (t.defaultChecked = !!o), i != null && (t.checked = i && typeof i != "function" && typeof i != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + Ae(g) : t.removeAttribute("name");
  }
  function Ke(t, e, n, a, i, o, f, g) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.type = o), e != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || e != null)) {
        Ze(t);
        return;
      }
      n = n != null ? "" + Ae(n) : "", e = e != null ? "" + Ae(e) : n, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Ze(t);
  }
  function vl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Kn(t, e, n, a) {
    if (t = t.options, e) {
      e = {};
      for (var i = 0; i < n.length; i++)
        e["$" + n[i]] = !0;
      for (n = 0; n < t.length; n++)
        i = e.hasOwnProperty("$" + t[n].value), t[n].selected !== i && (t[n].selected = i), i && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Ae(n), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === n) {
          t[i].selected = !0, a && (t[i].defaultSelected = !0);
          return;
        }
        e !== null || t[i].disabled || (e = t[i]);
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
  function Ia(t, e, n, a) {
    if (e == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (Dt(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), e = n;
    }
    n = Ae(e), t.defaultValue = n, a = t.textContent, a === n && a !== "" && a !== null && (t.value = a), Ze(t);
  }
  function Xa(t, e) {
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
      throw Error(r(62));
    if (t = t.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", qt = !0);
      for (var i in e)
        a = e[i], e.hasOwnProperty(i) && n[i] !== a && (be(t, i, a), qt = !0);
    } else
      for (var o in e)
        e.hasOwnProperty(o) && be(t, o, e[o]);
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
  function un(t) {
    return pl.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ve() {
  }
  var Ga = null;
  function Ya(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var on = null, gt = null;
  function Je(t) {
    var e = Ot(t);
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
                var i = a[S] || null;
                if (!i) throw Error(r(90));
                ye(
                  a,
                  i.value,
                  i.defaultValue,
                  i.defaultValue,
                  i.checked,
                  i.defaultChecked,
                  i.type,
                  i.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              a = n[e], a.form === t.form && Pt(a);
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
  var De = !1;
  function Be(t, e, n) {
    if (De) return t(e, n);
    De = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (De = !1, (on !== null || gt !== null) && (Or(), on && (e = on, t = gt, gt = on = null, Je(e), t)))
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
        r(231, e, typeof n)
      );
    return n;
  }
  var Ge = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Bl = !1;
  if (Ge)
    try {
      var Ru = {};
      Object.defineProperty(Ru, "passive", {
        get: function() {
          Bl = !0;
        }
      }), window.addEventListener("test", Ru, Ru), window.removeEventListener("test", Ru, Ru);
    } catch {
      Bl = !1;
    }
  var Ul = null, xs = null, _o = null;
  function Ld() {
    if (_o) return _o;
    var t, e = xs, n = e.length, a, i = "value" in Ul ? Ul.value : Ul.textContent, o = i.length;
    for (t = 0; t < n && e[t] === i[t]; t++) ;
    var f = n - t;
    for (a = 1; a <= f && e[n - a] === i[o - a]; a++) ;
    return _o = i.slice(t, 1 < a ? 1 - a : void 0);
  }
  function No(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Do() {
    return !0;
  }
  function Hd() {
    return !1;
  }
  function ia(t) {
    function e(n, a, i, o, f) {
      this._reactName = n, this._targetInst = i, this.type = a, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (n = t[g], this[g] = n ? n(o) : o[g]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Do : Hd, this.isPropagationStopped = Hd, this;
    }
    return lt(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Do);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Do);
      },
      persist: function() {
      },
      isPersistent: Do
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
  }, Bo = ia(Ll), Cu = lt({}, Ll, { view: 0, detail: 0 }), Yp = ia(Cu), ws, Ss, zu, Uo = lt({}, Cu, {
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
    getModifierState: Ts,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== zu && (zu && t.type === "mousemove" ? (ws = t.screenX - zu.screenX, Ss = t.screenY - zu.screenY) : Ss = ws = 0, zu = t), ws);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ss;
    }
  }), kd = ia(Uo), jp = lt({}, Uo, { dataTransfer: 0 }), Fp = ia(jp), Vp = lt({}, Cu, { relatedTarget: 0 }), Es = ia(Vp), Qp = lt({}, Ll, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Zp = ia(Qp), Kp = lt({}, Ll, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), Jp = ia(Kp), Wp = lt({}, Ll, { data: 0 }), qd = ia(Wp), $p = {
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
  }, Ip = {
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
  }, Pp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function t1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = Pp[t]) ? !!e[t] : !1;
  }
  function Ts() {
    return t1;
  }
  var e1 = lt({}, Cu, {
    key: function(t) {
      if (t.key) {
        var e = $p[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = No(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Ip[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ts,
    charCode: function(t) {
      return t.type === "keypress" ? No(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? No(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), n1 = ia(e1), a1 = lt({}, Uo, {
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
  }), Xd = ia(a1), l1 = lt({}, Ll, { submitter: 0 }), i1 = ia(l1), u1 = lt({}, Cu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ts
  }), o1 = ia(u1), r1 = lt({}, Ll, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), s1 = ia(r1), c1 = lt({}, Uo, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), f1 = ia(c1), d1 = lt({}, Ll, {
    newState: 0,
    oldState: 0,
    source: 0
  }), h1 = ia(d1), m1 = [9, 13, 27, 32], Ms = Ge && "CompositionEvent" in window, Ou = null;
  Ge && "documentMode" in document && (Ou = document.documentMode);
  var g1 = Ge && "TextEvent" in window && !Ou, Gd = Ge && (!Ms || Ou && 8 < Ou && 11 >= Ou), Yd = " ", jd = !1;
  function Fd(t, e) {
    switch (t) {
      case "keyup":
        return m1.indexOf(e.keyCode) !== -1;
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
  function Vd(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Li = !1;
  function v1(t, e) {
    switch (t) {
      case "compositionend":
        return Vd(e);
      case "keypress":
        return e.which !== 32 ? null : (jd = !0, Yd);
      case "textInput":
        return t = e.data, t === Yd && jd ? null : t;
      default:
        return null;
    }
  }
  function p1(t, e) {
    if (Li)
      return t === "compositionend" || !Ms && Fd(t, e) ? (t = Ld(), _o = xs = Ul = null, Li = !1, t) : null;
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
        return Gd && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var y1 = {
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
  function Qd(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!y1[t.type] : e === "textarea";
  }
  function Zd(t, e, n, a) {
    on ? gt ? gt.push(a) : gt = [a] : on = a, e = Lr(e, "onChange"), 0 < e.length && (n = new Bo(
      "onChange",
      "change",
      null,
      n,
      a
    ), t.push({ event: n, listeners: e }));
  }
  var _u = null, Nu = null;
  function b1(t) {
    Bm(t, 0);
  }
  function Lo(t) {
    var e = wt(t);
    if (Pt(e)) return t;
  }
  function Kd(t, e) {
    if (t === "change") return e;
  }
  var Jd = !1;
  if (Ge) {
    var As;
    if (Ge) {
      var Rs = "oninput" in document;
      if (!Rs) {
        var Wd = document.createElement("div");
        Wd.setAttribute("oninput", "return;"), Rs = typeof Wd.oninput == "function";
      }
      As = Rs;
    } else As = !1;
    Jd = As && (!document.documentMode || 9 < document.documentMode);
  }
  function $d() {
    _u && (_u.detachEvent("onpropertychange", Id), Nu = _u = null);
  }
  function Id(t) {
    if (t.propertyName === "value" && Lo(Nu)) {
      var e = [];
      Zd(
        e,
        Nu,
        t,
        Ya(t)
      ), Be(b1, e);
    }
  }
  function x1(t, e, n) {
    t === "focusin" ? ($d(), _u = e, Nu = n, _u.attachEvent("onpropertychange", Id)) : t === "focusout" && $d();
  }
  function w1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Lo(Nu);
  }
  function S1(t, e) {
    if (t === "click") return Lo(e);
  }
  function E1(t, e) {
    if (t === "input" || t === "change")
      return Lo(e);
  }
  function T1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var pa = typeof Object.is == "function" ? Object.is : T1;
  function Du(t, e) {
    if (pa(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var i = n[a];
      if (!sa.call(e, i) || !pa(t[i], e[i]))
        return !1;
    }
    return !0;
  }
  function Cs(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Pd(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function th(t, e) {
    var n = Pd(t);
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
      n = Pd(n);
    }
  }
  function eh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? eh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function nh(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Cs(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Cs(t.document);
    }
    return e;
  }
  function zs(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var M1 = Ge && "documentMode" in document && 11 >= document.documentMode, Hi = null, Os = null, Bu = null, _s = !1;
  function ah(t, e, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    _s || Hi == null || Hi !== Cs(a) || (a = Hi, "selectionStart" in a && zs(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Bu && Du(Bu, a) || (Bu = a, a = Lr(Os, "onSelect"), 0 < a.length && (e = new Bo(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: a }), e.target = Hi)));
  }
  function fi(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var ki = {
    animationend: fi("Animation", "AnimationEnd"),
    animationiteration: fi("Animation", "AnimationIteration"),
    animationstart: fi("Animation", "AnimationStart"),
    transitionrun: fi("Transition", "TransitionRun"),
    transitionstart: fi("Transition", "TransitionStart"),
    transitioncancel: fi("Transition", "TransitionCancel"),
    transitionend: fi("Transition", "TransitionEnd")
  }, Ns = {}, lh = {};
  Ge && (lh = document.createElement("div").style, "AnimationEvent" in window || (delete ki.animationend.animation, delete ki.animationiteration.animation, delete ki.animationstart.animation), "TransitionEvent" in window || delete ki.transitionend.transition);
  function di(t) {
    if (Ns[t]) return Ns[t];
    if (!ki[t]) return t;
    var e = ki[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in lh)
        return Ns[t] = e[n];
    return t;
  }
  var ih = di("animationend"), uh = di("animationiteration"), oh = di("animationstart"), A1 = di("transitionrun"), R1 = di("transitionstart"), C1 = di("transitioncancel"), rh = di("transitionend"), sh = /* @__PURE__ */ new Map(), Ds = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ds.push("scrollEnd");
  function ja(t, e) {
    sh.set(t, e), Ee(e, [t]);
  }
  var z1 = 0;
  function yl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Za.identifierPrefix;
    var n = z1++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function ch(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = lu;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = t[n[a]];
        if (i != null) {
          if (i === "none") return "none";
          e = e == null ? i : e + (" " + i);
        }
      }
    return e ?? t.default;
  }
  function bl(t, e) {
    return t = ch(t), e = ch(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Ho = typeof reportError == "function" ? reportError : function(t) {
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
  }, Ca = [], qi = 0, Bs = 0;
  function ko() {
    for (var t = qi, e = Bs = qi = 0; e < t; ) {
      var n = Ca[e];
      Ca[e++] = null;
      var a = Ca[e];
      Ca[e++] = null;
      var i = Ca[e];
      Ca[e++] = null;
      var o = Ca[e];
      if (Ca[e++] = null, a !== null && i !== null) {
        var f = a.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), a.pending = i;
      }
      o !== 0 && fh(n, i, o);
    }
  }
  function qo(t, e, n, a) {
    Ca[qi++] = t, Ca[qi++] = e, Ca[qi++] = n, Ca[qi++] = a, Bs |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Us(t, e, n, a) {
    return qo(t, e, n, a), Xo(t);
  }
  function hi(t, e) {
    return qo(t, null, null, e), Xo(t);
  }
  function fh(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var i = !1, o = t.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (t = o.stateNode, t === null || t._visibility & 1 || (i = !0)), t = o, o = o.return;
    return t.tag === 3 ? (o = t.stateNode, i && e !== null && (i = 31 - jt(n), t = o.hiddenUpdates, a = t[i], a === null ? t[i] = [e] : a.push(e), e.lane = n | 536870912), o) : null;
  }
  function Xo(t) {
    if (50 < no)
      throw no = 0, zr = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Xi = {};
  function O1(t, e, n, a) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ca(t, e, n, a) {
    return new O1(t, e, n, a);
  }
  function Ls(t) {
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
  function dh(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Go(t, e, n, a, i, o) {
    var f = 0;
    if (a = t, typeof a == "function") Ls(a) && (f = 1);
    else if (typeof a == "string")
      f = lb(
        t,
        n,
        Qt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case It:
          return t = ca(31, n, e, i), t.elementType = It, t.lanes = o, t;
        case Lt:
          return mi(n.children, i, o, e);
        case tt:
          f = 8, i |= 24;
          break;
        case K:
          return t = ca(12, n, e, i | 2), t.elementType = K, t.lanes = o, t;
        case I:
          return t = ca(13, n, e, i), t.elementType = I, t.lanes = o, t;
        case nt:
          return t = ca(19, n, e, i), t.elementType = nt, t.lanes = o, t;
        case Kt:
        case T:
          return t = i | 32, t = ca(30, n, e, t), t.elementType = T, t.lanes = o, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case rt:
                f = 10;
                break t;
              case vt:
                f = 9;
                break t;
              case V:
                f = 11;
                break t;
              case dt:
                f = 14;
                break t;
              case Ht:
                f = 16, a = null;
                break t;
            }
          f = 29, n = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ca(f, n, e, i), e.elementType = t, e.type = a, e.lanes = o, e;
  }
  function mi(t, e, n, a) {
    return t = ca(7, t, a, e), t.lanes = n, t;
  }
  function Hs(t, e, n) {
    return t = ca(6, t, null, e), t.lanes = n, t;
  }
  function hh(t) {
    var e = ca(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function ks(t, e, n) {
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
  var mh = /* @__PURE__ */ new WeakMap();
  function za(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = mh.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: gn(e)
      }, mh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: gn(e)
    };
  }
  var Gi = [], Yi = 0, Yo = null, Uu = 0, Oa = [], _a = 0, Hl = null, Pa = 1, tl = "";
  function wl(t, e) {
    Gi[Yi++] = Uu, Gi[Yi++] = Yo, Yo = t, Uu = e;
  }
  function gh(t, e, n) {
    Oa[_a++] = Pa, Oa[_a++] = tl, Oa[_a++] = Hl, Hl = t;
    var a = Pa;
    t = tl;
    var i = 32 - jt(a) - 1;
    a &= ~(1 << i), n += 1;
    var o = 32 - jt(e) + i;
    if (30 < o) {
      var f = i - i % 5;
      o = (a & (1 << f) - 1).toString(32), a >>= f, i -= f, Pa = 1 << 32 - jt(e) + i | n << i | a, tl = o + t;
    } else
      Pa = 1 << o | n << i | a, tl = t;
  }
  function jo(t) {
    t.return !== null && (wl(t, 1), gh(t, 1, 0));
  }
  function qs(t) {
    for (; t === Yo; )
      Yo = Gi[--Yi], Gi[Yi] = null, Uu = Gi[--Yi], Gi[Yi] = null;
    for (; t === Hl; )
      Hl = Oa[--_a], Oa[_a] = null, tl = Oa[--_a], Oa[_a] = null, Pa = Oa[--_a], Oa[_a] = null;
  }
  function vh(t, e) {
    Oa[_a++] = Pa, Oa[_a++] = tl, Oa[_a++] = Hl, Pa = e.id, tl = e.overflow, Hl = t;
  }
  var kn = null, Ye = null, ie = !1, kl = null, Na = !1, Xs = Error(r(519));
  function ql(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Lu(za(e, t)), Xs;
  }
  function ph(t) {
    var e = t.stateNode, n = t.type, a = t.memoizedProps;
    switch (e[b] = t, e[S] = a, n) {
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
        for (n = 0; n < lo.length; n++)
          re(lo[n], e);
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
        re("invalid", e), Ia(e, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || km(e.textContent, n) ? (a.popover != null && (re("beforetoggle", e), re("toggle", e)), a.onScroll != null && re("scroll", e), a.onScrollEnd != null && re("scrollend", e), a.onClick != null && (e.onclick = ve), e = !0) : e = !1, e || ql(t, !0);
  }
  function Fo(t) {
    for (kn = t.return; kn; )
      switch (kn.tag) {
        case 5:
        case 31:
        case 13:
          Na = !1;
          return;
        case 27:
        case 3:
          Na = !0;
          return;
        default:
          kn = kn.return;
      }
  }
  function ji(t) {
    if (t !== kn) return !1;
    if (!ie) return Fo(t), ie = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || pf(t.type, t.memoizedProps)), n = !n), n && Ye && ql(t), Fo(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Ye = ag(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Ye = ag(t);
    } else
      e === 27 ? (e = Ye, ei(t.type) ? (t = Af, Af = null, Ye = t) : Ye = e) : Ye = kn ? Ba(t.stateNode.nextSibling) : null;
    return !0;
  }
  function gi() {
    Ye = kn = null, ie = !1;
  }
  function Gs() {
    var t = kl;
    return t !== null && (ha === null ? ha = t : ha.push.apply(
      ha,
      t
    ), kl = null), t;
  }
  function Lu(t) {
    kl === null ? kl = [t] : kl.push(t);
  }
  var Ys = ge(null), vi = null, Sl = null;
  function Xl(t, e, n) {
    At(Ys, e._currentValue), e._currentValue = n;
  }
  function El(t) {
    t._currentValue = Ys.current, he(Ys);
  }
  function Vo(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function js(t, e, n, a) {
    var i = t.child;
    for (i !== null && (i.return = t); i !== null; ) {
      var o = i.dependencies;
      if (o !== null) {
        var f = i.child;
        o = o.firstContext;
        t: for (; o !== null; ) {
          var g = o;
          o = i;
          for (var E = 0; E < e.length; E++)
            if (g.context === e[E]) {
              o.lanes |= n, g = o.alternate, g !== null && (g.lanes |= n), Vo(
                o.return,
                n,
                t
              ), a || (f = null);
              break t;
            }
          o = g.next;
        }
      } else if (i.tag === 18) {
        if (f = i.return, f === null) throw Error(r(341));
        f.lanes |= n, o = f.alternate, o !== null && (o.lanes |= n), Vo(f, n, t), f = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), Vo(
          i.return,
          n,
          t
        ), f = i.child, f = f !== null ? f.sibling : null) : f = i.child;
      if (f !== null) f.return = i;
      else
        for (f = i; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (i = f.sibling, i !== null) {
            i.return = f.return, f = i;
            break;
          }
          f = f.return;
        }
      i = f;
    }
  }
  function pi(t, e, n, a) {
    t = null;
    for (var i = e, o = !1; i !== null; ) {
      if (!o) {
        if ((i.flags & 524288) !== 0) o = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var f = i.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var g = i.type;
          pa(i.pendingProps.value, f.value) || (t !== null ? t.push(g) : t = [g]);
        }
      } else if (i === Fe.current) {
        if (f = i.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(mu) : t = [mu]);
      }
      i = i.return;
    }
    return t !== null && js(
      e,
      t,
      n,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Qo(t) {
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
  function yi(t) {
    vi = t, Sl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Yn(t) {
    return yh(vi, t);
  }
  function Zo(t, e) {
    return vi === null && yi(t), yh(t, e);
  }
  function yh(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, Sl === null) {
      if (t === null) throw Error(r(308));
      Sl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else Sl = Sl.next = e;
    return n;
  }
  var _1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, N1 = l.unstable_scheduleCallback, D1 = l.unstable_NormalPriority, Cn = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fs() {
    return {
      controller: new _1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hu(t) {
    t.refCount--, t.refCount === 0 && N1(D1, function() {
      t.controller.abort();
    });
  }
  function bh(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var ku = null;
  function B1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var qu = null, Vs = 0, bi = 0, Fi = null;
  function U1(t, e) {
    if (qu === null) {
      var n = qu = [];
      Vs = 0, bi = rf(), Fi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Vs++, e.then(xh, xh), e;
  }
  function xh() {
    if (--Vs === 0 && (ku = null, qu !== null)) {
      Fi !== null && (Fi.status = "fulfilled");
      var t = qu;
      qu = null, bi = 0, Fi = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function L1(t, e) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(i) {
        n.push(i);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var i = 0; i < n.length; i++) (0, n[i])(e);
      },
      function(i) {
        for (a.status = "rejected", a.reason = i, i = 0; i < n.length; i++)
          (0, n[i])(void 0);
      }
    ), a;
  }
  var wh = it.S;
  it.S = function(t, e) {
    if (hm = Ct(), typeof e == "object" && e !== null && typeof e.then == "function" && U1(t, e), ku !== null)
      for (var n = ru; n !== null; )
        bh(n, ku), n = n.next;
    if (n = t.types, n !== null) {
      for (var a = ru; a !== null; )
        bh(a, n), a = a.next;
      if (bi !== 0) {
        a = ku, a === null && (a = ku = []);
        for (var i = 0; i < n.length; i++) {
          var o = n[i];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    wh !== null && wh(t, e);
  };
  var xi = ge(null);
  function Qs() {
    var t = xi.current;
    return t !== null ? t : qe.pooledCache;
  }
  function Ko(t, e) {
    e === null ? At(xi, xi.current) : At(xi, e.pool);
  }
  function Sh() {
    var t = Qs();
    return t === null ? null : { parent: Cn._currentValue, pool: t };
  }
  var Vi = Error(r(460)), Zs = Error(r(474)), Jo = Error(r(542)), Wo = { then: function() {
  } };
  function Eh(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Th(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(ve, ve), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Ah(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ve, ve);
        else {
          if (t = qe, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var i = e;
                i.status = "fulfilled", i.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var i = e;
                i.status = "rejected", i.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Ah(t), t;
        }
        throw Si = e, Vi;
    }
  }
  function wi(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Si = n, Vi) : n;
    }
  }
  var Si = null;
  function Mh() {
    if (Si === null) throw Error(r(459));
    var t = Si;
    return Si = null, t;
  }
  function Ah(t) {
    if (t === Vi || t === Jo)
      throw Error(r(483));
  }
  var Qi = null, Xu = 0;
  function $o(t) {
    var e = Xu;
    return Xu += 1, Qi === null && (Qi = []), Th(Qi, t, e);
  }
  function Gl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Io(t, e) {
    throw e.$$typeof === ut ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Rh(t) {
    function e(O, A) {
      if (t) {
        var U = O.deletions;
        U === null ? (O.deletions = [A], O.flags |= 16) : U.push(A);
      }
    }
    function n(O, A) {
      if (!t) return null;
      for (; A !== null; )
        e(O, A), A = A.sibling;
      return null;
    }
    function a(O) {
      for (var A = /* @__PURE__ */ new Map(); O !== null; )
        O.key === null ? A.set(O.index, O) : A.set(O.key, O), O = O.sibling;
      return A;
    }
    function i(O, A) {
      return O = xl(O, A), O.index = 0, O.sibling = null, O;
    }
    function o(O, A, U) {
      return O.index = U, t ? (U = O.alternate, U !== null ? (U = U.index, U < A ? (O.flags |= 2, A) : U) : (O.flags |= 134217730, A)) : (O.flags |= 1048576, A);
    }
    function f(O) {
      return t && O.alternate === null && (O.flags |= 134217730), O;
    }
    function g(O, A, U, W) {
      return A === null || A.tag !== 6 ? (A = Hs(U, O.mode, W), A.return = O, A) : (A = i(A, U), A.return = O, A);
    }
    function E(O, A, U, W) {
      var Tt = U.type;
      return Tt === Lt ? (O = G(
        O,
        A,
        U.props.children,
        W,
        U.key
      ), Gl(O, U), O) : A !== null && (A.elementType === Tt || typeof Tt == "object" && Tt !== null && Tt.$$typeof === Ht && wi(Tt) === A.type) ? (A = i(A, U.props), Gl(A, U), A.return = O, A) : (A = Go(
        U.type,
        U.key,
        U.props,
        null,
        O.mode,
        W
      ), Gl(A, U), A.return = O, A);
    }
    function _(O, A, U, W) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== U.containerInfo || A.stateNode.implementation !== U.implementation ? (A = ks(U, O.mode, W), A.return = O, A) : (A = i(A, U.children || []), A.return = O, A);
    }
    function G(O, A, U, W, Tt) {
      return A === null || A.tag !== 7 ? (A = mi(
        U,
        O.mode,
        W,
        Tt
      ), A.return = O, A) : (A = i(A, U), A.return = O, A);
    }
    function $(O, A, U) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Hs(
          "" + A,
          O.mode,
          U
        ), A.return = O, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Et:
            return U = Go(
              A.type,
              A.key,
              A.props,
              null,
              O.mode,
              U
            ), Gl(U, A), U.return = O, U;
          case _t:
            return A = ks(
              A,
              O.mode,
              U
            ), A.return = O, A;
          case Ht:
            return A = wi(A), $(O, A, U);
        }
        if (Dt(A) || st(A))
          return A = mi(
            A,
            O.mode,
            U,
            null
          ), A.return = O, A;
        if (typeof A.then == "function")
          return $(O, $o(A), U);
        if (A.$$typeof === rt)
          return $(
            O,
            Zo(O, A),
            U
          );
        Io(O, A);
      }
      return null;
    }
    function C(O, A, U, W) {
      var Tt = A !== null ? A.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return Tt !== null ? null : g(O, A, "" + U, W);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Et:
            return U.key === Tt ? E(O, A, U, W) : null;
          case _t:
            return U.key === Tt ? _(O, A, U, W) : null;
          case Ht:
            return U = wi(U), C(O, A, U, W);
        }
        if (Dt(U) || st(U))
          return Tt !== null ? null : G(O, A, U, W, null);
        if (typeof U.then == "function")
          return C(
            O,
            A,
            $o(U),
            W
          );
        if (U.$$typeof === rt)
          return C(
            O,
            A,
            Zo(O, U),
            W
          );
        Io(O, U);
      }
      return null;
    }
    function k(O, A, U, W, Tt) {
      if (typeof W == "string" && W !== "" || typeof W == "number" || typeof W == "bigint")
        return O = O.get(U) || null, g(A, O, "" + W, Tt);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case Et:
            return O = O.get(
              W.key === null ? U : W.key
            ) || null, E(A, O, W, Tt);
          case _t:
            return O = O.get(
              W.key === null ? U : W.key
            ) || null, _(A, O, W, Tt);
          case Ht:
            return W = wi(W), k(
              O,
              A,
              U,
              W,
              Tt
            );
        }
        if (Dt(W) || st(W))
          return O = O.get(U) || null, G(A, O, W, Tt, null);
        if (typeof W.then == "function")
          return k(
            O,
            A,
            U,
            $o(W),
            Tt
          );
        if (W.$$typeof === rt)
          return k(
            O,
            A,
            U,
            Zo(A, W),
            Tt
          );
        Io(A, W);
      }
      return null;
    }
    function pt(O, A, U, W) {
      for (var Tt = null, fe = null, Ut = A, Vt = A = 0, _n = null; Ut !== null && Vt < U.length; Vt++) {
        Ut.index > Vt ? (_n = Ut, Ut = null) : _n = Ut.sibling;
        var me = C(
          O,
          Ut,
          U[Vt],
          W
        );
        if (me === null) {
          Ut === null && (Ut = _n);
          break;
        }
        t && Ut && me.alternate === null && e(O, Ut), A = o(me, A, Vt), fe === null ? Tt = me : fe.sibling = me, fe = me, Ut = _n;
      }
      if (Vt === U.length)
        return n(O, Ut), ie && wl(O, Vt), Tt;
      if (Ut === null) {
        for (; Vt < U.length; Vt++)
          Ut = $(O, U[Vt], W), Ut !== null && (A = o(
            Ut,
            A,
            Vt
          ), fe === null ? Tt = Ut : fe.sibling = Ut, fe = Ut);
        return ie && wl(O, Vt), Tt;
      }
      for (Ut = a(Ut); Vt < U.length; Vt++)
        _n = k(
          Ut,
          O,
          Vt,
          U[Vt],
          W
        ), _n !== null && (t && (me = _n.alternate, me !== null && Ut.delete(me.key === null ? Vt : me.key)), A = o(
          _n,
          A,
          Vt
        ), fe === null ? Tt = _n : fe.sibling = _n, fe = _n);
      return t && Ut.forEach(function(ui) {
        return e(O, ui);
      }), ie && wl(O, Vt), Tt;
    }
    function Rt(O, A, U, W) {
      if (U == null) throw Error(r(151));
      for (var Tt = null, fe = null, Ut = A, Vt = A = 0, _n = null, me = U.next(); Ut !== null && !me.done; Vt++, me = U.next()) {
        Ut.index > Vt ? (_n = Ut, Ut = null) : _n = Ut.sibling;
        var ui = C(O, Ut, me.value, W);
        if (ui === null) {
          Ut === null && (Ut = _n);
          break;
        }
        t && Ut && ui.alternate === null && e(O, Ut), A = o(ui, A, Vt), fe === null ? Tt = ui : fe.sibling = ui, fe = ui, Ut = _n;
      }
      if (me.done)
        return n(O, Ut), ie && wl(O, Vt), Tt;
      if (Ut === null) {
        for (; !me.done; Vt++, me = U.next())
          me = $(O, me.value, W), me !== null && (A = o(me, A, Vt), fe === null ? Tt = me : fe.sibling = me, fe = me);
        return ie && wl(O, Vt), Tt;
      }
      for (Ut = a(Ut); !me.done; Vt++, me = U.next())
        me = k(Ut, O, Vt, me.value, W), me !== null && (t && (_n = me.alternate, _n !== null && Ut.delete(
          _n.key === null ? Vt : _n.key
        )), A = o(me, A, Vt), fe === null ? Tt = me : fe.sibling = me, fe = me);
      return t && Ut.forEach(function(vb) {
        return e(O, vb);
      }), ie && wl(O, Vt), Tt;
    }
    function ee(O, A, U, W) {
      if (typeof U == "object" && U !== null && U.type === Lt && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Et:
            t: {
              for (var Tt = U.key; A !== null; ) {
                if (A.key === Tt) {
                  if (Tt = U.type, Tt === Lt) {
                    if (A.tag === 7) {
                      n(
                        O,
                        A.sibling
                      ), W = i(
                        A,
                        U.props.children
                      ), Gl(W, U), W.return = O, O = W;
                      break t;
                    }
                  } else if (A.elementType === Tt || typeof Tt == "object" && Tt !== null && Tt.$$typeof === Ht && wi(Tt) === A.type) {
                    n(
                      O,
                      A.sibling
                    ), W = i(A, U.props), Gl(W, U), W.return = O, O = W;
                    break t;
                  }
                  n(O, A);
                  break;
                } else e(O, A);
                A = A.sibling;
              }
              U.type === Lt ? (W = mi(
                U.props.children,
                O.mode,
                W,
                U.key
              ), Gl(W, U), W.return = O, O = W) : (W = Go(
                U.type,
                U.key,
                U.props,
                null,
                O.mode,
                W
              ), Gl(W, U), W.return = O, O = W);
            }
            return f(O);
          case _t:
            t: {
              for (Tt = U.key; A !== null; ) {
                if (A.key === Tt)
                  if (A.tag === 4 && A.stateNode.containerInfo === U.containerInfo && A.stateNode.implementation === U.implementation) {
                    n(
                      O,
                      A.sibling
                    ), W = i(A, U.children || []), W.return = O, O = W;
                    break t;
                  } else {
                    n(O, A);
                    break;
                  }
                else e(O, A);
                A = A.sibling;
              }
              W = ks(U, O.mode, W), W.return = O, O = W;
            }
            return f(O);
          case Ht:
            return U = wi(U), ee(
              O,
              A,
              U,
              W
            );
        }
        if (Dt(U))
          return pt(
            O,
            A,
            U,
            W
          );
        if (st(U)) {
          if (Tt = st(U), typeof Tt != "function") throw Error(r(150));
          return U = Tt.call(U), Rt(
            O,
            A,
            U,
            W
          );
        }
        if (typeof U.then == "function")
          return ee(
            O,
            A,
            $o(U),
            W
          );
        if (U.$$typeof === rt)
          return ee(
            O,
            A,
            Zo(O, U),
            W
          );
        Io(O, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, A !== null && A.tag === 6 ? (n(O, A.sibling), W = i(A, U), W.return = O, O = W) : (n(O, A), W = Hs(U, O.mode, W), W.return = O, O = W), f(O)) : n(O, A);
    }
    return function(O, A, U, W) {
      try {
        Xu = 0;
        var Tt = ee(
          O,
          A,
          U,
          W
        );
        return Qi = null, Tt;
      } catch (Ut) {
        if (Ut === Vi || Ut === Jo) throw Ut;
        var fe = ca(29, Ut, null, O.mode);
        return fe.lanes = W, fe.return = O, fe;
      }
    };
  }
  var Ei = Rh(!0), Ch = Rh(!1), Yl = !1;
  function Ks(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Js(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function jl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Fl(t, e, n) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Se & 2) !== 0) {
      var i = a.pending;
      return i === null ? e.next = e : (e.next = i.next, i.next = e), a.pending = e, e = Xo(t), fh(t, null, n), e;
    }
    return qo(t, a, e, n), Xo(t);
  }
  function Gu(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, dn(t, n);
    }
  }
  function Ws(t, e) {
    var n = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var i = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? i = o = f : o = o.next = f, n = n.next;
        } while (n !== null);
        o === null ? i = o = e : o = o.next = e;
      } else i = o = e;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var $s = !1;
  function Yu() {
    if ($s) {
      var t = Fi;
      if (t !== null) throw t;
    }
  }
  function ju(t, e, n, a) {
    $s = !1;
    var i = t.updateQueue;
    Yl = !1;
    var o = i.firstBaseUpdate, f = i.lastBaseUpdate, g = i.shared.pending;
    if (g !== null) {
      i.shared.pending = null;
      var E = g, _ = E.next;
      E.next = null, f === null ? o = _ : f.next = _, f = E;
      var G = t.alternate;
      G !== null && (G = G.updateQueue, g = G.lastBaseUpdate, g !== f && (g === null ? G.firstBaseUpdate = _ : g.next = _, G.lastBaseUpdate = E));
    }
    if (o !== null) {
      var $ = i.baseState;
      f = 0, G = _ = E = null, g = o;
      do {
        var C = g.lane & -536870913, k = C !== g.lane;
        if (k ? (ce & C) === C : (a & C) === C) {
          C !== 0 && C === bi && ($s = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var pt = t, Rt = g;
            C = e;
            var ee = n;
            switch (Rt.tag) {
              case 1:
                if (pt = Rt.payload, typeof pt == "function") {
                  $ = pt.call(ee, $, C);
                  break t;
                }
                $ = pt;
                break t;
              case 3:
                pt.flags = pt.flags & -65537 | 128;
              case 0:
                if (pt = Rt.payload, C = typeof pt == "function" ? pt.call(ee, $, C) : pt, C == null) break t;
                $ = lt({}, $, C);
                break t;
              case 2:
                Yl = !0;
            }
          }
          C = g.callback, C !== null && (t.flags |= 64, k && (t.flags |= 8192), k = i.callbacks, k === null ? i.callbacks = [C] : k.push(C));
        } else
          k = {
            lane: C,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, G === null ? (_ = G = k, E = $) : G = G.next = k, f |= C;
        if (g = g.next, g === null) {
          if (g = i.shared.pending, g === null)
            break;
          k = g, g = k.next, k.next = null, i.lastBaseUpdate = k, i.shared.pending = null;
        }
      } while (!0);
      G === null && (E = $), i.baseState = E, i.firstBaseUpdate = _, i.lastBaseUpdate = G, o === null && (i.shared.lanes = 0), $l |= f, t.lanes = f, t.memoizedState = $;
    }
  }
  function zh(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Oh(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        zh(n[t], e);
  }
  var Vl = ge(null), Po = ge(0);
  function _h(t, e) {
    t = Cl, At(Po, t), At(Vl, e), Cl = t | e.baseLanes;
  }
  function Is() {
    At(Po, Cl), At(Vl, Vl.current);
  }
  function Ps() {
    Cl = Po.current, he(Vl), he(Po);
  }
  var jn = ge(null), Wn = null;
  function Ql(t) {
    var e = t.alternate;
    At(Fn, Fn.current & 1), At(jn, t), Wn === null && (e === null || Vl.current !== null || e.memoizedState !== null) && (Wn = t);
  }
  function tc(t) {
    At(Fn, Fn.current), At(jn, t), Wn === null && (Wn = t);
  }
  function Nh(t) {
    t.tag === 22 ? (At(Fn, Fn.current), At(jn, t), Wn === null && (Wn = t)) : Zl();
  }
  function Zl() {
    At(Fn, Fn.current), At(jn, jn.current);
  }
  function ya(t) {
    he(jn), Wn === t && (Wn = null), he(Fn);
  }
  var Fn = ge(0);
  function Fu(t, e) {
    At(jn, jn.current), At(Fn, e);
  }
  function ec(t) {
    he(Fn), he(jn), Wn === t && (Wn = null);
  }
  function tr(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Tf(n) || Mf(n)))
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
  var Tl = 0, te = null, Ue = null, zn = null, er = !1, Zi = !1, Ti = !1, nr = 0, Vu = 0, Ki = null, H1 = 0;
  function yn() {
    throw Error(r(321));
  }
  function nc(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!pa(t[n], e[n])) return !1;
    return !0;
  }
  function ac(t, e, n, a, i, o) {
    return Tl = o, te = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, it.H = t === null || t.memoizedState === null ? g0 : v0, Ti = !1, o = n(a, i), Ti = !1, Zi && (o = Bh(
      e,
      n,
      a,
      i
    )), Dh(t), o;
  }
  function Dh(t) {
    it.H = sr;
    var e = Ue !== null && Ue.next !== null;
    if (Tl = 0, zn = Ue = te = null, er = !1, Vu = 0, Ki = null, e) throw Error(r(300));
    t === null || On || (t = t.dependencies, t !== null && Qo(t) && (On = !0));
  }
  function Bh(t, e, n, a) {
    te = t;
    var i = 0;
    do {
      if (Zi && (Ki = null), Vu = 0, Zi = !1, 25 <= i) throw Error(r(301));
      if (i += 1, zn = Ue = null, t.updateQueue != null) {
        var o = t.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      it.H = V1, o = e(n, a);
    } while (Zi);
    return o;
  }
  function k1() {
    var t = it.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Qu(e) : e, t = t.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== t && (te.flags |= 1024), e;
  }
  function lc() {
    var t = nr !== 0;
    return nr = 0, t;
  }
  function ic(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function uc(t) {
    if (er) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      er = !1;
    }
    Tl = 0, zn = Ue = te = null, Zi = !1, Vu = nr = 0, Ki = null;
  }
  function ua() {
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
        throw te.alternate === null ? Error(r(467)) : Error(r(310));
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
  function ar() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Qu(t) {
    var e = Vu;
    return Vu += 1, Ki === null && (Ki = []), t = Th(Ki, t, e), e = te, (zn === null ? e.memoizedState : zn.next) === null && (e = e.alternate, it.H = e === null || e.memoizedState === null ? g0 : v0), t;
  }
  function lr(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Qu(t);
      if (t.$$typeof === J) return;
      if (t.$$typeof === rt) return Yn(t);
    }
    throw Error(r(438, String(t)));
  }
  function oc(t) {
    var e = null, n = te.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var a = te.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = ar(), te.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++)
        n[a] = mt;
    return e.index++, n;
  }
  function Ml(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ir(t) {
    var e = En();
    return rc(e, Ue, t);
  }
  function rc(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var i = t.baseQueue, o = a.pending;
    if (o !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = o.next, o.next = f;
      }
      e.baseQueue = i = o, a.pending = null;
    }
    if (o = t.baseState, i === null) t.memoizedState = o;
    else {
      e = i.next;
      var g = f = null, E = null, _ = e, G = !1;
      do {
        var $ = _.lane & -536870913;
        if ($ !== _.lane ? (ce & $) === $ : (Tl & $) === $) {
          var C = _.revertLane;
          if (C === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null
            }), $ === bi && (G = !0);
          else if ((Tl & C) === C) {
            _ = _.next, C === bi && (G = !0);
            continue;
          } else
            $ = {
              lane: 0,
              revertLane: _.revertLane,
              gesture: null,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null
            }, E === null ? (g = E = $, f = o) : E = E.next = $, te.lanes |= C, $l |= C;
          $ = _.action, Ti && n(o, $), o = _.hasEagerState ? _.eagerState : n(o, $);
        } else
          C = {
            lane: $,
            revertLane: _.revertLane,
            gesture: _.gesture,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          }, E === null ? (g = E = C, f = o) : E = E.next = C, te.lanes |= $, $l |= $;
        _ = _.next;
      } while (_ !== null && _ !== e);
      if (E === null ? f = o : E.next = g, !pa(o, t.memoizedState) && (On = !0, G && (n = Fi, n !== null)))
        throw n;
      t.memoizedState = o, t.baseState = f, t.baseQueue = E, a.lastRenderedState = o;
    }
    return i === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function sc(t) {
    var e = En(), n = e.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch, i = n.pending, o = e.memoizedState;
    if (i !== null) {
      n.pending = null;
      var f = i = i.next;
      do
        o = t(o, f.action), f = f.next;
      while (f !== i);
      pa(o, e.memoizedState) || (On = !0), e.memoizedState = o, e.baseQueue === null && (e.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function Uh(t, e, n) {
    var a = te, i = En(), o = ie;
    if (o) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = e();
    var f = !pa(
      (Ue || i).memoizedState,
      n
    );
    if (f && (i.memoizedState = n, On = !0), i = i.queue, dc(kh.bind(null, a, i, t), [
      t
    ]), t = i.getSnapshot !== e || f || zn !== null && (zn.memoizedState.tag & 1) !== 0, Ji(
      t ? 9 : 8,
      { destroy: void 0 },
      Hh.bind(null, a, i, n, e),
      null
    ), t) {
      if (a.flags |= 2048, qe === null) throw Error(r(349));
      o || (Tl & 127) !== 0 || Lh(a, e, n);
    }
    return n;
  }
  function Lh(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = te.updateQueue, e === null ? (e = ar(), te.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function Hh(t, e, n, a) {
    e.value = n, e.getSnapshot = a, qh(e) && Xh(t);
  }
  function kh(t, e, n) {
    return n(function() {
      qh(e) && Xh(t);
    });
  }
  function qh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !pa(t, n);
    } catch {
      return !0;
    }
  }
  function Xh(t) {
    var e = hi(t, 2);
    e !== null && ma(e, t, 2);
  }
  function cc(t) {
    var e = ua();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Ti) {
        Dn(!0);
        try {
          n();
        } finally {
          Dn(!1);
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
  function Gh(t, e, n, a) {
    return t.baseState = n, rc(
      t,
      Ue,
      typeof a == "function" ? a : Ml
    );
  }
  function q1(t, e, n, a, i) {
    if (rr(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var o = {
        payload: i,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          o.listeners.push(f);
        }
      };
      it.T !== null ? n(!0) : o.isTransition = !1, a(o), n = e.pending, n === null ? (o.next = e.pending = o, Yh(e, o)) : (o.next = n.next, e.pending = n.next = o);
    }
  }
  function Yh(t, e) {
    var n = e.action, a = e.payload, i = t.state;
    if (e.isTransition) {
      var o = it.T, f = {};
      f.types = o !== null ? o.types : null, it.T = f;
      try {
        var g = n(i, a), E = it.S;
        E !== null && E(f, g), jh(t, e, g);
      } catch (_) {
        fc(t, e, _);
      } finally {
        o !== null && f.types !== null && (o.types = f.types), it.T = o;
      }
    } else
      try {
        o = n(i, a), jh(t, e, o);
      } catch (_) {
        fc(t, e, _);
      }
  }
  function jh(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Fh(t, e, a);
      },
      function(a) {
        return fc(t, e, a);
      }
    ) : Fh(t, e, n);
  }
  function Fh(t, e, n) {
    e.status = "fulfilled", e.value = n, Vh(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Yh(t, n)));
  }
  function fc(t, e, n) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = n, Vh(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Vh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Qh(t, e) {
    return e;
  }
  function Zh(t, e) {
    if (ie) {
      var n = qe.formState;
      if (n !== null) {
        t: {
          var a = te;
          if (ie) {
            if (Ye) {
              e: {
                for (var i = Ye, o = Na; i.nodeType !== 8; ) {
                  if (!o) {
                    i = null;
                    break e;
                  }
                  if (i = Ba(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break e;
                  }
                }
                o = i.data, i = o === "F!" || o === "F" ? i : null;
              }
              if (i) {
                Ye = Ba(
                  i.nextSibling
                ), a = i.data === "F!";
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
    return n = ua(), n.memoizedState = n.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Qh,
      lastRenderedState: e
    }, n.queue = a, n = d0.bind(
      null,
      te,
      a
    ), a.dispatch = n, a = cc(!1), o = pc.bind(
      null,
      te,
      !1,
      a.queue
    ), a = ua(), i = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = i, n = q1.bind(
      null,
      te,
      i,
      o,
      n
    ), i.dispatch = n, a.memoizedState = t, [e, n, !1];
  }
  function Kh(t) {
    var e = En();
    return Jh(e, Ue, t);
  }
  function Jh(t, e, n) {
    if (e = rc(
      t,
      e,
      Qh
    )[0], t = ir(Ml)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Qu(e);
      } catch (f) {
        throw f === Vi ? Jo : f;
      }
    else a = e;
    e = En();
    var i = e.queue, o = i.dispatch;
    return n !== e.memoizedState && (te.flags |= 2048, Ji(
      9,
      { destroy: void 0 },
      X1.bind(null, i, n),
      null
    )), [a, o, t];
  }
  function X1(t, e) {
    t.action = e;
  }
  function Wh(t) {
    var e = En(), n = Ue;
    if (n !== null)
      return Jh(e, n, t);
    En(), e = e.memoizedState, n = En();
    var a = n.queue.dispatch;
    return n.memoizedState = t, [e, a, !1];
  }
  function Ji(t, e, n, a) {
    return t = { tag: t, create: n, deps: a, inst: e, next: null }, e = te.updateQueue, e === null && (e = ar(), te.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (a = n.next, n.next = t, t.next = a, e.lastEffect = t), t;
  }
  function $h() {
    return En().memoizedState;
  }
  function ur(t, e, n, a) {
    var i = ua();
    te.flags |= t, i.memoizedState = Ji(
      1 | e,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function or(t, e, n, a) {
    var i = En();
    a = a === void 0 ? null : a;
    var o = i.memoizedState.inst;
    Ue !== null && a !== null && nc(a, Ue.memoizedState.deps) ? i.memoizedState = Ji(e, o, n, a) : (te.flags |= t, i.memoizedState = Ji(
      1 | e,
      o,
      n,
      a
    ));
  }
  function Ih(t, e) {
    ur(8390656, 8, t, e);
  }
  function dc(t, e) {
    or(2048, 8, t, e);
  }
  function G1(t) {
    te.flags |= 4;
    var e = te.updateQueue;
    if (e === null)
      e = ar(), te.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function Ph(t) {
    var e = En().memoizedState;
    return G1({ ref: e, nextImpl: t }), function() {
      if ((Se & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function t0(t, e) {
    return or(4, 2, t, e);
  }
  function e0(t, e) {
    return or(4, 4, t, e);
  }
  function n0(t, e) {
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
  function a0(t, e, n) {
    n = n != null ? n.concat([t]) : null, or(4, 4, n0.bind(null, e, t), n);
  }
  function hc() {
  }
  function l0(t, e) {
    var n = En();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && nc(e, a[1]) ? a[0] : (n.memoizedState = [t, e], t);
  }
  function i0(t, e) {
    var n = En();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && nc(e, a[1]))
      return a[0];
    if (a = t(), Ti) {
      Dn(!0);
      try {
        t();
      } finally {
        Dn(!1);
      }
    }
    return n.memoizedState = [a, e], a;
  }
  function mc(t, e, n) {
    return n === void 0 || (Tl & 1073741824) !== 0 && (ce & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = gm(), te.lanes |= t, $l |= t, n);
  }
  function u0(t, e, n, a) {
    return pa(n, e) ? n : Vl.current !== null ? (t = mc(t, n, a), pa(t, e) || (On = !0), t) : (Tl & 106) === 0 || (Tl & 1073741824) !== 0 && (ce & 261930) === 0 ? (On = !0, t.memoizedState = n) : (t = gm(), te.lanes |= t, $l |= t, e);
  }
  function o0(t, e, n, a, i) {
    var o = St.p;
    St.p = o !== 0 && 8 > o ? o : 8;
    var f = it.T, g = {};
    g.types = f !== null ? f.types : null, it.T = g, pc(t, !1, e, n);
    try {
      var E = i(), _ = it.S;
      if (_ !== null && _(g, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var G = L1(
          E,
          a
        );
        Zu(
          t,
          e,
          G,
          Sa(t)
        );
      } else
        Zu(
          t,
          e,
          a,
          Sa(t)
        );
    } catch ($) {
      Zu(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: $ },
        Sa()
      );
    } finally {
      St.p = o, f !== null && g.types !== null && (f.types = g.types), it.T = f;
    }
  }
  function Y1() {
  }
  function gc(t, e, n, a) {
    if (t.tag !== 5) throw Error(r(476));
    var i = r0(t).queue;
    o0(
      t,
      i,
      e,
      Me,
      n === null ? Y1 : function() {
        return s0(t), n(a);
      }
    );
  }
  function r0(t) {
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
  function s0(t) {
    var e = r0(t);
    e.next === null && (e = t.alternate.memoizedState), Zu(
      t,
      e.next.queue,
      {},
      Sa()
    );
  }
  function vc() {
    return Yn(mu);
  }
  function c0() {
    return En().memoizedState;
  }
  function f0() {
    return En().memoizedState;
  }
  function j1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Sa();
          t = jl(n);
          var a = Fl(e, t, n);
          a !== null && (ma(a, e, n), Gu(a, e, n)), e = { cache: Fs() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function F1(t, e, n) {
    var a = Sa();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, rr(t) ? h0(e, n) : (n = Us(t, e, n, a), n !== null && (ma(n, t, a), m0(n, e, a)));
  }
  function d0(t, e, n) {
    var a = Sa();
    Zu(t, e, n, a);
  }
  function Zu(t, e, n, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (rr(t)) h0(e, i);
    else {
      var o = t.alternate;
      if (t.lanes === 0 && (o === null || o.lanes === 0) && (o = e.lastRenderedReducer, o !== null))
        try {
          var f = e.lastRenderedState, g = o(f, n);
          if (i.hasEagerState = !0, i.eagerState = g, pa(g, f))
            return qo(t, e, i, 0), qe === null && ko(), !1;
        } catch {
        }
      if (n = Us(t, e, i, a), n !== null)
        return ma(n, t, a), m0(n, e, a), !0;
    }
    return !1;
  }
  function pc(t, e, n, a) {
    if (a = {
      lane: 2,
      revertLane: rf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, rr(t)) {
      if (e) throw Error(r(479));
    } else
      e = Us(
        t,
        n,
        a,
        2
      ), e !== null && ma(e, t, 2);
  }
  function rr(t) {
    var e = t.alternate;
    return t === te || e !== null && e === te;
  }
  function h0(t, e) {
    Zi = er = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function m0(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, dn(t, n);
    }
  }
  var sr = {
    readContext: Yn,
    use: lr,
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
  }, g0 = {
    readContext: Yn,
    use: lr,
    useCallback: function(t, e) {
      return ua().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Yn,
    useEffect: Ih,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, ur(
        4194308,
        4,
        n0.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return ur(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      ur(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = ua();
      e = e === void 0 ? null : e;
      var a = t();
      if (Ti) {
        Dn(!0);
        try {
          t();
        } finally {
          Dn(!1);
        }
      }
      return n.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, n) {
      var a = ua();
      if (n !== void 0) {
        var i = n(e);
        if (Ti) {
          Dn(!0);
          try {
            n(e);
          } finally {
            Dn(!1);
          }
        }
      } else i = e;
      return a.memoizedState = a.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, a.queue = t, t = t.dispatch = F1.bind(
        null,
        te,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = ua();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = cc(t);
      var e = t.queue, n = d0.bind(null, te, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: hc,
    useDeferredValue: function(t, e) {
      var n = ua();
      return mc(n, t, e);
    },
    useTransition: function() {
      var t = cc(!1);
      return t = o0.bind(
        null,
        te,
        t.queue,
        !0,
        !1
      ), ua().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var a = te, i = ua();
      if (ie) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = e(), qe === null)
          throw Error(r(349));
        (ce & 127) !== 0 || Lh(a, e, n);
      }
      i.memoizedState = n;
      var o = { value: n, getSnapshot: e };
      return i.queue = o, Ih(kh.bind(null, a, o, t), [
        t
      ]), a.flags |= 2048, Ji(
        9,
        { destroy: void 0 },
        Hh.bind(
          null,
          a,
          o,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = ua(), e = qe.identifierPrefix;
      if (ie) {
        var n = tl, a = Pa;
        n = (a & ~(1 << 32 - jt(a) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = nr++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = H1++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: vc,
    useFormState: Zh,
    useActionState: Zh,
    useOptimistic: function(t) {
      var e = ua();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = pc.bind(
        null,
        te,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: oc,
    useCacheRefresh: function() {
      return ua().memoizedState = j1.bind(
        null,
        te
      );
    },
    useEffectEvent: function(t) {
      var e = ua(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((Se & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, v0 = {
    readContext: Yn,
    use: lr,
    useCallback: l0,
    useContext: Yn,
    useEffect: dc,
    useImperativeHandle: a0,
    useInsertionEffect: t0,
    useLayoutEffect: e0,
    useMemo: i0,
    useReducer: ir,
    useRef: $h,
    useState: function() {
      return ir(Ml);
    },
    useDebugValue: hc,
    useDeferredValue: function(t, e) {
      var n = En();
      return u0(
        n,
        Ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ir(Ml)[0], e = En().memoizedState;
      return [
        typeof t == "boolean" ? t : Qu(t),
        e
      ];
    },
    useSyncExternalStore: Uh,
    useId: c0,
    useHostTransitionStatus: vc,
    useFormState: Kh,
    useActionState: Kh,
    useOptimistic: function(t, e) {
      var n = En();
      return Gh(n, Ue, t, e);
    },
    useMemoCache: oc,
    useCacheRefresh: f0,
    useEffectEvent: Ph
  }, V1 = {
    readContext: Yn,
    use: lr,
    useCallback: l0,
    useContext: Yn,
    useEffect: dc,
    useImperativeHandle: a0,
    useInsertionEffect: t0,
    useLayoutEffect: e0,
    useMemo: i0,
    useReducer: sc,
    useRef: $h,
    useState: function() {
      return sc(Ml);
    },
    useDebugValue: hc,
    useDeferredValue: function(t, e) {
      var n = En();
      return Ue === null ? mc(n, t, e) : u0(
        n,
        Ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = sc(Ml)[0], e = En().memoizedState;
      return [
        typeof t == "boolean" ? t : Qu(t),
        e
      ];
    },
    useSyncExternalStore: Uh,
    useId: c0,
    useHostTransitionStatus: vc,
    useFormState: Wh,
    useActionState: Wh,
    useOptimistic: function(t, e) {
      var n = En();
      return Ue !== null ? Gh(n, Ue, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: oc,
    useCacheRefresh: f0,
    useEffectEvent: Ph
  };
  function yc(t, e, n, a) {
    e = t.memoizedState, n = n(a, e), n = n == null ? e : lt({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var bc = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var a = Sa(), i = jl(a);
      i.payload = e, n != null && (i.callback = n), e = Fl(t, i, a), e !== null && (ma(e, t, a), Gu(e, t, a));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var a = Sa(), i = jl(a);
      i.tag = 1, i.payload = e, n != null && (i.callback = n), e = Fl(t, i, a), e !== null && (ma(e, t, a), Gu(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Sa(), a = jl(n);
      a.tag = 2, e != null && (a.callback = e), e = Fl(t, a, n), e !== null && (ma(e, t, n), Gu(e, t, n));
    }
  };
  function p0(t, e, n, a, i, o, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, o, f) : e.prototype && e.prototype.isPureReactComponent ? !Du(n, a) || !Du(i, o) : !0;
  }
  function y0(t, e, n, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a), e.state !== t && bc.enqueueReplaceState(e, e.state, null);
  }
  function Mi(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var a in e)
        a !== "ref" && (n[a] = e[a]);
    }
    if (t = t.defaultProps) {
      n === e && (n = lt({}, n));
      for (var i in t)
        n[i] === void 0 && (n[i] = t[i]);
    }
    return n;
  }
  function b0(t) {
    Ho(t);
  }
  function x0(t) {
    console.error(t);
  }
  function w0(t) {
    Ho(t);
  }
  function cr(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function S0(t, e, n) {
    try {
      var a = t.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (i) {
      setTimeout(function() {
        throw i;
      });
    }
  }
  function xc(t, e, n) {
    return n = jl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      cr(t, e);
    }, n;
  }
  function E0(t) {
    return t = jl(t), t.tag = 3, t;
  }
  function T0(t, e, n, a) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var o = a.value;
      t.payload = function() {
        return i(o);
      }, t.callback = function() {
        S0(e, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      S0(e, n, a), typeof i != "function" && (Il === null ? Il = /* @__PURE__ */ new Set([this]) : Il.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function Q1(t, e, n, a, i) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = n.alternate, e !== null && pi(
        e,
        n,
        i,
        !0
      ), n = jn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Wn === null ? _r() : n.alternate === null && bn === 0 && (bn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, a === Wo ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), lf(t, a, i)), !1;
          case 22:
            return n.flags |= 65536, a === Wo ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), lf(t, a, i)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return lf(t, a, i), _r(), !1;
    }
    if (ie)
      return e = jn.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, a !== Xs && (t = Error(r(422), { cause: a }), Lu(za(t, n)))) : (a !== Xs && (e = Error(r(423), {
        cause: a
      }), Lu(
        za(e, n)
      )), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, a = za(a, n), i = xc(
        t.stateNode,
        a,
        i
      ), Ws(t, i), bn !== 4 && (bn = 2)), !1;
    var o = Error(r(520), { cause: a });
    if (o = za(o, n), eo === null ? eo = [o] : eo.push(o), bn !== 4 && (bn = 2), e === null) return !0;
    a = za(a, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = i & -i, n.lanes |= t, t = xc(n.stateNode, a, t), Ws(n, t), !1;
        case 1:
          if (e = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Il === null || !Il.has(o))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = E0(i), T0(
              i,
              t,
              n,
              a
            ), Ws(n, i), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var wc = Error(r(461)), On = !1;
  function Un(t, e, n, a) {
    e.child = t === null ? Ch(e, null, n, a) : Ei(
      e,
      t.child,
      n,
      a
    );
  }
  function M0(t, e, n, a, i) {
    n = n.render;
    var o = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return yi(e), a = ac(
      t,
      e,
      n,
      f,
      o,
      i
    ), g = lc(), t !== null && !On ? (ic(t, e, i), Al(t, e, i)) : (ie && g && jo(e), e.flags |= 1, Un(t, e, a, i), e.child);
  }
  function A0(t, e, n, a, i) {
    if (t === null) {
      var o = n.type;
      return typeof o == "function" && !Ls(o) && o.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = o, R0(
        t,
        e,
        o,
        a,
        i
      )) : (t = Go(
        n.type,
        null,
        a,
        e,
        e.mode,
        i
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (o = t.child, !zc(t, i)) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Du, n(f, a) && t.ref === e.ref)
        return Al(t, e, i);
    }
    return e.flags |= 1, t = xl(o, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function R0(t, e, n, a, i) {
    if (t !== null) {
      var o = t.memoizedProps;
      if (Du(o, a) && t.ref === e.ref)
        if (On = !1, e.pendingProps = a = o, zc(t, i))
          (t.flags & 131072) !== 0 && (On = !0);
        else
          return e.lanes = t.lanes, Al(t, e, i);
    }
    return Sc(
      t,
      e,
      n,
      a,
      i
    );
  }
  function C0(t, e, n, a) {
    var i = a.children, o = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, t !== null) {
          for (a = e.child = t.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~o;
        } else a = 0, e.child = null;
        return z0(
          t,
          e,
          o,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ko(
          e,
          o !== null ? o.cachePool : null
        ), o !== null ? _h(e, o) : Is(), Nh(e);
      else
        return a = e.lanes = 536870912, z0(
          t,
          e,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? (Ko(e, o.cachePool), _h(e, o), Zl(), e.memoizedState = null) : (t !== null && Ko(e, null), Is(), Zl());
    return Un(t, e, i, n), e.child;
  }
  function Ku(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function z0(t, e, n, a, i) {
    var o = Qs();
    return o = o === null ? null : { parent: Cn._currentValue, pool: o }, e.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, t !== null && Ko(e, null), Is(), Nh(e), t !== null && pi(t, e, a, !0), e.childLanes = i, null;
  }
  function fr(t, e) {
    return e = dr(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function O0(t, e, n) {
    return Ei(e, t.child, null, n), t = fr(e, e.pendingProps), t.flags |= 2, ya(e), e.memoizedState = null, t;
  }
  function Z1(t, e, n) {
    var a = e.pendingProps, i = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ie) {
        if (a.mode === "hidden")
          return t = fr(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Ku(null, t);
        if (tc(e), (t = Ye) ? (t = ng(
          t,
          Na
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hl !== null ? { id: Pa, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = hh(t), n.return = e, e.child = n, kn = e, Ye = null)) : t = null, t === null) throw ql(e);
        return e.lanes = 536870912, null;
      }
      return fr(e, a);
    }
    var o = t.memoizedState;
    if (o !== null) {
      var f = o.dehydrated;
      if (tc(e), i)
        if (e.flags & 256)
          e.flags &= -257, e = O0(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (On || pi(t, e, n, !1), i = (n & t.childLanes) !== 0, On || i) {
        if (Vl.current === null) {
          if (a = qe, a !== null && (f = Nl(a, n), f !== 0 && f !== o.retryLane))
            throw o.retryLane = f, hi(t, f), ma(a, t, f), wc;
          _r();
        }
        e = O0(
          t,
          e,
          n
        );
      } else
        t = o.treeContext, Ye = Ba(f.nextSibling), kn = e, ie = !0, kl = null, Na = !1, t !== null && vh(e, t), e = fr(e, a), e.flags |= 134221824;
      return e;
    }
    return t = xl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Wi(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Sc(t, e, n, a, i) {
    return yi(e), n = ac(
      t,
      e,
      n,
      a,
      void 0,
      i
    ), a = lc(), t !== null && !On ? (ic(t, e, i), Al(t, e, i)) : (ie && a && jo(e), e.flags |= 1, Un(t, e, n, i), e.child);
  }
  function _0(t, e, n, a, i, o) {
    return yi(e), e.updateQueue = null, n = Bh(
      e,
      a,
      n,
      i
    ), Dh(t), a = lc(), t !== null && !On ? (ic(t, e, o), Al(t, e, o)) : (ie && a && jo(e), e.flags |= 1, Un(t, e, n, o), e.child);
  }
  function N0(t, e, n, a, i) {
    if (yi(e), e.stateNode === null) {
      var o = Xi, f = n.contextType;
      typeof f == "object" && f !== null && (o = Yn(f)), o = new n(a, o), e.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = bc, e.stateNode = o, o._reactInternals = e, o = e.stateNode, o.props = a, o.state = e.memoizedState, o.refs = {}, Ks(e), f = n.contextType, o.context = typeof f == "object" && f !== null ? Yn(f) : Xi, o.state = e.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (yc(
        e,
        n,
        f,
        a
      ), o.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), f !== o.state && bc.enqueueReplaceState(o, o.state, null), ju(e, a, o, i), Yu(), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      o = e.stateNode;
      var g = e.memoizedProps, E = Mi(n, g);
      o.props = E;
      var _ = o.context, G = n.contextType;
      f = Xi, typeof G == "object" && G !== null && (f = Yn(G));
      var $ = n.getDerivedStateFromProps;
      G = typeof $ == "function" || typeof o.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, G || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (g || _ !== f) && y0(
        e,
        o,
        a,
        f
      ), Yl = !1;
      var C = e.memoizedState;
      o.state = C, ju(e, a, o, i), Yu(), _ = e.memoizedState, g || C !== _ || Yl ? (typeof $ == "function" && (yc(
        e,
        n,
        $,
        a
      ), _ = e.memoizedState), (E = Yl || p0(
        e,
        n,
        E,
        a,
        C,
        _,
        f
      )) ? (G || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = _), o.props = a, o.state = _, o.context = f, a = E) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      o = e.stateNode, Js(t, e), f = e.memoizedProps, G = Mi(n, f), o.props = G, $ = e.pendingProps, C = o.context, _ = n.contextType, E = Xi, typeof _ == "object" && _ !== null && (E = Yn(_)), g = n.getDerivedStateFromProps, (_ = typeof g == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== $ || C !== E) && y0(
        e,
        o,
        a,
        E
      ), Yl = !1, C = e.memoizedState, o.state = C, ju(e, a, o, i), Yu();
      var k = e.memoizedState;
      f !== $ || C !== k || Yl || t !== null && t.dependencies !== null && Qo(t.dependencies) ? (typeof g == "function" && (yc(
        e,
        n,
        g,
        a
      ), k = e.memoizedState), (G = Yl || p0(
        e,
        n,
        G,
        a,
        C,
        k,
        E
      ) || t !== null && t.dependencies !== null && Qo(t.dependencies)) ? (_ || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, k, E), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        k,
        E
      )), typeof o.componentDidUpdate == "function" && (e.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = k), o.props = a, o.state = k, o.context = E, a = G) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && C === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return o = a, Wi(t, e), a = (e.flags & 128) !== 0, o || a ? (o = e.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), e.flags |= 1, t !== null && a ? (e.child = Ei(
      e,
      t.child,
      null,
      i
    ), e.child = Ei(
      e,
      null,
      n,
      i
    )) : Un(t, e, n, i), e.memoizedState = o.state, t = e.child) : t = Al(
      t,
      e,
      i
    ), t;
  }
  function D0(t, e, n, a) {
    return gi(), e.flags |= 256, Un(t, e, n, a), e.child;
  }
  var Ec = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Tc(t) {
    return { baseLanes: t, cachePool: Sh() };
  }
  function Mc(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= wa), t;
  }
  function B0(t, e, n) {
    var a = e.pendingProps, i = !1, o = (e.flags & 128) !== 0, f;
    if ((f = o) || (f = t !== null && t.memoizedState === null ? !1 : (Fn.current & 2) !== 0), f && (i = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ie) {
        if (i ? Ql(e) : Zl(), (t = Ye) ? (t = ng(
          t,
          Na
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hl !== null ? { id: Pa, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = hh(t), n.return = e, e.child = n, kn = e, Ye = null)) : t = null, t === null) throw ql(e);
        return Mf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, i ? (Zl(), i = e.mode, o = dr(
        { mode: "hidden", children: o },
        i
      ), a = mi(
        a,
        i,
        n,
        null
      ), o.return = e, a.return = e, o.sibling = a, e.child = o, a = e.child, a.memoizedState = Tc(n), a.childLanes = Mc(
        t,
        f,
        n
      ), e.memoizedState = Ec, Ku(null, a)) : (Ql(e), Ac(e, o));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var E = g.dehydrated;
      if (E !== null)
        return K1(
          t,
          e,
          o,
          f,
          a,
          E,
          g,
          n
        );
    }
    return i ? (Zl(), i = a.fallback, o = e.mode, g = t.child, E = g.sibling, a = xl(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, E !== null ? i = xl(E, i) : (i = mi(
      i,
      o,
      n,
      null
    ), i.flags |= 2), i.return = e, a.return = e, a.sibling = i, e.child = a, Ku(null, a), a = e.child, i = t.child.memoizedState, i === null ? i = Tc(n) : (o = i.cachePool, o !== null ? (g = Cn._currentValue, o = o.parent !== g ? { parent: g, pool: g } : o) : o = Sh(), i = {
      baseLanes: i.baseLanes | n,
      cachePool: o
    }), a.memoizedState = i, a.childLanes = Mc(
      t,
      f,
      n
    ), e.memoizedState = Ec, Ku(t.child, a)) : (Ql(e), n = t.child, t = n.sibling, n = xl(n, {
      mode: "visible",
      children: a.children
    }), n.return = e, n.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Ac(t, e) {
    return e = dr(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function dr(t, e) {
    return t = ca(22, t, null, e), t.lanes = 0, t;
  }
  function hr(t, e, n) {
    return Ei(e, t.child, null, n), t = Ac(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function K1(t, e, n, a, i, o, f, g) {
    if (n)
      return e.flags & 256 ? (Ql(e), e.flags &= -257, hr(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (Zl(), e.child = t.child, e.flags |= 128, null) : (Zl(), o = i.fallback, f = e.mode, i = dr(
        { mode: "visible", children: i.children },
        f
      ), o = mi(
        o,
        f,
        g,
        null
      ), o.flags |= 2, i.return = e, o.return = e, i.sibling = o, e.child = i, Ei(e, t.child, null, g), i = e.child, i.memoizedState = Tc(g), i.childLanes = Mc(
        t,
        a,
        g
      ), e.memoizedState = Ec, Ku(null, i));
    if (Ql(e), Mf(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var E = a.dgst;
      return a = E, a !== "" && (i = Error(r(419)), i.stack = "", i.digest = a, Lu({ value: i, source: null, stack: null })), hr(
        t,
        e,
        g
      );
    }
    if (On || pi(t, e, g, !1), a = (g & t.childLanes) !== 0, On || a) {
      if (Vl.current !== null)
        return hr(
          t,
          e,
          g
        );
      if (a = qe, a !== null && (i = Nl(
        a,
        g
      ), i !== 0 && i !== f.retryLane))
        throw f.retryLane = i, hi(t, i), ma(a, t, i), wc;
      return Tf(o) || _r(), hr(
        t,
        e,
        g
      );
    }
    return Tf(o) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, Ye = Ba(o.nextSibling), kn = e, ie = !0, kl = null, Na = !1, t !== null && vh(e, t), e = Ac(
      e,
      i.children
    ), e.flags |= 134221824, e);
  }
  function U0(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vo(t.return, e, n);
  }
  function L0(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && tr(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function mr(t, e, n, a, i, o) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: i,
      treeForkCount: o
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = i, f.treeForkCount = o);
  }
  function Rc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Cc(t, e, n) {
    var a = e.pendingProps, i = a.revealOrder, o = a.tail;
    a = a.children;
    var f = Fn.current;
    if (e.flags & 128)
      return Fu(e, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, Fu(e, f), i === "backwards" && t !== null ? (Rc(t), Un(t, e, a, n), Rc(t)) : Un(t, e, a, n), a = ie ? Uu : 0, !g && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && U0(t, n, e);
        else if (t.tag === 19)
          U0(t, n, e);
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
    switch (i) {
      case "backwards":
        n = L0(e.child), n === null ? (i = e.child, e.child = null) : (i = n.sibling, n.sibling = null, Rc(e)), mr(
          e,
          !0,
          i,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, i = e.child, e.child = null; i !== null; ) {
          if (t = i.alternate, t !== null && tr(t) === null) {
            e.child = i;
            break;
          }
          t = i.sibling, i.sibling = n, n = i, i = t;
        }
        mr(
          e,
          !0,
          n,
          null,
          o,
          a
        );
        break;
      case "together":
        mr(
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
        n = L0(e.child), n === null ? (i = e.child, e.child = null) : (i = n.sibling, n.sibling = null), mr(
          e,
          !1,
          i,
          n,
          o,
          a
        );
    }
    return e.child;
  }
  function H0(t, e, n) {
    var a = e.pendingProps;
    return Xl(e, e.type, a.value), Un(t, e, a.children, n), e.child;
  }
  function Al(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), $l |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (pi(
          t,
          e,
          n,
          !1
        ), (n & e.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && e.child !== t.child)
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, n = xl(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = xl(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function zc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Qo(t)));
  }
  function J1(t, e, n) {
    switch (e.tag) {
      case 3:
        Ln(e, e.stateNode.containerInfo), Xl(e, Cn, t.memoizedState.cache), gi();
        break;
      case 27:
      case 5:
        Nn(e);
        break;
      case 4:
        Ln(e, e.stateNode.containerInfo);
        break;
      case 10:
        Xl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, tc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Ql(e), e.flags |= 128, null;
          a = pi(
            t,
            e,
            n,
            !1
          );
          var i = e.child.childLanes;
          return a || (n & i) !== 0 ? B0(t, e, n) : (Ql(e), t = Al(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        Ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return Cc(
            t,
            e,
            n
          );
        if (i = (t.flags & 128) !== 0, a = (n & e.childLanes) !== 0, a || (pi(
          t,
          e,
          n,
          !1
        ), a = (n & e.childLanes) !== 0), i) {
          if (a)
            return Cc(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Fu(e, Fn.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, C0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Xl(e, Cn, t.memoizedState.cache);
    }
    return Al(t, e, n);
  }
  function k0(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        On = !0;
      else {
        if (!zc(t, n) && (e.flags & 128) === 0)
          return On = !1, J1(
            t,
            e,
            n
          );
        On = (t.flags & 131072) !== 0;
      }
    else
      On = !1, ie && (e.flags & 1048576) !== 0 && gh(e, Uu, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = wi(e.elementType), e.type = t, typeof t == "function")
            Ls(t) ? (a = Mi(t, a), e.tag = 1, e = N0(
              null,
              e,
              t,
              a,
              n
            )) : (e.tag = 0, e = Sc(
              null,
              e,
              t,
              a,
              n
            ));
          else {
            if (t != null) {
              var i = t.$$typeof;
              if (i === V) {
                e.tag = 11, e = M0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (i === dt) {
                e.tag = 14, e = A0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (i === rt) {
                e.tag = 10, e.type = t, e = H0(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = Mt(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return Sc(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return a = e.type, i = Mi(
          a,
          e.pendingProps
        ), N0(
          t,
          e,
          a,
          i,
          n
        );
      case 3:
        t: {
          if (Ln(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          a = e.pendingProps;
          var o = e.memoizedState;
          i = o.element, Js(t, e), ju(e, a, null, n);
          var f = e.memoizedState;
          if (a = f.cache, Xl(e, Cn, a), a !== o.cache && js(
            e,
            [Cn],
            n,
            !0
          ), Yu(), a = f.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = o, e.memoizedState = o, e.flags & 256) {
              e = D0(
                t,
                e,
                a,
                n
              );
              break t;
            } else if (a !== i) {
              i = za(
                Error(r(424)),
                e
              ), Lu(i), e = D0(
                t,
                e,
                a,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ye = Ba(t.firstChild), kn = e, ie = !0, kl = null, Na = !0, n = Ch(
                e,
                null,
                a,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (gi(), a === i) {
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
        return Wi(t, e), t === null ? (n = sg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : ie || (e.stateNode = Ym(
          e.type,
          e.pendingProps,
          pe.current,
          e
        )) : e.memoizedState = sg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Nn(e), t === null && ie && (a = e.stateNode = ig(
          e.type,
          e.pendingProps,
          pe.current
        ), kn = e, Na = !0, i = Ye, ei(e.type) ? (Af = i, Ye = Ba(a.firstChild)) : Ye = i), Un(
          t,
          e,
          e.pendingProps.children,
          n
        ), Wi(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ie && ((i = a = Ye) && (a = jy(
          a,
          e.type,
          e.pendingProps,
          Na
        ), a !== null ? (e.stateNode = a, kn = e, Ye = Ba(a.firstChild), Na = !1, i = !0) : i = !1), i || ql(e)), Nn(e), i = e.type, o = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = o.children, pf(i, o) ? a = null : f !== null && pf(i, f) && (e.flags |= 32), e.memoizedState !== null && (i = ac(
          t,
          e,
          k1,
          null,
          null,
          n
        ), mu._currentValue = i), Wi(t, e), Un(t, e, a, n), e.child;
      case 6:
        return t === null && ie && ((t = n = Ye) && (n = Fy(
          n,
          e.pendingProps,
          Na
        ), n !== null ? (e.stateNode = n, kn = e, Ye = null, t = !0) : t = !1), t || ql(e)), null;
      case 13:
        return B0(t, e, n);
      case 4:
        return Ln(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Ei(
          e,
          null,
          a,
          n
        ) : Un(t, e, a, n), e.child;
      case 11:
        return M0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return a = e.pendingProps, Wi(t, e), Un(t, e, a, n), e.child;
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
        return H0(t, e, n);
      case 9:
        return i = e.type._context, a = e.pendingProps.children, yi(e), i = Yn(i), a = a(i), e.flags |= 1, Un(t, e, a, n), e.child;
      case 14:
        return A0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return R0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Cc(t, e, n);
      case 31:
        return Z1(t, e, n);
      case 22:
        return C0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return yi(e), a = Yn(Cn), t === null ? (i = Qs(), i === null && (i = qe, o = Fs(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), e.memoizedState = { parent: a, cache: i }, Ks(e), Xl(e, Cn, i)) : ((t.lanes & n) !== 0 && (Js(t, e), ju(e, null, null, n), Yu()), i = t.memoizedState, o = e.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), Xl(e, Cn, a)) : (a = o.cache, Xl(e, Cn, a), a !== i.cache && js(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ie && jo(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Wi(t, e), Un(t, e, a.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function Rl(t) {
    t.flags |= 4;
  }
  function Oc(t, e, n, a, i) {
    var o;
    if ((o = (t.mode & 32) !== 0) && (o = n === null ? hg(e, a) : hg(e, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (t.flags |= 16777216, (i & 335544128) === i)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (bm()) t.flags |= 8192;
        else
          throw Si = Wo, Zs;
    } else t.flags &= -16777217;
  }
  function q0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !mg(e))
      if (bm()) t.flags |= 8192;
      else
        throw Si = Wo, Zs;
  }
  function gr(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Wa() : 536870912, t.lanes |= e, eu |= e);
  }
  function Ju(t, e) {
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
  function je(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, a = 0;
    if (e)
      for (var i = t.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = t, i = i.sibling;
    else
      for (i = t.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = t, i = i.sibling;
    return t.subtreeFlags |= a, t.childLanes = n, e;
  }
  function W1(t, e, n) {
    var a = e.pendingProps;
    switch (qs(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return je(e), null;
      case 1:
        return je(e), null;
      case 3:
        return n = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), El(Cn), Ve(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (ji(e) ? Rl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Gs())), je(e), null;
      case 26:
        var i = e.type, o = e.memoizedState;
        return t === null ? (Rl(e), o !== null ? (je(e), q0(e, o)) : (je(e), Oc(
          e,
          i,
          null,
          a,
          n
        ))) : o ? o !== t.memoizedState ? (Rl(e), je(e), q0(e, o)) : (je(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Rl(e), je(e), Oc(
          e,
          i,
          t,
          a,
          n
        )), null;
      case 27:
        if (cn(e), n = pe.current, i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Rl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return je(e), e.subtreeFlags &= -33554433, null;
          }
          t = Qt.current, ji(e) ? ph(e) : (t = ig(i, a, n), e.stateNode = t, Rl(e));
        }
        return je(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(e), i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Rl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return je(e), e.subtreeFlags &= -33554433, null;
          }
          if (o = Qt.current, ji(e))
            ph(e);
          else {
            var f = uo(
              pe.current
            );
            switch (o) {
              case 1:
                o = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                o = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    o = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    o = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    o = f.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(
                      o.firstChild
                    );
                    break;
                  case "select":
                    o = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? o.multiple = !0 : a.size && (o.size = a.size);
                    break;
                  default:
                    o = typeof a.is == "string" ? f.createElement(i, { is: a.is }) : f.createElement(i);
                }
            }
            o[b] = e, o[S] = a;
            t: for (f = e.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                o.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === e) break t;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === e)
                  break t;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            e.stateNode = o;
            t: switch (Qn(o, i, a), i) {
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
        return je(e), e.subtreeFlags &= -33554433, Oc(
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
            throw Error(r(166));
          if (t = pe.current, ji(e)) {
            if (t = e.stateNode, n = e.memoizedProps, a = null, i = kn, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            t[b] = e, t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || km(t.nodeValue, n)), t || ql(e, !0);
          } else
            t = uo(t).createTextNode(
              a
            ), t[b] = e, e.stateNode = t;
        }
        return je(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = ji(e), n !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[b] = e;
            } else
              gi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            je(e), t = !1;
          } else
            n = Gs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (ya(e), e) : (ya(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return je(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (i = ji(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!i) throw Error(r(318));
              if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(r(317));
              i[b] = e;
            } else
              gi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            je(e), i = !1;
          } else
            i = Gs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return e.flags & 256 ? (ya(e), e) : (ya(e), null);
        }
        return ya(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = a !== null, t = t !== null && t.memoizedState !== null, n && (a = e.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== i && (a.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), gr(e, e.updateQueue), je(e), null);
      case 4:
        return Ve(), t === null && df(e.stateNode.containerInfo), e.flags |= 67108864, je(e), null;
      case 10:
        return El(e.type), je(e), null;
      case 19:
        if (ec(e), a = e.memoizedState, a === null) return je(e), null;
        if (i = (e.flags & 128) !== 0, o = a.rendering, o === null)
          if (i) Ju(a, !1);
          else {
            if (bn !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (o = tr(t), o !== null) {
                  for (e.flags |= 128, Ju(a, !1), t = o.updateQueue, e.updateQueue = t, gr(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    dh(n, t), n = n.sibling;
                  return Fu(
                    e,
                    Fn.current & 1 | 2
                  ), ie && wl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ct() > Rr && (e.flags |= 128, i = !0, Ju(a, !1), e.lanes = 4194304);
          }
        else {
          if (!i)
            if (t = tr(o), t !== null) {
              if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, gr(e, t), Ju(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !ie)
                return je(e), null;
            } else
              2 * Ct() - a.renderingStartTime > Rr && n !== 536870912 && (e.flags |= 128, i = !0, Ju(a, !1), e.lanes = 4194304);
          a.isBackwards ? (o.sibling = e.child, e.child = o) : (t = a.last, t !== null ? t.sibling = o : e.child = o, a.last = o);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ct(), t.sibling = null, o = Fn.current, o = i ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ie ? Fu(e, o) : (n = o, At(jn, e), At(Fn, n), Wn === null && (Wn = e)), ie && wl(e, a.treeForkCount), t;
        }
        return je(e), null;
      case 22:
      case 23:
        return ya(e), Ps(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (je(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : je(e), n = e.updateQueue, n !== null && gr(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== n && (e.flags |= 2048), t !== null && he(xi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), El(Cn), je(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, je(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function $1(t, e) {
    switch (qs(e), e.tag) {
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
            throw Error(r(340));
          gi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ya(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          gi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return ec(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ve(), null;
      case 10:
        return El(e.type), null;
      case 22:
      case 23:
        return ya(e), Ps(), t !== null && he(xi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return El(Cn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function X0(t, e) {
    switch (qs(e), e.tag) {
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
        ec(e);
        break;
      case 10:
        El(e.type);
        break;
      case 22:
      case 23:
        ya(e), Ps(), t !== null && he(xi);
        break;
      case 24:
        El(Cn);
    }
  }
  function Wu(t, e) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var o = n.create, f = n.inst;
            a = o(), f.destroy = a;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (g) {
      Ce(e, e.return, g);
    }
  }
  function Kl(t, e, n) {
    try {
      var a = e.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var o = i.next;
        a = o;
        do {
          if ((a.tag & t) === t) {
            var f = a.inst, g = f.destroy;
            if (g !== void 0) {
              f.destroy = void 0, i = e;
              var E = n, _ = g;
              try {
                _();
              } catch (G) {
                Ce(
                  i,
                  E,
                  G
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (G) {
      Ce(e, e.return, G);
    }
  }
  function G0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        Oh(e, n);
      } catch (a) {
        Ce(t, t.return, a);
      }
    }
  }
  function Y0(t, e, n) {
    n.props = Mi(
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
            var i = t.stateNode, o = yl(t.memoizedProps, i);
            (i.ref === null || i.ref.name !== o) && (i.ref = Jm(o)), a = i.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new Ea(t);
              v(
                t.child,
                !1,
                Gy,
                f,
                void 0,
                void 0
              ), t.stateNode = f;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(a) : n.current = a;
      }
    } catch (g) {
      Ce(t, e, g);
    }
  }
  function Vn(t, e) {
    var n = t.ref, a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          Ce(t, e, i);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          Ce(t, e, i);
        }
      else n.current = null;
  }
  function vr(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        eg(
          t.stateNode,
          e[n]
        );
  }
  function j0(t) {
    for (var e = t.return; e !== null && (Nc(e) && eg(t.stateNode, e.stateNode), !_c(e)); )
      e = e.return;
  }
  function $u(t) {
    for (var e = t.return; e !== null && (Nc(e) && Yy(t.stateNode, e.stateNode), !_c(e)); )
      e = e.return;
  }
  function _c(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Nc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Dc(t) {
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
    } catch (i) {
      Ce(t, t.return, i);
    }
  }
  function Bc(t, e, n) {
    try {
      var a = t.stateNode;
      Ey(a, t.type, n, e), a[S] = e;
    } catch (i) {
      Ce(t, t.return, i);
    }
  }
  function F0(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ei(t.type) || t.tag === 4;
  }
  function Uc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || F0(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ei(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Lc(t, e, n, a) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(i), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = ve)), vr(t, a), qt = !0;
    else if (i !== 4 && (i === 27 && (vr(t, a), a = null, ei(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (Lc(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        Lc(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function pr(t, e, n, a) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? n.insertBefore(i, e) : n.appendChild(i), vr(t, a), qt = !0;
    else if (i !== 4 && (i === 27 && (vr(t, a), a = null, ei(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (pr(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        pr(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function V0(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var a = t.type, i = e.attributes; i.length; )
        e.removeAttributeNode(i[0]);
      Qn(e, a, n), e[b] = t, e[S] = n;
    } catch (o) {
      Ce(t, t.return, o);
    }
  }
  var yr = !1, ba = null;
  function Q0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yr = !0);
  }
  var nl = null;
  function Z0() {
    var t = nl;
    return nl = null, t;
  }
  var fa = 0;
  function $i(t, e, n, a, i) {
    return fa = 0, K0(
      t.child,
      e,
      n,
      a,
      i
    );
  }
  function K0(t, e, n, a, i) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var g = xf(f);
          a.push(g), g.view && (o = !0);
        } else
          o || xf(f).view && (o = !0);
        yr = !0, Zm(
          f,
          fa === 0 ? e : e + "_" + fa,
          n
        ), fa++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i || K0(
        t.child,
        e,
        n,
        a,
        i
      ) && (o = !0));
      t = t.sibling;
    }
    return o;
  }
  function al(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Km(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || al(
        t.child,
        e
      )), t = t.sibling;
  }
  function br(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (br(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(r(544));
          var n = e.name;
          e = bl(e.default, e.share), e !== "none" && ($i(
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
  function Hc(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, a = t.memoizedProps, i = yl(a, n), o = bl(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? $i(t, i, o, null, !1) ? (br(t), n.paired || e || iu(t, a.onEnter)) : al(t.child, !1) : br(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Hc(t, e), t = t.sibling;
    else br(t);
  }
  function kc(t) {
    if (ba !== null && ba.size !== 0) {
      var e = ba;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var i = e.get(a);
                if (i !== void 0) {
                  var o = bl(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && ($i(
                    t,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = t.stateNode, i.paired = o, o.paired = i, iu(t, n.onShare)) : al(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            kc(t);
          }
          t = t.sibling;
        }
    }
  }
  function qc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = yl(e, t.stateNode), a = ba !== null ? ba.get(n) : void 0, i = bl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      i !== "none" && ($i(t, n, i, null, !1) ? a !== void 0 ? (i = t.stateNode, a.paired = i, i.paired = a, ba.delete(n), iu(t, e.onShare)) : iu(t, e.onExit) : al(t.child, !1)), ba !== null && kc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        qc(t), t = t.sibling;
    else
      ba !== null && kc(t);
  }
  function J0(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = yl(e, t.stateNode);
        e = bl(e.default, e.update), t.flags &= -5, e !== "none" && $i(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && J0(t);
      t = t.sibling;
    }
  }
  function Xc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, al(t.child, !1));
          }
          Xc(t);
        }
        t = t.sibling;
      }
  }
  function xr(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, al(t.child, !1), Xc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        xr(t), t = t.sibling;
    else Xc(t);
  }
  function W0(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? al(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && W0(t), t = t.sibling;
  }
  function Gc(t, e, n, a, i, o, f) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var E = e.stateNode;
        if (o !== null && fa < o.length) {
          var _ = o[fa], G = xf(E);
          (_.view || G.view) && (g = !0);
          var $;
          if ($ = (t.flags & 4) === 0)
            if (G.clip) $ = !0;
            else {
              $ = _.rect;
              var C = G.rect;
              $ = $.y !== C.y || $.x !== C.x || $.height !== C.height || $.width !== C.width;
            }
          $ && (t.flags |= 4), G.abs ? G = !_.abs : (_ = _.rect, G = G.rect, G = _.height !== G.height || _.width !== G.width), G && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && Zm(
          E,
          fa === 0 ? n : n + "_" + fa,
          i
        ), g && (t.flags & 4) !== 0 || (nl === null && (nl = []), nl.push(
          E,
          fa === 0 ? a : a + "_" + fa,
          e.memoizedProps
        )), fa++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Gc(
        t,
        e.child,
        n,
        a,
        i,
        o,
        f
      ) && (g = !0));
      e = e.sibling;
    }
    return g;
  }
  function $0(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, a = t.stateNode, i = yl(n, a), o = bl(n.default, n.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        fa = 0, i = Gc(
          a,
          g,
          i,
          i,
          o,
          f,
          !1
        ), (t.flags & 4) !== 0 && i && iu(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && $0(t);
      t = t.sibling;
    }
  }
  var qn = !1, Te = !1, ll = !1, Yc = !1, I0 = typeof WeakSet == "function" ? WeakSet : Set, Xn = null, il = !1, Iu = !1, wr = !1, jc = !1;
  function I1(t, e, n) {
    if (t = t.containerInfo, gf = gu, t = nh(t), zs(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var i = a.getSelection && a.getSelection();
          if (i && i.rangeCount !== 0) {
            a = i.anchorNode;
            var o = i.anchorOffset, f = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break t;
            }
            var g = 0, E = -1, _ = -1, G = 0, $ = 0, C = t, k = null;
            e: for (; ; ) {
              for (var pt; C !== a || o !== 0 && C.nodeType !== 3 || (E = g + o), C !== f || i !== 0 && C.nodeType !== 3 || (_ = g + i), C.nodeType === 3 && (g += C.nodeValue.length), (pt = C.firstChild) !== null; )
                k = C, C = pt;
              for (; ; ) {
                if (C === t) break e;
                if (k === a && ++G === o && (E = g), k === f && ++$ === i && (_ = g), (pt = C.nextSibling) !== null) break;
                C = k, k = C.parentNode;
              }
              C = pt;
            }
            a = E === -1 || _ === -1 ? null : { start: E, end: _ };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (vf = { focusedElem: t, selectionRange: a }, gu = !1, n = (n & 335544064) === n, Xn = e, e = n ? 9270 : 1024; Xn !== null; ) {
      if (t = Xn, n && (a = t.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && qc(a[o]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && Q0(t), Sr(n);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && qc(a), Sr(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && Q0(t), Sr(n);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Xn = a) : (n && J0(t), Sr(n));
      }
    }
    ba = null;
  }
  function Sr(t) {
    for (; Xn !== null; ) {
      var e = Xn, n = t, a = e.alternate, i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && a !== null) {
            n = void 0, i = a.memoizedProps, a = a.memoizedState;
            var o = e.stateNode;
            try {
              var f = Mi(
                e.type,
                i
              );
              n = o.getSnapshotBeforeUpdate(
                f,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (g) {
              Ce(e, e.return, g);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, n = a.nodeType, n === 9)
              Ef(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ef(a);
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
          ), i = e.memoizedProps, i = bl(i.default, i.update), i !== "none" && $i(
            a,
            n,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(r(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Xn = a;
        break;
      }
      Xn = e.return;
    }
  }
  function P0(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ul(t, n), a & 4 && Wu(5, n);
        break;
      case 1:
        if (ul(t, n), a & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              Ce(n, n.return, f);
            }
          else {
            var i = Mi(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                i,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Ce(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && G0(n), a & 512 && el(n, n.return);
        break;
      case 3:
        if (ul(t, n), a & 64 && (t = n.updateQueue, t !== null)) {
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
            Oh(t, e);
          } catch (f) {
            Ce(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && V0(n);
      case 26:
      case 5:
        ul(t, n), e === null && a & 4 && Dc(n), a & 512 && el(n, n.return);
        break;
      case 12:
        ul(t, n);
        break;
      case 31:
        ul(t, n), a & 4 && am(t, n);
        break;
      case 13:
        ul(t, n), a & 4 && lm(t, n), a & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = cy.bind(
          null,
          n
        ), Vy(t, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || qn, !a) {
          var o = e !== null && e.memoizedState !== null || Te;
          e = qn, i = Te, qn = a, (Te = o) && !i ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Qa(
            t,
            n,
            a
          )) : ul(t, n), qn = e, Te = i;
        }
        break;
      case 30:
        ul(t, n), a & 512 && el(n, n.return);
        break;
      case 7:
        a & 512 && el(n, n.return);
      default:
        ul(t, n);
    }
  }
  function Fc(t, e) {
    for (t = t.child; t !== null; )
      tm(t, e), t = t.sibling;
  }
  function tm(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var i = t.stateNode, o = t.memoizedProps.style, f = o != null && o.hasOwnProperty("display") ? o.display : null;
            i.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (E) {
          Ce(t, t.return, E);
        }
        Vc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, qt = !0;
        } catch (E) {
          Ce(t, t.return, E);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? Qm(g, !0) : Qm(t.stateNode, !1);
        } catch (E) {
          Ce(t, t.return, E);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Fc(t, e);
        break;
      default:
        Fc(t, e);
    }
  }
  function Vc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, a = e;
          switch (n.tag) {
            case 4:
              tm(n, a);
              break t;
            case 22:
              n.memoizedState === null && Vc(n, a);
              break t;
            default:
              Vc(n, a);
          }
        }
        t = t.sibling;
      }
  }
  function em(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, em(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ct(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var rn = null, da = !1;
  function Fa(t, e, n) {
    for (n = n.child; n !== null; )
      nm(t, e, n), n = n.sibling;
  }
  function nm(t, e, n) {
    if (Ie && typeof Ie.onCommitFiberUnmount == "function")
      try {
        Ie.onCommitFiberUnmount($e, n);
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
        Te || Vn(n, e), $u(n);
        var a = rn, i = da;
        ei(n.type) && (rn = n.stateNode, da = !1), Fa(
          t,
          e,
          n
        ), ug(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), rn = a, da = i;
        break;
      case 5:
        Te || Vn(n, e), $u(n);
      case 6:
        if (n.tag === 6 && $u(n), a = rn, i = da, rn = null, Fa(
          t,
          e,
          n
        ), rn = a, da = i, rn !== null)
          if (da)
            try {
              (rn.nodeType === 9 ? rn.body : rn.nodeName === "HTML" ? rn.ownerDocument.body : rn).removeChild(n.stateNode), qt = !0;
            } catch (o) {
              Ce(
                n,
                e,
                o
              );
            }
          else
            try {
              rn.removeChild(n.stateNode), qt = !0;
            } catch (o) {
              Ce(
                n,
                e,
                o
              );
            }
        break;
      case 18:
        rn !== null && (da ? (t = rn, Vm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), vu(t)) : Vm(rn, n.stateNode));
        break;
      case 4:
        a = rn, i = da, rn = n.stateNode.containerInfo, da = !0, Fa(
          t,
          e,
          n
        ), rn = a, da = i;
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
        Te || (Vn(n, e), a = n.stateNode, typeof a.componentWillUnmount == "function" && Y0(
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
  function am(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        vu(t);
      } catch (n) {
        Ce(e, e.return, n);
      }
    }
  }
  function lm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        vu(t);
      } catch (n) {
        Ce(e, e.return, n);
      }
  }
  function P1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new I0()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new I0()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function Er(t, e) {
    var n = P1(t);
    e.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var i = fy.bind(null, t, a);
        a.then(i, i);
      }
    });
  }
  function oa(t, e, n) {
    var a = e.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var o = a[i], f = t, g = e, E = g;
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
        if (rn === null) throw Error(r(160));
        nm(f, g, o), rn = null, da = !1, f = o.alternate, f !== null && (f.return = null), o.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        im(e, t, n), e = e.sibling;
  }
  var Va = null;
  function im(t, e, n) {
    var a = t.alternate, i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var f = a[o];
            f.ref.impl = f.nextImpl;
          }
        oa(e, t, n), ra(t), i & 4 && (Kl(3, t, t.return), Wu(3, t), Kl(5, t, t.return));
        break;
      case 1:
        oa(e, t, n), ra(t), i & 512 && (Te || a === null || Vn(a, a.return)), i & 64 && qn && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (o = Va, oa(e, t, n), ra(t), i & 512 && (Te || a === null || Vn(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, n = t.memoizedState, a === null)
            if (n === null)
              if (t.stateNode === null)
                if (qn)
                  t.stateNode = Ym(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, i = o.ownerDocument || o;
                    e: switch (e) {
                      case "title":
                        a = i.getElementsByTagName("title")[0], (!a || a[et] || a[b] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(e), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), Qn(a, e, n), a[b] = t, Ft(a), e = a;
                        break t;
                      case "link":
                        if (o = dg(
                          "link",
                          "href",
                          i
                        ).get(e + (n.href || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(f, 1);
                              break e;
                            }
                        }
                        a = i.createElement(e), Qn(a, e, n), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = dg(
                          "meta",
                          "content",
                          i
                        ).get(e + (n.content || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(f, 1);
                              break e;
                            }
                        }
                        a = i.createElement(e), Qn(a, e, n), i.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[b] = t, Ft(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                qn || Of(o, t.type, t.stateNode);
            else
              t.stateNode = fg(
                o,
                n,
                t.memoizedProps
              );
          else
            i !== n ? (i === null ? (e = a.stateNode, e === null || Te || e.parentNode.removeChild(e)) : i.count--, n === null ? qn || Of(o, t.type, t.stateNode) : fg(o, n, t.memoizedProps)) : n === null && t.stateNode !== null && Bc(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        oa(e, t, n), ra(t), i & 512 && (Te || a === null || Vn(a, a.return)), a !== null && i & 4 && Bc(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = ll, ll = !1, oa(e, t, n), ll = o, ra(t), i & 512 && (Te || a === null || Vn(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Xa(e, ""), qt = !0;
          } catch (G) {
            Ce(t, t.return, G);
          }
        }
        i & 4 && t.stateNode != null && (e = t.memoizedProps, Bc(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), i & 1024 && (Yc = !0);
        break;
      case 6:
        if (oa(e, t, n), ra(t), i & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, qt = !0;
          } catch (G) {
            Ce(t, t.return, G);
          }
        }
        break;
      case 3:
        if (qt = !1, kr = null, o = Va, Va = oo(e.containerInfo), oa(e, t, n), Va = o, ra(t), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vu(e.containerInfo);
          } catch (G) {
            Ce(t, t.return, G);
          }
        Yc && (Yc = !1, um(t)), qt = !1;
        break;
      case 4:
        i = ll, ll = qn, a = Sn(), o = Va, Va = oo(
          t.stateNode.containerInfo
        ), oa(e, t, n), ra(t), Va = o, qt && Iu && (wr = !0), qt = a, ll = i;
        break;
      case 12:
        oa(e, t, n), ra(t);
        break;
      case 31:
        oa(e, t, n), ra(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Er(t, e)));
        break;
      case 13:
        oa(e, t, n), ra(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ar = Ct()), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Er(t, e)));
        break;
      case 22:
        o = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = qn, E = Te, _ = ll;
        qn = g || o, ll = _ || o, Te = E || f, oa(e, t, n), Te = E, ll = _, qn = g, ra(t), i & 8192 && (e = t.stateNode, e._visibility = o ? e._visibility & -2 : e._visibility | 1, !o || a === null || f || qn || Te || (e = f || Te, n = qn, a = Te, qn = o || qn, Te = e, Jl(t, 2), qn = n, Te = a), !o && ll || Fc(t, o)), i & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, Er(t, n))));
        break;
      case 19:
        oa(e, t, n), ra(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Er(t, e)));
        break;
      case 30:
        i & 512 && (Te || a === null || Vn(a, a.return)), i = Sn(), o = Iu, f = (n & 335544064) === n, g = t.memoizedProps, Iu = f && bl(
          g.default,
          g.update
        ) !== "none", oa(e, t, n), ra(t), f && a !== null && qt && (t.flags |= 4), Iu = o, qt = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Te || a === null || Vn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        oa(e, t, n), ra(t);
    }
  }
  function ra(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if (F0(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var i = t.return; i !== null; ) {
          if (Nc(i)) {
            var o = i.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (_c(i)) break;
          i = i.return;
        }
        var f = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var g = n.stateNode, E = Uc(t);
            pr(
              t,
              E,
              g,
              f
            );
            break;
          case 5:
            var _ = n.stateNode;
            n.flags & 32 && (Xa(_, ""), n.flags &= -33);
            var G = Uc(t);
            pr(
              t,
              G,
              _,
              f
            );
            break;
          case 3:
          case 4:
            var $ = n.stateNode.containerInfo, C = Uc(t);
            Lc(
              t,
              C,
              $,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (k) {
        Ce(t, t.return, k);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function um(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        um(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, gu = !0, e.reset(), gu = !1), t = t.sibling;
      }
  }
  function Ii(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        om(e, t), e = e.sibling;
    else $0(e);
  }
  function om(t, e) {
    var n = t.alternate;
    if (n === null) Hc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (jc = il = !1, Z0(), Ii(e, t), !il && !wr) {
            if (t = nl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                n = t[a];
                var i = t[a + 1];
                Km(n, t[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + i + ")"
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
            )), jc = !0;
          }
          nl = null;
          break;
        case 5:
          Ii(e, t);
          break;
        case 4:
          a = il, il = !1, Ii(e, t), il && (wr = !0), il = a;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Hc(t, !1) : Ii(e, t));
          break;
        case 30:
          a = il, i = Z0(), il = !1, Ii(e, t), il && (t.flags |= 4);
          var o = t.memoizedProps, f = t.stateNode;
          e = yl(o, f), f = yl(n.memoizedProps, f);
          var g = bl(o.default, o.update);
          g === "none" ? e = !1 : (o = n.memoizedState, n.memoizedState = null, n = t.child, fa = 0, e = Gc(
            t,
            n,
            e,
            f,
            g,
            o,
            !0
          ), fa !== (o === null ? 0 : o.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (iu(
            t,
            t.memoizedProps.onUpdate
          ), nl = i) : i !== null && (i.push.apply(i, nl), nl = i), il = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ii(e, t);
      }
  }
  function ul(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        P0(t, e.alternate, e), e = e.sibling;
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
          var i = n.stateNode;
          typeof i.componentWillUnmount == "function" && Y0(
            n,
            n.return,
            i
          ), Jl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && ug(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Vn(n, n.return), n.tag !== 5 && n.tag !== 27 || $u(n), Jl(
            n,
            a
          );
          break;
        case 6:
          $u(n);
          break;
        case 26:
          Vn(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Te || i.parentNode.removeChild(i), Jl(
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
      var a = e.alternate, i = t, o = e, f = o.flags, g = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Qa(
            i,
            o,
            n
          ), Wu(4, o);
          break;
        case 1:
          if (Qa(
            i,
            o,
            n
          ), a = o, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (G) {
              Ce(a, a.return, G);
            }
          if (a = o, i = a.updateQueue, i !== null) {
            var E = a.stateNode;
            try {
              var _ = i.shared.hiddenCallbacks;
              if (_ !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < _.length; i++)
                  zh(_[i], E);
            } catch (G) {
              Ce(a, a.return, G);
            }
          }
          g && f & 64 && G0(o), el(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && V0(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || j0(o), Qa(
            i,
            o,
            n
          ), g && a === null && f & 4 && Dc(o), el(o, o.return);
          break;
        case 6:
          j0(o);
          break;
        case 26:
          E = o.stateNode, o.memoizedState !== null || E === null || qn || Of(
            oo(E.ownerDocument),
            o.type,
            E
          ), Qa(
            i,
            o,
            n
          ), g && a === null && f & 4 && Dc(o), el(o, o.return);
          break;
        case 12:
          Qa(
            i,
            o,
            n
          );
          break;
        case 31:
          Qa(
            i,
            o,
            n
          ), g && f & 4 && am(i, o);
          break;
        case 13:
          Qa(
            i,
            o,
            n
          ), g && f & 4 && lm(i, o);
          break;
        case 22:
          o.memoizedState === null && Qa(
            i,
            o,
            n
          ), el(o, o.return);
          break;
        case 30:
          Qa(
            i,
            o,
            n
          ), el(o, o.return);
          break;
        case 7:
          el(o, o.return);
        default:
          Qa(
            i,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Qc(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && Hu(n));
  }
  function Zc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Hu(t));
  }
  function Da(t, e, n, a) {
    var i = (n & 335544064) === n;
    if (e.subtreeFlags & (i ? 10262 : 10256))
      for (e = e.child; e !== null; )
        rm(
          t,
          e,
          n,
          a
        ), e = e.sibling;
    else i && W0(e);
  }
  function rm(t, e, n, a) {
    var i = (n & 335544064) === n;
    i && e.alternate === null && e.return !== null && e.return.alternate !== null && xr(e);
    var o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Da(
          t,
          e,
          n,
          a
        ), o & 2048 && Wu(9, e);
        break;
      case 1:
        Da(
          t,
          e,
          n,
          a
        );
        break;
      case 3:
        Da(
          t,
          e,
          n,
          a
        ), i && jc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), o & 2048 && (o = null, e.alternate !== null && (o = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== o && (e.refCount++, o != null && Hu(o)));
        break;
      case 12:
        if (o & 2048) {
          Da(
            t,
            e,
            n,
            a
          ), o = e.stateNode;
          try {
            var f = e.memoizedProps, g = f.id, E = f.onPostCommit;
            typeof E == "function" && E(
              g,
              e.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (_) {
            Ce(e, e.return, _);
          }
        } else
          Da(
            t,
            e,
            n,
            a
          );
        break;
      case 31:
        Da(
          t,
          e,
          n,
          a
        );
        break;
      case 13:
        Da(
          t,
          e,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, g = e.alternate, e.memoizedState !== null ? (i && g !== null && g.memoizedState === null && xr(g), f._visibility & 2 ? Da(
          t,
          e,
          n,
          a
        ) : Pu(
          t,
          e
        )) : (i && g !== null && g.memoizedState !== null && xr(e), f._visibility & 2 ? Da(
          t,
          e,
          n,
          a
        ) : (f._visibility |= 2, Pi(
          t,
          e,
          n,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && Qc(g, e);
        break;
      case 24:
        Da(
          t,
          e,
          n,
          a
        ), o & 2048 && Zc(e.alternate, e);
        break;
      case 30:
        i && (o = e.alternate, o !== null && (al(o.child, !0), al(e.child, !0))), Da(
          t,
          e,
          n,
          a
        );
        break;
      default:
        Da(
          t,
          e,
          n,
          a
        );
    }
  }
  function Pi(t, e, n, a, i) {
    for (i = i && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var o = t, f = e, g = n, E = a, _ = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Pi(
            o,
            f,
            g,
            E,
            i
          ), Wu(8, f);
          break;
        case 23:
          break;
        case 22:
          var G = f.stateNode;
          f.memoizedState !== null ? G._visibility & 2 ? Pi(
            o,
            f,
            g,
            E,
            i
          ) : Pu(
            o,
            f
          ) : (G._visibility |= 2, Pi(
            o,
            f,
            g,
            E,
            i
          )), i && _ & 2048 && Qc(
            f.alternate,
            f
          );
          break;
        case 24:
          Pi(
            o,
            f,
            g,
            E,
            i
          ), i && _ & 2048 && Zc(f.alternate, f);
          break;
        default:
          Pi(
            o,
            f,
            g,
            E,
            i
          );
      }
      e = e.sibling;
    }
  }
  function Pu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, a = e, i = a.flags;
        switch (a.tag) {
          case 22:
            Pu(n, a), i & 2048 && Qc(
              a.alternate,
              a
            );
            break;
          case 24:
            Pu(n, a), i & 2048 && Zc(a.alternate, a);
            break;
          default:
            Pu(n, a);
        }
        e = e.sibling;
      }
  }
  var Ai = 8192;
  function Ri(t, e, n) {
    if (t.subtreeFlags & Ai)
      for (t = t.child; t !== null; )
        sm(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function sm(t, e, n) {
    switch (t.tag) {
      case 26:
        Ri(
          t,
          e,
          n
        ), t.flags & Ai && (t.memoizedState !== null ? ib(
          n,
          Va,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && vg(n, t)));
        break;
      case 5:
        Ri(
          t,
          e,
          n
        ), t.flags & Ai && (t = t.stateNode, (e & 335544128) === e && vg(n, t));
        break;
      case 3:
      case 4:
        var a = Va;
        Va = oo(t.stateNode.containerInfo), Ri(
          t,
          e,
          n
        ), Va = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ai, Ai = 16777216, Ri(
          t,
          e,
          n
        ), Ai = a) : Ri(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Ai) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var i = t.stateNode;
          i.paired = null, ba === null && (ba = /* @__PURE__ */ new Map()), ba.set(a, i);
        }
        Ri(
          t,
          e,
          n
        );
        break;
      default:
        Ri(
          t,
          e,
          n
        );
    }
  }
  function cm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function to(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          Xn = a, dm(
            a,
            t
          );
        }
      cm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        fm(t), t = t.sibling;
  }
  function fm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        to(t), t.flags & 2048 && Kl(9, t, t.return);
        break;
      case 3:
        to(t);
        break;
      case 12:
        to(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Tr(t)) : to(t);
        break;
      default:
        to(t);
    }
  }
  function Tr(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          Xn = a, dm(
            a,
            t
          );
        }
      cm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Kl(8, e, e.return), Tr(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, Tr(e));
          break;
        default:
          Tr(e);
      }
      t = t.sibling;
    }
  }
  function dm(t, e) {
    for (; Xn !== null; ) {
      var n = Xn;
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
          Hu(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Xn = a;
      else
        t: for (n = t; Xn !== null; ) {
          a = Xn;
          var i = a.sibling, o = a.return;
          if (em(a), a === n) {
            Xn = null;
            break t;
          }
          if (i !== null) {
            i.return = o, Xn = i;
            break t;
          }
          Xn = o;
        }
    }
  }
  var ty = {
    getCacheForType: function(t) {
      var e = Yn(Cn), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return Yn(Cn).controller.signal;
    }
  }, ey = typeof WeakMap == "function" ? WeakMap : Map, Se = 0, qe = null, oe = null, ce = 0, Re = 0, xa = null, Wl = !1, tu = !1, Kc = !1, Cl = 0, bn = 0, $l = 0, Ci = 0, Mr = 0, wa = 0, eu = 0, eo = null, ha = null, Jc = !1, Ar = 0, hm = 0, Rr = 1 / 0, Cr = null, Il = null, hn = 0, Za = null, zi = null, ol = 0, Wc = 0, $c = null, mm = null, nu = null, au = null, lu = null, no = 0, zr = null;
  function Sa() {
    return (Se & 2) !== 0 && ce !== 0 ? ce & -ce : it.T !== null ? rf() : ml();
  }
  function gm() {
    if (wa === 0)
      if ((ce & 536870912) === 0 || ie) {
        var t = An;
        An <<= 1, (An & 3932160) === 0 && (An = 262144), wa = t;
      } else wa = 536870912;
    return t = jn.current, t !== null && (t.flags |= 32), wa;
  }
  function iu(t, e) {
    if (e != null) {
      var n = t.stateNode, a = n.ref;
      a === null && (a = n.ref = Jm(
        yl(t.memoizedProps, n)
      )), au === null && (au = []), au.push(e.bind(null, a));
    }
  }
  function ma(t, e, n) {
    (t === qe && (Re === 2 || Re === 9) || t.cancelPendingCommit !== null) && (uu(t, 0), Pl(
      t,
      ce,
      wa,
      !1
    )), vn(t, n), ((Se & 2) === 0 || t !== qe) && (t === qe && ((Se & 2) === 0 && (Ci |= n), bn === 4 && Pl(
      t,
      ce,
      wa,
      !1
    )), rl(t));
  }
  function vm(t, e, n) {
    if ((Se & 6) !== 0) throw Error(r(327));
    var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || wn(t, e), i = a ? ly(t, e) : Pc(t, e, !0), o = a;
    do {
      if (i === 0) {
        tu && !a && Pl(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, o && !ny(n)) {
          i = Pc(t, e, !1), o = !1;
          continue;
        }
        if (i === 2) {
          if (o = e, t.errorRecoveryDisabledLanes & o)
            var f = 0;
          else
            f = t.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            e = f;
            t: {
              var g = t;
              i = eo;
              var E = g.current.memoizedState.isDehydrated;
              if (E && (uu(g, f).flags |= 256), f = Pc(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (Kc && !E) {
                  g.errorRecoveryDisabledLanes |= o, Ci |= o, i = 4;
                  break t;
                }
                o = ha, ha = i, o !== null && (ha === null ? ha = o : ha.push.apply(
                  ha,
                  o
                ));
              }
              i = f;
            }
            if (o = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          uu(t, 0), Pl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, o = i, o) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Pl(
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
              throw Error(r(329));
          }
          if ((e & 62914560) === e && (i = Ar + 300 - Ct(), 10 < i)) {
            if (Pl(
              a,
              e,
              wa,
              !Wl
            ), na(a, 0, !0) !== 0) break t;
            ol = e, a.timeoutHandle = bf(
              pm.bind(
                null,
                a,
                n,
                ha,
                Cr,
                Jc,
                e,
                wa,
                Ci,
                eu,
                Wl,
                o,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break t;
          }
          pm(
            a,
            n,
            ha,
            Cr,
            Jc,
            e,
            wa,
            Ci,
            eu,
            Wl,
            o,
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
  function pm(t, e, n, a, i, o, f, g, E, _, G, $, C, k) {
    t.timeoutHandle = -1;
    var pt = e.subtreeFlags, Rt = (o & 335544064) === o;
    if ($ = null, (Rt || pt & 8192 || (pt & 16785408) === 16785408) && ($ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ve
    }, ba = null, sm(
      e,
      o,
      $
    ), Rt && (pt = $, Rt = t.containerInfo, Rt = (Rt.nodeType === 9 ? Rt : Rt.ownerDocument).__reactViewTransition, Rt != null && (pt.count++, pt.waitingForViewTransition = !0, pt = co.bind(pt), Rt.finished.then(pt, pt))), pt = (o & 62914560) === o ? Ar - Ct() : (o & 4194048) === o ? hm - Ct() : 0, pt = ub(
      $,
      pt
    ), pt !== null)) {
      ol = o, t.cancelPendingCommit = pt(
        Mm.bind(
          null,
          t,
          e,
          o,
          n,
          a,
          i,
          f,
          g,
          E,
          _,
          G,
          $,
          null,
          C,
          k
        )
      ), Pl(t, o, f, !_);
      return;
    }
    Mm(
      t,
      e,
      o,
      n,
      a,
      i,
      f,
      g,
      E,
      _,
      G,
      $
    );
  }
  function ny(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var i = n[a], o = i.getSnapshot;
          i = i.value;
          try {
            if (!pa(o(), i)) return !1;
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
  function Pl(t, e, n, a) {
    e = Aa(t, e), e &= ~Mr, e &= ~Ci, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var i = e; 0 < i; ) {
      var o = 31 - jt(i), f = 1 << o;
      a[o] = -1, i &= ~f;
    }
    n !== 0 && se(t, n, e);
  }
  function Or() {
    return (Se & 6) === 0 ? (ao(0), !1) : !0;
  }
  function Ic() {
    if (oe !== null) {
      if (Re === 0)
        var t = oe.return;
      else
        t = oe, Sl = vi = null, uc(t), Qi = null, Xu = 0, t = oe;
      for (; t !== null; )
        X0(t.alternate, t), t = t.return;
      oe = null;
    }
  }
  function uu(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, Ay(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), ol = 0, Ic(), qe = t, oe = n = xl(t.current, null), ce = e, Re = 0, xa = null, Wl = !1, tu = wn(t, e), Kc = !1, eu = wa = Mr = Ci = $l = bn = 0, ha = eo = null, Jc = !1, Cl = Aa(t, e), ko(), n;
  }
  function ym(t, e) {
    te = null, it.H = sr, e === Vi || e === Jo ? (e = Mh(), Re = 3) : e === Zs ? (e = Mh(), Re = 4) : Re = e === wc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, xa = e, oe === null && (bn = 1, cr(
      t,
      za(e, t.current)
    ));
  }
  function bm() {
    var t = jn.current;
    return t === null ? !0 : (ce & 4194048) === ce ? Wn === null : (ce & 62914560) === ce || (ce & 536870912) !== 0 ? t === Wn : !1;
  }
  function xm() {
    var t = it.H;
    return it.H = sr, t === null ? sr : t;
  }
  function wm() {
    var t = it.A;
    return it.A = ty, t;
  }
  function _r() {
    bn = 4, Wl || (ce & 4194048) !== ce && jn.current !== null || (tu = !0), ($l & 134217727) === 0 && (Ci & 134217727) === 0 || qe === null || Pl(
      qe,
      ce,
      wa,
      !1
    );
  }
  function Pc(t, e, n) {
    var a = Se;
    Se |= 2;
    var i = xm(), o = wm();
    (qe !== t || ce !== e) && (Cr = null, uu(t, e)), e = !1;
    var f = bn;
    t: do
      try {
        if (Re !== 0 && oe !== null) {
          var g = oe, E = xa;
          switch (Re) {
            case 8:
              Ic(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              jn.current === null && (e = !0);
              var _ = Re;
              if (Re = 0, xa = null, ou(t, g, E, _), n && tu) {
                f = 0;
                break t;
              }
              break;
            default:
              _ = Re, Re = 0, xa = null, ou(t, g, E, _);
          }
        }
        ay(), f = bn;
        break;
      } catch (G) {
        ym(t, G);
      }
    while (!0);
    return e && t.shellSuspendCounter++, Sl = vi = null, Se = a, it.H = i, it.A = o, oe === null && (qe = null, ce = 0, ko()), f;
  }
  function ay() {
    for (; oe !== null; ) Sm(oe);
  }
  function ly(t, e) {
    var n = Se;
    Se |= 2;
    var a = xm(), i = wm();
    qe !== t || ce !== e ? (Cr = null, Rr = Ct() + 500, uu(t, e)) : tu = wn(
      t,
      e
    );
    t: do
      try {
        if (Re !== 0 && oe !== null) {
          e = oe;
          var o = xa;
          e: switch (Re) {
            case 1:
              Re = 0, xa = null, ou(t, e, o, 1);
              break;
            case 2:
            case 9:
              if (Eh(o)) {
                Re = 0, xa = null, Em(e);
                break;
              }
              e = function() {
                Re !== 2 && Re !== 9 || qe !== t || (Re = 7), rl(t);
              }, o.then(e, e);
              break t;
            case 3:
              Re = 7;
              break t;
            case 4:
              Re = 5;
              break t;
            case 7:
              Eh(o) ? (Re = 0, xa = null, Em(e)) : (Re = 0, xa = null, ou(t, e, o, 7));
              break;
            case 5:
              var f = null;
              switch (oe.tag) {
                case 26:
                  f = oe.memoizedState;
                case 5:
                case 27:
                  var g = oe;
                  if (f ? mg(f) : g.stateNode.complete) {
                    Re = 0, xa = null;
                    var E = g.sibling;
                    if (E !== null) oe = E;
                    else {
                      var _ = g.return;
                      _ !== null ? (oe = _, Nr(_)) : oe = null;
                    }
                    break e;
                  }
              }
              Re = 0, xa = null, ou(t, e, o, 5);
              break;
            case 6:
              Re = 0, xa = null, ou(t, e, o, 6);
              break;
            case 8:
              Ic(), bn = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        iy();
        break;
      } catch (G) {
        ym(t, G);
      }
    while (!0);
    return Sl = vi = null, it.H = a, it.A = i, Se = n, oe !== null ? 0 : (qe = null, ce = 0, ko(), bn);
  }
  function iy() {
    for (; oe !== null && !Ma(); )
      Sm(oe);
  }
  function Sm(t) {
    var e = k0(t.alternate, t, Cl);
    t.memoizedProps = t.pendingProps, e === null ? Nr(t) : oe = e;
  }
  function Em(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = _0(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ce
        );
        break;
      case 11:
        e = _0(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ce
        );
        break;
      case 5:
        uc(e);
        var a = e;
        a === kn && (ie ? (Fo(a), a.tag === 5 && a.stateNode != null && (Ye = a.stateNode)) : (Fo(a), ie = !0));
      default:
        X0(n, e), e = oe = dh(e, Cl), e = k0(n, e, Cl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Nr(t) : oe = e;
  }
  function ou(t, e, n, a) {
    Sl = vi = null, uc(e), Qi = null, Xu = 0;
    var i = e.return;
    try {
      if (Q1(
        t,
        i,
        e,
        n,
        ce
      )) {
        bn = 1, cr(
          t,
          za(n, t.current)
        ), oe = null;
        return;
      }
    } catch (o) {
      if (i !== null) throw oe = i, o;
      bn = 1, cr(
        t,
        za(n, t.current)
      ), oe = null;
      return;
    }
    e.flags & 32768 ? (ie || a === 1 ? t = !0 : tu || (ce & 536870912) !== 0 ? t = !1 : (Wl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = jn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Tm(e, t)) : Nr(e);
  }
  function Nr(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Tm(
          e,
          Wl
        );
        return;
      }
      t = e.return;
      var n = W1(
        e.alternate,
        e,
        Cl
      );
      if (n !== null) {
        oe = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        oe = e;
        return;
      }
      oe = e = t;
    } while (e !== null);
    bn === 0 && (bn = 5);
  }
  function Tm(t, e) {
    do {
      var n = $1(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, oe = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        oe = t;
        return;
      }
      oe = t = n;
    } while (t !== null);
    bn = 6, oe = null;
  }
  function Mm(t, e, n, a, i, o, f, g, E, _, G, $) {
    t.cancelPendingCommit = null;
    do
      Dr();
    while (hn !== 0);
    if ((Se & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === qe && (oe = qe = null, ce = 0), zi = e, Za = t, ol = n, $c = i, mm = a, uy(
        t,
        e,
        n,
        f,
        g,
        E,
        $
      );
    }
  }
  function uy(t, e, n, a, i, o, f) {
    var g = e.lanes | e.childLanes;
    if (Wc = g, g |= Bs, hl(
      t,
      n,
      g,
      a,
      i,
      o
    ), au = null, (n & 335544064) === n ? (lu = B1(t), a = 10262) : (lu = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, dy(ue, function() {
      return af(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yr = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = it.T, it.T = null, i = St.p, St.p = 2, o = Se, Se |= 4;
      try {
        I1(t, e, n);
      } finally {
        Se = o, St.p = i, it.T = a;
      }
    }
    hn = 1, yr ? nu = Ny(
      f,
      t.containerInfo,
      lu,
      tf,
      ef,
      ry,
      nf,
      af,
      oy
    ) : (tf(), ef(), nf());
  }
  function oy(t) {
    if (hn !== 0) {
      var e = Za.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function ry() {
    hn === 3 && (hn = 0, om(zi, Za), hn = 4);
  }
  function tf() {
    if (hn === 1) {
      hn = 0;
      var t = Za, e = zi, n = ol, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = it.T, it.T = null;
        var i = St.p;
        St.p = 2;
        var o = Se;
        Se |= 4;
        try {
          Iu = wr = !1, im(e, t, n), n = vf;
          var f = nh(t.containerInfo), g = n.focusedElem, E = n.selectionRange;
          if (f !== g && g && g.ownerDocument && eh(
            g.ownerDocument.documentElement,
            g
          )) {
            if (E !== null && zs(g)) {
              var _ = E.start, G = E.end;
              if (G === void 0 && (G = _), "selectionStart" in g)
                g.selectionStart = _, g.selectionEnd = Math.min(
                  G,
                  g.value.length
                );
              else {
                var $ = g.ownerDocument || document, C = $ && $.defaultView || window;
                if (C.getSelection) {
                  var k = C.getSelection(), pt = g.textContent.length, Rt = Math.min(E.start, pt), ee = E.end === void 0 ? Rt : Math.min(E.end, pt);
                  !k.extend && Rt > ee && (f = ee, ee = Rt, Rt = f);
                  var O = th(
                    g,
                    Rt
                  ), A = th(
                    g,
                    ee
                  );
                  if (O && A && (k.rangeCount !== 1 || k.anchorNode !== O.node || k.anchorOffset !== O.offset || k.focusNode !== A.node || k.focusOffset !== A.offset)) {
                    var U = $.createRange();
                    U.setStart(O.node, O.offset), k.removeAllRanges(), Rt > ee ? (k.addRange(U), k.extend(A.node, A.offset)) : (U.setEnd(A.node, A.offset), k.addRange(U));
                  }
                }
              }
            }
            for ($ = [], k = g; k = k.parentNode; )
              k.nodeType === 1 && $.push({
                element: k,
                left: k.scrollLeft,
                top: k.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < $.length; g++) {
              var W = $[g];
              W.element.scrollLeft = W.left, W.element.scrollTop = W.top;
            }
          }
          gu = !!gf, vf = gf = null;
        } finally {
          Se = o, St.p = i, it.T = a;
        }
      }
      t.current = e, hn = 2;
    }
  }
  function ef() {
    if (hn === 2) {
      hn = 0;
      var t = Za, e = zi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = it.T, it.T = null;
        var a = St.p;
        St.p = 2;
        var i = Se;
        Se |= 4;
        try {
          P0(t, e.alternate, e);
        } finally {
          Se = i, St.p = a, it.T = n;
        }
      }
      hn = 3;
    }
  }
  function nf() {
    if (hn === 4 || hn === 3) {
      hn = 0;
      var t = nu;
      nu = null, at();
      var e = Za, n = zi, a = ol, i = mm, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? hn = 5 : (hn = 0, zi = Za = null, Am(e, e.pendingLanes)), o = e.pendingLanes, o === 0 && (Il = null), Dl(a), n = n.stateNode, Ie && typeof Ie.onCommitFiberRoot == "function")
        try {
          Ie.onCommitFiberRoot(
            $e,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        n = it.T, o = St.p, St.p = 2, it.T = null;
        try {
          for (var f = e.onRecoverableError, g = 0; g < i.length; g++) {
            var E = i[g];
            f(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          it.T = n, St.p = o;
        }
      }
      if (i = au, f = lu, lu = null, i !== null && (au = null, f === null && (f = []), t !== null))
        for (E = 0; E < i.length; E++)
          n = (0, i[E])(
            f
          ), n !== void 0 && t.finished.finally(n);
      (ol & 3) !== 0 && Dr(), rl(e), o = e.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? e === zr ? no++ : (no = 0, zr = e) : (no = 0, zr = null), ao(0);
    }
  }
  function Am(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Hu(e)));
  }
  function Dr() {
    return nu !== null && (nu.skipTransition(), nu = null), tf(), ef(), nf(), af();
  }
  function af() {
    if (hn !== 5) return !1;
    var t = Za, e = Wc;
    Wc = 0;
    var n = Dl(ol), a = it.T, i = St.p;
    try {
      St.p = 32 > n ? 32 : n, it.T = null, n = $c, $c = null;
      var o = Za, f = ol;
      if (hn = 0, zi = Za = null, ol = 0, (Se & 6) !== 0) throw Error(r(331));
      var g = Se;
      if (Se |= 4, fm(o.current), rm(
        o,
        o.current,
        f,
        n
      ), Se = g, ao(0, !1), Ie && typeof Ie.onPostCommitFiberRoot == "function")
        try {
          Ie.onPostCommitFiberRoot($e, o);
        } catch {
        }
      return !0;
    } finally {
      St.p = i, it.T = a, Am(t, e);
    }
  }
  function Rm(t, e, n) {
    e = za(n, e), e = xc(t.stateNode, e, 2), t = Fl(t, e, 2), t !== null && (vn(t, 2), rl(t));
  }
  function Ce(t, e, n) {
    if (t.tag === 3)
      Rm(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Rm(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Il === null || !Il.has(a))) {
            t = za(n, t), n = E0(2), a = Fl(e, n, 2), a !== null && (T0(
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
  function lf(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new ey();
      var i = /* @__PURE__ */ new Set();
      a.set(e, i);
    } else
      i = a.get(e), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(e, i));
    i.has(n) || (Kc = !0, i.add(n), t = sy.bind(null, t, e, n), e.then(t, t));
  }
  function sy(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, qe === t && (ce & n) === n && ((bn === 4 || bn === 3 && (ce & 62914560) === ce && 300 > Ct() - Ar) && (Se & 2) === 0 ? uu(t, 0) : Mr |= n, eu === ce && (eu = 0)), rl(t);
  }
  function Cm(t, e) {
    e === 0 && (e = Wa()), t = hi(t, e), t !== null && (vn(t, e), rl(t));
  }
  function cy(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), Cm(t, n);
  }
  function fy(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, i = t.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(e), Cm(t, n);
  }
  function dy(t, e) {
    return ta(t, e);
  }
  var ru = null, su = null, uf = !1, Br = !1, of = !1, ti = 0;
  function rl(t) {
    t !== su && t.next === null && (su === null ? ru = su = t : su = su.next = t), Br = !0, uf || (uf = !0, my());
  }
  function ao(t, e) {
    if (!of && Br) {
      of = !0;
      do
        for (var n = !1, a = ru; a !== null; ) {
          if (t !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var o = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              o = (1 << 31 - jt(42 | t) + 1) - 1, o &= i & ~(f & ~g), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, Nm(a, o));
          } else
            o = ce, o = na(
              a,
              a === qe ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || wn(a, o) || (n = !0, Nm(a, o));
          a = a.next;
        }
      while (n);
      of = !1;
    }
  }
  function hy() {
    zm();
  }
  function zm() {
    Br = uf = !1;
    var t = 0;
    ti !== 0 && My() && (t = ti);
    for (var e = Ct(), n = null, a = ru; a !== null; ) {
      var i = a.next, o = Om(a, e);
      o === 0 ? (a.next = null, n === null ? ru = i : n.next = i, i === null && (su = n)) : (n = a, (t !== 0 || (o & 3) !== 0) && (Br = !0)), a = i;
    }
    hn !== 0 && hn !== 5 || ao(t), ti !== 0 && (ti = 0);
  }
  function Om(t, e) {
    for (var n = t.suspendedLanes, a = t.pingedLanes, i = t.expirationTimes, o = t.pendingLanes & -62914561; 0 < o; ) {
      var f = 31 - jt(o), g = 1 << f, E = i[f];
      E === -1 ? ((g & n) === 0 || (g & a) !== 0) && (i[f] = aa(g, e)) : E <= e && (t.expiredLanes |= g), o &= ~g;
    }
    if (e = qe, n = ce, n = na(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, n === 0 || t === e && (Re === 2 || Re === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ea(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || wn(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (a !== null && ea(a), Dl(n)) {
        case 2:
        case 8:
          n = we;
          break;
        case 32:
          n = ue;
          break;
        case 268435456:
          n = Xt;
          break;
        default:
          n = ue;
      }
      return a = _m.bind(null, t), n = ta(n, a), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return a !== null && a !== null && ea(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function _m(t, e) {
    if (hn !== 0 && hn !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (Dr() && t.callbackNode !== n)
      return null;
    var a = ce;
    return a = na(
      t,
      t === qe ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (vm(t, a, e), Om(t, Ct()), t.callbackNode != null && t.callbackNode === n ? _m.bind(null, t) : null);
  }
  function Nm(t, e) {
    if (Dr()) return null;
    vm(t, e, !0);
  }
  function my() {
    Ry(function() {
      (Se & 6) !== 0 ? ta(
        ae,
        hy
      ) : zm();
    });
  }
  function rf() {
    if (ti === 0) {
      var t = bi;
      t === 0 && (t = en, en <<= 1, (en & 261888) === 0 && (en = 256)), ti = t;
    }
    return ti;
  }
  function Dm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : un(t);
  }
  function gy(t, e, n, a, i) {
    if (e === "submit" && n && n.stateNode === i) {
      var o = Dm(
        (i[S] || null).action
      ), f = a.submitter;
      f && (e = (e = f[S] || null) ? Dm(e.formAction) : f.getAttribute("formAction"), e !== null && (o = e, f = null));
      var g = new Bo(
        "action",
        "action",
        null,
        a,
        i
      );
      t.push({
        event: g,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ti !== 0) {
                  var E = new FormData(i, f);
                  gc(
                    n,
                    {
                      pending: !0,
                      data: E,
                      method: i.method,
                      action: o
                    },
                    null,
                    E
                  );
                }
              } else
                typeof o == "function" && (g.preventDefault(), E = new FormData(i, f), gc(
                  n,
                  {
                    pending: !0,
                    data: E,
                    method: i.method,
                    action: o
                  },
                  o,
                  E
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var sf = 0; sf < Ds.length; sf++) {
    var cf = Ds[sf], vy = cf.toLowerCase(), py = cf[0].toUpperCase() + cf.slice(1);
    ja(
      vy,
      "on" + py
    );
  }
  ja(ih, "onAnimationEnd"), ja(uh, "onAnimationIteration"), ja(oh, "onAnimationStart"), ja("dblclick", "onDoubleClick"), ja("focusin", "onFocus"), ja("focusout", "onBlur"), ja(A1, "onTransitionRun"), ja(R1, "onTransitionStart"), ja(C1, "onTransitionCancel"), ja(rh, "onTransitionEnd"), Qe("onMouseEnter", ["mouseout", "mouseover"]), Qe("onMouseLeave", ["mouseout", "mouseover"]), Qe("onPointerEnter", ["pointerout", "pointerover"]), Qe("onPointerLeave", ["pointerout", "pointerover"]), Ee(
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
  var lo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), yy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lo)
  );
  function Bm(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n], i = a.event;
      a = a.listeners;
      t: {
        var o = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var g = a[f], E = g.instance, _ = g.currentTarget;
            if (g = g.listener, E !== o && i.isPropagationStopped())
              break t;
            o = g, i.currentTarget = _;
            try {
              o(i);
            } catch (G) {
              Ho(G);
            }
            i.currentTarget = null, o = E;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (g = a[f], E = g.instance, _ = g.currentTarget, g = g.listener, E !== o && i.isPropagationStopped())
              break t;
            o = g, i.currentTarget = _;
            try {
              o(i);
            } catch (G) {
              Ho(G);
            }
            i.currentTarget = null, o = E;
          }
      }
    }
  }
  function re(t, e) {
    var n = e[j];
    n === void 0 && (n = e[j] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    n.has(a) || (Um(e, t, 2, !1), n.add(a));
  }
  function ff(t, e, n) {
    var a = 0;
    e && (a |= 4), Um(
      n,
      t,
      a,
      e
    );
  }
  var Ur = "_reactListening" + Math.random().toString(36).slice(2);
  function df(t) {
    if (!t[Ur]) {
      t[Ur] = !0, Nt.forEach(function(n) {
        n !== "selectionchange" && (yy.has(n) || ff(n, !1, t), ff(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ur] || (e[Ur] = !0, ff("selectionchange", !1, e));
    }
  }
  function Um(t, e, n, a) {
    switch (Tg(e)) {
      case 2:
        var i = cb;
        break;
      case 8:
        i = fb;
        break;
      default:
        i = Nf;
    }
    n = i.bind(
      null,
      e,
      n,
      t
    ), i = void 0, !Bl || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), a ? i !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: i
    }) : t.addEventListener(e, n, !0) : i !== void 0 ? t.addEventListener(e, n, {
      passive: i
    }) : t.addEventListener(e, n, !1);
  }
  function hf(t, e, n, a, i) {
    var o = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var g = a.stateNode.containerInfo;
          if (g === i) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var E = f.tag;
              if ((E === 3 || E === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; g !== null; ) {
            if (f = ht(g), f === null) return;
            if (E = f.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              a = o = f;
              continue t;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    Be(function() {
      var _ = o, G = Ya(n), $ = [];
      t: {
        var C = sh.get(t);
        if (C !== void 0) {
          var k = Bo, pt = t;
          switch (t) {
            case "keypress":
              if (No(n) === 0) break t;
            case "keydown":
            case "keyup":
              k = n1;
              break;
            case "focusin":
              pt = "focus", k = Es;
              break;
            case "focusout":
              pt = "blur", k = Es;
              break;
            case "beforeblur":
            case "afterblur":
              k = Es;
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
              k = kd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              k = Fp;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k = o1;
              break;
            case ih:
            case uh:
            case oh:
              k = Zp;
              break;
            case rh:
              k = s1;
              break;
            case "scroll":
            case "scrollend":
              k = Yp;
              break;
            case "wheel":
              k = f1;
              break;
            case "copy":
            case "cut":
            case "paste":
              k = Jp;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              k = Xd;
              break;
            case "submit":
              k = i1;
              break;
            case "toggle":
            case "beforetoggle":
              k = h1;
          }
          var Rt = (e & 4) !== 0, ee = !Rt && (t === "scroll" || t === "scrollend"), O = Rt ? C !== null ? C + "Capture" : null : C;
          Rt = [];
          for (var A = _, U; A !== null; ) {
            var W = A;
            if (U = W.stateNode, W = W.tag, W !== 5 && W !== 26 && W !== 27 || U === null || O === null || (W = la(A, O), W != null && Rt.push(
              io(A, W, U)
            )), ee) break;
            A = A.return;
          }
          0 < Rt.length && (C = new k(
            C,
            pt,
            null,
            n,
            G
          ), $.push({ event: C, listeners: Rt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (k = t === "mouseover" || t === "pointerover", C = t === "mouseout" || t === "pointerout", k && n !== Ga && (pt = n.relatedTarget || n.fromElement) && (ht(pt) || pt[Y]))
            break t;
          (C || k) && (pt = G.window === G ? G : (k = G.ownerDocument) ? k.defaultView || k.parentWindow : window, C ? (k = n.relatedTarget || n.toElement, C = _, k = k ? ht(k) : null, k !== null && (ee = d(k), Rt = k.tag, k !== ee || Rt !== 5 && Rt !== 27 && Rt !== 6) && (k = null)) : (C = null, k = _), C !== k && (Rt = kd, W = "onMouseLeave", O = "onMouseEnter", A = "mouse", (t === "pointerout" || t === "pointerover") && (Rt = Xd, W = "onPointerLeave", O = "onPointerEnter", A = "pointer"), ee = C == null ? pt : wt(C), U = k == null ? pt : wt(k), pt = new Rt(
            W,
            A + "leave",
            C,
            n,
            G
          ), pt.target = ee, pt.relatedTarget = U, W = null, ht(G) === _ && (Rt = new Rt(
            O,
            A + "enter",
            k,
            n,
            G
          ), Rt.target = U, Rt.relatedTarget = ee, W = Rt), ee = W, Rt = C && k ? P(
            C,
            k,
            by
          ) : null, C !== null && Lm(
            $,
            pt,
            C,
            Rt,
            !1
          ), k !== null && ee !== null && Lm(
            $,
            ee,
            k,
            Rt,
            !0
          )));
        }
        t: {
          if (C = _ ? wt(_) : window, k = C.nodeName && C.nodeName.toLowerCase(), k === "select" || k === "input" && C.type === "file")
            var Tt = Kd;
          else if (Qd(C))
            if (Jd)
              Tt = E1;
            else {
              Tt = w1;
              var fe = x1;
            }
          else
            k = C.nodeName, !k || k.toLowerCase() !== "input" || C.type !== "checkbox" && C.type !== "radio" ? _ && Ra(_.elementType) && (Tt = Kd) : Tt = S1;
          if (Tt && (Tt = Tt(t, _))) {
            Zd(
              $,
              Tt,
              n,
              G
            );
            break t;
          }
          fe && fe(t, C, _);
        }
        switch (fe = _ ? wt(_) : window, t) {
          case "focusin":
            (Qd(fe) || fe.contentEditable === "true") && (Hi = fe, Os = _, Bu = null);
            break;
          case "focusout":
            Bu = Os = Hi = null;
            break;
          case "mousedown":
            _s = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            _s = !1, ah($, n, G);
            break;
          case "selectionchange":
            if (M1) break;
          case "keydown":
          case "keyup":
            ah($, n, G);
        }
        var Ut;
        if (Ms)
          t: {
            switch (t) {
              case "compositionstart":
                var Vt = "onCompositionStart";
                break t;
              case "compositionend":
                Vt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Vt = "onCompositionUpdate";
                break t;
            }
            Vt = void 0;
          }
        else
          Li ? Fd(t, n) && (Vt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (Vt = "onCompositionStart");
        Vt && (Gd && n.locale !== "ko" && (Li || Vt !== "onCompositionStart" ? Vt === "onCompositionEnd" && Li && (Ut = Ld()) : (Ul = G, xs = "value" in Ul ? Ul.value : Ul.textContent, Li = !0)), fe = Lr(_, Vt), 0 < fe.length && (Vt = new qd(
          Vt,
          t,
          null,
          n,
          G
        ), $.push({ event: Vt, listeners: fe }), Ut ? Vt.data = Ut : (Ut = Vd(n), Ut !== null && (Vt.data = Ut)))), (Ut = g1 ? v1(t, n) : p1(t, n)) && (Vt = Lr(_, "onBeforeInput"), 0 < Vt.length && (fe = new qd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          G
        ), $.push({
          event: fe,
          listeners: Vt
        }), fe.data = Ut)), gy(
          $,
          t,
          _,
          n,
          G
        );
      }
      Bm($, e);
    });
  }
  function io(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Lr(t, e) {
    for (var n = e + "Capture", a = []; t !== null; ) {
      var i = t, o = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || o === null || (i = la(t, n), i != null && a.unshift(
        io(t, i, o)
      ), i = la(t, e), i != null && a.push(
        io(t, i, o)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function by(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Lm(t, e, n, a, i) {
    for (var o = e._reactName, f = []; n !== null && n !== a; ) {
      var g = n, E = g.alternate, _ = g.stateNode;
      if (g = g.tag, E !== null && E === a) break;
      g !== 5 && g !== 26 && g !== 27 || _ === null || (E = _, i ? (_ = la(n, o), _ != null && f.unshift(
        io(n, _, E)
      )) : i || (_ = la(n, o), _ != null && f.push(
        io(n, _, E)
      ))), n = n.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var xy = /\r\n?/g, wy = /\u0000|\uFFFD/g;
  function Hm(t) {
    return (typeof t == "string" ? t : "" + t).replace(xy, `
`).replace(wy, "");
  }
  function km(t, e) {
    return e = Hm(e), Hm(t) === e;
  }
  function ze(t, e, n, a, i, o) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Xa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Xa(t, "" + a);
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
        ga(t, a, o);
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
        a = un(a), t.setAttribute(n, a);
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
          typeof o == "function" && (n === "formAction" ? (e !== "input" && ze(t, e, "name", i.name, i, null), ze(
            t,
            e,
            "formEncType",
            i.formEncType,
            i,
            null
          ), ze(
            t,
            e,
            "formMethod",
            i.formMethod,
            i,
            null
          ), ze(
            t,
            e,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (ze(t, e, "encType", i.encType, i, null), ze(t, e, "method", i.method, i, null), ze(t, e, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = un(a), t.setAttribute(n, a);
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
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(r(60));
            o?.__html !== n && (t.innerHTML = n);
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
        n = un(a), t.setAttributeNS(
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
        re("beforetoggle", t), re("toggle", t), ke(t, "popover", a);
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
        ke(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = va.get(n) || n, ke(t, n, a);
        else return;
    }
    qt = !0;
  }
  function mf(t, e, n, a, i, o) {
    switch (n) {
      case "style":
        ga(t, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(r(60));
            o?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Xa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Xa(t, "" + a);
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
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), o = n.slice(2, i ? n.length - 7 : void 0), e = t[S] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(o, e, i), typeof a == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(o, a, i);
              break t;
            }
            qt = !0, n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : ke(t, n, a);
          }
        return;
    }
    qt = !0;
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
        var a = !1, i = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var f = n[o];
            if (f != null)
              switch (o) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  ze(t, e, o, f, n, null);
              }
          }
        i && ze(t, e, "srcSet", n.srcSet, n, null), a && ze(t, e, "src", n.src, n, null);
        return;
      case "input":
        re("invalid", t);
        var g = o = f = i = null, E = null, _ = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var G = n[a];
            if (G != null)
              switch (a) {
                case "name":
                  i = G;
                  break;
                case "type":
                  f = G;
                  break;
                case "checked":
                  E = G;
                  break;
                case "defaultChecked":
                  _ = G;
                  break;
                case "value":
                  o = G;
                  break;
                case "defaultValue":
                  g = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(r(137, e));
                  break;
                default:
                  ze(t, e, a, G, n, null);
              }
          }
        Ke(
          t,
          o,
          g,
          E,
          _,
          f,
          i,
          !1
        );
        return;
      case "select":
        re("invalid", t), a = f = o = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (g = n[i], g != null))
            switch (i) {
              case "value":
                o = g;
                break;
              case "defaultValue":
                f = g;
                break;
              case "multiple":
                a = g;
              default:
                ze(t, e, i, g, n, null);
            }
        e = o, n = f, t.multiple = !!a, e != null ? Kn(t, !!a, e, !1) : n != null && Kn(t, !!a, n, !0);
        return;
      case "textarea":
        re("invalid", t), o = i = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (g = n[f], g != null))
            switch (f) {
              case "value":
                a = g;
                break;
              case "defaultValue":
                i = g;
                break;
              case "children":
                o = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(r(91));
                break;
              default:
                ze(t, e, f, g, n, null);
            }
        Ia(t, a, i, o);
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
        for (a = 0; a < lo.length; a++)
          re(lo[a], t);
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
        for (_ in n)
          if (n.hasOwnProperty(_) && (a = n[_], a != null))
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, e));
              default:
                ze(t, e, _, a, n, null);
            }
        return;
      default:
        if (Ra(e)) {
          for (G in n)
            n.hasOwnProperty(G) && (a = n[G], a !== void 0 && mf(
              t,
              e,
              G,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && (a = n[g], a != null && ze(t, e, g, a, n, null));
  }
  var Sy = {};
  function Ey(t, e, n, a) {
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
        var i = null, o = null, f = null, g = null, E = null, _ = null, G = null;
        for (k in n) {
          var $ = n[k];
          if (n.hasOwnProperty(k) && $ != null)
            switch (k) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = $;
              default:
                a.hasOwnProperty(k) || ze(t, e, k, null, a, $);
            }
        }
        for (var C in a) {
          var k = a[C];
          if ($ = n[C], a.hasOwnProperty(C) && (k != null || $ != null))
            switch (C) {
              case "type":
                k !== $ && (qt = !0), o = k;
                break;
              case "name":
                k !== $ && (qt = !0), i = k;
                break;
              case "checked":
                k !== $ && (qt = !0), _ = k;
                break;
              case "defaultChecked":
                k !== $ && (qt = !0), G = k;
                break;
              case "value":
                k !== $ && (qt = !0), f = k;
                break;
              case "defaultValue":
                k !== $ && (qt = !0), g = k;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null)
                  throw Error(r(137, e));
                break;
              default:
                k !== $ && ze(
                  t,
                  e,
                  C,
                  k,
                  a,
                  $
                );
            }
        }
        ye(
          t,
          f,
          g,
          E,
          _,
          G,
          o,
          i
        );
        return;
      case "select":
        k = f = g = C = null;
        for (o in n)
          if (E = n[o], n.hasOwnProperty(o) && E != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                k = E;
              default:
                a.hasOwnProperty(o) || ze(
                  t,
                  e,
                  o,
                  null,
                  a,
                  E
                );
            }
        for (i in a)
          if (o = a[i], E = n[i], a.hasOwnProperty(i) && (o != null || E != null))
            switch (i) {
              case "value":
                o !== E && (qt = !0), C = o;
                break;
              case "defaultValue":
                o !== E && (qt = !0), g = o;
                break;
              case "multiple":
                o !== E && (qt = !0), f = o;
              default:
                o !== E && ze(
                  t,
                  e,
                  i,
                  o,
                  a,
                  E
                );
            }
        e = g, n = f, a = k, C != null ? Kn(t, !!n, C, !1) : !!a != !!n && (e != null ? Kn(t, !!n, e, !0) : Kn(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        k = C = null;
        for (g in n)
          if (i = n[g], n.hasOwnProperty(g) && i != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                ze(t, e, g, null, a, i);
            }
        for (f in a)
          if (i = a[f], o = n[f], a.hasOwnProperty(f) && (i != null || o != null))
            switch (f) {
              case "value":
                i !== o && (qt = !0), C = i;
                break;
              case "defaultValue":
                i !== o && (qt = !0), k = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(r(91));
                break;
              default:
                i !== o && ze(t, e, f, i, a, o);
            }
        qa(t, C, k);
        return;
      case "option":
        for (var pt in n)
          C = n[pt], n.hasOwnProperty(pt) && C != null && !a.hasOwnProperty(pt) && (pt === "selected" ? t.selected = !1 : ze(
            t,
            e,
            pt,
            null,
            a,
            C
          ));
        for (E in a)
          C = a[E], k = n[E], a.hasOwnProperty(E) && C !== k && (C != null || k != null) && (E === "selected" ? (C !== k && (qt = !0), t.selected = C && typeof C != "function" && typeof C != "symbol") : ze(
            t,
            e,
            E,
            C,
            a,
            k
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
        for (var Rt in n)
          C = n[Rt], n.hasOwnProperty(Rt) && C != null && !a.hasOwnProperty(Rt) && ze(t, e, Rt, null, a, C);
        for (_ in a)
          if (C = a[_], k = n[_], a.hasOwnProperty(_) && C !== k && (C != null || k != null))
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(r(137, e));
                break;
              default:
                ze(
                  t,
                  e,
                  _,
                  C,
                  a,
                  k
                );
            }
        return;
      default:
        if (Ra(e)) {
          for (var ee in n)
            C = n[ee], n.hasOwnProperty(ee) && C !== void 0 && !a.hasOwnProperty(ee) && mf(
              t,
              e,
              ee,
              void 0,
              a,
              C
            );
          for (G in a)
            C = a[G], k = n[G], !a.hasOwnProperty(G) || C === k || C === void 0 && k === void 0 || mf(
              t,
              e,
              G,
              C,
              a,
              k
            );
          return;
        }
    }
    for (var O in n)
      C = n[O], n.hasOwnProperty(O) && C != null && !a.hasOwnProperty(O) && ze(t, e, O, null, a, C);
    for ($ in a)
      C = a[$], k = n[$], !a.hasOwnProperty($) || C === k || C == null && k == null || ze(t, e, $, C, a, k);
  }
  function qm(t) {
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
  function Ty() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var i = n[a], o = i.transferSize, f = i.initiatorType, g = i.duration;
        if (o && g && qm(f)) {
          for (f = 0, g = i.responseEnd, a += 1; a < n.length; a++) {
            var E = n[a], _ = E.startTime;
            if (_ > g) break;
            var G = E.transferSize, $ = E.initiatorType;
            G && qm($) && (E = E.responseEnd, f += G * (E < g ? 1 : (g - _) / (E - _)));
          }
          if (--a, e += 8 * (o + f) / (i.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var gf = null, vf = null;
  function uo(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Xm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Gm(t, e) {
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
  function Ym(t, e, n, a) {
    return n = uo(
      n
    ).createElement(t), n[b] = a, n[S] = e, Qn(n, t, e), Ft(n), n;
  }
  function pf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var yf = null;
  function My() {
    var t = window.event;
    return t && t.type === "popstate" ? t === yf ? !1 : (yf = t, !0) : (yf = null, !1);
  }
  var bf = typeof setTimeout == "function" ? setTimeout : void 0, Ay = typeof clearTimeout == "function" ? clearTimeout : void 0, jm = typeof Promise == "function" ? Promise : void 0, Fm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : bf, Ry = typeof queueMicrotask == "function" ? queueMicrotask : typeof jm < "u" ? function(t) {
    return jm.resolve(null).then(t).catch(Cy);
  } : bf;
  function Cy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ei(t) {
    return t === "head";
  }
  function Vm(t, e) {
    var n = e, a = 0;
    do {
      var i = n.nextSibling;
      if (t.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (a === 0) {
            t.removeChild(i), vu(e);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Rf(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Rf(n);
          for (var o = n.firstChild; o; ) {
            var f = o.nextSibling, g = o.nodeName;
            o[et] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = f;
          }
        } else
          n === "body" && Rf(t.ownerDocument.body);
      n = i;
    } while (n);
    vu(e);
  }
  function Qm(t, e) {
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
  function Zm(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var i = a = 0; i < e.length; i++) {
          var o = e[i];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Km(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function zy(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function xf(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return zy(e, n, t);
  }
  function Oy(t) {
    return t.documentElement.clientHeight;
  }
  function _y(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Ny(t, e, n, a, i, o, f, g, E) {
    var _ = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var G = _.startViewTransition({
        update: function() {
          var C = _.defaultView, k = C.navigation && C.navigation.transition, pt = _.fonts.status;
          a();
          var Rt = [];
          if (pt === "loaded" && (Oy(_), _.fonts.status === "loading" && Rt.push(_.fonts.ready)), pt = Rt.length, t !== null)
            for (var ee = t.suspenseyImages, O = 0, A = 0; A < ee.length; A++) {
              var U = ee[A];
              if (!U.complete) {
                var W = U.getBoundingClientRect();
                if (0 < W.bottom && 0 < W.right && W.top < C.innerHeight && W.left < C.innerWidth) {
                  if (O += gg(U), O > qr) {
                    Rt.length = pt;
                    break;
                  }
                  U = new Promise(
                    _y.bind(U)
                  ), Rt.push(U);
                }
              }
            }
          if (0 < Rt.length)
            return C = Promise.race([
              Promise.all(Rt),
              new Promise(function(Tt) {
                return setTimeout(Tt, 500);
              })
            ]).then(i, i), (k ? Promise.allSettled([k.finished, C]) : C).then(o, o);
          if (i(), k)
            return k.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      _.__reactViewTransition = G;
      var $ = [];
      return G.ready.then(
        function() {
          for (var C = _.documentElement.getAnimations({
            subtree: !0
          }), k = 0; k < C.length; k++) {
            var pt = C[k], Rt = pt.effect, ee = Rt.pseudoElement;
            if (ee != null && ee.startsWith("::view-transition")) {
              $.push(pt), pt = Rt.getKeyframes();
              for (var O = ee = void 0, A = !0, U = 0; U < pt.length; U++) {
                var W = pt[U], Tt = W.width;
                if (ee === void 0) ee = Tt;
                else if (ee !== Tt) {
                  A = !1;
                  break;
                }
                if (Tt = W.height, O === void 0) O = Tt;
                else if (O !== Tt) {
                  A = !1;
                  break;
                }
                delete W.width, delete W.height, W.transform === "none" && delete W.transform;
              }
              A && ee !== void 0 && O !== void 0 && (Rt.setKeyframes(pt), A = getComputedStyle(
                Rt.target,
                Rt.pseudoElement
              ), A.width !== ee || A.height !== O) && (A = pt[0], A.width = ee, A.height = O, A = pt[pt.length - 1], A.width = ee, A.height = O, Rt.setKeyframes(pt));
            }
          }
          f();
        },
        function(C) {
          _.__reactViewTransition === G && (_.__reactViewTransition = null);
          try {
            typeof C == "object" && C !== null && C.name === "InvalidStateError" && (C.message === "View transition was skipped because document visibility state is hidden." || C.message === "Skipping view transition because document visibility state has become hidden." || C.message === "Skipping view transition because viewport size changed." || C.message === "Transition was aborted because of invalid state") && (C = null), C !== null && E(C);
          } finally {
            a(), i(), f();
          }
        }
      ), G.finished.finally(function() {
        for (var C = 0; C < $.length; C++)
          $[C].cancel();
        _.__reactViewTransition === G && (_.__reactViewTransition = null), g();
      }), G;
    } catch {
      return a(), i(), f(), null;
    }
  }
  function Oi(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Oi.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : lt({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Oi.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), a = [], i = 0; i < n.length; i++) {
      var o = n[i].effect;
      o !== null && o.target === t && o.pseudoElement === e && a.push(n[i]);
    }
    return a;
  }, Oi.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Jm(t) {
    return {
      name: t,
      group: new Oi("group", t),
      imagePair: new Oi("image-pair", t),
      old: new Oi("old", t),
      new: new Oi("new", t)
    };
  }
  function Ea(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ea.prototype.addEventListener = function(t, e, n) {
    var a = null, i = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if ($m(o, t, e, n) === -1) {
        var f = this, g = e;
        n != null && typeof n != "boolean" && n.once === !0 && (g = function(E) {
          f.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, E) : e.handleEvent(E);
        }), a !== null && (i = f.removeEventListener.bind(
          f,
          t,
          e,
          n
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = cu(n), o.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: g,
          cleanup: i
        }), v(
          this._fragmentFiber.child,
          !1,
          Dy,
          t,
          g,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function Dy(t, e, n, a) {
    return Z(t).addEventListener(
      e,
      n,
      a
    ), !1;
  }
  Ea.prototype.removeEventListener = function(t, e, n) {
    var a = this._eventListeners;
    if (a !== null && (e = $m(
      a,
      t,
      e,
      n
    ), e !== -1)) {
      var i = a[e];
      n = i.attachedListener;
      var o = i.cleanup;
      i = cu(i.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        By,
        t,
        n,
        i
      ), a.splice(e, 1), o !== null && o();
    }
  };
  function By(t, e, n, a) {
    return Z(t).removeEventListener(
      e,
      n,
      a
    ), !1;
  }
  function cu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Wm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function $m(t, e, n, a) {
    if (t.length === 0) return -1;
    a = Wm(a);
    for (var i = 0; i < t.length; i++) {
      var o = t[i];
      if (o.type === e && o.listener === n && Wm(o.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  Ea.prototype.dispatchEvent = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = Z(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var i = 0; i < n.length; i++) {
          var o = n[i];
          a.addEventListener(
            o.type,
            o.attachedListener,
            cu(o.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), n)
        for (i = 0; i < n.length; i++)
          o = n[i], a.removeEventListener(
            o.type,
            o.attachedListener,
            cu(o.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ea.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      Im,
      t,
      void 0,
      void 0
    );
  };
  function Im(t, e) {
    return t.tag === 6 ? !1 : (t = Z(t), Qy(t, e));
  }
  Ea.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      wf,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !Im(e[n], t); n--) ;
  };
  function wf(t, e) {
    return e.push(t), !1;
  }
  Ea.prototype.blur = function() {
    var t = w(
      this._fragmentFiber
    );
    t !== null && (t = Z(t), t = uo(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      Uy,
      t,
      void 0,
      void 0
    ));
  };
  function Uy(t, e) {
    return t.tag === 6 ? !1 : (t = Z(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ea.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      Ly,
      t,
      void 0,
      void 0
    );
  };
  function Ly(t, e) {
    return t.tag === 6 || (t = Z(t), e.observe(t)), !1;
  }
  Ea.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        Hy,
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
  function Hy(t, e) {
    return t.tag === 6 || (t = Z(t), e.unobserve(t)), !1;
  }
  var Ka = [], Sf = !1;
  function ky(t, e, n) {
    Ka.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Sf || (Sf = !0, Zy(function() {
      Sf = !1;
      var a = Ka;
      Ka = [];
      for (var i = 0; i < a.length; i++) {
        var o = a[i];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  Ea.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      qy,
      t,
      void 0,
      void 0
    ), t;
  };
  function qy(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = Z(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ea.prototype.getRootNode = function(t) {
    var e = w(
      this._fragmentFiber
    );
    return e === null ? this : Z(e).getRootNode(t);
  }, Ea.prototype.compareDocumentPosition = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      wf,
      n,
      void 0,
      void 0
    );
    var a = Z(e);
    if (n.length === 0) {
      if (n = a, z(this._fragmentFiber)) {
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
      var i = a = n.compareDocumentPosition(t);
      return n === t ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = D(e)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (t = Z(n).compareDocumentPosition(
        t
      ), i = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = Z(n[0]), i = Z(n[n.length - 1]);
    var o = z(this._fragmentFiber) ? e.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), g = i.compareDocumentPosition(t), E = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && o && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || o && i === t || E || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !o && i === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Xy(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Xy(t, e, n, a, i) {
    var o = ht(i);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!o)
        t: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === e || o.alternate === e)) {
              n = !0;
              break t;
            }
            o = o.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (o === null)
        return o = i.ownerDocument, i === o || i === o.documentElement || i === o.body;
      t: {
        for (o = e, e = w(e); o !== null; ) {
          if (!(o.tag !== 5 && o.tag !== 3 && o.tag !== 27 || o !== e && o.alternate !== e)) {
            o = !0;
            break t;
          }
          o = o.return;
        }
        o = !1;
      }
      return o;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!o) && !(e = o === n) && (e = P(
      n,
      o,
      H
    ), e === null ? e = !1 : (v(
      e,
      !0,
      L,
      o,
      n
    ), o = F, F = null, e = o !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!o) && !(e = o === a) && (e = P(
      a,
      o,
      H
    ), e === null ? e = !1 : (v(
      e,
      !0,
      q,
      o,
      a
    ), o = F, N = F = null, e = o !== null)), e) : !1;
  }
  function Pm(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ea.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      wf,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var a = D(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || w(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = Z(a), Pm(t, n);
        return;
      }
      if (a = Z(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = n ? e.length - 1 : 0; a !== (n ? -1 : e.length); ) {
      var i = e[a];
      i.tag === 6 ? (i = Z(i), Pm(i, n)) : Z(i).scrollIntoView(t), a += n ? -1 : 1;
    }
  };
  function Gy(t, e) {
    return t = Z(t), tg(t, e), !1;
  }
  function tg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function eg(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        t.addEventListener(
          i.type,
          i.attachedListener,
          cu(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(o) {
      for (var f = 0, g = 0; g < Ka.length; g++) {
        var E = Ka[g];
        (E.fragmentInstance !== e || E.observer !== o || E.instance !== t) && (Ka[f++] = E);
      }
      Ka.length = f, o.observe(t);
    }), tg(t, e));
  }
  function Yy(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        t.removeEventListener(
          i.type,
          i.attachedListener,
          cu(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? ky(
        e,
        o,
        t
      ) : o.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Ef(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ef(n), ct(n);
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
  function jy(t, e, n, a) {
    for (; t.nodeType === 1; ) {
      var i = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[et])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (o = t.getAttribute("rel"), o === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (o !== i.rel || t.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || t.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (o = t.getAttribute("src"), (o !== (i.src == null ? null : i.src) || t.getAttribute("type") !== (i.type == null ? null : i.type) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && o && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var o = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === o)
          return t;
      } else return t;
      if (t = Ba(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Fy(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ba(t.nextSibling), t === null)) return null;
    return t;
  }
  function ng(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ba(t.nextSibling), t === null)) return null;
    return t;
  }
  function Tf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Mf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Vy(t, e) {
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
  var Af = null;
  function ag(t) {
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
  function lg(t) {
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
  function Qy(t, e) {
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
  function Zy(t) {
    Fm(function() {
      Fm(function(e) {
        return t(e);
      });
    });
  }
  function ig(t, e, n) {
    switch (e = uo(n), t) {
      case "html":
        if (t = e.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = e.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = e.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function ug(t, e, n) {
    for (var a in n) {
      var i = n[a];
      n.hasOwnProperty(a) && i != null && ze(t, e, a, null, Sy, i);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ve && (t.onclick = null), ct(t);
  }
  function Rf(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ct(t);
  }
  var Ua = /* @__PURE__ */ new Map(), og = /* @__PURE__ */ new Set();
  function oo(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var zl = St.d;
  St.d = {
    f: Ky,
    r: Jy,
    D: Wy,
    C: $y,
    L: Iy,
    m: Py,
    X: eb,
    S: tb,
    M: nb
  };
  function Ky() {
    var t = zl.f(), e = Or();
    return t || e;
  }
  function Jy(t) {
    var e = Ot(t);
    e !== null && e.tag === 5 && e.type === "form" ? s0(e) : zl.r(t);
  }
  var fu = typeof document > "u" ? null : document;
  function rg(t, e, n) {
    var a = fu;
    if (a && typeof e == "string" && e) {
      var i = de(e);
      i = 'link[rel="' + t + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), og.has(i) || (og.add(i), t = { rel: t, crossOrigin: n, href: e }, a.querySelector(i) === null && (e = a.createElement("link"), Qn(e, "link", t), Ft(e), a.head.appendChild(e)));
    }
  }
  function Wy(t) {
    zl.D(t), rg("dns-prefetch", t, null);
  }
  function $y(t, e) {
    zl.C(t, e), rg("preconnect", t, e);
  }
  function Iy(t, e, n) {
    zl.L(t, e, n);
    var a = fu;
    if (a && t && e) {
      var i = 'link[rel="preload"][as="' + de(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + de(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + de(
        n.imageSizes
      ) + '"]')) : i += '[href="' + de(t) + '"]';
      var o = i;
      switch (e) {
        case "style":
          o = du(t);
          break;
        case "script":
          o = hu(t);
      }
      if (!(Ua.has(o) || (t = lt(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Ua.set(o, t), a.querySelector(i) !== null || e === "style" && a.querySelector(ro(o)) || e === "script" && a.querySelector(so(o))))) {
        var f = a.createElement("link");
        Qn(f, "link", t), e === "style" && (f[ft] = !0, f.onload = f.onerror = function() {
          He(f);
        }), Ft(f), a.head.appendChild(f);
      }
    }
  }
  function Py(t, e) {
    zl.m(t, e);
    var n = fu;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", i = 'link[rel="modulepreload"][as="' + de(a) + '"][href="' + de(t) + '"]', o = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = hu(t);
      }
      if (!Ua.has(o) && (t = lt({ rel: "modulepreload", href: t }, e), Ua.set(o, t), n.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(so(o)))
              return;
        }
        a = n.createElement("link"), Qn(a, "link", t), Ft(a), n.head.appendChild(a);
      }
    }
  }
  function tb(t, e, n) {
    zl.S(t, e, n);
    var a = fu;
    if (a && t) {
      var i = Bt(a).hoistableStyles, o = du(t);
      e = e || "default";
      var f = i.get(o);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          ro(o)
        ))
          g.loading = 5;
        else {
          t = lt(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Ua.get(o)) && Cf(t, n);
          var E = f = a.createElement("link");
          Ft(E), Qn(E, "link", t), E._p = new Promise(function(_, G) {
            E.onload = _, E.onerror = G;
          }), E.addEventListener("load", function() {
            g.loading |= 1;
          }), E.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Hr(f, e, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: g
        }, i.set(o, f);
      }
    }
  }
  function eb(t, e) {
    zl.X(t, e);
    var n = fu;
    if (n && t) {
      var a = Bt(n).hoistableScripts, i = hu(t), o = a.get(i);
      o || (o = n.querySelector(so(i)), o || (t = lt({ src: t, async: !0 }, e), (e = Ua.get(i)) && zf(t, e), o = n.createElement("script"), Ft(o), Qn(o, "link", t), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function nb(t, e) {
    zl.M(t, e);
    var n = fu;
    if (n && t) {
      var a = Bt(n).hoistableScripts, i = hu(t), o = a.get(i);
      o || (o = n.querySelector(so(i)), o || (t = lt({ src: t, async: !0, type: "module" }, e), (e = Ua.get(i)) && zf(t, e), o = n.createElement("script"), Ft(o), Qn(o, "link", t), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(i, o));
    }
  }
  function sg(t, e, n, a) {
    var i = (i = pe.current) ? oo(i) : null;
    if (!i) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = du(n.href), e = Bt(
          i
        ).hoistableStyles, a = e.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = du(n.href);
          var o = Bt(
            i
          ).hoistableStyles, f = o.get(t);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(t, f), (o = i.querySelector(
            ro(t)
          )) ? o._p || (f.instance = o, f.state.loading = 5) : (o = Ua.get(t), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ua.set(t, o)), ab(
            i,
            t,
            o,
            f.state
          ))), e && a === null)
            throw Error(r(528, ""));
          return f;
        }
        if (e && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = hu(n), e = Bt(
          i
        ).hoistableScripts, a = e.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function du(t) {
    return 'href="' + de(t) + '"';
  }
  function ro(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function cg(t) {
    return lt({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function ab(t, e, n, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ft] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ft] = !0, e.onload = e.onerror = He.bind(null, e), Qn(e, "link", n), Ft(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function hu(t) {
    return '[src="' + de(t) + '"]';
  }
  function so(t) {
    return "script[async]" + t;
  }
  function fg(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + de(n.href) + '"]'
          );
          if (a)
            return e.instance = a, Ft(a), a;
          var i = lt({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Ft(a), Qn(a, "style", i), Hr(a, n.precedence, t), e.instance = a;
        case "stylesheet":
          i = du(n.href);
          var o = t.querySelector(
            ro(i)
          );
          if (o)
            return e.state.loading |= 4, e.instance = o, Ft(o), o;
          a = cg(n), (i = Ua.get(i)) && Cf(a, i), o = (t.ownerDocument || t).createElement("link"), Ft(o);
          var f = o;
          return f._p = new Promise(function(g, E) {
            f.onload = g, f.onerror = E;
          }), Qn(o, "link", a), e.state.loading |= 4, Hr(o, n.precedence, t), e.instance = o;
        case "script":
          return o = hu(n.src), (i = t.querySelector(
            so(o)
          )) ? (e.instance = i, Ft(i), i) : (a = n, (i = Ua.get(o)) && (a = lt({}, n), zf(a, i)), t = t.ownerDocument || t, i = t.createElement("script"), Ft(i), Qn(i, "link", a), t.head.appendChild(i), e.instance = i);
        case "void":
          return null;
        default:
          throw Error(r(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Hr(a, n.precedence, t));
    return e.instance;
  }
  function Hr(t, e, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, o = i, f = 0; f < a.length; f++) {
      var g = a[f];
      if (g.dataset.precedence === e) o = g;
      else if (o !== i) break;
    }
    o ? o.parentNode.insertBefore(t, o.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Cf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function zf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var kr = null;
  function dg(t, e, n) {
    if (kr === null) {
      var a = /* @__PURE__ */ new Map(), i = kr = /* @__PURE__ */ new Map();
      i.set(n, a);
    } else
      i = kr, a = i.get(n), a || (a = /* @__PURE__ */ new Map(), i.set(n, a));
    if (a.has(t)) return a;
    for (a.set(t, null), n = n.getElementsByTagName(t), i = 0; i < n.length; i++) {
      var o = n[i];
      if (!(o[et] || o[b] || t === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = o.getAttribute(e) || "";
        f = t + f;
        var g = a.get(f);
        g ? g.push(o) : a.set(f, [o]);
      }
    }
    return a;
  }
  function Of(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function lb(t, e, n) {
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
  function hg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function mg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function gg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function vg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += gg(e), t.suspenseyImages.push(e)), t = ob.bind(t), e.decode().then(t, t));
  }
  function ib(t, e, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = du(a.href), o = e.querySelector(
          ro(i)
        );
        if (o) {
          e = o._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = co.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = o, Ft(o);
          return;
        }
        o = e.ownerDocument || e, a = cg(a), (i = Ua.get(i)) && Cf(a, i), o = o.createElement("link"), Ft(o);
        var f = o;
        f._p = new Promise(function(g, E) {
          f.onload = g, f.onerror = E;
        }), Qn(o, "link", a), n.instance = o;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = co.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var qr = 0;
  function ub(t, e) {
    return t.stylesheets && t.count === 0 && Gr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (t.stylesheets && Gr(t, t.stylesheets), t.unsuspend) {
          var o = t.unsuspend;
          t.unsuspend = null, o();
        }
      }, 6e4 + e);
      0 < t.imgBytes && qr === 0 && (qr = 62500 * Ty());
      var i = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Gr(t, t.stylesheets), t.unsuspend)) {
            var o = t.unsuspend;
            t.unsuspend = null, o();
          }
        },
        (t.imgBytes > qr ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function pg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Gr(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function co() {
    this.count--, pg(this);
  }
  function ob() {
    this.imgCount--, pg(this);
  }
  var Xr = null;
  function Gr(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Xr = /* @__PURE__ */ new Map(), e.forEach(rb, t), Xr = null, co.call(t));
  }
  function rb(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Xr.get(t);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Xr.set(t, n);
        for (var i = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < i.length; o++) {
          var f = i[o];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      i = e.instance, f = i.getAttribute("data-precedence"), o = n.get(f) || a, o === a && n.set(null, i), n.set(f, i), this.count++, a = co.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), o ? o.parentNode.insertBefore(i, o.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
    }
  }
  var mu = {
    $$typeof: rt,
    Provider: null,
    Consumer: null,
    _currentValue: Me,
    _currentValue2: Me,
    _threadCount: 0
  };
  function sb(t, e, n, a, i, o, f, g, E) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rn(0), this.hiddenUpdates = Rn(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = o, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function yg(t, e, n, a, i, o, f, g, E, _, G, $) {
    return t = new sb(
      t,
      e,
      n,
      f,
      E,
      _,
      G,
      $,
      g
    ), e = 1, o === !0 && (e |= 24), o = ca(3, null, null, e), t.current = o, o.stateNode = t, e = Fs(), e.refCount++, t.pooledCache = e, e.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: e
    }, Ks(o), t;
  }
  function bg(t) {
    return t ? (t = Xi, t) : Xi;
  }
  function xg(t, e, n, a, i, o) {
    i = bg(i), a.context === null ? a.context = i : a.pendingContext = i, a = jl(e), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = Fl(t, a, e), n !== null && (ma(n, t, e), Gu(n, t, e));
  }
  function wg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function _f(t, e) {
    wg(t, e), (t = t.alternate) && wg(t, e);
  }
  function Sg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = hi(t, 67108864);
      e !== null && ma(e, t, 67108864), _f(t, 67108864);
    }
  }
  function Eg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Sa();
      e = $a(e);
      var n = hi(t, e);
      n !== null && ma(n, t, e), _f(t, e);
    }
  }
  var gu = !0;
  function cb(t, e, n, a) {
    var i = it.T;
    it.T = null;
    var o = St.p;
    try {
      St.p = 2, Nf(t, e, n, a);
    } finally {
      St.p = o, it.T = i;
    }
  }
  function fb(t, e, n, a) {
    var i = it.T;
    it.T = null;
    var o = St.p;
    try {
      St.p = 8, Nf(t, e, n, a);
    } finally {
      St.p = o, it.T = i;
    }
  }
  function Nf(t, e, n, a) {
    if (gu) {
      var i = Df(a);
      if (i === null)
        hf(
          t,
          e,
          a,
          Yr,
          n
        ), Mg(t, a);
      else if (hb(
        i,
        t,
        e,
        n,
        a
      ))
        a.stopPropagation();
      else if (Mg(t, a), e & 4 && -1 < db.indexOf(t)) {
        for (; i !== null; ) {
          var o = Ot(i);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var f = Bn(o.pendingLanes);
                  if (f !== 0) {
                    var g = o;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; f; ) {
                      var E = 1 << 31 - jt(f);
                      g.entanglements[1] |= E, f &= ~E;
                    }
                    rl(o), (Se & 6) === 0 && (Rr = Ct() + 500, ao(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = hi(o, 2), g !== null && ma(g, o, 2), Or(), _f(o, 2);
            }
          if (o = Df(a), o === null && hf(
            t,
            e,
            a,
            Yr,
            n
          ), o === i) break;
          i = o;
        }
        i !== null && a.stopPropagation();
      } else
        hf(
          t,
          e,
          a,
          null,
          n
        );
    }
  }
  function Df(t) {
    return t = Ya(t), Bf(t);
  }
  var Yr = null;
  function Bf(t) {
    if (Yr = null, t = ht(t), t !== null) {
      var e = d(t);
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
    return Yr = t, null;
  }
  function Tg(t) {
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
        switch (zt()) {
          case ae:
            return 2;
          case we:
            return 8;
          case ue:
          case $t:
            return 32;
          case Xt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Uf = !1, ni = null, ai = null, li = null, fo = /* @__PURE__ */ new Map(), ho = /* @__PURE__ */ new Map(), ii = [], db = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Mg(t, e) {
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
        fo.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ho.delete(e.pointerId);
    }
  }
  function mo(t, e, n, a, i, o) {
    return t === null || t.nativeEvent !== o ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [i]
    }, e !== null && (e = Ot(e), e !== null && Sg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t);
  }
  function hb(t, e, n, a, i) {
    switch (e) {
      case "focusin":
        return ni = mo(
          ni,
          t,
          e,
          n,
          a,
          i
        ), !0;
      case "dragenter":
        return ai = mo(
          ai,
          t,
          e,
          n,
          a,
          i
        ), !0;
      case "mouseover":
        return li = mo(
          li,
          t,
          e,
          n,
          a,
          i
        ), !0;
      case "pointerover":
        var o = i.pointerId;
        return fo.set(
          o,
          mo(
            fo.get(o) || null,
            t,
            e,
            n,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return o = i.pointerId, ho.set(
          o,
          mo(
            ho.get(o) || null,
            t,
            e,
            n,
            a,
            i
          )
        ), !0;
    }
    return !1;
  }
  function Ag(t) {
    var e = ht(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, gl(t.priority, function() {
              Eg(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = m(n), e !== null) {
            t.blockedOn = e, gl(t.priority, function() {
              Eg(n);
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
  function jr(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Df(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Ga = a, n.target.dispatchEvent(a), Ga = null;
      } else
        return e = Ot(n), e !== null && Sg(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function Rg(t, e, n) {
    jr(t) && n.delete(e);
  }
  function mb() {
    Uf = !1, ni !== null && jr(ni) && (ni = null), ai !== null && jr(ai) && (ai = null), li !== null && jr(li) && (li = null), fo.forEach(Rg), ho.forEach(Rg);
  }
  function Fr(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Uf || (Uf = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      mb
    )));
  }
  var Vr = null;
  function Cg(t) {
    Vr !== t && (Vr = t, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Vr === t && (Vr = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], a = t[e + 1], i = t[e + 2];
          if (typeof a != "function") {
            if (Bf(a || n) === null)
              continue;
            break;
          }
          var o = Ot(n);
          o !== null && (t.splice(e, 3), e -= 3, gc(
            o,
            {
              pending: !0,
              data: i,
              method: n.method,
              action: a
            },
            a,
            i
          ));
        }
      }
    ));
  }
  function vu(t) {
    function e(E) {
      return Fr(E, t);
    }
    ni !== null && Fr(ni, t), ai !== null && Fr(ai, t), li !== null && Fr(li, t), fo.forEach(e), ho.forEach(e);
    for (var n = 0; n < ii.length; n++) {
      var a = ii[n];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ii.length && (n = ii[0], n.blockedOn === null); )
      Ag(n), n.blockedOn === null && ii.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var i = n[a], o = n[a + 1], f = i[S] || null;
        if (typeof o == "function")
          f || Cg(n);
        else if (f) {
          var g = null;
          if (o && o.hasAttribute("formAction")) {
            if (i = o, f = o[S] || null)
              g = f.formAction;
            else if (Bf(i) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? n[a + 1] = g : (n.splice(a, 3), a -= 3), Cg(n);
        }
      }
  }
  function zg() {
    function t(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(f) {
            return i = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      i !== null && (i(), i = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var o = navigation.currentEntry;
        o && o.url != null && navigation.navigate(o.url, {
          state: o.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, i = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), i !== null && (i(), i = null);
      };
    }
  }
  function Lf(t) {
    this._internalRoot = t;
  }
  Qr.prototype.render = Lf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var n = e.current, a = Sa();
    xg(n, a, t, e, null, null);
  }, Qr.prototype.unmount = Lf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      xg(t.current, 2, null, t, null, null), Or(), e[Y] = null;
    }
  };
  function Qr(t) {
    this._internalRoot = t;
  }
  Qr.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = ml();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < ii.length && e !== 0 && e < ii[n].priority; n++) ;
      ii.splice(n, 0, t), n === 0 && Ag(t);
    }
  };
  var Og = u.version;
  if (Og !== "19.3.1")
    throw Error(
      r(
        527,
        Og,
        "19.3.1"
      )
    );
  St.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = y(e), t = t !== null ? x(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var gb = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: it,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Zr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Zr.isDisabled && Zr.supportsFiber)
      try {
        $e = Zr.inject(
          gb
        ), Ie = Zr;
      } catch {
      }
  }
  return vo.createRoot = function(t, e) {
    if (!c(t)) throw Error(r(299));
    var n = !1, a = "", i = b0, o = x0, f = w0;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (o = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = yg(
      t,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      i,
      o,
      f,
      zg
    ), t[Y] = e.current, df(t), new Lf(e);
  }, vo.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(r(299));
    var a = !1, i = "", o = b0, f = x0, g = w0, E = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (g = n.onRecoverableError), n.formState !== void 0 && (E = n.formState)), e = yg(
      t,
      1,
      !0,
      e,
      n ?? null,
      a,
      i,
      E,
      o,
      f,
      g,
      zg
    ), e.context = bg(null), n = e.current, a = Sa(), a = $a(a), i = jl(a), i.callback = null, Fl(n, i, a), n = a, e.current.lanes = n, vn(e, n), rl(e), t[Y] = e.current, df(t), new Qr(e);
  }, vo.version = "19.3.1", vo;
}
var Xg;
function Tb() {
  if (Xg) return qf.exports;
  Xg = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (u) {
        console.error(u);
      }
  }
  return l(), qf.exports = Eb(), qf.exports;
}
var Zv = Tb(), Mb = Qv();
const Eo = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function ri(l, u) {
  const s = [];
  let r = 0, c = 0;
  for (let d = 0; d < l.length; d++) {
    const h = l[d];
    h === "(" ? r++ : h === ")" ? r-- : h === u && r === 0 && (s.push(l.slice(c, d)), c = d + 1);
  }
  return s.push(l.slice(c)), s.map((d) => d.trim()).filter(Boolean);
}
const Mo = (l, u) => l.endsWith("%") ? u * parseFloat(l) / 100 : parseFloat(l) || 0;
function pu(l, u) {
  if (!l) return u / 2;
  const s = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(l);
  return s ? u * Number(s[1]) / 100 + (s[2] === "-" ? -1 : 1) * Number(s[3]) : /^-?[\d.]/.test(l) ? Mo(l, u) : l === "left" || l === "top" ? 0 : l === "right" || l === "bottom" ? u : u / 2;
}
function wd(l, u, s) {
  let [r, c, d, h] = ri(l, " ");
  return h ? [r === "right" ? u - pu(c, u) : pu(c, u), d === "bottom" ? s - pu(h, s) : pu(h, s)] : ((r === "top" || r === "bottom" || c === "left" || c === "right") && ([r, c] = [c, r]), [pu(r, u), pu(c, s)]);
}
const Gg = /* @__PURE__ */ new WeakMap();
function Eu(l, u = "") {
  const s = Gg.get(l);
  if (s && s.key === u) return s.ok;
  let r = !1;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const d = c.getContext("2d", { willReadFrequently: !0 });
    d && (d.drawImage(l, 0, 0, 1, 1), d.getImageData(0, 0, 1, 1), r = !0);
  } catch {
  }
  return Gg.set(l, { key: u, ok: r }), r;
}
const jf = /* @__PURE__ */ new WeakMap();
function Sd(l, u) {
  if (l.complete) return l.naturalWidth > 0;
  if (!u) return !1;
  let s = jf.get(l);
  if (!s) {
    const r = s = /* @__PURE__ */ new Set();
    jf.set(l, r), l.addEventListener(
      "load",
      () => {
        jf.delete(l), r.forEach((c) => c());
      },
      { once: !0 }
    );
  }
  return s.add(u), !1;
}
const Ab = (l) => {
  try {
    const u = new URL(l, location.href);
    return u.protocol === "data:" || u.protocol === "blob:" || u.origin === location.origin;
  } catch {
    return !1;
  }
}, Kr = /* @__PURE__ */ new Map();
function Kv(l) {
  let u = Kr.get(l);
  return u || (Kr.size > 200 && Kr.clear(), u = new Image(), Ab(l) || (u.crossOrigin = "anonymous"), u.decoding = "async", u.src = l, Kr.set(l, u)), u;
}
function Yg(l, u, s, r, c, d, h) {
  const m = h.objectFit;
  let p = c.w, y = c.h;
  if (m !== "fill") {
    const z = Math.min(c.w / s, c.h / r), D = m === "cover" ? Math.max(c.w / s, c.h / r) : m === "none" ? 1 : m === "scale-down" ? Math.min(1, z) : z;
    p = s * D, y = r * D;
  }
  const [x, v] = wd(h.objectPosition, c.w - p, c.h - y), w = d > 0 || p > c.w + 0.5 || y > c.h + 0.5;
  w && (l.save(), l.beginPath(), l.roundRect(c.x, c.y, c.w, c.h, d), l.clip()), l.drawImage(u, c.x + x, c.y + v, p, y), w && l.restore();
}
const jg = /* @__PURE__ */ new WeakMap();
let Fg = !1;
function Rb(l, u, s, r, c, d) {
  if (Fg) return;
  const h = `${s}|${d}|${Math.round(r.w)}x${Math.round(r.h)}`;
  let m = jg.get(u);
  if (!m || m.key !== h) {
    const p = u.cloneNode(!0), y = [u, ...u.querySelectorAll("*")], x = [p, ...p.querySelectorAll("*")];
    y.forEach((w, z) => {
      const D = getComputedStyle(w), B = x[z];
      B.removeAttribute("class"), B.style.fill = D.fill, B.style.stroke = D.stroke, B.style.animation = "none";
    }), p.setAttribute("xmlns", "http://www.w3.org/2000/svg"), p.setAttribute("width", String(r.w)), p.setAttribute("height", String(r.h)), p.style.color = s;
    const v = new Image();
    v.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(p))}`, m = { key: h, image: v }, jg.set(u, m);
  }
  Sd(m.image, c) && (Eu(m.image) ? l.drawImage(m.image, r.x, r.y, r.w, r.h) : Fg = !0);
}
function Vg(l, u) {
  const s = [];
  for (const r of l) {
    const c = ri(r, " "), d = [];
    for (; c.length && /^-?[\d.]+(%|px)$/.test(c[c.length - 1]); ) d.unshift(c.pop());
    if (!c.length) continue;
    const h = c.join(" ").replace(/currentcolor/gi, u);
    d.length || s.push({ color: h, at: null, px: !1 });
    for (const m of d) s.push({ color: h, at: parseFloat(m), px: m.endsWith("px") });
  }
  return s.length > 1 ? s : null;
}
function Cb(l, u) {
  const s = /^url\((['"]?)(.*)\1\)$/.exec(l);
  if (s) return { kind: "url", src: s[2] };
  const r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(l);
  if (!r) return null;
  const c = !!r[1], d = ri(r[3], ","), h = d[0] ?? "", m = h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), p = m === "" && h !== "";
  if (r[2] === "linear") {
    let D = Math.PI, B = "", Z = p;
    if (/^to\s/.test(m)) {
      const N = /top/.test(m) ? "t" : /bottom/.test(m) ? "b" : "", L = /left/.test(m) ? "l" : /right/.test(m) ? "r" : "";
      N && L ? B = N + L : D = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[N || L] ?? Math.PI, Z = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)) {
      const N = parseFloat(m);
      D = m.endsWith("turn") ? N * Math.PI * 2 : m.endsWith("grad") ? N * Math.PI / 200 : m.endsWith("rad") ? N : N * Math.PI / 180, Z = !0;
    }
    const F = Vg(Z ? d.slice(1) : d, u);
    return F && { kind: "linear", repeating: c, stops: F, angle: D, corner: B };
  }
  const y = p || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m), [x = "", v = "center"] = y ? m.split(/\s*\bat\s+/) : [], w = x.match(/-?[\d.]+(px|%)/g) ?? [], z = Vg(y ? d.slice(1) : d, u);
  return z && {
    kind: "radial",
    repeating: c,
    stops: z,
    circle: /circle/.test(x) || w.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(x)?.[0] ?? "farthest-corner",
    size: w,
    at: v
  };
}
const Jr = /* @__PURE__ */ new Map();
function zb(l) {
  const u = l.backgroundImage, s = /currentcolor/i.test(u) ? `${u}|${l.color}` : u;
  let r = Jr.get(s);
  return r || (Jr.size > 300 && Jr.clear(), r = ri(u, ",").map((c) => Cb(c, l.color)), Jr.set(s, r)), r;
}
function Qg(l) {
  const u = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(l);
  if (u) return `rgba(${u[1]}, ${u[2]}, ${u[3]}, 0)`;
  const s = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(l);
  return s ? `${s[1]} / 0)` : l;
}
function Zg(l, u, s, r = 1) {
  const c = l.map((x) => x.at === null ? null : x.px ? x.at / Math.max(u, 1e-6) : x.at / 100);
  c[0] === null && (c[0] = 0), c[c.length - 1] === null && (c[c.length - 1] = 1);
  for (let x = 1; x < c.length; x++) {
    if (c[x] === null) {
      let v = x;
      for (; c[v] === null; ) v++;
      const w = c[x - 1], z = Math.max(c[v], w);
      for (let D = x; D < v; D++) c[D] = w + (z - w) * (D - x + 1) / (v - x + 1);
    }
    c[x] = Math.max(c[x], c[x - 1]);
  }
  let d = [];
  l.forEach((x, v) => {
    const w = c[v], z = l[v - 1], D = l[v + 1], B = !Eo(x.color), Z = B && !!z && Eo(z.color), F = B && !!D && Eo(D.color);
    Z && d.push([w, Qg(z.color)]), F && d.push([w, Qg(D.color)]), !Z && !F && d.push([w, x.color]);
  });
  let h = d[0][0], m = d[d.length - 1][0];
  const p = m - h;
  if (s && p > 1e-4) {
    const x = Math.floor(-h / p), v = Math.ceil((r - h) / p) - x;
    if (v > 200) return null;
    const w = d;
    d = [];
    for (let z = x; z < x + v; z++) for (const [D, B] of w) d.push([D + z * p, B]);
    h += x * p, m = h + v * p;
  }
  const y = Math.max(m - h, 0.02 / Math.max(u, 1e-6));
  return { from: h, to: h + y, stops: d.map(([x, v]) => [Math.min(1, Math.max(0, (x - h) / y)), v]) };
}
function Ob(l, u, s, r) {
  if (u.kind === "linear") {
    let D = u.angle;
    if (u.corner) {
      const P = Math.atan2(r, s);
      D = { tr: P, br: Math.PI - P, bl: Math.PI + P, tl: -P }[u.corner] ?? P;
    }
    const B = Math.sin(D), Z = Math.cos(D), F = Math.abs(s * B) + Math.abs(r * Z), N = Zg(u.stops, F, u.repeating);
    if (!N) return;
    const L = (P) => s / 2 + B * F * (P - 0.5), q = (P) => r / 2 - Z * F * (P - 0.5), H = l.createLinearGradient(L(N.from), q(N.from), L(N.to), q(N.to));
    for (const [P, lt] of N.stops) H.addColorStop(P, lt);
    l.fillStyle = H, l.fillRect(0, 0, s, r);
    return;
  }
  const [c, d] = wd(u.at, s, r), h = [Math.abs(c), Math.abs(s - c)], m = [Math.abs(d), Math.abs(r - d)], p = u.extent.startsWith("closest") ? Math.min : Math.max;
  let y = p(...h), x = p(...m);
  if (u.size.length ? (y = Mo(u.size[0], s), x = u.size[1] ? Mo(u.size[1], r) : y) : u.circle ? y = x = u.extent.endsWith("corner") ? Math.hypot(y, x) : p(y, x) : u.extent.endsWith("corner") && (y *= Math.SQRT2, x *= Math.SQRT2), y < 0.01 || x < 0.01) return;
  const v = Zg(u.stops, y, u.repeating, Math.hypot(Math.max(...h) / y, Math.max(...m) / x));
  if (!v) return;
  const w = Math.max(0, y * v.from), z = l.createRadialGradient(0, 0, w, 0, 0, Math.max(y * v.to, w + 1e-3));
  for (const [D, B] of v.stops) z.addColorStop(D, B);
  l.save(), l.translate(c, d), l.scale(1, x / y), l.fillStyle = z, l.fillRect(-c, -d * y / x, s, r * y / x), l.restore();
}
function _b(l, u, s, r, c) {
  const d = zb(u), h = ri(u.backgroundSize, ","), m = ri(u.backgroundPosition, ","), p = ri(u.backgroundRepeat, ",");
  for (let y = d.length - 1; y >= 0; y--) {
    const x = d[y];
    if (!x) continue;
    let v = null, w = s.w, z = s.h;
    if (x.kind === "url") {
      if (v = Kv(x.src), !Sd(v, c) || !Eu(v)) continue;
      w = v.naturalWidth, z = v.naturalHeight;
    }
    const D = h[y % h.length] ?? "auto";
    if (D === "cover" || D === "contain") {
      const tt = (D === "cover" ? Math.max : Math.min)(s.w / w, s.h / z);
      w *= tt, z *= tt;
    } else {
      const [tt = "auto", K = "auto"] = ri(D, " "), vt = w / z;
      tt !== "auto" && (w = Mo(tt, s.w)), K !== "auto" && (z = Mo(K, s.h)), v && tt !== "auto" && K === "auto" && (z = w / vt), v && tt === "auto" && K !== "auto" && (w = z * vt);
    }
    if (!(w >= 0.5 && z >= 0.5)) continue;
    const [B, Z] = wd(m[y % m.length] ?? "0% 0%", s.w - w, s.h - z), F = p[y % p.length] ?? "repeat", [N, L = N] = F.split(" "), q = F !== "repeat-y" && N !== "no-repeat", H = F !== "repeat-x" && L !== "no-repeat", P = s.x + B, lt = s.y + Z, ut = q ? Math.floor((r.x - P) / w) : 0, Et = q ? Math.floor((r.x + r.w - P - 0.01) / w) : 0, _t = H ? Math.floor((r.y - lt) / z) : 0, Lt = H ? Math.floor((r.y + r.h - lt - 0.01) / z) : 0;
    if (!((Et - ut + 1) * (Lt - _t + 1) > 400))
      try {
        for (let tt = _t; tt <= Lt; tt++)
          for (let K = ut; K <= Et; K++)
            l.save(), l.translate(P + K * w, lt + tt * z), v ? l.drawImage(v, 0, 0, w, z) : Ob(l, x, w, z), l.restore();
      } catch {
        l.restore();
      }
  }
}
function Nb(l, u, s, r, c, d, h, m) {
  const p = u.textContent ?? "";
  let y = p.replace(/\s+/g, " ").trim();
  if (!y) return;
  m.selectNodeContents(u);
  const x = [...m.getClientRects()].filter((L) => L.width > 0.5);
  if (!x.some(h)) return;
  const v = s.textTransform;
  v === "uppercase" ? y = y.toLocaleUpperCase(d) : v === "lowercase" ? y = y.toLocaleLowerCase(d) : v === "capitalize" && (y = y.replace(/(^|\s)(\S)/g, (L, q, H) => q + H.toUpperCase()));
  const w = s.direction === "rtl";
  l.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, "letterSpacing" in l && (l.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing), l.direction = w ? "rtl" : "ltr", l.textAlign = "left", l.fillStyle = s.color, l.textBaseline = "alphabetic";
  const z = l.measureText("Hgİş"), D = z.fontBoundingBoxAscent, B = z.fontBoundingBoxDescent, Z = l.measureText(" ").width, F = y.split(" ");
  let N = 0;
  x.forEach((L, q) => {
    let H = "";
    if (q === x.length - 1) H = F.slice(N).join(" ");
    else
      for (; N < F.length; ) {
        const ut = H ? `${H} ${F[N]}` : F[N];
        if (H && l.measureText(ut).width > L.width + 1) break;
        H = ut, N++;
      }
    if (!H || !h(L)) return;
    const P = q === 0 && !w && /^\s/.test(p) && L.width - l.measureText(H).width > Z * 0.5 ? Z : 0, lt = L.top - c + (L.height - (D + B)) / 2 + D;
    l.fillText(H, L.left - r + P, lt);
  });
}
let Ol;
function Db(l, u, s, r) {
  const c = l.getTransform(), d = c.a, h = c.d, m = Math.max(0, Math.floor(u.x * d + c.e)), p = Math.max(0, Math.floor(u.y * h + c.f)), y = Math.min(l.canvas.width, Math.ceil((u.x + u.w) * d + c.e)) - m, x = Math.min(l.canvas.height, Math.ceil((u.y + u.h) * h + c.f)) - p;
  if (y < 1 || x < 1) return;
  const v = Math.ceil(r * d * 3);
  Ol ??= document.createElement("canvas"), Ol.width = y + 2 * v, Ol.height = x + 2 * v;
  const w = Ol.getContext("2d");
  w && (w.imageSmoothingEnabled = !1, w.drawImage(l.canvas, m, p, y, x, v, v, y, x), w.drawImage(Ol, v, v, 1, x, 0, v, v, x), w.drawImage(Ol, v + y - 1, v, 1, x, v + y, v, v, x), w.drawImage(Ol, 0, v, y + 2 * v, 1, 0, 0, y + 2 * v, v), w.drawImage(Ol, 0, v + x - 1, y + 2 * v, 1, 0, v + x, y + 2 * v, v), l.save(), l.beginPath(), l.roundRect(u.x, u.y, u.w, u.h, s), l.clip(), l.setTransform(1, 0, 0, 1, 0, 0), l.globalAlpha = 1, l.clearRect(m, p, y, x), l.filter = `blur(${r * d}px)`, l.drawImage(Ol, m - v, p - v), l.restore());
}
function Bb(l, u) {
  const s = l.position !== "static", r = (s || u) && l.zIndex !== "auto" && parseInt(l.zIndex, 10) || 0;
  return r ? [r < 0 ? 0 : 3, r] : [s || l.opacity !== "1" || l.transform !== "none" || l.filter !== "none" || l.isolation === "isolate" || (l.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function Ub(l, u) {
  if (!l || l === "none") return null;
  const s = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(l);
  if (s) {
    const B = new Path2D();
    return B.addPath(new Path2D(s[1]), new DOMMatrix().translate(u.x, u.y)), B;
  }
  const r = /^inset\((.*)\)$/s.exec(l);
  if (!r) return null;
  const [c, d = ""] = r[1].split(/\s+round\s+/), h = (B, Z) => B.endsWith("%") ? parseFloat(B) / 100 * Z : parseFloat(B) || 0, m = c.trim().split(/\s+/), p = h(m[0], u.h), y = h(m[1] ?? m[0], u.w), x = h(m[2] ?? m[0], u.h), v = h(m[3] ?? m[1] ?? m[0], u.w), w = Math.max(0, u.w - v - y), z = Math.max(0, u.h - p - x), D = new Path2D();
  return D.roundRect(u.x + v, u.y + p, w, z, Math.min(d ? h(d.trim().split(/\s+/)[0], Math.min(w, z)) : 0, w / 2, z / 2)), D;
}
const Kg = (l) => l.width <= 0 || l.height <= 0 || l.width <= 1 && l.height <= 1;
let Ff;
function Lb(l) {
  if (Ff?.of === l) return Ff.is;
  let u;
  try {
    u = Intl.getCanonicalLocales(l)[0];
  } catch {
  }
  return Ff = { of: l, is: u }, u;
}
function ys(l, u, s) {
  const { origin: r, region: c, pinnedIn: d, skip: h, onStale: m, cacheKey: p = document.documentElement.className, found: y } = s, x = r.left, v = r.top, w = [], z = (N) => !c || N.right > c.left && N.left < c.right && N.bottom > c.top && N.top < c.bottom, D = Lb(document.documentElement.lang), B = document.createRange(), Z = (N, L, q = !1, H = getComputedStyle(N), P) => {
    if (h?.(N) || H.display === "none" || H.visibility === "hidden") return;
    const lt = L * Number(H.opacity);
    if (lt < 0.01) return;
    if (!q && N !== u && (H.position === "fixed" || H.position === "sticky")) {
      w.push({ element: N, opacity: L }), y?.pinned.push(N);
      return;
    }
    const ut = () => {
      const tt = /flex|grid/.test(H.display), K = [];
      for (const vt of N.childNodes) {
        if (!(vt instanceof Element)) {
          K.push({ node: vt, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const rt = getComputedStyle(vt);
        let V;
        if (rt.position !== "fixed" && rt.position !== "sticky" && rt.display !== "contents" && (V = vt.getBoundingClientRect(), Kg(V) || !z(V)))
          continue;
        const [I, nt] = Bb(rt, tt);
        K.push({ node: vt, childStyle: rt, layer: I, z: nt, rect: V });
      }
      K.sort((vt, rt) => vt.layer - rt.layer || vt.z - rt.z);
      for (const { node: vt, childStyle: rt, rect: V } of K)
        rt ? Z(vt, lt, !1, rt, V) : vt.nodeType === Node.TEXT_NODE && (l.globalAlpha = lt, Nb(l, vt, H, x, v, D, z, B));
    };
    if (H.display === "contents") {
      ut();
      return;
    }
    const Et = P ?? N.getBoundingClientRect();
    if (Kg(Et) || !z(Et)) return;
    if (y) {
      if (q) y.touched = !0;
      else if (!y.loose) {
        const tt = N.style;
        y.loose = H.animationName !== "none" || H.backgroundImage !== "none" && H.backgroundAttachment.includes("fixed") || !!tt && !!(tt.transform || tt.translate || tt.rotate || tt.scale);
      }
    }
    const _t = { x: Et.left - x, y: Et.top - v, w: Et.width, h: Et.height }, Lt = Ub(H.clipPath, _t);
    Lt && (l.save(), l.clip(Lt));
    try {
      F(N, H, Et, _t, lt, ut);
    } finally {
      Lt && l.restore();
    }
  }, F = (N, L, q, H, P, lt) => {
    const ut = Math.min(parseFloat(L.borderTopLeftRadius) || 0, q.width / 2, q.height / 2), Et = /blur\(([\d.]+)px\)/.exec(L.backdropFilter);
    Et && Db(l, H, ut, Number(Et[1])), l.globalAlpha = P;
    const _t = L.backgroundClip !== "text";
    if (_t && Eo(L.backgroundColor) && (l.beginPath(), l.roundRect(H.x, H.y, H.w, H.h, ut), l.fillStyle = L.backgroundColor, l.fill()), _t && L.backgroundImage !== "none") {
      const K = { ...H };
      c && (K.x = Math.max(H.x, c.left - x), K.y = Math.max(H.y, c.top - v), K.w = Math.min(H.x + H.w, c.right - x) - K.x, K.h = Math.min(H.y + H.h, c.bottom - v) - K.y);
      const vt = L.backgroundAttachment.includes("fixed") ? { x: -x, y: -v, w: innerWidth, h: innerHeight } : H;
      l.save(), l.beginPath(), l.roundRect(H.x, H.y, H.w, H.h, ut), l.clip(), _b(l, L, vt, K, m), l.restore();
    }
    const Lt = parseFloat(L.borderTopWidth) || 0;
    if (Lt > 0 && L.borderTopStyle !== "none" && Eo(L.borderTopColor) && (l.beginPath(), l.roundRect(H.x + Lt / 2, H.y + Lt / 2, H.w - Lt, H.h - Lt, Math.max(0, ut - Lt / 2)), l.lineWidth = Lt, l.strokeStyle = L.borderTopColor, l.setLineDash(L.borderTopStyle === "dashed" ? [4, 3] : []), l.stroke(), l.setLineDash([])), N instanceof SVGSVGElement) {
      Rb(l, N, L.color, H, m, p);
      return;
    }
    if (N instanceof HTMLCanvasElement) {
      N.width && N.height && Eu(N) && l.drawImage(N, H.x, H.y, H.w, H.h);
      return;
    }
    if (N instanceof HTMLImageElement) {
      const K = N.currentSrc || N.src;
      if (!K) return;
      const vt = N.complete && N.naturalWidth && Eu(N, K) ? N : Kv(K);
      Sd(vt, m) && Eu(vt, K) && Yg(l, vt, vt.naturalWidth, vt.naturalHeight, H, ut, L);
      return;
    }
    if (N instanceof HTMLVideoElement) {
      N.readyState >= 2 && N.videoWidth && Eu(N, N.currentSrc) && Yg(l, N, N.videoWidth, N.videoHeight, H, ut, L);
      return;
    }
    const tt = N !== u && L.overflow !== "visible" && N !== document.body && N !== document.documentElement;
    tt && (l.save(), l.beginPath(), l.roundRect(H.x, H.y, H.w, H.h, ut), l.clip()), lt(), tt && l.restore();
  };
  Z(u, 1);
  for (let N = 0; N < w.length; N++) {
    if (d) {
      const L = w[N].element.getBoundingClientRect();
      if (!(L.right > d.left && L.left < d.right && L.bottom > d.top && L.top < d.bottom)) continue;
    }
    Z(w[N].element, w[N].opacity, !0);
  }
  l.globalAlpha = 1;
}
function Hb(l, u, s, r, c) {
  ys(l, u, {
    ...c,
    origin: s,
    region: { left: s.left - r, top: s.top - r, right: s.left + s.width + r, bottom: s.top + s.height + r }
  });
}
function Ja(l, u, { omega: s, zeta: r }, c) {
  const d = l.x - u;
  if (r > 0.9995) {
    const p = l.v + s * d, y = Math.exp(-s * c);
    l.x = u + (d + p * c) * y, l.v = (l.v - s * p * c) * y;
  } else {
    const p = s * Math.sqrt(1 - r * r), y = (l.v + r * s * d) / p, x = Math.exp(-r * s * c), v = Math.cos(p * c), w = Math.sin(p * c), z = (d * v + y * w) * x;
    l.x = u + z, l.v = x * p * (y * v - d * w) - r * s * z;
  }
  const h = Math.max(1, Math.abs(u)), m = Math.abs(l.x - u) < 5e-4 * h && Math.abs(l.v) < 5e-3 * h;
  return m && (l.x = u, l.v = 0), !m;
}
const To = {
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
}, od = { ...To, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...To });
({ ...od });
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
function Jv(l) {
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
}, Vf = /* @__PURE__ */ new WeakSet(), kb = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function Jg(l, u, s = 0.55) {
  return u > 0 ? Math.sign(l) * u * (1 - 1 / (Math.abs(l) * s / u + 1)) : 0;
}
const Pn = (l, u, s) => l + (u - l) * s, yt = (l, u = 0, s = 1) => Math.max(u, Math.min(s, l)), dl = (l, u, s) => {
  const r = yt((s - l) / (u - l));
  return r * r * (3 - 2 * r);
}, yu = (l, u, s) => [Pn(l[0], u[0], s), Pn(l[1], u[1], s), Pn(l[2], u[2], s)], qb = (l) => `rgb(${Math.round(l[0] * 255)} ${Math.round(l[1] * 255)} ${Math.round(l[2] * 255)})`, Xb = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function Ed(l) {
  for (let u = l; u; u = u.parentElement) {
    const s = getComputedStyle(u).backgroundColor;
    if (Xb(s)) return s;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const wo = 120, Wg = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], Gb = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, Yb = `#version 300 es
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
function jb() {
  const l = document.createElement("canvas"), u = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!u) return null;
  const s = (b, S) => {
    const Y = u.createShader(b);
    return Y ? (u.shaderSource(Y, S), u.compileShader(Y), Y) : null;
  }, r = s(u.VERTEX_SHADER, Gb), c = s(u.FRAGMENT_SHADER, Yb), d = u.createProgram();
  if (!r || !c || !d) return null;
  if (u.attachShader(d, r), u.attachShader(d, c), u.linkProgram(d), !u.getProgramParameter(d, u.LINK_STATUS)) {
    for (const b of [r, c]) u.getShaderParameter(b, u.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", u.getShaderInfoLog(b));
    return null;
  }
  u.useProgram(d), u.bindBuffer(u.ARRAY_BUFFER, u.createBuffer()), u.bufferData(u.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), u.STATIC_DRAW);
  const h = u.getAttribLocation(d, "a");
  u.enableVertexAttribArray(h), u.vertexAttribPointer(h, 2, u.FLOAT, !1, 0, 0);
  const m = () => {
    const b = document.createElement("canvas");
    return { canvas: b, ctx: b.getContext("2d") };
  }, p = (b) => {
    u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_S, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_WRAP_T, u.CLAMP_TO_EDGE), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, u.LINEAR), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, b ? u.LINEAR_MIPMAP_LINEAR : u.LINEAR);
  }, y = (b) => {
    const S = u.createTexture();
    return u.bindTexture(u.TEXTURE_2D, S), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, 1, 1, 0, u.RGBA, u.UNSIGNED_BYTE, new Uint8Array(4)), p(b), b && u.generateMipmap(u.TEXTURE_2D), S;
  }, x = m(), v = (b, S, Y, j) => {
    const M = S.width, X = S.height;
    if (!b.tex || b.w !== M || b.h !== X ? (b.tex && u.deleteTexture(b.tex), b.tex = u.createTexture(), u.bindTexture(u.TEXTURE_2D, b.tex), p(Y), u.texStorage2D(u.TEXTURE_2D, Y ? Math.floor(Math.log2(Math.max(M, X))) + 1 : 1, u.RGBA8, M, X), b.w = M, b.h = X, j = null) : u.bindTexture(u.TEXTURE_2D, b.tex), j && x.ctx) {
      const Q = Math.min(M, Math.max(x.canvas.width, j.w)), et = Math.min(X, Math.max(x.canvas.height, j.h));
      (x.canvas.width !== Q || x.canvas.height !== et) && (x.canvas.width = Q, x.canvas.height = et), j = { x: Math.min(j.x, M - Q), y: Math.min(j.y, X - et), w: Q, h: et };
      const ft = x.ctx;
      ft.globalCompositeOperation = "copy", ft.imageSmoothingEnabled = !1, ft.drawImage(S, j.x, j.y, j.w, j.h, 0, 0, j.w, j.h), u.texSubImage2D(u.TEXTURE_2D, 0, j.x, X - j.y - j.h, u.RGBA, u.UNSIGNED_BYTE, x.canvas);
    } else
      j = null, u.texSubImage2D(u.TEXTURE_2D, 0, 0, 0, u.RGBA, u.UNSIGNED_BYTE, S);
    return Y && u.generateMipmap(u.TEXTURE_2D), j ?? null;
  }, w = m(), z = m();
  if (!w.ctx || !z.ctx) return null;
  const D = 12, B = /* @__PURE__ */ new Map();
  let Z = 0;
  const F = (b, S) => {
    const Y = m();
    return Y.canvas.width = b, Y.canvas.height = S, Y;
  }, N = (b, S, Y, j) => {
    const M = `${b}x${S}|${Y}x${j}`;
    let X = B.get(M);
    if (!X) {
      if (B.size >= D) {
        let Q = "", et = 1 / 0;
        for (const [ct, ht] of B) ht.used < et && ([Q, et] = [ct, ht.used]);
        const ft = B.get(Q);
        for (const ct of ft ? [ft.back, ft.front] : []) ct && (ct.canvas.width = ct.canvas.height = 0);
        B.delete(Q);
      }
      B.set(M, X = { back: F(b, S), front: null, used: 0 });
    }
    return Y && !X.front && (X.front = F(Y, j)), X.used = ++Z, X;
  }, L = { most: 2 }, q = (b, S) => {
    const Y = b.refraction;
    if (!Y || b.blob?.material || yt(Y.blurMix ?? 1) < 1) return 0;
    const j = Math.max(0, Y.blur ?? 0) * Math.min(1, Math.max(0.05, b.tune?.frostEdge ?? 1)) * S;
    return j > 0 ? yt(Math.floor(Math.log2(j * 0.8) - 0.5), 0, L.most) : 0;
  }, H = /* @__PURE__ */ new Map(), P = m();
  if (!P.ctx) return null;
  const lt = [], ut = /* @__PURE__ */ new Map(), Et = 0.5, _t = 400, Lt = 2e3;
  let tt = !1, K = !1;
  const vt = { back: y(!0), front: y(!1) };
  u.activeTexture(u.TEXTURE3), u.bindTexture(u.TEXTURE_2D, vt.front), u.activeTexture(u.TEXTURE0);
  const rt = 120;
  u.pixelStorei(u.UNPACK_FLIP_Y_WEBGL, !0), u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), u.uniform1i(u.getUniformLocation(d, "uBack"), 0), u.uniform1i(u.getUniformLocation(d, "uFront"), 1), u.uniform1i(u.getUniformLocation(d, "uAround"), 2);
  const V = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  u.uniform1i(u.getUniformLocation(d, "uFrostPic"), 3);
  const I = u.getUniformLocation(d, "uFrostPass");
  let nt = 0;
  const dt = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, Ht = (b, S) => {
    if (dt.broken) return !1;
    if (dt.tex && dt.w >= b && dt.h >= S) return !0;
    const Y = Math.max(dt.w, b), j = Math.max(dt.h, S);
    return dt.tex && u.deleteTexture(dt.tex), dt.tex = u.createTexture(), u.activeTexture(u.TEXTURE3), u.bindTexture(u.TEXTURE_2D, dt.tex), p(!1), u.texStorage2D(u.TEXTURE_2D, 1, u.RGBA8, Y, j), dt.fbo ??= u.createFramebuffer(), u.bindFramebuffer(u.FRAMEBUFFER, dt.fbo), u.framebufferTexture2D(u.FRAMEBUFFER, u.COLOR_ATTACHMENT0, u.TEXTURE_2D, dt.tex, 0), dt.broken = u.checkFramebufferStatus(u.FRAMEBUFFER) !== u.FRAMEBUFFER_COMPLETE, u.bindFramebuffer(u.FRAMEBUFFER, null), dt.w = Y, dt.h = j, !dt.broken;
  }, It = /* @__PURE__ */ new Map(), Kt = (b) => (It.has(b) || It.set(b, u.getUniformLocation(d, b)), It.get(b) ?? null), mt = [], T = [], J = [], R = (b, S, Y, j, M) => {
    T.push(b), J.push(Y === void 0 ? 1 : j === void 0 ? 2 : M === void 0 ? 3 : 4), mt.push(S, Y ?? 0, j ?? 0, M ?? 0);
  }, st = /* @__PURE__ */ new Map(), bt = () => {
    for (let b = 0; b < T.length; b++) {
      const S = b * 4, Y = mt[S], j = mt[S + 1], M = mt[S + 2], X = mt[S + 3];
      let Q = st.get(T[b]);
      if (Q && Q[0] === Y && Q[1] === j && Q[2] === M && Q[3] === X) continue;
      Q ? [Q[0], Q[1], Q[2], Q[3]] = [Y, j, M, X] : st.set(T[b], Q = [Y, j, M, X]);
      const et = Kt(T[b]);
      J[b] === 1 ? u.uniform1f(et, Y) : J[b] === 2 ? u.uniform2f(et, Y, j) : J[b] === 3 ? u.uniform3f(et, Y, j, M) : u.uniform4f(et, Y, j, M, X);
    }
  }, Mt = /* @__PURE__ */ new WeakMap(), Dt = /* @__PURE__ */ new Set(), it = window.matchMedia("(prefers-reduced-motion: reduce)");
  let St = !1;
  const Me = document.createElement("canvas");
  Me.width = Me.height = 1;
  const ot = Me.getContext("2d", { willReadFrequently: !0 }), xn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, ge = /* @__PURE__ */ new Map(), he = (b) => {
    if (!ot) return [1, 1, 1, 1];
    const S = xn.test(b) && !/currentcolor/i.test(b), Y = S ? ge.get(b) : void 0;
    if (Y) return [Y[0], Y[1], Y[2], Y[3]];
    const j = document.createElement("span");
    j.style.color = b, document.body.appendChild(j);
    const M = getComputedStyle(j).color;
    j.remove(), ot.clearRect(0, 0, 1, 1), ot.fillStyle = M, ot.fillRect(0, 0, 1, 1);
    const [X, Q, et, ft] = ot.getImageData(0, 0, 1, 1).data;
    return S && (ge.size > 400 && ge.clear(), ge.set(b, [X / 255, Q / 255, et / 255, ft / 255])), [X / 255, Q / 255, et / 255, ft / 255];
  }, At = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Qt = { x: 0, y: 0, over: null, id: -1 }, ne = /* @__PURE__ */ new Map();
  let pe = !1;
  const Fe = (b) => b.canvas.parentElement, Ln = (b) => !!b.blob && Math.abs(Qt.x - (b.sx - b.bodyX + b.blob.x)) <= b.blob.hx && Math.abs(Qt.y - (b.sy + b.blob.y)) <= b.blob.hy, Ve = (b, S) => {
    if ((Math.abs(Qt.x - S.sx) > S.hx || Math.abs(Qt.y - S.sy) > S.hy) && !Ln(S)) return !1;
    if (S.free) return !0;
    const Y = Fe(b);
    return !!Y && Qt.over instanceof Node && Y.contains(Qt.over) && !Y.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Nn = (b) => {
    const S = Fe(b);
    for (const [Y, j] of ne) {
      const M = Fe(Y);
      if (Y !== b && !j.free && Y.visible && S && M && M !== S && S.contains(M) && Ve(Y, j)) return !1;
    }
    return !0;
  }, cn = (b, S, Y) => {
    const j = ne.get(b);
    if (!j) return !1;
    const M = j.press || j.key, X = M ? sl.press : 0;
    if (Y) {
      const Q = j.glow.x !== X;
      return j.glow.x = X, j.glow.v = 0, Q;
    }
    return Ja(j.glow, X, M ? { omega: 2 * Math.PI / Math.max(sl.rise, 0.01), zeta: yt(1 - sl.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(sl.fade, 0.01), zeta: 1 }, S);
  }, fn = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Oe = /* @__PURE__ */ new Map(), Le = (b) => {
    if (b <= 0) return To;
    if (b >= 1) return od;
    const S = { ...To };
    for (const Y of Object.keys(S)) S[Y] = Pn(To[Y], od[Y], b);
    return S;
  }, We = (b, S, Y, j, M, X = !1) => {
    const Q = Fe(b);
    if (!Q) return null;
    let et = Oe.get(b);
    et || Oe.set(b, et = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const ft = Q.getBoundingClientRect();
    et.glow.x < 0.08 && (et.spread.x = et.spread.v = 0), et.x = S === void 0 ? 0 : yt(S - (ft.left + ft.width / 2), -ft.width / 2, ft.width / 2), et.y = Y === void 0 ? 0 : yt(Y - (ft.top + ft.height / 2), -ft.height / 2, ft.height / 2), et.choice = !!j, et.halo = X, et.height = (j ?? M ?? Q).offsetHeight, et.small = j ? 0 : 1 - dl(2, 2.4, (M ?? Q).offsetWidth / Math.max(et.height, 1));
    const ct = Le(et.small);
    return et.level = Math.min(Math.max(et.glow.x, 0) + (j ? ct.select : 1), ct.stack), et.hold = ct.hold, se(), et;
  }, mn = (b, S, Y) => {
    const j = Oe.get(b);
    if (!j) return !1;
    if (Y) {
      const ct = j.glow.x !== 0;
      return j.glow.x = j.glow.v = j.spread.x = j.spread.v = j.hold = 0, ct;
    }
    const M = j.by !== -1 || j.key || j.hold > 0, X = j.hold > 0;
    j.hold = Math.max(0, j.hold - S);
    const Q = Le(j.small), et = Ja(j.glow, M ? j.level : 0, { omega: M ? Q.riseSpeed : Q.fadeSpeed, zeta: 1 }, S), ft = Ja(j.spread, M || j.glow.x > 4e-3 ? 1 : 0, { omega: Q.spreadSpeed, zeta: 1 }, S);
    return X || et || ft && j.glow.x > 4e-3;
  }, Tn = (b) => {
    const S = Oe.get(b);
    if (!S || S.glow.x <= 4e-3) return;
    const Y = Le(S.small), j = Math.max(0.5, b.grow ?? 1), M = yt(S.spread.x), X = S.choice ? Y.selectReach + Y.selectSpread * M : Y.reach + Y.spread * M;
    return { x: S.x / j, y: S.y / j, r: S.height * X, amount: Math.max(0, S.glow.x) * Y.amount, blob: 1, halo: S.halo ? { around: "body", amount: Y.halo } : void 0 };
  }, gn = /* @__PURE__ */ new Map(), sa = (b) => {
    let S = gn.get(b);
    return S || gn.set(b, S = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), S;
  }, ta = (b, S) => {
    const Y = b.getBoundingClientRect();
    return { x: Y.left + Y.width / 2 - S.x.x, y: Y.top + Y.height / 2 - S.y.x };
  }, ea = (b, S) => {
    S.by = null, b.held = !1;
  }, Ma = (b, S, Y) => {
    const j = gn.get(b);
    if (!j && b.grow === void 0) return !1;
    const M = Fe(b);
    if (!M) return !1;
    const X = j ?? sa(b);
    X.by && b.pull !== !0 && ea(b, X);
    let Q = 1, et = 1, ft = !1;
    if (Y)
      X.x.x = X.x.v = X.y.x = X.y.v = X.driftX = X.driftY = 0;
    else if (X.by || X.x.x !== 0 || X.y.x !== 0 || X.x.v !== 0 || X.y.v !== 0 || X.driftX !== 0 || X.driftY !== 0) {
      const nn = Math.max(M.offsetWidth, 1), Ee = Math.max(M.offsetHeight, 1), Qe = Math.max(nn, Ee), an = Qe <= sn.smallUntil;
      let le = 0, Xe = 0;
      const kt = X.by;
      if (kt) {
        const Zt = ta(M, X), Ze = an ? kt.nowX - kt.x - (Zt.x - kt.cx) : kt.nowX - yt(kt.nowX, Zt.x - nn / 2, Zt.x + nn / 2), Pt = an ? kt.nowY - kt.y - (Zt.y - kt.cy) : kt.nowY - yt(kt.nowY, Zt.y - Ee / 2, Zt.y + Ee / 2), Ne = an ? sn.smallReach + sn.smallReachPerPx * Qe : Math.min(sn.reachMax, sn.reach + sn.reachPerPx * Qe);
        le = Jg(Ze, Ne, sn.resistance), Xe = Jg(Pt, Ne, sn.resistance), S > 0 && (X.driftX += ((Zt.x - kt.lastX) / S - X.driftX) * Math.min(1, S * sn.driftIn), X.driftY += ((Zt.y - kt.lastY) / S - X.driftY) * Math.min(1, S * sn.driftIn)), kt.lastX = Zt.x, kt.lastY = Zt.y;
      } else
        X.driftX = Math.abs(X.driftX) < 1 ? 0 : X.driftX * Math.exp(-S * sn.driftOut), X.driftY = Math.abs(X.driftY) < 1 ? 0 : X.driftY * Math.exp(-S * sn.driftOut);
      const qt = kt ? { omega: 2 * Math.PI / (sn.follow + sn.followPerPx * kt.size), zeta: 1 } : { omega: 2 * Math.PI / sn.release, zeta: 1 - sn.releaseBounce }, Sn = Ja(X.x, le, qt, S), ke = Ja(X.y, Xe, qt, S), pn = an ? sn.smallStretchMax : sn.stretchMax, Yt = (Zt, Ze, Pt) => Math.min(pn, sn.stretch * Math.abs(Zt.x) / Ze + sn.stretchPerSpeed * Math.abs(Zt.v) + sn.stretchPerDrift * Math.abs(Pt)), Ae = Yt(X.x, nn, X.driftX), ln = Yt(X.y, Ee, X.driftY);
      Q = (1 + Ae) / Math.sqrt(1 + ln), et = (1 + ln) / Math.sqrt(1 + Ae), ft = !!kt || Sn || ke || X.driftX !== 0 || X.driftY !== 0;
    }
    const ct = Math.abs(X.x.x) > 0.01 || Math.abs(X.y.x) > 0.01, ht = `${X.x.x.toFixed(3)}px`, Ot = `${X.y.x.toFixed(3)}px`, wt = ct ? X.own ? `calc(${X.own[0]} + ${ht}) calc(${X.own[1] ?? "0px"} + ${Ot})` : `${ht} ${Ot}` : "", Bt = b.grow ?? 1, Ft = Math.abs(Q - 1) < 1e-4 && Math.abs(et - 1) < 1e-4, He = Ft ? Bt === 1 ? "" : Bt.toFixed(4) : `${(Bt * Q).toFixed(5)} ${(Bt * et).toFixed(5)}`;
    (wt !== X.moved || He !== X.scaled) && (ft = !0), wt !== X.moved && (M.style.translate = X.moved = wt), He !== X.scaled && (M.style.scale = X.scaled = He);
    const Nt = b.pulled ?? (b.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return Nt.x = ct ? X.x.x : 0, Nt.y = ct ? X.y.x : 0, Nt.sx = Ft ? 1 : Q, Nt.sy = Ft ? 1 : et, ft;
  }, at = (b) => {
    const S = At.x - b.screenX, Y = At.y - b.screenY, j = Math.hypot(S, Y), M = b.cursorLight ? At.mix : 0;
    return { aim: M > 0 && j > 0.5 ? Math.round(Math.atan2(Y, S) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: M };
  }, Ct = (b, S) => {
    const Y = S.pointerLight !== !1 ? yt(b.glow.x) : 0;
    if (Y <= 0) return null;
    const j = 0.2126 * S.surface[0] + 0.7152 * S.surface[1] + 0.0722 * S.surface[2], M = b.onBlob && b.blob ? Math.max(b.blob.hx, b.blob.hy) : Math.max(S.hx, S.hy), X = yt(sl.size * 2 * M, sl.sizeMin, Math.max(sl.sizeMin, sl.sizeMax));
    return [b.x, b.y, X, Y * yt(Pn(sl.strengthDark, sl.strength, dl(0.25, 0.6, j)))];
  }, zt = 4, ae = Array.from(
    { length: zt },
    (b, S) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((Y) => `${Y}[${S}]`)
  ), we = Array.from({ length: zt }, (b, S) => `uNearPair[${S}]`), ue = ae[0].length * 4 + 2, $t = (b) => b.refraction ? b.strength * Math.max(0, b.tune?.mirror ?? 1) * yt((1 - b.refraction.frost) / 0.4) : 0, Xt = (b) => {
    const S = b.reflection ? yt(b.reflection.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)) : 0;
    return { deep: Math.max(0.01, xe.depth) * Math.max(1, Math.min(b.hx, b.hy, S || 1 / 0)), reach: $t(b) > 0 && b.reflection ? S : 0, soft: Math.max(0, xe.soft) * S };
  }, Gt = /* @__PURE__ */ new Map();
  let _e = /* @__PURE__ */ new Set(), $e = !1;
  const Ie = (b, S) => {
    const Y = Fe(b);
    if (!Y || !S || S.width < 2 || S.height < 2) return null;
    const j = S.scale && S.scale > 0 ? S.scale : 1, M = Math.max(0, Math.min(S.radius, S.hx - 0.5, S.hy - 0.5)), X = S.refraction ? (S.band ?? 0) * S.unit : 0;
    return {
      v: b,
      m: S,
      host: Y,
      g: j,
      sx: S.screenX,
      sy: S.screenY,
      x: S.screenX + S.bodyX * j,
      y: S.screenY,
      hx: Math.max(S.hx, 0.5 * S.unit) * j,
      hy: Math.max(S.hy, 0.5 * S.unit) * j,
      r: M * j,
      fr: Math.min(Math.max(M, X), Math.max(0, Math.min(S.hx, S.hy) - 0.5)) * j,
      rest: wo * S.unit * j,
      du: S.unit * j
    };
  }, Dn = (b, S, Y, j, M) => {
    const X = 1 / b.du, Q = S.m, et = Q.refraction, ft = Q.border ? Math.max(0, Q.borderWidth ?? 1) : 0, ct = Q.border ?? Q.color;
    M.push((S.x - b.sx) * X, (S.y - b.sy) * X, S.hx * X, S.hy * X), M.push(S.r * X, S.fr * X, Math.max(Y * X, 1e-3), Math.max(Q.bevel, 2) * S.du * X), M.push(Q.color[0], Q.color[1], Q.color[2], et ? yt(et.frost) : 0), M.push(ct[0], ct[1], ct[2], ft > 0 ? yt(Q.borderAlpha ?? 1) : 0), M.push((et?.refract ?? 0) * S.du * X, et ? 1 : 0, ft * S.g * X, at(Q).aim), M.push(Q.shadow * Q.strength, Q.shadowSoftness * S.du * X, Q.shadowOffset * S.du * X, S.du * X);
    const ht = Xt(Q), Ot = $t(b.m);
    M.push(ht.deep * S.g * X, ht.reach * S.g * X, ht.soft * S.g * X, Ot > 0 ? $t(Q) / Ot : 0);
    const wt = Q.glow ?? Tn(S.v);
    wt ? M.push((S.sx + wt.x * S.g - b.sx) * X, (S.sy + wt.y * S.g - b.sy) * X, wt.r * S.g * X, Math.max(0, wt.amount)) : M.push(0, 0, 1, 0);
    const Bt = ne.get(S.v), Ft = Bt ? Ct(Bt, Q) : null;
    Ft ? M.push((S.sx + Ft[0] * S.g - b.sx) * X, (S.sy + Ft[1] * S.g - b.sy) * X, Ft[2] * S.g * X, Ft[3]) : M.push(0, 0, 1, 0), M.push(b.host.compareDocumentPosition(S.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, j);
  }, jt = (b) => {
    const S = [], Y = /* @__PURE__ */ new Set();
    for (const Q of Dt) {
      if (Q.button !== !0 || !Q.visible) continue;
      Y.add(Q);
      let et = b.get(Q);
      et === void 0 && b.set(Q, et = Q.lens(!1));
      const ft = Ie(Q, et);
      ft && S.push(ft);
    }
    _e = Y;
    const j = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set();
    for (const Q of S) {
      const et = [];
      for (const wt of S) {
        if (wt === Q || Q.host.contains(wt.host) || wt.host.contains(Q.host)) continue;
        const Bt = Jv(Math.min(Q.rest, wt.rest));
        if (Bt <= 0) continue;
        const Ft = Math.max(Math.abs(wt.x - Q.x) - Q.hx - wt.hx, Math.abs(wt.y - Q.y) - Q.hy - wt.hy), He = Bt * (1 - dl(0.5, 1, Ft / Bt));
        He > 0.05 && et.push({ b: wt, gap: Ft, k: He, join: (1 - dl(Bt / 4, Bt / 2, Ft)) * yt(si.light) });
      }
      et.sort((wt, Bt) => wt.gap - Bt.gap);
      const ft = [], ct = [];
      for (const { b: wt, k: Bt, join: Ft } of et.slice(0, zt))
        Dn(Q, wt, Bt, Ft, ft), ct.push(wt.host);
      const ht = Gt.get(Q.v);
      ((ht?.length ?? 0) !== ft.length || ft.some((wt, Bt) => wt !== ht[Bt])) && j.add(Q.v), ft.length ? (Gt.set(Q.v, ft), X.add(Q.v)) : Gt.delete(Q.v);
      const Ot = Q.v.near ?? [];
      (Ot.length !== ct.length || ct.some((wt) => !Ot.includes(wt))) && (Q.v.near = ct.length ? ct : void 0, M.add(Q.v));
    }
    for (const Q of [...Gt.keys()])
      X.has(Q) || (Gt.delete(Q), j.add(Q));
    return { changed: j, regrouped: M };
  }, Mn = { grain: 32, most: 0.85 }, Pe = (b, S, Y, j, M, X) => {
    const Q = S.refraction;
    if (!Q?.part || X || (Q.blur ?? 0) > 0 || (Q.radial ?? 0) > 0 || Q.bezel && Q.bezel.depth > 0 || Q.magnify <= -1 || S.blob || S.droplet && S.droplet.r > 0 || S.droplets?.length || b.button === !0 && si.on && Gt.get(b)?.length) return null;
    const et = S.unit, ft = Q.magnify >= 0 ? 1 : 1 / (1 + Q.magnify), ct = Math.max(S.hx, et / 2) + 2, ht = Math.max(S.hy, et / 2) + 2, Ot = Math.abs(Q.refract) * (1 + 0.35 * Math.abs(Q.dispersion)) * et, wt = Math.max(Q.blurCenter, Q.blurEdge) + Math.log2(Math.max(et * Y / 2.27, 1e-3)), Bt = 2 ** (Math.ceil(Math.max(wt, 0)) + 2) + 4, Ft = (Qe, an, le) => {
      const Xe = Math.max(0, Math.floor(yt(Qe * Y, 0, le) - Bt)), kt = Math.min(le, Math.ceil(yt(an * Y, 0, le) + Bt)), qt = Math.min(le, Math.ceil((kt - Xe) / Mn.grain) * Mn.grain);
      return [Math.max(0, Math.min(Xe, le - qt)), qt];
    }, [He, Nt] = Ft(S.cx + Math.min(0, ft * (S.bodyX - ct)) - Ot, S.cx + Math.max(0, ft * (S.bodyX + ct)) + Ot, j), [nn, Ee] = Ft(S.cy - ft * ht - Ot, S.cy + ft * ht + Ot, M);
    return Nt * Ee < Mn.most * j * M ? { x: He, y: nn, w: Nt, h: Ee } : null;
  }, tn = (b, S) => !b || !!S && b.x <= S.x && b.y <= S.y && b.x + b.w >= S.x + S.w && b.y + b.h >= S.y + S.h, en = { pad: 3, most: 0.85 }, An = (b, S, Y, j, M, X) => {
    if (M || X || b.blob || b.droplet && b.droplet.r > 0 || b.droplets?.length) return null;
    const Q = b.unit, et = Math.max(b.hx / Q, 0.5), ft = Math.max(b.hy / Q, 0.5);
    let ct = et, ht = ft, Ot = ft;
    if (b.shadow * b.strength > 0) {
      const Qe = b.shadowSoftness, an = b.shadowOffset;
      if (!(Qe > 0) || !Number.isFinite(an)) return null;
      ct = et + 1.5 * Qe, ht = ft + Math.max(0, Qe - an, 1.5 * Qe - 1.6 * an), Ot = ft + Math.max(0, Qe + an, 1.5 * Qe + 1.6 * an);
    }
    const wt = Q * S, Bt = (b.cx + b.bodyX) / Q, Ft = b.cy / Q, He = Math.max(0, Math.floor((Bt - ct) * wt) - en.pad), Nt = Math.min(Y, Math.ceil((Bt + ct) * wt) + en.pad), nn = Math.max(0, Math.floor((Ft - ht) * wt) - en.pad), Ee = Math.min(j, Math.ceil((Ft + Ot) * wt) + en.pad);
    return Nt > He && Ee > nn && (Nt - He) * (Ee - nn) < en.most * Y * j ? { x: He, y: nn, w: Nt - He, h: Ee - nn } : null;
  }, Hn = (b, S, Y, j) => {
    const M = j !== void 0 ? j : b.lens(S);
    let X = Mt.get(b);
    if (X || Mt.set(b, X = { sent: [], box: "" }), !M || M.width < 2 || M.height < 2) {
      b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height), X.sent.length = 0;
      return;
    }
    const Q = `${M.left}|${M.top}|${M.width}|${M.height}`;
    if (Q !== X.box) {
      X.box = Q;
      const gt = b.canvas.style;
      gt.left = `${M.left}px`, gt.top = `${M.top}px`, gt.width = `${M.width}px`, gt.height = `${M.height}px`;
    }
    const et = Math.min(window.devicePixelRatio || 1, 2), ft = Math.max(2, Math.round(M.width * et)), ct = Math.max(2, Math.round(M.height * et));
    (b.canvas.width !== ft || b.canvas.height !== ct) && (b.canvas.width = ft, b.canvas.height = ct, X.sent.length = 0);
    const ht = M.unit, Ot = M.refraction;
    let wt = !0, Bt, Ft;
    const He = !!Ot && Ot.paint.length > 1, Nt = q(M, et), nn = Ot?.part ? Pe(b, M, et, ft, ct, Nt) : null;
    if (Ot) {
      Bt = H.get(b), Bt || H.set(b, Bt = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const gt = performance.now(), Je = Bt.w === ft && Bt.h === ct && Bt.skip === Nt, De = tn(Bt.held, nn);
      if (wt = !Y && Je && De && gt - Bt.at < rt, !wt) {
        const Be = Nt ? Math.max(2, Math.ceil(ft / 2 ** Nt)) : ft, la = Nt ? Math.max(2, Math.ceil(ct / 2 ** Nt)) : ct, Ge = N(Be, la, He ? ft : 0, He ? ct : 0);
        Ge.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Ge.back.ctx.clearRect(0, 0, Be, la), Nt ? Ge.back.ctx.setTransform(Be / M.width, 0, 0, la / M.height, 0, 0) : Ge.back.ctx.setTransform(et, 0, 0, et, 0, 0), He && Ge.front && (Ge.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Ge.front.ctx.clearRect(0, 0, ft, ct), Ge.front.ctx.setTransform(et, 0, 0, et, 0, 0)), wt = Ot.paint(Ge.back.ctx, (Ge.front ?? z).ctx) === !1 && Je && De, wt || (Ft = Ge, Bt.w = ft, Bt.h = ct, Bt.skip = Nt, Bt.at = gt);
      }
    }
    mt.length = T.length = J.length = 0;
    const Ee = Ot ? yt((1 - Ot.frost) / 0.4) : 0, Qe = M.strength * Math.max(0, M.tune?.mirror ?? 1) * Ee, an = Qe > 1e-3 ? M.reflection : void 0;
    if (S && M.reflection && !an) {
      const gt = ut.get(b);
      gt && (gt.due = !0);
    }
    let le;
    if (an) {
      let gt = ut.get(b);
      gt || ut.set(b, gt = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Je = gt, De = yt(an.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)), Be = Math.max(2, Math.ceil((M.width + 2 * De) * Et)), la = Math.max(2, Math.ceil((M.height + 2 * De) * Et)), Ge = performance.now();
      if ((S || an.live && Y || gt.w !== Be || gt.h !== la || gt.reach !== De) && (gt.due = !0), gt.due && gt.w && tt && !an.live && Ge - gt.at < Lt)
        gt.busy = !0;
      else if (gt.due && gt.w && Ge - gt.at < _t)
        gt.timer || (gt.timer = window.setTimeout(
          () => {
            Je.timer = 0, ut.get(b) === Je && (b.repaint = !0, se());
          },
          _t - (Ge - gt.at)
        ));
      else if (gt.due) {
        gt.due = !1, (P.canvas.width !== Be || P.canvas.height !== la) && (P.canvas.width = Be, P.canvas.height = la);
        const Bl = P.ctx;
        Bl.setTransform(1, 0, 0, 1, 0, 0), Bl.clearRect(0, 0, Be, la), Bl.setTransform(Et, 0, 0, Et, De * Et, De * Et), an.paint(Bl, De), le = gt, gt.w = Be, gt.h = la, gt.at = Ge, gt.left = M.left, gt.top = M.top, gt.reach = De, lt.push(gt), wt = !1;
      }
      R("uAroundBox", (gt.left - M.left - gt.reach) / ht, (gt.top - M.top - gt.reach) / ht, gt.w / Et / ht, gt.h / Et / ht), R("uAroundScale", Et * ht), R("uReach", De / ht);
    } else
      R("uAroundBox", 0, 0, 1, 1), R("uAroundScale", 1), R("uReach", 0);
    R("uTextured", Ot ? 1 : 0), R("uRefract", Ot?.refract ?? 0), R("uMag", Ot?.magnify ?? 0), R("uDisp", Ot?.dispersion ?? 0), R("uBlurCenter", Ot?.blurCenter ?? 0), R("uBlurEdge", Ot?.blurEdge ?? 0), R("uBlurShift", Math.log2(Math.max(ht * et / 2.27, 1e-3))), R("uFrost", Ot?.frost ?? 0), R("uBackSkip", Nt), R("uFrostBlur", Math.max(0, Ot?.blur ?? 0) / ht), R("uFrostMix", yt(Ot?.blurMix ?? 1));
    const Xe = Math.max(0, Ot?.radial ?? 0);
    R("uRadial", Xe * window.innerWidth / ht, Xe * window.innerHeight / ht);
    const kt = Ot?.bezel && Ot.bezel.depth > 0 ? Ot.bezel : void 0;
    R("uBezel", kt ? kt.depth / ht : 0, kt ? kt.bend / ht : 0, kt ? yt(kt.zoom ?? 1, 0.25, 8) : 1, kt ? Math.max(0, kt.split ?? 0) : 0), R("uBezelShine", kt ? yt(kt.shine ?? 0) : 0), R("uCssPx", 1 / ht), R("uSize", ft, ct), R("uUnit", ht * et), R("uDevicePx", 1 / (ht * et)), R("uCenter", M.cx / ht, M.cy / ht), R("uHalf", Math.max(M.hx / ht, 0.5), Math.max(M.hy / ht, 0.5));
    const qt = Math.max(0, Math.min(M.radius, M.hx - 0.5, M.hy - 0.5) / ht);
    R("uRadius", qt);
    const Sn = Ot ? kt ? kt.depth / ht : M.band ?? 0 : 0;
    R("uBand", Sn);
    const ke = (gt) => Math.min(Math.max(gt, Sn), Math.max(0, (Math.min(M.hx, M.hy) - 0.5) / ht));
    R("uFieldRadius", ke(qt));
    const [pn, Yt, Ae, ln] = M.corners ? M.corners.map((gt) => Math.max(0, Math.min(gt, M.hx - 0.5, M.hy - 0.5) / ht)) : [qt, qt, qt, qt];
    R("uCorners", pn, Yt, Ae, ln), R("uFieldCorners", ke(pn), ke(Yt), ke(Ae), ke(ln)), R("uBodyX", M.bodyX / ht), R("uDrop", (M.droplet?.x ?? 0) / ht, (M.droplet?.r ?? 0) / ht, (M.droplet?.k ?? 0) / ht);
    const Zt = M.droplets, Ze = Zt ? Math.min(Wg.length, Zt.length) : 0;
    R("uDropCount", Ze);
    for (let gt = 0; gt < Ze; gt++) R(Wg[gt], Zt[gt].x / ht, Zt[gt].y / ht, Zt[gt].r / ht, Zt[gt].k / ht);
    const Pt = M.blob;
    R("uBlob", (Pt?.x ?? 0) / ht, (Pt?.y ?? 0) / ht, (Pt?.hx ?? 0) / ht, (Pt?.hy ?? 0) / ht), R("uBlobShape", (Pt?.r ?? 0) / ht, (Pt?.k ?? 0) / ht), R("uBlobNeck", (Pt?.neck?.x ?? 0) / ht, (Pt?.neck?.w ?? 0) / ht), R("uBlobFade", Pt?.fade?.amount ?? 0, Pt?.fade?.reach ?? 0.5);
    const Ne = Pt?.material;
    R("uBlobMat", yt(Ne?.frost ?? 0), Math.max(0, Ne?.blur ?? 0) / ht, Math.max(0.05, Ne?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Ne?.bendDepth ?? 1)), R("uBlobLine", Math.max(0, Ne?.borderWidth ?? 0) / ht, yt(Ne?.borderAlpha ?? 0), Ne ? 1 : 0, yt(Ne?.borderShade ?? 1));
    const de = Ne?.color ?? M.color;
    R("uBlobLook", de[0], de[1], de[2], Math.max(0, Ne?.saturation ?? M.tune?.saturation ?? 1)), R("uBevel", Math.max(M.bevel, 2));
    const ye = M.tune ?? {};
    R("uRim", 0.55 * M.strength * (ye.rim ?? 1)), R("uCaustic", 0.08 * M.strength * (ye.caustic ?? 1)), R("uInner", 0.1 * M.strength * (ye.inner ?? 1)), R("uTopRefl", 0.3 * M.strength * (ye.reflection ?? 1)), R("uTopBase", 0.02 * M.strength * (ye.reflection ?? 1)), R("uRimWidth", Math.max(0.05, ye.rimWidth ?? 1)), R("uFresnel", 0.02 * (ye.fresnel ?? 1));
    const Ke = M.reflection ? yt(M.reflection.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)) : 0, vl = Math.max(0.01, xe.depth) * Math.max(1, Math.min(M.hx, M.hy, Ke || 1 / 0)) / ht;
    R("uMirror", yt(xe.line) * Qe, xe.band * Qe, vl, yt(xe.dim)), R("uSoft", Math.max(0, xe.soft) * Ke / ht);
    const Kn = Math.max(xe.near + xe.mid + xe.far, 1e-3);
    R("uSeen", xe.near / Kn, xe.mid / Kn, xe.far / Kn, Math.max(0, xe.gain)), R("uBounce", Math.max(0, xe.bounce), yt(xe.tint) * Ee), R("uFall", Math.max(0.05, xe.fall)), R("uUnder", Math.max(0, xe.under), Math.max(xe.under + 1e-3, xe.underFull)), R("uBendCurve", Math.max(0.05, ye.bendCurve ?? 1.6)), R("uEdgeBand", 0.35 * Math.max(0.05, ye.bendDepth ?? 1)), R("uSaturation", Math.max(0, ye.saturation ?? 1)), R("uFrostEdge", Math.max(0.05, ye.frostEdge ?? 1)), R("uShadow", M.shadow * M.strength), R("uShadowSoft", M.shadowSoftness), R("uShadowOffset", M.shadowOffset), R("uShadowFlush", M.shadowFlush ? 1 : 0), R("uSurface", ...M.surface), R("uColor", ...M.color), R("uEdgeClear", M.edgeClear), R("uBorder", ...M.border ?? M.color);
    const qa = M.outline && M.outline.alpha > 0 ? Math.max(0, M.outline.width) : 0;
    R("uBorderWidth", M.border ? (Math.max(0, M.borderWidth ?? 1) + qa) / ht : 0), R("uOutline", ...M.outline?.color ?? M.color, qa ? yt(M.outline.alpha) : 0), R("uOutlineWidth", qa / ht), R("uBorderAlpha", yt(M.borderAlpha ?? 1));
    const { aim: Ia, mix: Xa } = at(M);
    R("uLightDir", Math.cos(Ia), Math.sin(Ia)), R("uLightMix", Xa);
    const Jn = M.glow ?? Tn(b);
    R("uGlow", (Jn?.x ?? 0) / ht, (Jn?.y ?? 0) / ht, (Jn?.r ?? 0) / ht, Math.max(0, Jn?.amount ?? 0)), R("uGlowHalo", Jn?.halo ? Jn.halo.around === "blob" && Pt ? 2 : 1 : 0, yt(Jn?.halo?.amount ?? 0)), R("uGlowBlob", yt(Jn?.blob ?? 1));
    let be = ne.get(b);
    const ga = M.lightOf && M.lightOf !== b ? ne.get(M.lightOf) : void 0;
    if (ga)
      be = { ...ga, x: ga.x + ga.sx - ga.bodyX - M.screenX, y: ga.y + ga.sy - M.screenY };
    else if (M.pointerLight !== !1) {
      if (!be) {
        const Je = Fe(b);
        be = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Je && getComputedStyle(Je).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, ne.set(b, be);
      }
      be.sx = M.screenX + M.bodyX, be.sy = M.screenY, be.hx = M.hx, be.hy = M.hy, be.bodyX = M.bodyX, be.blob = Pt ? { x: Pt.x, y: Pt.y, hx: Pt.hx, hy: Pt.hy } : null;
      const gt = be.press || Qt.id !== -1 && Ve(b, be) && Nn(b);
      gt !== be.press && (pe = !0, gt && (be.x = Qt.x - M.screenX, be.y = Qt.y - M.screenY, be.onBlob = Ln(be) && (Math.abs(Qt.x - be.sx) > be.hx || Math.abs(Qt.y - be.sy) > be.hy))), be.press = gt;
    }
    const Ra = be ? Ct(be, M) : null;
    Ra ? R("uLight", Ra[0] / ht, Ra[1] / ht, Ra[2] / ht, Ra[3]) : R("uLight", 0, 0, 1, 0);
    const va = b.button === !0 && si.on ? Gt.get(b) : void 0, pl = va ? Math.min(zt, va.length / ue) : 0;
    R("uNearCount", pl), pl && R("uNearFade", Math.max(0.01, si.lightFade));
    for (let gt = 0; gt < pl; gt++) {
      const Je = ae[gt];
      for (let De = 0; De < Je.length; De++) {
        const Be = gt * ue + De * 4;
        R(Je[De], va[Be], va[Be + 1], va[Be + 2], va[Be + 3]);
      }
      R(we[gt], va[gt * ue + ue - 2], va[gt * ue + ue - 1]);
    }
    if (wt && X.sent.length === mt.length && mt.every((gt, Je) => gt === X.sent[Je])) return;
    X.sent = mt.slice(), (l.width < ft || l.height < ct) && (l.width = Math.max(l.width, ft), l.height = Math.max(l.height, ct)), u.viewport(0, 0, ft, ct), u.activeTexture(u.TEXTURE0), Bt && Ft ? Bt.held = v(Bt.back, Ft.back.canvas, !0, nn) : u.bindTexture(u.TEXTURE_2D, Bt?.back.tex ?? vt.back), u.activeTexture(u.TEXTURE1), Bt && Ft?.front && He ? v(Bt.front, Ft.front.canvas, !1) : u.bindTexture(u.TEXTURE_2D, He && Bt?.front.tex || vt.front), u.activeTexture(u.TEXTURE2), le ? v(le.pic, P.canvas, !0) : u.bindTexture(u.TEXTURE_2D, an && ut.get(b)?.pic.tex || vt.back), bt();
    const un = Ot && !Pt?.material ? Math.max(0, Ot.blur ?? 0) * Math.min(1, Math.max(0.05, ye.frostEdge ?? 1)) * et : 0, ve = un >= V.sigma && 4 * M.hx * M.hy * et * et >= V.area ? Math.min(V.most, Math.floor(un / V.texel)) : 0, Ga = ve >= 2 ? Math.ceil(ft / ve) + 1 : 0, Ya = ve >= 2 ? Math.ceil(ct / ve) + 1 : 0;
    if (ve >= 2 && Ht(Ga, Ya)) {
      const gt = 1 / (ve * dt.w), Je = 1 / (ve * dt.h);
      u.activeTexture(u.TEXTURE3), u.bindTexture(u.TEXTURE_2D, vt.front), u.bindFramebuffer(u.FRAMEBUFFER, dt.fbo), u.invalidateFramebuffer(u.FRAMEBUFFER, [u.COLOR_ATTACHMENT0]), u.viewport(0, 0, Ga, Ya), u.uniform4f(I, 1, ve, gt, Je), u.drawArrays(u.TRIANGLES, 0, 3), u.bindFramebuffer(u.FRAMEBUFFER, null), u.viewport(0, 0, ft, ct), u.bindTexture(u.TEXTURE_2D, dt.tex), u.uniform4f(I, 2, ve, gt, Je), nt = 2;
    } else nt && (u.uniform4f(I, 0, 1, 0, 0), nt = 0);
    const on = An(M, et, ft, ct, pl, !!Jn?.halo);
    on && (u.enable(u.SCISSOR_TEST), u.scissor(on.x, ct - on.y - on.h, on.w, on.h)), u.drawArrays(u.TRIANGLES, 0, 3), b.ctx.clearRect(0, 0, ft, ct), on ? (u.disable(u.SCISSOR_TEST), b.ctx.drawImage(l, on.x, l.height - ct + on.y, on.w, on.h, on.x, on.y, on.w, on.h)) : b.ctx.drawImage(l, 0, l.height - ct, ft, ct, 0, 0, ft, ct), b.drawn?.();
  }, Bn = /* @__PURE__ */ new Set(), na = (b) => {
    let S = !1;
    for (const Y of [...Bn])
      Y(b) ? S = !0 : Bn.delete(Y);
    return S;
  };
  let wn = !1, Aa = 0;
  const aa = (b) => {
    const S = Aa ? Math.min((b - Aa) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Aa = b, wn = na(S), wn ? requestAnimationFrame(aa) : Aa = 0;
  }, Wa = () => {
    wn || !Bn.size || (wn = !0, requestAnimationFrame(aa));
  };
  let Rn = 0, vn = 0;
  const hl = (b) => {
    if (Rn = 0, St) return;
    const S = vn ? Math.min((b - vn) / 1e3, 1 / 30) : 1 / 60;
    vn = b;
    const Y = it.matches, j = At.active && !Y ? 1 : 0, M = At.mix;
    At.mix += (j - At.mix) * Math.min(1, S * 6), Math.abs(At.mix - j) < 2e-3 && (At.mix = j);
    const X = At.moved || At.mix !== M;
    At.moved = !1;
    let Q = At.mix !== j;
    tt = K || Q, na(S) && (Q = tt = !0);
    const et = [];
    let ft = $e;
    $e = !1;
    for (const ct of Dt) {
      const ht = ct.step(S, Y), Ot = Ma(ct, S, Y), wt = ht || Ot, Bt = cn(ct, S, Y), Ft = mn(ct, S, Y), He = Bt || Ft;
      (wt || He) && (Q = tt = !0);
      const Nt = ct.button === !0;
      if (Nt && ct.visible !== _e.has(ct) && (ft = !0), !ct.visible) continue;
      const nn = ct.repaint === !0;
      if (wt || He || ct.dirty || nn || X) {
        const Ee = ct.dirty;
        ct.dirty = !1, ct.repaint = !1, Nt ? et.push({ v: ct, refresh: Ee, repaint: wt || Ee || nn }) : Hn(ct, Ee, wt || Ee || nn);
      }
    }
    if (et.length || ft) {
      const ct = /* @__PURE__ */ new Map();
      for (const wt of et) ct.set(wt.v, wt.v.lens(wt.refresh));
      const { changed: ht, regrouped: Ot } = jt(ct);
      for (const wt of et) Hn(wt.v, wt.refresh, wt.repaint || Ot.has(wt.v), ct.get(wt.v));
      for (const wt of ht) wt.visible && !et.some((Bt) => Bt.v === wt) && Hn(wt, !1, Ot.has(wt), ct.get(wt));
    }
    if (pe && (Q = !0), pe = !1, Q) for (const ct of lt) ct.busy = !0;
    if (lt.length = 0, K = Q, Q) se();
    else {
      Rn || (vn = 0);
      let ct = !1;
      for (const [ht, Ot] of ut)
        Ot.busy && (Ot.busy = !1, Ot.due = !0, Ot.at = 0, ht.repaint = !0, ct = !0);
      ct && se();
    }
  }, se = () => {
    !Rn && !St && (Rn = requestAnimationFrame(hl));
  }, dn = () => {
    for (const b of Dt) b.dirty = !0;
    se();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerType === "mouse" && (At.x = b.clientX, At.y = b.clientY, At.active = !0, At.moved = !0, se());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    At.active = !1, At.moved = !0, se();
  }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || it.matches || !(b.target instanceof Node) || Vf.has(b)) return;
      let S = null, Y = null;
      for (const X of Dt) {
        const Q = Fe(X);
        if (!(X.pull !== !0 || !Q || !Q.contains(b.target) || Q.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (gn.get(X)?.by) return;
          (!Y || Y.contains(Q)) && (S = X, Y = Q);
        }
      }
      if (!S || !Y) return;
      const j = sa(S);
      if (!j.moved) {
        const X = getComputedStyle(Y).translate;
        j.own = !X || X === "none" ? null : X.split(" ");
      }
      const M = ta(Y, j);
      j.by = { id: b.pointerId, x: b.clientX, y: b.clientY, nowX: b.clientX, nowY: b.clientY, cx: M.x, cy: M.y, lastX: M.x, lastY: M.y, size: Math.max(Y.offsetWidth, Y.offsetHeight) }, j.driftX = j.driftY = 0, S.held = !0, se();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (b) => {
      for (const S of gn.values())
        S.by?.id === b.pointerId && (S.by.nowX = b.clientX, S.by.nowY = b.clientY, se());
    },
    { passive: !0, capture: !0 }
  );
  const Nl = (b) => {
    for (const [S, Y] of gn)
      Y.by?.id === b.pointerId && (ea(S, Y), se());
  };
  window.addEventListener("pointerup", Nl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Nl, { passive: !0, capture: !0 });
  const $a = () => {
    At.moved = !0, se();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerId === Qt.id && (Qt.x = b.clientX, Qt.y = b.clientY, Qt.over = b.target, $a());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (b) => {
      b.button !== 0 || Vf.has(b) || (Qt.x = b.clientX, Qt.y = b.clientY, Qt.over = b.target, Qt.id = b.pointerId, $a());
    },
    { passive: !0, capture: !0 }
  );
  const Dl = (b) => {
    if (b.pointerId === Qt.id) {
      Qt.id = -1;
      for (const S of ne.values()) S.press = !1;
      $a();
    }
  };
  window.addEventListener("pointerup", Dl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Dl, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || Vf.has(b) || !(b.target instanceof Node)) return;
      const S = b.target instanceof Element ? b.target.closest(fn) : null, Y = S && !S.matches('[data-disabled], [aria-disabled="true"]') ? S : null;
      let j = null, M = null;
      for (const Q of Dt) {
        const et = Fe(Q);
        !et || et.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (Q.button === !0 ? !(Q.pressArea ?? et).contains(b.target) : !Y || Q.choices === !1 || !Q.visible || !et.contains(Y)) || (!M || M.contains(et)) && (j = Q, M = et);
      }
      const X = j && We(j, b.clientX, b.clientY, j.button === !0 ? void 0 : Y ?? void 0);
      X && (X.by = b.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const ml = (b) => {
    for (const S of Oe.values())
      S.by === b.pointerId && (S.by = -1, se());
  };
  window.addEventListener("pointerup", ml, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", ml, { passive: !0, capture: !0 });
  const gl = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    if (!S) {
      for (const et of Oe.values()) et.key = !1;
      return se();
    }
    const Y = document.activeElement;
    if (!Y) return;
    const j = Y.closest(fn), M = j && !j.matches('[data-disabled], [aria-disabled="true"]') ? j : null;
    let X = null, Q = null;
    for (const et of Dt) {
      const ft = Fe(et);
      if (!(!ft || ft.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (et.button === !0) {
          if (!Y.contains(et.canvas)) continue;
          const ct = We(et);
          ct && (ct.key = !0);
        } else M && et.choices !== !1 && et.visible && ft.contains(M) && (!Q || Q.contains(ft)) && (X = et, Q = ft);
    }
    if (X && M) {
      const et = M.getBoundingClientRect(), ft = We(X, et.left + et.width / 2, et.top + et.height / 2, M);
      ft && (ft.key = !0);
    }
    se();
  };
  window.addEventListener("keydown", gl, !0), window.addEventListener("keyup", gl, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of Oe.values()) b.key = !1;
      se();
    },
    !0
  );
  const Gn = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    const Y = document.activeElement;
    for (const [j, M] of ne) {
      const X = S && !M.free && !!Y && Y.contains(j.canvas);
      X && !M.key && !M.press && (M.x = M.bodyX, M.y = 0), M.key = X;
    }
    se();
  };
  return window.addEventListener("keydown", Gn, !0), window.addEventListener("keyup", Gn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of ne.values()) b.key = !1;
      se();
    },
    !0
  ), new MutationObserver(dn).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(dn).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", dn), window.addEventListener("resize", dn, { passive: !0 }), l.addEventListener("webglcontextlost", () => {
    St = !0;
    for (const b of Dt)
      b.lost(), b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height);
    for (const [b, S] of gn) {
      const Y = Fe(b);
      b.held = !1, Y && S.moved && (Y.style.translate = ""), Y && S.scaled && (Y.style.scale = "");
    }
    gn.clear(), Wa(), is = void 0;
  }), {
    add: (b) => {
      Dt.add(b), $e = !0, se();
    },
    remove: (b) => {
      Dt.delete(b), ne.delete(b), Oe.delete(b), b.button === !0 && ($e = !0, se()), Gt.delete(b), _e.delete(b), b.near = void 0;
      const S = gn.get(b);
      if (S) {
        gn.delete(b), b.held = !1;
        const M = Fe(b);
        M && S.moved && (M.style.translate = ""), M && S.scaled && (M.style.scale = "");
      }
      const Y = ut.get(b);
      Y && (ut.delete(b), clearTimeout(Y.timer), u.deleteTexture(Y.pic.tex));
      const j = H.get(b);
      j && (H.delete(b), u.deleteTexture(j.back.tex), u.deleteTexture(j.front.tex));
    },
    wake: se,
    light: (b, S) => {
      b.button === !0 || S?.press ? We(b, void 0, void 0, void 0, S?.on, S?.press === !0 && b.button !== !0) : We(b, void 0, void 0, S?.on ?? Fe(b) ?? void 0);
    },
    lit: (b) => (Oe.get(b)?.glow.x ?? 0) > 4e-3 || (ne.get(b)?.glow.x ?? 0) > 4e-3,
    drive: (b) => (Bn.add(b), St ? Wa() : se(), () => {
      Bn.delete(b);
    }),
    resolveColor: he
  };
}
let is;
function bs() {
  return typeof window > "u" ? null : (is === void 0 && (is = jb()), is);
}
const $g = 1.08, Fb = 1.04, Ig = 0.08, Vb = 6, Qb = 0.25, Pg = /* @__PURE__ */ new WeakMap(), tv = 0.16, ev = 0.15, Wr = { x: 24, y: 20 }, po = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, us = { after: 120, apart: 50 };
let nv = 0, Wv = 0;
function Zb(l, u) {
  const s = () => {
    const r = Math.max(nv, Wv + us.after) - performance.now();
    if (r > 0) return l(window.setTimeout(s, r));
    nv = performance.now() + us.apart, l(0), u();
  };
  l(window.setTimeout(s, us.after));
}
const Qf = 24, Zf = 128, Kb = `
${kb}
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
function Jb() {
  return /* @__PURE__ */ Wt.jsx("style", { href: "liquid-glass", precedence: "default", children: Kb });
}
function Wb({
  material: l = "clear",
  droplet: u = "none",
  tint: s = 0.6,
  blur: r = 0,
  backdrop: c,
  live: d = !1,
  slack: h = 0,
  except: m,
  trigger: p,
  disabled: y = !1,
  swell: x = !0,
  pulse: v,
  pulseHold: w,
  pull: z = !0,
  restHeight: D,
  optics: B
}) {
  const Z = xt.useRef(null), F = xt.useRef(u);
  F.current = u;
  const N = Math.max(0, typeof h == "number" ? h : h.x ?? 0), L = Math.max(0, typeof h == "number" ? h : h.y ?? 0), q = typeof h == "object" && !!h.fixedWidth, H = xt.useRef({ tint: s, blur: r, optics: B, restHeight: D });
  H.current = { tint: s, blur: r, optics: B, restHeight: D };
  const P = xt.useRef(null);
  xt.useEffect(() => P.current?.(), [u, s, r, B, D]);
  const lt = xt.useRef(null), ut = xt.useRef(w);
  ut.current = w;
  const Et = xt.useRef(null), _t = xt.useRef(u);
  xt.useEffect(() => {
    const tt = _t.current;
    _t.current = u, tt !== u && tt !== "none" && u !== "none" && Et.current?.();
  }, [u]);
  const Lt = xt.useRef(v);
  return xt.useEffect(() => {
    Object.is(Lt.current, v) || (Lt.current = v, lt.current?.());
  }, [v]), xt.useEffect(() => {
    const tt = Z.current, K = tt?.parentElement, vt = tt?.getContext("2d"), rt = y ? null : bs();
    if (!tt || !K || !vt || !rt) return;
    const V = l === "clear";
    let I = 0, nt = 0, dt = !1, Ht = null, It = null, Kt = [1, 1, 1], mt = [
      [1, 1, 1],
      [1, 1, 1]
    ], T = null, J = 1, R = null, st = !1, bt = 1, Mt = !1, Dt = !1, it = !1, St = !1, Me = !1;
    const ot = {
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
    }, xn = { x: 0, v: 0 }, ge = { x: 0, v: 0 }, he = { x: 0, v: 0 }, At = { x: 1, v: 0 }, Qt = { x: 0, v: 0 };
    let ne = [];
    const pe = [], Fe = (jt, Mn, Pe, tn) => {
      const en = `${Mn.toFixed(1)}|${Pe.toFixed(3)}|${tn.toFixed(3)}`;
      if (pe[jt] === en) return;
      pe[jt] = en;
      const An = ne[jt].el.style;
      An.setProperty("--glass-drop-x", `${Mn.toFixed(1)}px`), An.setProperty("--glass-drop-size", Pe.toFixed(3)), An.setProperty("--glass-drop-out", tn.toFixed(3));
    };
    let Ln = 0, Ve = 0;
    const Nn = [];
    let cn = 0, fn = 0, Oe = 0, Le = !1;
    const We = () => {
      Le = !1, St ? (ge.v += Wr.x, he.v += Wr.y) : Oe = tv;
    };
    let mn = 0, Tn = 0, gn = "", sa = "", ta = "";
    const ea = (jt) => {
      gn !== jt && (gn = jt, jt ? K.style.setProperty("--glass-bend", jt) : K.style.removeProperty("--glass-bend"));
    }, Ma = () => 1 + 2 * Vb / Math.max(I, 1), at = {
      canvas: tt,
      ctx: vt,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: x,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: z && x,
      grow: 1,
      step: (jt, Mn) => {
        if (Mn) {
          xn.x = ge.x = he.x = xn.v = ge.v = he.v = 0, Qt.x = dt && F.current === "apart" ? 1 : 0, Qt.v = 0;
          for (const se of Nn)
            se.x = Qt.x, se.v = 0;
          return cn = Qt.x ? 0 : 1, Tn = St ? 1 : 0, fn = Oe = mn = 0, Le = !1, ea(""), At.x = 1, at.grow = 1, bt !== 1 && (at.dirty = !0), bt = 1, !1;
        }
        const Pe = fn > 0;
        fn = Math.max(0, fn - jt);
        const tn = Oe > 0;
        Oe = Math.max(0, Oe - jt);
        const en = St || Pe || tn ? 1 : 0, An = it || x && at.held === !0 || Pe, Hn = An ? Math.min($g, Ma()) : en ? Math.min(Fb, Ma()) : 1, Bn = Ja(xn, An ? 1 : 0, cl.press, jt), na = Ja(ge, en, cl.hoverX, jt), wn = Ja(he, en, cl.hoverY, jt), Aa = Ja(At, Hn, cl.press, jt), aa = F.current === "apart" && at.visible && !it, Wa = ne.length > 0;
        let Rn = dt ? Ja(Qt, aa ? 1 : 0, Wa ? aa ? cl.budBody : cl.budIn : aa ? cl.dropletOut : cl.dropletIn, jt) : !1;
        Ve = Wa && aa ? Ve + jt : 0;
        for (let se = 0; se < ne.length; se++) {
          const dn = aa && Ve >= fl.wait + (se ? fl.lead + (se - 1) * fl.stagger : 0);
          (Ja(Nn[se] ??= { x: 0, v: 0 }, dn ? 1 : 0, dn ? cl.budOut : cl.budIn, jt) || aa && !dn) && (Rn = !0);
        }
        cn = yt(cn + (aa ? -1 : 1) * jt * 12), Le && (aa || Qt.x < ev) && We(), mn = yt(mn + ((Pe ? 1 : 0) - mn) * Math.min(1, jt * (Pe ? po.in : po.out))), !Pe && mn < 4e-3 && (mn = 0), Tn = yt(Tn + (en - Tn) * Math.min(1, jt * (en > Tn ? po.even : po.back)));
        const vn = mn * po.amount * 2 * Ig;
        ea(mn ? `${(1 + vn * (ge.x - Tn) * nt / Math.max(I, 1)).toFixed(4)} ${(1 + vn * (he.x - Tn)).toFixed(4)}` : ""), at.grow = At.x;
        const hl = 1 - bt > 4e-3;
        return bt = hl ? bt + (1 - bt) * Math.min(1, jt * 14) : 1, Bn || na || wn || Aa || Rn || Pe || tn || Le || mn > 0 || hl || V && d && at.visible;
      },
      lens: (jt) => {
        if (jt) {
          I = K.offsetWidth, nt = K.offsetHeight;
          const le = getComputedStyle(K), Xe = (Yt) => Yt.endsWith("%") ? Math.min(I, nt) * parseFloat(Yt) / 100 : parseFloat(Yt) || 0, kt = Xe(le.borderTopLeftRadius);
          Ht = kt >= Math.min(I, nt) / 2 - 0.5 ? null : kt;
          const qt = [kt, Xe(le.borderTopRightRadius), Xe(le.borderBottomRightRadius), Xe(le.borderBottomLeftRadius)];
          It = Ht !== null && qt.some((Yt) => Math.abs(Yt - kt) > 0.01) ? qt : null;
          const Sn = dt, ke = F.current === "none" ? [] : [...K.children].filter((Yt) => Yt.hasAttribute("data-glass-drop"));
          dt = ke.length > 0, ne = ke.length > 1 ? ke.map((Yt) => ({ x: Yt.offsetLeft + K.clientLeft + Yt.offsetWidth / 2 - I / 2, y: Yt.offsetTop + K.clientTop + Yt.offsetHeight / 2 - nt / 2, r: Yt.offsetWidth / 2, el: Yt })).sort((Yt, Ae) => Yt.x - Ae.x).slice(0, 4) : [], pe.length = 0, Ln = ne.length ? Math.max(0, I / 2 - (ne[0].x - ne[0].r - Math.max(0, ne[1].x - ne[1].r - ne[0].x - ne[0].r))) : 0, dt !== Sn && rt.wake();
          const pn = rt.resolveColor(Ed(K.parentElement));
          if (Kt = [pn[0], pn[1], pn[2]], V) {
            const Yt = H.current.optics, Ae = 0.2126 * Kt[0] + 0.7152 * Kt[1] + 0.0722 * Kt[2], ln = Yt?.tintColor || getComputedStyle(K).getPropertyValue("--glass-tint").trim() || (Ae > 0.5 ? "" : Yt?.dark?.tintColor ?? ""), Zt = ln ? rt.resolveColor(ln) : null, Ze = Zt ? [Zt[0], Zt[1], Zt[2]] : Ae > 0.5 ? [1, 1, 1] : [0, 0, 0], Pt = 0.2126 * Ze[0] + 0.7152 * Ze[1] + 0.0722 * Ze[2] > 0.5 ? "light" : "dark";
            K.dataset.glassTone !== Pt && (K.dataset.glassTone = Pt), st = Pt === "dark", mt = [Ze, Ze];
            const Ne = st ? { ...Yt, ...Yt?.dark } : Yt, de = Ne?.borderColor && (Ne.borderAlpha ?? 0) > 0 ? rt.resolveColor(Ne.borderColor) : null;
            T = de ? [[de[0], de[1], de[2]], [de[0], de[1], de[2]]] : null, J = de ? yt((Ne?.borderAlpha ?? 0) * de[3]) : 1;
            const ye = (Ne?.outlineAlpha ?? 0) > 0 ? rt.resolveColor(Ne?.outlineColor || "#000000") : null;
            R = ye ? { color: [ye[0], ye[1], ye[2]], alpha: yt((Ne?.outlineAlpha ?? 0) * ye[3]) } : null, bt = 1, Dt = !0;
          } else {
            const Yt = "glassReady" in K.dataset, Ae = K.style.transition;
            K.style.transition = "none", Yt && delete K.dataset.glassReady;
            const ln = getComputedStyle(K), Zt = rt.resolveColor(ln.backgroundColor), Ze = ln.borderTopStyle === "solid" && parseFloat(ln.borderTopWidth) || 0, Pt = rt.resolveColor(ln.borderTopColor), Ne = ln.backgroundImage !== "none" || ln.borderTopStyle !== "solid" && ln.borderTopStyle !== "none";
            Yt && (K.dataset.glassReady = "", getComputedStyle(K).backgroundColor), K.style.transition = Ae;
            const de = yu(Kt, [Zt[0], Zt[1], Zt[2]], Zt[3]), ye = Ze > 0 && Pt[3] > 0.02 ? yu(de, [Pt[0], Pt[1], Pt[2]], Pt[3]) : null;
            Mt = Ne || Zt[3] < 0.02 && !ye;
            const Ke = Dt ? yu(mt[0], mt[1], bt) : de, vl = Dt && T ? yu(T[0], T[1], bt) : ye ?? de, Kn = Dt && (Ke.some((qa, Ia) => Math.abs(qa - de[Ia]) > 4e-3) || !!T != !!ye);
            mt = [Ke, de], T = ye ? [vl, ye] : null, bt = Kn ? 0 : 1, Dt = !0, Kn && rt.wake();
          }
        }
        if (I < 2 || nt < 2) return null;
        if (Mt)
          return Me && (Me = !1, delete K.dataset.glassReady), null;
        const Mn = yt(xn.x, -0.12, 1.15), Pe = Math.max(0.5, At.x), tn = Pn(1, Math.min($g, Ma()), Mn) / Pe, en = nt * Ig / Pe, An = ne.length > 0, Hn = dt ? yt(Qt.x, 0, An ? 1.2 : 1.06) : 0, Bn = An ? Ln * Hn : nt * (1 + Qb) * Hn, na = Math.max(1, H.current.restHeight ?? nt), wn = nt / 2 * tn + en * he.x, Aa = (I / 2 - nt / 2) * tn + en * Pn(ge.x - he.x, ge.x * 0.5, dl(0, 0.15, Hn)), aa = An ? Math.ceil((ne[ne.length - 1].x - (I / 2 - Ln)) * fl.overshoot) + 2 : 0, Wa = Math.max(I / 2 * tn + en * ge.x, !An && Hn > 1e-3 ? Aa + wn : 0), Rn = at.pulled?.sx ?? 1, vn = at.pulled?.sy ?? 1, hl = Rn === 1 && vn === 1 ? 0 : Math.max(I, nt) <= sn.smallUntil ? sn.smallStretchMax : sn.stretchMax, se = x ? Math.ceil(Jv(nt) / 4) + 3 : 0, dn = H.current.optics, Nl = (dn?.shadow ?? 1) > 0, $a = (x ? 34 : 34 * 0.6) * Math.max(0.05, dn?.shadowSoftness ?? 1) * 1.5, Dl = ((x ? 22 : 22 * 0.5) * Math.max(0, dn?.shadowOffset ?? 1) * 1.6 + $a) / wo, ml = Nl && (dn?.shadowSoftness ?? 1) > 1 ? Math.ceil(na * $a / wo) + 8 : 0, gl = dn?.bendMode !== "bezel" ? 0 : dn.bendDepth === void 0 ? Math.min(0.3 * Math.min(I, nt), 36) : yt(dn.bendDepth) * Math.min(I, nt) / 2, Gn = gl > 0 ? { depth: gl, bend: (dn?.refraction ?? 2) * 0.5 * gl, zoom: dn?.zoom, split: 0.2 * Math.max(0, dn?.dispersion ?? 0.6), shine: dn?.rimShine } : void 0, b = Gn && Gn.bend < 0 ? Math.ceil(-Gn.bend) + 2 : 0, S = Math.max(8, Math.ceil(Wa * (1 + hl) - I / 2 + 2), se, aa, ml, b), Y = Math.max(10, Math.ceil(wn * (1 + hl) - nt / 2 + 2), se, Math.ceil(ml / 3), b), j = Math.max(Nl ? Math.round(na * Math.max(0.8, Dl + 0.08) + 4) + (ml ? 8 : 0) : Y, b), M = Y + (N > 0 || L > 0 ? (Qf - (Math.ceil(nt) + Y + j) % Qf) % Qf : 0), X = N > 0 && !q ? (Zf - (Math.ceil(I) + 2 * S) % Zf) % Zf : 0, Q = `${S + I / 2}px ${M + nt / 2}px`, et = Rn === 1 && vn === 1 ? "" : `${(1 / Rn).toFixed(6)} ${(1 / vn).toFixed(6)}`;
        (et !== sa || et && Q !== ta) && (tt.style.transformOrigin = ta = Q, tt.style.scale = sa = et);
        const ft = K.getBoundingClientRect(), ct = yt(xn.x), ht = na / wo, Ot = Pn(wo * 0.42, 62, ct), wt = Ht === null ? 999 : Ht * (wn / (nt / 2)), Bt = It ? It.map((le) => le * (wn / (nt / 2))) : void 0, { tint: Ft, blur: He, optics: Nt } = H.current, nn = Math.max(yt(Nt?.light ?? 1, 0, 3), 1e-4), Ee = nt * 0.34 * vn * dl(0, 0.15, Hn) * (1 - dl(0.8, 1, Hn)), Qe = Math.hypot(wn * vn, Bn * tn * Rn / 2) - wn * vn, an = An ? ne.flatMap((le, Xe) => {
          const kt = Math.min(Nn[Xe]?.x ?? 0, 1 + fl.overshoot), qt = Pn(fl.seed, 1, dl(0, Math.min(1, fl.grown + Xe * fl.grownStep), kt)), Sn = Pn(Pn(ne[0].x, le.x, yt(fl.from)), le.x, kt);
          if (Fe(Xe, Sn - le.x, qt, yt(kt)), kt <= 1e-3) return [];
          const ke = na * fl.softness * dl(0, 0.15, kt) * (1 - dl(0.8, 1, kt));
          return [{ x: Sn, y: le.y, r: le.r * qt, k: ke * (1 - 0.6 * cn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -S - K.clientLeft,
          top: -M - K.clientTop,
          width: I + 2 * S + X,
          height: nt + M + j,
          unit: ht,
          cx: S + I / 2,
          cy: M + nt / 2,
          hx: ((I / 2 - Bn / 2) * tn + en * ge.x) * Rn,
          hy: wn * vn,
          radius: wt,
          corners: Bt,
          bodyX: -Bn / 2 * tn * Rn,
          droplets: an,
          droplet: !An && Hn > 1e-3 ? {
            x: Aa * Rn,
            r: wn * vn,
            k: Pn(Ee, Math.min(Ee, 4 * Qe), cn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (Ht === null ? Ot : Math.min(Ot, wt / ht * 1.2)) * Math.max(0.05, Nt?.bevel ?? 1),
          band: Ht === null || dt ? void 0 : Ot * 0.35 * Math.max(0.05, Nt?.bendDepth ?? 1),
          shadow: 0.12 * Pn(0.55, 1, ct) * Math.max(0, Nt?.shadow ?? 1) / nn,
          shadowSoftness: 34 * Pn(0.6, 1, ct) * Math.max(0.05, Nt?.shadowSoftness ?? 1),
          shadowOffset: 22 * Pn(0.5, 1, ct) * Math.max(0, Nt?.shadowOffset ?? 1),
          shadowFlush: Nt?.shadowFlush,
          strength: nn,
          tune: Nt && {
            rim: Nt.rim,
            rimWidth: Nt.rimWidth,
            fresnel: Nt.fresnel,
            inner: Nt.inner,
            reflection: Nt.reflection,
            caustic: Nt.caustic,
            mirror: Nt.mirror,
            bendCurve: Nt.bendCurve,
            bendDepth: Nt.bendDepth,
            saturation: Nt.saturation,
            frostEdge: Nt.frostEdge
          },
          color: yu(mt[0], mt[1], bt),
          border: T ? yu(T[0], T[1], bt) : void 0,
          borderAlpha: V ? J : void 0,
          borderWidth: V ? Nt?.borderWidth : void 0,
          outline: V && R ? { ...R, width: Math.max(0, Nt?.outlineWidth ?? 1) } : void 0,
          surface: Kt,
          edgeClear: 0.2,
          cursorLight: Nt?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: V ? {
            height: na,
            live: d,
            paint: (le, Xe) => {
              const kt = K.getBoundingClientRect(), qt = { left: kt.left + (kt.width - I) / 2 - S, top: kt.top + (kt.height - nt) / 2 - M, width: I + 2 * S + X, height: nt + M + j };
              Hb(le, (c ? K.closest(c) : null) ?? document.body, qt, Xe, {
                skip: (Sn) => Sn === K || Sn.hasAttribute("data-glass-skip") || !!m && Sn.matches(m),
                onStale: zt
              });
            }
          } : void 0,
          refraction: V ? {
            paint: (le) => {
              le.translate(S, M);
              const Xe = qb(Kt), kt = Xe !== ot.fill;
              ot.fill = Xe, le.fillStyle = Xe, le.fillRect(-S, -M, I + 2 * S + X, nt + M + j);
              const qt = (c ? K.closest(c) : null) ?? document.body, Sn = K.getBoundingClientRect(), ke = Sn.left + (Sn.width - I) / 2, pn = Sn.top + (Sn.height - nt) / 2, Yt = le.canvas, Ae = `${Yt.width}:${Yt.height}:${Math.round(ke * 2)}:${Math.round(pn * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, ln = performance.now();
              ot.ctx || (ot.ctx = ot.canvas.getContext("2d"));
              const Zt = { left: ke - S, top: pn - M, right: ke + I + S, bottom: pn + nt + j }, Ze = ke - ot.lx + scrollX - ot.sx, Pt = pn - ot.ly + scrollY - ot.sy, Ne = ot.pinned.filter((un) => {
                const ve = un.getBoundingClientRect();
                return ve.width > 0 && ve.height > 0 && ve.right > Zt.left && ve.left < Zt.right && ve.bottom > Zt.top && ve.top < Zt.bottom;
              }), de = scrollX === ot.sx && scrollY === ot.sy ? Ne.every((un) => ot.painted.includes(un)) : ot.rigid && !Ne.length && !ot.pins.some((un) => un.right > Ze - S && un.left < Ze + I + S && un.bottom > Pt - M && un.top < Pt + nt + j), ye = !d && de && ot.size === `${Yt.width}:${Yt.height}` && Math.abs(Ze) < 0.05 && Math.abs(Pt) < 0.05, Ke = le.getTransform(), vl = Ae !== ot.key, Kn = !d && ot.ex + ot.ey > 0 && de && Ke.a === ot.a && Ke.d === ot.d && Ze - S > ot.box.left - 0.05 && Pt - M > ot.box.top - 0.05 && Ze + I + S < ot.box.right + 0.05 && Pt + nt + j < ot.box.bottom + 0.05, qa = ot.scrolled;
              ot.scrolled = !1, ot.near !== at.near && (ot.near = at.near, ot.stale = !0);
              const Ia = ln - ot.at > (d ? 12 : 120), Xa = ye && qa, Jn = !!ot.ctx && (ot.stale || (Kn ? kt : vl && !ye || Ia && !Xa));
              if (clearTimeout(ot.timer), ot.timer = 0, ot.ctx && Jn) {
                ot.stale = !1, ot.key = Ae, ot.at = ln, ot.size = `${Yt.width}:${Yt.height}`, ot.lx = ke, ot.ly = pn, ot.sx = scrollX, ot.sy = scrollY;
                const un = d ? 0 : N, ve = d ? 0 : L, Ga = Math.round(un * Ke.a), Ya = Math.round(ve * Ke.d);
                ot.ex = Ga, ot.ey = Ya, ot.a = Ke.a, ot.d = Ke.d, ot.e = Ke.e, ot.f = Ke.f, ot.box = { left: -S - un, top: -M - ve, right: I + S + un, bottom: nt + j + ve };
                const on = { left: Zt.left - un, top: Zt.top - ve, right: Zt.right + un, bottom: Zt.bottom + ve };
                (ot.canvas.width !== Yt.width + 2 * Ga || ot.canvas.height !== Yt.height + 2 * Ya) && (ot.canvas.width = Yt.width + 2 * Ga, ot.canvas.height = Yt.height + 2 * Ya);
                const gt = ot.ctx;
                gt.setTransform(1, 0, 0, 1, 0, 0), gt.clearRect(0, 0, ot.canvas.width, ot.canvas.height), gt.setTransform(Ke.a, Ke.b, Ke.c, Ke.d, Ke.e + Ga, Ke.f + Ya);
                const Je = { pinned: [], touched: !1, loose: !1 };
                ys(gt, qt, {
                  origin: { left: ke, top: pn },
                  region: on,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Zt,
                  skip: (De) => De === K || De.hasAttribute("data-glass-skip") || !!at.near?.includes(De) || !!m && De.matches(m),
                  onStale: () => {
                    ot.stale = !0, at.dirty = !0, rt.wake();
                  },
                  found: Je
                }), ot.pinned = Je.pinned, ot.rigid = !Je.loose, ot.painted = [], ot.pins = [];
                for (const De of Je.touched ? Je.pinned : []) {
                  const Be = De.getBoundingClientRect();
                  Be.width > 0 && Be.height > 0 && Be.right > Zt.left && Be.left < Zt.right && Be.bottom > Zt.top && Be.top < Zt.bottom && (ot.painted.push(De), ot.pins.push({ left: Be.left - ke, top: Be.top - pn, right: Be.right - ke, bottom: Be.bottom - pn }));
                }
              }
              le.save(), le.setTransform(1, 0, 0, 1, 0, 0);
              const be = Kn && !Jn, ga = be ? -Math.round(ot.ex + ot.a * Ze + ot.e - Ke.e) : -ot.ex, Ra = be ? -Math.round(ot.ey + ot.d * Pt + ot.f - Ke.f) : -ot.ey;
              le.drawImage(ot.canvas, ga, Ra), le.restore(), (be ? !ye || !qa && ln - ot.at > us.after : Xa && Ia && !Jn) && Zb(
                (un) => ot.timer = un,
                () => {
                  ot.stale = !0, at.repaint = !0, rt.wake();
                }
              );
              const va = `${Yt.width}:${Yt.height}:${ga}:${Ra}`, pl = va !== ot.read;
              return ot.read = va, be && pl && (Wv = ln), Jn || kt || pl;
            },
            refract: Pn(44, 37, ct) * Math.max(0, Nt?.refraction ?? 1),
            magnify: Math.max(0, Nt?.magnify ?? 0),
            dispersion: Math.max(0, Nt?.dispersion ?? 0.12),
            blurCenter: Math.max(0, Nt?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, Nt?.clearBlurEdge ?? 2.2),
            frost: yt(st ? Nt?.dark?.tint ?? Ft : Ft),
            blur: He,
            blurMix: Nt?.frostMix,
            radial: Nt?.bendMode === "radial" ? 0.065 * Math.max(0, Nt?.refraction ?? 1) : void 0,
            bezel: Gn
          } : void 0,
          screenX: ft.left + ft.width / 2,
          screenY: ft.top + ft.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: ft.width / Math.max(I * Rn, 1e-3)
        };
      },
      drawn: () => {
        Me || (Me = !0, K.dataset.glassReady = "");
      },
      lost: () => {
        delete K.dataset.glassReady, at.grow = 1;
      }
    }, Ct = () => K.matches(":disabled, [aria-disabled='true']"), zt = () => {
      at.dirty = !0, rt.wake();
    };
    P.current = zt, Et.current = () => {
      !x || K.matches(":disabled") || (dt && F.current === "merged" && Qt.x >= ev ? Le = !0 : We(), zt());
    }, lt.current = () => {
      !x || K.matches(":disabled") || (St && (ge.v += Wr.x, he.v += Wr.y), fn = Math.max(0, ut.current ?? tv), rt.light(at), zt());
    }, Pg.set(K, () => {
      rt.light(at), zt();
    });
    const ae = () => Pg.delete(K), we = () => {
      !x || Ct() || (it = !0, rt.wake());
    }, ue = () => {
      it = !1, rt.wake();
    }, $t = (jt) => {
      !x || jt.pointerType !== "mouse" || Ct() || (St = !0, zt());
    }, Xt = () => {
      it = !1, St = !1, zt();
    }, Gt = (p ? K.closest(p) : null) ?? K;
    Gt !== K && (at.pressArea = Gt), Gt.addEventListener("pointerdown", we), Gt.addEventListener("pointerup", ue), Gt.addEventListener("pointercancel", ue), Gt.addEventListener("pointerenter", $t), Gt.addEventListener("pointerleave", Xt);
    const _e = new IntersectionObserver(([jt]) => {
      at.visible = jt.isIntersecting, zt();
    });
    _e.observe(K);
    const $e = new ResizeObserver(zt);
    $e.observe(K), K.addEventListener("glass-measure", zt);
    const Ie = new MutationObserver(zt);
    Ie.observe(K, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const Dn = (jt) => {
      const Mn = jt.target instanceof Element ? jt.target : null;
      if (!Mn) ot.scrolled = !0;
      else if (Mn.contains(K)) ot.stale = !0;
      else {
        const Pe = Mn.getBoundingClientRect(), tn = tt.getBoundingClientRect();
        if (!(Pe.right > tn.left && Pe.left < tn.right && Pe.bottom > tn.top && Pe.top < tn.bottom)) return;
      }
      at.repaint = !0, rt.wake();
    };
    return V && addEventListener("scroll", Dn, { passive: !0, capture: !0 }), rt.add(at), () => {
      rt.remove(at), clearTimeout(ot.timer), vt.clearRect(0, 0, tt.width, tt.height), _e.disconnect(), $e.disconnect(), K.removeEventListener("glass-measure", zt), Ie.disconnect(), removeEventListener("scroll", Dn, { capture: !0 }), Gt.removeEventListener("pointerdown", we), Gt.removeEventListener("pointerup", ue), Gt.removeEventListener("pointercancel", ue), Gt.removeEventListener("pointerenter", $t), Gt.removeEventListener("pointerleave", Xt), delete K.dataset.glassReady, delete K.dataset.glassTone, K.style.removeProperty("--glass-bend");
      for (const jt of ne) for (const Mn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) jt.el.style.removeProperty(Mn);
      tt.style.scale = "", P.current = null, lt.current = null, Et.current = null, ae();
    };
  }, [l, c, d, N, L, q, m, p, y, x, z]), /* @__PURE__ */ Wt.jsxs(Wt.Fragment, { children: [
    /* @__PURE__ */ Wt.jsx(Jb, {}),
    /* @__PURE__ */ Wt.jsx(
      "canvas",
      {
        ref: Z,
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
}, $b = 120, Ib = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, Pb = `#version 300 es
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
}`, $r = 0.19;
function t2(l, u, s, r) {
  const c = (m) => m * l * Math.exp(-m / s) + u * Math.exp(-2 * m / s);
  if (l * s / Math.E + u * Math.exp(-96 / s) < $r) return 0;
  if (c(r) >= $r) return r;
  let d = Math.min(s, r);
  if (c(d) < $r) return d;
  let h = r;
  for (let m = 0; m < 24; m++) {
    const p = (d + h) / 2;
    c(p) >= $r ? d = p : h = p;
  }
  return h;
}
let bu;
function $v() {
  if (bu !== void 0) return bu;
  bu = null;
  const l = document.createElement("canvas"), u = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), s = document.createElement("canvas"), r = s.getContext("2d");
  if (!u || !r) return null;
  const c = (x, v) => {
    const w = u.createShader(x);
    return w ? (u.shaderSource(w, v), u.compileShader(w), w) : null;
  }, d = c(u.VERTEX_SHADER, Ib), h = c(u.FRAGMENT_SHADER, Pb), m = u.createProgram();
  if (!d || !h || !m) return null;
  if (u.attachShader(m, d), u.attachShader(m, h), u.linkProgram(m), !u.getProgramParameter(m, u.LINK_STATUS)) {
    for (const x of [d, h]) u.getShaderParameter(x, u.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", u.getShaderInfoLog(x));
    return null;
  }
  u.useProgram(m), u.bindBuffer(u.ARRAY_BUFFER, u.createBuffer()), u.bufferData(u.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), u.STATIC_DRAW);
  const p = u.getAttribLocation(m, "aPos");
  u.enableVertexAttribArray(p), u.vertexAttribPointer(p, 2, u.FLOAT, !1, 0, 0), u.uniform1i(u.getUniformLocation(m, "uPage"), 0);
  const y = {};
  for (const x of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) y[x] = u.getUniformLocation(m, x);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-glass-gather", ""), l.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    Su?.end(), bu = null;
  }), bu = { canvas: l, gl: u, at: y, tex: null, tw: 0, th: 0, picture: s, ctx: r }, bu;
}
let Su = null;
function e2(l, u, s, r) {
  if (!n2()) return null;
  const c = bs(), d = $v();
  if (!c || !d) return null;
  const { canvas: h, gl: m, at: p, picture: y, ctx: x } = d, v = Math.max(120, u.span ?? $n.span), w = v * $n.reach, z = Math.max(0, Math.floor(l.x - w)), D = Math.max(0, Math.ceil(u.above ?? 0), Math.floor(l.y - w)), B = Math.min(innerWidth, Math.ceil(l.x + w)), Z = Math.min(innerHeight, Math.ceil(l.y + w)), F = B - z, N = Z - D;
  if (F < 8 || N < 8) return null;
  const L = Math.min(2, devicePixelRatio || 1), q = Su?.gather ?? 0;
  Su?.end();
  const H = (R) => R.hasAttribute("data-glass-skip") || !!u.skip?.(R);
  let P = !1;
  const lt = () => {
    P = !1, x.setTransform(L, 0, 0, L, 0, 0), x.fillStyle = Ed(document.body), x.fillRect(0, 0, F, N), ys(x, document.body, { origin: { left: z, top: D }, region: { left: z, top: D, right: B, bottom: Z }, skip: H, onStale: () => {
      P = !0;
    } }), m.texSubImage2D(m.TEXTURE_2D, 0, 0, 0, m.RGBA, m.UNSIGNED_BYTE, y), m.generateMipmap(m.TEXTURE_2D);
  }, ut = () => document.getAnimations().some((R) => {
    if (R.playState !== "running") return !1;
    const st = R.effect?.target;
    if (!st) return !1;
    for (let Mt = st; Mt; Mt = Mt.parentElement) if (H(Mt)) return !1;
    const bt = st.getBoundingClientRect();
    return bt.width > 0 && bt.height > 0 && bt.right > z && bt.left < B && bt.bottom > D && bt.top < Z;
  });
  y.width = Math.round(F * L), y.height = Math.round(N * L), h.width = y.width, h.height = y.height, h.style.left = `${z}px`, h.style.top = `${D}px`, h.style.width = `${F}px`, h.style.height = `${N}px`, m.viewport(0, 0, h.width, h.height), m.activeTexture(m.TEXTURE0), !d.tex || d.tw !== y.width || d.th !== y.height ? (d.tex && m.deleteTexture(d.tex), d.tex = m.createTexture(), m.bindTexture(m.TEXTURE_2D, d.tex), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_S, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_T, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MAG_FILTER, m.LINEAR), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MIN_FILTER, m.LINEAR_MIPMAP_LINEAR), m.texStorage2D(m.TEXTURE_2D, Math.floor(Math.log2(Math.max(y.width, y.height))) + 1, m.RGBA8, y.width, y.height), d.tw = y.width, d.th = y.height) : m.bindTexture(m.TEXTURE_2D, d.tex), lt();
  let Et = performance.now();
  const _t = yt(v / 600, 0.25, 1), Lt = 0.5 * w / Math.sqrt($n.tight);
  m.uniform2f(p.uRes, F, N), m.uniform1f(p.uDpr, L), m.uniform2f(p.uO, l.x - z, l.y - D), m.uniform1f(p.uSpan, v), m.uniform1f(p.uReach, w), m.uniform1f(p.uScale, _t), m.uniform1f(p.uWidth, Lt);
  const tt = $n.pull, K = $n.falloff * v, vt = (u.haze ?? $n.haze) * _t;
  m.uniform2f(p.uLean, tt, $n.falloff), m.uniform4f(p.uWave, u.haze ?? $n.haze, $n.crest, $n.trough, $n.wake), m.uniform1f(p.uSplit, $n.split);
  const rt = u.keep && parseFloat(getComputedStyle(u.keep).borderTopLeftRadius) || 0;
  let V = "";
  const I = () => {
    const R = u.keep?.getBoundingClientRect(), st = R ? `${R.left},${R.top},${R.width},${R.height}` : "";
    !R || st === V || (V = st, m.uniform4f(p.uKeep, R.left + R.width / 2 - z, R.top + R.height / 2 - D, R.width / 2, R.height / 2), m.uniform1f(p.uKeepR, Math.min(R.width / 2, R.height / 2, rt)));
  };
  m.uniform4f(p.uKeep, 0, 0, 0, 0), m.uniform1f(p.uKeepR, 0), I();
  const nt = performance.now();
  let dt = !1, Ht = () => {
  };
  const It = () => {
    dt || (dt = !0, Ht(), removeEventListener("scroll", Kt, { capture: !0 }), removeEventListener("resize", It), h.remove(), Su === mt && (Su = null));
  }, Kt = () => {
    r?.() || It();
  }, mt = { end: It, gather: q };
  Su = mt;
  let T = !0;
  const J = () => {
    if (dt) return !1;
    const R = performance.now();
    r?.() || (P ? lt() : R - Et >= $b && (Et = R, ut() && lt())), u.keep?.isConnected && !r?.() && I();
    const st = s(R - nt, q, w);
    if (!st)
      return It(), !1;
    mt.gather = st.gather;
    const bt = st.ring > 0 ? w : t2(Math.abs(st.gather) * tt, Math.abs(st.haze) * vt, K, w);
    if (bt <= 0)
      return T || (T = !0, m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT)), !0;
    T = !1, m.uniform1f(p.uGather, st.gather), m.uniform1f(p.uHaze, st.haze), m.uniform1f(p.uFront, st.front), m.uniform1f(p.uRing, st.ring), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT);
    const Mt = Math.max(0, Math.floor((l.x - z - bt - 1) * L)), Dt = Math.min(h.width, Math.ceil((l.x - z + bt + 1) * L)), it = Math.max(0, Math.floor((l.y - D - bt - 1) * L)), St = Math.min(h.height, Math.ceil((l.y - D + bt + 1) * L)), Me = Dt - Mt < h.width || St - it < h.height;
    return Me && (m.enable(m.SCISSOR_TEST), m.scissor(Mt, h.height - St, Math.max(0, Dt - Mt), Math.max(0, St - it))), m.drawArrays(m.TRIANGLES, 0, 3), Me && m.disable(m.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Kt, { capture: !0, passive: !0 }), addEventListener("resize", It), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT), document.body.appendChild(h), Ht = c.drive(J), { end: It, canvas: h };
}
function n2() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!bs() && !!$v();
}
const av = 2;
function a2(l, u = {}) {
  let s = 0, r = 0, c = 0, d = 0, h = !1;
  const m = e2(
    l,
    u,
    (p, y, x) => ({ gather: s, haze: r, front: c * x, ring: d }),
    () => h
  );
  return m && {
    lean: (p, y = p) => {
      s = yt(p, 0, av), r = yt(y);
    },
    ripple: (p, y) => {
      c = yt(p), d = yt(y, 0, av);
    },
    still: () => {
      h = !0;
    },
    end: m.end,
    canvas: m.canvas
  };
}
const lv = {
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
function l2(l) {
  const u = {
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
    palette: lv.colorful
  };
  return l !== "center" ? u : {
    ...u,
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
    palette: lv.green,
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
function Iv(l) {
  return l.anticipation + Math.max(l.travel * 0.6, l.linger + l.rimFade, l.linger + l.hairlineLinger + l.hairlineFade, l.particleLife);
}
function Td(l, u, s, r) {
  const c = (d, h, m) => {
    const p = 1 - d;
    return 3 * p * p * d * h + 3 * p * d * d * m + d * d * d;
  };
  return (d) => {
    if (d <= 0) return 0;
    if (d >= 1) return 1;
    let h = 0, m = 1;
    for (let p = 0; p < 24; p++) {
      const y = (h + m) / 2;
      c(y, l, s) < d ? h = y : m = y;
    }
    return c((h + m) / 2, u, r);
  };
}
const Pv = Td(0.22, 1, 0.36, 1);
let yo = [0.22, 1, 0.36, 1], iv = Pv;
function i2(l) {
  const u = l.easeX1 ?? 0.22, s = l.easeY1 ?? 1, r = l.easeX2 ?? 0.36, c = l.easeY2 ?? 1;
  return u === 0.22 && s === 1 && r === 0.36 && c === 1 ? Pv : ((u !== yo[0] || s !== yo[1] || r !== yo[2] || c !== yo[3]) && (yo = [u, s, r, c], iv = Td(Math.min(Math.max(u, 0), 1), s, Math.min(Math.max(r, 0), 1), c)), iv);
}
const uv = Td(0.42, 0, 0.58, 1), In = (l, u, s) => {
  const r = Math.min(Math.max((s - l) / (u - l), 0), 1);
  return r * r * (3 - 2 * r);
};
function tp() {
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
const ds = 60, u2 = 1.4, o2 = 0.22, r2 = 0.5, s2 = 100, c2 = 0.45, f2 = 0.2, d2 = 0.55;
function h2(l, u, s, r, c, d, h) {
  const m = Iv(c), p = Math.min(Math.max(l, 0), 1) * m, y = p - c.anticipation, x = In(0, Math.max(c.anticipation, 1e-3), p), v = Math.min(Math.max(y / c.travel, 0), 1), w = i2(c)(v), z = c.type === "center", D = c.type === "horizontal", B = z ? 1 : u2, Z = u.x + u.w / 2, F = u.y + u.h / 2, N = Math.min(u.w, u.h) / 2, L = D ? u.h : u.w, q = z ? 0 : Math.max(0, L / 2 - N), H = D ? Math.PI / 2 : 0, P = Math.cos(H), lt = Math.sin(H);
  let ut = 0;
  const Et = ut * L / 2 * c.orientation, _t = ut * c.orientation * c2, Lt = H + _t, tt = In(0, 0.45, w), K = Math.cos(Lt), vt = Math.sin(Lt);
  let rt = 0;
  for (let J = 0; J < 4; J++) {
    const R = (J & 1 ? s : 0) - Z - Et * P, st = (J & 2 ? r : 0) - F - Et * lt;
    rt = Math.max(rt, Math.hypot((K * R + vt * st) * B, -vt * R + K * st));
  }
  const V = rt + (c.swell + ds) * B, I = 1 - In(f2, d2, v), nt = N + Math.max(c.launchGap, 0), dt = y < 0 ? nt + c.inhale * (1 - x) : nt + (V + s2 - nt) * w, Ht = Math.min(r2 * Math.max(c.gatherGlow, 0), 1), It = N - c.rimSoftness, Kt = rt + (c.rimSoftness + c.swell) * B, mt = h ?? tp(), T = In(0, 0.1, w);
  return mt.ox = Z + Et * T * P, mt.oy = F + Et * T * lt, mt.tilt = H + _t * T, mt.spine = q * (1 - tt), mt.radius = dt, mt.moved = w, mt.squash = 1 + (B - 1) * In(0, 0.5, w), mt.time = p, mt.energy = In(0, 0.05, v) * I, mt.swell = c.swell * In(0, 0.3, w), mt.width = s, mt.height = r, mt.gravity = c.pull * x * (1 - In(0, o2, y)), mt.glow = y < 0 ? Ht * x : (Ht + (1 - Ht) * In(0, 0.07, v)) * I, mt.clearRadius = It + (Kt - It) * uv((y - c.linger) / Math.max(c.rimFade, 0.01)), mt.hairClearRadius = It + (Kt - It) * uv((y - c.linger - c.hairlineLinger) / Math.max(c.hairlineFade, 0.01)), mt.rim = c.rimStrength * In(0, 0.1, v) * (1 - In(0.9, 1, p / m)), mt.sparkle = In(0, Math.max(c.anticipation, 1e-3) * 0.35, p), mt.flying = Math.max(y, 0), mt.launched = y > 0, mt.hasCleared = dt > V, mt.ring = z, mt.sideways = D, mt.hold = z ? N : 0, mt;
}
const Tu = 7, m2 = new Float32Array(Tu * 3), Kf = (l, u, s) => {
  const r = Math.sin(l * u + s) * 43758.5453;
  return r - Math.floor(r);
};
function g2(l, u, s, r, c) {
  const d = Math.max(u / 2 - r, 0), h = Math.max(s / 2 - r, 0), m = 4 * (d + h + 0.5 * Math.PI * r), p = m2;
  for (let y = 0; y < Tu; y++) {
    const x = Kf(y, 12.9898, 1.3), v = Kf(y, 78.233, 4.1), w = Kf(y, 39.425, 2.7), z = m * (y + 0.35 * x) / Tu + l * (-22 + 44 * v) * (1 + 2 * c), D = m / Tu * (0.2 + 0.25 * w), B = (0.25 + 0.3 * c) * Math.sin(l * (1.1 + 1.2 * x) * (1 + c) + y * 2.4);
    p[y * 3] = z, p[y * 3 + 1] = D, p[y * 3 + 2] = (0.2 + 2.6 * v) * (1 + B);
  }
  return p;
}
const v2 = 0.22, p2 = 0.3, Ir = (l, u, s) => {
  const r = Math.sin(l * 12.9898 + u * 78.233 + s * 37.719) * 43758.5453;
  return r - Math.floor(r);
};
function y2(l) {
  const u = [];
  for (let s = 0; s < Math.round(l.particleCount); s++) {
    const r = s + 1, c = (h) => r * h % 1, d = c(0.5497004779);
    u.push({
      index: r,
      column: (c(0.7548776662) * 2 - 1) * 0.92,
      heading: c(0.7548776662) * 2 * Math.PI,
      pace: 0.35 + 0.72 * Math.sqrt(c(0.8191725134)),
      drift: 15 + 50 * c(0.6710436067),
      sway: 3 + 11 * c(0.4142135624),
      swayRate: 2.5 + 3.5 * c(0.7320508076),
      twinkleRate: 8 + 12 * c(0.2360679775),
      phase: c(0.6180339887) * 2 * Math.PI,
      life: l.particleLife * (0.4 + 0.6 * c(0.6457513111)),
      size: l.particleSize * (0.55 + 0.45 * d * d),
      brightness: 0.3 + 0.7 * c(0.6055512755),
      hop: 0.16 + 0.14 * c(0.1231056256),
      hopOffset: c(0.472135955)
    });
  }
  return u;
}
function b2(l, u, s, r, c = { x: 0, y: 0, a: 0 }) {
  const d = 0.5 + 0.5 * Math.sin(u.time * l.twinkleRate + l.phase), h = l.brightness * (0.7 + 0.3 * d), m = Math.min(Math.max(r.particleSpread, 0), 1), p = s.x + s.w / 2, y = s.y + s.h / 2;
  if (!u.launched) {
    const L = u.time / l.hop + l.hopOffset, q = Math.floor(L), H = L - q, P = In(0, 0.25, H) * (1 - In(0.55, 1, H)), lt = 1 - In(r.anticipation * 0.75, r.anticipation, u.time), ut = u.sparkle * P * lt * h * r.gatherDots;
    if (u.ring) {
      const mt = Ir(l.index, q, 1) * 2 * Math.PI, T = Math.min(s.w, s.h) / 2 + r.particleGap + r.particleFlight, R = T + Math.max(r.particleReach - T, 0) * Ir(l.index, q, 2) - r.particleFlight * H * H;
      return c.x = p + Math.cos(mt) * R, c.y = y + Math.sin(mt) * R, c.a = ut, c;
    }
    const Et = (u.sideways ? s.h : s.w) / 2, _t = (u.sideways ? s.w : s.h) / 2, Lt = (Ir(l.index, q, 1) * 2 - 1) * (Et + 24), tt = r.particleGap + r.particleFlight, K = tt + Math.max(r.particleReach - tt, 0) * Ir(l.index, q, 2), vt = Math.min(s.w, s.h) / 2, rt = _t + K, V = Math.min(Math.max(Lt, -Et + vt), Et - vt), I = u.sideways ? p + rt : p + Lt, nt = u.sideways ? y + Lt : y - rt, dt = (u.sideways ? p + _t : p + V) - I, Ht = (u.sideways ? y + V : y - _t) - nt, It = Math.max(Math.hypot(dt, Ht), 1), Kt = r.particleFlight * H * H;
    return c.x = I + dt / It * Kt, c.y = nt + Ht / It * Kt, c.a = ut, c;
  }
  const v = (1 - In(l.life * 0.55, l.life, u.flying)) * h, w = l.sway * Math.sin(l.swayRate * u.flying + l.phase) * Math.min(u.flying / 0.25, 1);
  if (u.ring) {
    const L = Math.min(s.w, s.h) / 2, q = L + ((u.radius - L) * l.pace + l.drift * u.flying) * m, H = Math.cos(l.heading), P = Math.sin(l.heading);
    return c.x = u.ox + H * q - P * w, c.y = u.oy + P * q + H * w, c.a = v, c;
  }
  const z = Math.min(s.w, s.h) / 2, D = 1 + v2 * u.moved * l.pace * m, B = l.column * (u.sideways ? s.h : s.w) / 2 * D + w, Z = (z + (u.radius - z) * l.pace * m) * (1 - p2 * l.column * l.column) + l.drift * u.flying * m, F = Math.cos(u.tilt), N = Math.sin(u.tilt);
  return c.x = u.ox + F * B + N * Z, c.y = u.oy + N * B - F * Z, c.a = v, c;
}
function Jf(l) {
  const u = (p) => {
    const y = p / 255;
    return y <= 0.04045 ? y / 12.92 : Math.pow((y + 0.055) / 1.055, 2.4);
  }, [s, r, c] = [u(l[0]), u(l[1]), u(l[2])], d = Math.cbrt(0.4122214708 * s + 0.5363325363 * r + 0.0514459929 * c), h = Math.cbrt(0.2119034982 * s + 0.6806995451 * r + 0.1073969566 * c), m = Math.cbrt(0.0883024619 * s + 0.2817188376 * r + 0.6299787005 * c);
  return [0.2104542553 * d + 0.793617785 * h - 0.0040720468 * m, 1.9779984951 * d - 2.428592205 * h + 0.4505937099 * m, 0.0259040371 * d + 0.7827717662 * h - 0.808675766 * m];
}
const Wf = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, x2 = `#version 300 es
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
}`, w2 = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, S2 = `#version 300 es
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
uniform vec3 uLumps[${Tu}];
out vec4 outColor;

const float coverZone = ${ds.toFixed(1)};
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
  for (int i = 0; i < ${Tu}; i++) {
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
}`, E2 = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, T2 = `#version 300 es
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
function ov(l, u, s) {
  const r = l.createShader(u);
  if (l.shaderSource(r, s), l.compileShader(r), !l.getShaderParameter(r, l.COMPILE_STATUS))
    throw new Error(`${u === l.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${l.isContextLost() ? "context lost" : l.getShaderInfoLog(r)}`);
  return r;
}
function Pr(l, u, s) {
  const r = l.createProgram();
  if (l.attachShader(r, ov(l, l.VERTEX_SHADER, u)), l.attachShader(r, ov(l, l.FRAGMENT_SHADER, s)), l.bindAttribLocation(r, 0, "aPos"), l.bindAttribLocation(r, 0, "aDot"), l.linkProgram(r), !l.getProgramParameter(r, l.LINK_STATUS)) throw new Error(l.getProgramInfoLog(r) || "link");
  const c = /* @__PURE__ */ new Map();
  return { p: r, loc: (h) => (c.has(h) || c.set(h, l.getUniformLocation(r, h)), c.get(h)) };
}
const M2 = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], _i = 7;
function rv(l) {
  const u = l;
  return {
    w: u.naturalWidth || u.videoWidth || u.displayWidth || u.width || 1,
    h: u.naturalHeight || u.videoHeight || u.displayHeight || u.height || 1
  };
}
class A2 {
  constructor(u, s = {}) {
    this.canvas = u, this.screens = { content: null, revealed: null }, this.blank = null, this.sizePt = { w: 1, h: 1 }, this.farBlur = -1, this.field = new Float32Array(19), this.dotsSize = 0, this.pal = new Float32Array(27), this.palKey = null, this.ahead = new Float32Array(3), this.behind = new Float32Array(3), this.scratches = /* @__PURE__ */ new Map(), this.alpha = !!s.alpha;
    const r = u.getContext("webgl2", {
      antialias: !1,
      premultipliedAlpha: !0,
      alpha: this.alpha,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: !1
    });
    if (this.ok = !!r, this.gl = r, !r) {
      this.quad = this.dots = null, this.main = this.blur = this.copy = this.dot = null;
      return;
    }
    this.main = Pr(r, Wf, S2), this.blur = Pr(r, Wf, x2), this.copy = Pr(r, Wf, w2), this.dot = Pr(r, E2, T2), this.quad = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), r.STATIC_DRAW), this.dots = r.createBuffer();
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
  has(u) {
    return !!this.screens[u];
  }
  texture(u, s, r, c = !1) {
    const d = this.gl, h = d.createTexture();
    return d.bindTexture(d.TEXTURE_2D, h), d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r ? d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, d.RGBA, d.UNSIGNED_BYTE, r) : d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, u, s, 0, d.RGBA, d.UNSIGNED_BYTE, null), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_MIN_FILTER, c ? d.LINEAR_MIPMAP_LINEAR : d.LINEAR), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_MAG_FILTER, d.LINEAR), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_WRAP_S, d.CLAMP_TO_EDGE), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_WRAP_T, d.CLAMP_TO_EDGE), c && d.generateMipmap(d.TEXTURE_2D), h;
  }
  target(u, s) {
    const r = this.gl, c = this.texture(u, s), d = r.createFramebuffer();
    return r.bindFramebuffer(r.FRAMEBUFFER, d), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, c, 0), { tex: c, fb: d, w: u, h: s };
  }
  drop(u) {
    u && (this.gl.deleteTexture(u.tex), this.gl.deleteFramebuffer(u.fb));
  }
  quadDraw(u) {
    const s = this.gl;
    s.useProgram(u.p), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.enableVertexAttribArray(0), s.vertexAttribPointer(0, 2, s.FLOAT, !1, 0, 0), s.drawArrays(s.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(u, s, r, c, d) {
    const h = this.gl, m = s / this.sizePt.w, p = c * m, y = Math.max(1, Math.round(p / 5)), x = Math.max(1, Math.round(s / y)), v = Math.max(1, Math.round(r / y));
    let w = d;
    (!w || w.w !== x || w.h !== v) && (this.drop(w), w = this.target(x, v));
    const z = this.scratch(x, v);
    h.viewport(0, 0, x, v), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.activeTexture(h.TEXTURE0), h.bindTexture(h.TEXTURE_2D, u), h.useProgram(this.copy.p), h.uniform1i(this.copy.loc("uTex"), 0), h.uniform1f(this.copy.loc("uLod"), Math.log2(y)), this.quadDraw(this.copy);
    const D = p / y;
    return h.useProgram(this.blur.p), h.uniform1i(this.blur.loc("uTex"), 0), h.uniform1f(this.blur.loc("uSigma"), Math.max(D, 0.01)), h.bindFramebuffer(h.FRAMEBUFFER, z.fb), h.bindTexture(h.TEXTURE_2D, w.tex), h.uniform2f(this.blur.loc("uStep"), 1 / x, 0), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.bindTexture(h.TEXTURE_2D, z.tex), h.uniform2f(this.blur.loc("uStep"), 0, 1 / v), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, null), w;
  }
  scratch(u, s) {
    const r = `${u}x${s}`;
    let c = this.scratches.get(r);
    return c || (c = this.target(u, s), this.scratches.set(r, c)), c;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(u, s, r, c, d = "content") {
    if (!this.ok) return;
    const h = this.gl, { w: m, h: p } = rv(u);
    this.sizePt.w = s, this.sizePt.h = r;
    let y = this.screens[d];
    y && (y.w !== m || y.h !== p) && (this.dropScreen(y), y = null), y ? (h.bindTexture(h.TEXTURE_2D, y.sharp), h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), h.texImage2D(h.TEXTURE_2D, 0, h.RGBA, h.RGBA, h.UNSIGNED_BYTE, u), h.generateMipmap(h.TEXTURE_2D)) : y = { sharp: this.texture(m, p, u, !0), near: null, far: null, w: m, h: p }, y.near = this.blurred(y.sharp, y.w, y.h, _i, y.near), y.far = this.blurred(y.sharp, y.w, y.h, Math.max(c, _i), y.far), this.screens[d] = y, this.farBlur = c;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(u, s) {
    this.sizePt.w = Math.max(u, 1), this.sizePt.h = Math.max(s, 1);
  }
  /** Lets a screen go: the revealed one, to go back to one screen on both
      sides, or the content, to draw the colour alone. */
  clearScreen(u) {
    this.ok && (this.dropScreen(this.screens[u]), this.screens[u] = null);
  }
  dropScreen(u) {
    u && (this.gl.deleteTexture(u.sharp), this.drop(u.near), this.drop(u.far));
  }
  /** Writes `source` over part of a screen, its top left corner at pixel
      (x, y): a part of the element that changes while the wave is out, such
      as a canvas animating under it. Call `reblur` once the frame's patches
      are in, so the blurred copies carry them too. */
  patchScreen(u, s, r, c) {
    if (!this.ok) return;
    const d = this.screens[u];
    if (!d) return;
    const { w: h, h: m } = rv(s);
    if (r < 0 || c < 0 || r + h > d.w || c + m > d.h) return;
    const p = this.gl;
    p.bindTexture(p.TEXTURE_2D, d.sharp), p.pixelStorei(p.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), p.texSubImage2D(p.TEXTURE_2D, 0, r, c, p.RGBA, p.UNSIGNED_BYTE, s), p.generateMipmap(p.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(u) {
    if (!this.ok) return;
    const s = this.screens[u];
    s && (s.near = this.blurred(s.sharp, s.w, s.h, _i, s.near), s.far = this.blurred(s.sharp, s.w, s.h, Math.max(this.farBlur, _i), s.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(u) {
    if (!(!this.ok || u === this.farBlur)) {
      this.farBlur = u;
      for (const s of [this.screens.content, this.screens.revealed])
        s && (s.far = this.blurred(s.sharp, s.w, s.h, Math.max(u, _i), s.far));
    }
  }
  /** Empties the canvas: over a page, the page alone shows. */
  clear() {
    if (!this.ok) return;
    const u = this.gl;
    u.bindFramebuffer(u.FRAMEBUFFER, null), u.viewport(0, 0, this.canvas.width, this.canvas.height), u.clearColor(0, 0, 0, 0), u.clear(u.COLOR_BUFFER_BIT);
  }
  /** A single clear texel, bound where a screen is missing. */
  blankTexture() {
    if (!this.blank) {
      const u = this.gl;
      this.blank = u.createTexture(), u.bindTexture(u.TEXTURE_2D, this.blank), u.texImage2D(u.TEXTURE_2D, 0, u.RGBA, 1, 1, 0, u.RGBA, u.UNSIGNED_BYTE, new Uint8Array(4)), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MIN_FILTER, u.NEAREST), u.texParameteri(u.TEXTURE_2D, u.TEXTURE_MAG_FILTER, u.NEAREST);
    }
    return this.blank;
  }
  /** One frame. `front` null draws the content at rest — or, over a page,
        nothing: the page is the picture.
  
        Without a content screen an opaque renderer has nothing to draw; one
        over a page draws the colour, the rim and the dots alone. */
  render(u, s, r, c, d = {}) {
    if (!this.ok) return;
    const h = this.screens.content;
    if (!h && !this.alpha) return;
    if (!u && this.alpha) {
      this.clear();
      return;
    }
    const m = d.same ? h : this.screens.revealed ?? h, p = this.gl, y = this.canvas.width, x = this.canvas.height;
    p.bindFramebuffer(p.FRAMEBUFFER, null), p.viewport(0, 0, y, x), p.disable(p.BLEND);
    const v = this.main;
    p.useProgram(v.p);
    const w = h ? null : this.blankTexture();
    for (let q = 0; q < 6; q++) {
      const H = q < 3 ? h : m, P = H ? q % 3 === 0 ? H.sharp : q % 3 === 1 ? H.near.tex : H.far.tex : w;
      p.activeTexture(p.TEXTURE0 + q), p.bindTexture(p.TEXTURE_2D, P), p.uniform1i(v.loc(M2[q]), q);
    }
    p.uniform2f(v.loc("uSize"), this.sizePt.w, this.sizePt.h), p.uniform2f(v.loc("uPx"), y, x);
    const z = !!u;
    if (p.uniform1i(v.loc("uLive"), z ? 1 : 0), !u) {
      p.uniform1i(v.loc("uRevealed"), 0), this.quadDraw(v);
      return;
    }
    const D = h ? Math.min(Math.max(d.gain ?? 1, 0), 1) : 0, B = u.energy * D, Z = u.gravity * D, F = this.field;
    F[0] = u.ox, F[1] = u.oy, F[2] = u.spine, F[3] = u.radius, F[4] = u.squash, F[5] = u.time, F[6] = B, F[7] = u.swell, F[8] = u.width, F[9] = u.height, F[10] = Z, F[11] = u.glow, F[12] = u.clearRadius, F[13] = u.rim, F[14] = u.tilt, F[15] = u.ring ? 1 : 0, F[16] = u.hold, F[17] = u.launched ? 1 : 0, F[18] = u.hairClearRadius, p.uniform1fv(v.loc("uF"), F);
    const N = B > 0;
    p.uniform1i(v.loc("uContent"), u.hasCleared ? 0 : 1), p.uniform1i(v.loc("uRevealed"), u.launched ? 1 : 0), p.uniform1i(v.loc("uLens"), N || Z > 0 ? 1 : 0), p.uniform1i(v.loc("uSame"), d.same || m === h ? 1 : 0), p.uniform1i(v.loc("uRound"), d.round ? 1 : 0), p.uniform1f(v.loc("uFloor"), Math.min(Math.max(d.floor ?? (this.alpha ? 0 : 1), 0), 1)), p.uniform1f(v.loc("uRelease"), Math.max(d.release ?? 0, 0)), p.uniform1f(v.loc("uAmplitude"), s.amplitude), p.uniform1f(v.loc("uLensWidth"), s.lensWidth), p.uniform1f(v.loc("uAberration"), s.aberration), p.uniform1f(v.loc("uBlur"), N ? Math.max(s.blur, _i) : 0), p.uniform1f(v.loc("uBlurAhead"), s.blurAhead), p.uniform1f(v.loc("uBlurBehind"), s.blurBehind), p.uniform1f(v.loc("uNear"), _i);
    const L = Math.min(s.palette.colors.length, 9);
    if (this.palKey !== s.palette) {
      this.palKey = s.palette;
      for (let q = 0; q < L; q++) this.pal.set(Jf(s.palette.colors[q]), q * 3);
      this.ahead.set(Jf(s.palette.ahead)), this.behind.set(Jf(s.palette.behind));
    }
    if (p.uniform3fv(v.loc("uPal"), this.pal), p.uniform1i(v.loc("uPalCount"), Math.max(L, 1)), p.uniform3fv(v.loc("uAhead"), this.ahead), p.uniform3fv(v.loc("uBehind"), this.behind), p.uniform1f(v.loc("uLead"), s.lead), p.uniform1f(v.loc("uTail"), s.tail), p.uniform1f(v.loc("uStrength"), s.strength), p.uniform1f(v.loc("uRimWidth"), s.rimWidth), p.uniform1f(v.loc("uRimSoftness"), s.rimSoftness), p.uniform1f(v.loc("uCorner"), s.cornerRadius), p.uniform1f(v.loc("uUneven"), s.rimUnevenness), p.uniform1f(v.loc("uPulse"), s.rimPulse), p.uniform1f(v.loc("uHairW"), s.hairlineWidth), p.uniform1f(v.loc("uHairO"), s.hairlineOpacity), p.uniform1f(v.loc("uHairWhite"), s.hairlineWhite), p.uniform3fv(v.loc("uLumps"), r), this.quadDraw(v), c && c.count > 0) {
      const q = this.dot;
      p.enable(p.BLEND), p.blendFunc(p.ONE, p.ONE_MINUS_SRC_ALPHA), p.useProgram(q.p), p.uniform2f(q.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const H = y / this.sizePt.w;
      p.uniform1f(q.loc("uScale"), H), p.uniform1f(q.loc("uPoint"), Math.ceil((s.particleSize + 1) * H) + 2), p.bindBuffer(p.ARRAY_BUFFER, this.dots), this.dotsSize < c.data.length && (p.bufferData(p.ARRAY_BUFFER, c.data.byteLength, p.DYNAMIC_DRAW), this.dotsSize = c.data.length), p.bufferSubData(p.ARRAY_BUFFER, 0, c.data, 0, c.count * 3), p.enableVertexAttribArray(0), p.vertexAttribPointer(0, 3, p.FLOAT, !1, 0, 0), p.drawArrays(p.POINTS, 0, c.count), p.disable(p.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(u, s, r, c, d = {}) {
    if (!this.ok) return;
    const h = this.gl;
    h.enable(h.SCISSOR_TEST), h.scissor(0, 0, 1, 1), this.render(u, s, r, c, d), h.disable(h.SCISSOR_TEST), this.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const u = this.gl;
    this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = { content: null, revealed: null }, this.blank && u.deleteTexture(this.blank), this.blank = null;
    for (const s of this.scratches.values()) this.drop(s);
    this.scratches.clear();
    for (const s of [this.main, this.blur, this.copy, this.dot]) u.deleteProgram(s.p);
    u.deleteBuffer(this.quad), u.deleteBuffer(this.dots);
  }
}
const R2 = ["top", "bottom", "left", "right", "center"], ep = {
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
}, C2 = `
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
`, np = 200, hs = ["pointerdown", "wheel", "keydown"], z2 = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, O2 = `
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
let xu;
function _2() {
  if (xu !== void 0) return xu;
  xu = null;
  const l = document.createElement("canvas"), u = l.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!u) return null;
  const s = (p, y) => {
    const x = u.createShader(p);
    return x ? (u.shaderSource(x, y), u.compileShader(x), x) : null;
  }, r = s(u.VERTEX_SHADER, z2), c = s(u.FRAGMENT_SHADER, O2), d = u.createProgram();
  if (!r || !c || !d) return null;
  if (u.attachShader(d, r), u.attachShader(d, c), u.linkProgram(d), !u.getProgramParameter(d, u.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", u.getShaderInfoLog(c)), null;
  u.useProgram(d), u.bindBuffer(u.ARRAY_BUFFER, u.createBuffer()), u.bufferData(u.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), u.STATIC_DRAW);
  const h = u.getAttribLocation(d, "a");
  u.enableVertexAttribArray(h), u.vertexAttribPointer(h, 2, u.FLOAT, !1, 0, 0);
  const m = {};
  for (const p of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) m[p] = u.getUniformLocation(d, p);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    l.remove(), xu = void 0;
  }), ap(), xu = { canvas: l, gl: u, at: m, hue: Math.random() * 0.4, born: performance.now() }, xu;
}
function ap() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const l = document.createElement("style");
  l.setAttribute("data-sweep-css", ""), l.textContent = C2, document.head.appendChild(l);
}
function ms(l) {
  const u = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let s = u.nextNode();
  for (; s; ) {
    let r = !0;
    if (!l.has(s) && !s.hasAttribute("data-glass-gather") && !s.hasAttribute("data-sweep-band")) {
      const c = getComputedStyle(s), d = c.getPropertyValue("view-transition-name");
      d && d !== "none" && (s.setAttribute("data-sweep-unnamed", ""), l.add(s)), r = c.display !== "none";
    }
    s = r ? u.nextNode() : N2(u);
  }
}
function N2(l) {
  do
    if (l.nextSibling()) return l.currentNode;
  while (l.parentNode());
  return null;
}
function lp(l) {
  for (const u of l) u.removeAttribute("data-sweep-unnamed");
  l.clear();
}
let bo;
const D2 = 393 * 852, B2 = 9e6, U2 = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function L2() {
  if (bo !== void 0) return bo;
  bo = null;
  const l = document.createElement("canvas"), u = new A2(l, { alpha: !0 });
  if (!u.ok) return null;
  l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const s = () => {
    const c = document.createElement("canvas");
    return c.setAttribute("aria-hidden", "true"), c.setAttribute("data-glass-skip", ""), c.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", c;
  }, r = { canvas: l, renderer: u, pictures: [s(), s()], cut: null };
  l.addEventListener("webglcontextlost", () => {
    l.remove();
    for (const c of r.pictures) c.remove();
    bo = void 0;
  }), ap();
  try {
    const c = document.createElement("style");
    c.setAttribute("data-sweep-cut", ""), document.head.appendChild(c);
    const d = c.sheet;
    d && (d.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), d.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [d.cssRules[0], d.cssRules[1]]);
  } catch {
  }
  return bo = r, r;
}
const H2 = (l) => {
  const [u, s, r] = up(l);
  return [u * 255, s * 255, r * 255];
}, ts = (l, u, s) => [l[0] + (u[0] - l[0]) * s, l[1] + (u[1] - l[1]) * s, l[2] + (u[2] - l[2]) * s];
function k2(l, u) {
  if (l) {
    const [r, c, d, h] = [0, 1, 2, 3].map((m) => H2(l[m % l.length]));
    return { colors: [c, d, r, h, c, ts(d, h, 0.5), ts(c, r, 0.5)], ahead: h, behind: r };
  }
  const s = (r) => [0, 1, 2].map((c) => yt(u.a[c] + u.b[c] * Math.cos(2 * Math.PI * (u.c[c] * r + u.d[c]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((r) => s(r / 7)), ahead: ts(s(0.2), [255, 255, 255], 0.45), behind: ts(s(0.7), [0, 0, 0], 0.3) };
}
function q2({ point: l, keep: u, under: s, span: r, above: c, work: d, change: h, S: m, from: p, colors: y, taken: x, engine: v, w }) {
  Di = !0;
  const z = u instanceof HTMLElement ? u : null, D = z?.contains(document.activeElement) ? document.activeElement : null;
  z && (z.inert = !0);
  const B = () => {
    !z || !z.inert || (z.inert = !1, D?.isConnected && document.activeElement === document.body && D.focus({ preventScroll: !0 }));
  }, { canvas: Z, renderer: F, pictures: N } = w, L = document.documentElement, q = innerWidth, H = innerHeight, P = x?.lean.canvas.isConnected ? x : null;
  let lt = P ? P.lean : rp(l, r, u, c);
  const ut = P?.gather ?? 0, Et = P?.haze ?? 0, _t = sp(u, l, m.sink, ut), Lt = () => m.beat > 0 ? Mu(m.beat) : void 0, tt = p === "center", K = tt ? "center" : p === "left" || p === "right" ? "horizontal" : "vertical", vt = p === "right", rt = p === "top", V = yt(Math.sqrt(q * H / D2), 0.6, 2.2), I = q / V, nt = H / V, dt = l2(K), Ht = dt;
  for (const [at, Ct] of Object.entries({ ...U2, ...m.wave })) typeof Ct == "number" && Number.isFinite(Ct) && (Ht[at] = Ct);
  dt.palette = k2(y, m.palette), dt.cornerRadius = 0, dt.hairlineWidth /= Math.sqrt(V), dt.particleSize /= Math.sqrt(V);
  const It = Iv(dt), Kt = y2(dt), mt = { data: new Float32Array(Kt.length * 3), count: 0 }, T = tp(), J = { x: 0, y: 0, a: 0 }, R = tt && s?.isConnected ? s.getBoundingClientRect() : null, st = vt ? q - l.x : l.x, bt = rt ? H - l.y : l.y;
  let Mt;
  if (tt) Mt = R && R.width > 0 ? { x: R.left, y: R.top, w: R.width, h: R.height } : { x: st - 29 * V, y: bt - 29 * V, w: 58 * V, h: 58 * V };
  else if (K === "horizontal") {
    const at = Math.min(H * 0.5, 240 * V);
    Mt = { x: -20 * V, y: bt - at / 2, w: 40 * V, h: at };
  } else {
    const at = Math.min(q - 48 * V, 345 * V);
    Mt = { x: st - at / 2, y: H - 20 * V, w: at, h: 40 * V };
  }
  const Dt = { x: Mt.x / V, y: Mt.y / V, w: Mt.w / V, h: Mt.h / V }, it = Math.min(2, devicePixelRatio || 1, Math.sqrt(B2 / (q * H))), St = Math.max(1, Math.round(q * it)), Me = Math.max(1, Math.round(H * it)), ot = (at) => at.hasAttribute("data-glass-skip") || at === u, xn = (at, Ct) => {
    const zt = N[at];
    zt.isConnected || document.body.appendChild(zt), (zt.width !== St || zt.height !== Me) && (zt.width = St, zt.height = Me);
    const ae = zt.getContext("2d");
    return ae ? (ae.setTransform(vt ? -it : it, 0, 0, rt ? -it : it, vt ? St : 0, rt ? Me : 0), ae.globalAlpha = 1, ae.fillStyle = Ed(document.body), ae.fillRect(0, 0, q, H), ys(ae, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: q, bottom: H }, skip: ot }), F.setScreen(zt, I, nt, dt.blur, Ct), !0) : !1;
  };
  Z.width = St, Z.height = Me, Z.style.width = `${q}px`, Z.style.height = `${H}px`, Z.style.transform = vt || rt ? `scale(${vt ? -1 : 1}, ${rt ? -1 : 1})` : "", F.clear();
  const ge = (at = 0, Ct = 0) => {
    const zt = T.radius - ds;
    if (zt <= 0) return "none";
    const ae = [], we = (Xt, Gt) => ae.push(`${(Xt - at).toFixed(1)}px ${(Gt - Ct).toFixed(1)}px`);
    for (const [Xt, Gt] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) we(Xt * q, Gt * H);
    const ue = Math.cos(T.tilt), $t = Math.sin(T.tilt);
    for (let Xt = 0; Xt <= 56; Xt++) {
      const Gt = Xt / 56 * Math.PI * 2, _e = ((Math.cos(Gt) >= 0 ? T.spine : -T.spine) + zt * Math.cos(Gt)) / T.squash, $e = zt * Math.sin(Gt), Ie = (T.ox + ue * _e - $t * $e) * V, Dn = (T.oy + $t * _e + ue * $e) * V;
      we(vt ? q - Ie : Ie, rt ? H - Dn : Dn);
    }
    return `polygon(evenodd, ${ae.join(", ")})`;
  }, he = ds + dt.swell + 12;
  let At = "waiting";
  const Qt = performance.now();
  let ne = 0, pe = 0, Fe = 0, Ln = 1, Ve = { gather: ut, haze: Et }, Nn = !1, cn = null, fn = null;
  const Oe = /* @__PURE__ */ new Set(), Le = () => {
    for (const at of w.cut ?? []) at.style.clipPath = "";
  }, We = () => {
    const at = !!cn && !T.hasCleared;
    cn?.skipTransition(), lt?.end(), lt = null, B(), at && Nn && (Nn = !1, xn(1, "content"));
  }, mn = (at) => {
    We(), at instanceof PointerEvent && at.isPrimary && at.button === 0 && op(at);
  }, Tn = () => {
    cn = null, fn?.cancel(), fn = null, Le();
    for (const at of hs) removeEventListener(at, mn, !0);
    L.removeAttribute("data-sweep"), lp(Oe), u?.removeAttribute("data-sweep-kept"), At === "run" && We();
  }, gn = () => {
    Fe = performance.now(), Ln = Ve.gather, At = "run";
  }, sa = (at) => at.catch(() => {
  }).then(() => {
    We(), Nn = !1, xn(0, "content"), requestAnimationFrame(gn);
  }), ta = () => {
    At = "turn", lt?.still(), xn(0, "content"), document.body.appendChild(Z), ms(Oe), L.setAttribute("data-sweep", ""), R && u?.setAttribute("data-sweep-kept", "");
    let at = Promise.resolve(), Ct = !1;
    const zt = document.startViewTransition(async () => {
      at = Promise.resolve().then(h), Ct = !await Promise.race([at.then(() => !0, () => !0), Mu(np).then(() => !1)]), Ct || (Nn = xn(1, "revealed"), ms(Oe));
    });
    cn = zt, zt.finished.catch(() => {
    }).then(Tn), zt.ready.then(
      () => {
        if (Ct) {
          zt.skipTransition(), sa(at);
          return;
        }
        if (R)
          try {
            fn = L.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), fn.pause();
          } catch {
          }
        for (const ae of hs) addEventListener(ae, mn, { capture: !0, passive: !0 });
        gn();
      },
      () => {
        sa(at);
      }
    );
  }, ea = () => {
    lt?.end(), lt = null, _t.end(), cn?.skipTransition(), Le(), F.lost || F.clear(), Z.remove(), Di = !1, B();
  };
  Promise.all([d, Mu(m.gather)]).then(Lt).then(
    () => {
      ne = performance.now(), pe = Ve.gather, At = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ea
  );
  const Ma = R ? Math.max(...[R.left, R.right].flatMap((at) => [R.top, R.bottom].map((Ct) => Math.hypot(at - (R.left + R.width / 2), Ct - (R.top + R.height / 2))))) : 0;
  return v.drive(() => {
    if (!Di) return !1;
    const at = performance.now();
    let { gather: Ct, haze: zt } = Ve;
    if (At === "waiting" || At === "snap") {
      const ae = yt((at - Qt) / (m.gather + m.beat));
      if (Ct = ut + Math.max(0, m.hold - ut) * Ha(ae) * ae, zt = Et, At === "snap") {
        const we = Math.max(m.strike, pe), ue = we > 0 ? m.snap * (1 - pe / we) : 0, $t = ue > 0 ? yt((at - ne) / ue) : 1;
        if (Ct = pe + (we - pe) * ip($t), zt = Et + (1 - Et) * Ha($t), $t >= 1)
          return Ve = { gather: Ct, haze: zt }, lt?.lean(Ct, zt), _t.to(Ct), ta(), !0;
      }
    } else if (At === "run") {
      if (F.lost)
        return ea(), !1;
      const ae = at - Fe, we = yt(ae / (It * 1e3)), ue = Math.max(0, 1 - ae / Math.max(1, m.letGo)) ** 2;
      if (Ct = Ln * ue, zt = Math.min(1, Ln) * ue, we >= 1)
        return ea(), !1;
      if (h2(we, Dt, I, nt, dt, null, T), cn) {
        if (T.hasCleared) We();
        else if (w.cut) {
          w.cut[0].style.clipPath = ge();
          const Xt = lt?.canvas.getBoundingClientRect();
          w.cut[1].style.clipPath = Xt ? ge(Xt.left, Xt.top) : "";
        }
        fn && (fn.currentTime = Ha(yt((T.radius * V - Ma - 24) / (0.3 * H))) * 1e3);
      }
      let $t = 0;
      for (const Xt of Kt)
        b2(Xt, T, Dt, dt, J), !(J.a <= 2e-3) && (mt.data[$t * 3] = J.x, mt.data[$t * 3 + 1] = J.y, mt.data[$t * 3 + 2] = Math.floor(Xt.size * 10) + Math.min(J.a, 0.999), $t++);
      mt.count = $t, F.setSize(I, nt), F.setBlur(dt.blur), F.render(T, dt, g2(we * It, I, nt, 0, dt.rimPulse), mt, { floor: 0, gain: 1, round: !0, same: !Nn, release: Nn ? he : 0 });
    }
    return Ve = { gather: Ct, haze: zt }, lt?.lean(Ct, zt), _t.to(Ct), !0;
  }), !0;
}
const Ha = (l) => l * l * (3 - 2 * l), ip = (l) => 1 - (1 - l) ** 3, up = (l) => {
  const u = l.replace("#", ""), s = parseInt(u.length === 3 ? u.replace(/./g, "$&$&") : u, 16) || 0;
  return [(s >> 16) / 255, (s >> 8 & 255) / 255, (s & 255) / 255];
}, Mu = (l) => new Promise((u) => setTimeout(u, l));
function op(l) {
  const u = (c) => {
    if (r(), c.target !== document.documentElement) return;
    const d = document.elementFromPoint(l.clientX, l.clientY);
    !(d instanceof HTMLElement) || d === document.documentElement || (c.stopImmediatePropagation(), d.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), d.click());
  }, s = setTimeout(() => r(), 1500), r = () => {
    clearTimeout(s), removeEventListener("click", u, !0);
  };
  addEventListener("click", u, !0);
}
function X2({ zone: l, along: u, lag: s, center: r, sideways: c, far: d }) {
  const p = s + l, y = Math.ceil((p + l + 1.5 * u) / 4), x = y * 4, v = document.createElement("canvas");
  v.width = c ? y : 96, v.height = c ? 96 : y;
  const w = v.getContext("2d");
  if (!w) return null;
  const z = w.createImageData(v.width, v.height);
  for (let Z = 0; Z < 96; Z++) {
    const F = yt(((Z + 0.5) / 96 - r) / 0.5, -1, 1), N = p - s * F * F;
    for (let L = 0; L < y; L++) {
      const q = yt(((L + 0.5) * 4 - N + l) / (2 * l)), H = d ? y - 1 - L : L;
      z.data[(c ? Z * v.width + H : H * v.width + Z) * 4 + 3] = Math.round(255 * q * q * (3 - 2 * q));
    }
  }
  w.putImageData(z, 0, 0);
  const D = v.toDataURL("image/png"), B = new Image();
  return B.src = D, B.decode?.().catch(() => {
  }), { url: D, length: x, crest: p, read: B };
}
let Di = !1;
const G2 = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, rp = (l, u, s, r) => a2(l, { span: u ?? Math.min(innerWidth, innerHeight), keep: s, above: r, skip: s && ((c) => c === s) });
function sp(l, u, s, r) {
  const c = s > 0 && l instanceof HTMLElement ? l : null;
  if (!c) return { to: (m) => {
  }, end: () => {
  } };
  const d = c.getBoundingClientRect(), h = { origin: c.style.transformOrigin, transform: c.style.transform };
  return c.style.transformOrigin = `${u.x - d.left}px ${u.y - d.top}px`, {
    to: (m) => {
      c.style.transform = `scale(${(1 / (1 + s * $n.pull * Math.max(0, m - r))).toFixed(4)})`;
    },
    end: () => {
      c.style.transformOrigin = h.origin, c.style.transform = h.transform;
    }
  };
}
let sv = null;
function Y2({ at: l, keep: u, under: s = u, span: r, above: c, tune: d, work: h, change: m, ...p }) {
  const y = { ...ep, ...d }, x = p.from ?? y.from, v = p.colors !== void 0 ? p.colors : y.colors, w = sv;
  sv = null;
  const z = G2() && !Di ? bs() : null, D = z && (p.look ?? y.look) === "wave" ? L2() : null;
  if (z && D) return q2({ point: l, keep: u, under: s, span: r, above: c, work: h, change: m, S: y, from: x, colors: v?.length ? v : null, taken: w, engine: z, w: D });
  const B = z && _2();
  if (!z || !B)
    return w?.lean.end(), !1;
  Di = !0;
  const Z = u instanceof HTMLElement ? u : null, F = Z?.contains(document.activeElement) ? document.activeElement : null;
  Z && (Z.inert = !0);
  const { canvas: N, gl: L, at: q } = B, H = document.documentElement, P = innerWidth, lt = innerHeight, ut = Math.min(2, devicePixelRatio || 1), Et = w?.lean.canvas.isConnected ? w : null;
  let _t = Et ? Et.lean : rp(l, r, u, c);
  const Lt = Et?.gather ?? 0, tt = Et?.haze ?? 0, K = sp(u, l, y.sink, Lt), vt = () => y.beat > 0 ? Mu(y.beat) : void 0, rt = v?.length ? v : null, V = x === "center", I = x === "left" || x === "right", nt = x === "bottom" || x === "right", dt = y.wake > 0 && !!rt, Ht = Math.max(0.2, y.linger), It = dt ? Ht : Math.max(0.2, Math.sqrt(4.6 / y.tight)), Kt = Math.hypot(Math.max(l.x, P - l.x), Math.max(l.y, lt - l.y)) / lt, mt = V ? { start: 0, end: Kt + It } : { start: -0.2, end: 1 + It + y.curve }, T = yt(I ? l.y / lt : l.x / P), J = (at, Ct) => {
    const zt = nt ? 1 - Ct : Ct;
    return I ? [zt * P, at * lt] : [at * P, zt * lt];
  }, R = (at, Ct = 0, zt = 0) => {
    const ae = mt.start + (mt.end - mt.start) * at, we = [], ue = ($t, Xt) => we.push(`${($t - Ct).toFixed(1)}px ${(Xt - zt).toFixed(1)}px`);
    if (V) {
      const $t = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [Xt, Gt] of $t) ue(Xt * P, Gt * lt);
      for (let Xt = 0; Xt <= 48; Xt++) {
        const Gt = Xt / 48 * Math.PI * 2;
        ue(l.x + Math.cos(Gt) * ae * lt, l.y + Math.sin(Gt) * ae * lt);
      }
      return `polygon(evenodd, ${we.join(", ")})`;
    }
    for (let $t = 0; $t <= 32; $t++) {
      const Xt = -0.02 + 1.04 * $t / 32, Gt = yt((Xt - T) / 0.5, -1, 1);
      ue(...J(Xt, ae - y.curve * Gt * Gt));
    }
    return ue(...J(1.02, ae + 3)), ue(...J(-0.02, ae + 3)), `polygon(${we.join(", ")})`;
  }, st = I ? P : lt, bt = V ? 0 : Math.max(0, y.soft) * 0.5 * st / Math.sqrt(y.tight), Mt = bt > 0 ? X2({ zone: bt, along: st, lag: y.curve * st, center: T, sideways: I, far: nt }) : null, Dt = ((V ? Kt : 1 + y.curve + bt / st) - mt.start) / (mt.end - mt.start);
  N.width = Math.round(P * ut), N.height = Math.round(lt * ut), N.style.width = `${P}px`, N.style.height = `${lt}px`, L.viewport(0, 0, N.width, N.height), L.uniform2f(q.uRes, N.width, N.height), L.uniform1f(q.uTight, y.tight), L.uniform2f(q.uTravel, mt.start, mt.end), L.uniform1f(q.uHue, B.hue), L.uniform1f(q.uBrightness, H.getAttribute("data-theme") === "dark" ? y.dim : y.brightness), L.uniform1f(q.uSwell, y.swell), L.uniform1f(q.uCurve, y.curve), L.uniform1f(q.uCenter, T), L.uniform1f(q.uFrom, R2.indexOf(x)), L.uniform2f(q.uOrigin, l.x * ut, l.y * ut), L.uniform1f(q.uEdge, y.edge * ut), L.uniform1f(q.uTones, y.tones), L.uniform1f(q.uWake, y.wake * ut), L.uniform1f(q.uLine, Math.max(0.5, y.line) * ut), L.uniform1f(q.uDots, y.dots), L.uniform1f(q.uDpr, ut), L.uniform1f(q.uLinger, Ht);
  const it = V && s ? s.getBoundingClientRect() : null, St = () => {
    const at = s?.isConnected ? s.getBoundingClientRect() : null;
    if (!s || !at || at.width <= 0) return;
    const Ct = Math.min(at.width / 2, at.height / 2, parseFloat(getComputedStyle(s).borderTopLeftRadius) || 0);
    L.uniform4f(q.uUnder, (at.left + at.width / 2) * ut, (at.top + at.height / 2) * ut, at.width / 2 * ut, at.height / 2 * ut), L.uniform1f(q.uUnderR, Ct * ut);
  };
  L.uniform4f(q.uUnder, 0, 0, 0, 0), it && St();
  const Me = it ? Math.max(Math.hypot(it.left - l.x, it.top - l.y), Math.hypot(it.right - l.x, it.top - l.y), Math.hypot(it.left - l.x, it.bottom - l.y), Math.hypot(it.right - l.x, it.bottom - l.y)) : 0, ot = [(Me + 24) / (mt.end * lt), (Me + 24) / (mt.end * lt) + 0.3 / mt.end].map((at) => yt(at, 0, 0.98)), xn = (at) => 1 - Ha(yt((at - ot[0]) / Math.max(1e-3, ot[1] - ot[0])));
  if (L.uniform1f(q.uStops, rt ? 1 : 0), rt) for (let at = 0; at < 4; at++) L.uniform3f(q[`uC${at}`], ...up(rt[at % rt.length]));
  const { a: ge, b: he, c: At, d: Qt } = y.palette;
  L.uniform3f(q.uPalA, ge[0], ge[1], ge[2]), L.uniform3f(q.uPalB, he[0], he[1], he[2]), L.uniform3f(q.uPalC, At[0], At[1], At[2]), L.uniform3f(q.uPalD, Qt[0], Qt[1], Qt[2]), L.clearColor(0, 0, 0, 0), L.clear(L.COLOR_BUFFER_BIT), document.body.appendChild(N);
  const ne = y.hold >= y.strike;
  let pe = "waiting";
  const Fe = performance.now();
  let Ln = 0, Ve = 0, Nn = 0, cn = 1, fn = 1, Oe = { gather: Lt, haze: tt, progress: 0, strength: 0 }, Le = null, We = [];
  const mn = /* @__PURE__ */ new Set(), Tn = () => {
    Le?.skipTransition(), _t?.end(), _t = null;
  }, gn = (at) => {
    Tn(), at instanceof PointerEvent && at.isPrimary && at.button === 0 && op(at);
  }, sa = () => {
    Le = null;
    for (const at of We) at.cancel();
    We = [];
    for (const at of hs) removeEventListener(at, gn, !0);
    H.removeAttribute("data-sweep"), lp(mn), u?.removeAttribute("data-sweep-kept"), pe === "run" && Tn();
  }, ta = () => {
    Nn = performance.now(), cn = Oe.strength, fn = Oe.gather, pe = "run";
  }, ea = () => {
    pe = "turn", _t?.still(), ms(mn), H.setAttribute("data-sweep", ""), it && u?.setAttribute("data-sweep-kept", "");
    let at = Promise.resolve(), Ct = !1;
    const zt = document.startViewTransition(async () => {
      at = Promise.resolve().then(m), Ct = !await Promise.race([at.then(() => !0, () => !0), Mu(np).then(() => !1)]), Ct || ms(mn);
    });
    Le = zt, zt.finished.catch(() => {
    }).then(sa), zt.ready.then(
      () => {
        if (Ct) {
          zt.skipTransition(), at.catch(() => {
          }).then(() => {
            Tn(), requestAnimationFrame(ta);
          });
          return;
        }
        const ae = (Xt, Gt = 0, _e = 0) => {
          try {
            const $e = H.animate({ clipPath: [R(0, Gt, _e), R(1, Gt, _e)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Xt });
            $e.pause(), We.push($e);
          } catch {
          }
        }, we = (Xt, Gt = 0, _e = 0) => {
          if (!Mt) return !1;
          try {
            const $e = (Mn) => {
              const Pe = (mt.start + (mt.end - mt.start) * Mn) * st - Mt.crest, tn = nt ? st - Pe - Mt.length : Pe;
              return I ? `${(tn - Gt).toFixed(1)}px ${-_e}px` : `${-Gt}px ${(tn - _e).toFixed(1)}px`;
            }, Ie = I ? `${Mt.length}px ${lt}px` : `${P}px ${Mt.length}px`, Dn = `url("${Mt.url}")`, jt = H.animate(
              { maskImage: [Dn, Dn], maskSize: [Ie, Ie], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [$e(0), $e(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Xt }
            );
            return jt.pause(), We.push(jt), !0;
          } catch {
            return !1;
          }
        }, ue = (Xt, Gt = 0, _e = 0) => {
          we(Xt, Gt, _e) || ae(Xt, Gt, _e);
        };
        ue("::view-transition-old(root)");
        const $t = _t?.canvas.getBoundingClientRect();
        if ($t && ue("::view-transition-new(sweep-lean)", $t.left, $t.top), it)
          try {
            const Xt = H.animate({ opacity: [1, 1, 0, 0], offset: [0, ot[0], ot[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            Xt.pause(), We.push(Xt);
          } catch {
          }
        for (const Xt of hs) addEventListener(Xt, gn, { capture: !0, passive: !0 });
        ta();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => at.catch(() => {
      }).then(() => {
        Tn(), ta();
      })
    );
  }, Ma = () => {
    _t?.end(), _t = null, K.end(), Le?.skipTransition(), N.remove(), Di = !1, Z && (Z.inert = !1, F?.isConnected && document.activeElement === document.body && F.focus({ preventScroll: !0 }));
  };
  return Promise.all([h, Mu(y.gather)]).then(vt).then(
    () => {
      Ln = performance.now(), Ve = Oe.gather, pe = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    Ma
  ), z.drive(() => {
    if (!Di) return !1;
    const at = performance.now();
    let { gather: Ct, haze: zt, progress: ae, strength: we } = Oe, ue = { along: 0, ring: 0 };
    if (pe === "waiting" || pe === "snap") {
      const $t = yt((at - Fe) / (y.gather + y.beat));
      if (Ct = Lt + Math.max(0, y.hold - Lt) * Ha($t) * $t, zt = ne ? Math.max(tt, Math.min(1, Ct)) : tt, we = (ne ? 1 : 0.55) * Ha($t), ae = y.peek * Ha($t), pe === "snap") {
        const Xt = Math.max(y.strike, Ve), Gt = Xt > 0 ? y.snap * (1 - Ve / Xt) : 0, _e = Gt > 0 ? yt((at - Ln) / Gt) : 1;
        Ct = Ve + (Xt - Ve) * ip(_e), zt = tt + (1 - tt) * Ha(_e), we = Math.max(we, Ha(_e)), _e >= 1 && ea();
      }
    } else if (pe === "run") {
      const $t = at - Nn, Xt = yt($t / y.run), Gt = Math.max(0, 1 - $t / y.release) ** 2;
      Ct = fn * Gt, zt = Math.min(1, fn) * Gt;
      const _e = y.rippleRun > 0 ? yt($t / y.rippleRun) : 1;
      ue = { along: $n.peek + (1 - $n.peek) * (1 - (1 - _e) ** 2.4), ring: y.ripple * (1 - _e) ** 1.2 * Ha(yt($t / y.ramp)) }, ae = y.peek + (1 - y.peek) * (1 - (1 - Xt) ** 2.4), we = (dt ? 1 - Ha(yt((Xt - 0.7) / 0.3)) : (1 - Xt) ** 1.2) * (cn + (1 - cn) * Ha(yt($t / y.ramp)));
      for (const $e of We) $e.currentTime = yt(ae) * 1e3;
      if (Le && ae >= Dt && Tn(), Xt >= 1)
        return Ma(), !1;
    }
    return Oe = { gather: Ct, haze: zt, progress: ae, strength: we }, _t?.lean(Ct, zt), K.to(Ct), _t?.ripple(ue.along, ue.ring), L.uniform1f(q.uTime, (at - B.born) / 1e3), L.uniform1f(q.uProgress, ae), L.uniform1f(q.uAlpha, yt(we * y.alpha, 0, 1.5)), L.uniform1f(q.uUnderA, pe === "run" ? xn(ae) : 1), L.uniform1f(q.uDusk, yt(y.dusk) * yt(Ct)), it && St(), L.clear(L.COLOR_BUFFER_BIT), L.drawArrays(L.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function j2(l, u = ep.from) {
  const s = l.getBoundingClientRect(), r = u === "center" && l.matches('[role="slider"]'), c = { x: r ? s.right - s.height / 2 : s.left + s.width / 2, y: s.top + s.height / 2 };
  let d = 0;
  for (const x of document.querySelectorAll("[data-sweep-above]")) d = Math.max(d, x.getBoundingClientRect().bottom);
  const h = d < c.y ? d : 0, m = u === "top" ? { x: c.x, y: h } : u === "bottom" ? { x: c.x, y: innerHeight } : u === "left" ? { x: 0, y: c.y } : u === "right" ? { x: innerWidth, y: c.y } : c, p = u === "center" && d < c.y ? (c.y - d) / $n.reach : 1 / 0, y = r && l.querySelector('[data-glass-slide="disc"]') || l;
  return { at: m, keep: l.closest("[data-sweep-keep]") ?? l, under: y, span: Math.min(innerWidth, innerHeight, p), above: h, from: u };
}
const F2 = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, V2 = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, cv = { duration: 0.25, gap: 0.01 }, Q2 = 0.25, Z2 = 0.54, K2 = 0.6, J2 = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, es = (l) => `linear-gradient(${l},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, W2 = {
  maskImage: `${es("to right")},${es("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${es("to right")},${es("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, fv = { scale: "var(--glass-bend, 1)" }, $f = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Md = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, $2 = () => /* @__PURE__ */ Wt.jsxs("svg", { ...Md, strokeWidth: "2", children: [
  /* @__PURE__ */ Wt.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ Wt.jsx("path", { d: "m11 5 7 7-7 7" })
] }), I2 = () => /* @__PURE__ */ Wt.jsx("svg", { ...Md, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ Wt.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), P2 = () => /* @__PURE__ */ Wt.jsx("svg", { ...Md, strokeWidth: "2.5", children: /* @__PURE__ */ Wt.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function tx({
  children: l,
  onAction: u,
  onActionError: s,
  pendingLabel: r,
  successLabel: c,
  errorLabel: d,
  resetAfter: h = 0,
  resetKey: m,
  icon: p,
  sweep: y = !1,
  material: x = "clear",
  size: v = "md",
  tint: w,
  disabled: z = !1,
  className: D = "",
  type: B = "button",
  ...Z
}) {
  const F = F2[v], [N, L] = xt.useState("idle"), [q, H] = xt.useState(!1), [P, lt] = xt.useState(!1), [ut, Et] = xt.useState(), [_t, Lt] = xt.useState(0), tt = xt.useRef(null), K = xt.useRef(!0), vt = N === "pending" ? r ?? l : N === "success" ? c ?? l : q ? d ?? l : l;
  xt.useEffect(() => {
    const Kt = tt.current;
    if (!Kt) return;
    const mt = new ResizeObserver(() => Et(Kt.offsetWidth));
    return mt.observe(Kt), () => mt.disconnect();
  }, []), xt.useEffect(() => (K.current = !0, () => {
    K.current = !1;
  }), []), xt.useEffect(() => {
    if (N !== "success" || !h) return;
    const Kt = setTimeout(() => L("idle"), h);
    return () => clearTimeout(Kt);
  }, [N, h]);
  const rt = xt.useRef(0), V = xt.useRef(m);
  xt.useEffect(() => {
    Object.is(V.current, m) || (V.current = m, rt.current++, L("idle"), H(!1));
  }, [m]);
  const I = (Kt) => {
    if (N !== "idle" || z) return;
    const mt = ++rt.current, T = () => K.current && mt === rt.current;
    lt(!0), H(!1), L("pending");
    const J = new Promise((it) => it(u())), R = () => {
      T() && (L("success"), Lt((it) => it + 1));
    }, st = (it) => {
      T() && (L("idle"), H(!0)), s?.(it);
    }, bt = y === !0 ? {} : y || null;
    if (!bt) return void J.then(R, st);
    const Mt = () => {
      let it;
      return Mb.flushSync(() => {
        R(), it = bt.change?.();
      }), it;
    }, Dt = j2(Kt, bt.from);
    x === "clear" && (Dt.under = null), Y2({ ...Dt, colors: bt.colors, look: bt.look, tune: bt.tune, work: J, change: Mt }) ? J.catch(st) : J.then(Mt, st);
  }, nt = P ? { "data-glass-in": "" } : {}, dt = typeof vt == "string", Ht = P ? dt ? cv.duration + cv.gap * Math.max(0, Array.from(vt).length - 1) : Q2 : 0, It = Math.max(Ht, P ? Z2 : 0) + K2;
  return /* @__PURE__ */ Wt.jsxs(
    "button",
    {
      type: B,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": N,
      "aria-busy": N === "pending",
      "aria-disabled": N !== "idle" || void 0,
      disabled: z,
      onClick: (Kt) => I(Kt.currentTarget),
      style: { paddingRight: F.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${F.host} ${V2[x]} ${D}`,
      ...Z,
      children: [
        /* @__PURE__ */ Wt.jsx(Wb, { material: x, tint: w, droplet: N === "idle" ? "apart" : "merged", pulse: _t, pulseHold: It }),
        /* @__PURE__ */ Wt.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: J2 }),
        /* @__PURE__ */ Wt.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${$f}`, style: { width: ut, ...W2, ...fv }, children: [
          /* @__PURE__ */ Wt.jsx("span", { ref: tt, className: "invisible absolute", children: vt }),
          dt ? /* @__PURE__ */ Wt.jsx("span", { children: Array.from(vt, (Kt, mt) => /* @__PURE__ */ Wt.jsx("span", { ...P ? { "data-glass-letter": "" } : {}, style: { "--glass-c": mt }, children: Kt }, mt)) }, N) : /* @__PURE__ */ Wt.jsx("span", { ...nt, children: vt }, N)
        ] }),
        /* @__PURE__ */ Wt.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${$f}`, style: { width: N === "idle" ? F.apart - F.merged : 0 } }),
        N === "idle" && /* @__PURE__ */ Wt.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: F.cap } }),
        /* @__PURE__ */ Wt.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${$f} ${F.drop}`, style: { ...fv, translate: N === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ Wt.jsx("span", { className: "flex", ...nt, children: N === "pending" ? /* @__PURE__ */ Wt.jsx(I2, {}) : N === "success" ? /* @__PURE__ */ Wt.jsx(P2, {}) : p ?? /* @__PURE__ */ Wt.jsx($2, {}) }, N) }),
        /* @__PURE__ */ Wt.jsx("span", { className: "sr-only", children: l }),
        /* @__PURE__ */ Wt.jsx("span", { role: "status", className: "sr-only", children: N === "pending" ? r ?? "" : N === "success" ? c ?? "" : q ? d ?? "" : "" })
      ]
    }
  );
}
var dv = !1;
function ex(l) {
  l();
}
var os = /* @__PURE__ */ new WeakMap();
function hv(l, u) {
  os.get(l)?.();
  const s = l.getAnimations?.({ subtree: !0 }).filter(mv), r = s?.every((h) => rd(h) !== l);
  if (l.setAttribute("data-starting-style", ""), s && r)
    for (const h of l.getAnimations({ subtree: !0 }))
      mv(h) && !s.some((m) => nx(h, m)) && h.finish();
  let c;
  const d = requestAnimationFrame(
    () => c = setTimeout(() => {
      l.removeAttribute("data-starting-style");
    })
  );
  return () => {
    cancelAnimationFrame(d), clearTimeout(c), l.removeAttribute("data-starting-style");
  };
}
var mv = (l) => "transitionProperty" in l, rd = (l) => l.effect?.target, nx = (l, u) => rd(l) === rd(u) && l.transitionProperty === u.transitionProperty;
function gv(l) {
  return l.split(",").map((u) => {
    const s = parseFloat(u) || 0;
    return u.trim().endsWith("ms") ? s / 1e3 : s;
  });
}
function ax(l) {
  return Math.max(
    vv(getComputedStyle(l)),
    vv(getComputedStyle(l, "::backdrop"))
  );
}
function vv(l) {
  const u = (s, r, c = "1") => {
    const d = gv(s), h = gv(r), m = c.split(",").map((p) => p.trim() === "infinite" ? 1 : parseFloat(p) || 1);
    return d.map(
      (p, y) => (p * (m[y % m.length] ?? 1) + (h[y % h.length] ?? 0)) * 1e3
    );
  };
  return Math.max(
    0,
    ...u(l.transitionDuration, l.transitionDelay),
    ...u(
      l.animationDuration,
      l.animationDelay,
      l.animationIterationCount
    )
  );
}
function lx(l) {
  let u = 0;
  for (const s of l) {
    const r = s.effect?.getComputedTiming(), c = Number(r?.endTime);
    !r || !Number.isFinite(c) || (u = Math.max(u, c - (Number(r.localTime) || 0)));
  }
  return u;
}
function ix(l, u) {
  let s = !1;
  const r = l.getAnimations({ subtree: !0 }), c = () => {
    s || (s = !0, clearTimeout(d), u());
  }, d = r.length ? setTimeout(c, Math.max(ax(l), lx(r)) + 50) : void 0;
  return r.length ? Promise.allSettled(r.map((h) => h.finished)).then(
    c
  ) : ex(c), () => {
    s = !0, clearTimeout(d);
  };
}
function ux(l, u) {
  os.get(l)?.(), l.removeAttribute("data-starting-style"), l.setAttribute("data-ending-style", "");
  const s = l.hasAttribute("inert");
  l.setAttribute("inert", "");
  const r = l.ownerDocument?.defaultView?.MutationObserver;
  let c = !1;
  const d = r && new r(() => c = !0);
  d?.observe(l, { attributeFilter: ["inert"] });
  let h = 0;
  const m = () => {
    cancelAnimationFrame(h), os.delete(l), l.removeAttribute("data-ending-style"), c ||= !!d?.takeRecords().length, d?.disconnect(), c || l.toggleAttribute("inert", s);
  };
  let p = !1;
  const y = ix(l, () => {
    if (!p)
      return m(), u();
    os.set(l, m), h = requestAnimationFrame(() => {
      h = requestAnimationFrame(m);
    }), u();
  });
  return p = !0, () => {
    y(), m();
  };
}
var Oo = /* @__PURE__ */ new WeakMap(), ci, rs = !1;
function ox(l) {
  l();
}
function rx(l) {
  const u = ci, s = { starts: [] };
  ci = s;
  let r;
  try {
    r = l();
  } finally {
    ci = u;
  }
  return Oo.set(r, s), u ? u.starts.push(() => (sd(r), () => Ad(r))) : !rs && typeof document < "u" && sd(r), r;
}
function sx(l) {
  const u = rs;
  rs = !0;
  try {
    return l();
  } finally {
    rs = u;
  }
}
function cp(l) {
  ci && ci.starts.push(l);
}
function cx(l, u) {
  const s = ci, r = { starts: [] };
  ci = r;
  try {
    u();
  } finally {
    ci = s;
  }
  const c = Oo.get(l);
  if (c) {
    c.starts.push(...r.starts);
    for (const d of c.stops ? r.starts : []) {
      const h = d();
      h && c.stops.push(h);
    }
  }
}
function sd(l) {
  const u = Oo.get(l);
  if (!u || u.stops)
    return;
  const s = u.stops = [];
  for (const r of u.starts) {
    const c = r();
    c && s.push(c);
  }
}
function Ad(l) {
  const u = Oo.get(l), s = u?.stops;
  s && (u.stops = void 0, s.forEach((r) => r()));
}
function fx(l) {
  Ad(l), Oo.delete(l);
}
var dx = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), hx = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function pv(l, u) {
  l?.[dx]?.(u);
}
function yv(l, u) {
  l?.[hx]?.(u);
}
function mx(l, u) {
  let s = l.options().controller, r = !1;
  cp(() => (r = !0, pv(s, u), () => {
    r = !1, yv(s, u);
  })), l.onOptions(({ controller: c }) => {
    c !== s && (yv(s, u), s = c, r && pv(c, u));
  });
}
var cd = /* @__PURE__ */ new WeakMap();
function gx(l, u) {
  let s = cd.get(l);
  s || cd.set(l, s = []), s.push(u);
}
function vx(l, u, s) {
  gx(l.store, {
    from: "options",
    keys: u,
    derive: s
  });
}
function px(l, u, s, r) {
  const c = cd.get(l);
  if (!c)
    return s;
  let d = s ?? {};
  for (const h of c) {
    if (!s && h.from === "state")
      continue;
    const m = { ...r, ...d }, p = h.from === "state" ? l.view(m, () => h.derive(m)) : h.derive(d, r, u);
    d = { ...d };
    for (const y of h.keys)
      p && y in p ? d[y] = p[y] : h.from === "state" && (d[y] = m[y]);
  }
  return s || Object.keys(d).length ? d : void 0;
}
var yx = /* @__PURE__ */ new Set([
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
]), oi;
function bx(l, u) {
  if (oi === "agent")
    return oi;
  if (yx.has(l))
    return "programmatic";
  if (u) {
    const s = u();
    return s === "programmatic" && oi ? oi : s;
  }
  return oi ?? "programmatic";
}
function fp(l, u) {
  const s = oi;
  oi = l;
  try {
    return u();
  } finally {
    oi = s;
  }
}
function xx(l, u, s = !0) {
  if (!s)
    return { ...l, source: u };
  let r = !1;
  return {
    ...l,
    source: u,
    cancel: () => {
      r = !0;
    },
    get canceled() {
      return r;
    }
  };
}
var gs = /* @__PURE__ */ new Set();
function wx(l) {
  gs.add(l), queueMicrotask(() => {
    gs.delete(l) && l();
  });
}
function Sx() {
  for (const l of gs)
    gs.delete(l), l();
}
var bv = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), If = /* @__PURE__ */ new WeakMap();
function dp(l) {
  if (If.has(l))
    return If.get(l);
  let u;
  for (let r = l; r && !u; r = r.defaultView?.frameElement?.ownerDocument)
    u = r.head?.querySelector('meta[property="csp-nonce"]');
  const s = u ? u.nonce || u.getAttribute("nonce") || "" : null;
  return If.set(l, s), s;
}
function Ex(l, u, s) {
  if (!l.head)
    return;
  const r = l.defaultView;
  dp(l) === "" && r && "adoptedStyleSheets" in l ? Mx(l, r, u, s) : Tx(l, u, s);
}
var Pf = /* @__PURE__ */ new WeakMap();
function Tx(l, u, s) {
  const r = l.getElementById(u);
  if (r) {
    if (Pf.get(r) === s)
      return;
    r.textContent !== s && (r.textContent = s), Pf.set(r, s);
    return;
  }
  const c = l.createElement("style");
  c.id = u;
  const d = dp(l);
  d && (c.nonce = d), c.textContent = s, Pf.set(c, s);
  const h = l.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  h.length ? h[h.length - 1].after(c) : l.head.prepend(c);
}
function Mx(l, u, s, r) {
  let c = bv().get(l);
  c || bv().set(l, c = /* @__PURE__ */ new Map());
  let d = c.get(s);
  d || c.set(s, d = { sheet: new u.CSSStyleSheet(), css: "" }), d.css !== r && (d.sheet.replaceSync(r), d.css = r), l.adoptedStyleSheets.includes(d.sheet) || (l.adoptedStyleSheets = [...l.adoptedStyleSheets, d.sheet]);
}
function Ax(l) {
  Ex(
    l,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function Rx(l, u, s, r) {
  return l.addEventListener(u, s, r), () => l.removeEventListener(u, s, r);
}
function Cx(l) {
  const u = "nativeEvent" in l ? l.nativeEvent : l;
  return u.isComposing === !0 || u.keyCode === 229;
}
var vs = /* @__PURE__ */ new WeakSet();
function Bi(l, u) {
  return Object.is(l, u) ? !0 : !Array.isArray(l) || !Array.isArray(u) || l.length !== u.length || vs.has(l) || vs.has(u) ? !1 : l.every((s, r) => Object.is(s, u[r]));
}
var xv = (l) => {
  if (typeof l != "object" || l === null)
    return !1;
  const u = Object.getPrototypeOf(l);
  return u === Object.prototype || u === null;
};
function zx(l, u) {
  return fd(l, u, void 0);
}
function fd(l, u, s) {
  if (Object.is(l, u))
    return !0;
  const r = Array.isArray(l) && Array.isArray(u);
  if (!r && !(xv(l) && xv(u)))
    return !1;
  if (s) {
    for (let d = 0; d < s.length; d += 2)
      if (s[d] === l && s[d + 1] === u)
        return !0;
  }
  const c = s ?? [];
  c.push(l, u);
  try {
    if (r) {
      const p = l, y = u;
      if (p.length !== y.length || vs.has(p) || vs.has(y))
        return !1;
      for (let x = 0; x < p.length; x++)
        if (!fd(p[x], y[x], c))
          return !1;
      return !0;
    }
    const d = l, h = u, m = Object.keys(d);
    if (m.length !== Object.keys(h).length)
      return !1;
    for (const p of m)
      if (!(p in h) || !fd(d[p], h[p], c))
        return !1;
    return !0;
  } finally {
    c.length -= 2;
  }
}
function Ox(l, u) {
  let s = l, r = 0, c = 0, d, h, m = !1, p;
  const y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
  let v;
  const w = {
    get() {
      return p ?? z();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(B, Z = !1) {
      if (d && !Z && !m) {
        const q = z();
        if (q !== s) {
          const H = { ...q };
          for (const P in B)
            delete H[P];
          w.set(H, !0);
        }
      }
      const F = [];
      for (const q in B)
        Bi(s[q], B[q]) || F.push(q);
      if (!F.length)
        return;
      const N = s;
      s = { ...s, ...B };
      const L = F.every((q) => u.includes(q));
      D(F, N, L, Z);
    },
    subscribe(B) {
      return y.add(B), () => {
        y.delete(B);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(B) {
      v = B;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(B) {
      d = B;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(B, Z) {
      const F = p;
      p = B;
      try {
        return Z();
      } finally {
        p = F;
      }
    }
  };
  function z() {
    if (!d || m)
      return s;
    m = !0;
    let B;
    try {
      B = d(s);
    } finally {
      m = !1;
    }
    if (!B)
      return s;
    if (h?.state === s && h.over === B)
      return h.result;
    let Z = s;
    for (const F in B)
      if (!Bi(s[F], B[F])) {
        Z = { ...s, ...B };
        break;
      }
    return h = { state: s, over: B, result: Z }, Z;
  }
  function D(B, Z, F, N) {
    F || r++, N || c++;
    const L = (q) => q(F, N, B);
    y.forEach(L);
    for (const [q, H] of x)
      (!B.length || B.some((P) => !Object.hasOwn(q, P))) && H.forEach(L);
    v?.(B, Z, L);
  }
  return Ui.set(w, {
    state: () => s,
    renders: () => r,
    writes: () => c,
    touch: () => D([], s, !1, !1),
    skipping: x
  }), w;
}
var Ui = /* @__PURE__ */ new WeakMap();
function _x(l, u, s) {
  return Nx(Ui.get(l).skipping, u, s);
}
function Nx(l, u, s) {
  let r = l.get(u);
  return r || l.set(u, r = /* @__PURE__ */ new Set()), r.add(s), () => {
    r.delete(s), !r.size && l.get(u) === r && l.delete(u);
  };
}
var ns = (l) => Ui.get(l).state(), hp = (l) => Ui.get(l).renders(), Dx = (l, u) => {
  Ui.set(l, Ui.get(u));
}, Bx = (l) => Ui.get(l).touch(), Ao = (l) => l.owner, ka = (l) => Ao(l).slots[l.slot], Au = (l, u) => ({
  id: l.id,
  key: l.key,
  props: u,
  api: l.api
}), wv = (l, u = l.props) => ({
  el: l.el,
  id: l.id,
  key: l.key,
  props: u,
  store: l.store,
  api: l.api
});
function mp(l) {
  const { parts: u } = l.owner, s = `${l.slot}:${l.key}`;
  u.has(s) || u.set(s, l), l.leases++;
  let r = !0;
  return () => {
    if (!r || (r = !1, --l.leases))
      return;
    const { owner: c } = l;
    c.released.length || queueMicrotask(() => gp(c)), c.released.push(l);
  };
}
function Ux(l) {
  const { owner: u } = l;
  u.released.length || queueMicrotask(() => gp(u)), u.released.push(l);
}
function gp(l) {
  for (const u of l.released) {
    const s = `${u.slot}:${u.key}`;
    !u.leases && l.parts.get(s) === u && l.parts.delete(s);
  }
  l.released = [];
}
function dd(l, u = l.props, s = l.store.get()) {
  const r = ka(l), c = Au(l, u), d = r.attrs?.(s, c), h = r.role, m = typeof h == "function" ? h(s, c) : h, { name: p } = Ao(l), y = {
    "data-slot": l.slot === "root" ? p : `${p}-${l.slot}`,
    ...h === void 0 ? void 0 : { role: m },
    ...d
  };
  return h !== void 0 && (y.role = m), Ep(l, y);
}
var vp = /* @__PURE__ */ new Set([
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
function Lx(l, u) {
  let s;
  for (const r in l)
    l[r] !== void 0 && vp.has(r) && u(r) && ((s ??= { ...l })[r] = void 0);
  return s ?? l;
}
var pp = (l) => typeof l == "string" && l.split(/\s+/).every((u) => u.startsWith("ui-sdk-"));
function Sv(l, u = l.props, s = l.store.get()) {
  return ka(l).state?.(s, Au(l, u)) ?? {};
}
function hd(l, u = l.props, s = l.store.get()) {
  return ka(l).present?.(s, Au(l, u)) ?? !0;
}
function Hx(l, u = l.props) {
  return Ep(
    l,
    ka(l).live?.read(l.store.get(), Au(l, u)) ?? {}
  );
}
var kx = (l) => ka(l).direct?.names, qx = (l, u = l.props) => ka(l).selects?.selection(l, u) ?? "", Xx = {};
function yp(l, u, s = l.props) {
  const r = ka(l).selects, c = [
    mp(l),
    r ? r.subscribe(l, u, s) : _x(l.store, Xx, u)
  ];
  return () => c.forEach((d) => d());
}
function bp(l) {
  const { on: u, press: s } = ka(l), r = {};
  for (const c in u) {
    const d = u[c];
    r[c] = (h) => {
      h.defaultPrevented || Jx(h) || (Ao(l).sleeping?.wake(), d(h, wv(l)));
    };
  }
  return typeof s == "function" && !r.click && (r.click = (c) => {
    c.defaultPrevented || (Ao(l).sleeping?.wake(), s(wv(l), c));
  }), r;
}
function Gx(l, u) {
  l.props !== u && (l.props = u, xp(l));
}
function xp(l) {
  l.propsListeners?.forEach((u) => u());
}
var Ev = /* @__PURE__ */ new WeakMap();
function Yx(l) {
  const u = ka(l);
  let s = Ev.get(u);
  return s === void 0 && (s = !!u.attrs && "hidden" in u.attrs(l.store.get(), Au(l, l.props)), Ev.set(u, s)), s;
}
function jx(l, u, s = { by: "core" }) {
  const r = l, { parts: c } = r.owner, d = `${l.slot}:${l.key}`;
  !l.el && (c.get(d) ?? r) === r && (c.delete(d), c.set(d, r));
  const h = {};
  l.el = u, r.binding = h;
  const m = [mp(r)];
  Yx(l) && Ax(u.ownerDocument);
  for (const [w, z] of Object.entries(bp(l)))
    (s.by === "core" || s.attaches !== "all" && !s.attaches.includes(w)) && m.push(Rx(u, w, z));
  const p = ka(l);
  p.live && m.push(p.live.attach(l, u)), s.by === "framework" && p.direct && m.push(p.direct.attach(l, u));
  const y = p.asleep?.(u, l);
  y && m.push(y);
  const x = () => {
    const w = p.bind?.(u, l);
    w && m.push(w);
  }, { sleeping: v } = r.owner;
  return v && p.bind ? (v.binds.add(x), m.push(() => v.binds.delete(x))) : x(), p.attrs && typeof MutationObserver < "u" && m.push(Vx(r, u)), () => {
    m.forEach((w) => w()), r.binding === h && (l.el = r.binding = void 0, r.own !== void 0 && gd(r));
  };
}
function wp(l, u) {
  const s = l;
  if (s.ref)
    return s.ref;
  let r = null, c = () => {
  };
  return s.ref = (d) => {
    d !== r && (c(), r = d, c = d ? jx(l, d, u) : () => {
    });
  };
}
var md = [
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
], Sp = (l) => ka(l).attrs?.(
  l.store.get(),
  Au(l, { ...l.props, id: void 0 })
).id;
function Ep(l, u) {
  const { owner: s } = l;
  if (!s.named?.size || !md.some((d) => u[d]))
    return u;
  const r = Fx(s, l.store);
  if (!r.size)
    return u;
  const c = { ...u };
  for (const d of md) {
    const h = c[d];
    h && (c[d] = h.split(" ").map((m) => r.get(m) ?? m).join(" "));
  }
  return c;
}
function Fx(l, u) {
  const s = hp(u);
  if (l.aliases?.version === s)
    return l.aliases.map;
  const r = /* @__PURE__ */ new Map();
  for (const c of l.named) {
    const d = Sp(c);
    d !== void 0 && d !== c.own && r.set(d, c.own);
  }
  return l.aliases = { version: s, map: r }, r;
}
function Vx(l, u) {
  (u.hasAttribute("id") || l.own !== void 0) && gd(l);
  const s = new MutationObserver(() => gd(l));
  return s.observe(u, { attributeFilter: ["id"] }), () => s.disconnect();
}
function gd(l) {
  const { owner: u } = l;
  u.unread || (u.unread = /* @__PURE__ */ new Set(), wx(() => Qx(u, l.store))), u.unread.add(l);
}
function Qx(l, u) {
  const s = l.unread;
  l.unread = void 0;
  let r = l.renamed === !0;
  l.renamed = void 0;
  for (const c of s)
    r = Tp(c, c.el && Zx(c.el)) || r;
  r && Bx(u);
}
var Zx = (l) => l.localName === "form" ? l.getAttribute("id") : l.id;
function Kx(l, u) {
  l.el || typeof u != "string" || !ka(l).attrs || Tp(l, u) && (Ao(l).renamed = !0);
}
function Tp(l, u) {
  const s = Sp(l), r = u && u !== s ? u : void 0;
  if (r === l.own)
    return !1;
  const { owner: c } = l;
  return l.own = r, c.named ??= /* @__PURE__ */ new Set(), r === void 0 ? c.named.delete(l) : c.named.add(l), c.aliases = void 0, s !== void 0;
}
function Jx(l) {
  return (l.type === "keydown" || l.type === "keyup") && Cx(l);
}
var ss = {}, xo = /* @__PURE__ */ new Set(), Wx = /* @__PURE__ */ new WeakMap();
function $x(l, u, s) {
  let r, c;
  const d = () => {
    r?.(), r = void 0, c && xo.delete(c), c = void 0;
  };
  cp(() => {
    if (ss.add)
      r = ss.add(l, u, s);
    else if (typeof document < "u" && (xo.add(c = new WeakRef(l)), Wx.set(
      l,
      () => r = ss.add?.(l, u, s)
    ), xo.size % 1e3 === 0))
      for (const h of xo)
        h.deref() || xo.delete(h);
    return d;
  });
}
function Ix(l) {
  const u = l.slots((h) => h), s = l.name, r = l.label ?? s, c = (h) => {
    let m = h;
    const p = h.id, y = Ox(
      { ...l.state(m), ...l.sync?.(m) },
      l.live ?? []
    ), x = [], v = [], w = Object.create(
      u
    ), z = /* @__PURE__ */ new Set();
    function D(tt) {
      z.has(tt) || (z.add(tt), Object.assign(w, tt.slots), ut(), tt.extend?.(P));
    }
    const B = {
      name: s,
      label: r,
      slots: w,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: Z } = B;
    function F(tt = {}) {
      return tt.id ?? (tt.value == null ? "" : String(tt.value));
    }
    let N;
    function L(tt, K = {}, vt = !1) {
      const rt = F(K), V = `${tt}:${rt}`;
      let I = Z.get(V);
      if (!I)
        Z.set(
          V,
          I = {
            slot: tt,
            key: rt,
            id: p,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return P;
            },
            store: y,
            props: K,
            el: void 0,
            owner: B,
            leases: 0
          }
        ), vt && Ux(I);
      else if (vt)
        return I;
      return I.props = K, xp(I), I;
    }
    function q(tt, K) {
      if (K === void 0) {
        for (const rt of Z.values())
          if (rt.slot === tt && rt.el?.isConnected)
            return rt.el;
        return;
      }
      const vt = Z.get(`${tt}:${K}`)?.el;
      return vt?.isConnected ? vt : void 0;
    }
    const H = {
      id: p,
      label: r,
      store: y,
      options: () => m,
      onOptions: (tt) => v.push(tt),
      onDestroy: (tt) => x.push(tt),
      parts: () => Z.values(),
      element: q,
      props: (tt, K = "") => {
        const vt = N?.[tt];
        return vt && F(vt) === K ? vt : Z.get(`${tt}:${K}`)?.props;
      }
    };
    let P;
    function lt() {
      P = l.api(H), mx(H, P);
    }
    function ut() {
      const { sleeping: tt } = B;
      if (tt) {
        B.sleeping = void 0, cx(Lt, lt);
        for (const K of [...tt.binds])
          K();
      }
    }
    l.asleep?.(m) ? B.sleeping = { wake: ut, binds: /* @__PURE__ */ new Set() } : lt();
    let Et = !1;
    const _t = (tt, K) => px(y, tt, l.sync?.(tt), K), Lt = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: s,
      id: p,
      get: y.get,
      subscribe: y.subscribe,
      get api() {
        return ut(), P;
      },
      part: L,
      use: D,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(tt) {
        const K = _t({ ...tt, id: p }, y.get()), vt = y.get();
        for (const rt in K)
          if (!Bi(vt[rt], K[rt]))
            return { ...vt, ...K };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view(tt, K, vt) {
        const rt = N;
        N = vt;
        try {
          return y.view(tt, K);
        } finally {
          N = rt;
        }
      },
      setOptions(tt) {
        const K = ns(y);
        m = tt.id === p ? tt : { ...tt, id: p }, B.sleeping && !l.asleep(m) && ut();
        const rt = _t(m, K);
        let V;
        {
          for (const nt of v)
            V = nt(m, rt) ?? V;
          const I = ns(y) === K ? rt : _t(m, ns(y));
          I && fp(V, () => y.set(I, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (tt) => l.state({ ...tt, id: p }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow(tt) {
        let K, vt;
        const rt = (V = ns(y), I) => {
          if (I)
            return _t({ ...I, id: p }, V);
          if (Et)
            return vt;
          const nt = tt();
          return (K?.options !== nt || K.state !== V) && (K = { options: nt, state: V }, vt = _t({ ...nt, id: p }, V)), vt;
        };
        return y.follow(rt), rt;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        Et || (Et = !0, fx(Lt), ox(() => x.forEach((tt) => tt())));
      }
    };
    return Dx(Lt, y), $x(Lt, Z, l), Lt;
  }, d = (h) => rx(() => c(h));
  return Object.defineProperty(d, "name", { value: s }), Object.assign(d, {
    options: l.options,
    slots: u
  });
}
var Tv = /* @__PURE__ */ new WeakMap();
function Mp(l) {
  let u = Tv.get(l);
  if (!u) {
    const { options: s, slots: r = {} } = l;
    u = {
      options: { debug: "boolean", ...s },
      slots: Object.fromEntries(
        Object.entries(r).map(([c, d]) => [
          c,
          d.props ?? {}
        ])
      )
    }, Tv.set(l, u);
  }
  return u;
}
var cs = (l) => hp(l), Px = 4, tw = (l, u) => !!(l.compareDocumentPosition(u) & Px), ew = (l, u) => tw(l, u) ? -1 : 1, nw = (l) => l.isTrusted;
function aw(l, u) {
  setTimeout(() => {
    l.defaultPrevented || u();
  });
}
var lw = /* @__PURE__ */ new Set();
function iw(l) {
  for (let u = l; u; u = u.parentElement)
    if (lw.has(u))
      return !0;
  return !1;
}
function uw(l, u) {
  return l !== void 0 && u === void 0;
}
var Rd = /* @__PURE__ */ new WeakMap();
function Mv(l) {
  return l ? Rd.get(l)?.internals : void 0;
}
var td = /* @__PURE__ */ new Map();
function ow(l) {
  if (typeof document > "u")
    return "";
  if (!td.has(l)) {
    const u = Object.assign(document.createElement("input"), { type: l });
    u.name = "message", u.required = !0, td.set(l, u.validationMessage);
  }
  return td.get(l);
}
var rw = /* @__PURE__ */ new Set([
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
]), sw = /* @__PURE__ */ new WeakSet(), cw = (l) => Array.from(
  l.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (u) => u.form === l && (u.type === "submit" || u.type === "image")
), fw = (l) => l.filter(
  (u) => u instanceof HTMLInputElement && rw.has(u.type)
);
function dw(l) {
  if (!l)
    return;
  const u = cw(l);
  if (u) {
    u.disabled || u.click();
    return;
  }
  fw(Array.from(l.elements)).filter((s) => !sw.has(s)).length <= 1 && l.requestSubmit();
}
function hw(l, u = ["input", "change"]) {
  !l || iw(l) || queueMicrotask(() => {
    l.isConnected && (u.includes("input") && l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), u.includes("change") && l.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function mw(l) {
  for (let u = l.parentElement; u; u = u.parentElement) {
    if (!(u instanceof HTMLFieldSetElement) || !u.disabled)
      continue;
    if (!u.querySelector(":scope > legend")?.contains(l))
      return !0;
  }
  return !1;
}
var gw = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function vw(l, u) {
  const s = [], r = (d) => {
    d.target === l.form && aw(d, () => {
      u.reset(), u.write();
    });
  };
  l.ownerDocument.addEventListener("reset", r, !0), s.push(
    () => l.ownerDocument.removeEventListener("reset", r, !0)
  );
  const c = () => u.focus();
  return l.addEventListener("focus", c), s.push(() => l.removeEventListener("focus", c)), s.push(pw(l, u.disabled)), () => s.forEach((d) => d());
}
var Av = /* @__PURE__ */ new WeakMap();
function pw(l, u) {
  let s, r, c = !0;
  const d = () => {
    if (r) {
      r.disconnect();
      for (let p = l.parentElement; p?.closest("fieldset"); p = p.parentElement)
        r.observe(p, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const m = mw(l);
    m !== s && u(s = m);
  }, h = () => {
    c && (typeof MutationObserver < "u" && (r = new MutationObserver(d)), d(), Av.set(l, d));
  };
  return l.isConnected ? h() : queueMicrotask(h), () => {
    c = !1, r?.disconnect(), Av.delete(l);
  };
}
var _l = (l) => l.disabled || l.formDisabled;
function yw(l, u) {
  const s = () => {
    const d = u.checked();
    l.checked !== d && (l.checked = d);
    const h = u.indeterminate?.() ?? !1;
    l.indeterminate !== h && (l.indeterminate = h);
  };
  s();
  const r = [
    u.subscribe(s),
    vw(l, { ...u, write: s })
  ], c = (d) => {
    const h = u.control?.();
    !h || Rv(h) || (d.preventDefault(), u.focus(), u.activate?.(d));
  };
  return l.addEventListener("click", c), r.push(() => l.removeEventListener("click", c)), queueMicrotask(() => {
    const d = u.control?.();
    d && !Rv(d) && r.push(Sw(d, () => ww(l)));
  }), () => r.forEach((d) => d());
}
function bw(l, u) {
  const s = Rd.get(l);
  return s ? s.bind(l, s.internals, u) : () => {
  };
}
var xw = 0;
function Rv(l) {
  return l instanceof HTMLButtonElement || l instanceof HTMLInputElement || l instanceof HTMLSelectElement || l instanceof HTMLTextAreaElement || l instanceof HTMLMeterElement || l instanceof HTMLOutputElement || l instanceof HTMLProgressElement || Rd.has(l);
}
function ww(l) {
  const u = [], s = l.closest("label");
  return s?.control === l && u.push(s), l.id && l.getRootNode().querySelectorAll(`label[for="${CSS.escape(l.id)}"]`).forEach((c) => {
    c !== s && c.control === l && u.push(c);
  }), u.sort(ew);
}
function Sw(l, u, s = l) {
  let r;
  const c = () => {
    const d = l.getAttribute("aria-labelledby");
    if (l.hasAttribute("aria-label") || d !== null && d !== r)
      return;
    const h = u();
    for (const p of h)
      p.id || (p.id = `ui-sdk-label-${++xw}`);
    const m = h.map((p) => p.id).join(" ");
    if (!m) {
      r !== void 0 && l.removeAttribute("aria-labelledby"), r = void 0;
      return;
    }
    r = m, d !== m && l.setAttribute("aria-labelledby", m);
  };
  return queueMicrotask(c), s.addEventListener("focusin", c), () => s.removeEventListener("focusin", c);
}
function Ew(l) {
  return {
    "data-checked": l === !0 ? "" : void 0,
    "data-unchecked": l === !1 ? "" : void 0,
    "data-indeterminate": l === "indeterminate" ? "" : void 0
  };
}
function Cv(l) {
  if (l !== null)
    return l === "indeterminate" ? "indeterminate" : l !== "false";
}
function Tw(l) {
  const u = l.checked ?? l.defaultChecked ?? !1;
  return {
    checked: u,
    initial: u,
    disabled: !!l.disabled,
    readOnly: !!l.readOnly,
    required: !!l.required,
    name: l.name,
    value: l.value ?? "on",
    form: l.form,
    formDisabled: !1
  };
}
function Mw(l) {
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
function Aw({
  store: l,
  element: u,
  options: s
}, r, c) {
  const d = () => {
    const y = u("root");
    return Mv(y) ? y : u("input");
  }, h = () => {
    const y = u("root");
    return Mv(y)?.form ?? u("input")?.form ?? c?.owner()?.formOwner();
  };
  function m(y, x) {
    const v = c?.owner();
    return c && v ? c.write(v, y, x) : r("checked", y, x);
  }
  function p(y, { reason: x = "imperative", event: v } = {}) {
    const w = l.get();
    if (_l(w) || w.readOnly)
      return !1;
    const z = m(y, { reason: x, event: v });
    return z && x !== "restore" && hw(d()), z;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => l.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (y, x) => p(y, x),
    // An indeterminate checkbox becomes checked.
    toggle(y = {}) {
      return p(l.get().checked !== !0, y);
    },
    focus: () => u("root")?.focus(),
    form: h,
    internal: {
      // The state a form restores after a reload, as `String(checked)` saved
      // it. The browser restores a disabled or read-only control too, as a native one.
      restore(y) {
        m(y === "indeterminate" ? "indeterminate" : y === "true", {
          reason: "restore"
        });
      },
      reset() {
        c?.owner() || uw(s().checked, s().defaultChecked) || r("checked", l.get().initial, { reason: "reset" });
      },
      setFormDisabled(y) {
        l.set({ formDisabled: y });
      },
      root: () => u("root")
    }
  };
}
var zv = (l) => l instanceof HTMLButtonElement, Rw = (l) => ({
  checked: l.checked === !0,
  disabled: _l(l),
  readOnly: l.readOnly,
  required: l.required
}), Ap = (l) => ({
  ...Ew(l.checked),
  "data-disabled": _l(l) ? "" : void 0,
  "data-readonly": l.readOnly ? "" : void 0,
  "data-required": l.required ? "" : void 0
});
function Cw(l, u, s) {
  return {
    // The control itself: a button in React and Vue, the custom element on the web.
    root: u({
      role: "checkbox",
      focus: "tab-stop",
      state: s,
      attrs: (r) => ({
        type: "button",
        "aria-checked": r.checked === "indeterminate" ? "mixed" : String(r.checked),
        "aria-readonly": r.readOnly ? "true" : void 0,
        "aria-required": r.required ? "true" : void 0,
        // Custom elements and fieldsets disable without the native attribute.
        "aria-disabled": _l(r) ? "true" : void 0,
        disabled: r.disabled ? "" : void 0,
        tabindex: _l(r) ? void 0 : "0",
        ...Ap(r)
      }),
      press: ({ api: r }, c) => {
        c?.preventDefault(), r.toggle({ reason: "press", event: c });
      },
      on: {
        keydown: (r, { api: c, el: d }) => {
          r.key === "Enter" ? (r.preventDefault(), r.repeat || dw(c.form())) : r.key === " " && !zv(d) && r.preventDefault();
        },
        keyup: (r, { api: c, el: d }) => {
          r.key === " " && !zv(d) && c.toggle({ reason: "press", event: r });
        }
      },
      bind: (r, { api: c, store: d }) => bw(r, {
        value: () => d.get().checked === !0 && d.get().name !== void 0 ? d.get().value : null,
        state: () => String(d.get().checked),
        restore: c.internal.restore,
        valueMissing: () => d.get().required && d.get().checked !== !0,
        message: () => ow("checkbox"),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled,
        subscribe: d.subscribe
      })
    }),
    // React and Vue: the native input that takes part in the form.
    input: u({
      attrs: (r) => ({
        type: "checkbox",
        name: r.name,
        value: r.value,
        form: r.form,
        // The default checkedness, which the server renders and a form reset returns to.
        checked: r.initial === !0 ? "" : void 0,
        required: r.required ? "" : void 0,
        disabled: r.disabled ? "" : void 0,
        "aria-hidden": "true",
        tabindex: "-1",
        style: gw
      }),
      bind: (r, { api: c, store: d }) => yw(r, {
        checked: () => d.get().checked === !0,
        indeterminate: () => d.get().checked === "indeterminate",
        subscribe: d.subscribe,
        focus: c.focus,
        control: c.internal.root,
        activate: (h) => c.toggle({ reason: "press", event: h }),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled
      })
    })
  };
}
function zw(l) {
  return {
    read: l,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(u, s) {
      const r = `live:${u.id}`, c = () => _v(s, Hx(u), r);
      c();
      const d = yp(u, c);
      return () => {
        d(), _v(s, {}, r);
      };
    }
  };
}
var Ov = /* @__PURE__ */ new WeakMap(), ed = /* @__PURE__ */ new WeakMap();
function _v(l, u, s = "render") {
  Ow(l, u, s, !1);
}
function Ow(l, u, s, r) {
  _w(l, u, s, r);
}
function _w(l, u, s, r) {
  const c = Ov.get(l) ?? {}, d = c[s] ?? /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = u.style === void 0 ? [] : Uw(u.style);
  for (const [w, z] of m)
    h.set(`style:${w}`, z);
  for (const [w, z] of Object.entries(u))
    z !== void 0 && w !== "style" && h.set(w, z);
  const p = h.has("id") || d.has("id") ? l.getAttribute("id") : null, y = Dw(p, c, s);
  y && h.delete("id");
  const x = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map();
  for (const w of /* @__PURE__ */ new Set([...h.keys(), ...d.keys()])) {
    if (!vp.has(w))
      continue;
    const z = l.getAttribute(w);
    v.set(w, z), !(z === null || z === h.get(w) || w === "aria-labelledby" && pp(z)) && (Object.values(c).some((D) => D.get(w) === z) || x.add(w));
  }
  for (const w of x)
    h.delete(w);
  for (const w of d.keys())
    if (!(h.has(w) || x.has(w) || w === "id" && y)) {
      if (w.startsWith("style:")) {
        l.style.removeProperty(w.slice(6));
        continue;
      }
      {
        l.removeAttribute(w), Nv(l, s, w, null);
        continue;
      }
    }
  for (const [w, z] of m)
    l.style.getPropertyValue(w) !== z && l.style.setProperty(w, z);
  for (const [w, z] of Object.entries(u)) {
    if (z === void 0 || !h.has(w))
      continue;
    const D = w === "id" ? p : v.has(w) ? v.get(w) : l.getAttribute(w);
    D !== (d.get(w) ?? null) && Nv(l, s, w, D), D !== z && (w === "value" && Bw(l) && l.value !== z && (l.value = z), l.setAttribute(w, z));
  }
  c[s] = h, Ov.set(l, c);
}
function Nv(l, u, s, r) {
  const c = r == null || s === "id" ? void 0 : md.includes(s) ? Nw(r) : r;
  if (c === void 0)
    return void ed.get(l)?.[u]?.delete(s);
  let d = ed.get(l);
  d || ed.set(l, d = {}), (d[u] ??= /* @__PURE__ */ new Map()).set(s, c);
}
var Nw = (l) => l.split(/\s+/).filter((u) => u && !u.startsWith("ui-sdk-")).join(" ") || void 0;
function Dw(l, u, s) {
  return l === null || l === u[s]?.get("id") ? !1 : !l.startsWith("ui-sdk-") || Object.values(u).some((r) => r.get("id") === l);
}
var Bw = (l) => l.localName === "textarea" || l.localName === "input" && l.type !== "file";
function Uw(l) {
  const u = [];
  for (const s of l.split(";")) {
    const r = s.indexOf(":");
    r > 0 && u.push([
      s.slice(0, r).trim(),
      s.slice(r + 1).trim()
    ]);
  }
  return u;
}
var Cd = "pointer", vd = !1, Dv = !1, Ro = "mouse", pd = !1, Lw = () => pd = !1, ps = null, Hw = () => ps = null;
function Rp(l) {
  l.key !== "Enter" && l.key !== " " || (ps = l.target, setTimeout(Hw));
}
function kw(l) {
  Rp(l);
  const u = l.metaKey || l.ctrlKey || l.altKey || /^(Meta|Control|Alt|Shift)$/.test(l.key);
  (l.key === "Tab" || !u) && (Cd = "keyboard");
}
function Bv(l) {
  if (Cd = "pointer", !("pointerType" in l)) {
    pd || (Ro = "touch");
    return;
  }
  pd = !0, setTimeout(Lw);
  const u = l.pointerType;
  Ro = zp(l) ? "virtual" : u === "touch" || u === "pen" ? u : "mouse";
}
function Cp() {
  vd || typeof document > "u" || (vd = !0, document.addEventListener("keydown", kw, !0), document.addEventListener("keyup", Rp, !0), document.addEventListener("pointerdown", Bv, !0), document.addEventListener("touchstart", Bv, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (l) => {
    l.target;
  }));
}
function qw() {
  vd || Dv || (Dv = !0, queueMicrotask(Cp));
}
function zp(l) {
  return l.type === "pointermove" ? !1 : l.width === 0 && l.height === 0 && l.pressure === 0 ? !0 : l.pointerType === "mouse" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0;
}
function Xw(l) {
  return l.detail > 0 ? Ro : !!ps && ps.contains(l.target) ? "keyboard" : "virtual";
}
var Uv = () => Cd === "keyboard" ? "keyboard" : Ro;
function Gw(l) {
  if (Cp(), !l)
    return Uv();
  if (!nw(l))
    return "programmatic";
  if (l.type.startsWith("key"))
    return "keyboard";
  if (l.type.startsWith("touch"))
    return "touch";
  if (l.type === "click")
    return Xw(l);
  const u = l.pointerType;
  return u === "mouse" || u === "touch" || u === "pen" ? zp(l) ? "virtual" : u : "button" in l ? Ro : Uv();
}
var Yw = (l) => `${l[0].toUpperCase()}${l.slice(1)}`, jw = (l, u) => `on${Yw(l)}${u}`;
function Fw(l, u) {
  const { store: s, options: r } = l, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.onOptions((m, p) => {
    if (!p)
      return;
    let y;
    for (const [x, v] of c)
      x in p && (Bi(p[x], v.value) && (y = v.source), c.delete(x));
    return y;
  }), (m, p, y) => {
    if (h.has(m) && Bi(h.get(m), p))
      return !1;
    const x = (d.get(m) ?? 0) + 1;
    d.set(m, x);
    const v = s.get()[m];
    if (Bi(v, p))
      return !1;
    const { reason: w, event: z } = y, D = xx(
      y,
      y.source ?? u(w, z)
    );
    D.source;
    const B = r(), Z = B[m] !== void 0, F = h.has(m), N = h.get(m);
    h.set(m, p);
    try {
      fp(D.source, () => {
        const L = jw(m, "Change"), q = B[L];
        if (typeof q == "function") {
          const P = dv && !!z?.defaultPrevented;
          q(p, D);
        }
        const H = d.get(m) !== x;
        !D.canceled && !Z && !H && s.set({ [m]: p });
      });
    } finally {
      F ? h.set(m, N) : h.delete(m);
    }
    return D.canceled ? !1 : (ss.change?.(l.id, m, p, D, v), Z && c.set(m, { value: p, source: D.source }), !0);
  };
}
var Vw = (l, u) => bx(l, u && (() => Gw(u)));
function Qw() {
  return qw(), Vw;
}
function Zw(l, u = Qw()) {
  return Fw(l, u);
}
function zd(l) {
  const u = l.group?.();
  if (!u)
    return;
  const s = !!l.parent;
  return {
    checked: s ? u.parentChecked() : u.checked(l.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: s ? void 0 : l.name ?? u.name(),
    disabled: !!l.disabled || u.disabled(),
    readOnly: !!l.readOnly || u.readOnly(),
    form: l.form ?? u.form()
  };
}
function Kw(l) {
  const u = zd(l);
  return u ? {
    ...u,
    required: !!l.required,
    value: l.value ?? "on"
  } : Mw(l);
}
function Jw(l) {
  const { store: u, element: s, options: r } = l, c = Zw(l), d = () => r().group?.(), h = () => !!r().parent, m = Aw(
    l,
    c,
    {
      owner: d,
      write(v, w, z) {
        const { reason: D, event: B } = z, Z = {
          reason: D === "press" ? "item-press" : D,
          event: B
        };
        return (h() ? v.setAll(
          w === !0 && !v.allEnabledChecked(),
          Z
        ) : v.setChild(u.get().value, w === !0, Z)) ? (c(
          "checked",
          h() ? v.parentChecked() : v.checked(u.get().value),
          z
        ), !0) : !1;
      }
    }
  );
  let p = !1;
  const y = (v, w) => w === !1 && v !== !1 && !!s("indicator");
  vx(
    l,
    ["exiting"],
    (v, w) => "checked" in v && v.checked !== w.checked ? { exiting: y(w.checked, v.checked) } : void 0
  );
  let x = u.get().checked;
  return u.subscribe(() => {
    const { checked: v } = u.get();
    if (v === x)
      return;
    const w = x;
    x = v, p = !0, u.set({ exiting: y(w, v) });
  }), {
    ...m,
    isChanged: () => p,
    internal: {
      ...m.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(v) {
        const w = d();
        if (!w)
          return () => {
          };
        const z = () => {
          const { name: q, disabled: H, readOnly: P, form: lt } = zd(r());
          u.set({
            checked: h() ? w.parentChecked() : w.checked(u.get().value),
            controls: h() && w.childIds() || void 0,
            name: q,
            disabled: H,
            readOnly: P,
            form: lt
          });
        }, D = w.subscribe(z);
        if (z(), h())
          return D;
        const B = () => w.register(u.get().value, v, () => _l(u.get()));
        let Z = B(), { value: F } = u.get(), N = _l(u.get());
        const L = u.subscribe(() => {
          const q = u.get();
          q.value !== F ? (F = q.value, Z(), Z = B()) : _l(q) !== N && w.internal.refreshChildren(), N = _l(q);
        });
        return () => {
          D(), L(), Z();
        };
      },
      finishExit() {
        u.set({ exiting: !1 });
      }
    }
  };
}
var Ww = Jw, Lv = (l) => ({
  ...Rw(l),
  indeterminate: l.checked === "indeterminate"
}), $w = /* @__PURE__ */ Ix({
  name: "checkbox",
  options: {
    checked: Cv,
    defaultChecked: Cv,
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
    const u = zd(l);
    return {
      ...Tw(u ? { ...l, ...u } : l),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: Kw,
  api: Ww,
  slots: (l) => {
    const { root: u, input: s } = Cw("checkbox", l, Lv);
    return {
      root: l({
        ...u,
        // A parent checkbox points at the checkboxes it controls.
        live: zw((r) => ({ "aria-controls": r.controls })),
        bind: (r, c) => {
          const d = c.api.internal.joinGroup(r), h = u.bind?.(r, c);
          return () => {
            h?.(), d();
          };
        }
      }),
      input: s,
      indicator: l({
        props: { keepMounted: "boolean" },
        present: (r, { props: c }) => !!c.keepMounted || r.checked !== !1 || r.exiting,
        state: Lv,
        attrs: (r) => Ap(r),
        bind(r, { api: c, store: d, props: h }) {
          let m, p = d.get().checked !== !1;
          p && c.isChanged() && (m = hv(r));
          const y = d.subscribe(() => {
            const { checked: x, exiting: v } = d.get();
            r.toggleAttribute("data-checked", x === !0), r.toggleAttribute("data-unchecked", x === !1), r.toggleAttribute(
              "data-indeterminate",
              x === "indeterminate"
            ), x !== !1 !== p && (p = x !== !1, m?.(), m = void 0, p ? m = hv(r) : (v || h.keepMounted) && (m = ux(r, () => {
              m = void 0, c.internal.finishExit();
            })));
          });
          return () => {
            y(), m?.();
          };
        }
      })
    };
  },
  agent: { actions: ["setChecked"] }
}), Op = $w;
function Iw(l) {
  const u = l;
  return !!(u?.isDefaultPrevented?.() ?? u?.defaultPrevented);
}
function _p(...l) {
  const u = {};
  for (const s of l)
    for (const r in s) {
      const c = s[r];
      if (c === void 0)
        continue;
      const d = u[r];
      d === void 0 ? u[r] = c : r === "className" && d ? u.className = `${d} ${c}` : r === "style" && d ? u.style = Pw(d, c) : r === "ref" && d ? u.ref = tS(d, c) : /^on[A-Z]/.test(r) && typeof d == "function" && typeof c == "function" ? u[r] = (...h) => {
        c(...h), Iw(h[0]) || d(...h);
      } : u[r] = c;
    }
  return u;
}
function Pw(l, u) {
  if (typeof l != "function" && typeof u != "function")
    return { ...l, ...u };
  const s = (r, c) => typeof r == "function" ? r(c) : r;
  return (r) => ({
    ...s(l, r),
    ...s(u, r)
  });
}
var Hv = /* @__PURE__ */ new WeakMap();
function nd(l, u) {
  if (typeof l == "function")
    return l(u);
  l && (l.current = u);
}
function tS(l, u) {
  if (!l || !u)
    return l ?? u;
  let s = Hv.get(l);
  s || Hv.set(l, s = /* @__PURE__ */ new WeakMap());
  let r = s.get(u);
  return r || (r = (c) => {
    const d = [nd(l, c), nd(u, c)];
    return () => d.forEach(
      (h, m) => typeof h == "function" ? h() : nd(m ? u : l, null)
    );
  }, s.set(u, r)), r;
}
function Od(l) {
  let u = l, s = u;
  for (; s?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    u = s._init(s._payload), s = u;
  return u;
}
function Np(l, u, s, r = {}) {
  if (typeof u.className == "function" && (u = { ...u, className: u.className(r) }), typeof u.style == "function" && (u = { ...u, style: u.style(r) }), typeof u.children == "function" && (u = { ...u, children: u.children(r) }), typeof s == "function")
    return s(u, r);
  const c = Od(s);
  return c ? xt.cloneElement(
    c,
    _p(u, c.props)
  ) : xt.createElement(l, u);
}
var Dp = (l, u = "") => Object.fromEntries(
  l.split(" ").map((s) => [s.toLowerCase(), u + s])
), Bp = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ Dp(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, eS = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), as = /* @__PURE__ */ new Map();
function nS(l) {
  let u = as.get(l);
  if (u)
    return u;
  u = {};
  for (const s of l.split(";")) {
    const r = s.indexOf(":");
    if (r === -1)
      continue;
    const c = s.slice(0, r).trim();
    u[c.startsWith("--") ? c : c.replace(/-(\w)/g, (d, h) => h.toUpperCase())] = s.slice(r + 1).trim();
  }
  return as.size >= 500 && as.clear(), as.set(l, u), u;
}
var Up = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ Dp(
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
), Lp = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(Up)
};
function aS(l) {
  const u = {};
  for (const s in l) {
    const r = l[s];
    r !== void 0 && (u[Bp[s] ?? s] = eS.has(s) ? !0 : s === "style" ? nS(r) : r);
  }
  return u;
}
function lS(l, u) {
  const s = `ui-sdk-${xt.useId()}`, r = (D = {}) => sx(
    () => l({
      ...u,
      ...D,
      controller: void 0,
      id: s
    })
  ), [c, d] = xt.useState(() => r());
  xt.useLayoutEffect(() => sd(c), [c]);
  const h = { ...u, id: s }, m = oS(u), p = c.get(), y = _d(m, () => c.preview(h)), x = y && {
    options: h,
    outers: m,
    base: p,
    state: y,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  xt.useLayoutEffect(() => {
    iS(c, h, x, m);
  });
  const v = xt.useRef({ mounted: 0, destroyed: !1 });
  xt.useEffect(() => {
    const D = v.current;
    return D.mounted++, So.delete(c), kv?.unregister(D), D.destroyed && (D.destroyed = !1, d(r(fS(l, c, u)))), () => {
      D.mounted--, queueMicrotask(() => {
        if (D.mounted || D.destroyed)
          return;
        Ad(c);
        const B = () => {
          D.destroyed = !0, c.destroy();
        };
        Dd.has(c) ? Bd(c) ? cS(c, B) : B() : kv?.register(D, c, D);
      });
    };
  }, [c]), xt.useEffect(() => Sx());
  const w = xt.useMemo(() => ({
    primitive: l,
    instance: c,
    get state() {
      return Nd(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return c.api;
    }
  }), [c]);
  if (!x)
    return w;
  const z = rS(w, {});
  return Co.set(z, x), z;
}
var Co = /* @__PURE__ */ new WeakMap(), fs;
function iS(l, u, s, r) {
  s && (s.handed = !0);
  const c = fs;
  fs = s;
  try {
    _d(r, () => l.setOptions(u));
  } finally {
    fs = c;
  }
}
var Hp = /* @__PURE__ */ new WeakMap();
function uS(l, u) {
  return Hp.set(u, l), u;
}
function oS(l) {
  let u;
  for (const s in l) {
    const r = Hp.get(l[s]);
    r && (u ??= []).push(r);
  }
  return u;
}
function _d(l, u) {
  if (!l)
    return u();
  let s = u;
  for (const r of l) {
    const c = s;
    s = () => zo(r, c);
  }
  return s();
}
function rS(l, u) {
  const s = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(l),
    ...Object.getOwnPropertyDescriptors(u),
    state: { get: () => Nd(s), enumerable: !0 }
  }), r = Co.get(l);
  return r && Co.set(s, r), s;
}
function sS(l, u, s, r = {}) {
  const c = l.instance.part(u, s);
  return zo(
    l,
    (d) => kp(c, c.props, r, d)
  );
}
function Nd(l) {
  const { instance: u } = l, s = u.get(), r = Co.get(l);
  return !r || r.handed ? s : (r.base !== s && (r.base = s, r.state = _d(
    r.outers,
    () => u.preview(r.options)
  )), r.state ?? s);
}
function zo(l, u, s) {
  const r = Nd(l);
  return r === l.instance.get() && !s ? u(r) : l.instance.view(r, () => u(r), s);
}
var Dd = /* @__PURE__ */ new WeakMap(), Bd = (l) => !!Dd.get(l)?.isConnected, kv = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (l) => l.destroy()
), So = /* @__PURE__ */ new Map(), ad;
function cS(l, u) {
  So.set(l, u), ad ??= setInterval(() => {
    for (const [s, r] of So)
      Bd(s) || (So.delete(s), r());
    So.size || (clearInterval(ad), ad = void 0);
  }, 1e3);
}
function fS(l, u, s) {
  const r = Mp(l).options, c = u.get(), d = {};
  for (const h in c) {
    const m = `default${h[0].toUpperCase()}${h.slice(1)}`;
    m in r && s[h] === void 0 && (d[m] = c[h]);
  }
  return d;
}
var qv = /* @__PURE__ */ new WeakMap();
function dS(l) {
  let u = qv.get(l);
  if (u)
    return u;
  const s = wp(l, Lp);
  let r = !1;
  return u = (c) => {
    if (r = !c, c)
      return s(c);
    queueMicrotask(() => {
      r && s(null);
    });
  }, qv.set(l, u), u;
}
function kp(l, u, s, r) {
  Kx(l, s.id);
  const c = {};
  for (const [h, m] of Object.entries(bp(l))) {
    const p = Up[h];
    p && (c[p] = (y) => {
      m(y.nativeEvent), y.nativeEvent.defaultPrevented && !y.isDefaultPrevented() && y.preventDefault();
    });
  }
  const d = Lx(
    dd(l, u, r),
    (h) => s[Bp[h] ?? h] != null
  );
  return _p(c, s, aS(d), {
    id: s.id,
    ref: dS(l)
  });
}
function hS(l, u, s = []) {
  const r = Object.keys(l);
  return r.length === Object.keys(u).length && r.every((c) => l[c] === u[c] || s.includes(c));
}
var ld = /* @__PURE__ */ new WeakMap();
function mS(l, u) {
  for (const s in { ...l, ...u })
    if (!(typeof l[s] == "function" && typeof u[s] == "function") && !Bi(l[s], u[s]))
      return !0;
  return !1;
}
function gS(l, u, s, r) {
  const { instance: c } = l, [, d] = xt.useReducer((z) => z + 1, 0), h = c.part(u, s, !0), m = zo(
    l,
    (z) => ({
      handle: l,
      around: r,
      props: s,
      snapshot: Sv(h, s, z),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: dd(h, s, z),
      present: hd(h, s, z),
      version: cs(c)
    }),
    r
  ), p = new Proxy(m.snapshot, {
    get(z, D) {
      return typeof D == "string" && m.read.add(D), z[D];
    }
  }), y = xt.useRef(m), x = Co.get(l);
  x && !x.handed && x.pending.add(y);
  const v = xt.useCallback(
    (z, D = !1) => {
      const B = y.current;
      zo(
        B.handle,
        (F) => {
          if (B.read.size) {
            const L = Sv(
              h,
              B.props,
              F
            );
            for (const q of B.read)
              if (!zx(L[q], B.snapshot[q]))
                return B.snapshot = L, !0;
          }
          const N = hd(h, B.props, F);
          return N !== B.present ? !0 : cs(c) === B.version && !D ? !1 : (B.version = cs(c), N && !hS(
            dd(h, B.props, F),
            B.attrs,
            z ? void 0 : kx(h)
          ));
        },
        B.around
      ) && d();
    },
    [c, h]
  );
  xt.useLayoutEffect(() => {
    const z = h.props !== s && mS(h.props, s);
    Gx(h, s), x?.pending.delete(y), h.el && !Bd(c) && Dd.set(c, h.el), y.current = m, v(!0), z && ld.get(c)?.forEach((D) => D());
  });
  const w = qx(h, s);
  return xt.useLayoutEffect(() => {
    const z = () => v(!0, !0);
    let D = ld.get(c);
    D || ld.set(c, D = /* @__PURE__ */ new Set()), D.add(z);
    const B = yp(
      h,
      () => {
        fs?.pending.has(y) || v(!1);
      },
      y.current.props
    );
    return () => {
      D.delete(z), B();
    };
  }, [h, w, v]), p;
}
var id = (l) => typeof l == "object" ? l.kind : l, Xv = (l, u) => {
  if (typeof l != "object")
    return;
  const [s, r = u] = l.from.split(".");
  return { slot: s, prop: r };
}, ls = (l) => l.replace(/(^|-)(\w)/g, (u, s, r) => r.toUpperCase());
function ud(l, u) {
  const s = {}, r = {};
  for (const c in l)
    (c in u ? s : r)[c] = l[c];
  return [s, r];
}
var Gv = /* @__PURE__ */ new WeakMap();
function Ud(l) {
  let u = Gv.get(l);
  return u || Gv.set(
    l,
    u = {
      context: xt.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), u;
}
function vS({
  handle: l,
  children: u
}) {
  const { context: s } = Ud(l.primitive), r = xt.useMemo(() => ({ handle: l, around: {} }), [l]);
  return /* @__PURE__ */ Wt.jsx(s.Provider, { value: r, children: u });
}
function yd(l, u, s, r = {}, c = "div") {
  const d = typeof l == "function" ? l : l.primitive, { context: h, provides: m, keyed: p } = Ud(d), y = xt.useContext(h), x = typeof l == "function" ? y?.handle : l;
  if (!x)
    throw new Error(
      `The ${d.name} ${u} part must be used inside its root.`
    );
  const { render: v, ...w } = r, z = xt.useMemo(
    () => ({ handle: x, around: {} }),
    [x]
  ), D = y?.handle === x ? y : z, B = p.has(u) ? { ...s, value: s.id } : s, Z = m.has(u) ? {
    handle: x,
    around: { ...D.around, [u]: B },
    shown: { ...D.shown, [u]: s }
  } : D, F = gS(
    x,
    u,
    s,
    Z.shown
  ), N = x.instance.part(u, s, !0);
  xt.useLayoutEffect(() => () => wp(N, Lp)(null), [N]);
  const L = zo(
    x,
    (H) => {
      if (!hd(N, s, H))
        return;
      const P = Od(v), lt = xt.isValidElement(P) ? P.props.id : void 0, ut = lt === void 0 ? w : { ...w, id: lt };
      return kp(N, s, ut, H);
    },
    Z.shown
  ), q = L ? Np(c, L, v, F) : null;
  return Z === y ? q : /* @__PURE__ */ Wt.jsx(h.Provider, { value: Z, children: q });
}
function pS(l, u) {
  const s = Mp(l), { context: r, provides: c, keyed: d } = Ud(l);
  for (const [y, x] of Object.entries(s.slots))
    for (const v in x) {
      const w = Xv(x[v], v);
      w && c.add(w.slot), id(x[v]) === "key" && d.add(y);
    }
  const h = ls(l.name ?? ""), m = {};
  function p(y) {
    const [x, v] = ud(y, s.options), w = lS(
      l,
      x
    );
    return u.root ? yd(
      w,
      "root",
      ...ud(v, s.slots.root ?? {}),
      u.root
    ) : /* @__PURE__ */ Wt.jsx(vS, { handle: w, children: y.children });
  }
  p.displayName = h, m.Root = p;
  for (const [y, x] of Object.entries(u)) {
    if (y === "root")
      continue;
    const v = s.slots[y] ?? {}, w = Object.keys(v).filter((B) => id(v[B]) === "id"), z = Object.keys(v).find((B) => id(v[B]) === "key"), D = (B) => {
      const [Z, F] = ud(B, v);
      B.id !== void 0 && (F.id = B.id);
      for (const L of w) {
        const q = xt.useId();
        Z[L] ??= q;
      }
      const N = xt.useContext(r);
      z && (Z.id ??= N?.handle.api?.internal.keyOf(Z[z]));
      for (const L in v) {
        const q = v[L], H = Xv(q, L);
        if (!H || Z[L] !== void 0)
          continue;
        const P = N?.around[H.slot];
        if (!P && q.required)
          throw new Error(
            `<${D.displayName}> must be used inside <${h}${ls(H.slot)}>.`
          );
        Z[L] = P?.[H.prop];
      }
      return yd(
        l,
        y,
        Z,
        F,
        x
      );
    };
    D.displayName = h + ls(y), m[ls(y)] = D;
  }
  return m;
}
var yS = xt.createContext(null), bS = () => () => {
}, xS = () => 0;
function wS(l) {
  return SS(xt.useContext(yS));
}
function SS(l, u) {
  const s = l ? () => cs(l.instance) : xS;
  return xt.useSyncExternalStore(
    l ? l.instance.subscribe : bS,
    s,
    s
  ), l ? {
    name: l.name,
    disabled: l.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (r) => {
      const c = r["aria-labelledby"], d = sS(
        l,
        "control",
        { id: r.id, describedBy: r["aria-describedby"] },
        {
          ...r,
          id: void 0,
          "aria-labelledby": pp(c) ? void 0 : c
        }
      );
      return {
        ...d,
        "aria-labelledby": d["aria-labelledby"] ?? c,
        "data-slot": r["data-slot"]
      };
    }
  } : null;
}
function ES(l, u) {
  const s = Od(u), r = xt.isValidElement(s) ? s.props["aria-describedby"] : void 0;
  if (r === void 0 || !xt.isValidElement(s))
    return [l, s];
  const c = xt.cloneElement(s, {
    "aria-describedby": void 0
  });
  return [{ ...l, "aria-describedby": r }, c];
}
function TS(l, u, s, r) {
  return !l && !r ? s : (c, d) => {
    const [h, m] = l ? ES(c, s) : [c, s];
    return xt.createElement(
      xt.Fragment,
      null,
      Np(u, l ? l.props(h) : h, m, d),
      r
    );
  };
}
var qp = pS(Op, { root: "button", indicator: "span" }), MS = xt.createContext(null);
function AS() {
  return yd(Op, "input", {}, {}, "input");
}
function RS({
  disabled: l,
  name: u,
  render: s,
  ...r
}) {
  const c = xt.useContext(MS), d = wS(), h = c ? null : d;
  return /* @__PURE__ */ Wt.jsx(
    qp.Root,
    {
      ...r,
      disabled: l || h?.disabled,
      name: u ?? h?.name,
      group: c ? uS(c, () => c.api) : void 0,
      render: TS(h, "button", s, /* @__PURE__ */ Wt.jsx(AS, {}))
    }
  );
}
qp.Indicator;
function Yv(l, u, s, r, c, d) {
  const h = Math.max(0, Math.min(d, r / 2, c / 2));
  l.beginPath(), l.roundRect(u, s, Math.max(r, 0), Math.max(c, 0), h);
}
function CS(l, u) {
  return {
    ...l,
    refraction: l.refraction * u,
    restRefraction: l.restRefraction * u,
    bevelWidth: l.bevelWidth * u,
    shadowSoftness: l.shadowSoftness * u,
    shadowOffset: l.shadowOffset * u
  };
}
function jv(l, u, s, r, c) {
  const d = l.x - u;
  if (r > 0.9995) {
    const m = l.v + s * d, p = Math.exp(-s * c);
    l.x = u + (d + m * c) * p, l.v = (l.v - s * m * c) * p;
  } else {
    const m = s * Math.sqrt(1 - r * r), p = (l.v + r * s * d) / m, y = Math.exp(-r * s * c), x = Math.cos(m * c), v = Math.sin(m * c), w = (d * x + p * v) * y;
    l.x = u + w, l.v = y * m * (p * x - d * v) - r * s * w;
  }
  const h = Math.abs(l.x - u) < 5e-4 * Math.max(1, Math.abs(u)) && Math.abs(l.v) < 5e-3;
  return h && (l.x = u, l.v = 0), !h;
}
const Fv = { omega: 16, zeta: 0.6 }, La = (l, u, s) => l + (u - l) * s, Xp = (l) => Math.max(0, Math.min(1, l)), Gp = {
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
function zS(l, u, s, r, c = Gp) {
  const d = Math.max(-0.12, Math.min(1.15, l)), h = Xp(l), m = La(u.w / 2, s.w / 2, d), p = La(u.h / 2, s.h / 2, d), y = r * (1 - h), x = 1 - y;
  return {
    hx: m,
    hy: p,
    radius: Math.min(La(u.h / 2, c.cornerRadius, h), Math.min(m, p) - 1),
    bevel: Math.max(La(u.h * 0.42, c.bevelWidth, h), 2),
    refract: La(c.restRefraction, c.refraction, h) * La(0.06, 1, x),
    mag: c.magnification * h,
    disp: c.dispersion * x,
    blurCenter: La(c.blurCenter, c.frostBlur, y),
    blurEdge: La(c.blurEdge, c.frostBlur, y),
    frost: y,
    rim: c.rimIntensity * La(0.04, 1, x),
    caustic: c.causticStrength * x,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: c.innerShading * x,
    topRefl: c.topReflection * x,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: c.shadowOpacity * La(0.55, 1, h) * x,
    shadowSoftness: c.shadowSoftness * La(0.6, 1, h),
    shadowOffset: c.shadowOffset * La(0.5, 1, h)
  };
}
function OS(l) {
  const u = xt.useRef(null), s = xt.useRef(l);
  s.current = l;
  const r = xt.useRef(null);
  xt.useEffect(() => {
    const h = u.current;
    if (!h) return;
    let m = !1;
    return import("./runtime-Bbn3uNCD.mjs").then(({ getGlassRuntime: p }) => p()).then((p) => p.createView(h, () => s.current)).then((p) => {
      m ? p.dispose() : r.current = p;
    }).catch((p) => console.warn("Liquid glass renderer unavailable", p)), () => {
      m = !0, r.current?.dispose(), r.current = null;
    };
  }, []), xt.useEffect(() => {
    r.current?.invalidate();
  });
  const c = xt.useCallback(() => r.current?.invalidate(), []), d = xt.useCallback(() => r.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: u, invalidate: c, stats: d };
}
function _S(l, u) {
  const [s, r] = xt.useState(l);
  return xt.useEffect(() => r(l), [l]), [s, (d) => {
    r(d), u?.(d);
  }];
}
const NS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", DS = { sm: 18, md: 22, lg: 28 }, Ta = 100, Ni = { x: 40, top: 40, bottom: 120 }, wu = 1.2, BS = 0.55;
function US({
  box: l,
  radius: u,
  on: s,
  pressed: r,
  swell: c,
  color: d,
  drawMark: h
}) {
  const m = l / Ta, p = xt.useRef({ fill: { x: s ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), y = { width: (Ta + Ni.x * 2) * m, height: (Ta + Ni.top + Ni.bottom) * m }, { canvasRef: x } = OS({
    ...y,
    unit: m,
    cursorLight: !0,
    step(w, z) {
      const D = p.current;
      if (z)
        return D.fill = { x: s ? 1 : 0, v: 0 }, D.press = { x: r() ? 1 : 0, v: 0 }, !1;
      const B = jv(D.fill, s ? 1 : 0, 18, 1, w), Z = jv(D.press, r() ? 1 : 0, Fv.omega, Fv.zeta, w);
      return B || Z;
    },
    draw(w, z, D) {
      const B = p.current, Z = Ni.x * m, F = Ni.top * m, N = u / Ta * l;
      Yv(w, Z, F, l, l, N), w.fillStyle = D.well, w.fill();
      const L = Xp(B.fill.x);
      L > 0 && (w.save(), w.globalAlpha = L, Yv(w, Z, F, l, l, N), w.fillStyle = d ?? D.accent, w.fill(), h(w, L, Z + l / 2, F + l / 2, l, D), w.restore());
      const q = CS(Gp, Ta * wu * c / 120), H = { ...q, restRefraction: q.refraction * BS, cornerRadius: u * wu * c }, P = zS(B.press.x, { w: Ta * wu, h: Ta * wu }, { w: Ta * wu * c, h: Ta * wu * c }, 0, H);
      return P.radius = u * (P.hy / (Ta / 2)), { ...P, x: Ni.x + Ta / 2, y: Ni.top + Ta / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ Wt.jsx(
    "canvas",
    {
      ref: x,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * m, top: -40 * m, ...y }
    }
  );
}
function LS({
  checked: l = !0,
  onChange: u,
  label: s = "Remember this device",
  description: r,
  theme: c,
  color: d,
  shape: h = "rounded",
  size: m = "md",
  disabled: p = !1,
  name: y,
  swell: x = 1.18
}) {
  const v = xt.useId(), [w, z] = _S(l, u), D = DS[m], B = xt.useRef(!1), Z = US({
    box: D,
    radius: h === "circle" ? Ta / 2 : 30,
    on: w,
    pressed: () => B.current,
    swell: x,
    color: d,
    drawMark(F, N, L, q, H) {
      if (N <= 0.02) return;
      const P = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([Et, _t]) => [L + Et * H, q + _t * H]), lt = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]), ut = Math.hypot(P[2][0] - P[1][0], P[2][1] - P[1][1]);
      F.save(), F.strokeStyle = "#ffffff", F.lineWidth = H * 0.13, F.lineCap = "round", F.lineJoin = "round", F.setLineDash([lt + ut, lt + ut]), F.lineDashOffset = (lt + ut) * (1 - N), F.beginPath(), F.moveTo(P[0][0], P[0][1]), F.lineTo(P[1][0], P[1][1]), F.lineTo(P[2][0], P[2][1]), F.stroke(), F.restore();
    }
  });
  return /* @__PURE__ */ Wt.jsxs("div", { "data-theme": c, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ Wt.jsx(
      RS,
      {
        id: v,
        checked: w,
        onCheckedChange: (F) => z(F === !0),
        disabled: p,
        name: y,
        onPointerDown: () => B.current = !0,
        onPointerUp: () => B.current = !1,
        onPointerLeave: () => B.current = !1,
        onPointerCancel: () => B.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${NS}`,
        style: { width: D, height: D, borderRadius: h === "circle" ? D / 2 : D * 0.3 },
        children: Z
      }
    ),
    s && /* @__PURE__ */ Wt.jsxs("label", { htmlFor: v, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: D }, children: [
      /* @__PURE__ */ Wt.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: s }),
      r && /* @__PURE__ */ Wt.jsx("span", { className: "text-[12px] text-neutral-500", children: r })
    ] })
  ] });
}
const Vv = document.getElementById("glass-hero-actions");
function HS() {
  const l = document.getElementById("about"), u = l?.querySelector("h2");
  l?.scrollIntoView({ behavior: "instant", block: "start" }), u?.focus({ preventScroll: !0 });
}
function kS() {
  return /* @__PURE__ */ Wt.jsx("div", { className: "portal-entry", children: /* @__PURE__ */ Wt.jsx(tx, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
  }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: HS }, children: "Explore the portfolio" }) });
}
Vv && Zv.createRoot(Vv).render(/* @__PURE__ */ Wt.jsx(kS, {}));
const bd = document.getElementById("glass-contact-topic");
function qS() {
  const [l, u] = xt.useState(!1);
  return xt.useEffect(() => {
    const s = bd?.closest("form"), r = () => u(!1);
    return s?.addEventListener("reset", r), () => s?.removeEventListener("reset", r);
  }, []), /* @__PURE__ */ Wt.jsx(LS, { checked: l, onChange: u, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
bd && Zv.createRoot(bd).render(/* @__PURE__ */ Wt.jsx(qS, {}));
export {
  Vf as H,
  sl as L,
  Ja as s
};
