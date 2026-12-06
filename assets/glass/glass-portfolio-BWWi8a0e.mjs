var Gf = { exports: {} }, go = {};
var kg;
function Cb() {
  if (kg) return go;
  kg = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.fragment");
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
  return go.Fragment = i, go.jsx = s, go.jsxs = s, go;
}
var qg;
function Ob() {
  return qg || (qg = 1, Gf.exports = Cb()), Gf.exports;
}
var Mt = Ob(), Xf = { exports: {} }, Wt = {};
var Gg;
function _b() {
  if (Gg) return Wt;
  Gg = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), w = /* @__PURE__ */ Symbol.for("react.view_transition"), C = Symbol.iterator;
  function D(T) {
    return T === null || typeof T != "object" ? null : (T = C && T[C] || T["@@iterator"], typeof T == "function" ? T : null);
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
  }, Q = Object.assign, F = {};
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
  H.constructor = q, Q(H, N.prototype), H.isPureReactComponent = !0;
  var I = Array.isArray;
  function lt() {
  }
  var ut = { H: null, A: null, T: null, S: null }, Et = Object.prototype.hasOwnProperty;
  function Nt(T, J, R) {
    var st = R.ref;
    return {
      $$typeof: l,
      type: T,
      key: J,
      ref: st !== void 0 ? st : null,
      props: R
    };
  }
  function Ht(T, J) {
    return Nt(T.type, J, T.props);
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
  function P(T, J, R, st, xt) {
    var At = typeof T;
    (At === "undefined" || At === "boolean") && (T = null);
    var Bt = !1;
    if (T === null) Bt = !0;
    else
      switch (At) {
        case "bigint":
        case "string":
        case "number":
          Bt = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case l:
            case i:
              Bt = !0;
              break;
            case x:
              return Bt = T._init, P(
                Bt(T._payload),
                J,
                R,
                st,
                xt
              );
          }
      }
    if (Bt)
      return xt = xt(T), Bt = st === "" ? "." + rt(T, 0) : st, I(xt) ? (R = "", Bt != null && (R = Bt.replace(vt, "$&/") + "/"), P(xt, J, R, "", function(Me) {
        return Me;
      })) : xt != null && (tt(xt) && (xt = Ht(
        xt,
        R + (xt.key == null || T && T.key === xt.key ? "" : ("" + xt.key).replace(
          vt,
          "$&/"
        ) + "/") + Bt
      )), J.push(xt)), 1;
    Bt = 0;
    var it = st === "" ? "." : st + ":";
    if (I(T))
      for (var St = 0; St < T.length; St++)
        st = T[St], At = it + rt(st, St), Bt += P(
          st,
          J,
          R,
          At,
          xt
        );
    else if (St = D(T), typeof St == "function")
      for (T = St.call(T), St = 0; !(st = T.next()).done; )
        st = st.value, At = it + rt(st, St++), Bt += P(
          st,
          J,
          R,
          At,
          xt
        );
    else if (At === "object") {
      if (typeof T.then == "function")
        return P(
          V(T),
          J,
          R,
          st,
          xt
        );
      throw J = String(T), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Bt;
  }
  function nt(T, J, R) {
    if (T == null) return T;
    var st = [], xt = 0;
    return P(T, st, "", "", function(At) {
      return J.call(R, At, xt++);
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
  var kt = typeof reportError == "function" ? reportError : function(T) {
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
  function Pt(T) {
    var J = ut.T, R = {};
    R.types = J !== null ? J.types : null, ut.T = R;
    try {
      var st = T(), xt = ut.S;
      xt !== null && xt(R, st), typeof st == "object" && st !== null && typeof st.then == "function" && st.then(lt, kt);
    } catch (At) {
      kt(At);
    } finally {
      J !== null && R.types !== null && (J.types = R.types), ut.T = J;
    }
  }
  function Jt(T) {
    var J = ut.T;
    if (J !== null) {
      var R = J.types;
      R === null ? J.types = [T] : R.indexOf(T) === -1 && R.push(T);
    } else Pt(Jt.bind(null, T));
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
  return Wt.Activity = v, Wt.Children = mt, Wt.Component = N, Wt.Fragment = s, Wt.Profiler = c, Wt.PureComponent = q, Wt.StrictMode = r, Wt.Suspense = g, Wt.ViewTransition = w, Wt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ut, Wt.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return ut.H.useMemoCache(T);
    }
  }, Wt.addTransitionType = Jt, Wt.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, Wt.cacheSignal = function() {
    return null;
  }, Wt.cloneElement = function(T, J, R) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var st = Q({}, T.props), xt = T.key;
    if (J != null)
      for (At in J.key !== void 0 && (xt = "" + J.key), J)
        !Et.call(J, At) || At === "key" || At === "__self" || At === "__source" || At === "ref" && J.ref === void 0 || (st[At] = J[At]);
    var At = arguments.length - 2;
    if (At === 1) st.children = R;
    else if (1 < At) {
      for (var Bt = Array(At), it = 0; it < At; it++)
        Bt[it] = arguments[it + 2];
      st.children = Bt;
    }
    return Nt(T.type, xt, st);
  }, Wt.createContext = function(T) {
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
  }, Wt.createElement = function(T, J, R) {
    var st, xt = {}, At = null;
    if (J != null)
      for (st in J.key !== void 0 && (At = "" + J.key), J)
        Et.call(J, st) && st !== "key" && st !== "__self" && st !== "__source" && (xt[st] = J[st]);
    var Bt = arguments.length - 2;
    if (Bt === 1) xt.children = R;
    else if (1 < Bt) {
      for (var it = Array(Bt), St = 0; St < Bt; St++)
        it[St] = arguments[St + 2];
      xt.children = it;
    }
    if (T && T.defaultProps)
      for (st in Bt = T.defaultProps, Bt)
        xt[st] === void 0 && (xt[st] = Bt[st]);
    return Nt(T, At, xt);
  }, Wt.createRef = function() {
    return { current: null };
  }, Wt.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, Wt.isValidElement = tt, Wt.lazy = function(T) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: T },
      _init: dt
    };
  }, Wt.memo = function(T, J) {
    return {
      $$typeof: y,
      type: T,
      compare: J === void 0 ? null : J
    };
  }, Wt.startTransition = Pt, Wt.unstable_useCacheRefresh = function() {
    return ut.H.useCacheRefresh();
  }, Wt.use = function(T) {
    return ut.H.use(T);
  }, Wt.useActionState = function(T, J, R) {
    return ut.H.useActionState(T, J, R);
  }, Wt.useCallback = function(T, J) {
    return ut.H.useCallback(T, J);
  }, Wt.useContext = function(T) {
    return ut.H.useContext(T);
  }, Wt.useDebugValue = function() {
  }, Wt.useDeferredValue = function(T, J) {
    return ut.H.useDeferredValue(T, J);
  }, Wt.useEffect = function(T, J) {
    return ut.H.useEffect(T, J);
  }, Wt.useEffectEvent = function(T) {
    return ut.H.useEffectEvent(T);
  }, Wt.useId = function() {
    return ut.H.useId();
  }, Wt.useImperativeHandle = function(T, J, R) {
    return ut.H.useImperativeHandle(T, J, R);
  }, Wt.useInsertionEffect = function(T, J) {
    return ut.H.useInsertionEffect(T, J);
  }, Wt.useLayoutEffect = function(T, J) {
    return ut.H.useLayoutEffect(T, J);
  }, Wt.useMemo = function(T, J) {
    return ut.H.useMemo(T, J);
  }, Wt.useOptimistic = function(T, J) {
    return ut.H.useOptimistic(T, J);
  }, Wt.useReducer = function(T, J, R) {
    return ut.H.useReducer(T, J, R);
  }, Wt.useRef = function(T) {
    return ut.H.useRef(T);
  }, Wt.useState = function(T) {
    return ut.H.useState(T);
  }, Wt.useSyncExternalStore = function(T, J, R) {
    return ut.H.useSyncExternalStore(
      T,
      J,
      R
    );
  }, Wt.useTransition = function() {
    return ut.H.useTransition();
  }, Wt.version = "19.3.1", Wt;
}
var Xg;
function Td() {
  return Xg || (Xg = 1, Xf.exports = _b()), Xf.exports;
}
var yt = Td(), jf = { exports: {} }, vo = {}, Yf = { exports: {} }, Ff = {};
var jg;
function Nb() {
  return jg || (jg = 1, (function(l) {
    function i(V, P) {
      var nt = V.length;
      V.push(P);
      t: for (; 0 < nt; ) {
        var dt = nt - 1 >>> 1, kt = V[dt];
        if (0 < c(kt, P))
          V[dt] = P, V[nt] = kt, nt = dt;
        else break t;
      }
    }
    function s(V) {
      return V.length === 0 ? null : V[0];
    }
    function r(V) {
      if (V.length === 0) return null;
      var P = V[0], nt = V.pop();
      if (nt !== P) {
        V[0] = nt;
        t: for (var dt = 0, kt = V.length, Pt = kt >>> 1; dt < Pt; ) {
          var Jt = 2 * (dt + 1) - 1, mt = V[Jt], T = Jt + 1, J = V[T];
          if (0 > c(mt, nt))
            T < kt && 0 > c(J, mt) ? (V[dt] = J, V[T] = nt, dt = T) : (V[dt] = mt, V[Jt] = nt, dt = Jt);
          else if (T < kt && 0 > c(J, nt))
            V[dt] = J, V[T] = nt, dt = T;
          else break t;
        }
      }
      return P;
    }
    function c(V, P) {
      var nt = V.sortIndex - P.sortIndex;
      return nt !== 0 ? nt : V.id - P.id;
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
    var g = [], y = [], x = 1, v = null, w = 3, C = !1, D = !1, B = !1, Q = !1, F = typeof setTimeout == "function" ? setTimeout : null, N = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function q(V) {
      for (var P = s(y); P !== null; ) {
        if (P.callback === null) r(y);
        else if (P.startTime <= V)
          r(y), P.sortIndex = P.expirationTime, i(g, P);
        else break;
        P = s(y);
      }
    }
    function H(V) {
      if (B = !1, q(V), !D)
        if (s(g) !== null)
          D = !0, I || (I = !0, tt());
        else {
          var P = s(y);
          P !== null && rt(H, P.startTime - V);
        }
    }
    var I = !1, lt = -1, ut = 5, Et = -1;
    function Nt() {
      return Q ? !0 : !(l.unstable_now() - Et < ut);
    }
    function Ht() {
      if (Q = !1, I) {
        var V = l.unstable_now();
        Et = V;
        var P = !0;
        try {
          t: {
            D = !1, B && (B = !1, N(lt), lt = -1), C = !0;
            var nt = w;
            try {
              e: {
                for (q(V), v = s(g); v !== null && !(v.expirationTime > V && Nt()); ) {
                  var dt = v.callback;
                  if (typeof dt == "function") {
                    v.callback = null, w = v.priorityLevel;
                    var kt = dt(
                      v.expirationTime <= V
                    );
                    if (V = l.unstable_now(), typeof kt == "function") {
                      v.callback = kt, q(V), P = !0;
                      break e;
                    }
                    v === s(g) && r(g), q(V);
                  } else r(g);
                  v = s(g);
                }
                if (v !== null) P = !0;
                else {
                  var Pt = s(y);
                  Pt !== null && rt(
                    H,
                    Pt.startTime - V
                  ), P = !1;
                }
              }
              break t;
            } finally {
              v = null, w = nt, C = !1;
            }
            P = void 0;
          }
        } finally {
          P ? tt() : I = !1;
        }
      }
    }
    var tt;
    if (typeof L == "function")
      tt = function() {
        L(Ht);
      };
    else if (typeof MessageChannel < "u") {
      var K = new MessageChannel(), vt = K.port2;
      K.port1.onmessage = Ht, tt = function() {
        vt.postMessage(null);
      };
    } else
      tt = function() {
        F(Ht, 0);
      };
    function rt(V, P) {
      lt = F(function() {
        V(l.unstable_now());
      }, P);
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
          var P = 3;
          break;
        default:
          P = w;
      }
      var nt = w;
      w = P;
      try {
        return V();
      } finally {
        w = nt;
      }
    }, l.unstable_requestPaint = function() {
      Q = !0;
    }, l.unstable_runWithPriority = function(V, P) {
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
        return P();
      } finally {
        w = nt;
      }
    }, l.unstable_scheduleCallback = function(V, P, nt) {
      var dt = l.unstable_now();
      switch (typeof nt == "object" && nt !== null ? (nt = nt.delay, nt = typeof nt == "number" && 0 < nt ? dt + nt : dt) : nt = dt, V) {
        case 1:
          var kt = -1;
          break;
        case 2:
          kt = 250;
          break;
        case 5:
          kt = 1073741823;
          break;
        case 4:
          kt = 1e4;
          break;
        default:
          kt = 5e3;
      }
      return kt = nt + kt, V = {
        id: x++,
        callback: P,
        priorityLevel: V,
        startTime: nt,
        expirationTime: kt,
        sortIndex: -1
      }, nt > dt ? (V.sortIndex = nt, i(y, V), s(g) === null && V === s(y) && (B ? (N(lt), lt = -1) : B = !0, rt(H, nt - dt))) : (V.sortIndex = kt, i(g, V), D || C || (D = !0, I || (I = !0, tt()))), V;
    }, l.unstable_shouldYield = Nt, l.unstable_wrapCallback = function(V) {
      var P = w;
      return function() {
        var nt = w;
        w = P;
        try {
          return V.apply(this, arguments);
        } finally {
          w = nt;
        }
      };
    };
  })(Ff)), Ff;
}
var Yg;
function Db() {
  return Yg || (Yg = 1, Yf.exports = Nb()), Yf.exports;
}
var Vf = { exports: {} }, Zn = {};
var Fg;
function Bb() {
  if (Fg) return Zn;
  Fg = 1;
  var l = Td();
  function i(x) {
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
        throw Error(i(522));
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
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: C == null ? null : C === h ? h : "" + C,
      children: x,
      containerInfo: v,
      implementation: w
    };
  }
  var g = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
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
      throw Error(i(299));
    return m(x, v, null, w);
  }, Zn.flushSync = function(x) {
    var v = g.T, w = r.p;
    try {
      if (g.T = null, r.p = 2, x) return x();
    } finally {
      g.T = v, r.p = w, r.d.f();
    }
  }, Zn.preconnect = function(x, v) {
    typeof x == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, r.d.C(x, v));
  }, Zn.prefetchDNS = function(x) {
    typeof x == "string" && r.d.D(x);
  }, Zn.preinit = function(x, v) {
    if (typeof x == "string" && v && typeof v.as == "string") {
      var w = v.as, C = y(w, v.crossOrigin), D = typeof v.integrity == "string" ? v.integrity : void 0, B = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      w === "style" ? r.d.S(
        x,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: C,
          integrity: D,
          fetchPriority: B
        }
      ) : w === "script" && r.d.X(x, {
        crossOrigin: C,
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
      var w = v.as, C = y(w, v.crossOrigin);
      r.d.L(x, w, {
        crossOrigin: C,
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
    return g.H.useFormState(x, v, w);
  }, Zn.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Zn.version = "19.3.1", Zn;
}
var Vg;
function Iv() {
  if (Vg) return Vf.exports;
  Vg = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Vf.exports = Bb(), Vf.exports;
}
var Qg;
function Ub() {
  if (Qg) return vo;
  Qg = 1;
  var l = Db(), i = Td(), s = Iv();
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
  function g(t) {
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
      var u = n.return;
      if (u === null) break;
      var o = u.alternate;
      if (o === null) {
        if (a = u.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (u.child === o.child) {
        for (o = u.child; o; ) {
          if (o === n) return g(u), t;
          if (o === a) return g(u), e;
          o = o.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = u, a = o;
      else {
        for (var f = !1, p = u.child; p; ) {
          if (p === n) {
            f = !0, n = u, a = o;
            break;
          }
          if (p === a) {
            f = !0, a = u, n = o;
            break;
          }
          p = p.sibling;
        }
        if (!f) {
          for (p = o.child; p; ) {
            if (p === n) {
              f = !0, n = o, a = u;
              break;
            }
            if (p === a) {
              f = !0, a = o, n = u;
              break;
            }
            p = p.sibling;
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
  function v(t, e, n, a, u, o) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, a, u, o) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        n,
        a,
        u,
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
  function C(t) {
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
  function Q(t) {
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
  function I(t, e, n) {
    for (var a = 0, u = t; u; u = n(u)) a++;
    u = 0;
    for (var o = e; o; o = n(o)) u++;
    for (; 0 < a - u; ) t = n(t), a--;
    for (; 0 < u - a; ) e = n(e), u--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var lt = Object.assign, ut = /* @__PURE__ */ Symbol.for("react.element"), Et = /* @__PURE__ */ Symbol.for("react.transitional.element"), Nt = /* @__PURE__ */ Symbol.for("react.portal"), Ht = /* @__PURE__ */ Symbol.for("react.fragment"), tt = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), vt = /* @__PURE__ */ Symbol.for("react.consumer"), rt = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), P = /* @__PURE__ */ Symbol.for("react.suspense"), nt = /* @__PURE__ */ Symbol.for("react.suspense_list"), dt = /* @__PURE__ */ Symbol.for("react.memo"), kt = /* @__PURE__ */ Symbol.for("react.lazy"), Pt = /* @__PURE__ */ Symbol.for("react.activity"), Jt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), mt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), J = /* @__PURE__ */ Symbol.for("react.recoverable"), R = Symbol.iterator;
  function st(t) {
    return t === null || typeof t != "object" ? null : (t = R && t[R] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var xt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function At(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === xt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Ht:
        return "Fragment";
      case K:
        return "Profiler";
      case tt:
        return "StrictMode";
      case P:
        return "Suspense";
      case nt:
        return "SuspenseList";
      case Pt:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Nt:
          return "Portal";
        case rt:
          return t.displayName || "Context";
        case vt:
          return (t._context.displayName || "Context") + ".Consumer";
        case V:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case dt:
          return e = t.displayName || null, e !== null ? e : At(t.type) || "Memo";
        case kt:
          e = t._payload, t = t._init;
          try {
            return At(t(e));
          } catch {
          }
      }
    return null;
  }
  var Bt = Array.isArray, it = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, St = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Me = {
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
  function Rt(t, e) {
    xn++, ot[xn] = t.current, t.current = e;
  }
  var Zt = ge(null), ne = ge(null), pe = ge(null), Fe = ge(null);
  function Ln(t, e) {
    switch (Rt(pe, e), Rt(ne, t), Rt(Zt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? Zm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = Zm(e), t = Km(e, t);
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
    he(Zt), Rt(Zt, t);
  }
  function Ve() {
    he(Zt), he(ne), he(pe);
  }
  function Nn(t) {
    var e = t.memoizedState;
    e !== null && (mu._currentValue = e.memoizedState, Rt(Fe, t)), e = Zt.current;
    var n = Km(e, t.type);
    e !== n && (Rt(ne, t), Rt(Zt, n));
  }
  function cn(t) {
    ne.current === t && (he(Zt), he(ne)), Fe.current === t && (he(Fe), mu._currentValue = Me);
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
                  var z = pt;
                }
                Reflect.construct(t, [], $);
              } else {
                try {
                  $.call();
                } catch (pt) {
                  z = pt;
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
                z = pt;
              }
              ($ = t()) && typeof $.catch == "function" && $.catch(function() {
              });
            }
          } catch (pt) {
            if (pt && z && typeof pt.stack == "string")
              return [pt.stack, z.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var o = a.DetermineComponentFrameRoot(), f = o[0], p = o[1];
      if (f && p) {
        var E = f.split(`
`), _ = p.split(`
`);
        for (u = a = 0; a < E.length && !E[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < _.length && !_[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === E.length || u === _.length)
          for (a = E.length - 1, u = _.length - 1; 1 <= a && 0 <= u && E[a] !== _[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (E[a] !== _[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || E[a] !== _[u]) {
                  var X = `
` + E[a].replace(" at new ", " at ");
                  return t.displayName && X.includes("<anonymous>") && (X = X.replace("<anonymous>", t.displayName)), X;
                }
              while (1 <= a && 0 <= u);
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
  var sa = Object.prototype.hasOwnProperty, ta = l.unstable_scheduleCallback, ea = l.unstable_cancelCallback, Aa = l.unstable_shouldYield, at = l.unstable_requestPaint, Ct = l.unstable_now, Ot = l.unstable_getCurrentPriorityLevel, ae = l.unstable_ImmediatePriority, we = l.unstable_UserBlockingPriority, ue = l.unstable_NormalPriority, $t = l.unstable_LowPriority, Xt = l.unstable_IdlePriority, jt = l.log, _e = l.unstable_setDisableYieldValue, $e = null, Pe = null;
  function Dn(t) {
    if (typeof jt == "function" && _e(t), Pe && typeof Pe.setStrictMode == "function")
      try {
        Pe.setStrictMode($e, t);
      } catch {
      }
  }
  var Ft = Math.clz32 ? Math.clz32 : tn, Mn = Math.log, Ie = Math.LN2;
  function tn(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (Mn(t) / Ie | 0) | 0;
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
    var u = 0, o = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var p = a & 134217727;
    return p !== 0 ? (a = p & ~o, a !== 0 ? u = Bn(a) : (f &= p, f !== 0 ? u = Bn(f) : n || (n = p & ~t, n !== 0 && (u = Bn(n))))) : (p = a & ~o, p !== 0 ? u = Bn(p) : f !== 0 ? u = Bn(f) : n || (n = a & ~t, n !== 0 && (u = Bn(n)))), u === 0 ? 0 : e !== 0 && e !== u && (e & o) === 0 && (o = u & -u, n = e & -e, o >= n || o === 32 && (n & 4194048) !== 0) ? e : u;
  }
  function wn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Ra(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var a = 31 - Ft(n), u = 1 << a;
        e |= t[a], n &= ~u;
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
  function $a() {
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
  function ml(t, e, n, a, u, o) {
    var f = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var p = t.entanglements, E = t.expirationTimes, _ = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var X = 31 - Ft(n), $ = 1 << X;
      p[X] = 0, E[X] = -1;
      var z = _[X];
      if (z !== null)
        for (_[X] = null, X = 0; X < z.length; X++) {
          var k = z[X];
          k !== null && (k.lane &= -536870913);
        }
      n &= ~$;
    }
    a !== 0 && se(t, a, 0), o !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= o & ~(f & ~e));
  }
  function se(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ft(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930;
  }
  function dn(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var a = 31 - Ft(n), u = 1 << a;
      u & e | t[a] & e && (t[a] |= e), n &= ~u;
    }
  }
  function Nl(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : Pa(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function Pa(t) {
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
  function gl() {
    var t = St.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : _g(t.type));
  }
  function vl(t, e) {
    var n = St.p;
    try {
      return St.p = t, e();
    } finally {
      St.p = n;
    }
  }
  var Xn = Math.random().toString(36).slice(2), b = "__reactFiber$" + Xn, S = "__reactProps$" + Xn, j = "__reactContainer$" + Xn, Y = "__reactEvents$" + Xn, M = "__reactListeners$" + Xn, G = "__reactHandles$" + Xn, Z = "__reactResources$" + Xn, et = "__reactMarker$" + Xn, ft = "__reactLoad$" + Xn;
  function ct(t) {
    delete t[b], delete t[S], delete t[M], delete t[G];
  }
  function ht(t) {
    var e;
    if (e = t[b]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[j] || n[b]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = fg(t); t !== null; ) {
            if (n = t[b]) return n;
            t = fg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function _t(t) {
    if (t = t[b] || t[j]) {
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
  function Ut(t) {
    var e = t[Z];
    return e || (e = t[Z] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Vt(t) {
    t[et] = !0;
  }
  function He(t) {
    t[ft] = void 0;
  }
  var Dt = /* @__PURE__ */ new Set(), nn = {};
  function Ee(t, e) {
    Qe(t, e), Qe(t + "Capture", e);
  }
  function Qe(t, e) {
    for (nn[t] = e, t = 0; t < e.length; t++)
      Dt.add(e[t]);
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
  function ke(t, e, n) {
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
      var u = a.get, o = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return u.call(this);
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
  var Ne = /[\n"\\]/g;
  function de(t) {
    return t.replace(
      Ne,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function ye(t, e, n, a, u, o, f, p) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? pl(t, Ae(t.value)) : pl(t, Ae(e)) : n != null ? pl(t, Ae(n)) : a != null && t.removeAttribute("value"), u == null && o != null && (t.defaultChecked = !!o), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? t.name = "" + Ae(p) : t.removeAttribute("name");
  }
  function Ke(t, e, n, a, u, o, f, p) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.type = o), e != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || e != null)) {
        Ze(t);
        return;
      }
      n = n != null ? "" + Ae(n) : "", e = e != null ? "" + Ae(e) : n, p || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = p ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), Ze(t);
  }
  function pl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Kn(t, e, n, a) {
    if (t = t.options, e) {
      e = {};
      for (var u = 0; u < n.length; u++)
        e["$" + n[u]] = !0;
      for (n = 0; n < t.length; n++)
        u = e.hasOwnProperty("$" + t[n].value), t[n].selected !== u && (t[n].selected = u), u && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Ae(n), e = null, u = 0; u < t.length; u++) {
        if (t[u].value === n) {
          t[u].selected = !0, a && (t[u].defaultSelected = !0);
          return;
        }
        e !== null || t[u].disabled || (e = t[u]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Ga(t, e, n) {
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
        if (Bt(a)) {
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
  function va(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(r(62));
    if (t = t.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Gt = !0);
      for (var u in e)
        a = e[u], e.hasOwnProperty(u) && n[u] !== a && (be(t, u, a), Gt = !0);
    } else
      for (var o in e)
        e.hasOwnProperty(o) && be(t, o, e[o]);
  }
  function za(t) {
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
  var pa = /* @__PURE__ */ new Map([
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
  ]), yl = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function un(t) {
    return yl.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ve() {
  }
  var ja = null;
  function Ya(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var on = null, gt = null;
  function Je(t) {
    var e = _t(t);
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
                var u = a[S] || null;
                if (!u) throw Error(r(90));
                ye(
                  a,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              a = n[e], a.form === t.form && It(a);
          }
          break t;
        case "textarea":
          Ga(t, n.value, n.defaultValue);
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
  var Xe = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Bl = !1;
  if (Xe)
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
  var Ul = null, Es = null, _o = null;
  function Yd() {
    if (_o) return _o;
    var t, e = Es, n = e.length, a, u = "value" in Ul ? Ul.value : Ul.textContent, o = u.length;
    for (t = 0; t < n && e[t] === u[t]; t++) ;
    var f = n - t;
    for (a = 1; a <= f && e[n - a] === u[o - a]; a++) ;
    return _o = u.slice(t, 1 < a ? 1 - a : void 0);
  }
  function No(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Do() {
    return !0;
  }
  function Fd() {
    return !1;
  }
  function ia(t) {
    function e(n, a, u, o, f) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var p in t)
        t.hasOwnProperty(p) && (n = t[p], this[p] = n ? n(o) : o[p]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Do : Fd, this.isPropagationStopped = Fd, this;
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
  }, Bo = ia(Ll), zu = lt({}, Ll, { view: 0, detail: 0 }), t1 = ia(zu), Ts, Ms, Cu, Uo = lt({}, zu, {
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
    getModifierState: Rs,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Cu && (Cu && t.type === "mousemove" ? (Ts = t.screenX - Cu.screenX, Ms = t.screenY - Cu.screenY) : Ms = Ts = 0, Cu = t), Ts);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Ms;
    }
  }), Vd = ia(Uo), e1 = lt({}, Uo, { dataTransfer: 0 }), n1 = ia(e1), a1 = lt({}, zu, { relatedTarget: 0 }), As = ia(a1), l1 = lt({}, Ll, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), i1 = ia(l1), u1 = lt({}, Ll, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), o1 = ia(u1), r1 = lt({}, Ll, { data: 0 }), Qd = ia(r1), s1 = {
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
  }, c1 = {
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
  }, f1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function d1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = f1[t]) ? !!e[t] : !1;
  }
  function Rs() {
    return d1;
  }
  var h1 = lt({}, zu, {
    key: function(t) {
      if (t.key) {
        var e = s1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = No(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? c1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rs,
    charCode: function(t) {
      return t.type === "keypress" ? No(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? No(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), m1 = ia(h1), g1 = lt({}, Uo, {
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
  }), Zd = ia(g1), v1 = lt({}, Ll, { submitter: 0 }), p1 = ia(v1), y1 = lt({}, zu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rs
  }), b1 = ia(y1), x1 = lt({}, Ll, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), w1 = ia(x1), S1 = lt({}, Uo, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), E1 = ia(S1), T1 = lt({}, Ll, {
    newState: 0,
    oldState: 0,
    source: 0
  }), M1 = ia(T1), A1 = [9, 13, 27, 32], zs = Xe && "CompositionEvent" in window, Ou = null;
  Xe && "documentMode" in document && (Ou = document.documentMode);
  var R1 = Xe && "TextEvent" in window && !Ou, Kd = Xe && (!zs || Ou && 8 < Ou && 11 >= Ou), Jd = " ", Wd = !1;
  function $d(t, e) {
    switch (t) {
      case "keyup":
        return A1.indexOf(e.keyCode) !== -1;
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
  function Pd(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Li = !1;
  function z1(t, e) {
    switch (t) {
      case "compositionend":
        return Pd(e);
      case "keypress":
        return e.which !== 32 ? null : (Wd = !0, Jd);
      case "textInput":
        return t = e.data, t === Jd && Wd ? null : t;
      default:
        return null;
    }
  }
  function C1(t, e) {
    if (Li)
      return t === "compositionend" || !zs && $d(t, e) ? (t = Yd(), _o = Es = Ul = null, Li = !1, t) : null;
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
        return Kd && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var O1 = {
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
  function Id(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!O1[t.type] : e === "textarea";
  }
  function th(t, e, n, a) {
    on ? gt ? gt.push(a) : gt = [a] : on = a, e = Lr(e, "onChange"), 0 < e.length && (n = new Bo(
      "onChange",
      "change",
      null,
      n,
      a
    ), t.push({ event: n, listeners: e }));
  }
  var _u = null, Nu = null;
  function _1(t) {
    Xm(t, 0);
  }
  function Lo(t) {
    var e = wt(t);
    if (It(e)) return t;
  }
  function eh(t, e) {
    if (t === "change") return e;
  }
  var nh = !1;
  if (Xe) {
    var Cs;
    if (Xe) {
      var Os = "oninput" in document;
      if (!Os) {
        var ah = document.createElement("div");
        ah.setAttribute("oninput", "return;"), Os = typeof ah.oninput == "function";
      }
      Cs = Os;
    } else Cs = !1;
    nh = Cs && (!document.documentMode || 9 < document.documentMode);
  }
  function lh() {
    _u && (_u.detachEvent("onpropertychange", ih), Nu = _u = null);
  }
  function ih(t) {
    if (t.propertyName === "value" && Lo(Nu)) {
      var e = [];
      th(
        e,
        Nu,
        t,
        Ya(t)
      ), Be(_1, e);
    }
  }
  function N1(t, e, n) {
    t === "focusin" ? (lh(), _u = e, Nu = n, _u.attachEvent("onpropertychange", ih)) : t === "focusout" && lh();
  }
  function D1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Lo(Nu);
  }
  function B1(t, e) {
    if (t === "click") return Lo(e);
  }
  function U1(t, e) {
    if (t === "input" || t === "change")
      return Lo(e);
  }
  function L1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var ya = typeof Object.is == "function" ? Object.is : L1;
  function Du(t, e) {
    if (ya(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!sa.call(e, u) || !ya(t[u], e[u]))
        return !1;
    }
    return !0;
  }
  function _s(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function uh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function oh(t, e) {
    var n = uh(t);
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
      n = uh(n);
    }
  }
  function rh(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? rh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function sh(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = _s(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = _s(t.document);
    }
    return e;
  }
  function Ns(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var H1 = Xe && "documentMode" in document && 11 >= document.documentMode, Hi = null, Ds = null, Bu = null, Bs = !1;
  function ch(t, e, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Bs || Hi == null || Hi !== _s(a) || (a = Hi, "selectionStart" in a && Ns(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Bu && Du(Bu, a) || (Bu = a, a = Lr(Ds, "onSelect"), 0 < a.length && (e = new Bo(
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
  var ki = {
    animationend: di("Animation", "AnimationEnd"),
    animationiteration: di("Animation", "AnimationIteration"),
    animationstart: di("Animation", "AnimationStart"),
    transitionrun: di("Transition", "TransitionRun"),
    transitionstart: di("Transition", "TransitionStart"),
    transitioncancel: di("Transition", "TransitionCancel"),
    transitionend: di("Transition", "TransitionEnd")
  }, Us = {}, fh = {};
  Xe && (fh = document.createElement("div").style, "AnimationEvent" in window || (delete ki.animationend.animation, delete ki.animationiteration.animation, delete ki.animationstart.animation), "TransitionEvent" in window || delete ki.transitionend.transition);
  function hi(t) {
    if (Us[t]) return Us[t];
    if (!ki[t]) return t;
    var e = ki[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in fh)
        return Us[t] = e[n];
    return t;
  }
  var dh = hi("animationend"), hh = hi("animationiteration"), mh = hi("animationstart"), k1 = hi("transitionrun"), q1 = hi("transitionstart"), G1 = hi("transitioncancel"), gh = hi("transitionend"), vh = /* @__PURE__ */ new Map(), Ls = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Ls.push("scrollEnd");
  function Fa(t, e) {
    vh.set(t, e), Ee(e, [t]);
  }
  var X1 = 0;
  function bl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ka.identifierPrefix;
    var n = X1++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function ph(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = lu;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = t[n[a]];
        if (u != null) {
          if (u === "none") return "none";
          e = e == null ? u : e + (" " + u);
        }
      }
    return e ?? t.default;
  }
  function xl(t, e) {
    return t = ph(t), e = ph(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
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
  }, Ca = [], qi = 0, Hs = 0;
  function ko() {
    for (var t = qi, e = Hs = qi = 0; e < t; ) {
      var n = Ca[e];
      Ca[e++] = null;
      var a = Ca[e];
      Ca[e++] = null;
      var u = Ca[e];
      Ca[e++] = null;
      var o = Ca[e];
      if (Ca[e++] = null, a !== null && u !== null) {
        var f = a.pending;
        f === null ? u.next = u : (u.next = f.next, f.next = u), a.pending = u;
      }
      o !== 0 && yh(n, u, o);
    }
  }
  function qo(t, e, n, a) {
    Ca[qi++] = t, Ca[qi++] = e, Ca[qi++] = n, Ca[qi++] = a, Hs |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function ks(t, e, n, a) {
    return qo(t, e, n, a), Go(t);
  }
  function mi(t, e) {
    return qo(t, null, null, e), Go(t);
  }
  function yh(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var u = !1, o = t.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (t = o.stateNode, t === null || t._visibility & 1 || (u = !0)), t = o, o = o.return;
    return t.tag === 3 ? (o = t.stateNode, u && e !== null && (u = 31 - Ft(n), t = o.hiddenUpdates, a = t[u], a === null ? t[u] = [e] : a.push(e), e.lane = n | 536870912), o) : null;
  }
  function Go(t) {
    if (50 < no)
      throw no = 0, Cr = null, Error(r(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Gi = {};
  function j1(t, e, n, a) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ca(t, e, n, a) {
    return new j1(t, e, n, a);
  }
  function qs(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function wl(t, e) {
    var n = t.alternate;
    return n === null ? (n = ca(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function bh(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Xo(t, e, n, a, u, o) {
    var f = 0;
    if (a = t, typeof a == "function") qs(a) && (f = 1);
    else if (typeof a == "string")
      f = vb(
        t,
        n,
        Zt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case Pt:
          return t = ca(31, n, e, u), t.elementType = Pt, t.lanes = o, t;
        case Ht:
          return gi(n.children, u, o, e);
        case tt:
          f = 8, u |= 24;
          break;
        case K:
          return t = ca(12, n, e, u | 2), t.elementType = K, t.lanes = o, t;
        case P:
          return t = ca(13, n, e, u), t.elementType = P, t.lanes = o, t;
        case nt:
          return t = ca(19, n, e, u), t.elementType = nt, t.lanes = o, t;
        case Jt:
        case T:
          return t = u | 32, t = ca(30, n, e, t), t.elementType = T, t.lanes = o, t.stateNode = {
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
              case kt:
                f = 16, a = null;
                break t;
            }
          f = 29, n = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = ca(f, n, e, u), e.elementType = t, e.type = a, e.lanes = o, e;
  }
  function gi(t, e, n, a) {
    return t = ca(7, t, a, e), t.lanes = n, t;
  }
  function Gs(t, e, n) {
    return t = ca(6, t, null, e), t.lanes = n, t;
  }
  function xh(t) {
    var e = ca(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Xs(t, e, n) {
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
  var wh = /* @__PURE__ */ new WeakMap();
  function Oa(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = wh.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: gn(e)
      }, wh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: gn(e)
    };
  }
  var Xi = [], ji = 0, jo = null, Uu = 0, _a = [], Na = 0, Hl = null, tl = 1, el = "";
  function Sl(t, e) {
    Xi[ji++] = Uu, Xi[ji++] = jo, jo = t, Uu = e;
  }
  function Sh(t, e, n) {
    _a[Na++] = tl, _a[Na++] = el, _a[Na++] = Hl, Hl = t;
    var a = tl;
    t = el;
    var u = 32 - Ft(a) - 1;
    a &= ~(1 << u), n += 1;
    var o = 32 - Ft(e) + u;
    if (30 < o) {
      var f = u - u % 5;
      o = (a & (1 << f) - 1).toString(32), a >>= f, u -= f, tl = 1 << 32 - Ft(e) + u | n << u | a, el = o + t;
    } else
      tl = 1 << o | n << u | a, el = t;
  }
  function Yo(t) {
    t.return !== null && (Sl(t, 1), Sh(t, 1, 0));
  }
  function js(t) {
    for (; t === jo; )
      jo = Xi[--ji], Xi[ji] = null, Uu = Xi[--ji], Xi[ji] = null;
    for (; t === Hl; )
      Hl = _a[--Na], _a[Na] = null, el = _a[--Na], _a[Na] = null, tl = _a[--Na], _a[Na] = null;
  }
  function Eh(t, e) {
    _a[Na++] = tl, _a[Na++] = el, _a[Na++] = Hl, tl = e.id, el = e.overflow, Hl = t;
  }
  var kn = null, je = null, ie = !1, kl = null, Da = !1, Ys = Error(r(519));
  function ql(t) {
    var e = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Lu(Oa(e, t)), Ys;
  }
  function Th(t) {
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
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || Vm(e.textContent, n) ? (a.popover != null && (re("beforetoggle", e), re("toggle", e)), a.onScroll != null && re("scroll", e), a.onScrollEnd != null && re("scrollend", e), a.onClick != null && (e.onclick = ve), e = !0) : e = !1, e || ql(t, !0);
  }
  function Fo(t) {
    for (kn = t.return; kn; )
      switch (kn.tag) {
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
          kn = kn.return;
      }
  }
  function Yi(t) {
    if (t !== kn) return !1;
    if (!ie) return Fo(t), ie = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || xf(t.type, t.memoizedProps)), n = !n), n && je && ql(t), Fo(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      je = cg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      je = cg(t);
    } else
      e === 27 ? (e = je, ei(t.type) ? (t = Cf, Cf = null, je = t) : je = e) : je = kn ? Ua(t.stateNode.nextSibling) : null;
    return !0;
  }
  function vi() {
    je = kn = null, ie = !1;
  }
  function Fs() {
    var t = kl;
    return t !== null && (ha === null ? ha = t : ha.push.apply(
      ha,
      t
    ), kl = null), t;
  }
  function Lu(t) {
    kl === null ? kl = [t] : kl.push(t);
  }
  var Vs = ge(null), pi = null, El = null;
  function Gl(t, e, n) {
    Rt(Vs, e._currentValue), e._currentValue = n;
  }
  function Tl(t) {
    t._currentValue = Vs.current, he(Vs);
  }
  function Vo(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function Qs(t, e, n, a) {
    var u = t.child;
    for (u !== null && (u.return = t); u !== null; ) {
      var o = u.dependencies;
      if (o !== null) {
        var f = u.child;
        o = o.firstContext;
        t: for (; o !== null; ) {
          var p = o;
          o = u;
          for (var E = 0; E < e.length; E++)
            if (p.context === e[E]) {
              o.lanes |= n, p = o.alternate, p !== null && (p.lanes |= n), Vo(
                o.return,
                n,
                t
              ), a || (f = null);
              break t;
            }
          o = p.next;
        }
      } else if (u.tag === 18) {
        if (f = u.return, f === null) throw Error(r(341));
        f.lanes |= n, o = f.alternate, o !== null && (o.lanes |= n), Vo(f, n, t), f = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= n, f = u.alternate, f !== null && (f.lanes |= n), Vo(
          u.return,
          n,
          t
        ), f = u.child, f = f !== null ? f.sibling : null) : f = u.child;
      if (f !== null) f.return = u;
      else
        for (f = u; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (u = f.sibling, u !== null) {
            u.return = f.return, f = u;
            break;
          }
          f = f.return;
        }
      u = f;
    }
  }
  function yi(t, e, n, a) {
    t = null;
    for (var u = e, o = !1; u !== null; ) {
      if (!o) {
        if ((u.flags & 524288) !== 0) o = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var f = u.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var p = u.type;
          ya(u.pendingProps.value, f.value) || (t !== null ? t.push(p) : t = [p]);
        }
      } else if (u === Fe.current) {
        if (f = u.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(mu) : t = [mu]);
      }
      u = u.return;
    }
    return t !== null && Qs(
      e,
      t,
      n,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Qo(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!ya(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function bi(t) {
    pi = t, El = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function jn(t) {
    return Mh(pi, t);
  }
  function Zo(t, e) {
    return pi === null && bi(t), Mh(t, e);
  }
  function Mh(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, El === null) {
      if (t === null) throw Error(r(308));
      El = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else El = El.next = e;
    return n;
  }
  var Y1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, F1 = l.unstable_scheduleCallback, V1 = l.unstable_NormalPriority, zn = {
    $$typeof: rt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Zs() {
    return {
      controller: new Y1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Hu(t) {
    t.refCount--, t.refCount === 0 && F1(V1, function() {
      t.controller.abort();
    });
  }
  function Ah(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var ku = null;
  function Q1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var qu = null, Ks = 0, xi = 0, Fi = null;
  function Z1(t, e) {
    if (qu === null) {
      var n = qu = [];
      Ks = 0, xi = ff(), Fi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Ks++, e.then(Rh, Rh), e;
  }
  function Rh() {
    if (--Ks === 0 && (ku = null, qu !== null)) {
      Fi !== null && (Fi.status = "fulfilled");
      var t = qu;
      qu = null, xi = 0, Fi = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function K1(t, e) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var u = 0; u < n.length; u++) (0, n[u])(e);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), a;
  }
  var zh = it.S;
  it.S = function(t, e) {
    if (xm = Ct(), typeof e == "object" && e !== null && typeof e.then == "function" && Z1(t, e), ku !== null)
      for (var n = ru; n !== null; )
        Ah(n, ku), n = n.next;
    if (n = t.types, n !== null) {
      for (var a = ru; a !== null; )
        Ah(a, n), a = a.next;
      if (xi !== 0) {
        a = ku, a === null && (a = ku = []);
        for (var u = 0; u < n.length; u++) {
          var o = n[u];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    zh !== null && zh(t, e);
  };
  var wi = ge(null);
  function Js() {
    var t = wi.current;
    return t !== null ? t : qe.pooledCache;
  }
  function Ko(t, e) {
    e === null ? Rt(wi, wi.current) : Rt(wi, e.pool);
  }
  function Ch() {
    var t = Js();
    return t === null ? null : { parent: zn._currentValue, pool: t };
  }
  var Vi = Error(r(460)), Ws = Error(r(474)), Jo = Error(r(542)), Wo = { then: function() {
  } };
  function Oh(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function _h(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(ve, ve), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Dh(t), t === void 0 && !("reason" in e) ? Error(r(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ve, ve);
        else {
          if (t = qe, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var u = e;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var u = e;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, Dh(t), t;
        }
        throw Ei = e, Vi;
    }
  }
  function Si(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ei = n, Vi) : n;
    }
  }
  var Ei = null;
  function Nh() {
    if (Ei === null) throw Error(r(459));
    var t = Ei;
    return Ei = null, t;
  }
  function Dh(t) {
    if (t === Vi || t === Jo)
      throw Error(r(483));
  }
  var Qi = null, Gu = 0;
  function $o(t) {
    var e = Gu;
    return Gu += 1, Qi === null && (Qi = []), _h(Qi, t, e);
  }
  function Xl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Po(t, e) {
    throw e.$$typeof === ut ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Bh(t) {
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
    function u(O, A) {
      return O = wl(O, A), O.index = 0, O.sibling = null, O;
    }
    function o(O, A, U) {
      return O.index = U, t ? (U = O.alternate, U !== null ? (U = U.index, U < A ? (O.flags |= 2, A) : U) : (O.flags |= 134217730, A)) : (O.flags |= 1048576, A);
    }
    function f(O) {
      return t && O.alternate === null && (O.flags |= 134217730), O;
    }
    function p(O, A, U, W) {
      return A === null || A.tag !== 6 ? (A = Gs(U, O.mode, W), A.return = O, A) : (A = u(A, U), A.return = O, A);
    }
    function E(O, A, U, W) {
      var Tt = U.type;
      return Tt === Ht ? (O = X(
        O,
        A,
        U.props.children,
        W,
        U.key
      ), Xl(O, U), O) : A !== null && (A.elementType === Tt || typeof Tt == "object" && Tt !== null && Tt.$$typeof === kt && Si(Tt) === A.type) ? (A = u(A, U.props), Xl(A, U), A.return = O, A) : (A = Xo(
        U.type,
        U.key,
        U.props,
        null,
        O.mode,
        W
      ), Xl(A, U), A.return = O, A);
    }
    function _(O, A, U, W) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== U.containerInfo || A.stateNode.implementation !== U.implementation ? (A = Xs(U, O.mode, W), A.return = O, A) : (A = u(A, U.children || []), A.return = O, A);
    }
    function X(O, A, U, W, Tt) {
      return A === null || A.tag !== 7 ? (A = gi(
        U,
        O.mode,
        W,
        Tt
      ), A.return = O, A) : (A = u(A, U), A.return = O, A);
    }
    function $(O, A, U) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Gs(
          "" + A,
          O.mode,
          U
        ), A.return = O, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Et:
            return U = Xo(
              A.type,
              A.key,
              A.props,
              null,
              O.mode,
              U
            ), Xl(U, A), U.return = O, U;
          case Nt:
            return A = Xs(
              A,
              O.mode,
              U
            ), A.return = O, A;
          case kt:
            return A = Si(A), $(O, A, U);
        }
        if (Bt(A) || st(A))
          return A = gi(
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
        Po(O, A);
      }
      return null;
    }
    function z(O, A, U, W) {
      var Tt = A !== null ? A.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return Tt !== null ? null : p(O, A, "" + U, W);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Et:
            return U.key === Tt ? E(O, A, U, W) : null;
          case Nt:
            return U.key === Tt ? _(O, A, U, W) : null;
          case kt:
            return U = Si(U), z(O, A, U, W);
        }
        if (Bt(U) || st(U))
          return Tt !== null ? null : X(O, A, U, W, null);
        if (typeof U.then == "function")
          return z(
            O,
            A,
            $o(U),
            W
          );
        if (U.$$typeof === rt)
          return z(
            O,
            A,
            Zo(O, U),
            W
          );
        Po(O, U);
      }
      return null;
    }
    function k(O, A, U, W, Tt) {
      if (typeof W == "string" && W !== "" || typeof W == "number" || typeof W == "bigint")
        return O = O.get(U) || null, p(A, O, "" + W, Tt);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case Et:
            return O = O.get(
              W.key === null ? U : W.key
            ) || null, E(A, O, W, Tt);
          case Nt:
            return O = O.get(
              W.key === null ? U : W.key
            ) || null, _(A, O, W, Tt);
          case kt:
            return W = Si(W), k(
              O,
              A,
              U,
              W,
              Tt
            );
        }
        if (Bt(W) || st(W))
          return O = O.get(U) || null, X(A, O, W, Tt, null);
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
        Po(A, W);
      }
      return null;
    }
    function pt(O, A, U, W) {
      for (var Tt = null, fe = null, Lt = A, Qt = A = 0, _n = null; Lt !== null && Qt < U.length; Qt++) {
        Lt.index > Qt ? (_n = Lt, Lt = null) : _n = Lt.sibling;
        var me = z(
          O,
          Lt,
          U[Qt],
          W
        );
        if (me === null) {
          Lt === null && (Lt = _n);
          break;
        }
        t && Lt && me.alternate === null && e(O, Lt), A = o(me, A, Qt), fe === null ? Tt = me : fe.sibling = me, fe = me, Lt = _n;
      }
      if (Qt === U.length)
        return n(O, Lt), ie && Sl(O, Qt), Tt;
      if (Lt === null) {
        for (; Qt < U.length; Qt++)
          Lt = $(O, U[Qt], W), Lt !== null && (A = o(
            Lt,
            A,
            Qt
          ), fe === null ? Tt = Lt : fe.sibling = Lt, fe = Lt);
        return ie && Sl(O, Qt), Tt;
      }
      for (Lt = a(Lt); Qt < U.length; Qt++)
        _n = k(
          Lt,
          O,
          Qt,
          U[Qt],
          W
        ), _n !== null && (t && (me = _n.alternate, me !== null && Lt.delete(me.key === null ? Qt : me.key)), A = o(
          _n,
          A,
          Qt
        ), fe === null ? Tt = _n : fe.sibling = _n, fe = _n);
      return t && Lt.forEach(function(ui) {
        return e(O, ui);
      }), ie && Sl(O, Qt), Tt;
    }
    function zt(O, A, U, W) {
      if (U == null) throw Error(r(151));
      for (var Tt = null, fe = null, Lt = A, Qt = A = 0, _n = null, me = U.next(); Lt !== null && !me.done; Qt++, me = U.next()) {
        Lt.index > Qt ? (_n = Lt, Lt = null) : _n = Lt.sibling;
        var ui = z(O, Lt, me.value, W);
        if (ui === null) {
          Lt === null && (Lt = _n);
          break;
        }
        t && Lt && ui.alternate === null && e(O, Lt), A = o(ui, A, Qt), fe === null ? Tt = ui : fe.sibling = ui, fe = ui, Lt = _n;
      }
      if (me.done)
        return n(O, Lt), ie && Sl(O, Qt), Tt;
      if (Lt === null) {
        for (; !me.done; Qt++, me = U.next())
          me = $(O, me.value, W), me !== null && (A = o(me, A, Qt), fe === null ? Tt = me : fe.sibling = me, fe = me);
        return ie && Sl(O, Qt), Tt;
      }
      for (Lt = a(Lt); !me.done; Qt++, me = U.next())
        me = k(Lt, O, Qt, me.value, W), me !== null && (t && (_n = me.alternate, _n !== null && Lt.delete(
          _n.key === null ? Qt : _n.key
        )), A = o(me, A, Qt), fe === null ? Tt = me : fe.sibling = me, fe = me);
      return t && Lt.forEach(function(zb) {
        return e(O, zb);
      }), ie && Sl(O, Qt), Tt;
    }
    function ee(O, A, U, W) {
      if (typeof U == "object" && U !== null && U.type === Ht && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case Et:
            t: {
              for (var Tt = U.key; A !== null; ) {
                if (A.key === Tt) {
                  if (Tt = U.type, Tt === Ht) {
                    if (A.tag === 7) {
                      n(
                        O,
                        A.sibling
                      ), W = u(
                        A,
                        U.props.children
                      ), Xl(W, U), W.return = O, O = W;
                      break t;
                    }
                  } else if (A.elementType === Tt || typeof Tt == "object" && Tt !== null && Tt.$$typeof === kt && Si(Tt) === A.type) {
                    n(
                      O,
                      A.sibling
                    ), W = u(A, U.props), Xl(W, U), W.return = O, O = W;
                    break t;
                  }
                  n(O, A);
                  break;
                } else e(O, A);
                A = A.sibling;
              }
              U.type === Ht ? (W = gi(
                U.props.children,
                O.mode,
                W,
                U.key
              ), Xl(W, U), W.return = O, O = W) : (W = Xo(
                U.type,
                U.key,
                U.props,
                null,
                O.mode,
                W
              ), Xl(W, U), W.return = O, O = W);
            }
            return f(O);
          case Nt:
            t: {
              for (Tt = U.key; A !== null; ) {
                if (A.key === Tt)
                  if (A.tag === 4 && A.stateNode.containerInfo === U.containerInfo && A.stateNode.implementation === U.implementation) {
                    n(
                      O,
                      A.sibling
                    ), W = u(A, U.children || []), W.return = O, O = W;
                    break t;
                  } else {
                    n(O, A);
                    break;
                  }
                else e(O, A);
                A = A.sibling;
              }
              W = Xs(U, O.mode, W), W.return = O, O = W;
            }
            return f(O);
          case kt:
            return U = Si(U), ee(
              O,
              A,
              U,
              W
            );
        }
        if (Bt(U))
          return pt(
            O,
            A,
            U,
            W
          );
        if (st(U)) {
          if (Tt = st(U), typeof Tt != "function") throw Error(r(150));
          return U = Tt.call(U), zt(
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
        Po(O, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, A !== null && A.tag === 6 ? (n(O, A.sibling), W = u(A, U), W.return = O, O = W) : (n(O, A), W = Gs(U, O.mode, W), W.return = O, O = W), f(O)) : n(O, A);
    }
    return function(O, A, U, W) {
      try {
        Gu = 0;
        var Tt = ee(
          O,
          A,
          U,
          W
        );
        return Qi = null, Tt;
      } catch (Lt) {
        if (Lt === Vi || Lt === Jo) throw Lt;
        var fe = ca(29, Lt, null, O.mode);
        return fe.lanes = W, fe.return = O, fe;
      }
    };
  }
  var Ti = Bh(!0), Uh = Bh(!1), jl = !1;
  function $s(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Ps(t, e) {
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
      var u = a.pending;
      return u === null ? e.next = e : (e.next = u.next, u.next = e), a.pending = e, e = Go(t), yh(t, null, n), e;
    }
    return qo(t, a, e, n), Go(t);
  }
  function Xu(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, dn(t, n);
    }
  }
  function Is(t, e) {
    var n = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var u = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          o === null ? u = o = f : o = o.next = f, n = n.next;
        } while (n !== null);
        o === null ? u = o = e : o = o.next = e;
      } else u = o = e;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var tc = !1;
  function ju() {
    if (tc) {
      var t = Fi;
      if (t !== null) throw t;
    }
  }
  function Yu(t, e, n, a) {
    tc = !1;
    var u = t.updateQueue;
    jl = !1;
    var o = u.firstBaseUpdate, f = u.lastBaseUpdate, p = u.shared.pending;
    if (p !== null) {
      u.shared.pending = null;
      var E = p, _ = E.next;
      E.next = null, f === null ? o = _ : f.next = _, f = E;
      var X = t.alternate;
      X !== null && (X = X.updateQueue, p = X.lastBaseUpdate, p !== f && (p === null ? X.firstBaseUpdate = _ : p.next = _, X.lastBaseUpdate = E));
    }
    if (o !== null) {
      var $ = u.baseState;
      f = 0, X = _ = E = null, p = o;
      do {
        var z = p.lane & -536870913, k = z !== p.lane;
        if (k ? (ce & z) === z : (a & z) === z) {
          z !== 0 && z === xi && (tc = !0), X !== null && (X = X.next = {
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: null,
            next: null
          });
          t: {
            var pt = t, zt = p;
            z = e;
            var ee = n;
            switch (zt.tag) {
              case 1:
                if (pt = zt.payload, typeof pt == "function") {
                  $ = pt.call(ee, $, z);
                  break t;
                }
                $ = pt;
                break t;
              case 3:
                pt.flags = pt.flags & -65537 | 128;
              case 0:
                if (pt = zt.payload, z = typeof pt == "function" ? pt.call(ee, $, z) : pt, z == null) break t;
                $ = lt({}, $, z);
                break t;
              case 2:
                jl = !0;
            }
          }
          z = p.callback, z !== null && (t.flags |= 64, k && (t.flags |= 8192), k = u.callbacks, k === null ? u.callbacks = [z] : k.push(z));
        } else
          k = {
            lane: z,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          }, X === null ? (_ = X = k, E = $) : X = X.next = k, f |= z;
        if (p = p.next, p === null) {
          if (p = u.shared.pending, p === null)
            break;
          k = p, p = k.next, k.next = null, u.lastBaseUpdate = k, u.shared.pending = null;
        }
      } while (!0);
      X === null && (E = $), u.baseState = E, u.firstBaseUpdate = _, u.lastBaseUpdate = X, o === null && (u.shared.lanes = 0), $l |= f, t.lanes = f, t.memoizedState = $;
    }
  }
  function Lh(t, e) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(e);
  }
  function Hh(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Lh(n[t], e);
  }
  var Vl = ge(null), Io = ge(0);
  function kh(t, e) {
    t = Cl, Rt(Io, t), Rt(Vl, e), Cl = t | e.baseLanes;
  }
  function ec() {
    Rt(Io, Cl), Rt(Vl, Vl.current);
  }
  function nc() {
    Cl = Io.current, he(Vl), he(Io);
  }
  var Yn = ge(null), Wn = null;
  function Ql(t) {
    var e = t.alternate;
    Rt(Fn, Fn.current & 1), Rt(Yn, t), Wn === null && (e === null || Vl.current !== null || e.memoizedState !== null) && (Wn = t);
  }
  function ac(t) {
    Rt(Fn, Fn.current), Rt(Yn, t), Wn === null && (Wn = t);
  }
  function qh(t) {
    t.tag === 22 ? (Rt(Fn, Fn.current), Rt(Yn, t), Wn === null && (Wn = t)) : Zl();
  }
  function Zl() {
    Rt(Fn, Fn.current), Rt(Yn, Yn.current);
  }
  function ba(t) {
    he(Yn), Wn === t && (Wn = null), he(Fn);
  }
  var Fn = ge(0);
  function Fu(t, e) {
    Rt(Yn, Yn.current), Rt(Fn, e);
  }
  function lc(t) {
    he(Fn), he(Yn), Wn === t && (Wn = null);
  }
  function tr(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Rf(n) || zf(n)))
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
  var Ml = 0, te = null, Ue = null, Cn = null, er = !1, Zi = !1, Mi = !1, nr = 0, Vu = 0, Ki = null, J1 = 0;
  function yn() {
    throw Error(r(321));
  }
  function ic(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!ya(t[n], e[n])) return !1;
    return !0;
  }
  function uc(t, e, n, a, u, o) {
    return Ml = o, te = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, it.H = t === null || t.memoizedState === null ? S0 : E0, Mi = !1, o = n(a, u), Mi = !1, Zi && (o = Xh(
      e,
      n,
      a,
      u
    )), Gh(t), o;
  }
  function Gh(t) {
    it.H = sr;
    var e = Ue !== null && Ue.next !== null;
    if (Ml = 0, Cn = Ue = te = null, er = !1, Vu = 0, Ki = null, e) throw Error(r(300));
    t === null || On || (t = t.dependencies, t !== null && Qo(t) && (On = !0));
  }
  function Xh(t, e, n, a) {
    te = t;
    var u = 0;
    do {
      if (Zi && (Ki = null), Vu = 0, Zi = !1, 25 <= u) throw Error(r(301));
      if (u += 1, Cn = Ue = null, t.updateQueue != null) {
        var o = t.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      it.H = ay, o = e(n, a);
    } while (Zi);
    return o;
  }
  function W1() {
    var t = it.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Qu(e) : e, t = t.useState()[0], (Ue !== null ? Ue.memoizedState : null) !== t && (te.flags |= 1024), e;
  }
  function oc() {
    var t = nr !== 0;
    return nr = 0, t;
  }
  function rc(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function sc(t) {
    if (er) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      er = !1;
    }
    Ml = 0, Cn = Ue = te = null, Zi = !1, Vu = nr = 0, Ki = null;
  }
  function ua() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Cn === null ? te.memoizedState = Cn = t : Cn = Cn.next = t, Cn;
  }
  function En() {
    if (Ue === null) {
      var t = te.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Ue.next;
    var e = Cn === null ? te.memoizedState : Cn.next;
    if (e !== null)
      Cn = e, Ue = t;
    else {
      if (t === null)
        throw te.alternate === null ? Error(r(467)) : Error(r(310));
      Ue = t, t = {
        memoizedState: Ue.memoizedState,
        baseState: Ue.baseState,
        baseQueue: Ue.baseQueue,
        queue: Ue.queue,
        next: null
      }, Cn === null ? te.memoizedState = Cn = t : Cn = Cn.next = t;
    }
    return Cn;
  }
  function ar() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Qu(t) {
    var e = Vu;
    return Vu += 1, Ki === null && (Ki = []), t = _h(Ki, t, e), e = te, (Cn === null ? e.memoizedState : Cn.next) === null && (e = e.alternate, it.H = e === null || e.memoizedState === null ? S0 : E0), t;
  }
  function lr(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Qu(t);
      if (t.$$typeof === J) return;
      if (t.$$typeof === rt) return jn(t);
    }
    throw Error(r(438, String(t)));
  }
  function cc(t) {
    var e = null, n = te.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var a = te.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = ar(), te.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++)
        n[a] = mt;
    return e.index++, n;
  }
  function Al(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ir(t) {
    var e = En();
    return fc(e, Ue, t);
  }
  function fc(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var u = t.baseQueue, o = a.pending;
    if (o !== null) {
      if (u !== null) {
        var f = u.next;
        u.next = o.next, o.next = f;
      }
      e.baseQueue = u = o, a.pending = null;
    }
    if (o = t.baseState, u === null) t.memoizedState = o;
    else {
      e = u.next;
      var p = f = null, E = null, _ = e, X = !1;
      do {
        var $ = _.lane & -536870913;
        if ($ !== _.lane ? (ce & $) === $ : (Ml & $) === $) {
          var z = _.revertLane;
          if (z === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: _.action,
              hasEagerState: _.hasEagerState,
              eagerState: _.eagerState,
              next: null
            }), $ === xi && (X = !0);
          else if ((Ml & z) === z) {
            _ = _.next, z === xi && (X = !0);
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
            }, E === null ? (p = E = $, f = o) : E = E.next = $, te.lanes |= z, $l |= z;
          $ = _.action, Mi && n(o, $), o = _.hasEagerState ? _.eagerState : n(o, $);
        } else
          z = {
            lane: $,
            revertLane: _.revertLane,
            gesture: _.gesture,
            action: _.action,
            hasEagerState: _.hasEagerState,
            eagerState: _.eagerState,
            next: null
          }, E === null ? (p = E = z, f = o) : E = E.next = z, te.lanes |= $, $l |= $;
        _ = _.next;
      } while (_ !== null && _ !== e);
      if (E === null ? f = o : E.next = p, !ya(o, t.memoizedState) && (On = !0, X && (n = Fi, n !== null)))
        throw n;
      t.memoizedState = o, t.baseState = f, t.baseQueue = E, a.lastRenderedState = o;
    }
    return u === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function dc(t) {
    var e = En(), n = e.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch, u = n.pending, o = e.memoizedState;
    if (u !== null) {
      n.pending = null;
      var f = u = u.next;
      do
        o = t(o, f.action), f = f.next;
      while (f !== u);
      ya(o, e.memoizedState) || (On = !0), e.memoizedState = o, e.baseQueue === null && (e.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function jh(t, e, n) {
    var a = te, u = En(), o = ie;
    if (o) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = e();
    var f = !ya(
      (Ue || u).memoizedState,
      n
    );
    if (f && (u.memoizedState = n, On = !0), u = u.queue, gc(Vh.bind(null, a, u, t), [
      t
    ]), t = u.getSnapshot !== e || f || Cn !== null && (Cn.memoizedState.tag & 1) !== 0, Ji(
      t ? 9 : 8,
      { destroy: void 0 },
      Fh.bind(null, a, u, n, e),
      null
    ), t) {
      if (a.flags |= 2048, qe === null) throw Error(r(349));
      o || (Ml & 127) !== 0 || Yh(a, e, n);
    }
    return n;
  }
  function Yh(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = te.updateQueue, e === null ? (e = ar(), te.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function Fh(t, e, n, a) {
    e.value = n, e.getSnapshot = a, Qh(e) && Zh(t);
  }
  function Vh(t, e, n) {
    return n(function() {
      Qh(e) && Zh(t);
    });
  }
  function Qh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !ya(t, n);
    } catch {
      return !0;
    }
  }
  function Zh(t) {
    var e = mi(t, 2);
    e !== null && ma(e, t, 2);
  }
  function hc(t) {
    var e = ua();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), Mi) {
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
      lastRenderedReducer: Al,
      lastRenderedState: t
    }, e;
  }
  function Kh(t, e, n, a) {
    return t.baseState = n, fc(
      t,
      Ue,
      typeof a == "function" ? a : Al
    );
  }
  function $1(t, e, n, a, u) {
    if (rr(t)) throw Error(r(485));
    if (t = e.action, t !== null) {
      var o = {
        payload: u,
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
      it.T !== null ? n(!0) : o.isTransition = !1, a(o), n = e.pending, n === null ? (o.next = e.pending = o, Jh(e, o)) : (o.next = n.next, e.pending = n.next = o);
    }
  }
  function Jh(t, e) {
    var n = e.action, a = e.payload, u = t.state;
    if (e.isTransition) {
      var o = it.T, f = {};
      f.types = o !== null ? o.types : null, it.T = f;
      try {
        var p = n(u, a), E = it.S;
        E !== null && E(f, p), Wh(t, e, p);
      } catch (_) {
        mc(t, e, _);
      } finally {
        o !== null && f.types !== null && (o.types = f.types), it.T = o;
      }
    } else
      try {
        o = n(u, a), Wh(t, e, o);
      } catch (_) {
        mc(t, e, _);
      }
  }
  function Wh(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        $h(t, e, a);
      },
      function(a) {
        return mc(t, e, a);
      }
    ) : $h(t, e, n);
  }
  function $h(t, e, n) {
    e.status = "fulfilled", e.value = n, Ph(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Jh(t, n)));
  }
  function mc(t, e, n) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = n, Ph(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Ph(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Ih(t, e) {
    return e;
  }
  function t0(t, e) {
    if (ie) {
      var n = qe.formState;
      if (n !== null) {
        t: {
          var a = te;
          if (ie) {
            if (je) {
              e: {
                for (var u = je, o = Da; u.nodeType !== 8; ) {
                  if (!o) {
                    u = null;
                    break e;
                  }
                  if (u = Ua(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break e;
                  }
                }
                o = u.data, u = o === "F!" || o === "F" ? u : null;
              }
              if (u) {
                je = Ua(
                  u.nextSibling
                ), a = u.data === "F!";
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
      lastRenderedReducer: Ih,
      lastRenderedState: e
    }, n.queue = a, n = b0.bind(
      null,
      te,
      a
    ), a.dispatch = n, a = hc(!1), o = xc.bind(
      null,
      te,
      !1,
      a.queue
    ), a = ua(), u = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = u, n = $1.bind(
      null,
      te,
      u,
      o,
      n
    ), u.dispatch = n, a.memoizedState = t, [e, n, !1];
  }
  function e0(t) {
    var e = En();
    return n0(e, Ue, t);
  }
  function n0(t, e, n) {
    if (e = fc(
      t,
      e,
      Ih
    )[0], t = ir(Al)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Qu(e);
      } catch (f) {
        throw f === Vi ? Jo : f;
      }
    else a = e;
    e = En();
    var u = e.queue, o = u.dispatch;
    return n !== e.memoizedState && (te.flags |= 2048, Ji(
      9,
      { destroy: void 0 },
      P1.bind(null, u, n),
      null
    )), [a, o, t];
  }
  function P1(t, e) {
    t.action = e;
  }
  function a0(t) {
    var e = En(), n = Ue;
    if (n !== null)
      return n0(e, n, t);
    En(), e = e.memoizedState, n = En();
    var a = n.queue.dispatch;
    return n.memoizedState = t, [e, a, !1];
  }
  function Ji(t, e, n, a) {
    return t = { tag: t, create: n, deps: a, inst: e, next: null }, e = te.updateQueue, e === null && (e = ar(), te.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (a = n.next, n.next = t, t.next = a, e.lastEffect = t), t;
  }
  function l0() {
    return En().memoizedState;
  }
  function ur(t, e, n, a) {
    var u = ua();
    te.flags |= t, u.memoizedState = Ji(
      1 | e,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function or(t, e, n, a) {
    var u = En();
    a = a === void 0 ? null : a;
    var o = u.memoizedState.inst;
    Ue !== null && a !== null && ic(a, Ue.memoizedState.deps) ? u.memoizedState = Ji(e, o, n, a) : (te.flags |= t, u.memoizedState = Ji(
      1 | e,
      o,
      n,
      a
    ));
  }
  function i0(t, e) {
    ur(8390656, 8, t, e);
  }
  function gc(t, e) {
    or(2048, 8, t, e);
  }
  function I1(t) {
    te.flags |= 4;
    var e = te.updateQueue;
    if (e === null)
      e = ar(), te.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function u0(t) {
    var e = En().memoizedState;
    return I1({ ref: e, nextImpl: t }), function() {
      if ((Se & 2) !== 0) throw Error(r(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function o0(t, e) {
    return or(4, 2, t, e);
  }
  function r0(t, e) {
    return or(4, 4, t, e);
  }
  function s0(t, e) {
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
  function c0(t, e, n) {
    n = n != null ? n.concat([t]) : null, or(4, 4, s0.bind(null, e, t), n);
  }
  function vc() {
  }
  function f0(t, e) {
    var n = En();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && ic(e, a[1]) ? a[0] : (n.memoizedState = [t, e], t);
  }
  function d0(t, e) {
    var n = En();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && ic(e, a[1]))
      return a[0];
    if (a = t(), Mi) {
      Dn(!0);
      try {
        t();
      } finally {
        Dn(!1);
      }
    }
    return n.memoizedState = [a, e], a;
  }
  function pc(t, e, n) {
    return n === void 0 || (Ml & 1073741824) !== 0 && (ce & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Sm(), te.lanes |= t, $l |= t, n);
  }
  function h0(t, e, n, a) {
    return ya(n, e) ? n : Vl.current !== null ? (t = pc(t, n, a), ya(t, e) || (On = !0), t) : (Ml & 106) === 0 || (Ml & 1073741824) !== 0 && (ce & 261930) === 0 ? (On = !0, t.memoizedState = n) : (t = Sm(), te.lanes |= t, $l |= t, e);
  }
  function m0(t, e, n, a, u) {
    var o = St.p;
    St.p = o !== 0 && 8 > o ? o : 8;
    var f = it.T, p = {};
    p.types = f !== null ? f.types : null, it.T = p, xc(t, !1, e, n);
    try {
      var E = u(), _ = it.S;
      if (_ !== null && _(p, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var X = K1(
          E,
          a
        );
        Zu(
          t,
          e,
          X,
          Ea(t)
        );
      } else
        Zu(
          t,
          e,
          a,
          Ea(t)
        );
    } catch ($) {
      Zu(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: $ },
        Ea()
      );
    } finally {
      St.p = o, f !== null && p.types !== null && (f.types = p.types), it.T = f;
    }
  }
  function ty() {
  }
  function yc(t, e, n, a) {
    if (t.tag !== 5) throw Error(r(476));
    var u = g0(t).queue;
    m0(
      t,
      u,
      e,
      Me,
      n === null ? ty : function() {
        return v0(t), n(a);
      }
    );
  }
  function g0(t) {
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
        lastRenderedReducer: Al,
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
        lastRenderedReducer: Al,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function v0(t) {
    var e = g0(t);
    e.next === null && (e = t.alternate.memoizedState), Zu(
      t,
      e.next.queue,
      {},
      Ea()
    );
  }
  function bc() {
    return jn(mu);
  }
  function p0() {
    return En().memoizedState;
  }
  function y0() {
    return En().memoizedState;
  }
  function ey(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Ea();
          t = Yl(n);
          var a = Fl(e, t, n);
          a !== null && (ma(a, e, n), Xu(a, e, n)), e = { cache: Zs() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function ny(t, e, n) {
    var a = Ea();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, rr(t) ? x0(e, n) : (n = ks(t, e, n, a), n !== null && (ma(n, t, a), w0(n, e, a)));
  }
  function b0(t, e, n) {
    var a = Ea();
    Zu(t, e, n, a);
  }
  function Zu(t, e, n, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (rr(t)) x0(e, u);
    else {
      var o = t.alternate;
      if (t.lanes === 0 && (o === null || o.lanes === 0) && (o = e.lastRenderedReducer, o !== null))
        try {
          var f = e.lastRenderedState, p = o(f, n);
          if (u.hasEagerState = !0, u.eagerState = p, ya(p, f))
            return qo(t, e, u, 0), qe === null && ko(), !1;
        } catch {
        }
      if (n = ks(t, e, u, a), n !== null)
        return ma(n, t, a), w0(n, e, a), !0;
    }
    return !1;
  }
  function xc(t, e, n, a) {
    if (a = {
      lane: 2,
      revertLane: ff(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, rr(t)) {
      if (e) throw Error(r(479));
    } else
      e = ks(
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
  function x0(t, e) {
    Zi = er = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function w0(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, dn(t, n);
    }
  }
  var sr = {
    readContext: jn,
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
  }, S0 = {
    readContext: jn,
    use: lr,
    useCallback: function(t, e) {
      return ua().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: jn,
    useEffect: i0,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, ur(
        4194308,
        4,
        s0.bind(null, e, t),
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
      if (Mi) {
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
        var u = n(e);
        if (Mi) {
          Dn(!0);
          try {
            n(e);
          } finally {
            Dn(!1);
          }
        }
      } else u = e;
      return a.memoizedState = a.baseState = u, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: u
      }, a.queue = t, t = t.dispatch = ny.bind(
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
      t = hc(t);
      var e = t.queue, n = b0.bind(null, te, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: vc,
    useDeferredValue: function(t, e) {
      var n = ua();
      return pc(n, t, e);
    },
    useTransition: function() {
      var t = hc(!1);
      return t = m0.bind(
        null,
        te,
        t.queue,
        !0,
        !1
      ), ua().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var a = te, u = ua();
      if (ie) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = e(), qe === null)
          throw Error(r(349));
        (ce & 127) !== 0 || Yh(a, e, n);
      }
      u.memoizedState = n;
      var o = { value: n, getSnapshot: e };
      return u.queue = o, i0(Vh.bind(null, a, o, t), [
        t
      ]), a.flags |= 2048, Ji(
        9,
        { destroy: void 0 },
        Fh.bind(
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
        var n = el, a = tl;
        n = (a & ~(1 << 32 - Ft(a) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = nr++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = J1++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: bc,
    useFormState: t0,
    useActionState: t0,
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
      return e.queue = n, e = xc.bind(
        null,
        te,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: cc,
    useCacheRefresh: function() {
      return ua().memoizedState = ey.bind(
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
  }, E0 = {
    readContext: jn,
    use: lr,
    useCallback: f0,
    useContext: jn,
    useEffect: gc,
    useImperativeHandle: c0,
    useInsertionEffect: o0,
    useLayoutEffect: r0,
    useMemo: d0,
    useReducer: ir,
    useRef: l0,
    useState: function() {
      return ir(Al);
    },
    useDebugValue: vc,
    useDeferredValue: function(t, e) {
      var n = En();
      return h0(
        n,
        Ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = ir(Al)[0], e = En().memoizedState;
      return [
        typeof t == "boolean" ? t : Qu(t),
        e
      ];
    },
    useSyncExternalStore: jh,
    useId: p0,
    useHostTransitionStatus: bc,
    useFormState: e0,
    useActionState: e0,
    useOptimistic: function(t, e) {
      var n = En();
      return Kh(n, Ue, t, e);
    },
    useMemoCache: cc,
    useCacheRefresh: y0,
    useEffectEvent: u0
  }, ay = {
    readContext: jn,
    use: lr,
    useCallback: f0,
    useContext: jn,
    useEffect: gc,
    useImperativeHandle: c0,
    useInsertionEffect: o0,
    useLayoutEffect: r0,
    useMemo: d0,
    useReducer: dc,
    useRef: l0,
    useState: function() {
      return dc(Al);
    },
    useDebugValue: vc,
    useDeferredValue: function(t, e) {
      var n = En();
      return Ue === null ? pc(n, t, e) : h0(
        n,
        Ue.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = dc(Al)[0], e = En().memoizedState;
      return [
        typeof t == "boolean" ? t : Qu(t),
        e
      ];
    },
    useSyncExternalStore: jh,
    useId: p0,
    useHostTransitionStatus: bc,
    useFormState: a0,
    useActionState: a0,
    useOptimistic: function(t, e) {
      var n = En();
      return Ue !== null ? Kh(n, Ue, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: cc,
    useCacheRefresh: y0,
    useEffectEvent: u0
  };
  function wc(t, e, n, a) {
    e = t.memoizedState, n = n(a, e), n = n == null ? e : lt({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Sc = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var a = Ea(), u = Yl(a);
      u.payload = e, n != null && (u.callback = n), e = Fl(t, u, a), e !== null && (ma(e, t, a), Xu(e, t, a));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var a = Ea(), u = Yl(a);
      u.tag = 1, u.payload = e, n != null && (u.callback = n), e = Fl(t, u, a), e !== null && (ma(e, t, a), Xu(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Ea(), a = Yl(n);
      a.tag = 2, e != null && (a.callback = e), e = Fl(t, a, n), e !== null && (ma(e, t, n), Xu(e, t, n));
    }
  };
  function T0(t, e, n, a, u, o, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, o, f) : e.prototype && e.prototype.isPureReactComponent ? !Du(n, a) || !Du(u, o) : !0;
  }
  function M0(t, e, n, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a), e.state !== t && Sc.enqueueReplaceState(e, e.state, null);
  }
  function Ai(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var a in e)
        a !== "ref" && (n[a] = e[a]);
    }
    if (t = t.defaultProps) {
      n === e && (n = lt({}, n));
      for (var u in t)
        n[u] === void 0 && (n[u] = t[u]);
    }
    return n;
  }
  function A0(t) {
    Ho(t);
  }
  function R0(t) {
    console.error(t);
  }
  function z0(t) {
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
  function C0(t, e, n) {
    try {
      var a = t.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Ec(t, e, n) {
    return n = Yl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      cr(t, e);
    }, n;
  }
  function O0(t) {
    return t = Yl(t), t.tag = 3, t;
  }
  function _0(t, e, n, a) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var o = a.value;
      t.payload = function() {
        return u(o);
      }, t.callback = function() {
        C0(e, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      C0(e, n, a), typeof u != "function" && (Pl === null ? Pl = /* @__PURE__ */ new Set([this]) : Pl.add(this));
      var p = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: p !== null ? p : ""
      });
    });
  }
  function ly(t, e, n, a, u) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = n.alternate, e !== null && yi(
        e,
        n,
        u,
        !0
      ), n = Yn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Wn === null ? _r() : n.alternate === null && bn === 0 && (bn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, a === Wo ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), rf(t, a, u)), !1;
          case 22:
            return n.flags |= 65536, a === Wo ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), rf(t, a, u)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return rf(t, a, u), _r(), !1;
    }
    if (ie)
      return e = Yn.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = u, a !== Ys && (t = Error(r(422), { cause: a }), Lu(Oa(t, n)))) : (a !== Ys && (e = Error(r(423), {
        cause: a
      }), Lu(
        Oa(e, n)
      )), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, a = Oa(a, n), u = Ec(
        t.stateNode,
        a,
        u
      ), Is(t, u), bn !== 4 && (bn = 2)), !1;
    var o = Error(r(520), { cause: a });
    if (o = Oa(o, n), eo === null ? eo = [o] : eo.push(o), bn !== 4 && (bn = 2), e === null) return !0;
    a = Oa(a, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = u & -u, n.lanes |= t, t = Ec(n.stateNode, a, t), Is(n, t), !1;
        case 1:
          if (e = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Pl === null || !Pl.has(o))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = O0(u), _0(
              u,
              t,
              n,
              a
            ), Is(n, u), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Tc = Error(r(461)), On = !1;
  function Un(t, e, n, a) {
    e.child = t === null ? Uh(e, null, n, a) : Ti(
      e,
      t.child,
      n,
      a
    );
  }
  function N0(t, e, n, a, u) {
    n = n.render;
    var o = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var p in a)
        p !== "ref" && (f[p] = a[p]);
    } else f = a;
    return bi(e), a = uc(
      t,
      e,
      n,
      f,
      o,
      u
    ), p = oc(), t !== null && !On ? (rc(t, e, u), Rl(t, e, u)) : (ie && p && Yo(e), e.flags |= 1, Un(t, e, a, u), e.child);
  }
  function D0(t, e, n, a, u) {
    if (t === null) {
      var o = n.type;
      return typeof o == "function" && !qs(o) && o.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = o, B0(
        t,
        e,
        o,
        a,
        u
      )) : (t = Xo(
        n.type,
        null,
        a,
        e,
        e.mode,
        u
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (o = t.child, !Nc(t, u)) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Du, n(f, a) && t.ref === e.ref)
        return Rl(t, e, u);
    }
    return e.flags |= 1, t = wl(o, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function B0(t, e, n, a, u) {
    if (t !== null) {
      var o = t.memoizedProps;
      if (Du(o, a) && t.ref === e.ref)
        if (On = !1, e.pendingProps = a = o, Nc(t, u))
          (t.flags & 131072) !== 0 && (On = !0);
        else
          return e.lanes = t.lanes, Rl(t, e, u);
    }
    return Mc(
      t,
      e,
      n,
      a,
      u
    );
  }
  function U0(t, e, n, a) {
    var u = a.children, o = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, t !== null) {
          for (a = e.child = t.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~o;
        } else a = 0, e.child = null;
        return L0(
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
        ), o !== null ? kh(e, o) : ec(), qh(e);
      else
        return a = e.lanes = 536870912, L0(
          t,
          e,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? (Ko(e, o.cachePool), kh(e, o), Zl(), e.memoizedState = null) : (t !== null && Ko(e, null), ec(), Zl());
    return Un(t, e, u, n), e.child;
  }
  function Ku(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function L0(t, e, n, a, u) {
    var o = Js();
    return o = o === null ? null : { parent: zn._currentValue, pool: o }, e.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, t !== null && Ko(e, null), ec(), qh(e), t !== null && yi(t, e, a, !0), e.childLanes = u, null;
  }
  function fr(t, e) {
    return e = dr(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function H0(t, e, n) {
    return Ti(e, t.child, null, n), t = fr(e, e.pendingProps), t.flags |= 2, ba(e), e.memoizedState = null, t;
  }
  function iy(t, e, n) {
    var a = e.pendingProps, u = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (ie) {
        if (a.mode === "hidden")
          return t = fr(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, Ku(null, t);
        if (ac(e), (t = je) ? (t = sg(
          t,
          Da
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hl !== null ? { id: tl, overflow: el } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = xh(t), n.return = e, e.child = n, kn = e, je = null)) : t = null, t === null) throw ql(e);
        return e.lanes = 536870912, null;
      }
      return fr(e, a);
    }
    var o = t.memoizedState;
    if (o !== null) {
      var f = o.dehydrated;
      if (ac(e), u)
        if (e.flags & 256)
          e.flags &= -257, e = H0(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(r(558));
      else if (On || yi(t, e, n, !1), u = (n & t.childLanes) !== 0, On || u) {
        if (Vl.current === null) {
          if (a = qe, a !== null && (f = Nl(a, n), f !== 0 && f !== o.retryLane))
            throw o.retryLane = f, mi(t, f), ma(a, t, f), Tc;
          _r();
        }
        e = H0(
          t,
          e,
          n
        );
      } else
        t = o.treeContext, je = Ua(f.nextSibling), kn = e, ie = !0, kl = null, Da = !1, t !== null && Eh(e, t), e = fr(e, a), e.flags |= 134221824;
      return e;
    }
    return t = wl(t.child, {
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
  function Mc(t, e, n, a, u) {
    return bi(e), n = uc(
      t,
      e,
      n,
      a,
      void 0,
      u
    ), a = oc(), t !== null && !On ? (rc(t, e, u), Rl(t, e, u)) : (ie && a && Yo(e), e.flags |= 1, Un(t, e, n, u), e.child);
  }
  function k0(t, e, n, a, u, o) {
    return bi(e), e.updateQueue = null, n = Xh(
      e,
      a,
      n,
      u
    ), Gh(t), a = oc(), t !== null && !On ? (rc(t, e, o), Rl(t, e, o)) : (ie && a && Yo(e), e.flags |= 1, Un(t, e, n, o), e.child);
  }
  function q0(t, e, n, a, u) {
    if (bi(e), e.stateNode === null) {
      var o = Gi, f = n.contextType;
      typeof f == "object" && f !== null && (o = jn(f)), o = new n(a, o), e.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Sc, e.stateNode = o, o._reactInternals = e, o = e.stateNode, o.props = a, o.state = e.memoizedState, o.refs = {}, $s(e), f = n.contextType, o.context = typeof f == "object" && f !== null ? jn(f) : Gi, o.state = e.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (wc(
        e,
        n,
        f,
        a
      ), o.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), f !== o.state && Sc.enqueueReplaceState(o, o.state, null), Yu(e, a, o, u), ju(), o.state = e.memoizedState), typeof o.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      o = e.stateNode;
      var p = e.memoizedProps, E = Ai(n, p);
      o.props = E;
      var _ = o.context, X = n.contextType;
      f = Gi, typeof X == "object" && X !== null && (f = jn(X));
      var $ = n.getDerivedStateFromProps;
      X = typeof $ == "function" || typeof o.getSnapshotBeforeUpdate == "function", p = e.pendingProps !== p, X || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (p || _ !== f) && M0(
        e,
        o,
        a,
        f
      ), jl = !1;
      var z = e.memoizedState;
      o.state = z, Yu(e, a, o, u), ju(), _ = e.memoizedState, p || z !== _ || jl ? (typeof $ == "function" && (wc(
        e,
        n,
        $,
        a
      ), _ = e.memoizedState), (E = jl || T0(
        e,
        n,
        E,
        a,
        z,
        _,
        f
      )) ? (X || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = _), o.props = a, o.state = _, o.context = f, a = E) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      o = e.stateNode, Ps(t, e), f = e.memoizedProps, X = Ai(n, f), o.props = X, $ = e.pendingProps, z = o.context, _ = n.contextType, E = Gi, typeof _ == "object" && _ !== null && (E = jn(_)), p = n.getDerivedStateFromProps, (_ = typeof p == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== $ || z !== E) && M0(
        e,
        o,
        a,
        E
      ), jl = !1, z = e.memoizedState, o.state = z, Yu(e, a, o, u), ju();
      var k = e.memoizedState;
      f !== $ || z !== k || jl || t !== null && t.dependencies !== null && Qo(t.dependencies) ? (typeof p == "function" && (wc(
        e,
        n,
        p,
        a
      ), k = e.memoizedState), (X = jl || T0(
        e,
        n,
        X,
        a,
        z,
        k,
        E
      ) || t !== null && t.dependencies !== null && Qo(t.dependencies)) ? (_ || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, k, E), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        k,
        E
      )), typeof o.componentDidUpdate == "function" && (e.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = k), o.props = a, o.state = k, o.context = E, a = X) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return o = a, Wi(t, e), a = (e.flags & 128) !== 0, o || a ? (o = e.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), e.flags |= 1, t !== null && a ? (e.child = Ti(
      e,
      t.child,
      null,
      u
    ), e.child = Ti(
      e,
      null,
      n,
      u
    )) : Un(t, e, n, u), e.memoizedState = o.state, t = e.child) : t = Rl(
      t,
      e,
      u
    ), t;
  }
  function G0(t, e, n, a) {
    return vi(), e.flags |= 256, Un(t, e, n, a), e.child;
  }
  var Ac = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Rc(t) {
    return { baseLanes: t, cachePool: Ch() };
  }
  function zc(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= Sa), t;
  }
  function X0(t, e, n) {
    var a = e.pendingProps, u = !1, o = (e.flags & 128) !== 0, f;
    if ((f = o) || (f = t !== null && t.memoizedState === null ? !1 : (Fn.current & 2) !== 0), f && (u = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (ie) {
        if (u ? Ql(e) : Zl(), (t = je) ? (t = sg(
          t,
          Da
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Hl !== null ? { id: tl, overflow: el } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = xh(t), n.return = e, e.child = n, kn = e, je = null)) : t = null, t === null) throw ql(e);
        return zf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, u ? (Zl(), u = e.mode, o = dr(
        { mode: "hidden", children: o },
        u
      ), a = gi(
        a,
        u,
        n,
        null
      ), o.return = e, a.return = e, o.sibling = a, e.child = o, a = e.child, a.memoizedState = Rc(n), a.childLanes = zc(
        t,
        f,
        n
      ), e.memoizedState = Ac, Ku(null, a)) : (Ql(e), Cc(e, o));
    }
    var p = t.memoizedState;
    if (p !== null) {
      var E = p.dehydrated;
      if (E !== null)
        return uy(
          t,
          e,
          o,
          f,
          a,
          E,
          p,
          n
        );
    }
    return u ? (Zl(), u = a.fallback, o = e.mode, p = t.child, E = p.sibling, a = wl(p, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = p.subtreeFlags & 1206910976, E !== null ? u = wl(E, u) : (u = gi(
      u,
      o,
      n,
      null
    ), u.flags |= 2), u.return = e, a.return = e, a.sibling = u, e.child = a, Ku(null, a), a = e.child, u = t.child.memoizedState, u === null ? u = Rc(n) : (o = u.cachePool, o !== null ? (p = zn._currentValue, o = o.parent !== p ? { parent: p, pool: p } : o) : o = Ch(), u = {
      baseLanes: u.baseLanes | n,
      cachePool: o
    }), a.memoizedState = u, a.childLanes = zc(
      t,
      f,
      n
    ), e.memoizedState = Ac, Ku(t.child, a)) : (Ql(e), n = t.child, t = n.sibling, n = wl(n, {
      mode: "visible",
      children: a.children
    }), n.return = e, n.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Cc(t, e) {
    return e = dr(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function dr(t, e) {
    return t = ca(22, t, null, e), t.lanes = 0, t;
  }
  function hr(t, e, n) {
    return Ti(e, t.child, null, n), t = Cc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function uy(t, e, n, a, u, o, f, p) {
    if (n)
      return e.flags & 256 ? (Ql(e), e.flags &= -257, hr(
        t,
        e,
        p
      )) : e.memoizedState !== null ? (Zl(), e.child = t.child, e.flags |= 128, null) : (Zl(), o = u.fallback, f = e.mode, u = dr(
        { mode: "visible", children: u.children },
        f
      ), o = gi(
        o,
        f,
        p,
        null
      ), o.flags |= 2, u.return = e, o.return = e, u.sibling = o, e.child = u, Ti(e, t.child, null, p), u = e.child, u.memoizedState = Rc(p), u.childLanes = zc(
        t,
        a,
        p
      ), e.memoizedState = Ac, Ku(null, u));
    if (Ql(e), zf(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var E = a.dgst;
      return a = E, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, Lu({ value: u, source: null, stack: null })), hr(
        t,
        e,
        p
      );
    }
    if (On || yi(t, e, p, !1), a = (p & t.childLanes) !== 0, On || a) {
      if (Vl.current !== null)
        return hr(
          t,
          e,
          p
        );
      if (a = qe, a !== null && (u = Nl(
        a,
        p
      ), u !== 0 && u !== f.retryLane))
        throw f.retryLane = u, mi(t, u), ma(a, t, u), Tc;
      return Rf(o) || _r(), hr(
        t,
        e,
        p
      );
    }
    return Rf(o) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, je = Ua(o.nextSibling), kn = e, ie = !0, kl = null, Da = !1, t !== null && Eh(e, t), e = Cc(
      e,
      u.children
    ), e.flags |= 134221824, e);
  }
  function j0(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Vo(t.return, e, n);
  }
  function Y0(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && tr(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function mr(t, e, n, a, u, o) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: u,
      treeForkCount: o
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = u, f.treeForkCount = o);
  }
  function Oc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function _c(t, e, n) {
    var a = e.pendingProps, u = a.revealOrder, o = a.tail;
    a = a.children;
    var f = Fn.current;
    if (e.flags & 128)
      return Fu(e, f), null;
    var p = (f & 2) !== 0;
    if (p ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, Fu(e, f), u === "backwards" && t !== null ? (Oc(t), Un(t, e, a, n), Oc(t)) : Un(t, e, a, n), a = ie ? Uu : 0, !p && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && j0(t, n, e);
        else if (t.tag === 19)
          j0(t, n, e);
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
    switch (u) {
      case "backwards":
        n = Y0(e.child), n === null ? (u = e.child, e.child = null) : (u = n.sibling, n.sibling = null, Oc(e)), mr(
          e,
          !0,
          u,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, u = e.child, e.child = null; u !== null; ) {
          if (t = u.alternate, t !== null && tr(t) === null) {
            e.child = u;
            break;
          }
          t = u.sibling, u.sibling = n, n = u, u = t;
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
        n = Y0(e.child), n === null ? (u = e.child, e.child = null) : (u = n.sibling, n.sibling = null), mr(
          e,
          !1,
          u,
          n,
          o,
          a
        );
    }
    return e.child;
  }
  function F0(t, e, n) {
    var a = e.pendingProps;
    return Gl(e, e.type, a.value), Un(t, e, a.children, n), e.child;
  }
  function Rl(t, e, n) {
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
      throw Error(r(153));
    if (e.child !== null) {
      for (t = e.child, n = wl(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = wl(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Nc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Qo(t)));
  }
  function oy(t, e, n) {
    switch (e.tag) {
      case 3:
        Ln(e, e.stateNode.containerInfo), Gl(e, zn, t.memoizedState.cache), vi();
        break;
      case 27:
      case 5:
        Nn(e);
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
          return e.flags |= 128, ac(e), null;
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
          var u = e.child.childLanes;
          return a || (n & u) !== 0 ? X0(t, e, n) : (Ql(e), t = Rl(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        Ql(e);
        break;
      case 19:
        if (e.flags & 128)
          return _c(
            t,
            e,
            n
          );
        if (u = (t.flags & 128) !== 0, a = (n & e.childLanes) !== 0, a || (yi(
          t,
          e,
          n,
          !1
        ), a = (n & e.childLanes) !== 0), u) {
          if (a)
            return _c(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (u = e.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Fu(e, Fn.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, U0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Gl(e, zn, t.memoizedState.cache);
    }
    return Rl(t, e, n);
  }
  function V0(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        On = !0;
      else {
        if (!Nc(t, n) && (e.flags & 128) === 0)
          return On = !1, oy(
            t,
            e,
            n
          );
        On = (t.flags & 131072) !== 0;
      }
    else
      On = !1, ie && (e.flags & 1048576) !== 0 && Sh(e, Uu, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Si(e.elementType), e.type = t, typeof t == "function")
            qs(t) ? (a = Ai(t, a), e.tag = 1, e = q0(
              null,
              e,
              t,
              a,
              n
            )) : (e.tag = 0, e = Mc(
              null,
              e,
              t,
              a,
              n
            ));
          else {
            if (t != null) {
              var u = t.$$typeof;
              if (u === V) {
                e.tag = 11, e = N0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (u === dt) {
                e.tag = 14, e = D0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (u === rt) {
                e.tag = 10, e.type = t, e = F0(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = At(t) || t, Error(r(306, e, ""));
          }
        }
        return e;
      case 0:
        return Mc(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return a = e.type, u = Ai(
          a,
          e.pendingProps
        ), q0(
          t,
          e,
          a,
          u,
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
          u = o.element, Ps(t, e), Yu(e, a, null, n);
          var f = e.memoizedState;
          if (a = f.cache, Gl(e, zn, a), a !== o.cache && Qs(
            e,
            [zn],
            n,
            !0
          ), ju(), a = f.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = o, e.memoizedState = o, e.flags & 256) {
              e = G0(
                t,
                e,
                a,
                n
              );
              break t;
            } else if (a !== u) {
              u = Oa(
                Error(r(424)),
                e
              ), Lu(u), e = G0(
                t,
                e,
                a,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, je = Ua(t.firstChild), kn = e, ie = !0, kl = null, Da = !0, n = Uh(
                e,
                null,
                a,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (vi(), a === u) {
              e = Rl(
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
        return Wi(t, e), t === null ? (n = vg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : ie || (e.stateNode = Jm(
          e.type,
          e.pendingProps,
          pe.current,
          e
        )) : e.memoizedState = vg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Nn(e), t === null && ie && (a = e.stateNode = dg(
          e.type,
          e.pendingProps,
          pe.current
        ), kn = e, Da = !0, u = je, ei(e.type) ? (Cf = u, je = Ua(a.firstChild)) : je = u), Un(
          t,
          e,
          e.pendingProps.children,
          n
        ), Wi(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && ie && ((u = a = je) && (a = eb(
          a,
          e.type,
          e.pendingProps,
          Da
        ), a !== null ? (e.stateNode = a, kn = e, je = Ua(a.firstChild), Da = !1, u = !0) : u = !1), u || ql(e)), Nn(e), u = e.type, o = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = o.children, xf(u, o) ? a = null : f !== null && xf(u, f) && (e.flags |= 32), e.memoizedState !== null && (u = uc(
          t,
          e,
          W1,
          null,
          null,
          n
        ), mu._currentValue = u), Wi(t, e), Un(t, e, a, n), e.child;
      case 6:
        return t === null && ie && ((t = n = je) && (n = nb(
          n,
          e.pendingProps,
          Da
        ), n !== null ? (e.stateNode = n, kn = e, je = null, t = !0) : t = !1), t || ql(e)), null;
      case 13:
        return X0(t, e, n);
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
        return N0(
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
        return F0(t, e, n);
      case 9:
        return u = e.type._context, a = e.pendingProps.children, bi(e), u = jn(u), a = a(u), e.flags |= 1, Un(t, e, a, n), e.child;
      case 14:
        return D0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return B0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return _c(t, e, n);
      case 31:
        return iy(t, e, n);
      case 22:
        return U0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return bi(e), a = jn(zn), t === null ? (u = Js(), u === null && (u = qe, o = Zs(), u.pooledCache = o, o.refCount++, o !== null && (u.pooledCacheLanes |= n), u = o), e.memoizedState = { parent: a, cache: u }, $s(e), Gl(e, zn, u)) : ((t.lanes & n) !== 0 && (Ps(t, e), Yu(e, null, null, n), ju()), u = t.memoizedState, o = e.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, e.memoizedState = u, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = u), Gl(e, zn, a)) : (a = o.cache, Gl(e, zn, a), a !== u.cache && Qs(
          e,
          [zn],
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : ie && Yo(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Wi(t, e), Un(t, e, a.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(r(156, e.tag));
  }
  function zl(t) {
    t.flags |= 4;
  }
  function Dc(t, e, n, a, u) {
    var o;
    if ((o = (t.mode & 32) !== 0) && (o = n === null ? xg(e, a) : xg(e, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (t.flags |= 16777216, (u & 335544128) === u)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Am()) t.flags |= 8192;
        else
          throw Ei = Wo, Ws;
    } else t.flags &= -16777217;
  }
  function Q0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !wg(e))
      if (Am()) t.flags |= 8192;
      else
        throw Ei = Wo, Ws;
  }
  function gr(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? $a() : 536870912, t.lanes |= e, eu |= e);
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
  function Ye(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, a = 0;
    if (e)
      for (var u = t.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = t, u = u.sibling;
    else
      for (u = t.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = t, u = u.sibling;
    return t.subtreeFlags |= a, t.childLanes = n, e;
  }
  function ry(t, e, n) {
    var a = e.pendingProps;
    switch (js(e), e.tag) {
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
        return n = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), Tl(zn), Ve(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (Yi(e) ? zl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Fs())), Ye(e), null;
      case 26:
        var u = e.type, o = e.memoizedState;
        return t === null ? (zl(e), o !== null ? (Ye(e), Q0(e, o)) : (Ye(e), Dc(
          e,
          u,
          null,
          a,
          n
        ))) : o ? o !== t.memoizedState ? (zl(e), Ye(e), Q0(e, o)) : (Ye(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && zl(e), Ye(e), Dc(
          e,
          u,
          t,
          a,
          n
        )), null;
      case 27:
        if (cn(e), n = pe.current, u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && zl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Ye(e), e.subtreeFlags &= -33554433, null;
          }
          t = Zt.current, Yi(e) ? Th(e) : (t = dg(u, a, n), e.stateNode = t, zl(e));
        }
        return Ye(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(e), u = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && zl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(r(166));
            return Ye(e), e.subtreeFlags &= -33554433, null;
          }
          if (o = Zt.current, Yi(e))
            Th(e);
          else {
            var f = uo(
              pe.current
            );
            switch (o) {
              case 1:
                o = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                o = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    o = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    o = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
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
                    o = typeof a.is == "string" ? f.createElement(u, { is: a.is }) : f.createElement(u);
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
            t: switch (Qn(o, u, a), u) {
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
            a && zl(e);
          }
        }
        return Ye(e), e.subtreeFlags &= -33554433, Dc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && zl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(r(166));
          if (t = pe.current, Yi(e)) {
            if (t = e.stateNode, n = e.memoizedProps, a = null, u = kn, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            t[b] = e, t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Vm(t.nodeValue, n)), t || ql(e, !0);
          } else
            t = uo(t).createTextNode(
              a
            ), t[b] = e, e.stateNode = t;
        }
        return Ye(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = Yi(e), n !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[b] = e;
            } else
              vi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ye(e), t = !1;
          } else
            n = Fs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (ba(e), e) : (ba(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Ye(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (u = Yi(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!u) throw Error(r(318));
              if (u = e.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[b] = e;
            } else
              vi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            Ye(e), u = !1;
          } else
            u = Fs(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return e.flags & 256 ? (ba(e), e) : (ba(e), null);
        }
        return ba(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = a !== null, t = t !== null && t.memoizedState !== null, n && (a = e.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== u && (a.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), gr(e, e.updateQueue), Ye(e), null);
      case 4:
        return Ve(), t === null && gf(e.stateNode.containerInfo), e.flags |= 67108864, Ye(e), null;
      case 10:
        return Tl(e.type), Ye(e), null;
      case 19:
        if (lc(e), a = e.memoizedState, a === null) return Ye(e), null;
        if (u = (e.flags & 128) !== 0, o = a.rendering, o === null)
          if (u) Ju(a, !1);
          else {
            if (bn !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (o = tr(t), o !== null) {
                  for (e.flags |= 128, Ju(a, !1), t = o.updateQueue, e.updateQueue = t, gr(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    bh(n, t), n = n.sibling;
                  return Fu(
                    e,
                    Fn.current & 1 | 2
                  ), ie && Sl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Ct() > Rr && (e.flags |= 128, u = !0, Ju(a, !1), e.lanes = 4194304);
          }
        else {
          if (!u)
            if (t = tr(o), t !== null) {
              if (e.flags |= 128, u = !0, t = t.updateQueue, e.updateQueue = t, gr(e, t), Ju(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !ie)
                return Ye(e), null;
            } else
              2 * Ct() - a.renderingStartTime > Rr && n !== 536870912 && (e.flags |= 128, u = !0, Ju(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Ct(), t.sibling = null, o = Fn.current, o = u ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ie ? Fu(e, o) : (n = o, Rt(Yn, e), Rt(Fn, n), Wn === null && (Wn = e)), ie && Sl(e, a.treeForkCount), t;
        }
        return Ye(e), null;
      case 22:
      case 23:
        return ba(e), nc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Ye(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ye(e), n = e.updateQueue, n !== null && gr(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== n && (e.flags |= 2048), t !== null && he(wi), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), Tl(zn), Ye(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, Ye(e), null;
    }
    throw Error(r(156, e.tag));
  }
  function sy(t, e) {
    switch (js(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return Tl(zn), Ve(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return cn(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (ba(e), e.alternate === null)
            throw Error(r(340));
          vi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (ba(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(r(340));
          vi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return lc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return Ve(), null;
      case 10:
        return Tl(e.type), null;
      case 22:
      case 23:
        return ba(e), nc(), t !== null && he(wi), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return Tl(zn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Z0(t, e) {
    switch (js(e), e.tag) {
      case 3:
        Tl(zn), Ve();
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
        e.memoizedState !== null && ba(e);
        break;
      case 13:
        ba(e);
        break;
      case 19:
        lc(e);
        break;
      case 10:
        Tl(e.type);
        break;
      case 22:
      case 23:
        ba(e), nc(), t !== null && he(wi);
        break;
      case 24:
        Tl(zn);
    }
  }
  function Wu(t, e) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var o = n.create, f = n.inst;
            a = o(), f.destroy = a;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (p) {
      ze(e, e.return, p);
    }
  }
  function Kl(t, e, n) {
    try {
      var a = e.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var o = u.next;
        a = o;
        do {
          if ((a.tag & t) === t) {
            var f = a.inst, p = f.destroy;
            if (p !== void 0) {
              f.destroy = void 0, u = e;
              var E = n, _ = p;
              try {
                _();
              } catch (X) {
                ze(
                  u,
                  E,
                  X
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (X) {
      ze(e, e.return, X);
    }
  }
  function K0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        Hh(e, n);
      } catch (a) {
        ze(t, t.return, a);
      }
    }
  }
  function J0(t, e, n) {
    n.props = Ai(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      ze(t, e, a);
    }
  }
  function nl(t, e) {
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
            var u = t.stateNode, o = bl(t.memoizedProps, u);
            (u.ref === null || u.ref.name !== o) && (u.ref = ng(o)), a = u.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new Ta(t);
              v(
                t.child,
                !1,
                Iy,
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
    } catch (p) {
      ze(t, e, p);
    }
  }
  function Vn(t, e) {
    var n = t.ref, a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          ze(t, e, u);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          ze(t, e, u);
        }
      else n.current = null;
  }
  function vr(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        rg(
          t.stateNode,
          e[n]
        );
  }
  function W0(t) {
    for (var e = t.return; e !== null && (Uc(e) && rg(t.stateNode, e.stateNode), !Bc(e)); )
      e = e.return;
  }
  function $u(t) {
    for (var e = t.return; e !== null && (Uc(e) && tb(t.stateNode, e.stateNode), !Bc(e)); )
      e = e.return;
  }
  function Bc(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function Uc(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function Lc(t) {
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
    } catch (u) {
      ze(t, t.return, u);
    }
  }
  function Hc(t, e, n) {
    try {
      var a = t.stateNode;
      Uy(a, t.type, n, e), a[S] = e;
    } catch (u) {
      ze(t, t.return, u);
    }
  }
  function $0(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ei(t.type) || t.tag === 4;
  }
  function kc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || $0(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ei(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function qc(t, e, n, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(u), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = ve)), vr(t, a), Gt = !0;
    else if (u !== 4 && (u === 27 && (vr(t, a), a = null, ei(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (qc(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        qc(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function pr(t, e, n, a) {
    var u = t.tag;
    if (u === 5 || u === 6)
      u = t.stateNode, e ? n.insertBefore(u, e) : n.appendChild(u), vr(t, a), Gt = !0;
    else if (u !== 4 && (u === 27 && (vr(t, a), a = null, ei(t.type) && (n = t.stateNode)), t = t.child, t !== null))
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
  function P0(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var a = t.type, u = e.attributes; u.length; )
        e.removeAttributeNode(u[0]);
      Qn(e, a, n), e[b] = t, e[S] = n;
    } catch (o) {
      ze(t, t.return, o);
    }
  }
  var yr = !1, xa = null;
  function I0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (yr = !0);
  }
  var al = null;
  function tm() {
    var t = al;
    return al = null, t;
  }
  var fa = 0;
  function $i(t, e, n, a, u) {
    return fa = 0, em(
      t.child,
      e,
      n,
      a,
      u
    );
  }
  function em(t, e, n, a, u) {
    for (var o = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var p = Ef(f);
          a.push(p), p.view && (o = !0);
        } else
          o || Ef(f).view && (o = !0);
        yr = !0, tg(
          f,
          fa === 0 ? e : e + "_" + fa,
          n
        ), fa++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && u || em(
        t.child,
        e,
        n,
        a,
        u
      ) && (o = !0));
      t = t.sibling;
    }
    return o;
  }
  function ll(t, e) {
    for (; t !== null; )
      t.tag === 5 ? eg(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || ll(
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
          e = xl(e.default, e.share), e !== "none" && ($i(
            t,
            n,
            e,
            null,
            !1
          ) || ll(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Gc(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, a = t.memoizedProps, u = bl(a, n), o = xl(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? $i(t, u, o, null, !1) ? (br(t), n.paired || e || iu(t, a.onEnter)) : ll(t.child, !1) : br(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Gc(t, e), t = t.sibling;
    else br(t);
  }
  function Xc(t) {
    if (xa !== null && xa.size !== 0) {
      var e = xa;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var u = e.get(a);
                if (u !== void 0) {
                  var o = xl(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && ($i(
                    t,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = t.stateNode, u.paired = o, o.paired = u, iu(t, n.onShare)) : ll(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            Xc(t);
          }
          t = t.sibling;
        }
    }
  }
  function jc(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = bl(e, t.stateNode), a = xa !== null ? xa.get(n) : void 0, u = xl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      u !== "none" && ($i(t, n, u, null, !1) ? a !== void 0 ? (u = t.stateNode, a.paired = u, u.paired = a, xa.delete(n), iu(t, e.onShare)) : iu(t, e.onExit) : ll(t.child, !1)), xa !== null && Xc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        jc(t), t = t.sibling;
    else
      xa !== null && Xc(t);
  }
  function nm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = bl(e, t.stateNode);
        e = xl(e.default, e.update), t.flags &= -5, e !== "none" && $i(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && nm(t);
      t = t.sibling;
    }
  }
  function Yc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, ll(t.child, !1));
          }
          Yc(t);
        }
        t = t.sibling;
      }
  }
  function xr(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ll(t.child, !1), Yc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        xr(t), t = t.sibling;
    else Yc(t);
  }
  function am(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ll(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && am(t), t = t.sibling;
  }
  function Fc(t, e, n, a, u, o, f) {
    for (var p = !1; e !== null; ) {
      if (e.tag === 5) {
        var E = e.stateNode;
        if (o !== null && fa < o.length) {
          var _ = o[fa], X = Ef(E);
          (_.view || X.view) && (p = !0);
          var $;
          if ($ = (t.flags & 4) === 0)
            if (X.clip) $ = !0;
            else {
              $ = _.rect;
              var z = X.rect;
              $ = $.y !== z.y || $.x !== z.x || $.height !== z.height || $.width !== z.width;
            }
          $ && (t.flags |= 4), X.abs ? X = !_.abs : (_ = _.rect, X = X.rect, X = _.height !== X.height || _.width !== X.width), X && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && tg(
          E,
          fa === 0 ? n : n + "_" + fa,
          u
        ), p && (t.flags & 4) !== 0 || (al === null && (al = []), al.push(
          E,
          fa === 0 ? a : a + "_" + fa,
          e.memoizedProps
        )), fa++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Fc(
        t,
        e.child,
        n,
        a,
        u,
        o,
        f
      ) && (p = !0));
      e = e.sibling;
    }
    return p;
  }
  function lm(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, a = t.stateNode, u = bl(n, a), o = xl(n.default, n.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var p = t.child;
        fa = 0, u = Fc(
          a,
          p,
          u,
          u,
          o,
          f,
          !1
        ), (t.flags & 4) !== 0 && u && iu(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && lm(t);
      t = t.sibling;
    }
  }
  var qn = !1, Te = !1, il = !1, Vc = !1, im = typeof WeakSet == "function" ? WeakSet : Set, Gn = null, ul = !1, Pu = !1, wr = !1, Qc = !1;
  function cy(t, e, n) {
    if (t = t.containerInfo, yf = gu, t = sh(t), Ns(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var o = u.anchorOffset, f = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break t;
            }
            var p = 0, E = -1, _ = -1, X = 0, $ = 0, z = t, k = null;
            e: for (; ; ) {
              for (var pt; z !== a || o !== 0 && z.nodeType !== 3 || (E = p + o), z !== f || u !== 0 && z.nodeType !== 3 || (_ = p + u), z.nodeType === 3 && (p += z.nodeValue.length), (pt = z.firstChild) !== null; )
                k = z, z = pt;
              for (; ; ) {
                if (z === t) break e;
                if (k === a && ++X === o && (E = p), k === f && ++$ === u && (_ = p), (pt = z.nextSibling) !== null) break;
                z = k, k = z.parentNode;
              }
              z = pt;
            }
            a = E === -1 || _ === -1 ? null : { start: E, end: _ };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (bf = { focusedElem: t, selectionRange: a }, gu = !1, n = (n & 335544064) === n, Gn = e, e = n ? 9270 : 1024; Gn !== null; ) {
      if (t = Gn, n && (a = t.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && jc(a[o]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && I0(t), Sr(n);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && jc(a), Sr(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && I0(t), Sr(n);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, Gn = a) : (n && nm(t), Sr(n));
      }
    }
    xa = null;
  }
  function Sr(t) {
    for (; Gn !== null; ) {
      var e = Gn, n = t, a = e.alternate, u = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            n = void 0, u = a.memoizedProps, a = a.memoizedState;
            var o = e.stateNode;
            try {
              var f = Ai(
                e.type,
                u
              );
              n = o.getSnapshotBeforeUpdate(
                f,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (p) {
              ze(e, e.return, p);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, n = a.nodeType, n === 9)
              Af(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Af(a);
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
          n && a !== null && (n = bl(
            a.memoizedProps,
            a.stateNode
          ), u = e.memoizedProps, u = xl(u.default, u.update), u !== "none" && $i(
            a,
            n,
            u,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(r(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, Gn = a;
        break;
      }
      Gn = e.return;
    }
  }
  function um(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ol(t, n), a & 4 && Wu(5, n);
        break;
      case 1:
        if (ol(t, n), a & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              ze(n, n.return, f);
            }
          else {
            var u = Ai(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                u,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              ze(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && K0(n), a & 512 && nl(n, n.return);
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
            Hh(t, e);
          } catch (f) {
            ze(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && P0(n);
      case 26:
      case 5:
        ol(t, n), e === null && a & 4 && Lc(n), a & 512 && nl(n, n.return);
        break;
      case 12:
        ol(t, n);
        break;
      case 31:
        ol(t, n), a & 4 && cm(t, n);
        break;
      case 13:
        ol(t, n), a & 4 && fm(t, n), a & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = Sy.bind(
          null,
          n
        ), ab(t, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || qn, !a) {
          var o = e !== null && e.memoizedState !== null || Te;
          e = qn, u = Te, qn = a, (Te = o) && !u ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Za(
            t,
            n,
            a
          )) : ol(t, n), qn = e, Te = u;
        }
        break;
      case 30:
        ol(t, n), a & 512 && nl(n, n.return);
        break;
      case 7:
        a & 512 && nl(n, n.return);
      default:
        ol(t, n);
    }
  }
  function Zc(t, e) {
    for (t = t.child; t !== null; )
      om(t, e), t = t.sibling;
  }
  function om(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = t.stateNode, o = t.memoizedProps.style, f = o != null && o.hasOwnProperty("display") ? o.display : null;
            u.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (E) {
          ze(t, t.return, E);
        }
        Kc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Gt = !0;
        } catch (E) {
          ze(t, t.return, E);
        }
        break;
      case 18:
        try {
          var p = t.stateNode;
          e ? Im(p, !0) : Im(t.stateNode, !1);
        } catch (E) {
          ze(t, t.return, E);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Zc(t, e);
        break;
      default:
        Zc(t, e);
    }
  }
  function Kc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, a = e;
          switch (n.tag) {
            case 4:
              om(n, a);
              break t;
            case 22:
              n.memoizedState === null && Kc(n, a);
              break t;
            default:
              Kc(n, a);
          }
        }
        t = t.sibling;
      }
  }
  function rm(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, rm(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && ct(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var rn = null, da = !1;
  function Va(t, e, n) {
    for (n = n.child; n !== null; )
      sm(t, e, n), n = n.sibling;
  }
  function sm(t, e, n) {
    if (Pe && typeof Pe.onCommitFiberUnmount == "function")
      try {
        Pe.onCommitFiberUnmount($e, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Te || Vn(n, e), Va(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Te && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Te || Vn(n, e), $u(n);
        var a = rn, u = da;
        ei(n.type) && (rn = n.stateNode, da = !1), Va(
          t,
          e,
          n
        ), hg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), rn = a, da = u;
        break;
      case 5:
        Te || Vn(n, e), $u(n);
      case 6:
        if (n.tag === 6 && $u(n), a = rn, u = da, rn = null, Va(
          t,
          e,
          n
        ), rn = a, da = u, rn !== null)
          if (da)
            try {
              (rn.nodeType === 9 ? rn.body : rn.nodeName === "HTML" ? rn.ownerDocument.body : rn).removeChild(n.stateNode), Gt = !0;
            } catch (o) {
              ze(
                n,
                e,
                o
              );
            }
          else
            try {
              rn.removeChild(n.stateNode), Gt = !0;
            } catch (o) {
              ze(
                n,
                e,
                o
              );
            }
        break;
      case 18:
        rn !== null && (da ? (t = rn, Pm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), vu(t)) : Pm(rn, n.stateNode));
        break;
      case 4:
        a = rn, u = da, rn = n.stateNode.containerInfo, da = !0, Va(
          t,
          e,
          n
        ), rn = a, da = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Kl(2, n, e), Te || Kl(4, n, e), Va(
          t,
          e,
          n
        );
        break;
      case 1:
        Te || (Vn(n, e), a = n.stateNode, typeof a.componentWillUnmount == "function" && J0(
          n,
          e,
          a
        )), Va(
          t,
          e,
          n
        );
        break;
      case 21:
        Va(
          t,
          e,
          n
        );
        break;
      case 22:
        Te = (a = Te) || n.memoizedState !== null, Va(
          t,
          e,
          n
        ), Te = a;
        break;
      case 30:
        Vn(n, e), Va(
          t,
          e,
          n
        );
        break;
      case 7:
        Te || Vn(n, e), Va(
          t,
          e,
          n
        );
        break;
      default:
        Va(
          t,
          e,
          n
        );
    }
  }
  function cm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        vu(t);
      } catch (n) {
        ze(e, e.return, n);
      }
    }
  }
  function fm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        vu(t);
      } catch (n) {
        ze(e, e.return, n);
      }
  }
  function fy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new im()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new im()), e;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function Er(t, e) {
    var n = fy(t);
    e.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var u = Ey.bind(null, t, a);
        a.then(u, u);
      }
    });
  }
  function oa(t, e, n) {
    var a = e.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var o = a[u], f = t, p = e, E = p;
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
        sm(f, p, o), rn = null, da = !1, f = o.alternate, f !== null && (f.return = null), o.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        dm(e, t, n), e = e.sibling;
  }
  var Qa = null;
  function dm(t, e, n) {
    var a = t.alternate, u = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var f = a[o];
            f.ref.impl = f.nextImpl;
          }
        oa(e, t, n), ra(t), u & 4 && (Kl(3, t, t.return), Wu(3, t), Kl(5, t, t.return));
        break;
      case 1:
        oa(e, t, n), ra(t), u & 512 && (Te || a === null || Vn(a, a.return)), u & 64 && qn && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (o = Qa, oa(e, t, n), ra(t), u & 512 && (Te || a === null || Vn(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, n = t.memoizedState, a === null)
            if (n === null)
              if (t.stateNode === null)
                if (qn)
                  t.stateNode = Jm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, u = o.ownerDocument || o;
                    e: switch (e) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[et] || a[b] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(e), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Qn(a, e, n), a[b] = t, Vt(a), e = a;
                        break t;
                      case "link":
                        if (o = bg(
                          "link",
                          "href",
                          u
                        ).get(e + (n.href || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(f, 1);
                              break e;
                            }
                        }
                        a = u.createElement(e), Qn(a, e, n), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = bg(
                          "meta",
                          "content",
                          u
                        ).get(e + (n.content || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(f, 1);
                              break e;
                            }
                        }
                        a = u.createElement(e), Qn(a, e, n), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, e));
                    }
                    a[b] = t, Vt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                qn || Df(o, t.type, t.stateNode);
            else
              t.stateNode = yg(
                o,
                n,
                t.memoizedProps
              );
          else
            u !== n ? (u === null ? (e = a.stateNode, e === null || Te || e.parentNode.removeChild(e)) : u.count--, n === null ? qn || Df(o, t.type, t.stateNode) : yg(o, n, t.memoizedProps)) : n === null && t.stateNode !== null && Hc(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        oa(e, t, n), ra(t), u & 512 && (Te || a === null || Vn(a, a.return)), a !== null && u & 4 && Hc(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = il, il = !1, oa(e, t, n), il = o, ra(t), u & 512 && (Te || a === null || Vn(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Xa(e, ""), Gt = !0;
          } catch (X) {
            ze(t, t.return, X);
          }
        }
        u & 4 && t.stateNode != null && (e = t.memoizedProps, Hc(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), u & 1024 && (Vc = !0);
        break;
      case 6:
        if (oa(e, t, n), ra(t), u & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, Gt = !0;
          } catch (X) {
            ze(t, t.return, X);
          }
        }
        break;
      case 3:
        if (Gt = !1, kr = null, o = Qa, Qa = oo(e.containerInfo), oa(e, t, n), Qa = o, ra(t), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            vu(e.containerInfo);
          } catch (X) {
            ze(t, t.return, X);
          }
        Vc && (Vc = !1, hm(t)), Gt = !1;
        break;
      case 4:
        u = il, il = qn, a = Sn(), o = Qa, Qa = oo(
          t.stateNode.containerInfo
        ), oa(e, t, n), ra(t), Qa = o, Gt && Pu && (wr = !0), Gt = a, il = u;
        break;
      case 12:
        oa(e, t, n), ra(t);
        break;
      case 31:
        oa(e, t, n), ra(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Er(t, e)));
        break;
      case 13:
        oa(e, t, n), ra(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Ar = Ct()), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Er(t, e)));
        break;
      case 22:
        o = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var p = qn, E = Te, _ = il;
        qn = p || o, il = _ || o, Te = E || f, oa(e, t, n), Te = E, il = _, qn = p, ra(t), u & 8192 && (e = t.stateNode, e._visibility = o ? e._visibility & -2 : e._visibility | 1, !o || a === null || f || qn || Te || (e = f || Te, n = qn, a = Te, qn = o || qn, Te = e, Jl(t, 2), qn = n, Te = a), !o && il || Zc(t, o)), u & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, Er(t, n))));
        break;
      case 19:
        oa(e, t, n), ra(t), u & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, Er(t, e)));
        break;
      case 30:
        u & 512 && (Te || a === null || Vn(a, a.return)), u = Sn(), o = Pu, f = (n & 335544064) === n, p = t.memoizedProps, Pu = f && xl(
          p.default,
          p.update
        ) !== "none", oa(e, t, n), ra(t), f && a !== null && Gt && (t.flags |= 4), Pu = o, Gt = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Te || a === null || Vn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        oa(e, t, n), ra(t);
    }
  }
  function ra(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if ($0(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = t.return; u !== null; ) {
          if (Uc(u)) {
            var o = u.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (Bc(u)) break;
          u = u.return;
        }
        var f = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var p = n.stateNode, E = kc(t);
            pr(
              t,
              E,
              p,
              f
            );
            break;
          case 5:
            var _ = n.stateNode;
            n.flags & 32 && (Xa(_, ""), n.flags &= -33);
            var X = kc(t);
            pr(
              t,
              X,
              _,
              f
            );
            break;
          case 3:
          case 4:
            var $ = n.stateNode.containerInfo, z = kc(t);
            qc(
              t,
              z,
              $,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (k) {
        ze(t, t.return, k);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function hm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        hm(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, gu = !0, e.reset(), gu = !1), t = t.sibling;
      }
  }
  function Pi(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        mm(e, t), e = e.sibling;
    else lm(e);
  }
  function mm(t, e) {
    var n = t.alternate;
    if (n === null) Gc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Qc = ul = !1, tm(), Pi(e, t), !ul && !wr) {
            if (t = al, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                n = t[a];
                var u = t[a + 1];
                eg(n, t[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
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
            )), Qc = !0;
          }
          al = null;
          break;
        case 5:
          Pi(e, t);
          break;
        case 4:
          a = ul, ul = !1, Pi(e, t), ul && (wr = !0), ul = a;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Gc(t, !1) : Pi(e, t));
          break;
        case 30:
          a = ul, u = tm(), ul = !1, Pi(e, t), ul && (t.flags |= 4);
          var o = t.memoizedProps, f = t.stateNode;
          e = bl(o, f), f = bl(n.memoizedProps, f);
          var p = xl(o.default, o.update);
          p === "none" ? e = !1 : (o = n.memoizedState, n.memoizedState = null, n = t.child, fa = 0, e = Fc(
            t,
            n,
            e,
            f,
            p,
            o,
            !0
          ), fa !== (o === null ? 0 : o.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (iu(
            t,
            t.memoizedProps.onUpdate
          ), al = u) : u !== null && (u.push.apply(u, al), al = u), ul = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Pi(e, t);
      }
  }
  function ol(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        um(t, e.alternate, e), e = e.sibling;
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
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && J0(
            n,
            n.return,
            u
          ), Jl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && hg(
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
          Vn(n, n.return), u = n.stateNode, n.memoizedState !== null || u === null || Te || u.parentNode.removeChild(u), Jl(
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
  function Za(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var a = e.alternate, u = t, o = e, f = o.flags, p = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Za(
            u,
            o,
            n
          ), Wu(4, o);
          break;
        case 1:
          if (Za(
            u,
            o,
            n
          ), a = o, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (X) {
              ze(a, a.return, X);
            }
          if (a = o, u = a.updateQueue, u !== null) {
            var E = a.stateNode;
            try {
              var _ = u.shared.hiddenCallbacks;
              if (_ !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < _.length; u++)
                  Lh(_[u], E);
            } catch (X) {
              ze(a, a.return, X);
            }
          }
          p && f & 64 && K0(o), nl(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && P0(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || W0(o), Za(
            u,
            o,
            n
          ), p && a === null && f & 4 && Lc(o), nl(o, o.return);
          break;
        case 6:
          W0(o);
          break;
        case 26:
          E = o.stateNode, o.memoizedState !== null || E === null || qn || Df(
            oo(E.ownerDocument),
            o.type,
            E
          ), Za(
            u,
            o,
            n
          ), p && a === null && f & 4 && Lc(o), nl(o, o.return);
          break;
        case 12:
          Za(
            u,
            o,
            n
          );
          break;
        case 31:
          Za(
            u,
            o,
            n
          ), p && f & 4 && cm(u, o);
          break;
        case 13:
          Za(
            u,
            o,
            n
          ), p && f & 4 && fm(u, o);
          break;
        case 22:
          o.memoizedState === null && Za(
            u,
            o,
            n
          ), nl(o, o.return);
          break;
        case 30:
          Za(
            u,
            o,
            n
          ), nl(o, o.return);
          break;
        case 7:
          nl(o, o.return);
        default:
          Za(
            u,
            o,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Jc(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && Hu(n));
  }
  function Wc(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Hu(t));
  }
  function Ba(t, e, n, a) {
    var u = (n & 335544064) === n;
    if (e.subtreeFlags & (u ? 10262 : 10256))
      for (e = e.child; e !== null; )
        gm(
          t,
          e,
          n,
          a
        ), e = e.sibling;
    else u && am(e);
  }
  function gm(t, e, n, a) {
    var u = (n & 335544064) === n;
    u && e.alternate === null && e.return !== null && e.return.alternate !== null && xr(e);
    var o = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ba(
          t,
          e,
          n,
          a
        ), o & 2048 && Wu(9, e);
        break;
      case 1:
        Ba(
          t,
          e,
          n,
          a
        );
        break;
      case 3:
        Ba(
          t,
          e,
          n,
          a
        ), u && Qc && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), o & 2048 && (o = null, e.alternate !== null && (o = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== o && (e.refCount++, o != null && Hu(o)));
        break;
      case 12:
        if (o & 2048) {
          Ba(
            t,
            e,
            n,
            a
          ), o = e.stateNode;
          try {
            var f = e.memoizedProps, p = f.id, E = f.onPostCommit;
            typeof E == "function" && E(
              p,
              e.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (_) {
            ze(e, e.return, _);
          }
        } else
          Ba(
            t,
            e,
            n,
            a
          );
        break;
      case 31:
        Ba(
          t,
          e,
          n,
          a
        );
        break;
      case 13:
        Ba(
          t,
          e,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, p = e.alternate, e.memoizedState !== null ? (u && p !== null && p.memoizedState === null && xr(p), f._visibility & 2 ? Ba(
          t,
          e,
          n,
          a
        ) : Iu(
          t,
          e
        )) : (u && p !== null && p.memoizedState !== null && xr(e), f._visibility & 2 ? Ba(
          t,
          e,
          n,
          a
        ) : (f._visibility |= 2, Ii(
          t,
          e,
          n,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && Jc(p, e);
        break;
      case 24:
        Ba(
          t,
          e,
          n,
          a
        ), o & 2048 && Wc(e.alternate, e);
        break;
      case 30:
        u && (o = e.alternate, o !== null && (ll(o.child, !0), ll(e.child, !0))), Ba(
          t,
          e,
          n,
          a
        );
        break;
      default:
        Ba(
          t,
          e,
          n,
          a
        );
    }
  }
  function Ii(t, e, n, a, u) {
    for (u = u && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var o = t, f = e, p = n, E = a, _ = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Ii(
            o,
            f,
            p,
            E,
            u
          ), Wu(8, f);
          break;
        case 23:
          break;
        case 22:
          var X = f.stateNode;
          f.memoizedState !== null ? X._visibility & 2 ? Ii(
            o,
            f,
            p,
            E,
            u
          ) : Iu(
            o,
            f
          ) : (X._visibility |= 2, Ii(
            o,
            f,
            p,
            E,
            u
          )), u && _ & 2048 && Jc(
            f.alternate,
            f
          );
          break;
        case 24:
          Ii(
            o,
            f,
            p,
            E,
            u
          ), u && _ & 2048 && Wc(f.alternate, f);
          break;
        default:
          Ii(
            o,
            f,
            p,
            E,
            u
          );
      }
      e = e.sibling;
    }
  }
  function Iu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, a = e, u = a.flags;
        switch (a.tag) {
          case 22:
            Iu(n, a), u & 2048 && Jc(
              a.alternate,
              a
            );
            break;
          case 24:
            Iu(n, a), u & 2048 && Wc(a.alternate, a);
            break;
          default:
            Iu(n, a);
        }
        e = e.sibling;
      }
  }
  var Ri = 8192;
  function zi(t, e, n) {
    if (t.subtreeFlags & Ri)
      for (t = t.child; t !== null; )
        vm(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function vm(t, e, n) {
    switch (t.tag) {
      case 26:
        zi(
          t,
          e,
          n
        ), t.flags & Ri && (t.memoizedState !== null ? pb(
          n,
          Qa,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Eg(n, t)));
        break;
      case 5:
        zi(
          t,
          e,
          n
        ), t.flags & Ri && (t = t.stateNode, (e & 335544128) === e && Eg(n, t));
        break;
      case 3:
      case 4:
        var a = Qa;
        Qa = oo(t.stateNode.containerInfo), zi(
          t,
          e,
          n
        ), Qa = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Ri, Ri = 16777216, zi(
          t,
          e,
          n
        ), Ri = a) : zi(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Ri) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var u = t.stateNode;
          u.paired = null, xa === null && (xa = /* @__PURE__ */ new Map()), xa.set(a, u);
        }
        zi(
          t,
          e,
          n
        );
        break;
      default:
        zi(
          t,
          e,
          n
        );
    }
  }
  function pm(t) {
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
          Gn = a, bm(
            a,
            t
          );
        }
      pm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        ym(t), t = t.sibling;
  }
  function ym(t) {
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
          Gn = a, bm(
            a,
            t
          );
        }
      pm(t);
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
  function bm(t, e) {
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
          Hu(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Gn = a;
      else
        t: for (n = t; Gn !== null; ) {
          a = Gn;
          var u = a.sibling, o = a.return;
          if (rm(a), a === n) {
            Gn = null;
            break t;
          }
          if (u !== null) {
            u.return = o, Gn = u;
            break t;
          }
          Gn = o;
        }
    }
  }
  var dy = {
    getCacheForType: function(t) {
      var e = jn(zn), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return jn(zn).controller.signal;
    }
  }, hy = typeof WeakMap == "function" ? WeakMap : Map, Se = 0, qe = null, oe = null, ce = 0, Re = 0, wa = null, Wl = !1, tu = !1, $c = !1, Cl = 0, bn = 0, $l = 0, Ci = 0, Mr = 0, Sa = 0, eu = 0, eo = null, ha = null, Pc = !1, Ar = 0, xm = 0, Rr = 1 / 0, zr = null, Pl = null, hn = 0, Ka = null, Oi = null, rl = 0, Ic = 0, tf = null, wm = null, nu = null, au = null, lu = null, no = 0, Cr = null;
  function Ea() {
    return (Se & 2) !== 0 && ce !== 0 ? ce & -ce : it.T !== null ? ff() : gl();
  }
  function Sm() {
    if (Sa === 0)
      if ((ce & 536870912) === 0 || ie) {
        var t = An;
        An <<= 1, (An & 3932160) === 0 && (An = 262144), Sa = t;
      } else Sa = 536870912;
    return t = Yn.current, t !== null && (t.flags |= 32), Sa;
  }
  function iu(t, e) {
    if (e != null) {
      var n = t.stateNode, a = n.ref;
      a === null && (a = n.ref = ng(
        bl(t.memoizedProps, n)
      )), au === null && (au = []), au.push(e.bind(null, a));
    }
  }
  function ma(t, e, n) {
    (t === qe && (Re === 2 || Re === 9) || t.cancelPendingCommit !== null) && (uu(t, 0), Il(
      t,
      ce,
      Sa,
      !1
    )), vn(t, n), ((Se & 2) === 0 || t !== qe) && (t === qe && ((Se & 2) === 0 && (Ci |= n), bn === 4 && Il(
      t,
      ce,
      Sa,
      !1
    )), sl(t));
  }
  function Em(t, e, n) {
    if ((Se & 6) !== 0) throw Error(r(327));
    var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || wn(t, e), u = a ? vy(t, e) : nf(t, e, !0), o = a;
    do {
      if (u === 0) {
        tu && !a && Il(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, o && !my(n)) {
          u = nf(t, e, !1), o = !1;
          continue;
        }
        if (u === 2) {
          if (o = e, t.errorRecoveryDisabledLanes & o)
            var f = 0;
          else
            f = t.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            e = f;
            t: {
              var p = t;
              u = eo;
              var E = p.current.memoizedState.isDehydrated;
              if (E && (uu(p, f).flags |= 256), f = nf(
                p,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if ($c && !E) {
                  p.errorRecoveryDisabledLanes |= o, Ci |= o, u = 4;
                  break t;
                }
                o = ha, ha = u, o !== null && (ha === null ? ha = o : ha.push.apply(
                  ha,
                  o
                ));
              }
              u = f;
            }
            if (o = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          uu(t, 0), Il(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, o = u, o) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Il(
                a,
                e,
                Sa,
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
          if ((e & 62914560) === e && (u = Ar + 300 - Ct(), 10 < u)) {
            if (Il(
              a,
              e,
              Sa,
              !Wl
            ), na(a, 0, !0) !== 0) break t;
            rl = e, a.timeoutHandle = Sf(
              Tm.bind(
                null,
                a,
                n,
                ha,
                zr,
                Pc,
                e,
                Sa,
                Ci,
                eu,
                Wl,
                o,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break t;
          }
          Tm(
            a,
            n,
            ha,
            zr,
            Pc,
            e,
            Sa,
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
    sl(t);
  }
  function Tm(t, e, n, a, u, o, f, p, E, _, X, $, z, k) {
    t.timeoutHandle = -1;
    var pt = e.subtreeFlags, zt = (o & 335544064) === o;
    if ($ = null, (zt || pt & 8192 || (pt & 16785408) === 16785408) && ($ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ve
    }, xa = null, vm(
      e,
      o,
      $
    ), zt && (pt = $, zt = t.containerInfo, zt = (zt.nodeType === 9 ? zt : zt.ownerDocument).__reactViewTransition, zt != null && (pt.count++, pt.waitingForViewTransition = !0, pt = co.bind(pt), zt.finished.then(pt, pt))), pt = (o & 62914560) === o ? Ar - Ct() : (o & 4194048) === o ? xm - Ct() : 0, pt = yb(
      $,
      pt
    ), pt !== null)) {
      rl = o, t.cancelPendingCommit = pt(
        Nm.bind(
          null,
          t,
          e,
          o,
          n,
          a,
          u,
          f,
          p,
          E,
          _,
          X,
          $,
          null,
          z,
          k
        )
      ), Il(t, o, f, !_);
      return;
    }
    Nm(
      t,
      e,
      o,
      n,
      a,
      u,
      f,
      p,
      E,
      _,
      X,
      $
    );
  }
  function my(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var u = n[a], o = u.getSnapshot;
          u = u.value;
          try {
            if (!ya(o(), u)) return !1;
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
    e = Ra(t, e), e &= ~Mr, e &= ~Ci, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var u = e; 0 < u; ) {
      var o = 31 - Ft(u), f = 1 << o;
      a[o] = -1, u &= ~f;
    }
    n !== 0 && se(t, n, e);
  }
  function Or() {
    return (Se & 6) === 0 ? (ao(0), !1) : !0;
  }
  function ef() {
    if (oe !== null) {
      if (Re === 0)
        var t = oe.return;
      else
        t = oe, El = pi = null, sc(t), Qi = null, Gu = 0, t = oe;
      for (; t !== null; )
        Z0(t.alternate, t), t = t.return;
      oe = null;
    }
  }
  function uu(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, ky(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), rl = 0, ef(), qe = t, oe = n = wl(t.current, null), ce = e, Re = 0, wa = null, Wl = !1, tu = wn(t, e), $c = !1, eu = Sa = Mr = Ci = $l = bn = 0, ha = eo = null, Pc = !1, Cl = Ra(t, e), ko(), n;
  }
  function Mm(t, e) {
    te = null, it.H = sr, e === Vi || e === Jo ? (e = Nh(), Re = 3) : e === Ws ? (e = Nh(), Re = 4) : Re = e === Tc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, wa = e, oe === null && (bn = 1, cr(
      t,
      Oa(e, t.current)
    ));
  }
  function Am() {
    var t = Yn.current;
    return t === null ? !0 : (ce & 4194048) === ce ? Wn === null : (ce & 62914560) === ce || (ce & 536870912) !== 0 ? t === Wn : !1;
  }
  function Rm() {
    var t = it.H;
    return it.H = sr, t === null ? sr : t;
  }
  function zm() {
    var t = it.A;
    return it.A = dy, t;
  }
  function _r() {
    bn = 4, Wl || (ce & 4194048) !== ce && Yn.current !== null || (tu = !0), ($l & 134217727) === 0 && (Ci & 134217727) === 0 || qe === null || Il(
      qe,
      ce,
      Sa,
      !1
    );
  }
  function nf(t, e, n) {
    var a = Se;
    Se |= 2;
    var u = Rm(), o = zm();
    (qe !== t || ce !== e) && (zr = null, uu(t, e)), e = !1;
    var f = bn;
    t: do
      try {
        if (Re !== 0 && oe !== null) {
          var p = oe, E = wa;
          switch (Re) {
            case 8:
              ef(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Yn.current === null && (e = !0);
              var _ = Re;
              if (Re = 0, wa = null, ou(t, p, E, _), n && tu) {
                f = 0;
                break t;
              }
              break;
            default:
              _ = Re, Re = 0, wa = null, ou(t, p, E, _);
          }
        }
        gy(), f = bn;
        break;
      } catch (X) {
        Mm(t, X);
      }
    while (!0);
    return e && t.shellSuspendCounter++, El = pi = null, Se = a, it.H = u, it.A = o, oe === null && (qe = null, ce = 0, ko()), f;
  }
  function gy() {
    for (; oe !== null; ) Cm(oe);
  }
  function vy(t, e) {
    var n = Se;
    Se |= 2;
    var a = Rm(), u = zm();
    qe !== t || ce !== e ? (zr = null, Rr = Ct() + 500, uu(t, e)) : tu = wn(
      t,
      e
    );
    t: do
      try {
        if (Re !== 0 && oe !== null) {
          e = oe;
          var o = wa;
          e: switch (Re) {
            case 1:
              Re = 0, wa = null, ou(t, e, o, 1);
              break;
            case 2:
            case 9:
              if (Oh(o)) {
                Re = 0, wa = null, Om(e);
                break;
              }
              e = function() {
                Re !== 2 && Re !== 9 || qe !== t || (Re = 7), sl(t);
              }, o.then(e, e);
              break t;
            case 3:
              Re = 7;
              break t;
            case 4:
              Re = 5;
              break t;
            case 7:
              Oh(o) ? (Re = 0, wa = null, Om(e)) : (Re = 0, wa = null, ou(t, e, o, 7));
              break;
            case 5:
              var f = null;
              switch (oe.tag) {
                case 26:
                  f = oe.memoizedState;
                case 5:
                case 27:
                  var p = oe;
                  if (f ? wg(f) : p.stateNode.complete) {
                    Re = 0, wa = null;
                    var E = p.sibling;
                    if (E !== null) oe = E;
                    else {
                      var _ = p.return;
                      _ !== null ? (oe = _, Nr(_)) : oe = null;
                    }
                    break e;
                  }
              }
              Re = 0, wa = null, ou(t, e, o, 5);
              break;
            case 6:
              Re = 0, wa = null, ou(t, e, o, 6);
              break;
            case 8:
              ef(), bn = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        py();
        break;
      } catch (X) {
        Mm(t, X);
      }
    while (!0);
    return El = pi = null, it.H = a, it.A = u, Se = n, oe !== null ? 0 : (qe = null, ce = 0, ko(), bn);
  }
  function py() {
    for (; oe !== null && !Aa(); )
      Cm(oe);
  }
  function Cm(t) {
    var e = V0(t.alternate, t, Cl);
    t.memoizedProps = t.pendingProps, e === null ? Nr(t) : oe = e;
  }
  function Om(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = k0(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          ce
        );
        break;
      case 11:
        e = k0(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          ce
        );
        break;
      case 5:
        sc(e);
        var a = e;
        a === kn && (ie ? (Fo(a), a.tag === 5 && a.stateNode != null && (je = a.stateNode)) : (Fo(a), ie = !0));
      default:
        Z0(n, e), e = oe = bh(e, Cl), e = V0(n, e, Cl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Nr(t) : oe = e;
  }
  function ou(t, e, n, a) {
    El = pi = null, sc(e), Qi = null, Gu = 0;
    var u = e.return;
    try {
      if (ly(
        t,
        u,
        e,
        n,
        ce
      )) {
        bn = 1, cr(
          t,
          Oa(n, t.current)
        ), oe = null;
        return;
      }
    } catch (o) {
      if (u !== null) throw oe = u, o;
      bn = 1, cr(
        t,
        Oa(n, t.current)
      ), oe = null;
      return;
    }
    e.flags & 32768 ? (ie || a === 1 ? t = !0 : tu || (ce & 536870912) !== 0 ? t = !1 : (Wl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Yn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), _m(e, t)) : Nr(e);
  }
  function Nr(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        _m(
          e,
          Wl
        );
        return;
      }
      t = e.return;
      var n = ry(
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
  function _m(t, e) {
    do {
      var n = sy(t.alternate, t);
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
  function Nm(t, e, n, a, u, o, f, p, E, _, X, $) {
    t.cancelPendingCommit = null;
    do
      Dr();
    while (hn !== 0);
    if ((Se & 6) !== 0) throw Error(r(327));
    if (e !== null) {
      if (e === t.current) throw Error(r(177));
      t === qe && (oe = qe = null, ce = 0), Oi = e, Ka = t, rl = n, tf = u, wm = a, yy(
        t,
        e,
        n,
        f,
        p,
        E,
        $
      );
    }
  }
  function yy(t, e, n, a, u, o, f) {
    var p = e.lanes | e.childLanes;
    if (Ic = p, p |= Hs, ml(
      t,
      n,
      p,
      a,
      u,
      o
    ), au = null, (n & 335544064) === n ? (lu = Q1(t), a = 10262) : (lu = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Ty(ue, function() {
      return of(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), yr = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = it.T, it.T = null, u = St.p, St.p = 2, o = Se, Se |= 4;
      try {
        cy(t, e, n);
      } finally {
        Se = o, St.p = u, it.T = a;
      }
    }
    hn = 1, yr ? nu = Fy(
      f,
      t.containerInfo,
      lu,
      af,
      lf,
      xy,
      uf,
      of,
      by
    ) : (af(), lf(), uf());
  }
  function by(t) {
    if (hn !== 0) {
      var e = Ka.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function xy() {
    hn === 3 && (hn = 0, mm(Oi, Ka), hn = 4);
  }
  function af() {
    if (hn === 1) {
      hn = 0;
      var t = Ka, e = Oi, n = rl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = it.T, it.T = null;
        var u = St.p;
        St.p = 2;
        var o = Se;
        Se |= 4;
        try {
          Pu = wr = !1, dm(e, t, n), n = bf;
          var f = sh(t.containerInfo), p = n.focusedElem, E = n.selectionRange;
          if (f !== p && p && p.ownerDocument && rh(
            p.ownerDocument.documentElement,
            p
          )) {
            if (E !== null && Ns(p)) {
              var _ = E.start, X = E.end;
              if (X === void 0 && (X = _), "selectionStart" in p)
                p.selectionStart = _, p.selectionEnd = Math.min(
                  X,
                  p.value.length
                );
              else {
                var $ = p.ownerDocument || document, z = $ && $.defaultView || window;
                if (z.getSelection) {
                  var k = z.getSelection(), pt = p.textContent.length, zt = Math.min(E.start, pt), ee = E.end === void 0 ? zt : Math.min(E.end, pt);
                  !k.extend && zt > ee && (f = ee, ee = zt, zt = f);
                  var O = oh(
                    p,
                    zt
                  ), A = oh(
                    p,
                    ee
                  );
                  if (O && A && (k.rangeCount !== 1 || k.anchorNode !== O.node || k.anchorOffset !== O.offset || k.focusNode !== A.node || k.focusOffset !== A.offset)) {
                    var U = $.createRange();
                    U.setStart(O.node, O.offset), k.removeAllRanges(), zt > ee ? (k.addRange(U), k.extend(A.node, A.offset)) : (U.setEnd(A.node, A.offset), k.addRange(U));
                  }
                }
              }
            }
            for ($ = [], k = p; k = k.parentNode; )
              k.nodeType === 1 && $.push({
                element: k,
                left: k.scrollLeft,
                top: k.scrollTop
              });
            for (typeof p.focus == "function" && p.focus(), p = 0; p < $.length; p++) {
              var W = $[p];
              W.element.scrollLeft = W.left, W.element.scrollTop = W.top;
            }
          }
          gu = !!yf, bf = yf = null;
        } finally {
          Se = o, St.p = u, it.T = a;
        }
      }
      t.current = e, hn = 2;
    }
  }
  function lf() {
    if (hn === 2) {
      hn = 0;
      var t = Ka, e = Oi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = it.T, it.T = null;
        var a = St.p;
        St.p = 2;
        var u = Se;
        Se |= 4;
        try {
          um(t, e.alternate, e);
        } finally {
          Se = u, St.p = a, it.T = n;
        }
      }
      hn = 3;
    }
  }
  function uf() {
    if (hn === 4 || hn === 3) {
      hn = 0;
      var t = nu;
      nu = null, at();
      var e = Ka, n = Oi, a = rl, u = wm, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? hn = 5 : (hn = 0, Oi = Ka = null, Dm(e, e.pendingLanes)), o = e.pendingLanes, o === 0 && (Pl = null), Dl(a), n = n.stateNode, Pe && typeof Pe.onCommitFiberRoot == "function")
        try {
          Pe.onCommitFiberRoot(
            $e,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        n = it.T, o = St.p, St.p = 2, it.T = null;
        try {
          for (var f = e.onRecoverableError, p = 0; p < u.length; p++) {
            var E = u[p];
            f(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          it.T = n, St.p = o;
        }
      }
      if (u = au, f = lu, lu = null, u !== null && (au = null, f === null && (f = []), t !== null))
        for (E = 0; E < u.length; E++)
          n = (0, u[E])(
            f
          ), n !== void 0 && t.finished.finally(n);
      (rl & 3) !== 0 && Dr(), sl(e), o = e.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? e === Cr ? no++ : (no = 0, Cr = e) : (no = 0, Cr = null), ao(0);
    }
  }
  function Dm(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Hu(e)));
  }
  function Dr() {
    return nu !== null && (nu.skipTransition(), nu = null), af(), lf(), uf(), of();
  }
  function of() {
    if (hn !== 5) return !1;
    var t = Ka, e = Ic;
    Ic = 0;
    var n = Dl(rl), a = it.T, u = St.p;
    try {
      St.p = 32 > n ? 32 : n, it.T = null, n = tf, tf = null;
      var o = Ka, f = rl;
      if (hn = 0, Oi = Ka = null, rl = 0, (Se & 6) !== 0) throw Error(r(331));
      var p = Se;
      if (Se |= 4, ym(o.current), gm(
        o,
        o.current,
        f,
        n
      ), Se = p, ao(0, !1), Pe && typeof Pe.onPostCommitFiberRoot == "function")
        try {
          Pe.onPostCommitFiberRoot($e, o);
        } catch {
        }
      return !0;
    } finally {
      St.p = u, it.T = a, Dm(t, e);
    }
  }
  function Bm(t, e, n) {
    e = Oa(n, e), e = Ec(t.stateNode, e, 2), t = Fl(t, e, 2), t !== null && (vn(t, 2), sl(t));
  }
  function ze(t, e, n) {
    if (t.tag === 3)
      Bm(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Bm(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Pl === null || !Pl.has(a))) {
            t = Oa(n, t), n = O0(2), a = Fl(e, n, 2), a !== null && (_0(
              n,
              a,
              e,
              t
            ), vn(a, 2), sl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function rf(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new hy();
      var u = /* @__PURE__ */ new Set();
      a.set(e, u);
    } else
      u = a.get(e), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(e, u));
    u.has(n) || ($c = !0, u.add(n), t = wy.bind(null, t, e, n), e.then(t, t));
  }
  function wy(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, qe === t && (ce & n) === n && ((bn === 4 || bn === 3 && (ce & 62914560) === ce && 300 > Ct() - Ar) && (Se & 2) === 0 ? uu(t, 0) : Mr |= n, eu === ce && (eu = 0)), sl(t);
  }
  function Um(t, e) {
    e === 0 && (e = $a()), t = mi(t, e), t !== null && (vn(t, e), sl(t));
  }
  function Sy(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), Um(t, n);
  }
  function Ey(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, u = t.memoizedState;
        u !== null && (n = u.retryLane);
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
    a !== null && a.delete(e), Um(t, n);
  }
  function Ty(t, e) {
    return ta(t, e);
  }
  var ru = null, su = null, sf = !1, Br = !1, cf = !1, ti = 0;
  function sl(t) {
    t !== su && t.next === null && (su === null ? ru = su = t : su = su.next = t), Br = !0, sf || (sf = !0, Ay());
  }
  function ao(t, e) {
    if (!cf && Br) {
      cf = !0;
      do
        for (var n = !1, a = ru; a !== null; ) {
          if (t !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var o = 0;
            else {
              var f = a.suspendedLanes, p = a.pingedLanes;
              o = (1 << 31 - Ft(42 | t) + 1) - 1, o &= u & ~(f & ~p), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, qm(a, o));
          } else
            o = ce, o = na(
              a,
              a === qe ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || wn(a, o) || (n = !0, qm(a, o));
          a = a.next;
        }
      while (n);
      cf = !1;
    }
  }
  function My() {
    Lm();
  }
  function Lm() {
    Br = sf = !1;
    var t = 0;
    ti !== 0 && Hy() && (t = ti);
    for (var e = Ct(), n = null, a = ru; a !== null; ) {
      var u = a.next, o = Hm(a, e);
      o === 0 ? (a.next = null, n === null ? ru = u : n.next = u, u === null && (su = n)) : (n = a, (t !== 0 || (o & 3) !== 0) && (Br = !0)), a = u;
    }
    hn !== 0 && hn !== 5 || ao(t), ti !== 0 && (ti = 0);
  }
  function Hm(t, e) {
    for (var n = t.suspendedLanes, a = t.pingedLanes, u = t.expirationTimes, o = t.pendingLanes & -62914561; 0 < o; ) {
      var f = 31 - Ft(o), p = 1 << f, E = u[f];
      E === -1 ? ((p & n) === 0 || (p & a) !== 0) && (u[f] = aa(p, e)) : E <= e && (t.expiredLanes |= p), o &= ~p;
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
      return a = km.bind(null, t), n = ta(n, a), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return a !== null && a !== null && ea(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function km(t, e) {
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
    ), a === 0 ? null : (Em(t, a, e), Hm(t, Ct()), t.callbackNode != null && t.callbackNode === n ? km.bind(null, t) : null);
  }
  function qm(t, e) {
    if (Dr()) return null;
    Em(t, e, !0);
  }
  function Ay() {
    qy(function() {
      (Se & 6) !== 0 ? ta(
        ae,
        My
      ) : Lm();
    });
  }
  function ff() {
    if (ti === 0) {
      var t = xi;
      t === 0 && (t = en, en <<= 1, (en & 261888) === 0 && (en = 256)), ti = t;
    }
    return ti;
  }
  function Gm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : un(t);
  }
  function Ry(t, e, n, a, u) {
    if (e === "submit" && n && n.stateNode === u) {
      var o = Gm(
        (u[S] || null).action
      ), f = a.submitter;
      f && (e = (e = f[S] || null) ? Gm(e.formAction) : f.getAttribute("formAction"), e !== null && (o = e, f = null));
      var p = new Bo(
        "action",
        "action",
        null,
        a,
        u
      );
      t.push({
        event: p,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ti !== 0) {
                  var E = new FormData(u, f);
                  yc(
                    n,
                    {
                      pending: !0,
                      data: E,
                      method: u.method,
                      action: o
                    },
                    null,
                    E
                  );
                }
              } else
                typeof o == "function" && (p.preventDefault(), E = new FormData(u, f), yc(
                  n,
                  {
                    pending: !0,
                    data: E,
                    method: u.method,
                    action: o
                  },
                  o,
                  E
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var df = 0; df < Ls.length; df++) {
    var hf = Ls[df], zy = hf.toLowerCase(), Cy = hf[0].toUpperCase() + hf.slice(1);
    Fa(
      zy,
      "on" + Cy
    );
  }
  Fa(dh, "onAnimationEnd"), Fa(hh, "onAnimationIteration"), Fa(mh, "onAnimationStart"), Fa("dblclick", "onDoubleClick"), Fa("focusin", "onFocus"), Fa("focusout", "onBlur"), Fa(k1, "onTransitionRun"), Fa(q1, "onTransitionStart"), Fa(G1, "onTransitionCancel"), Fa(gh, "onTransitionEnd"), Qe("onMouseEnter", ["mouseout", "mouseover"]), Qe("onMouseLeave", ["mouseout", "mouseover"]), Qe("onPointerEnter", ["pointerout", "pointerover"]), Qe("onPointerLeave", ["pointerout", "pointerover"]), Ee(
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
  ), Oy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(lo)
  );
  function Xm(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n], u = a.event;
      a = a.listeners;
      t: {
        var o = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var p = a[f], E = p.instance, _ = p.currentTarget;
            if (p = p.listener, E !== o && u.isPropagationStopped())
              break t;
            o = p, u.currentTarget = _;
            try {
              o(u);
            } catch (X) {
              Ho(X);
            }
            u.currentTarget = null, o = E;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (p = a[f], E = p.instance, _ = p.currentTarget, p = p.listener, E !== o && u.isPropagationStopped())
              break t;
            o = p, u.currentTarget = _;
            try {
              o(u);
            } catch (X) {
              Ho(X);
            }
            u.currentTarget = null, o = E;
          }
      }
    }
  }
  function re(t, e) {
    var n = e[Y];
    n === void 0 && (n = e[Y] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    n.has(a) || (jm(e, t, 2, !1), n.add(a));
  }
  function mf(t, e, n) {
    var a = 0;
    e && (a |= 4), jm(
      n,
      t,
      a,
      e
    );
  }
  var Ur = "_reactListening" + Math.random().toString(36).slice(2);
  function gf(t) {
    if (!t[Ur]) {
      t[Ur] = !0, Dt.forEach(function(n) {
        n !== "selectionchange" && (Oy.has(n) || mf(n, !1, t), mf(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ur] || (e[Ur] = !0, mf("selectionchange", !1, e));
    }
  }
  function jm(t, e, n, a) {
    switch (_g(e)) {
      case 2:
        var u = Sb;
        break;
      case 8:
        u = Eb;
        break;
      default:
        u = Uf;
    }
    n = u.bind(
      null,
      e,
      n,
      t
    ), u = void 0, !Bl || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (u = !0), a ? u !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: u
    }) : t.addEventListener(e, n, !0) : u !== void 0 ? t.addEventListener(e, n, {
      passive: u
    }) : t.addEventListener(e, n, !1);
  }
  function vf(t, e, n, a, u) {
    var o = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var p = a.stateNode.containerInfo;
          if (p === u) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var E = f.tag;
              if ((E === 3 || E === 4) && f.stateNode.containerInfo === u)
                return;
              f = f.return;
            }
          for (; p !== null; ) {
            if (f = ht(p), f === null) return;
            if (E = f.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              a = o = f;
              continue t;
            }
            p = p.parentNode;
          }
        }
        a = a.return;
      }
    Be(function() {
      var _ = o, X = Ya(n), $ = [];
      t: {
        var z = vh.get(t);
        if (z !== void 0) {
          var k = Bo, pt = t;
          switch (t) {
            case "keypress":
              if (No(n) === 0) break t;
            case "keydown":
            case "keyup":
              k = m1;
              break;
            case "focusin":
              pt = "focus", k = As;
              break;
            case "focusout":
              pt = "blur", k = As;
              break;
            case "beforeblur":
            case "afterblur":
              k = As;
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
              k = Vd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              k = n1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k = b1;
              break;
            case dh:
            case hh:
            case mh:
              k = i1;
              break;
            case gh:
              k = w1;
              break;
            case "scroll":
            case "scrollend":
              k = t1;
              break;
            case "wheel":
              k = E1;
              break;
            case "copy":
            case "cut":
            case "paste":
              k = o1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              k = Zd;
              break;
            case "submit":
              k = p1;
              break;
            case "toggle":
            case "beforetoggle":
              k = M1;
          }
          var zt = (e & 4) !== 0, ee = !zt && (t === "scroll" || t === "scrollend"), O = zt ? z !== null ? z + "Capture" : null : z;
          zt = [];
          for (var A = _, U; A !== null; ) {
            var W = A;
            if (U = W.stateNode, W = W.tag, W !== 5 && W !== 26 && W !== 27 || U === null || O === null || (W = la(A, O), W != null && zt.push(
              io(A, W, U)
            )), ee) break;
            A = A.return;
          }
          0 < zt.length && (z = new k(
            z,
            pt,
            null,
            n,
            X
          ), $.push({ event: z, listeners: zt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (k = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", k && n !== ja && (pt = n.relatedTarget || n.fromElement) && (ht(pt) || pt[j]))
            break t;
          (z || k) && (pt = X.window === X ? X : (k = X.ownerDocument) ? k.defaultView || k.parentWindow : window, z ? (k = n.relatedTarget || n.toElement, z = _, k = k ? ht(k) : null, k !== null && (ee = d(k), zt = k.tag, k !== ee || zt !== 5 && zt !== 27 && zt !== 6) && (k = null)) : (z = null, k = _), z !== k && (zt = Vd, W = "onMouseLeave", O = "onMouseEnter", A = "mouse", (t === "pointerout" || t === "pointerover") && (zt = Zd, W = "onPointerLeave", O = "onPointerEnter", A = "pointer"), ee = z == null ? pt : wt(z), U = k == null ? pt : wt(k), pt = new zt(
            W,
            A + "leave",
            z,
            n,
            X
          ), pt.target = ee, pt.relatedTarget = U, W = null, ht(X) === _ && (zt = new zt(
            O,
            A + "enter",
            k,
            n,
            X
          ), zt.target = U, zt.relatedTarget = ee, W = zt), ee = W, zt = z && k ? I(
            z,
            k,
            _y
          ) : null, z !== null && Ym(
            $,
            pt,
            z,
            zt,
            !1
          ), k !== null && ee !== null && Ym(
            $,
            ee,
            k,
            zt,
            !0
          )));
        }
        t: {
          if (z = _ ? wt(_) : window, k = z.nodeName && z.nodeName.toLowerCase(), k === "select" || k === "input" && z.type === "file")
            var Tt = eh;
          else if (Id(z))
            if (nh)
              Tt = U1;
            else {
              Tt = D1;
              var fe = N1;
            }
          else
            k = z.nodeName, !k || k.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? _ && za(_.elementType) && (Tt = eh) : Tt = B1;
          if (Tt && (Tt = Tt(t, _))) {
            th(
              $,
              Tt,
              n,
              X
            );
            break t;
          }
          fe && fe(t, z, _);
        }
        switch (fe = _ ? wt(_) : window, t) {
          case "focusin":
            (Id(fe) || fe.contentEditable === "true") && (Hi = fe, Ds = _, Bu = null);
            break;
          case "focusout":
            Bu = Ds = Hi = null;
            break;
          case "mousedown":
            Bs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Bs = !1, ch($, n, X);
            break;
          case "selectionchange":
            if (H1) break;
          case "keydown":
          case "keyup":
            ch($, n, X);
        }
        var Lt;
        if (zs)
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
          Li ? $d(t, n) && (Qt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (Qt = "onCompositionStart");
        Qt && (Kd && n.locale !== "ko" && (Li || Qt !== "onCompositionStart" ? Qt === "onCompositionEnd" && Li && (Lt = Yd()) : (Ul = X, Es = "value" in Ul ? Ul.value : Ul.textContent, Li = !0)), fe = Lr(_, Qt), 0 < fe.length && (Qt = new Qd(
          Qt,
          t,
          null,
          n,
          X
        ), $.push({ event: Qt, listeners: fe }), Lt ? Qt.data = Lt : (Lt = Pd(n), Lt !== null && (Qt.data = Lt)))), (Lt = R1 ? z1(t, n) : C1(t, n)) && (Qt = Lr(_, "onBeforeInput"), 0 < Qt.length && (fe = new Qd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          X
        ), $.push({
          event: fe,
          listeners: Qt
        }), fe.data = Lt)), Ry(
          $,
          t,
          _,
          n,
          X
        );
      }
      Xm($, e);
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
      var u = t, o = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || o === null || (u = la(t, n), u != null && a.unshift(
        io(t, u, o)
      ), u = la(t, e), u != null && a.push(
        io(t, u, o)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function _y(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Ym(t, e, n, a, u) {
    for (var o = e._reactName, f = []; n !== null && n !== a; ) {
      var p = n, E = p.alternate, _ = p.stateNode;
      if (p = p.tag, E !== null && E === a) break;
      p !== 5 && p !== 26 && p !== 27 || _ === null || (E = _, u ? (_ = la(n, o), _ != null && f.unshift(
        io(n, _, E)
      )) : u || (_ = la(n, o), _ != null && f.push(
        io(n, _, E)
      ))), n = n.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var Ny = /\r\n?/g, Dy = /\u0000|\uFFFD/g;
  function Fm(t) {
    return (typeof t == "string" ? t : "" + t).replace(Ny, `
`).replace(Dy, "");
  }
  function Vm(t, e) {
    return e = Fm(e), Fm(t) === e;
  }
  function Ce(t, e, n, a, u, o) {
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
        va(t, a, o);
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
          typeof o == "function" && (n === "formAction" ? (e !== "input" && Ce(t, e, "name", u.name, u, null), Ce(
            t,
            e,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Ce(
            t,
            e,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Ce(
            t,
            e,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Ce(t, e, "encType", u.encType, u, null), Ce(t, e, "method", u.method, u, null), Ce(t, e, "target", u.target, u, null)));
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
            if (u.children != null) throw Error(r(60));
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
          n = pa.get(n) || n, ke(t, n, a);
        else return;
    }
    Gt = !0;
  }
  function pf(t, e, n, a, u, o) {
    switch (n) {
      case "style":
        va(t, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(r(60));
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
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), o = n.slice(2, u ? n.length - 7 : void 0), e = t[S] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(o, e, u), typeof a == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(o, a, u);
              break t;
            }
            Gt = !0, n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : ke(t, n, a);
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
        var a = !1, u = !1, o;
        for (o in n)
          if (n.hasOwnProperty(o)) {
            var f = n[o];
            if (f != null)
              switch (o) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, e));
                default:
                  Ce(t, e, o, f, n, null);
              }
          }
        u && Ce(t, e, "srcSet", n.srcSet, n, null), a && Ce(t, e, "src", n.src, n, null);
        return;
      case "input":
        re("invalid", t);
        var p = o = f = u = null, E = null, _ = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var X = n[a];
            if (X != null)
              switch (a) {
                case "name":
                  u = X;
                  break;
                case "type":
                  f = X;
                  break;
                case "checked":
                  E = X;
                  break;
                case "defaultChecked":
                  _ = X;
                  break;
                case "value":
                  o = X;
                  break;
                case "defaultValue":
                  p = X;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (X != null)
                    throw Error(r(137, e));
                  break;
                default:
                  Ce(t, e, a, X, n, null);
              }
          }
        Ke(
          t,
          o,
          p,
          E,
          _,
          f,
          u,
          !1
        );
        return;
      case "select":
        re("invalid", t), a = f = o = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (p = n[u], p != null))
            switch (u) {
              case "value":
                o = p;
                break;
              case "defaultValue":
                f = p;
                break;
              case "multiple":
                a = p;
              default:
                Ce(t, e, u, p, n, null);
            }
        e = o, n = f, t.multiple = !!a, e != null ? Kn(t, !!a, e, !1) : n != null && Kn(t, !!a, n, !0);
        return;
      case "textarea":
        re("invalid", t), o = u = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (p = n[f], p != null))
            switch (f) {
              case "value":
                a = p;
                break;
              case "defaultValue":
                u = p;
                break;
              case "children":
                o = p;
                break;
              case "dangerouslySetInnerHTML":
                if (p != null) throw Error(r(91));
                break;
              default:
                Ce(t, e, f, p, n, null);
            }
        Ia(t, a, u, o);
        return;
      case "option":
        for (E in n)
          n.hasOwnProperty(E) && (a = n[E], a != null) && (E === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : Ce(t, e, E, a, n, null));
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
                Ce(t, e, _, a, n, null);
            }
        return;
      default:
        if (za(e)) {
          for (X in n)
            n.hasOwnProperty(X) && (a = n[X], a !== void 0 && pf(
              t,
              e,
              X,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (p in n)
      n.hasOwnProperty(p) && (a = n[p], a != null && Ce(t, e, p, a, n, null));
  }
  var By = {};
  function Uy(t, e, n, a) {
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
        var u = null, o = null, f = null, p = null, E = null, _ = null, X = null;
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
                a.hasOwnProperty(k) || Ce(t, e, k, null, a, $);
            }
        }
        for (var z in a) {
          var k = a[z];
          if ($ = n[z], a.hasOwnProperty(z) && (k != null || $ != null))
            switch (z) {
              case "type":
                k !== $ && (Gt = !0), o = k;
                break;
              case "name":
                k !== $ && (Gt = !0), u = k;
                break;
              case "checked":
                k !== $ && (Gt = !0), _ = k;
                break;
              case "defaultChecked":
                k !== $ && (Gt = !0), X = k;
                break;
              case "value":
                k !== $ && (Gt = !0), f = k;
                break;
              case "defaultValue":
                k !== $ && (Gt = !0), p = k;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (k != null)
                  throw Error(r(137, e));
                break;
              default:
                k !== $ && Ce(
                  t,
                  e,
                  z,
                  k,
                  a,
                  $
                );
            }
        }
        ye(
          t,
          f,
          p,
          E,
          _,
          X,
          o,
          u
        );
        return;
      case "select":
        k = f = p = z = null;
        for (o in n)
          if (E = n[o], n.hasOwnProperty(o) && E != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                k = E;
              default:
                a.hasOwnProperty(o) || Ce(
                  t,
                  e,
                  o,
                  null,
                  a,
                  E
                );
            }
        for (u in a)
          if (o = a[u], E = n[u], a.hasOwnProperty(u) && (o != null || E != null))
            switch (u) {
              case "value":
                o !== E && (Gt = !0), z = o;
                break;
              case "defaultValue":
                o !== E && (Gt = !0), p = o;
                break;
              case "multiple":
                o !== E && (Gt = !0), f = o;
              default:
                o !== E && Ce(
                  t,
                  e,
                  u,
                  o,
                  a,
                  E
                );
            }
        e = p, n = f, a = k, z != null ? Kn(t, !!n, z, !1) : !!a != !!n && (e != null ? Kn(t, !!n, e, !0) : Kn(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        k = z = null;
        for (p in n)
          if (u = n[p], n.hasOwnProperty(p) && u != null && !a.hasOwnProperty(p))
            switch (p) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ce(t, e, p, null, a, u);
            }
        for (f in a)
          if (u = a[f], o = n[f], a.hasOwnProperty(f) && (u != null || o != null))
            switch (f) {
              case "value":
                u !== o && (Gt = !0), z = u;
                break;
              case "defaultValue":
                u !== o && (Gt = !0), k = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== o && Ce(t, e, f, u, a, o);
            }
        Ga(t, z, k);
        return;
      case "option":
        for (var pt in n)
          z = n[pt], n.hasOwnProperty(pt) && z != null && !a.hasOwnProperty(pt) && (pt === "selected" ? t.selected = !1 : Ce(
            t,
            e,
            pt,
            null,
            a,
            z
          ));
        for (E in a)
          z = a[E], k = n[E], a.hasOwnProperty(E) && z !== k && (z != null || k != null) && (E === "selected" ? (z !== k && (Gt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol") : Ce(
            t,
            e,
            E,
            z,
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
        for (var zt in n)
          z = n[zt], n.hasOwnProperty(zt) && z != null && !a.hasOwnProperty(zt) && Ce(t, e, zt, null, a, z);
        for (_ in a)
          if (z = a[_], k = n[_], a.hasOwnProperty(_) && z !== k && (z != null || k != null))
            switch (_) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(r(137, e));
                break;
              default:
                Ce(
                  t,
                  e,
                  _,
                  z,
                  a,
                  k
                );
            }
        return;
      default:
        if (za(e)) {
          for (var ee in n)
            z = n[ee], n.hasOwnProperty(ee) && z !== void 0 && !a.hasOwnProperty(ee) && pf(
              t,
              e,
              ee,
              void 0,
              a,
              z
            );
          for (X in a)
            z = a[X], k = n[X], !a.hasOwnProperty(X) || z === k || z === void 0 && k === void 0 || pf(
              t,
              e,
              X,
              z,
              a,
              k
            );
          return;
        }
    }
    for (var O in n)
      z = n[O], n.hasOwnProperty(O) && z != null && !a.hasOwnProperty(O) && Ce(t, e, O, null, a, z);
    for ($ in a)
      z = a[$], k = n[$], !a.hasOwnProperty($) || z === k || z == null && k == null || Ce(t, e, $, z, a, k);
  }
  function Qm(t) {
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
  function Ly() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var u = n[a], o = u.transferSize, f = u.initiatorType, p = u.duration;
        if (o && p && Qm(f)) {
          for (f = 0, p = u.responseEnd, a += 1; a < n.length; a++) {
            var E = n[a], _ = E.startTime;
            if (_ > p) break;
            var X = E.transferSize, $ = E.initiatorType;
            X && Qm($) && (E = E.responseEnd, f += X * (E < p ? 1 : (p - _) / (E - _)));
          }
          if (--a, e += 8 * (o + f) / (u.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var yf = null, bf = null;
  function uo(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function Zm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Km(t, e) {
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
  function Jm(t, e, n, a) {
    return n = uo(
      n
    ).createElement(t), n[b] = a, n[S] = e, Qn(n, t, e), Vt(n), n;
  }
  function xf(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var wf = null;
  function Hy() {
    var t = window.event;
    return t && t.type === "popstate" ? t === wf ? !1 : (wf = t, !0) : (wf = null, !1);
  }
  var Sf = typeof setTimeout == "function" ? setTimeout : void 0, ky = typeof clearTimeout == "function" ? clearTimeout : void 0, Wm = typeof Promise == "function" ? Promise : void 0, $m = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Sf, qy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Wm < "u" ? function(t) {
    return Wm.resolve(null).then(t).catch(Gy);
  } : Sf;
  function Gy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ei(t) {
    return t === "head";
  }
  function Pm(t, e) {
    var n = e, a = 0;
    do {
      var u = n.nextSibling;
      if (t.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (a === 0) {
            t.removeChild(u), vu(e);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Of(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Of(n);
          for (var o = n.firstChild; o; ) {
            var f = o.nextSibling, p = o.nodeName;
            o[et] || p === "SCRIPT" || p === "STYLE" || p === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = f;
          }
        } else
          n === "body" && Of(t.ownerDocument.body);
      n = u;
    } while (n);
    vu(e);
  }
  function Im(t, e) {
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
  function tg(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var u = a = 0; u < e.length; u++) {
          var o = e[u];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function eg(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Xy(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function Ef(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return Xy(e, n, t);
  }
  function jy(t) {
    return t.documentElement.clientHeight;
  }
  function Yy(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Fy(t, e, n, a, u, o, f, p, E) {
    var _ = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var X = _.startViewTransition({
        update: function() {
          var z = _.defaultView, k = z.navigation && z.navigation.transition, pt = _.fonts.status;
          a();
          var zt = [];
          if (pt === "loaded" && (jy(_), _.fonts.status === "loading" && zt.push(_.fonts.ready)), pt = zt.length, t !== null)
            for (var ee = t.suspenseyImages, O = 0, A = 0; A < ee.length; A++) {
              var U = ee[A];
              if (!U.complete) {
                var W = U.getBoundingClientRect();
                if (0 < W.bottom && 0 < W.right && W.top < z.innerHeight && W.left < z.innerWidth) {
                  if (O += Sg(U), O > qr) {
                    zt.length = pt;
                    break;
                  }
                  U = new Promise(
                    Yy.bind(U)
                  ), zt.push(U);
                }
              }
            }
          if (0 < zt.length)
            return z = Promise.race([
              Promise.all(zt),
              new Promise(function(Tt) {
                return setTimeout(Tt, 500);
              })
            ]).then(u, u), (k ? Promise.allSettled([k.finished, z]) : z).then(o, o);
          if (u(), k)
            return k.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      _.__reactViewTransition = X;
      var $ = [];
      return X.ready.then(
        function() {
          for (var z = _.documentElement.getAnimations({
            subtree: !0
          }), k = 0; k < z.length; k++) {
            var pt = z[k], zt = pt.effect, ee = zt.pseudoElement;
            if (ee != null && ee.startsWith("::view-transition")) {
              $.push(pt), pt = zt.getKeyframes();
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
              A && ee !== void 0 && O !== void 0 && (zt.setKeyframes(pt), A = getComputedStyle(
                zt.target,
                zt.pseudoElement
              ), A.width !== ee || A.height !== O) && (A = pt[0], A.width = ee, A.height = O, A = pt[pt.length - 1], A.width = ee, A.height = O, zt.setKeyframes(pt));
            }
          }
          f();
        },
        function(z) {
          _.__reactViewTransition === X && (_.__reactViewTransition = null);
          try {
            typeof z == "object" && z !== null && z.name === "InvalidStateError" && (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null), z !== null && E(z);
          } finally {
            a(), u(), f();
          }
        }
      ), X.finished.finally(function() {
        for (var z = 0; z < $.length; z++)
          $[z].cancel();
        _.__reactViewTransition === X && (_.__reactViewTransition = null), p();
      }), X;
    } catch {
      return a(), u(), f(), null;
    }
  }
  function _i(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  _i.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : lt({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, _i.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), a = [], u = 0; u < n.length; u++) {
      var o = n[u].effect;
      o !== null && o.target === t && o.pseudoElement === e && a.push(n[u]);
    }
    return a;
  }, _i.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ng(t) {
    return {
      name: t,
      group: new _i("group", t),
      imagePair: new _i("image-pair", t),
      old: new _i("old", t),
      new: new _i("new", t)
    };
  }
  function Ta(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Ta.prototype.addEventListener = function(t, e, n) {
    var a = null, u = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (lg(o, t, e, n) === -1) {
        var f = this, p = e;
        n != null && typeof n != "boolean" && n.once === !0 && (p = function(E) {
          f.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, E) : e.handleEvent(E);
        }), a !== null && (u = f.removeEventListener.bind(
          f,
          t,
          e,
          n
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = cu(n), o.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: p,
          cleanup: u
        }), v(
          this._fragmentFiber.child,
          !1,
          Vy,
          t,
          p,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function Vy(t, e, n, a) {
    return Q(t).addEventListener(
      e,
      n,
      a
    ), !1;
  }
  Ta.prototype.removeEventListener = function(t, e, n) {
    var a = this._eventListeners;
    if (a !== null && (e = lg(
      a,
      t,
      e,
      n
    ), e !== -1)) {
      var u = a[e];
      n = u.attachedListener;
      var o = u.cleanup;
      u = cu(u.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        Qy,
        t,
        n,
        u
      ), a.splice(e, 1), o !== null && o();
    }
  };
  function Qy(t, e, n, a) {
    return Q(t).removeEventListener(
      e,
      n,
      a
    ), !1;
  }
  function cu(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function ag(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function lg(t, e, n, a) {
    if (t.length === 0) return -1;
    a = ag(a);
    for (var u = 0; u < t.length; u++) {
      var o = t[u];
      if (o.type === e && o.listener === n && ag(o.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Ta.prototype.dispatchEvent = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = Q(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var u = 0; u < n.length; u++) {
          var o = n[u];
          a.addEventListener(
            o.type,
            o.attachedListener,
            cu(o.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), n)
        for (u = 0; u < n.length; u++)
          o = n[u], a.removeEventListener(
            o.type,
            o.attachedListener,
            cu(o.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Ta.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      ig,
      t,
      void 0,
      void 0
    );
  };
  function ig(t, e) {
    return t.tag === 6 ? !1 : (t = Q(t), lb(t, e));
  }
  Ta.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      Tf,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !ig(e[n], t); n--) ;
  };
  function Tf(t, e) {
    return e.push(t), !1;
  }
  Ta.prototype.blur = function() {
    var t = w(
      this._fragmentFiber
    );
    t !== null && (t = Q(t), t = uo(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      Zy,
      t,
      void 0,
      void 0
    ));
  };
  function Zy(t, e) {
    return t.tag === 6 ? !1 : (t = Q(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Ta.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      Ky,
      t,
      void 0,
      void 0
    );
  };
  function Ky(t, e) {
    return t.tag === 6 || (t = Q(t), e.observe(t)), !1;
  }
  Ta.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        Jy,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < Ja.length; n++) {
        var a = Ja[n];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ja[e++] = a;
      }
      Ja.length = e;
    }
  };
  function Jy(t, e) {
    return t.tag === 6 || (t = Q(t), e.unobserve(t)), !1;
  }
  var Ja = [], Mf = !1;
  function Wy(t, e, n) {
    Ja.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Mf || (Mf = !0, ib(function() {
      Mf = !1;
      var a = Ja;
      Ja = [];
      for (var u = 0; u < a.length; u++) {
        var o = a[u];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  Ta.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      $y,
      t,
      void 0,
      void 0
    ), t;
  };
  function $y(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = Q(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Ta.prototype.getRootNode = function(t) {
    var e = w(
      this._fragmentFiber
    );
    return e === null ? this : Q(e).getRootNode(t);
  }, Ta.prototype.compareDocumentPosition = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      Tf,
      n,
      void 0,
      void 0
    );
    var a = Q(e);
    if (n.length === 0) {
      if (n = a, C(this._fragmentFiber)) {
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
      var u = a = n.compareDocumentPosition(t);
      return n === t ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = D(e)[1], n === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (t = Q(n).compareDocumentPosition(
        t
      ), u = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = Q(n[0]), u = Q(n[n.length - 1]);
    var o = C(this._fragmentFiber) ? e.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), p = u.compareDocumentPosition(t), E = f & Node.DOCUMENT_POSITION_CONTAINED_BY || p & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return p = a && o && f & Node.DOCUMENT_POSITION_FOLLOWING && p & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || o && u === t || E || p ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !o && u === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Py(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Py(t, e, n, a, u) {
    var o = ht(u);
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
        return o = u.ownerDocument, u === o || u === o.documentElement || u === o.body;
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!o) && !(e = o === n) && (e = I(
      n,
      o,
      H
    ), e === null ? e = !1 : (v(
      e,
      !0,
      L,
      o,
      n
    ), o = F, F = null, e = o !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!o) && !(e = o === a) && (e = I(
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
  function ug(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Ta.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      Tf,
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
        t = Q(a), ug(t, n);
        return;
      }
      if (a = Q(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = n ? e.length - 1 : 0; a !== (n ? -1 : e.length); ) {
      var u = e[a];
      u.tag === 6 ? (u = Q(u), ug(u, n)) : Q(u).scrollIntoView(t), a += n ? -1 : 1;
    }
  };
  function Iy(t, e) {
    return t = Q(t), og(t, e), !1;
  }
  function og(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function rg(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        t.addEventListener(
          u.type,
          u.attachedListener,
          cu(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(o) {
      for (var f = 0, p = 0; p < Ja.length; p++) {
        var E = Ja[p];
        (E.fragmentInstance !== e || E.observer !== o || E.instance !== t) && (Ja[f++] = E);
      }
      Ja.length = f, o.observe(t);
    }), og(t, e));
  }
  function tb(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        t.removeEventListener(
          u.type,
          u.attachedListener,
          cu(u.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? Wy(
        e,
        o,
        t
      ) : o.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function Af(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Af(n), ct(n);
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
  function eb(t, e, n, a) {
    for (; t.nodeType === 1; ) {
      var u = n;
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
              if (o !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (o = t.getAttribute("src"), (o !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && o && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var o = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && t.getAttribute("name") === o)
          return t;
      } else return t;
      if (t = Ua(t.nextSibling), t === null) break;
    }
    return null;
  }
  function nb(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = Ua(t.nextSibling), t === null)) return null;
    return t;
  }
  function sg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ua(t.nextSibling), t === null)) return null;
    return t;
  }
  function Rf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function zf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function ab(t, e) {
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
  function Ua(t) {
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
  var Cf = null;
  function cg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return Ua(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function fg(t) {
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
  function lb(t, e) {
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
  function ib(t) {
    $m(function() {
      $m(function(e) {
        return t(e);
      });
    });
  }
  function dg(t, e, n) {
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
  function hg(t, e, n) {
    for (var a in n) {
      var u = n[a];
      n.hasOwnProperty(a) && u != null && Ce(t, e, a, null, By, u);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ve && (t.onclick = null), ct(t);
  }
  function Of(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    ct(t);
  }
  var La = /* @__PURE__ */ new Map(), mg = /* @__PURE__ */ new Set();
  function oo(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ol = St.d;
  St.d = {
    f: ub,
    r: ob,
    D: rb,
    C: sb,
    L: cb,
    m: fb,
    X: hb,
    S: db,
    M: mb
  };
  function ub() {
    var t = Ol.f(), e = Or();
    return t || e;
  }
  function ob(t) {
    var e = _t(t);
    e !== null && e.tag === 5 && e.type === "form" ? v0(e) : Ol.r(t);
  }
  var fu = typeof document > "u" ? null : document;
  function gg(t, e, n) {
    var a = fu;
    if (a && typeof e == "string" && e) {
      var u = de(e);
      u = 'link[rel="' + t + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), mg.has(u) || (mg.add(u), t = { rel: t, crossOrigin: n, href: e }, a.querySelector(u) === null && (e = a.createElement("link"), Qn(e, "link", t), Vt(e), a.head.appendChild(e)));
    }
  }
  function rb(t) {
    Ol.D(t), gg("dns-prefetch", t, null);
  }
  function sb(t, e) {
    Ol.C(t, e), gg("preconnect", t, e);
  }
  function cb(t, e, n) {
    Ol.L(t, e, n);
    var a = fu;
    if (a && t && e) {
      var u = 'link[rel="preload"][as="' + de(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + de(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + de(
        n.imageSizes
      ) + '"]')) : u += '[href="' + de(t) + '"]';
      var o = u;
      switch (e) {
        case "style":
          o = du(t);
          break;
        case "script":
          o = hu(t);
      }
      if (!(La.has(o) || (t = lt(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), La.set(o, t), a.querySelector(u) !== null || e === "style" && a.querySelector(ro(o)) || e === "script" && a.querySelector(so(o))))) {
        var f = a.createElement("link");
        Qn(f, "link", t), e === "style" && (f[ft] = !0, f.onload = f.onerror = function() {
          He(f);
        }), Vt(f), a.head.appendChild(f);
      }
    }
  }
  function fb(t, e) {
    Ol.m(t, e);
    var n = fu;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", u = 'link[rel="modulepreload"][as="' + de(a) + '"][href="' + de(t) + '"]', o = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = hu(t);
      }
      if (!La.has(o) && (t = lt({ rel: "modulepreload", href: t }, e), La.set(o, t), n.querySelector(u) === null)) {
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
        a = n.createElement("link"), Qn(a, "link", t), Vt(a), n.head.appendChild(a);
      }
    }
  }
  function db(t, e, n) {
    Ol.S(t, e, n);
    var a = fu;
    if (a && t) {
      var u = Ut(a).hoistableStyles, o = du(t);
      e = e || "default";
      var f = u.get(o);
      if (!f) {
        var p = { loading: 0, preload: null };
        if (f = a.querySelector(
          ro(o)
        ))
          p.loading = 5;
        else {
          t = lt(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = La.get(o)) && _f(t, n);
          var E = f = a.createElement("link");
          Vt(E), Qn(E, "link", t), E._p = new Promise(function(_, X) {
            E.onload = _, E.onerror = X;
          }), E.addEventListener("load", function() {
            p.loading |= 1;
          }), E.addEventListener("error", function() {
            p.loading |= 2;
          }), p.loading |= 4, Hr(f, e, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: p
        }, u.set(o, f);
      }
    }
  }
  function hb(t, e) {
    Ol.X(t, e);
    var n = fu;
    if (n && t) {
      var a = Ut(n).hoistableScripts, u = hu(t), o = a.get(u);
      o || (o = n.querySelector(so(u)), o || (t = lt({ src: t, async: !0 }, e), (e = La.get(u)) && Nf(t, e), o = n.createElement("script"), Vt(o), Qn(o, "link", t), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(u, o));
    }
  }
  function mb(t, e) {
    Ol.M(t, e);
    var n = fu;
    if (n && t) {
      var a = Ut(n).hoistableScripts, u = hu(t), o = a.get(u);
      o || (o = n.querySelector(so(u)), o || (t = lt({ src: t, async: !0, type: "module" }, e), (e = La.get(u)) && Nf(t, e), o = n.createElement("script"), Vt(o), Qn(o, "link", t), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(u, o));
    }
  }
  function vg(t, e, n, a) {
    var u = (u = pe.current) ? oo(u) : null;
    if (!u) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = du(n.href), e = Ut(
          u
        ).hoistableStyles, a = e.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = du(n.href);
          var o = Ut(
            u
          ).hoistableStyles, f = o.get(t);
          if (f || (u = u.ownerDocument || u, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(t, f), (o = u.querySelector(
            ro(t)
          )) ? o._p || (f.instance = o, f.state.loading = 5) : (o = La.get(t), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, La.set(t, o)), gb(
            u,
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
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = hu(n), e = Ut(
          u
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
  function pg(t) {
    return lt({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function gb(t, e, n, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[ft] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[ft] = !0, e.onload = e.onerror = He.bind(null, e), Qn(e, "link", n), Vt(e), t.head.appendChild(e);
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
  function yg(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + de(n.href) + '"]'
          );
          if (a)
            return e.instance = a, Vt(a), a;
          var u = lt({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Vt(a), Qn(a, "style", u), Hr(a, n.precedence, t), e.instance = a;
        case "stylesheet":
          u = du(n.href);
          var o = t.querySelector(
            ro(u)
          );
          if (o)
            return e.state.loading |= 4, e.instance = o, Vt(o), o;
          a = pg(n), (u = La.get(u)) && _f(a, u), o = (t.ownerDocument || t).createElement("link"), Vt(o);
          var f = o;
          return f._p = new Promise(function(p, E) {
            f.onload = p, f.onerror = E;
          }), Qn(o, "link", a), e.state.loading |= 4, Hr(o, n.precedence, t), e.instance = o;
        case "script":
          return o = hu(n.src), (u = t.querySelector(
            so(o)
          )) ? (e.instance = u, Vt(u), u) : (a = n, (u = La.get(o)) && (a = lt({}, n), Nf(a, u)), t = t.ownerDocument || t, u = t.createElement("script"), Vt(u), Qn(u, "link", a), t.head.appendChild(u), e.instance = u);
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
    ), u = a.length ? a[a.length - 1] : null, o = u, f = 0; f < a.length; f++) {
      var p = a[f];
      if (p.dataset.precedence === e) o = p;
      else if (o !== u) break;
    }
    o ? o.parentNode.insertBefore(t, o.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function _f(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Nf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var kr = null;
  function bg(t, e, n) {
    if (kr === null) {
      var a = /* @__PURE__ */ new Map(), u = kr = /* @__PURE__ */ new Map();
      u.set(n, a);
    } else
      u = kr, a = u.get(n), a || (a = /* @__PURE__ */ new Map(), u.set(n, a));
    if (a.has(t)) return a;
    for (a.set(t, null), n = n.getElementsByTagName(t), u = 0; u < n.length; u++) {
      var o = n[u];
      if (!(o[et] || o[b] || t === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = o.getAttribute(e) || "";
        f = t + f;
        var p = a.get(f);
        p ? p.push(o) : a.set(f, [o]);
      }
    }
    return a;
  }
  function Df(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function vb(t, e, n) {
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
  function xg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function wg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Sg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Eg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Sg(e), t.suspenseyImages.push(e)), t = bb.bind(t), e.decode().then(t, t));
  }
  function pb(t, e, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = du(a.href), o = e.querySelector(
          ro(u)
        );
        if (o) {
          e = o._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = co.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = o, Vt(o);
          return;
        }
        o = e.ownerDocument || e, a = pg(a), (u = La.get(u)) && _f(a, u), o = o.createElement("link"), Vt(o);
        var f = o;
        f._p = new Promise(function(p, E) {
          f.onload = p, f.onerror = E;
        }), Qn(o, "link", a), n.instance = o;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = co.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var qr = 0;
  function yb(t, e) {
    return t.stylesheets && t.count === 0 && Xr(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (t.stylesheets && Xr(t, t.stylesheets), t.unsuspend) {
          var o = t.unsuspend;
          t.unsuspend = null, o();
        }
      }, 6e4 + e);
      0 < t.imgBytes && qr === 0 && (qr = 62500 * Ly());
      var u = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Xr(t, t.stylesheets), t.unsuspend)) {
            var o = t.unsuspend;
            t.unsuspend = null, o();
          }
        },
        (t.imgBytes > qr ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Tg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Xr(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function co() {
    this.count--, Tg(this);
  }
  function bb() {
    this.imgCount--, Tg(this);
  }
  var Gr = null;
  function Xr(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Gr = /* @__PURE__ */ new Map(), e.forEach(xb, t), Gr = null, co.call(t));
  }
  function xb(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Gr.get(t);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Gr.set(t, n);
        for (var u = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < u.length; o++) {
          var f = u[o];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      u = e.instance, f = u.getAttribute("data-precedence"), o = n.get(f) || a, o === a && n.set(null, u), n.set(f, u), this.count++, a = co.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), o ? o.parentNode.insertBefore(u, o.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), e.state.loading |= 4;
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
  function wb(t, e, n, a, u, o, f, p, E) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rn(0), this.hiddenUpdates = Rn(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = o, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Mg(t, e, n, a, u, o, f, p, E, _, X, $) {
    return t = new wb(
      t,
      e,
      n,
      f,
      E,
      _,
      X,
      $,
      p
    ), e = 1, o === !0 && (e |= 24), o = ca(3, null, null, e), t.current = o, o.stateNode = t, e = Zs(), e.refCount++, t.pooledCache = e, e.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: e
    }, $s(o), t;
  }
  function Ag(t) {
    return t ? (t = Gi, t) : Gi;
  }
  function Rg(t, e, n, a, u, o) {
    u = Ag(u), a.context === null ? a.context = u : a.pendingContext = u, a = Yl(e), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = Fl(t, a, e), n !== null && (ma(n, t, e), Xu(n, t, e));
  }
  function zg(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Bf(t, e) {
    zg(t, e), (t = t.alternate) && zg(t, e);
  }
  function Cg(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = mi(t, 67108864);
      e !== null && ma(e, t, 67108864), Bf(t, 67108864);
    }
  }
  function Og(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ea();
      e = Pa(e);
      var n = mi(t, e);
      n !== null && ma(n, t, e), Bf(t, e);
    }
  }
  var gu = !0;
  function Sb(t, e, n, a) {
    var u = it.T;
    it.T = null;
    var o = St.p;
    try {
      St.p = 2, Uf(t, e, n, a);
    } finally {
      St.p = o, it.T = u;
    }
  }
  function Eb(t, e, n, a) {
    var u = it.T;
    it.T = null;
    var o = St.p;
    try {
      St.p = 8, Uf(t, e, n, a);
    } finally {
      St.p = o, it.T = u;
    }
  }
  function Uf(t, e, n, a) {
    if (gu) {
      var u = Lf(a);
      if (u === null)
        vf(
          t,
          e,
          a,
          jr,
          n
        ), Ng(t, a);
      else if (Mb(
        u,
        t,
        e,
        n,
        a
      ))
        a.stopPropagation();
      else if (Ng(t, a), e & 4 && -1 < Tb.indexOf(t)) {
        for (; u !== null; ) {
          var o = _t(u);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var f = Bn(o.pendingLanes);
                  if (f !== 0) {
                    var p = o;
                    for (p.pendingLanes |= 2, p.entangledLanes |= 2; f; ) {
                      var E = 1 << 31 - Ft(f);
                      p.entanglements[1] |= E, f &= ~E;
                    }
                    sl(o), (Se & 6) === 0 && (Rr = Ct() + 500, ao(0));
                  }
                }
                break;
              case 31:
              case 13:
                p = mi(o, 2), p !== null && ma(p, o, 2), Or(), Bf(o, 2);
            }
          if (o = Lf(a), o === null && vf(
            t,
            e,
            a,
            jr,
            n
          ), o === u) break;
          u = o;
        }
        u !== null && a.stopPropagation();
      } else
        vf(
          t,
          e,
          a,
          null,
          n
        );
    }
  }
  function Lf(t) {
    return t = Ya(t), Hf(t);
  }
  var jr = null;
  function Hf(t) {
    if (jr = null, t = ht(t), t !== null) {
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
    return jr = t, null;
  }
  function _g(t) {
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
        switch (Ot()) {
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
  var kf = !1, ni = null, ai = null, li = null, fo = /* @__PURE__ */ new Map(), ho = /* @__PURE__ */ new Map(), ii = [], Tb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Ng(t, e) {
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
  function mo(t, e, n, a, u, o) {
    return t === null || t.nativeEvent !== o ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [u]
    }, e !== null && (e = _t(e), e !== null && Cg(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, u !== null && e.indexOf(u) === -1 && e.push(u), t);
  }
  function Mb(t, e, n, a, u) {
    switch (e) {
      case "focusin":
        return ni = mo(
          ni,
          t,
          e,
          n,
          a,
          u
        ), !0;
      case "dragenter":
        return ai = mo(
          ai,
          t,
          e,
          n,
          a,
          u
        ), !0;
      case "mouseover":
        return li = mo(
          li,
          t,
          e,
          n,
          a,
          u
        ), !0;
      case "pointerover":
        var o = u.pointerId;
        return fo.set(
          o,
          mo(
            fo.get(o) || null,
            t,
            e,
            n,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return o = u.pointerId, ho.set(
          o,
          mo(
            ho.get(o) || null,
            t,
            e,
            n,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Dg(t) {
    var e = ht(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, vl(t.priority, function() {
              Og(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = m(n), e !== null) {
            t.blockedOn = e, vl(t.priority, function() {
              Og(n);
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
  function Yr(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Lf(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        ja = a, n.target.dispatchEvent(a), ja = null;
      } else
        return e = _t(n), e !== null && Cg(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function Bg(t, e, n) {
    Yr(t) && n.delete(e);
  }
  function Ab() {
    kf = !1, ni !== null && Yr(ni) && (ni = null), ai !== null && Yr(ai) && (ai = null), li !== null && Yr(li) && (li = null), fo.forEach(Bg), ho.forEach(Bg);
  }
  function Fr(t, e) {
    t.blockedOn === e && (t.blockedOn = null, kf || (kf = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      Ab
    )));
  }
  var Vr = null;
  function Ug(t) {
    Vr !== t && (Vr = t, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Vr === t && (Vr = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], a = t[e + 1], u = t[e + 2];
          if (typeof a != "function") {
            if (Hf(a || n) === null)
              continue;
            break;
          }
          var o = _t(n);
          o !== null && (t.splice(e, 3), e -= 3, yc(
            o,
            {
              pending: !0,
              data: u,
              method: n.method,
              action: a
            },
            a,
            u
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
      Dg(n), n.blockedOn === null && ii.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var u = n[a], o = n[a + 1], f = u[S] || null;
        if (typeof o == "function")
          f || Ug(n);
        else if (f) {
          var p = null;
          if (o && o.hasAttribute("formAction")) {
            if (u = o, f = o[S] || null)
              p = f.formAction;
            else if (Hf(u) !== null) continue;
          } else p = f.action;
          typeof p == "function" ? n[a + 1] = p : (n.splice(a, 3), a -= 3), Ug(n);
        }
      }
  }
  function Lg() {
    function t(o) {
      o.canIntercept && o.info === "react-transition" && o.intercept({
        handler: function() {
          return new Promise(function(f) {
            return u = f;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      u !== null && (u(), u = null), a || setTimeout(n, 20);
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
      var a = !1, u = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), u !== null && (u(), u = null);
      };
    }
  }
  function qf(t) {
    this._internalRoot = t;
  }
  Qr.prototype.render = qf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(r(409));
    var n = e.current, a = Ea();
    Rg(n, a, t, e, null, null);
  }, Qr.prototype.unmount = qf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Rg(t.current, 2, null, t, null, null), Or(), e[j] = null;
    }
  };
  function Qr(t) {
    this._internalRoot = t;
  }
  Qr.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = gl();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < ii.length && e !== 0 && e < ii[n].priority; n++) ;
      ii.splice(n, 0, t), n === 0 && Dg(t);
    }
  };
  var Hg = i.version;
  if (Hg !== "19.3.1")
    throw Error(
      r(
        527,
        Hg,
        "19.3.1"
      )
    );
  St.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = y(e), t = t !== null ? x(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Rb = {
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
          Rb
        ), Pe = Zr;
      } catch {
      }
  }
  return vo.createRoot = function(t, e) {
    if (!c(t)) throw Error(r(299));
    var n = !1, a = "", u = A0, o = R0, f = z0;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (o = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Mg(
      t,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      u,
      o,
      f,
      Lg
    ), t[j] = e.current, gf(t), new qf(e);
  }, vo.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(r(299));
    var a = !1, u = "", o = A0, f = R0, p = z0, E = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (p = n.onRecoverableError), n.formState !== void 0 && (E = n.formState)), e = Mg(
      t,
      1,
      !0,
      e,
      n ?? null,
      a,
      u,
      E,
      o,
      f,
      p,
      Lg
    ), e.context = Ag(null), n = e.current, a = Ea(), a = Pa(a), u = Yl(a), u.callback = null, Fl(n, u, a), n = a, e.current.lanes = n, vn(e, n), sl(e), t[j] = e.current, gf(t), new Qr(e);
  }, vo.version = "19.3.1", vo;
}
var Zg;
function Lb() {
  if (Zg) return jf.exports;
  Zg = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), jf.exports = Ub(), jf.exports;
}
var Md = Lb(), Hb = Iv();
const Eo = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function ri(l, i) {
  const s = [];
  let r = 0, c = 0;
  for (let d = 0; d < l.length; d++) {
    const h = l[d];
    h === "(" ? r++ : h === ")" ? r-- : h === i && r === 0 && (s.push(l.slice(c, d)), c = d + 1);
  }
  return s.push(l.slice(c)), s.map((d) => d.trim()).filter(Boolean);
}
const Mo = (l, i) => l.endsWith("%") ? i * parseFloat(l) / 100 : parseFloat(l) || 0;
function pu(l, i) {
  if (!l) return i / 2;
  const s = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(l);
  return s ? i * Number(s[1]) / 100 + (s[2] === "-" ? -1 : 1) * Number(s[3]) : /^-?[\d.]/.test(l) ? Mo(l, i) : l === "left" || l === "top" ? 0 : l === "right" || l === "bottom" ? i : i / 2;
}
function Ad(l, i, s) {
  let [r, c, d, h] = ri(l, " ");
  return h ? [r === "right" ? i - pu(c, i) : pu(c, i), d === "bottom" ? s - pu(h, s) : pu(h, s)] : ((r === "top" || r === "bottom" || c === "left" || c === "right") && ([r, c] = [c, r]), [pu(r, i), pu(c, s)]);
}
const Kg = /* @__PURE__ */ new WeakMap();
function Eu(l, i = "") {
  const s = Kg.get(l);
  if (s && s.key === i) return s.ok;
  let r = !1;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const d = c.getContext("2d", { willReadFrequently: !0 });
    d && (d.drawImage(l, 0, 0, 1, 1), d.getImageData(0, 0, 1, 1), r = !0);
  } catch {
  }
  return Kg.set(l, { key: i, ok: r }), r;
}
const Qf = /* @__PURE__ */ new WeakMap();
function Rd(l, i) {
  if (l.complete) return l.naturalWidth > 0;
  if (!i) return !1;
  let s = Qf.get(l);
  if (!s) {
    const r = s = /* @__PURE__ */ new Set();
    Qf.set(l, r), l.addEventListener(
      "load",
      () => {
        Qf.delete(l), r.forEach((c) => c());
      },
      { once: !0 }
    );
  }
  return s.add(i), !1;
}
const kb = (l) => {
  try {
    const i = new URL(l, location.href);
    return i.protocol === "data:" || i.protocol === "blob:" || i.origin === location.origin;
  } catch {
    return !1;
  }
}, Kr = /* @__PURE__ */ new Map();
function tp(l) {
  let i = Kr.get(l);
  return i || (Kr.size > 200 && Kr.clear(), i = new Image(), kb(l) || (i.crossOrigin = "anonymous"), i.decoding = "async", i.src = l, Kr.set(l, i)), i;
}
function Jg(l, i, s, r, c, d, h) {
  const m = h.objectFit;
  let g = c.w, y = c.h;
  if (m !== "fill") {
    const C = Math.min(c.w / s, c.h / r), D = m === "cover" ? Math.max(c.w / s, c.h / r) : m === "none" ? 1 : m === "scale-down" ? Math.min(1, C) : C;
    g = s * D, y = r * D;
  }
  const [x, v] = Ad(h.objectPosition, c.w - g, c.h - y), w = d > 0 || g > c.w + 0.5 || y > c.h + 0.5;
  w && (l.save(), l.beginPath(), l.roundRect(c.x, c.y, c.w, c.h, d), l.clip()), l.drawImage(i, c.x + x, c.y + v, g, y), w && l.restore();
}
const Wg = /* @__PURE__ */ new WeakMap();
let $g = !1;
function qb(l, i, s, r, c, d) {
  if ($g) return;
  const h = `${s}|${d}|${Math.round(r.w)}x${Math.round(r.h)}`;
  let m = Wg.get(i);
  if (!m || m.key !== h) {
    const g = i.cloneNode(!0), y = [i, ...i.querySelectorAll("*")], x = [g, ...g.querySelectorAll("*")];
    y.forEach((w, C) => {
      const D = getComputedStyle(w), B = x[C];
      B.removeAttribute("class"), B.style.fill = D.fill, B.style.stroke = D.stroke, B.style.animation = "none";
    }), g.setAttribute("xmlns", "http://www.w3.org/2000/svg"), g.setAttribute("width", String(r.w)), g.setAttribute("height", String(r.h)), g.style.color = s;
    const v = new Image();
    v.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`, m = { key: h, image: v }, Wg.set(i, m);
  }
  Rd(m.image, c) && (Eu(m.image) ? l.drawImage(m.image, r.x, r.y, r.w, r.h) : $g = !0);
}
function Pg(l, i) {
  const s = [];
  for (const r of l) {
    const c = ri(r, " "), d = [];
    for (; c.length && /^-?[\d.]+(%|px)$/.test(c[c.length - 1]); ) d.unshift(c.pop());
    if (!c.length) continue;
    const h = c.join(" ").replace(/currentcolor/gi, i);
    d.length || s.push({ color: h, at: null, px: !1 });
    for (const m of d) s.push({ color: h, at: parseFloat(m), px: m.endsWith("px") });
  }
  return s.length > 1 ? s : null;
}
function Gb(l, i) {
  const s = /^url\((['"]?)(.*)\1\)$/.exec(l);
  if (s) return { kind: "url", src: s[2] };
  const r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(l);
  if (!r) return null;
  const c = !!r[1], d = ri(r[3], ","), h = d[0] ?? "", m = h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), g = m === "" && h !== "";
  if (r[2] === "linear") {
    let D = Math.PI, B = "", Q = g;
    if (/^to\s/.test(m)) {
      const N = /top/.test(m) ? "t" : /bottom/.test(m) ? "b" : "", L = /left/.test(m) ? "l" : /right/.test(m) ? "r" : "";
      N && L ? B = N + L : D = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[N || L] ?? Math.PI, Q = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)) {
      const N = parseFloat(m);
      D = m.endsWith("turn") ? N * Math.PI * 2 : m.endsWith("grad") ? N * Math.PI / 200 : m.endsWith("rad") ? N : N * Math.PI / 180, Q = !0;
    }
    const F = Pg(Q ? d.slice(1) : d, i);
    return F && { kind: "linear", repeating: c, stops: F, angle: D, corner: B };
  }
  const y = g || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m), [x = "", v = "center"] = y ? m.split(/\s*\bat\s+/) : [], w = x.match(/-?[\d.]+(px|%)/g) ?? [], C = Pg(y ? d.slice(1) : d, i);
  return C && {
    kind: "radial",
    repeating: c,
    stops: C,
    circle: /circle/.test(x) || w.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(x)?.[0] ?? "farthest-corner",
    size: w,
    at: v
  };
}
const Jr = /* @__PURE__ */ new Map();
function Xb(l) {
  const i = l.backgroundImage, s = /currentcolor/i.test(i) ? `${i}|${l.color}` : i;
  let r = Jr.get(s);
  return r || (Jr.size > 300 && Jr.clear(), r = ri(i, ",").map((c) => Gb(c, l.color)), Jr.set(s, r)), r;
}
function Ig(l) {
  const i = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(l);
  if (i) return `rgba(${i[1]}, ${i[2]}, ${i[3]}, 0)`;
  const s = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(l);
  return s ? `${s[1]} / 0)` : l;
}
function tv(l, i, s, r = 1) {
  const c = l.map((x) => x.at === null ? null : x.px ? x.at / Math.max(i, 1e-6) : x.at / 100);
  c[0] === null && (c[0] = 0), c[c.length - 1] === null && (c[c.length - 1] = 1);
  for (let x = 1; x < c.length; x++) {
    if (c[x] === null) {
      let v = x;
      for (; c[v] === null; ) v++;
      const w = c[x - 1], C = Math.max(c[v], w);
      for (let D = x; D < v; D++) c[D] = w + (C - w) * (D - x + 1) / (v - x + 1);
    }
    c[x] = Math.max(c[x], c[x - 1]);
  }
  let d = [];
  l.forEach((x, v) => {
    const w = c[v], C = l[v - 1], D = l[v + 1], B = !Eo(x.color), Q = B && !!C && Eo(C.color), F = B && !!D && Eo(D.color);
    Q && d.push([w, Ig(C.color)]), F && d.push([w, Ig(D.color)]), !Q && !F && d.push([w, x.color]);
  });
  let h = d[0][0], m = d[d.length - 1][0];
  const g = m - h;
  if (s && g > 1e-4) {
    const x = Math.floor(-h / g), v = Math.ceil((r - h) / g) - x;
    if (v > 200) return null;
    const w = d;
    d = [];
    for (let C = x; C < x + v; C++) for (const [D, B] of w) d.push([D + C * g, B]);
    h += x * g, m = h + v * g;
  }
  const y = Math.max(m - h, 0.02 / Math.max(i, 1e-6));
  return { from: h, to: h + y, stops: d.map(([x, v]) => [Math.min(1, Math.max(0, (x - h) / y)), v]) };
}
function jb(l, i, s, r) {
  if (i.kind === "linear") {
    let D = i.angle;
    if (i.corner) {
      const I = Math.atan2(r, s);
      D = { tr: I, br: Math.PI - I, bl: Math.PI + I, tl: -I }[i.corner] ?? I;
    }
    const B = Math.sin(D), Q = Math.cos(D), F = Math.abs(s * B) + Math.abs(r * Q), N = tv(i.stops, F, i.repeating);
    if (!N) return;
    const L = (I) => s / 2 + B * F * (I - 0.5), q = (I) => r / 2 - Q * F * (I - 0.5), H = l.createLinearGradient(L(N.from), q(N.from), L(N.to), q(N.to));
    for (const [I, lt] of N.stops) H.addColorStop(I, lt);
    l.fillStyle = H, l.fillRect(0, 0, s, r);
    return;
  }
  const [c, d] = Ad(i.at, s, r), h = [Math.abs(c), Math.abs(s - c)], m = [Math.abs(d), Math.abs(r - d)], g = i.extent.startsWith("closest") ? Math.min : Math.max;
  let y = g(...h), x = g(...m);
  if (i.size.length ? (y = Mo(i.size[0], s), x = i.size[1] ? Mo(i.size[1], r) : y) : i.circle ? y = x = i.extent.endsWith("corner") ? Math.hypot(y, x) : g(y, x) : i.extent.endsWith("corner") && (y *= Math.SQRT2, x *= Math.SQRT2), y < 0.01 || x < 0.01) return;
  const v = tv(i.stops, y, i.repeating, Math.hypot(Math.max(...h) / y, Math.max(...m) / x));
  if (!v) return;
  const w = Math.max(0, y * v.from), C = l.createRadialGradient(0, 0, w, 0, 0, Math.max(y * v.to, w + 1e-3));
  for (const [D, B] of v.stops) C.addColorStop(D, B);
  l.save(), l.translate(c, d), l.scale(1, x / y), l.fillStyle = C, l.fillRect(-c, -d * y / x, s, r * y / x), l.restore();
}
function Yb(l, i, s, r, c) {
  const d = Xb(i), h = ri(i.backgroundSize, ","), m = ri(i.backgroundPosition, ","), g = ri(i.backgroundRepeat, ",");
  for (let y = d.length - 1; y >= 0; y--) {
    const x = d[y];
    if (!x) continue;
    let v = null, w = s.w, C = s.h;
    if (x.kind === "url") {
      if (v = tp(x.src), !Rd(v, c) || !Eu(v)) continue;
      w = v.naturalWidth, C = v.naturalHeight;
    }
    const D = h[y % h.length] ?? "auto";
    if (D === "cover" || D === "contain") {
      const tt = (D === "cover" ? Math.max : Math.min)(s.w / w, s.h / C);
      w *= tt, C *= tt;
    } else {
      const [tt = "auto", K = "auto"] = ri(D, " "), vt = w / C;
      tt !== "auto" && (w = Mo(tt, s.w)), K !== "auto" && (C = Mo(K, s.h)), v && tt !== "auto" && K === "auto" && (C = w / vt), v && tt === "auto" && K !== "auto" && (w = C * vt);
    }
    if (!(w >= 0.5 && C >= 0.5)) continue;
    const [B, Q] = Ad(m[y % m.length] ?? "0% 0%", s.w - w, s.h - C), F = g[y % g.length] ?? "repeat", [N, L = N] = F.split(" "), q = F !== "repeat-y" && N !== "no-repeat", H = F !== "repeat-x" && L !== "no-repeat", I = s.x + B, lt = s.y + Q, ut = q ? Math.floor((r.x - I) / w) : 0, Et = q ? Math.floor((r.x + r.w - I - 0.01) / w) : 0, Nt = H ? Math.floor((r.y - lt) / C) : 0, Ht = H ? Math.floor((r.y + r.h - lt - 0.01) / C) : 0;
    if (!((Et - ut + 1) * (Ht - Nt + 1) > 400))
      try {
        for (let tt = Nt; tt <= Ht; tt++)
          for (let K = ut; K <= Et; K++)
            l.save(), l.translate(I + K * w, lt + tt * C), v ? l.drawImage(v, 0, 0, w, C) : jb(l, x, w, C), l.restore();
      } catch {
        l.restore();
      }
  }
}
function Fb(l, i, s, r, c, d, h, m) {
  const g = i.textContent ?? "";
  let y = g.replace(/\s+/g, " ").trim();
  if (!y) return;
  m.selectNodeContents(i);
  const x = [...m.getClientRects()].filter((L) => L.width > 0.5);
  if (!x.some(h)) return;
  const v = s.textTransform;
  v === "uppercase" ? y = y.toLocaleUpperCase(d) : v === "lowercase" ? y = y.toLocaleLowerCase(d) : v === "capitalize" && (y = y.replace(/(^|\s)(\S)/g, (L, q, H) => q + H.toUpperCase()));
  const w = s.direction === "rtl";
  l.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, "letterSpacing" in l && (l.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing), l.direction = w ? "rtl" : "ltr", l.textAlign = "left", l.fillStyle = s.color, l.textBaseline = "alphabetic";
  const C = l.measureText("Hgİş"), D = C.fontBoundingBoxAscent, B = C.fontBoundingBoxDescent, Q = l.measureText(" ").width, F = y.split(" ");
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
    const I = q === 0 && !w && /^\s/.test(g) && L.width - l.measureText(H).width > Q * 0.5 ? Q : 0, lt = L.top - c + (L.height - (D + B)) / 2 + D;
    l.fillText(H, L.left - r + I, lt);
  });
}
let _l;
function Vb(l, i, s, r) {
  const c = l.getTransform(), d = c.a, h = c.d, m = Math.max(0, Math.floor(i.x * d + c.e)), g = Math.max(0, Math.floor(i.y * h + c.f)), y = Math.min(l.canvas.width, Math.ceil((i.x + i.w) * d + c.e)) - m, x = Math.min(l.canvas.height, Math.ceil((i.y + i.h) * h + c.f)) - g;
  if (y < 1 || x < 1) return;
  const v = Math.ceil(r * d * 3);
  _l ??= document.createElement("canvas"), _l.width = y + 2 * v, _l.height = x + 2 * v;
  const w = _l.getContext("2d");
  w && (w.imageSmoothingEnabled = !1, w.drawImage(l.canvas, m, g, y, x, v, v, y, x), w.drawImage(_l, v, v, 1, x, 0, v, v, x), w.drawImage(_l, v + y - 1, v, 1, x, v + y, v, v, x), w.drawImage(_l, 0, v, y + 2 * v, 1, 0, 0, y + 2 * v, v), w.drawImage(_l, 0, v + x - 1, y + 2 * v, 1, 0, v + x, y + 2 * v, v), l.save(), l.beginPath(), l.roundRect(i.x, i.y, i.w, i.h, s), l.clip(), l.setTransform(1, 0, 0, 1, 0, 0), l.globalAlpha = 1, l.clearRect(m, g, y, x), l.filter = `blur(${r * d}px)`, l.drawImage(_l, m - v, g - v), l.restore());
}
function Qb(l, i) {
  const s = l.position !== "static", r = (s || i) && l.zIndex !== "auto" && parseInt(l.zIndex, 10) || 0;
  return r ? [r < 0 ? 0 : 3, r] : [s || l.opacity !== "1" || l.transform !== "none" || l.filter !== "none" || l.isolation === "isolate" || (l.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function Zb(l, i) {
  if (!l || l === "none") return null;
  const s = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(l);
  if (s) {
    const B = new Path2D();
    return B.addPath(new Path2D(s[1]), new DOMMatrix().translate(i.x, i.y)), B;
  }
  const r = /^inset\((.*)\)$/s.exec(l);
  if (!r) return null;
  const [c, d = ""] = r[1].split(/\s+round\s+/), h = (B, Q) => B.endsWith("%") ? parseFloat(B) / 100 * Q : parseFloat(B) || 0, m = c.trim().split(/\s+/), g = h(m[0], i.h), y = h(m[1] ?? m[0], i.w), x = h(m[2] ?? m[0], i.h), v = h(m[3] ?? m[1] ?? m[0], i.w), w = Math.max(0, i.w - v - y), C = Math.max(0, i.h - g - x), D = new Path2D();
  return D.roundRect(i.x + v, i.y + g, w, C, Math.min(d ? h(d.trim().split(/\s+/)[0], Math.min(w, C)) : 0, w / 2, C / 2)), D;
}
const ev = (l) => l.width <= 0 || l.height <= 0 || l.width <= 1 && l.height <= 1;
let Zf;
function Kb(l) {
  if (Zf?.of === l) return Zf.is;
  let i;
  try {
    i = Intl.getCanonicalLocales(l)[0];
  } catch {
  }
  return Zf = { of: l, is: i }, i;
}
function xs(l, i, s) {
  const { origin: r, region: c, pinnedIn: d, skip: h, onStale: m, cacheKey: g = document.documentElement.className, found: y } = s, x = r.left, v = r.top, w = [], C = (N) => !c || N.right > c.left && N.left < c.right && N.bottom > c.top && N.top < c.bottom, D = Kb(document.documentElement.lang), B = document.createRange(), Q = (N, L, q = !1, H = getComputedStyle(N), I) => {
    if (h?.(N) || H.display === "none" || H.visibility === "hidden") return;
    const lt = L * Number(H.opacity);
    if (lt < 0.01) return;
    if (!q && N !== i && (H.position === "fixed" || H.position === "sticky")) {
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
        if (rt.position !== "fixed" && rt.position !== "sticky" && rt.display !== "contents" && (V = vt.getBoundingClientRect(), ev(V) || !C(V)))
          continue;
        const [P, nt] = Qb(rt, tt);
        K.push({ node: vt, childStyle: rt, layer: P, z: nt, rect: V });
      }
      K.sort((vt, rt) => vt.layer - rt.layer || vt.z - rt.z);
      for (const { node: vt, childStyle: rt, rect: V } of K)
        rt ? Q(vt, lt, !1, rt, V) : vt.nodeType === Node.TEXT_NODE && (l.globalAlpha = lt, Fb(l, vt, H, x, v, D, C, B));
    };
    if (H.display === "contents") {
      ut();
      return;
    }
    const Et = I ?? N.getBoundingClientRect();
    if (ev(Et) || !C(Et)) return;
    if (y) {
      if (q) y.touched = !0;
      else if (!y.loose) {
        const tt = N.style;
        y.loose = H.animationName !== "none" || H.backgroundImage !== "none" && H.backgroundAttachment.includes("fixed") || !!tt && !!(tt.transform || tt.translate || tt.rotate || tt.scale);
      }
    }
    const Nt = { x: Et.left - x, y: Et.top - v, w: Et.width, h: Et.height }, Ht = Zb(H.clipPath, Nt);
    Ht && (l.save(), l.clip(Ht));
    try {
      F(N, H, Et, Nt, lt, ut);
    } finally {
      Ht && l.restore();
    }
  }, F = (N, L, q, H, I, lt) => {
    const ut = Math.min(parseFloat(L.borderTopLeftRadius) || 0, q.width / 2, q.height / 2), Et = /blur\(([\d.]+)px\)/.exec(L.backdropFilter);
    Et && Vb(l, H, ut, Number(Et[1])), l.globalAlpha = I;
    const Nt = L.backgroundClip !== "text";
    if (Nt && Eo(L.backgroundColor) && (l.beginPath(), l.roundRect(H.x, H.y, H.w, H.h, ut), l.fillStyle = L.backgroundColor, l.fill()), Nt && L.backgroundImage !== "none") {
      const K = { ...H };
      c && (K.x = Math.max(H.x, c.left - x), K.y = Math.max(H.y, c.top - v), K.w = Math.min(H.x + H.w, c.right - x) - K.x, K.h = Math.min(H.y + H.h, c.bottom - v) - K.y);
      const vt = L.backgroundAttachment.includes("fixed") ? { x: -x, y: -v, w: innerWidth, h: innerHeight } : H;
      l.save(), l.beginPath(), l.roundRect(H.x, H.y, H.w, H.h, ut), l.clip(), Yb(l, L, vt, K, m), l.restore();
    }
    const Ht = parseFloat(L.borderTopWidth) || 0;
    if (Ht > 0 && L.borderTopStyle !== "none" && Eo(L.borderTopColor) && (l.beginPath(), l.roundRect(H.x + Ht / 2, H.y + Ht / 2, H.w - Ht, H.h - Ht, Math.max(0, ut - Ht / 2)), l.lineWidth = Ht, l.strokeStyle = L.borderTopColor, l.setLineDash(L.borderTopStyle === "dashed" ? [4, 3] : []), l.stroke(), l.setLineDash([])), N instanceof SVGSVGElement) {
      qb(l, N, L.color, H, m, g);
      return;
    }
    if (N instanceof HTMLCanvasElement) {
      N.width && N.height && Eu(N) && l.drawImage(N, H.x, H.y, H.w, H.h);
      return;
    }
    if (N instanceof HTMLImageElement) {
      const K = N.currentSrc || N.src;
      if (!K) return;
      const vt = N.complete && N.naturalWidth && Eu(N, K) ? N : tp(K);
      Rd(vt, m) && Eu(vt, K) && Jg(l, vt, vt.naturalWidth, vt.naturalHeight, H, ut, L);
      return;
    }
    if (N instanceof HTMLVideoElement) {
      N.readyState >= 2 && N.videoWidth && Eu(N, N.currentSrc) && Jg(l, N, N.videoWidth, N.videoHeight, H, ut, L);
      return;
    }
    const tt = N !== i && L.overflow !== "visible" && N !== document.body && N !== document.documentElement;
    tt && (l.save(), l.beginPath(), l.roundRect(H.x, H.y, H.w, H.h, ut), l.clip()), lt(), tt && l.restore();
  };
  Q(i, 1);
  for (let N = 0; N < w.length; N++) {
    if (d) {
      const L = w[N].element.getBoundingClientRect();
      if (!(L.right > d.left && L.left < d.right && L.bottom > d.top && L.top < d.bottom)) continue;
    }
    Q(w[N].element, w[N].opacity, !0);
  }
  l.globalAlpha = 1;
}
function Jb(l, i, s, r, c) {
  xs(l, i, {
    ...c,
    origin: s,
    region: { left: s.left - r, top: s.top - r, right: s.left + s.width + r, bottom: s.top + s.height + r }
  });
}
function Wa(l, i, { omega: s, zeta: r }, c) {
  const d = l.x - i;
  if (r > 0.9995) {
    const g = l.v + s * d, y = Math.exp(-s * c);
    l.x = i + (d + g * c) * y, l.v = (l.v - s * g * c) * y;
  } else {
    const g = s * Math.sqrt(1 - r * r), y = (l.v + r * s * d) / g, x = Math.exp(-r * s * c), v = Math.cos(g * c), w = Math.sin(g * c), C = (d * v + y * w) * x;
    l.x = i + C, l.v = x * g * (y * v - d * w) - r * s * C;
  }
  const h = Math.max(1, Math.abs(i)), m = Math.abs(l.x - i) < 5e-4 * h && Math.abs(l.v) < 5e-3 * h;
  return m && (l.x = i, l.v = 0), !m;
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
}, fd = { ...To, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...To });
({ ...fd });
const cl = {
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
}, fl = {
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
function ep(l) {
  return Math.min(Math.max(si.reach * l, si.reachMin), Math.max(si.reachMin, si.reachMax));
}
const dl = {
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
}, Kf = /* @__PURE__ */ new WeakSet(), Wb = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function nv(l, i, s = 0.55) {
  return i > 0 ? Math.sign(l) * i * (1 - 1 / (Math.abs(l) * s / i + 1)) : 0;
}
const In = (l, i, s) => l + (i - l) * s, bt = (l, i = 0, s = 1) => Math.max(i, Math.min(s, l)), hl = (l, i, s) => {
  const r = bt((s - l) / (i - l));
  return r * r * (3 - 2 * r);
}, yu = (l, i, s) => [In(l[0], i[0], s), In(l[1], i[1], s), In(l[2], i[2], s)], $b = (l) => `rgb(${Math.round(l[0] * 255)} ${Math.round(l[1] * 255)} ${Math.round(l[2] * 255)})`, Pb = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function zd(l) {
  for (let i = l; i; i = i.parentElement) {
    const s = getComputedStyle(i).backgroundColor;
    if (Pb(s)) return s;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const wo = 120, av = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], Ib = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, t2 = `#version 300 es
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
function e2() {
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!i) return null;
  const s = (b, S) => {
    const j = i.createShader(b);
    return j ? (i.shaderSource(j, S), i.compileShader(j), j) : null;
  }, r = s(i.VERTEX_SHADER, Ib), c = s(i.FRAGMENT_SHADER, t2), d = i.createProgram();
  if (!r || !c || !d) return null;
  if (i.attachShader(d, r), i.attachShader(d, c), i.linkProgram(d), !i.getProgramParameter(d, i.LINK_STATUS)) {
    for (const b of [r, c]) i.getShaderParameter(b, i.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", i.getShaderInfoLog(b));
    return null;
  }
  i.useProgram(d), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const h = i.getAttribLocation(d, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = () => {
    const b = document.createElement("canvas");
    return { canvas: b, ctx: b.getContext("2d") };
  }, g = (b) => {
    i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MAG_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, b ? i.LINEAR_MIPMAP_LINEAR : i.LINEAR);
  }, y = (b) => {
    const S = i.createTexture();
    return i.bindTexture(i.TEXTURE_2D, S), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(4)), g(b), b && i.generateMipmap(i.TEXTURE_2D), S;
  }, x = m(), v = (b, S, j, Y) => {
    const M = S.width, G = S.height;
    if (!b.tex || b.w !== M || b.h !== G ? (b.tex && i.deleteTexture(b.tex), b.tex = i.createTexture(), i.bindTexture(i.TEXTURE_2D, b.tex), g(j), i.texStorage2D(i.TEXTURE_2D, j ? Math.floor(Math.log2(Math.max(M, G))) + 1 : 1, i.RGBA8, M, G), b.w = M, b.h = G, Y = null) : i.bindTexture(i.TEXTURE_2D, b.tex), Y && x.ctx) {
      const Z = Math.min(M, Math.max(x.canvas.width, Y.w)), et = Math.min(G, Math.max(x.canvas.height, Y.h));
      (x.canvas.width !== Z || x.canvas.height !== et) && (x.canvas.width = Z, x.canvas.height = et), Y = { x: Math.min(Y.x, M - Z), y: Math.min(Y.y, G - et), w: Z, h: et };
      const ft = x.ctx;
      ft.globalCompositeOperation = "copy", ft.imageSmoothingEnabled = !1, ft.drawImage(S, Y.x, Y.y, Y.w, Y.h, 0, 0, Y.w, Y.h), i.texSubImage2D(i.TEXTURE_2D, 0, Y.x, G - Y.y - Y.h, i.RGBA, i.UNSIGNED_BYTE, x.canvas);
    } else
      Y = null, i.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, i.RGBA, i.UNSIGNED_BYTE, S);
    return j && i.generateMipmap(i.TEXTURE_2D), Y ?? null;
  }, w = m(), C = m();
  if (!w.ctx || !C.ctx) return null;
  const D = 12, B = /* @__PURE__ */ new Map();
  let Q = 0;
  const F = (b, S) => {
    const j = m();
    return j.canvas.width = b, j.canvas.height = S, j;
  }, N = (b, S, j, Y) => {
    const M = `${b}x${S}|${j}x${Y}`;
    let G = B.get(M);
    if (!G) {
      if (B.size >= D) {
        let Z = "", et = 1 / 0;
        for (const [ct, ht] of B) ht.used < et && ([Z, et] = [ct, ht.used]);
        const ft = B.get(Z);
        for (const ct of ft ? [ft.back, ft.front] : []) ct && (ct.canvas.width = ct.canvas.height = 0);
        B.delete(Z);
      }
      B.set(M, G = { back: F(b, S), front: null, used: 0 });
    }
    return j && !G.front && (G.front = F(j, Y)), G.used = ++Q, G;
  }, L = { most: 2 }, q = (b, S) => {
    const j = b.refraction;
    if (!j || b.blob?.material || bt(j.blurMix ?? 1) < 1) return 0;
    const Y = Math.max(0, j.blur ?? 0) * Math.min(1, Math.max(0.05, b.tune?.frostEdge ?? 1)) * S;
    return Y > 0 ? bt(Math.floor(Math.log2(Y * 0.8) - 0.5), 0, L.most) : 0;
  }, H = /* @__PURE__ */ new Map(), I = m();
  if (!I.ctx) return null;
  const lt = [], ut = /* @__PURE__ */ new Map(), Et = 0.5, Nt = 400, Ht = 2e3;
  let tt = !1, K = !1;
  const vt = { back: y(!0), front: y(!1) };
  i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, vt.front), i.activeTexture(i.TEXTURE0);
  const rt = 120;
  i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !0), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), i.uniform1i(i.getUniformLocation(d, "uBack"), 0), i.uniform1i(i.getUniformLocation(d, "uFront"), 1), i.uniform1i(i.getUniformLocation(d, "uAround"), 2);
  const V = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  i.uniform1i(i.getUniformLocation(d, "uFrostPic"), 3);
  const P = i.getUniformLocation(d, "uFrostPass");
  let nt = 0;
  const dt = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, kt = (b, S) => {
    if (dt.broken) return !1;
    if (dt.tex && dt.w >= b && dt.h >= S) return !0;
    const j = Math.max(dt.w, b), Y = Math.max(dt.h, S);
    return dt.tex && i.deleteTexture(dt.tex), dt.tex = i.createTexture(), i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, dt.tex), g(!1), i.texStorage2D(i.TEXTURE_2D, 1, i.RGBA8, j, Y), dt.fbo ??= i.createFramebuffer(), i.bindFramebuffer(i.FRAMEBUFFER, dt.fbo), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, dt.tex, 0), dt.broken = i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE, i.bindFramebuffer(i.FRAMEBUFFER, null), dt.w = j, dt.h = Y, !dt.broken;
  }, Pt = /* @__PURE__ */ new Map(), Jt = (b) => (Pt.has(b) || Pt.set(b, i.getUniformLocation(d, b)), Pt.get(b) ?? null), mt = [], T = [], J = [], R = (b, S, j, Y, M) => {
    T.push(b), J.push(j === void 0 ? 1 : Y === void 0 ? 2 : M === void 0 ? 3 : 4), mt.push(S, j ?? 0, Y ?? 0, M ?? 0);
  }, st = /* @__PURE__ */ new Map(), xt = () => {
    for (let b = 0; b < T.length; b++) {
      const S = b * 4, j = mt[S], Y = mt[S + 1], M = mt[S + 2], G = mt[S + 3];
      let Z = st.get(T[b]);
      if (Z && Z[0] === j && Z[1] === Y && Z[2] === M && Z[3] === G) continue;
      Z ? [Z[0], Z[1], Z[2], Z[3]] = [j, Y, M, G] : st.set(T[b], Z = [j, Y, M, G]);
      const et = Jt(T[b]);
      J[b] === 1 ? i.uniform1f(et, j) : J[b] === 2 ? i.uniform2f(et, j, Y) : J[b] === 3 ? i.uniform3f(et, j, Y, M) : i.uniform4f(et, j, Y, M, G);
    }
  }, At = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new Set(), it = window.matchMedia("(prefers-reduced-motion: reduce)");
  let St = !1;
  const Me = document.createElement("canvas");
  Me.width = Me.height = 1;
  const ot = Me.getContext("2d", { willReadFrequently: !0 }), xn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, ge = /* @__PURE__ */ new Map(), he = (b) => {
    if (!ot) return [1, 1, 1, 1];
    const S = xn.test(b) && !/currentcolor/i.test(b), j = S ? ge.get(b) : void 0;
    if (j) return [j[0], j[1], j[2], j[3]];
    const Y = document.createElement("span");
    Y.style.color = b, document.body.appendChild(Y);
    const M = getComputedStyle(Y).color;
    Y.remove(), ot.clearRect(0, 0, 1, 1), ot.fillStyle = M, ot.fillRect(0, 0, 1, 1);
    const [G, Z, et, ft] = ot.getImageData(0, 0, 1, 1).data;
    return S && (ge.size > 400 && ge.clear(), ge.set(b, [G / 255, Z / 255, et / 255, ft / 255])), [G / 255, Z / 255, et / 255, ft / 255];
  }, Rt = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Zt = { x: 0, y: 0, over: null, id: -1 }, ne = /* @__PURE__ */ new Map();
  let pe = !1;
  const Fe = (b) => b.canvas.parentElement, Ln = (b) => !!b.blob && Math.abs(Zt.x - (b.sx - b.bodyX + b.blob.x)) <= b.blob.hx && Math.abs(Zt.y - (b.sy + b.blob.y)) <= b.blob.hy, Ve = (b, S) => {
    if ((Math.abs(Zt.x - S.sx) > S.hx || Math.abs(Zt.y - S.sy) > S.hy) && !Ln(S)) return !1;
    if (S.free) return !0;
    const j = Fe(b);
    return !!j && Zt.over instanceof Node && j.contains(Zt.over) && !j.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Nn = (b) => {
    const S = Fe(b);
    for (const [j, Y] of ne) {
      const M = Fe(j);
      if (j !== b && !Y.free && j.visible && S && M && M !== S && S.contains(M) && Ve(j, Y)) return !1;
    }
    return !0;
  }, cn = (b, S, j) => {
    const Y = ne.get(b);
    if (!Y) return !1;
    const M = Y.press || Y.key, G = M ? cl.press : 0;
    if (j) {
      const Z = Y.glow.x !== G;
      return Y.glow.x = G, Y.glow.v = 0, Z;
    }
    return Wa(Y.glow, G, M ? { omega: 2 * Math.PI / Math.max(cl.rise, 0.01), zeta: bt(1 - cl.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(cl.fade, 0.01), zeta: 1 }, S);
  }, fn = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Oe = /* @__PURE__ */ new Map(), Le = (b) => {
    if (b <= 0) return To;
    if (b >= 1) return fd;
    const S = { ...To };
    for (const j of Object.keys(S)) S[j] = In(To[j], fd[j], b);
    return S;
  }, We = (b, S, j, Y, M, G = !1) => {
    const Z = Fe(b);
    if (!Z) return null;
    let et = Oe.get(b);
    et || Oe.set(b, et = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const ft = Z.getBoundingClientRect();
    et.glow.x < 0.08 && (et.spread.x = et.spread.v = 0), et.x = S === void 0 ? 0 : bt(S - (ft.left + ft.width / 2), -ft.width / 2, ft.width / 2), et.y = j === void 0 ? 0 : bt(j - (ft.top + ft.height / 2), -ft.height / 2, ft.height / 2), et.choice = !!Y, et.halo = G, et.height = (Y ?? M ?? Z).offsetHeight, et.small = Y ? 0 : 1 - hl(2, 2.4, (M ?? Z).offsetWidth / Math.max(et.height, 1));
    const ct = Le(et.small);
    return et.level = Math.min(Math.max(et.glow.x, 0) + (Y ? ct.select : 1), ct.stack), et.hold = ct.hold, se(), et;
  }, mn = (b, S, j) => {
    const Y = Oe.get(b);
    if (!Y) return !1;
    if (j) {
      const ct = Y.glow.x !== 0;
      return Y.glow.x = Y.glow.v = Y.spread.x = Y.spread.v = Y.hold = 0, ct;
    }
    const M = Y.by !== -1 || Y.key || Y.hold > 0, G = Y.hold > 0;
    Y.hold = Math.max(0, Y.hold - S);
    const Z = Le(Y.small), et = Wa(Y.glow, M ? Y.level : 0, { omega: M ? Z.riseSpeed : Z.fadeSpeed, zeta: 1 }, S), ft = Wa(Y.spread, M || Y.glow.x > 4e-3 ? 1 : 0, { omega: Z.spreadSpeed, zeta: 1 }, S);
    return G || et || ft && Y.glow.x > 4e-3;
  }, Tn = (b) => {
    const S = Oe.get(b);
    if (!S || S.glow.x <= 4e-3) return;
    const j = Le(S.small), Y = Math.max(0.5, b.grow ?? 1), M = bt(S.spread.x), G = S.choice ? j.selectReach + j.selectSpread * M : j.reach + j.spread * M;
    return { x: S.x / Y, y: S.y / Y, r: S.height * G, amount: Math.max(0, S.glow.x) * j.amount, blob: 1, halo: S.halo ? { around: "body", amount: j.halo } : void 0 };
  }, gn = /* @__PURE__ */ new Map(), sa = (b) => {
    let S = gn.get(b);
    return S || gn.set(b, S = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), S;
  }, ta = (b, S) => {
    const j = b.getBoundingClientRect();
    return { x: j.left + j.width / 2 - S.x.x, y: j.top + j.height / 2 - S.y.x };
  }, ea = (b, S) => {
    S.by = null, b.held = !1;
  }, Aa = (b, S, j) => {
    const Y = gn.get(b);
    if (!Y && b.grow === void 0) return !1;
    const M = Fe(b);
    if (!M) return !1;
    const G = Y ?? sa(b);
    G.by && b.pull !== !0 && ea(b, G);
    let Z = 1, et = 1, ft = !1;
    if (j)
      G.x.x = G.x.v = G.y.x = G.y.v = G.driftX = G.driftY = 0;
    else if (G.by || G.x.x !== 0 || G.y.x !== 0 || G.x.v !== 0 || G.y.v !== 0 || G.driftX !== 0 || G.driftY !== 0) {
      const nn = Math.max(M.offsetWidth, 1), Ee = Math.max(M.offsetHeight, 1), Qe = Math.max(nn, Ee), an = Qe <= sn.smallUntil;
      let le = 0, Ge = 0;
      const qt = G.by;
      if (qt) {
        const Kt = ta(M, G), Ze = an ? qt.nowX - qt.x - (Kt.x - qt.cx) : qt.nowX - bt(qt.nowX, Kt.x - nn / 2, Kt.x + nn / 2), It = an ? qt.nowY - qt.y - (Kt.y - qt.cy) : qt.nowY - bt(qt.nowY, Kt.y - Ee / 2, Kt.y + Ee / 2), Ne = an ? sn.smallReach + sn.smallReachPerPx * Qe : Math.min(sn.reachMax, sn.reach + sn.reachPerPx * Qe);
        le = nv(Ze, Ne, sn.resistance), Ge = nv(It, Ne, sn.resistance), S > 0 && (G.driftX += ((Kt.x - qt.lastX) / S - G.driftX) * Math.min(1, S * sn.driftIn), G.driftY += ((Kt.y - qt.lastY) / S - G.driftY) * Math.min(1, S * sn.driftIn)), qt.lastX = Kt.x, qt.lastY = Kt.y;
      } else
        G.driftX = Math.abs(G.driftX) < 1 ? 0 : G.driftX * Math.exp(-S * sn.driftOut), G.driftY = Math.abs(G.driftY) < 1 ? 0 : G.driftY * Math.exp(-S * sn.driftOut);
      const Gt = qt ? { omega: 2 * Math.PI / (sn.follow + sn.followPerPx * qt.size), zeta: 1 } : { omega: 2 * Math.PI / sn.release, zeta: 1 - sn.releaseBounce }, Sn = Wa(G.x, le, Gt, S), ke = Wa(G.y, Ge, Gt, S), pn = an ? sn.smallStretchMax : sn.stretchMax, Yt = (Kt, Ze, It) => Math.min(pn, sn.stretch * Math.abs(Kt.x) / Ze + sn.stretchPerSpeed * Math.abs(Kt.v) + sn.stretchPerDrift * Math.abs(It)), Ae = Yt(G.x, nn, G.driftX), ln = Yt(G.y, Ee, G.driftY);
      Z = (1 + Ae) / Math.sqrt(1 + ln), et = (1 + ln) / Math.sqrt(1 + Ae), ft = !!qt || Sn || ke || G.driftX !== 0 || G.driftY !== 0;
    }
    const ct = Math.abs(G.x.x) > 0.01 || Math.abs(G.y.x) > 0.01, ht = `${G.x.x.toFixed(3)}px`, _t = `${G.y.x.toFixed(3)}px`, wt = ct ? G.own ? `calc(${G.own[0]} + ${ht}) calc(${G.own[1] ?? "0px"} + ${_t})` : `${ht} ${_t}` : "", Ut = b.grow ?? 1, Vt = Math.abs(Z - 1) < 1e-4 && Math.abs(et - 1) < 1e-4, He = Vt ? Ut === 1 ? "" : Ut.toFixed(4) : `${(Ut * Z).toFixed(5)} ${(Ut * et).toFixed(5)}`;
    (wt !== G.moved || He !== G.scaled) && (ft = !0), wt !== G.moved && (M.style.translate = G.moved = wt), He !== G.scaled && (M.style.scale = G.scaled = He);
    const Dt = b.pulled ?? (b.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return Dt.x = ct ? G.x.x : 0, Dt.y = ct ? G.y.x : 0, Dt.sx = Vt ? 1 : Z, Dt.sy = Vt ? 1 : et, ft;
  }, at = (b) => {
    const S = Rt.x - b.screenX, j = Rt.y - b.screenY, Y = Math.hypot(S, j), M = b.cursorLight ? Rt.mix : 0;
    return { aim: M > 0 && Y > 0.5 ? Math.round(Math.atan2(j, S) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: M };
  }, Ct = (b, S) => {
    const j = S.pointerLight !== !1 ? bt(b.glow.x) : 0;
    if (j <= 0) return null;
    const Y = 0.2126 * S.surface[0] + 0.7152 * S.surface[1] + 0.0722 * S.surface[2], M = b.onBlob && b.blob ? Math.max(b.blob.hx, b.blob.hy) : Math.max(S.hx, S.hy), G = bt(cl.size * 2 * M, cl.sizeMin, Math.max(cl.sizeMin, cl.sizeMax));
    return [b.x, b.y, G, j * bt(In(cl.strengthDark, cl.strength, hl(0.25, 0.6, Y)))];
  }, Ot = 4, ae = Array.from(
    { length: Ot },
    (b, S) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((j) => `${j}[${S}]`)
  ), we = Array.from({ length: Ot }, (b, S) => `uNearPair[${S}]`), ue = ae[0].length * 4 + 2, $t = (b) => b.refraction ? b.strength * Math.max(0, b.tune?.mirror ?? 1) * bt((1 - b.refraction.frost) / 0.4) : 0, Xt = (b) => {
    const S = b.reflection ? bt(b.reflection.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)) : 0;
    return { deep: Math.max(0.01, xe.depth) * Math.max(1, Math.min(b.hx, b.hy, S || 1 / 0)), reach: $t(b) > 0 && b.reflection ? S : 0, soft: Math.max(0, xe.soft) * S };
  }, jt = /* @__PURE__ */ new Map();
  let _e = /* @__PURE__ */ new Set(), $e = !1;
  const Pe = (b, S) => {
    const j = Fe(b);
    if (!j || !S || S.width < 2 || S.height < 2) return null;
    const Y = S.scale && S.scale > 0 ? S.scale : 1, M = Math.max(0, Math.min(S.radius, S.hx - 0.5, S.hy - 0.5)), G = S.refraction ? (S.band ?? 0) * S.unit : 0;
    return {
      v: b,
      m: S,
      host: j,
      g: Y,
      sx: S.screenX,
      sy: S.screenY,
      x: S.screenX + S.bodyX * Y,
      y: S.screenY,
      hx: Math.max(S.hx, 0.5 * S.unit) * Y,
      hy: Math.max(S.hy, 0.5 * S.unit) * Y,
      r: M * Y,
      fr: Math.min(Math.max(M, G), Math.max(0, Math.min(S.hx, S.hy) - 0.5)) * Y,
      rest: wo * S.unit * Y,
      du: S.unit * Y
    };
  }, Dn = (b, S, j, Y, M) => {
    const G = 1 / b.du, Z = S.m, et = Z.refraction, ft = Z.border ? Math.max(0, Z.borderWidth ?? 1) : 0, ct = Z.border ?? Z.color;
    M.push((S.x - b.sx) * G, (S.y - b.sy) * G, S.hx * G, S.hy * G), M.push(S.r * G, S.fr * G, Math.max(j * G, 1e-3), Math.max(Z.bevel, 2) * S.du * G), M.push(Z.color[0], Z.color[1], Z.color[2], et ? bt(et.frost) : 0), M.push(ct[0], ct[1], ct[2], ft > 0 ? bt(Z.borderAlpha ?? 1) : 0), M.push((et?.refract ?? 0) * S.du * G, et ? 1 : 0, ft * S.g * G, at(Z).aim), M.push(Z.shadow * Z.strength, Z.shadowSoftness * S.du * G, Z.shadowOffset * S.du * G, S.du * G);
    const ht = Xt(Z), _t = $t(b.m);
    M.push(ht.deep * S.g * G, ht.reach * S.g * G, ht.soft * S.g * G, _t > 0 ? $t(Z) / _t : 0);
    const wt = Z.glow ?? Tn(S.v);
    wt ? M.push((S.sx + wt.x * S.g - b.sx) * G, (S.sy + wt.y * S.g - b.sy) * G, wt.r * S.g * G, Math.max(0, wt.amount)) : M.push(0, 0, 1, 0);
    const Ut = ne.get(S.v), Vt = Ut ? Ct(Ut, Z) : null;
    Vt ? M.push((S.sx + Vt[0] * S.g - b.sx) * G, (S.sy + Vt[1] * S.g - b.sy) * G, Vt[2] * S.g * G, Vt[3]) : M.push(0, 0, 1, 0), M.push(b.host.compareDocumentPosition(S.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, Y);
  }, Ft = (b) => {
    const S = [], j = /* @__PURE__ */ new Set();
    for (const Z of Bt) {
      if (Z.button !== !0 || !Z.visible) continue;
      j.add(Z);
      let et = b.get(Z);
      et === void 0 && b.set(Z, et = Z.lens(!1));
      const ft = Pe(Z, et);
      ft && S.push(ft);
    }
    _e = j;
    const Y = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set(), G = /* @__PURE__ */ new Set();
    for (const Z of S) {
      const et = [];
      for (const wt of S) {
        if (wt === Z || Z.host.contains(wt.host) || wt.host.contains(Z.host)) continue;
        const Ut = ep(Math.min(Z.rest, wt.rest));
        if (Ut <= 0) continue;
        const Vt = Math.max(Math.abs(wt.x - Z.x) - Z.hx - wt.hx, Math.abs(wt.y - Z.y) - Z.hy - wt.hy), He = Ut * (1 - hl(0.5, 1, Vt / Ut));
        He > 0.05 && et.push({ b: wt, gap: Vt, k: He, join: (1 - hl(Ut / 4, Ut / 2, Vt)) * bt(si.light) });
      }
      et.sort((wt, Ut) => wt.gap - Ut.gap);
      const ft = [], ct = [];
      for (const { b: wt, k: Ut, join: Vt } of et.slice(0, Ot))
        Dn(Z, wt, Ut, Vt, ft), ct.push(wt.host);
      const ht = jt.get(Z.v);
      ((ht?.length ?? 0) !== ft.length || ft.some((wt, Ut) => wt !== ht[Ut])) && Y.add(Z.v), ft.length ? (jt.set(Z.v, ft), G.add(Z.v)) : jt.delete(Z.v);
      const _t = Z.v.near ?? [];
      (_t.length !== ct.length || ct.some((wt) => !_t.includes(wt))) && (Z.v.near = ct.length ? ct : void 0, M.add(Z.v));
    }
    for (const Z of [...jt.keys()])
      G.has(Z) || (jt.delete(Z), Y.add(Z));
    return { changed: Y, regrouped: M };
  }, Mn = { grain: 32, most: 0.85 }, Ie = (b, S, j, Y, M, G) => {
    const Z = S.refraction;
    if (!Z?.part || G || (Z.blur ?? 0) > 0 || (Z.radial ?? 0) > 0 || Z.bezel && Z.bezel.depth > 0 || Z.magnify <= -1 || S.blob || S.droplet && S.droplet.r > 0 || S.droplets?.length || b.button === !0 && si.on && jt.get(b)?.length) return null;
    const et = S.unit, ft = Z.magnify >= 0 ? 1 : 1 / (1 + Z.magnify), ct = Math.max(S.hx, et / 2) + 2, ht = Math.max(S.hy, et / 2) + 2, _t = Math.abs(Z.refract) * (1 + 0.35 * Math.abs(Z.dispersion)) * et, wt = Math.max(Z.blurCenter, Z.blurEdge) + Math.log2(Math.max(et * j / 2.27, 1e-3)), Ut = 2 ** (Math.ceil(Math.max(wt, 0)) + 2) + 4, Vt = (Qe, an, le) => {
      const Ge = Math.max(0, Math.floor(bt(Qe * j, 0, le) - Ut)), qt = Math.min(le, Math.ceil(bt(an * j, 0, le) + Ut)), Gt = Math.min(le, Math.ceil((qt - Ge) / Mn.grain) * Mn.grain);
      return [Math.max(0, Math.min(Ge, le - Gt)), Gt];
    }, [He, Dt] = Vt(S.cx + Math.min(0, ft * (S.bodyX - ct)) - _t, S.cx + Math.max(0, ft * (S.bodyX + ct)) + _t, Y), [nn, Ee] = Vt(S.cy - ft * ht - _t, S.cy + ft * ht + _t, M);
    return Dt * Ee < Mn.most * Y * M ? { x: He, y: nn, w: Dt, h: Ee } : null;
  }, tn = (b, S) => !b || !!S && b.x <= S.x && b.y <= S.y && b.x + b.w >= S.x + S.w && b.y + b.h >= S.y + S.h, en = { pad: 3, most: 0.85 }, An = (b, S, j, Y, M, G) => {
    if (M || G || b.blob || b.droplet && b.droplet.r > 0 || b.droplets?.length) return null;
    const Z = b.unit, et = Math.max(b.hx / Z, 0.5), ft = Math.max(b.hy / Z, 0.5);
    let ct = et, ht = ft, _t = ft;
    if (b.shadow * b.strength > 0) {
      const Qe = b.shadowSoftness, an = b.shadowOffset;
      if (!(Qe > 0) || !Number.isFinite(an)) return null;
      ct = et + 1.5 * Qe, ht = ft + Math.max(0, Qe - an, 1.5 * Qe - 1.6 * an), _t = ft + Math.max(0, Qe + an, 1.5 * Qe + 1.6 * an);
    }
    const wt = Z * S, Ut = (b.cx + b.bodyX) / Z, Vt = b.cy / Z, He = Math.max(0, Math.floor((Ut - ct) * wt) - en.pad), Dt = Math.min(j, Math.ceil((Ut + ct) * wt) + en.pad), nn = Math.max(0, Math.floor((Vt - ht) * wt) - en.pad), Ee = Math.min(Y, Math.ceil((Vt + _t) * wt) + en.pad);
    return Dt > He && Ee > nn && (Dt - He) * (Ee - nn) < en.most * j * Y ? { x: He, y: nn, w: Dt - He, h: Ee - nn } : null;
  }, Hn = (b, S, j, Y) => {
    const M = Y !== void 0 ? Y : b.lens(S);
    let G = At.get(b);
    if (G || At.set(b, G = { sent: [], box: "" }), !M || M.width < 2 || M.height < 2) {
      b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height), G.sent.length = 0;
      return;
    }
    const Z = `${M.left}|${M.top}|${M.width}|${M.height}`;
    if (Z !== G.box) {
      G.box = Z;
      const gt = b.canvas.style;
      gt.left = `${M.left}px`, gt.top = `${M.top}px`, gt.width = `${M.width}px`, gt.height = `${M.height}px`;
    }
    const et = Math.min(window.devicePixelRatio || 1, 2), ft = Math.max(2, Math.round(M.width * et)), ct = Math.max(2, Math.round(M.height * et));
    (b.canvas.width !== ft || b.canvas.height !== ct) && (b.canvas.width = ft, b.canvas.height = ct, G.sent.length = 0);
    const ht = M.unit, _t = M.refraction;
    let wt = !0, Ut, Vt;
    const He = !!_t && _t.paint.length > 1, Dt = q(M, et), nn = _t?.part ? Ie(b, M, et, ft, ct, Dt) : null;
    if (_t) {
      Ut = H.get(b), Ut || H.set(b, Ut = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const gt = performance.now(), Je = Ut.w === ft && Ut.h === ct && Ut.skip === Dt, De = tn(Ut.held, nn);
      if (wt = !j && Je && De && gt - Ut.at < rt, !wt) {
        const Be = Dt ? Math.max(2, Math.ceil(ft / 2 ** Dt)) : ft, la = Dt ? Math.max(2, Math.ceil(ct / 2 ** Dt)) : ct, Xe = N(Be, la, He ? ft : 0, He ? ct : 0);
        Xe.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Xe.back.ctx.clearRect(0, 0, Be, la), Dt ? Xe.back.ctx.setTransform(Be / M.width, 0, 0, la / M.height, 0, 0) : Xe.back.ctx.setTransform(et, 0, 0, et, 0, 0), He && Xe.front && (Xe.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Xe.front.ctx.clearRect(0, 0, ft, ct), Xe.front.ctx.setTransform(et, 0, 0, et, 0, 0)), wt = _t.paint(Xe.back.ctx, (Xe.front ?? C).ctx) === !1 && Je && De, wt || (Vt = Xe, Ut.w = ft, Ut.h = ct, Ut.skip = Dt, Ut.at = gt);
      }
    }
    mt.length = T.length = J.length = 0;
    const Ee = _t ? bt((1 - _t.frost) / 0.4) : 0, Qe = M.strength * Math.max(0, M.tune?.mirror ?? 1) * Ee, an = Qe > 1e-3 ? M.reflection : void 0;
    if (S && M.reflection && !an) {
      const gt = ut.get(b);
      gt && (gt.due = !0);
    }
    let le;
    if (an) {
      let gt = ut.get(b);
      gt || ut.set(b, gt = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Je = gt, De = bt(an.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)), Be = Math.max(2, Math.ceil((M.width + 2 * De) * Et)), la = Math.max(2, Math.ceil((M.height + 2 * De) * Et)), Xe = performance.now();
      if ((S || an.live && j || gt.w !== Be || gt.h !== la || gt.reach !== De) && (gt.due = !0), gt.due && gt.w && tt && !an.live && Xe - gt.at < Ht)
        gt.busy = !0;
      else if (gt.due && gt.w && Xe - gt.at < Nt)
        gt.timer || (gt.timer = window.setTimeout(
          () => {
            Je.timer = 0, ut.get(b) === Je && (b.repaint = !0, se());
          },
          Nt - (Xe - gt.at)
        ));
      else if (gt.due) {
        gt.due = !1, (I.canvas.width !== Be || I.canvas.height !== la) && (I.canvas.width = Be, I.canvas.height = la);
        const Bl = I.ctx;
        Bl.setTransform(1, 0, 0, 1, 0, 0), Bl.clearRect(0, 0, Be, la), Bl.setTransform(Et, 0, 0, Et, De * Et, De * Et), an.paint(Bl, De), le = gt, gt.w = Be, gt.h = la, gt.at = Xe, gt.left = M.left, gt.top = M.top, gt.reach = De, lt.push(gt), wt = !1;
      }
      R("uAroundBox", (gt.left - M.left - gt.reach) / ht, (gt.top - M.top - gt.reach) / ht, gt.w / Et / ht, gt.h / Et / ht), R("uAroundScale", Et * ht), R("uReach", De / ht);
    } else
      R("uAroundBox", 0, 0, 1, 1), R("uAroundScale", 1), R("uReach", 0);
    R("uTextured", _t ? 1 : 0), R("uRefract", _t?.refract ?? 0), R("uMag", _t?.magnify ?? 0), R("uDisp", _t?.dispersion ?? 0), R("uBlurCenter", _t?.blurCenter ?? 0), R("uBlurEdge", _t?.blurEdge ?? 0), R("uBlurShift", Math.log2(Math.max(ht * et / 2.27, 1e-3))), R("uFrost", _t?.frost ?? 0), R("uBackSkip", Dt), R("uFrostBlur", Math.max(0, _t?.blur ?? 0) / ht), R("uFrostMix", bt(_t?.blurMix ?? 1));
    const Ge = Math.max(0, _t?.radial ?? 0);
    R("uRadial", Ge * window.innerWidth / ht, Ge * window.innerHeight / ht);
    const qt = _t?.bezel && _t.bezel.depth > 0 ? _t.bezel : void 0;
    R("uBezel", qt ? qt.depth / ht : 0, qt ? qt.bend / ht : 0, qt ? bt(qt.zoom ?? 1, 0.25, 8) : 1, qt ? Math.max(0, qt.split ?? 0) : 0), R("uBezelShine", qt ? bt(qt.shine ?? 0) : 0), R("uCssPx", 1 / ht), R("uSize", ft, ct), R("uUnit", ht * et), R("uDevicePx", 1 / (ht * et)), R("uCenter", M.cx / ht, M.cy / ht), R("uHalf", Math.max(M.hx / ht, 0.5), Math.max(M.hy / ht, 0.5));
    const Gt = Math.max(0, Math.min(M.radius, M.hx - 0.5, M.hy - 0.5) / ht);
    R("uRadius", Gt);
    const Sn = _t ? qt ? qt.depth / ht : M.band ?? 0 : 0;
    R("uBand", Sn);
    const ke = (gt) => Math.min(Math.max(gt, Sn), Math.max(0, (Math.min(M.hx, M.hy) - 0.5) / ht));
    R("uFieldRadius", ke(Gt));
    const [pn, Yt, Ae, ln] = M.corners ? M.corners.map((gt) => Math.max(0, Math.min(gt, M.hx - 0.5, M.hy - 0.5) / ht)) : [Gt, Gt, Gt, Gt];
    R("uCorners", pn, Yt, Ae, ln), R("uFieldCorners", ke(pn), ke(Yt), ke(Ae), ke(ln)), R("uBodyX", M.bodyX / ht), R("uDrop", (M.droplet?.x ?? 0) / ht, (M.droplet?.r ?? 0) / ht, (M.droplet?.k ?? 0) / ht);
    const Kt = M.droplets, Ze = Kt ? Math.min(av.length, Kt.length) : 0;
    R("uDropCount", Ze);
    for (let gt = 0; gt < Ze; gt++) R(av[gt], Kt[gt].x / ht, Kt[gt].y / ht, Kt[gt].r / ht, Kt[gt].k / ht);
    const It = M.blob;
    R("uBlob", (It?.x ?? 0) / ht, (It?.y ?? 0) / ht, (It?.hx ?? 0) / ht, (It?.hy ?? 0) / ht), R("uBlobShape", (It?.r ?? 0) / ht, (It?.k ?? 0) / ht), R("uBlobNeck", (It?.neck?.x ?? 0) / ht, (It?.neck?.w ?? 0) / ht), R("uBlobFade", It?.fade?.amount ?? 0, It?.fade?.reach ?? 0.5);
    const Ne = It?.material;
    R("uBlobMat", bt(Ne?.frost ?? 0), Math.max(0, Ne?.blur ?? 0) / ht, Math.max(0.05, Ne?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Ne?.bendDepth ?? 1)), R("uBlobLine", Math.max(0, Ne?.borderWidth ?? 0) / ht, bt(Ne?.borderAlpha ?? 0), Ne ? 1 : 0, bt(Ne?.borderShade ?? 1));
    const de = Ne?.color ?? M.color;
    R("uBlobLook", de[0], de[1], de[2], Math.max(0, Ne?.saturation ?? M.tune?.saturation ?? 1)), R("uBevel", Math.max(M.bevel, 2));
    const ye = M.tune ?? {};
    R("uRim", 0.55 * M.strength * (ye.rim ?? 1)), R("uCaustic", 0.08 * M.strength * (ye.caustic ?? 1)), R("uInner", 0.1 * M.strength * (ye.inner ?? 1)), R("uTopRefl", 0.3 * M.strength * (ye.reflection ?? 1)), R("uTopBase", 0.02 * M.strength * (ye.reflection ?? 1)), R("uRimWidth", Math.max(0.05, ye.rimWidth ?? 1)), R("uFresnel", 0.02 * (ye.fresnel ?? 1));
    const Ke = M.reflection ? bt(M.reflection.height * xe.reach, xe.reachMin, Math.max(xe.reachMin, xe.reachMax)) : 0, pl = Math.max(0.01, xe.depth) * Math.max(1, Math.min(M.hx, M.hy, Ke || 1 / 0)) / ht;
    R("uMirror", bt(xe.line) * Qe, xe.band * Qe, pl, bt(xe.dim)), R("uSoft", Math.max(0, xe.soft) * Ke / ht);
    const Kn = Math.max(xe.near + xe.mid + xe.far, 1e-3);
    R("uSeen", xe.near / Kn, xe.mid / Kn, xe.far / Kn, Math.max(0, xe.gain)), R("uBounce", Math.max(0, xe.bounce), bt(xe.tint) * Ee), R("uFall", Math.max(0.05, xe.fall)), R("uUnder", Math.max(0, xe.under), Math.max(xe.under + 1e-3, xe.underFull)), R("uBendCurve", Math.max(0.05, ye.bendCurve ?? 1.6)), R("uEdgeBand", 0.35 * Math.max(0.05, ye.bendDepth ?? 1)), R("uSaturation", Math.max(0, ye.saturation ?? 1)), R("uFrostEdge", Math.max(0.05, ye.frostEdge ?? 1)), R("uShadow", M.shadow * M.strength), R("uShadowSoft", M.shadowSoftness), R("uShadowOffset", M.shadowOffset), R("uShadowFlush", M.shadowFlush ? 1 : 0), R("uSurface", ...M.surface), R("uColor", ...M.color), R("uEdgeClear", M.edgeClear), R("uBorder", ...M.border ?? M.color);
    const Ga = M.outline && M.outline.alpha > 0 ? Math.max(0, M.outline.width) : 0;
    R("uBorderWidth", M.border ? (Math.max(0, M.borderWidth ?? 1) + Ga) / ht : 0), R("uOutline", ...M.outline?.color ?? M.color, Ga ? bt(M.outline.alpha) : 0), R("uOutlineWidth", Ga / ht), R("uBorderAlpha", bt(M.borderAlpha ?? 1));
    const { aim: Ia, mix: Xa } = at(M);
    R("uLightDir", Math.cos(Ia), Math.sin(Ia)), R("uLightMix", Xa);
    const Jn = M.glow ?? Tn(b);
    R("uGlow", (Jn?.x ?? 0) / ht, (Jn?.y ?? 0) / ht, (Jn?.r ?? 0) / ht, Math.max(0, Jn?.amount ?? 0)), R("uGlowHalo", Jn?.halo ? Jn.halo.around === "blob" && It ? 2 : 1 : 0, bt(Jn?.halo?.amount ?? 0)), R("uGlowBlob", bt(Jn?.blob ?? 1));
    let be = ne.get(b);
    const va = M.lightOf && M.lightOf !== b ? ne.get(M.lightOf) : void 0;
    if (va)
      be = { ...va, x: va.x + va.sx - va.bodyX - M.screenX, y: va.y + va.sy - M.screenY };
    else if (M.pointerLight !== !1) {
      if (!be) {
        const Je = Fe(b);
        be = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Je && getComputedStyle(Je).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, ne.set(b, be);
      }
      be.sx = M.screenX + M.bodyX, be.sy = M.screenY, be.hx = M.hx, be.hy = M.hy, be.bodyX = M.bodyX, be.blob = It ? { x: It.x, y: It.y, hx: It.hx, hy: It.hy } : null;
      const gt = be.press || Zt.id !== -1 && Ve(b, be) && Nn(b);
      gt !== be.press && (pe = !0, gt && (be.x = Zt.x - M.screenX, be.y = Zt.y - M.screenY, be.onBlob = Ln(be) && (Math.abs(Zt.x - be.sx) > be.hx || Math.abs(Zt.y - be.sy) > be.hy))), be.press = gt;
    }
    const za = be ? Ct(be, M) : null;
    za ? R("uLight", za[0] / ht, za[1] / ht, za[2] / ht, za[3]) : R("uLight", 0, 0, 1, 0);
    const pa = b.button === !0 && si.on ? jt.get(b) : void 0, yl = pa ? Math.min(Ot, pa.length / ue) : 0;
    R("uNearCount", yl), yl && R("uNearFade", Math.max(0.01, si.lightFade));
    for (let gt = 0; gt < yl; gt++) {
      const Je = ae[gt];
      for (let De = 0; De < Je.length; De++) {
        const Be = gt * ue + De * 4;
        R(Je[De], pa[Be], pa[Be + 1], pa[Be + 2], pa[Be + 3]);
      }
      R(we[gt], pa[gt * ue + ue - 2], pa[gt * ue + ue - 1]);
    }
    if (wt && G.sent.length === mt.length && mt.every((gt, Je) => gt === G.sent[Je])) return;
    G.sent = mt.slice(), (l.width < ft || l.height < ct) && (l.width = Math.max(l.width, ft), l.height = Math.max(l.height, ct)), i.viewport(0, 0, ft, ct), i.activeTexture(i.TEXTURE0), Ut && Vt ? Ut.held = v(Ut.back, Vt.back.canvas, !0, nn) : i.bindTexture(i.TEXTURE_2D, Ut?.back.tex ?? vt.back), i.activeTexture(i.TEXTURE1), Ut && Vt?.front && He ? v(Ut.front, Vt.front.canvas, !1) : i.bindTexture(i.TEXTURE_2D, He && Ut?.front.tex || vt.front), i.activeTexture(i.TEXTURE2), le ? v(le.pic, I.canvas, !0) : i.bindTexture(i.TEXTURE_2D, an && ut.get(b)?.pic.tex || vt.back), xt();
    const un = _t && !It?.material ? Math.max(0, _t.blur ?? 0) * Math.min(1, Math.max(0.05, ye.frostEdge ?? 1)) * et : 0, ve = un >= V.sigma && 4 * M.hx * M.hy * et * et >= V.area ? Math.min(V.most, Math.floor(un / V.texel)) : 0, ja = ve >= 2 ? Math.ceil(ft / ve) + 1 : 0, Ya = ve >= 2 ? Math.ceil(ct / ve) + 1 : 0;
    if (ve >= 2 && kt(ja, Ya)) {
      const gt = 1 / (ve * dt.w), Je = 1 / (ve * dt.h);
      i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, vt.front), i.bindFramebuffer(i.FRAMEBUFFER, dt.fbo), i.invalidateFramebuffer(i.FRAMEBUFFER, [i.COLOR_ATTACHMENT0]), i.viewport(0, 0, ja, Ya), i.uniform4f(P, 1, ve, gt, Je), i.drawArrays(i.TRIANGLES, 0, 3), i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, ft, ct), i.bindTexture(i.TEXTURE_2D, dt.tex), i.uniform4f(P, 2, ve, gt, Je), nt = 2;
    } else nt && (i.uniform4f(P, 0, 1, 0, 0), nt = 0);
    const on = An(M, et, ft, ct, yl, !!Jn?.halo);
    on && (i.enable(i.SCISSOR_TEST), i.scissor(on.x, ct - on.y - on.h, on.w, on.h)), i.drawArrays(i.TRIANGLES, 0, 3), b.ctx.clearRect(0, 0, ft, ct), on ? (i.disable(i.SCISSOR_TEST), b.ctx.drawImage(l, on.x, l.height - ct + on.y, on.w, on.h, on.x, on.y, on.w, on.h)) : b.ctx.drawImage(l, 0, l.height - ct, ft, ct, 0, 0, ft, ct), b.drawn?.();
  }, Bn = /* @__PURE__ */ new Set(), na = (b) => {
    let S = !1;
    for (const j of [...Bn])
      j(b) ? S = !0 : Bn.delete(j);
    return S;
  };
  let wn = !1, Ra = 0;
  const aa = (b) => {
    const S = Ra ? Math.min((b - Ra) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    Ra = b, wn = na(S), wn ? requestAnimationFrame(aa) : Ra = 0;
  }, $a = () => {
    wn || !Bn.size || (wn = !0, requestAnimationFrame(aa));
  };
  let Rn = 0, vn = 0;
  const ml = (b) => {
    if (Rn = 0, St) return;
    const S = vn ? Math.min((b - vn) / 1e3, 1 / 30) : 1 / 60;
    vn = b;
    const j = it.matches, Y = Rt.active && !j ? 1 : 0, M = Rt.mix;
    Rt.mix += (Y - Rt.mix) * Math.min(1, S * 6), Math.abs(Rt.mix - Y) < 2e-3 && (Rt.mix = Y);
    const G = Rt.moved || Rt.mix !== M;
    Rt.moved = !1;
    let Z = Rt.mix !== Y;
    tt = K || Z, na(S) && (Z = tt = !0);
    const et = [];
    let ft = $e;
    $e = !1;
    for (const ct of Bt) {
      const ht = ct.step(S, j), _t = Aa(ct, S, j), wt = ht || _t, Ut = cn(ct, S, j), Vt = mn(ct, S, j), He = Ut || Vt;
      (wt || He) && (Z = tt = !0);
      const Dt = ct.button === !0;
      if (Dt && ct.visible !== _e.has(ct) && (ft = !0), !ct.visible) continue;
      const nn = ct.repaint === !0;
      if (wt || He || ct.dirty || nn || G) {
        const Ee = ct.dirty;
        ct.dirty = !1, ct.repaint = !1, Dt ? et.push({ v: ct, refresh: Ee, repaint: wt || Ee || nn }) : Hn(ct, Ee, wt || Ee || nn);
      }
    }
    if (et.length || ft) {
      const ct = /* @__PURE__ */ new Map();
      for (const wt of et) ct.set(wt.v, wt.v.lens(wt.refresh));
      const { changed: ht, regrouped: _t } = Ft(ct);
      for (const wt of et) Hn(wt.v, wt.refresh, wt.repaint || _t.has(wt.v), ct.get(wt.v));
      for (const wt of ht) wt.visible && !et.some((Ut) => Ut.v === wt) && Hn(wt, !1, _t.has(wt), ct.get(wt));
    }
    if (pe && (Z = !0), pe = !1, Z) for (const ct of lt) ct.busy = !0;
    if (lt.length = 0, K = Z, Z) se();
    else {
      Rn || (vn = 0);
      let ct = !1;
      for (const [ht, _t] of ut)
        _t.busy && (_t.busy = !1, _t.due = !0, _t.at = 0, ht.repaint = !0, ct = !0);
      ct && se();
    }
  }, se = () => {
    !Rn && !St && (Rn = requestAnimationFrame(ml));
  }, dn = () => {
    for (const b of Bt) b.dirty = !0;
    se();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerType === "mouse" && (Rt.x = b.clientX, Rt.y = b.clientY, Rt.active = !0, Rt.moved = !0, se());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    Rt.active = !1, Rt.moved = !0, se();
  }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || it.matches || !(b.target instanceof Node) || Kf.has(b)) return;
      let S = null, j = null;
      for (const G of Bt) {
        const Z = Fe(G);
        if (!(G.pull !== !0 || !Z || !Z.contains(b.target) || Z.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (gn.get(G)?.by) return;
          (!j || j.contains(Z)) && (S = G, j = Z);
        }
      }
      if (!S || !j) return;
      const Y = sa(S);
      if (!Y.moved) {
        const G = getComputedStyle(j).translate;
        Y.own = !G || G === "none" ? null : G.split(" ");
      }
      const M = ta(j, Y);
      Y.by = { id: b.pointerId, x: b.clientX, y: b.clientY, nowX: b.clientX, nowY: b.clientY, cx: M.x, cy: M.y, lastX: M.x, lastY: M.y, size: Math.max(j.offsetWidth, j.offsetHeight) }, Y.driftX = Y.driftY = 0, S.held = !0, se();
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
    for (const [S, j] of gn)
      j.by?.id === b.pointerId && (ea(S, j), se());
  };
  window.addEventListener("pointerup", Nl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Nl, { passive: !0, capture: !0 });
  const Pa = () => {
    Rt.moved = !0, se();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerId === Zt.id && (Zt.x = b.clientX, Zt.y = b.clientY, Zt.over = b.target, Pa());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (b) => {
      b.button !== 0 || Kf.has(b) || (Zt.x = b.clientX, Zt.y = b.clientY, Zt.over = b.target, Zt.id = b.pointerId, Pa());
    },
    { passive: !0, capture: !0 }
  );
  const Dl = (b) => {
    if (b.pointerId === Zt.id) {
      Zt.id = -1;
      for (const S of ne.values()) S.press = !1;
      Pa();
    }
  };
  window.addEventListener("pointerup", Dl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Dl, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || Kf.has(b) || !(b.target instanceof Node)) return;
      const S = b.target instanceof Element ? b.target.closest(fn) : null, j = S && !S.matches('[data-disabled], [aria-disabled="true"]') ? S : null;
      let Y = null, M = null;
      for (const Z of Bt) {
        const et = Fe(Z);
        !et || et.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (Z.button === !0 ? !(Z.pressArea ?? et).contains(b.target) : !j || Z.choices === !1 || !Z.visible || !et.contains(j)) || (!M || M.contains(et)) && (Y = Z, M = et);
      }
      const G = Y && We(Y, b.clientX, b.clientY, Y.button === !0 ? void 0 : j ?? void 0);
      G && (G.by = b.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const gl = (b) => {
    for (const S of Oe.values())
      S.by === b.pointerId && (S.by = -1, se());
  };
  window.addEventListener("pointerup", gl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", gl, { passive: !0, capture: !0 });
  const vl = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    if (!S) {
      for (const et of Oe.values()) et.key = !1;
      return se();
    }
    const j = document.activeElement;
    if (!j) return;
    const Y = j.closest(fn), M = Y && !Y.matches('[data-disabled], [aria-disabled="true"]') ? Y : null;
    let G = null, Z = null;
    for (const et of Bt) {
      const ft = Fe(et);
      if (!(!ft || ft.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (et.button === !0) {
          if (!j.contains(et.canvas)) continue;
          const ct = We(et);
          ct && (ct.key = !0);
        } else M && et.choices !== !1 && et.visible && ft.contains(M) && (!Z || Z.contains(ft)) && (G = et, Z = ft);
    }
    if (G && M) {
      const et = M.getBoundingClientRect(), ft = We(G, et.left + et.width / 2, et.top + et.height / 2, M);
      ft && (ft.key = !0);
    }
    se();
  };
  window.addEventListener("keydown", vl, !0), window.addEventListener("keyup", vl, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of Oe.values()) b.key = !1;
      se();
    },
    !0
  );
  const Xn = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    const j = document.activeElement;
    for (const [Y, M] of ne) {
      const G = S && !M.free && !!j && j.contains(Y.canvas);
      G && !M.key && !M.press && (M.x = M.bodyX, M.y = 0), M.key = G;
    }
    se();
  };
  return window.addEventListener("keydown", Xn, !0), window.addEventListener("keyup", Xn, !0), window.addEventListener(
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
    for (const b of Bt)
      b.lost(), b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height);
    for (const [b, S] of gn) {
      const j = Fe(b);
      b.held = !1, j && S.moved && (j.style.translate = ""), j && S.scaled && (j.style.scale = "");
    }
    gn.clear(), $a(), is = void 0;
  }), {
    add: (b) => {
      Bt.add(b), $e = !0, se();
    },
    remove: (b) => {
      Bt.delete(b), ne.delete(b), Oe.delete(b), b.button === !0 && ($e = !0, se()), jt.delete(b), _e.delete(b), b.near = void 0;
      const S = gn.get(b);
      if (S) {
        gn.delete(b), b.held = !1;
        const M = Fe(b);
        M && S.moved && (M.style.translate = ""), M && S.scaled && (M.style.scale = "");
      }
      const j = ut.get(b);
      j && (ut.delete(b), clearTimeout(j.timer), i.deleteTexture(j.pic.tex));
      const Y = H.get(b);
      Y && (H.delete(b), i.deleteTexture(Y.back.tex), i.deleteTexture(Y.front.tex));
    },
    wake: se,
    light: (b, S) => {
      b.button === !0 || S?.press ? We(b, void 0, void 0, void 0, S?.on, S?.press === !0 && b.button !== !0) : We(b, void 0, void 0, S?.on ?? Fe(b) ?? void 0);
    },
    lit: (b) => (Oe.get(b)?.glow.x ?? 0) > 4e-3 || (ne.get(b)?.glow.x ?? 0) > 4e-3,
    drive: (b) => (Bn.add(b), St ? $a() : se(), () => {
      Bn.delete(b);
    }),
    resolveColor: he
  };
}
let is;
function ws() {
  return typeof window > "u" ? null : (is === void 0 && (is = e2()), is);
}
const lv = 1.08, n2 = 1.04, iv = 0.08, a2 = 6, l2 = 0.25, uv = /* @__PURE__ */ new WeakMap(), ov = 0.16, rv = 0.15, Wr = { x: 24, y: 20 }, po = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, us = { after: 120, apart: 50 };
let sv = 0, np = 0;
function i2(l, i) {
  const s = () => {
    const r = Math.max(sv, np + us.after) - performance.now();
    if (r > 0) return l(window.setTimeout(s, r));
    sv = performance.now() + us.apart, l(0), i();
  };
  l(window.setTimeout(s, us.after));
}
const Jf = 24, Wf = 128, u2 = `
${Wb}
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
function dd(l, i) {
  if (Object.is(l, i)) return !0;
  if (Array.isArray(l) && Array.isArray(i)) return l.length === i.length && l.every((c, d) => dd(c, i[d]));
  if (!yt.isValidElement(l) || !yt.isValidElement(i) || l.type !== i.type || l.key !== i.key) return !1;
  const s = l.props, r = i.props;
  for (const c of /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(r)])) {
    const d = s[c], h = r[c];
    if (c === "children") {
      if (!dd(d, h)) return !1;
    } else if ((c === "icon" || (d === null || typeof d != "object") && typeof d != "function" || (h === null || typeof h != "object") && typeof h != "function") && !Object.is(d, h) && !(typeof d == "function" && typeof h == "function"))
      return !1;
  }
  return !0;
}
function os({ children: l }) {
  const [i, s] = yt.useState({ look: l, turn: 0 }), r = Array.isArray(l);
  if (!r && !dd(i.look, l) && s({ look: l, turn: i.turn + 1 }), r) return /* @__PURE__ */ Mt.jsx(Mt.Fragment, { children: l.map((c, d) => /* @__PURE__ */ Mt.jsx(os, { children: c }, d)) });
  if (i.turn === 0 || l === null || l === void 0 || typeof l == "boolean") return /* @__PURE__ */ Mt.jsx(Mt.Fragment, { children: l });
  if (typeof l == "string" || typeof l == "number") {
    const c = String(l);
    return /* @__PURE__ */ Mt.jsxs(Mt.Fragment, { children: [
      /* @__PURE__ */ Mt.jsx("span", { "aria-hidden": !0, children: Array.from(c, (d, h) => /* @__PURE__ */ Mt.jsx("span", { "data-glass-letter": "", style: { "--glass-c": h }, children: d }, h)) }, i.turn),
      /* @__PURE__ */ Mt.jsx("span", { className: "sr-only", children: c })
    ] });
  }
  return /* @__PURE__ */ Mt.jsx("span", { "data-glass-in": "", style: { display: "inline-flex" }, children: l }, i.turn);
}
function o2() {
  return /* @__PURE__ */ Mt.jsx("style", { href: "liquid-glass", precedence: "default", children: u2 });
}
function ap({
  material: l = "clear",
  droplet: i = "none",
  tint: s = 0.6,
  blur: r = 0,
  backdrop: c,
  live: d = !1,
  slack: h = 0,
  except: m,
  trigger: g,
  disabled: y = !1,
  swell: x = !0,
  pulse: v,
  pulseHold: w,
  pull: C = !0,
  restHeight: D,
  optics: B
}) {
  const Q = yt.useRef(null), F = yt.useRef(i);
  F.current = i;
  const N = Math.max(0, typeof h == "number" ? h : h.x ?? 0), L = Math.max(0, typeof h == "number" ? h : h.y ?? 0), q = typeof h == "object" && !!h.fixedWidth, H = yt.useRef({ tint: s, blur: r, optics: B, restHeight: D });
  H.current = { tint: s, blur: r, optics: B, restHeight: D };
  const I = yt.useRef(null);
  yt.useEffect(() => I.current?.(), [i, s, r, B, D]);
  const lt = yt.useRef(null), ut = yt.useRef(w);
  ut.current = w;
  const Et = yt.useRef(null), Nt = yt.useRef(i);
  yt.useEffect(() => {
    const tt = Nt.current;
    Nt.current = i, tt !== i && tt !== "none" && i !== "none" && Et.current?.();
  }, [i]);
  const Ht = yt.useRef(v);
  return yt.useEffect(() => {
    Object.is(Ht.current, v) || (Ht.current = v, lt.current?.());
  }, [v]), yt.useEffect(() => {
    const tt = Q.current, K = tt?.parentElement, vt = tt?.getContext("2d"), rt = y ? null : ws();
    if (!tt || !K || !vt || !rt) return;
    const V = l === "clear";
    let P = 0, nt = 0, dt = !1, kt = null, Pt = null, Jt = [1, 1, 1], mt = [
      [1, 1, 1],
      [1, 1, 1]
    ], T = null, J = 1, R = null, st = !1, xt = 1, At = !1, Bt = !1, it = !1, St = !1, Me = !1;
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
    }, xn = { x: 0, v: 0 }, ge = { x: 0, v: 0 }, he = { x: 0, v: 0 }, Rt = { x: 1, v: 0 }, Zt = { x: 0, v: 0 };
    let ne = [];
    const pe = [], Fe = (Ft, Mn, Ie, tn) => {
      const en = `${Mn.toFixed(1)}|${Ie.toFixed(3)}|${tn.toFixed(3)}`;
      if (pe[Ft] === en) return;
      pe[Ft] = en;
      const An = ne[Ft].el.style;
      An.setProperty("--glass-drop-x", `${Mn.toFixed(1)}px`), An.setProperty("--glass-drop-size", Ie.toFixed(3)), An.setProperty("--glass-drop-out", tn.toFixed(3));
    };
    let Ln = 0, Ve = 0;
    const Nn = [];
    let cn = 0, fn = 0, Oe = 0, Le = !1;
    const We = () => {
      Le = !1, St ? (ge.v += Wr.x, he.v += Wr.y) : Oe = ov;
    };
    let mn = 0, Tn = 0, gn = "", sa = "", ta = "";
    const ea = (Ft) => {
      gn !== Ft && (gn = Ft, Ft ? K.style.setProperty("--glass-bend", Ft) : K.style.removeProperty("--glass-bend"));
    }, Aa = () => 1 + 2 * a2 / Math.max(P, 1), at = {
      canvas: tt,
      ctx: vt,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: x,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: C && x,
      grow: 1,
      step: (Ft, Mn) => {
        if (Mn) {
          xn.x = ge.x = he.x = xn.v = ge.v = he.v = 0, Zt.x = dt && F.current === "apart" ? 1 : 0, Zt.v = 0;
          for (const se of Nn)
            se.x = Zt.x, se.v = 0;
          return cn = Zt.x ? 0 : 1, Tn = St ? 1 : 0, fn = Oe = mn = 0, Le = !1, ea(""), Rt.x = 1, at.grow = 1, xt !== 1 && (at.dirty = !0), xt = 1, !1;
        }
        const Ie = fn > 0;
        fn = Math.max(0, fn - Ft);
        const tn = Oe > 0;
        Oe = Math.max(0, Oe - Ft);
        const en = St || Ie || tn ? 1 : 0, An = it || x && at.held === !0 || Ie, Hn = An ? Math.min(lv, Aa()) : en ? Math.min(n2, Aa()) : 1, Bn = Wa(xn, An ? 1 : 0, fl.press, Ft), na = Wa(ge, en, fl.hoverX, Ft), wn = Wa(he, en, fl.hoverY, Ft), Ra = Wa(Rt, Hn, fl.press, Ft), aa = F.current === "apart" && at.visible && !it, $a = ne.length > 0;
        let Rn = dt ? Wa(Zt, aa ? 1 : 0, $a ? aa ? fl.budBody : fl.budIn : aa ? fl.dropletOut : fl.dropletIn, Ft) : !1;
        Ve = $a && aa ? Ve + Ft : 0;
        for (let se = 0; se < ne.length; se++) {
          const dn = aa && Ve >= dl.wait + (se ? dl.lead + (se - 1) * dl.stagger : 0);
          (Wa(Nn[se] ??= { x: 0, v: 0 }, dn ? 1 : 0, dn ? fl.budOut : fl.budIn, Ft) || aa && !dn) && (Rn = !0);
        }
        cn = bt(cn + (aa ? -1 : 1) * Ft * 12), Le && (aa || Zt.x < rv) && We(), mn = bt(mn + ((Ie ? 1 : 0) - mn) * Math.min(1, Ft * (Ie ? po.in : po.out))), !Ie && mn < 4e-3 && (mn = 0), Tn = bt(Tn + (en - Tn) * Math.min(1, Ft * (en > Tn ? po.even : po.back)));
        const vn = mn * po.amount * 2 * iv;
        ea(mn ? `${(1 + vn * (ge.x - Tn) * nt / Math.max(P, 1)).toFixed(4)} ${(1 + vn * (he.x - Tn)).toFixed(4)}` : ""), at.grow = Rt.x;
        const ml = 1 - xt > 4e-3;
        return xt = ml ? xt + (1 - xt) * Math.min(1, Ft * 14) : 1, Bn || na || wn || Ra || Rn || Ie || tn || Le || mn > 0 || ml || V && d && at.visible;
      },
      lens: (Ft) => {
        if (Ft) {
          P = K.offsetWidth, nt = K.offsetHeight;
          const le = getComputedStyle(K), Ge = (Yt) => Yt.endsWith("%") ? Math.min(P, nt) * parseFloat(Yt) / 100 : parseFloat(Yt) || 0, qt = Ge(le.borderTopLeftRadius);
          kt = qt >= Math.min(P, nt) / 2 - 0.5 ? null : qt;
          const Gt = [qt, Ge(le.borderTopRightRadius), Ge(le.borderBottomRightRadius), Ge(le.borderBottomLeftRadius)];
          Pt = kt !== null && Gt.some((Yt) => Math.abs(Yt - qt) > 0.01) ? Gt : null;
          const Sn = dt, ke = F.current === "none" ? [] : [...K.children].filter((Yt) => Yt.hasAttribute("data-glass-drop"));
          dt = ke.length > 0, ne = ke.length > 1 ? ke.map((Yt) => ({ x: Yt.offsetLeft + K.clientLeft + Yt.offsetWidth / 2 - P / 2, y: Yt.offsetTop + K.clientTop + Yt.offsetHeight / 2 - nt / 2, r: Yt.offsetWidth / 2, el: Yt })).sort((Yt, Ae) => Yt.x - Ae.x).slice(0, 4) : [], pe.length = 0, Ln = ne.length ? Math.max(0, P / 2 - (ne[0].x - ne[0].r - Math.max(0, ne[1].x - ne[1].r - ne[0].x - ne[0].r))) : 0, dt !== Sn && rt.wake();
          const pn = rt.resolveColor(zd(K.parentElement));
          if (Jt = [pn[0], pn[1], pn[2]], V) {
            const Yt = H.current.optics, Ae = 0.2126 * Jt[0] + 0.7152 * Jt[1] + 0.0722 * Jt[2], ln = Yt?.tintColor || getComputedStyle(K).getPropertyValue("--glass-tint").trim() || (Ae > 0.5 ? "" : Yt?.dark?.tintColor ?? ""), Kt = ln ? rt.resolveColor(ln) : null, Ze = Kt ? [Kt[0], Kt[1], Kt[2]] : Ae > 0.5 ? [1, 1, 1] : [0, 0, 0], It = 0.2126 * Ze[0] + 0.7152 * Ze[1] + 0.0722 * Ze[2] > 0.5 ? "light" : "dark";
            K.dataset.glassTone !== It && (K.dataset.glassTone = It), st = It === "dark", mt = [Ze, Ze];
            const Ne = st ? { ...Yt, ...Yt?.dark } : Yt, de = Ne?.borderColor && (Ne.borderAlpha ?? 0) > 0 ? rt.resolveColor(Ne.borderColor) : null;
            T = de ? [[de[0], de[1], de[2]], [de[0], de[1], de[2]]] : null, J = de ? bt((Ne?.borderAlpha ?? 0) * de[3]) : 1;
            const ye = (Ne?.outlineAlpha ?? 0) > 0 ? rt.resolveColor(Ne?.outlineColor || "#000000") : null;
            R = ye ? { color: [ye[0], ye[1], ye[2]], alpha: bt((Ne?.outlineAlpha ?? 0) * ye[3]) } : null, xt = 1, Bt = !0;
          } else {
            const Yt = "glassReady" in K.dataset, Ae = K.style.transition;
            K.style.transition = "none", Yt && delete K.dataset.glassReady;
            const ln = getComputedStyle(K), Kt = rt.resolveColor(ln.backgroundColor), Ze = ln.borderTopStyle === "solid" && parseFloat(ln.borderTopWidth) || 0, It = rt.resolveColor(ln.borderTopColor), Ne = ln.backgroundImage !== "none" || ln.borderTopStyle !== "solid" && ln.borderTopStyle !== "none";
            Yt && (K.dataset.glassReady = "", getComputedStyle(K).backgroundColor), K.style.transition = Ae;
            const de = yu(Jt, [Kt[0], Kt[1], Kt[2]], Kt[3]), ye = Ze > 0 && It[3] > 0.02 ? yu(de, [It[0], It[1], It[2]], It[3]) : null;
            At = Ne || Kt[3] < 0.02 && !ye;
            const Ke = Bt ? yu(mt[0], mt[1], xt) : de, pl = Bt && T ? yu(T[0], T[1], xt) : ye ?? de, Kn = Bt && (Ke.some((Ga, Ia) => Math.abs(Ga - de[Ia]) > 4e-3) || !!T != !!ye);
            mt = [Ke, de], T = ye ? [pl, ye] : null, xt = Kn ? 0 : 1, Bt = !0, Kn && rt.wake();
          }
        }
        if (P < 2 || nt < 2) return null;
        if (At)
          return Me && (Me = !1, delete K.dataset.glassReady), null;
        const Mn = bt(xn.x, -0.12, 1.15), Ie = Math.max(0.5, Rt.x), tn = In(1, Math.min(lv, Aa()), Mn) / Ie, en = nt * iv / Ie, An = ne.length > 0, Hn = dt ? bt(Zt.x, 0, An ? 1.2 : 1.06) : 0, Bn = An ? Ln * Hn : nt * (1 + l2) * Hn, na = Math.max(1, H.current.restHeight ?? nt), wn = nt / 2 * tn + en * he.x, Ra = (P / 2 - nt / 2) * tn + en * In(ge.x - he.x, ge.x * 0.5, hl(0, 0.15, Hn)), aa = An ? Math.ceil((ne[ne.length - 1].x - (P / 2 - Ln)) * dl.overshoot) + 2 : 0, $a = Math.max(P / 2 * tn + en * ge.x, !An && Hn > 1e-3 ? Ra + wn : 0), Rn = at.pulled?.sx ?? 1, vn = at.pulled?.sy ?? 1, ml = Rn === 1 && vn === 1 ? 0 : Math.max(P, nt) <= sn.smallUntil ? sn.smallStretchMax : sn.stretchMax, se = x ? Math.ceil(ep(nt) / 4) + 3 : 0, dn = H.current.optics, Nl = (dn?.shadow ?? 1) > 0, Pa = (x ? 34 : 34 * 0.6) * Math.max(0.05, dn?.shadowSoftness ?? 1) * 1.5, Dl = ((x ? 22 : 22 * 0.5) * Math.max(0, dn?.shadowOffset ?? 1) * 1.6 + Pa) / wo, gl = Nl && (dn?.shadowSoftness ?? 1) > 1 ? Math.ceil(na * Pa / wo) + 8 : 0, vl = dn?.bendMode !== "bezel" ? 0 : dn.bendDepth === void 0 ? Math.min(0.3 * Math.min(P, nt), 36) : bt(dn.bendDepth) * Math.min(P, nt) / 2, Xn = vl > 0 ? { depth: vl, bend: (dn?.refraction ?? 2) * 0.5 * vl, zoom: dn?.zoom, split: 0.2 * Math.max(0, dn?.dispersion ?? 0.6), shine: dn?.rimShine } : void 0, b = Xn && Xn.bend < 0 ? Math.ceil(-Xn.bend) + 2 : 0, S = Math.max(8, Math.ceil($a * (1 + ml) - P / 2 + 2), se, aa, gl, b), j = Math.max(10, Math.ceil(wn * (1 + ml) - nt / 2 + 2), se, Math.ceil(gl / 3), b), Y = Math.max(Nl ? Math.round(na * Math.max(0.8, Dl + 0.08) + 4) + (gl ? 8 : 0) : j, b), M = j + (N > 0 || L > 0 ? (Jf - (Math.ceil(nt) + j + Y) % Jf) % Jf : 0), G = N > 0 && !q ? (Wf - (Math.ceil(P) + 2 * S) % Wf) % Wf : 0, Z = `${S + P / 2}px ${M + nt / 2}px`, et = Rn === 1 && vn === 1 ? "" : `${(1 / Rn).toFixed(6)} ${(1 / vn).toFixed(6)}`;
        (et !== sa || et && Z !== ta) && (tt.style.transformOrigin = ta = Z, tt.style.scale = sa = et);
        const ft = K.getBoundingClientRect(), ct = bt(xn.x), ht = na / wo, _t = In(wo * 0.42, 62, ct), wt = kt === null ? 999 : kt * (wn / (nt / 2)), Ut = Pt ? Pt.map((le) => le * (wn / (nt / 2))) : void 0, { tint: Vt, blur: He, optics: Dt } = H.current, nn = Math.max(bt(Dt?.light ?? 1, 0, 3), 1e-4), Ee = nt * 0.34 * vn * hl(0, 0.15, Hn) * (1 - hl(0.8, 1, Hn)), Qe = Math.hypot(wn * vn, Bn * tn * Rn / 2) - wn * vn, an = An ? ne.flatMap((le, Ge) => {
          const qt = Math.min(Nn[Ge]?.x ?? 0, 1 + dl.overshoot), Gt = In(dl.seed, 1, hl(0, Math.min(1, dl.grown + Ge * dl.grownStep), qt)), Sn = In(In(ne[0].x, le.x, bt(dl.from)), le.x, qt);
          if (Fe(Ge, Sn - le.x, Gt, bt(qt)), qt <= 1e-3) return [];
          const ke = na * dl.softness * hl(0, 0.15, qt) * (1 - hl(0.8, 1, qt));
          return [{ x: Sn, y: le.y, r: le.r * Gt, k: ke * (1 - 0.6 * cn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -S - K.clientLeft,
          top: -M - K.clientTop,
          width: P + 2 * S + G,
          height: nt + M + Y,
          unit: ht,
          cx: S + P / 2,
          cy: M + nt / 2,
          hx: ((P / 2 - Bn / 2) * tn + en * ge.x) * Rn,
          hy: wn * vn,
          radius: wt,
          corners: Ut,
          bodyX: -Bn / 2 * tn * Rn,
          droplets: an,
          droplet: !An && Hn > 1e-3 ? {
            x: Ra * Rn,
            r: wn * vn,
            k: In(Ee, Math.min(Ee, 4 * Qe), cn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (kt === null ? _t : Math.min(_t, wt / ht * 1.2)) * Math.max(0.05, Dt?.bevel ?? 1),
          band: kt === null || dt ? void 0 : _t * 0.35 * Math.max(0.05, Dt?.bendDepth ?? 1),
          shadow: 0.12 * In(0.55, 1, ct) * Math.max(0, Dt?.shadow ?? 1) / nn,
          shadowSoftness: 34 * In(0.6, 1, ct) * Math.max(0.05, Dt?.shadowSoftness ?? 1),
          shadowOffset: 22 * In(0.5, 1, ct) * Math.max(0, Dt?.shadowOffset ?? 1),
          shadowFlush: Dt?.shadowFlush,
          strength: nn,
          tune: Dt && {
            rim: Dt.rim,
            rimWidth: Dt.rimWidth,
            fresnel: Dt.fresnel,
            inner: Dt.inner,
            reflection: Dt.reflection,
            caustic: Dt.caustic,
            mirror: Dt.mirror,
            bendCurve: Dt.bendCurve,
            bendDepth: Dt.bendDepth,
            saturation: Dt.saturation,
            frostEdge: Dt.frostEdge
          },
          color: yu(mt[0], mt[1], xt),
          border: T ? yu(T[0], T[1], xt) : void 0,
          borderAlpha: V ? J : void 0,
          borderWidth: V ? Dt?.borderWidth : void 0,
          outline: V && R ? { ...R, width: Math.max(0, Dt?.outlineWidth ?? 1) } : void 0,
          surface: Jt,
          edgeClear: 0.2,
          cursorLight: Dt?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: V ? {
            height: na,
            live: d,
            paint: (le, Ge) => {
              const qt = K.getBoundingClientRect(), Gt = { left: qt.left + (qt.width - P) / 2 - S, top: qt.top + (qt.height - nt) / 2 - M, width: P + 2 * S + G, height: nt + M + Y };
              Jb(le, (c ? K.closest(c) : null) ?? document.body, Gt, Ge, {
                skip: (Sn) => Sn === K || Sn.hasAttribute("data-glass-skip") || !!m && Sn.matches(m),
                onStale: Ot
              });
            }
          } : void 0,
          refraction: V ? {
            paint: (le) => {
              le.translate(S, M);
              const Ge = $b(Jt), qt = Ge !== ot.fill;
              ot.fill = Ge, le.fillStyle = Ge, le.fillRect(-S, -M, P + 2 * S + G, nt + M + Y);
              const Gt = (c ? K.closest(c) : null) ?? document.body, Sn = K.getBoundingClientRect(), ke = Sn.left + (Sn.width - P) / 2, pn = Sn.top + (Sn.height - nt) / 2, Yt = le.canvas, Ae = `${Yt.width}:${Yt.height}:${Math.round(ke * 2)}:${Math.round(pn * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, ln = performance.now();
              ot.ctx || (ot.ctx = ot.canvas.getContext("2d"));
              const Kt = { left: ke - S, top: pn - M, right: ke + P + S, bottom: pn + nt + Y }, Ze = ke - ot.lx + scrollX - ot.sx, It = pn - ot.ly + scrollY - ot.sy, Ne = ot.pinned.filter((un) => {
                const ve = un.getBoundingClientRect();
                return ve.width > 0 && ve.height > 0 && ve.right > Kt.left && ve.left < Kt.right && ve.bottom > Kt.top && ve.top < Kt.bottom;
              }), de = scrollX === ot.sx && scrollY === ot.sy ? Ne.every((un) => ot.painted.includes(un)) : ot.rigid && !Ne.length && !ot.pins.some((un) => un.right > Ze - S && un.left < Ze + P + S && un.bottom > It - M && un.top < It + nt + Y), ye = !d && de && ot.size === `${Yt.width}:${Yt.height}` && Math.abs(Ze) < 0.05 && Math.abs(It) < 0.05, Ke = le.getTransform(), pl = Ae !== ot.key, Kn = !d && ot.ex + ot.ey > 0 && de && Ke.a === ot.a && Ke.d === ot.d && Ze - S > ot.box.left - 0.05 && It - M > ot.box.top - 0.05 && Ze + P + S < ot.box.right + 0.05 && It + nt + Y < ot.box.bottom + 0.05, Ga = ot.scrolled;
              ot.scrolled = !1, ot.near !== at.near && (ot.near = at.near, ot.stale = !0);
              const Ia = ln - ot.at > (d ? 12 : 120), Xa = ye && Ga, Jn = !!ot.ctx && (ot.stale || (Kn ? qt : pl && !ye || Ia && !Xa));
              if (clearTimeout(ot.timer), ot.timer = 0, ot.ctx && Jn) {
                ot.stale = !1, ot.key = Ae, ot.at = ln, ot.size = `${Yt.width}:${Yt.height}`, ot.lx = ke, ot.ly = pn, ot.sx = scrollX, ot.sy = scrollY;
                const un = d ? 0 : N, ve = d ? 0 : L, ja = Math.round(un * Ke.a), Ya = Math.round(ve * Ke.d);
                ot.ex = ja, ot.ey = Ya, ot.a = Ke.a, ot.d = Ke.d, ot.e = Ke.e, ot.f = Ke.f, ot.box = { left: -S - un, top: -M - ve, right: P + S + un, bottom: nt + Y + ve };
                const on = { left: Kt.left - un, top: Kt.top - ve, right: Kt.right + un, bottom: Kt.bottom + ve };
                (ot.canvas.width !== Yt.width + 2 * ja || ot.canvas.height !== Yt.height + 2 * Ya) && (ot.canvas.width = Yt.width + 2 * ja, ot.canvas.height = Yt.height + 2 * Ya);
                const gt = ot.ctx;
                gt.setTransform(1, 0, 0, 1, 0, 0), gt.clearRect(0, 0, ot.canvas.width, ot.canvas.height), gt.setTransform(Ke.a, Ke.b, Ke.c, Ke.d, Ke.e + ja, Ke.f + Ya);
                const Je = { pinned: [], touched: !1, loose: !1 };
                xs(gt, Gt, {
                  origin: { left: ke, top: pn },
                  region: on,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Kt,
                  skip: (De) => De === K || De.hasAttribute("data-glass-skip") || !!at.near?.includes(De) || !!m && De.matches(m),
                  onStale: () => {
                    ot.stale = !0, at.dirty = !0, rt.wake();
                  },
                  found: Je
                }), ot.pinned = Je.pinned, ot.rigid = !Je.loose, ot.painted = [], ot.pins = [];
                for (const De of Je.touched ? Je.pinned : []) {
                  const Be = De.getBoundingClientRect();
                  Be.width > 0 && Be.height > 0 && Be.right > Kt.left && Be.left < Kt.right && Be.bottom > Kt.top && Be.top < Kt.bottom && (ot.painted.push(De), ot.pins.push({ left: Be.left - ke, top: Be.top - pn, right: Be.right - ke, bottom: Be.bottom - pn }));
                }
              }
              le.save(), le.setTransform(1, 0, 0, 1, 0, 0);
              const be = Kn && !Jn, va = be ? -Math.round(ot.ex + ot.a * Ze + ot.e - Ke.e) : -ot.ex, za = be ? -Math.round(ot.ey + ot.d * It + ot.f - Ke.f) : -ot.ey;
              le.drawImage(ot.canvas, va, za), le.restore(), (be ? !ye || !Ga && ln - ot.at > us.after : Xa && Ia && !Jn) && i2(
                (un) => ot.timer = un,
                () => {
                  ot.stale = !0, at.repaint = !0, rt.wake();
                }
              );
              const pa = `${Yt.width}:${Yt.height}:${va}:${za}`, yl = pa !== ot.read;
              return ot.read = pa, be && yl && (np = ln), Jn || qt || yl;
            },
            refract: In(44, 37, ct) * Math.max(0, Dt?.refraction ?? 1),
            magnify: Math.max(0, Dt?.magnify ?? 0),
            dispersion: Math.max(0, Dt?.dispersion ?? 0.12),
            blurCenter: Math.max(0, Dt?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, Dt?.clearBlurEdge ?? 2.2),
            frost: bt(st ? Dt?.dark?.tint ?? Vt : Vt),
            blur: He,
            blurMix: Dt?.frostMix,
            radial: Dt?.bendMode === "radial" ? 0.065 * Math.max(0, Dt?.refraction ?? 1) : void 0,
            bezel: Xn
          } : void 0,
          screenX: ft.left + ft.width / 2,
          screenY: ft.top + ft.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: ft.width / Math.max(P * Rn, 1e-3)
        };
      },
      drawn: () => {
        Me || (Me = !0, K.dataset.glassReady = "");
      },
      lost: () => {
        delete K.dataset.glassReady, at.grow = 1;
      }
    }, Ct = () => K.matches(":disabled, [aria-disabled='true']"), Ot = () => {
      at.dirty = !0, rt.wake();
    };
    I.current = Ot, Et.current = () => {
      !x || K.matches(":disabled") || (dt && F.current === "merged" && Zt.x >= rv ? Le = !0 : We(), Ot());
    }, lt.current = () => {
      !x || K.matches(":disabled") || (St && (ge.v += Wr.x, he.v += Wr.y), fn = Math.max(0, ut.current ?? ov), rt.light(at), Ot());
    }, uv.set(K, () => {
      rt.light(at), Ot();
    });
    const ae = () => uv.delete(K), we = () => {
      !x || Ct() || (it = !0, rt.wake());
    }, ue = () => {
      it = !1, rt.wake();
    }, $t = (Ft) => {
      !x || Ft.pointerType !== "mouse" || Ct() || (St = !0, Ot());
    }, Xt = () => {
      it = !1, St = !1, Ot();
    }, jt = (g ? K.closest(g) : null) ?? K;
    jt !== K && (at.pressArea = jt), jt.addEventListener("pointerdown", we), jt.addEventListener("pointerup", ue), jt.addEventListener("pointercancel", ue), jt.addEventListener("pointerenter", $t), jt.addEventListener("pointerleave", Xt);
    const _e = new IntersectionObserver(([Ft]) => {
      at.visible = Ft.isIntersecting, Ot();
    });
    _e.observe(K);
    const $e = new ResizeObserver(Ot);
    $e.observe(K), K.addEventListener("glass-measure", Ot);
    const Pe = new MutationObserver(Ot);
    Pe.observe(K, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const Dn = (Ft) => {
      const Mn = Ft.target instanceof Element ? Ft.target : null;
      if (!Mn) ot.scrolled = !0;
      else if (Mn.contains(K)) ot.stale = !0;
      else {
        const Ie = Mn.getBoundingClientRect(), tn = tt.getBoundingClientRect();
        if (!(Ie.right > tn.left && Ie.left < tn.right && Ie.bottom > tn.top && Ie.top < tn.bottom)) return;
      }
      at.repaint = !0, rt.wake();
    };
    return V && addEventListener("scroll", Dn, { passive: !0, capture: !0 }), rt.add(at), () => {
      rt.remove(at), clearTimeout(ot.timer), vt.clearRect(0, 0, tt.width, tt.height), _e.disconnect(), $e.disconnect(), K.removeEventListener("glass-measure", Ot), Pe.disconnect(), removeEventListener("scroll", Dn, { capture: !0 }), jt.removeEventListener("pointerdown", we), jt.removeEventListener("pointerup", ue), jt.removeEventListener("pointercancel", ue), jt.removeEventListener("pointerenter", $t), jt.removeEventListener("pointerleave", Xt), delete K.dataset.glassReady, delete K.dataset.glassTone, K.style.removeProperty("--glass-bend");
      for (const Ft of ne) for (const Mn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Ft.el.style.removeProperty(Mn);
      tt.style.scale = "", I.current = null, lt.current = null, Et.current = null, ae();
    };
  }, [l, c, d, N, L, q, m, g, y, x, C]), /* @__PURE__ */ Mt.jsxs(Mt.Fragment, { children: [
    /* @__PURE__ */ Mt.jsx(o2, {}),
    /* @__PURE__ */ Mt.jsx(
      "canvas",
      {
        ref: Q,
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
}, r2 = 120, s2 = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, c2 = `#version 300 es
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
function f2(l, i, s, r) {
  const c = (m) => m * l * Math.exp(-m / s) + i * Math.exp(-2 * m / s);
  if (l * s / Math.E + i * Math.exp(-96 / s) < $r) return 0;
  if (c(r) >= $r) return r;
  let d = Math.min(s, r);
  if (c(d) < $r) return d;
  let h = r;
  for (let m = 0; m < 24; m++) {
    const g = (d + h) / 2;
    c(g) >= $r ? d = g : h = g;
  }
  return h;
}
let bu;
function lp() {
  if (bu !== void 0) return bu;
  bu = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), s = document.createElement("canvas"), r = s.getContext("2d");
  if (!i || !r) return null;
  const c = (x, v) => {
    const w = i.createShader(x);
    return w ? (i.shaderSource(w, v), i.compileShader(w), w) : null;
  }, d = c(i.VERTEX_SHADER, s2), h = c(i.FRAGMENT_SHADER, c2), m = i.createProgram();
  if (!d || !h || !m) return null;
  if (i.attachShader(m, d), i.attachShader(m, h), i.linkProgram(m), !i.getProgramParameter(m, i.LINK_STATUS)) {
    for (const x of [d, h]) i.getShaderParameter(x, i.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", i.getShaderInfoLog(x));
    return null;
  }
  i.useProgram(m), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const g = i.getAttribLocation(m, "aPos");
  i.enableVertexAttribArray(g), i.vertexAttribPointer(g, 2, i.FLOAT, !1, 0, 0), i.uniform1i(i.getUniformLocation(m, "uPage"), 0);
  const y = {};
  for (const x of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) y[x] = i.getUniformLocation(m, x);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-glass-gather", ""), l.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    Su?.end(), bu = null;
  }), bu = { canvas: l, gl: i, at: y, tex: null, tw: 0, th: 0, picture: s, ctx: r }, bu;
}
let Su = null;
function d2(l, i, s, r) {
  if (!h2()) return null;
  const c = ws(), d = lp();
  if (!c || !d) return null;
  const { canvas: h, gl: m, at: g, picture: y, ctx: x } = d, v = Math.max(120, i.span ?? $n.span), w = v * $n.reach, C = Math.max(0, Math.floor(l.x - w)), D = Math.max(0, Math.ceil(i.above ?? 0), Math.floor(l.y - w)), B = Math.min(innerWidth, Math.ceil(l.x + w)), Q = Math.min(innerHeight, Math.ceil(l.y + w)), F = B - C, N = Q - D;
  if (F < 8 || N < 8) return null;
  const L = Math.min(2, devicePixelRatio || 1), q = Su?.gather ?? 0;
  Su?.end();
  const H = (R) => R.hasAttribute("data-glass-skip") || !!i.skip?.(R);
  let I = !1;
  const lt = () => {
    I = !1, x.setTransform(L, 0, 0, L, 0, 0), x.fillStyle = zd(document.body), x.fillRect(0, 0, F, N), xs(x, document.body, { origin: { left: C, top: D }, region: { left: C, top: D, right: B, bottom: Q }, skip: H, onStale: () => {
      I = !0;
    } }), m.texSubImage2D(m.TEXTURE_2D, 0, 0, 0, m.RGBA, m.UNSIGNED_BYTE, y), m.generateMipmap(m.TEXTURE_2D);
  }, ut = () => document.getAnimations().some((R) => {
    if (R.playState !== "running") return !1;
    const st = R.effect?.target;
    if (!st) return !1;
    for (let At = st; At; At = At.parentElement) if (H(At)) return !1;
    const xt = st.getBoundingClientRect();
    return xt.width > 0 && xt.height > 0 && xt.right > C && xt.left < B && xt.bottom > D && xt.top < Q;
  });
  y.width = Math.round(F * L), y.height = Math.round(N * L), h.width = y.width, h.height = y.height, h.style.left = `${C}px`, h.style.top = `${D}px`, h.style.width = `${F}px`, h.style.height = `${N}px`, m.viewport(0, 0, h.width, h.height), m.activeTexture(m.TEXTURE0), !d.tex || d.tw !== y.width || d.th !== y.height ? (d.tex && m.deleteTexture(d.tex), d.tex = m.createTexture(), m.bindTexture(m.TEXTURE_2D, d.tex), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_S, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_T, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MAG_FILTER, m.LINEAR), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MIN_FILTER, m.LINEAR_MIPMAP_LINEAR), m.texStorage2D(m.TEXTURE_2D, Math.floor(Math.log2(Math.max(y.width, y.height))) + 1, m.RGBA8, y.width, y.height), d.tw = y.width, d.th = y.height) : m.bindTexture(m.TEXTURE_2D, d.tex), lt();
  let Et = performance.now();
  const Nt = bt(v / 600, 0.25, 1), Ht = 0.5 * w / Math.sqrt($n.tight);
  m.uniform2f(g.uRes, F, N), m.uniform1f(g.uDpr, L), m.uniform2f(g.uO, l.x - C, l.y - D), m.uniform1f(g.uSpan, v), m.uniform1f(g.uReach, w), m.uniform1f(g.uScale, Nt), m.uniform1f(g.uWidth, Ht);
  const tt = $n.pull, K = $n.falloff * v, vt = (i.haze ?? $n.haze) * Nt;
  m.uniform2f(g.uLean, tt, $n.falloff), m.uniform4f(g.uWave, i.haze ?? $n.haze, $n.crest, $n.trough, $n.wake), m.uniform1f(g.uSplit, $n.split);
  const rt = i.keep && parseFloat(getComputedStyle(i.keep).borderTopLeftRadius) || 0;
  let V = "";
  const P = () => {
    const R = i.keep?.getBoundingClientRect(), st = R ? `${R.left},${R.top},${R.width},${R.height}` : "";
    !R || st === V || (V = st, m.uniform4f(g.uKeep, R.left + R.width / 2 - C, R.top + R.height / 2 - D, R.width / 2, R.height / 2), m.uniform1f(g.uKeepR, Math.min(R.width / 2, R.height / 2, rt)));
  };
  m.uniform4f(g.uKeep, 0, 0, 0, 0), m.uniform1f(g.uKeepR, 0), P();
  const nt = performance.now();
  let dt = !1, kt = () => {
  };
  const Pt = () => {
    dt || (dt = !0, kt(), removeEventListener("scroll", Jt, { capture: !0 }), removeEventListener("resize", Pt), h.remove(), Su === mt && (Su = null));
  }, Jt = () => {
    r?.() || Pt();
  }, mt = { end: Pt, gather: q };
  Su = mt;
  let T = !0;
  const J = () => {
    if (dt) return !1;
    const R = performance.now();
    r?.() || (I ? lt() : R - Et >= r2 && (Et = R, ut() && lt())), i.keep?.isConnected && !r?.() && P();
    const st = s(R - nt, q, w);
    if (!st)
      return Pt(), !1;
    mt.gather = st.gather;
    const xt = st.ring > 0 ? w : f2(Math.abs(st.gather) * tt, Math.abs(st.haze) * vt, K, w);
    if (xt <= 0)
      return T || (T = !0, m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT)), !0;
    T = !1, m.uniform1f(g.uGather, st.gather), m.uniform1f(g.uHaze, st.haze), m.uniform1f(g.uFront, st.front), m.uniform1f(g.uRing, st.ring), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT);
    const At = Math.max(0, Math.floor((l.x - C - xt - 1) * L)), Bt = Math.min(h.width, Math.ceil((l.x - C + xt + 1) * L)), it = Math.max(0, Math.floor((l.y - D - xt - 1) * L)), St = Math.min(h.height, Math.ceil((l.y - D + xt + 1) * L)), Me = Bt - At < h.width || St - it < h.height;
    return Me && (m.enable(m.SCISSOR_TEST), m.scissor(At, h.height - St, Math.max(0, Bt - At), Math.max(0, St - it))), m.drawArrays(m.TRIANGLES, 0, 3), Me && m.disable(m.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Jt, { capture: !0, passive: !0 }), addEventListener("resize", Pt), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT), document.body.appendChild(h), kt = c.drive(J), { end: Pt, canvas: h };
}
function h2() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!ws() && !!lp();
}
const cv = 2;
function m2(l, i = {}) {
  let s = 0, r = 0, c = 0, d = 0, h = !1;
  const m = d2(
    l,
    i,
    (g, y, x) => ({ gather: s, haze: r, front: c * x, ring: d }),
    () => h
  );
  return m && {
    lean: (g, y = g) => {
      s = bt(g, 0, cv), r = bt(y);
    },
    ripple: (g, y) => {
      c = bt(g), d = bt(y, 0, cv);
    },
    still: () => {
      h = !0;
    },
    end: m.end,
    canvas: m.canvas
  };
}
const fv = {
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
function g2(l) {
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
    palette: fv.colorful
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
    palette: fv.green,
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
function ip(l) {
  return l.anticipation + Math.max(l.travel * 0.6, l.linger + l.rimFade, l.linger + l.hairlineLinger + l.hairlineFade, l.particleLife);
}
function Cd(l, i, s, r) {
  const c = (d, h, m) => {
    const g = 1 - d;
    return 3 * g * g * d * h + 3 * g * d * d * m + d * d * d;
  };
  return (d) => {
    if (d <= 0) return 0;
    if (d >= 1) return 1;
    let h = 0, m = 1;
    for (let g = 0; g < 24; g++) {
      const y = (h + m) / 2;
      c(y, l, s) < d ? h = y : m = y;
    }
    return c((h + m) / 2, i, r);
  };
}
const up = Cd(0.22, 1, 0.36, 1);
let yo = [0.22, 1, 0.36, 1], dv = up;
function v2(l) {
  const i = l.easeX1 ?? 0.22, s = l.easeY1 ?? 1, r = l.easeX2 ?? 0.36, c = l.easeY2 ?? 1;
  return i === 0.22 && s === 1 && r === 0.36 && c === 1 ? up : ((i !== yo[0] || s !== yo[1] || r !== yo[2] || c !== yo[3]) && (yo = [i, s, r, c], dv = Cd(Math.min(Math.max(i, 0), 1), s, Math.min(Math.max(r, 0), 1), c)), dv);
}
const hv = Cd(0.42, 0, 0.58, 1), Pn = (l, i, s) => {
  const r = Math.min(Math.max((s - l) / (i - l), 0), 1);
  return r * r * (3 - 2 * r);
};
function op() {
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
const hs = 60, p2 = 1.4, y2 = 0.22, b2 = 0.5, x2 = 100, w2 = 0.45, S2 = 0.2, E2 = 0.55;
function T2(l, i, s, r, c, d, h) {
  const m = ip(c), g = Math.min(Math.max(l, 0), 1) * m, y = g - c.anticipation, x = Pn(0, Math.max(c.anticipation, 1e-3), g), v = Math.min(Math.max(y / c.travel, 0), 1), w = v2(c)(v), C = c.type === "center", D = c.type === "horizontal", B = C ? 1 : p2, Q = i.x + i.w / 2, F = i.y + i.h / 2, N = Math.min(i.w, i.h) / 2, L = D ? i.h : i.w, q = C ? 0 : Math.max(0, L / 2 - N), H = D ? Math.PI / 2 : 0, I = Math.cos(H), lt = Math.sin(H);
  let ut = 0;
  const Et = ut * L / 2 * c.orientation, Nt = ut * c.orientation * w2, Ht = H + Nt, tt = Pn(0, 0.45, w), K = Math.cos(Ht), vt = Math.sin(Ht);
  let rt = 0;
  for (let J = 0; J < 4; J++) {
    const R = (J & 1 ? s : 0) - Q - Et * I, st = (J & 2 ? r : 0) - F - Et * lt;
    rt = Math.max(rt, Math.hypot((K * R + vt * st) * B, -vt * R + K * st));
  }
  const V = rt + (c.swell + hs) * B, P = 1 - Pn(S2, E2, v), nt = N + Math.max(c.launchGap, 0), dt = y < 0 ? nt + c.inhale * (1 - x) : nt + (V + x2 - nt) * w, kt = Math.min(b2 * Math.max(c.gatherGlow, 0), 1), Pt = N - c.rimSoftness, Jt = rt + (c.rimSoftness + c.swell) * B, mt = h ?? op(), T = Pn(0, 0.1, w);
  return mt.ox = Q + Et * T * I, mt.oy = F + Et * T * lt, mt.tilt = H + Nt * T, mt.spine = q * (1 - tt), mt.radius = dt, mt.moved = w, mt.squash = 1 + (B - 1) * Pn(0, 0.5, w), mt.time = g, mt.energy = Pn(0, 0.05, v) * P, mt.swell = c.swell * Pn(0, 0.3, w), mt.width = s, mt.height = r, mt.gravity = c.pull * x * (1 - Pn(0, y2, y)), mt.glow = y < 0 ? kt * x : (kt + (1 - kt) * Pn(0, 0.07, v)) * P, mt.clearRadius = Pt + (Jt - Pt) * hv((y - c.linger) / Math.max(c.rimFade, 0.01)), mt.hairClearRadius = Pt + (Jt - Pt) * hv((y - c.linger - c.hairlineLinger) / Math.max(c.hairlineFade, 0.01)), mt.rim = c.rimStrength * Pn(0, 0.1, v) * (1 - Pn(0.9, 1, g / m)), mt.sparkle = Pn(0, Math.max(c.anticipation, 1e-3) * 0.35, g), mt.flying = Math.max(y, 0), mt.launched = y > 0, mt.hasCleared = dt > V, mt.ring = C, mt.sideways = D, mt.hold = C ? N : 0, mt;
}
const Tu = 7, M2 = new Float32Array(Tu * 3), $f = (l, i, s) => {
  const r = Math.sin(l * i + s) * 43758.5453;
  return r - Math.floor(r);
};
function A2(l, i, s, r, c) {
  const d = Math.max(i / 2 - r, 0), h = Math.max(s / 2 - r, 0), m = 4 * (d + h + 0.5 * Math.PI * r), g = M2;
  for (let y = 0; y < Tu; y++) {
    const x = $f(y, 12.9898, 1.3), v = $f(y, 78.233, 4.1), w = $f(y, 39.425, 2.7), C = m * (y + 0.35 * x) / Tu + l * (-22 + 44 * v) * (1 + 2 * c), D = m / Tu * (0.2 + 0.25 * w), B = (0.25 + 0.3 * c) * Math.sin(l * (1.1 + 1.2 * x) * (1 + c) + y * 2.4);
    g[y * 3] = C, g[y * 3 + 1] = D, g[y * 3 + 2] = (0.2 + 2.6 * v) * (1 + B);
  }
  return g;
}
const R2 = 0.22, z2 = 0.3, Pr = (l, i, s) => {
  const r = Math.sin(l * 12.9898 + i * 78.233 + s * 37.719) * 43758.5453;
  return r - Math.floor(r);
};
function C2(l) {
  const i = [];
  for (let s = 0; s < Math.round(l.particleCount); s++) {
    const r = s + 1, c = (h) => r * h % 1, d = c(0.5497004779);
    i.push({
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
  return i;
}
function O2(l, i, s, r, c = { x: 0, y: 0, a: 0 }) {
  const d = 0.5 + 0.5 * Math.sin(i.time * l.twinkleRate + l.phase), h = l.brightness * (0.7 + 0.3 * d), m = Math.min(Math.max(r.particleSpread, 0), 1), g = s.x + s.w / 2, y = s.y + s.h / 2;
  if (!i.launched) {
    const L = i.time / l.hop + l.hopOffset, q = Math.floor(L), H = L - q, I = Pn(0, 0.25, H) * (1 - Pn(0.55, 1, H)), lt = 1 - Pn(r.anticipation * 0.75, r.anticipation, i.time), ut = i.sparkle * I * lt * h * r.gatherDots;
    if (i.ring) {
      const mt = Pr(l.index, q, 1) * 2 * Math.PI, T = Math.min(s.w, s.h) / 2 + r.particleGap + r.particleFlight, R = T + Math.max(r.particleReach - T, 0) * Pr(l.index, q, 2) - r.particleFlight * H * H;
      return c.x = g + Math.cos(mt) * R, c.y = y + Math.sin(mt) * R, c.a = ut, c;
    }
    const Et = (i.sideways ? s.h : s.w) / 2, Nt = (i.sideways ? s.w : s.h) / 2, Ht = (Pr(l.index, q, 1) * 2 - 1) * (Et + 24), tt = r.particleGap + r.particleFlight, K = tt + Math.max(r.particleReach - tt, 0) * Pr(l.index, q, 2), vt = Math.min(s.w, s.h) / 2, rt = Nt + K, V = Math.min(Math.max(Ht, -Et + vt), Et - vt), P = i.sideways ? g + rt : g + Ht, nt = i.sideways ? y + Ht : y - rt, dt = (i.sideways ? g + Nt : g + V) - P, kt = (i.sideways ? y + V : y - Nt) - nt, Pt = Math.max(Math.hypot(dt, kt), 1), Jt = r.particleFlight * H * H;
    return c.x = P + dt / Pt * Jt, c.y = nt + kt / Pt * Jt, c.a = ut, c;
  }
  const v = (1 - Pn(l.life * 0.55, l.life, i.flying)) * h, w = l.sway * Math.sin(l.swayRate * i.flying + l.phase) * Math.min(i.flying / 0.25, 1);
  if (i.ring) {
    const L = Math.min(s.w, s.h) / 2, q = L + ((i.radius - L) * l.pace + l.drift * i.flying) * m, H = Math.cos(l.heading), I = Math.sin(l.heading);
    return c.x = i.ox + H * q - I * w, c.y = i.oy + I * q + H * w, c.a = v, c;
  }
  const C = Math.min(s.w, s.h) / 2, D = 1 + R2 * i.moved * l.pace * m, B = l.column * (i.sideways ? s.h : s.w) / 2 * D + w, Q = (C + (i.radius - C) * l.pace * m) * (1 - z2 * l.column * l.column) + l.drift * i.flying * m, F = Math.cos(i.tilt), N = Math.sin(i.tilt);
  return c.x = i.ox + F * B + N * Q, c.y = i.oy + N * B - F * Q, c.a = v, c;
}
function Pf(l) {
  const i = (g) => {
    const y = g / 255;
    return y <= 0.04045 ? y / 12.92 : Math.pow((y + 0.055) / 1.055, 2.4);
  }, [s, r, c] = [i(l[0]), i(l[1]), i(l[2])], d = Math.cbrt(0.4122214708 * s + 0.5363325363 * r + 0.0514459929 * c), h = Math.cbrt(0.2119034982 * s + 0.6806995451 * r + 0.1073969566 * c), m = Math.cbrt(0.0883024619 * s + 0.2817188376 * r + 0.6299787005 * c);
  return [0.2104542553 * d + 0.793617785 * h - 0.0040720468 * m, 1.9779984951 * d - 2.428592205 * h + 0.4505937099 * m, 0.0259040371 * d + 0.7827717662 * h - 0.808675766 * m];
}
const If = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, _2 = `#version 300 es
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
}`, N2 = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, D2 = `#version 300 es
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

const float coverZone = ${hs.toFixed(1)};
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
}`, B2 = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, U2 = `#version 300 es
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
function mv(l, i, s) {
  const r = l.createShader(i);
  if (l.shaderSource(r, s), l.compileShader(r), !l.getShaderParameter(r, l.COMPILE_STATUS))
    throw new Error(`${i === l.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${l.isContextLost() ? "context lost" : l.getShaderInfoLog(r)}`);
  return r;
}
function Ir(l, i, s) {
  const r = l.createProgram();
  if (l.attachShader(r, mv(l, l.VERTEX_SHADER, i)), l.attachShader(r, mv(l, l.FRAGMENT_SHADER, s)), l.bindAttribLocation(r, 0, "aPos"), l.bindAttribLocation(r, 0, "aDot"), l.linkProgram(r), !l.getProgramParameter(r, l.LINK_STATUS)) throw new Error(l.getProgramInfoLog(r) || "link");
  const c = /* @__PURE__ */ new Map();
  return { p: r, loc: (h) => (c.has(h) || c.set(h, l.getUniformLocation(r, h)), c.get(h)) };
}
const L2 = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], Ni = 7;
function gv(l) {
  const i = l;
  return {
    w: i.naturalWidth || i.videoWidth || i.displayWidth || i.width || 1,
    h: i.naturalHeight || i.videoHeight || i.displayHeight || i.height || 1
  };
}
class H2 {
  constructor(i, s = {}) {
    this.canvas = i, this.screens = { content: null, revealed: null }, this.blank = null, this.sizePt = { w: 1, h: 1 }, this.farBlur = -1, this.field = new Float32Array(19), this.dotsSize = 0, this.pal = new Float32Array(27), this.palKey = null, this.ahead = new Float32Array(3), this.behind = new Float32Array(3), this.scratches = /* @__PURE__ */ new Map(), this.alpha = !!s.alpha;
    const r = i.getContext("webgl2", {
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
    this.main = Ir(r, If, D2), this.blur = Ir(r, If, _2), this.copy = Ir(r, If, N2), this.dot = Ir(r, B2, U2), this.quad = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), r.STATIC_DRAW), this.dots = r.createBuffer();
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
  texture(i, s, r, c = !1) {
    const d = this.gl, h = d.createTexture();
    return d.bindTexture(d.TEXTURE_2D, h), d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), r ? d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, d.RGBA, d.UNSIGNED_BYTE, r) : d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, i, s, 0, d.RGBA, d.UNSIGNED_BYTE, null), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_MIN_FILTER, c ? d.LINEAR_MIPMAP_LINEAR : d.LINEAR), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_MAG_FILTER, d.LINEAR), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_WRAP_S, d.CLAMP_TO_EDGE), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_WRAP_T, d.CLAMP_TO_EDGE), c && d.generateMipmap(d.TEXTURE_2D), h;
  }
  target(i, s) {
    const r = this.gl, c = this.texture(i, s), d = r.createFramebuffer();
    return r.bindFramebuffer(r.FRAMEBUFFER, d), r.framebufferTexture2D(r.FRAMEBUFFER, r.COLOR_ATTACHMENT0, r.TEXTURE_2D, c, 0), { tex: c, fb: d, w: i, h: s };
  }
  drop(i) {
    i && (this.gl.deleteTexture(i.tex), this.gl.deleteFramebuffer(i.fb));
  }
  quadDraw(i) {
    const s = this.gl;
    s.useProgram(i.p), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.enableVertexAttribArray(0), s.vertexAttribPointer(0, 2, s.FLOAT, !1, 0, 0), s.drawArrays(s.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(i, s, r, c, d) {
    const h = this.gl, m = s / this.sizePt.w, g = c * m, y = Math.max(1, Math.round(g / 5)), x = Math.max(1, Math.round(s / y)), v = Math.max(1, Math.round(r / y));
    let w = d;
    (!w || w.w !== x || w.h !== v) && (this.drop(w), w = this.target(x, v));
    const C = this.scratch(x, v);
    h.viewport(0, 0, x, v), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.activeTexture(h.TEXTURE0), h.bindTexture(h.TEXTURE_2D, i), h.useProgram(this.copy.p), h.uniform1i(this.copy.loc("uTex"), 0), h.uniform1f(this.copy.loc("uLod"), Math.log2(y)), this.quadDraw(this.copy);
    const D = g / y;
    return h.useProgram(this.blur.p), h.uniform1i(this.blur.loc("uTex"), 0), h.uniform1f(this.blur.loc("uSigma"), Math.max(D, 0.01)), h.bindFramebuffer(h.FRAMEBUFFER, C.fb), h.bindTexture(h.TEXTURE_2D, w.tex), h.uniform2f(this.blur.loc("uStep"), 1 / x, 0), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.bindTexture(h.TEXTURE_2D, C.tex), h.uniform2f(this.blur.loc("uStep"), 0, 1 / v), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, null), w;
  }
  scratch(i, s) {
    const r = `${i}x${s}`;
    let c = this.scratches.get(r);
    return c || (c = this.target(i, s), this.scratches.set(r, c)), c;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(i, s, r, c, d = "content") {
    if (!this.ok) return;
    const h = this.gl, { w: m, h: g } = gv(i);
    this.sizePt.w = s, this.sizePt.h = r;
    let y = this.screens[d];
    y && (y.w !== m || y.h !== g) && (this.dropScreen(y), y = null), y ? (h.bindTexture(h.TEXTURE_2D, y.sharp), h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), h.texImage2D(h.TEXTURE_2D, 0, h.RGBA, h.RGBA, h.UNSIGNED_BYTE, i), h.generateMipmap(h.TEXTURE_2D)) : y = { sharp: this.texture(m, g, i, !0), near: null, far: null, w: m, h: g }, y.near = this.blurred(y.sharp, y.w, y.h, Ni, y.near), y.far = this.blurred(y.sharp, y.w, y.h, Math.max(c, Ni), y.far), this.screens[d] = y, this.farBlur = c;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(i, s) {
    this.sizePt.w = Math.max(i, 1), this.sizePt.h = Math.max(s, 1);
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
  patchScreen(i, s, r, c) {
    if (!this.ok) return;
    const d = this.screens[i];
    if (!d) return;
    const { w: h, h: m } = gv(s);
    if (r < 0 || c < 0 || r + h > d.w || c + m > d.h) return;
    const g = this.gl;
    g.bindTexture(g.TEXTURE_2D, d.sharp), g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), g.texSubImage2D(g.TEXTURE_2D, 0, r, c, g.RGBA, g.UNSIGNED_BYTE, s), g.generateMipmap(g.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(i) {
    if (!this.ok) return;
    const s = this.screens[i];
    s && (s.near = this.blurred(s.sharp, s.w, s.h, Ni, s.near), s.far = this.blurred(s.sharp, s.w, s.h, Math.max(this.farBlur, Ni), s.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(i) {
    if (!(!this.ok || i === this.farBlur)) {
      this.farBlur = i;
      for (const s of [this.screens.content, this.screens.revealed])
        s && (s.far = this.blurred(s.sharp, s.w, s.h, Math.max(i, Ni), s.far));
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
  render(i, s, r, c, d = {}) {
    if (!this.ok) return;
    const h = this.screens.content;
    if (!h && !this.alpha) return;
    if (!i && this.alpha) {
      this.clear();
      return;
    }
    const m = d.same ? h : this.screens.revealed ?? h, g = this.gl, y = this.canvas.width, x = this.canvas.height;
    g.bindFramebuffer(g.FRAMEBUFFER, null), g.viewport(0, 0, y, x), g.disable(g.BLEND);
    const v = this.main;
    g.useProgram(v.p);
    const w = h ? null : this.blankTexture();
    for (let q = 0; q < 6; q++) {
      const H = q < 3 ? h : m, I = H ? q % 3 === 0 ? H.sharp : q % 3 === 1 ? H.near.tex : H.far.tex : w;
      g.activeTexture(g.TEXTURE0 + q), g.bindTexture(g.TEXTURE_2D, I), g.uniform1i(v.loc(L2[q]), q);
    }
    g.uniform2f(v.loc("uSize"), this.sizePt.w, this.sizePt.h), g.uniform2f(v.loc("uPx"), y, x);
    const C = !!i;
    if (g.uniform1i(v.loc("uLive"), C ? 1 : 0), !i) {
      g.uniform1i(v.loc("uRevealed"), 0), this.quadDraw(v);
      return;
    }
    const D = h ? Math.min(Math.max(d.gain ?? 1, 0), 1) : 0, B = i.energy * D, Q = i.gravity * D, F = this.field;
    F[0] = i.ox, F[1] = i.oy, F[2] = i.spine, F[3] = i.radius, F[4] = i.squash, F[5] = i.time, F[6] = B, F[7] = i.swell, F[8] = i.width, F[9] = i.height, F[10] = Q, F[11] = i.glow, F[12] = i.clearRadius, F[13] = i.rim, F[14] = i.tilt, F[15] = i.ring ? 1 : 0, F[16] = i.hold, F[17] = i.launched ? 1 : 0, F[18] = i.hairClearRadius, g.uniform1fv(v.loc("uF"), F);
    const N = B > 0;
    g.uniform1i(v.loc("uContent"), i.hasCleared ? 0 : 1), g.uniform1i(v.loc("uRevealed"), i.launched ? 1 : 0), g.uniform1i(v.loc("uLens"), N || Q > 0 ? 1 : 0), g.uniform1i(v.loc("uSame"), d.same || m === h ? 1 : 0), g.uniform1i(v.loc("uRound"), d.round ? 1 : 0), g.uniform1f(v.loc("uFloor"), Math.min(Math.max(d.floor ?? (this.alpha ? 0 : 1), 0), 1)), g.uniform1f(v.loc("uRelease"), Math.max(d.release ?? 0, 0)), g.uniform1f(v.loc("uAmplitude"), s.amplitude), g.uniform1f(v.loc("uLensWidth"), s.lensWidth), g.uniform1f(v.loc("uAberration"), s.aberration), g.uniform1f(v.loc("uBlur"), N ? Math.max(s.blur, Ni) : 0), g.uniform1f(v.loc("uBlurAhead"), s.blurAhead), g.uniform1f(v.loc("uBlurBehind"), s.blurBehind), g.uniform1f(v.loc("uNear"), Ni);
    const L = Math.min(s.palette.colors.length, 9);
    if (this.palKey !== s.palette) {
      this.palKey = s.palette;
      for (let q = 0; q < L; q++) this.pal.set(Pf(s.palette.colors[q]), q * 3);
      this.ahead.set(Pf(s.palette.ahead)), this.behind.set(Pf(s.palette.behind));
    }
    if (g.uniform3fv(v.loc("uPal"), this.pal), g.uniform1i(v.loc("uPalCount"), Math.max(L, 1)), g.uniform3fv(v.loc("uAhead"), this.ahead), g.uniform3fv(v.loc("uBehind"), this.behind), g.uniform1f(v.loc("uLead"), s.lead), g.uniform1f(v.loc("uTail"), s.tail), g.uniform1f(v.loc("uStrength"), s.strength), g.uniform1f(v.loc("uRimWidth"), s.rimWidth), g.uniform1f(v.loc("uRimSoftness"), s.rimSoftness), g.uniform1f(v.loc("uCorner"), s.cornerRadius), g.uniform1f(v.loc("uUneven"), s.rimUnevenness), g.uniform1f(v.loc("uPulse"), s.rimPulse), g.uniform1f(v.loc("uHairW"), s.hairlineWidth), g.uniform1f(v.loc("uHairO"), s.hairlineOpacity), g.uniform1f(v.loc("uHairWhite"), s.hairlineWhite), g.uniform3fv(v.loc("uLumps"), r), this.quadDraw(v), c && c.count > 0) {
      const q = this.dot;
      g.enable(g.BLEND), g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA), g.useProgram(q.p), g.uniform2f(q.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const H = y / this.sizePt.w;
      g.uniform1f(q.loc("uScale"), H), g.uniform1f(q.loc("uPoint"), Math.ceil((s.particleSize + 1) * H) + 2), g.bindBuffer(g.ARRAY_BUFFER, this.dots), this.dotsSize < c.data.length && (g.bufferData(g.ARRAY_BUFFER, c.data.byteLength, g.DYNAMIC_DRAW), this.dotsSize = c.data.length), g.bufferSubData(g.ARRAY_BUFFER, 0, c.data, 0, c.count * 3), g.enableVertexAttribArray(0), g.vertexAttribPointer(0, 3, g.FLOAT, !1, 0, 0), g.drawArrays(g.POINTS, 0, c.count), g.disable(g.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(i, s, r, c, d = {}) {
    if (!this.ok) return;
    const h = this.gl;
    h.enable(h.SCISSOR_TEST), h.scissor(0, 0, 1, 1), this.render(i, s, r, c, d), h.disable(h.SCISSOR_TEST), this.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const i = this.gl;
    this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = { content: null, revealed: null }, this.blank && i.deleteTexture(this.blank), this.blank = null;
    for (const s of this.scratches.values()) this.drop(s);
    this.scratches.clear();
    for (const s of [this.main, this.blur, this.copy, this.dot]) i.deleteProgram(s.p);
    i.deleteBuffer(this.quad), i.deleteBuffer(this.dots);
  }
}
const k2 = ["top", "bottom", "left", "right", "center"], rp = {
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
}, q2 = `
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
`, sp = 200, ms = ["pointerdown", "wheel", "keydown"], G2 = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, X2 = `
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
function j2() {
  if (xu !== void 0) return xu;
  xu = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!i) return null;
  const s = (g, y) => {
    const x = i.createShader(g);
    return x ? (i.shaderSource(x, y), i.compileShader(x), x) : null;
  }, r = s(i.VERTEX_SHADER, G2), c = s(i.FRAGMENT_SHADER, X2), d = i.createProgram();
  if (!r || !c || !d) return null;
  if (i.attachShader(d, r), i.attachShader(d, c), i.linkProgram(d), !i.getProgramParameter(d, i.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", i.getShaderInfoLog(c)), null;
  i.useProgram(d), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), i.STATIC_DRAW);
  const h = i.getAttribLocation(d, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = {};
  for (const g of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) m[g] = i.getUniformLocation(d, g);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    l.remove(), xu = void 0;
  }), cp(), xu = { canvas: l, gl: i, at: m, hue: Math.random() * 0.4, born: performance.now() }, xu;
}
function cp() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const l = document.createElement("style");
  l.setAttribute("data-sweep-css", ""), l.textContent = q2, document.head.appendChild(l);
}
function gs(l) {
  const i = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let s = i.nextNode();
  for (; s; ) {
    let r = !0;
    if (!l.has(s) && !s.hasAttribute("data-glass-gather") && !s.hasAttribute("data-sweep-band")) {
      const c = getComputedStyle(s), d = c.getPropertyValue("view-transition-name");
      d && d !== "none" && (s.setAttribute("data-sweep-unnamed", ""), l.add(s)), r = c.display !== "none";
    }
    s = r ? i.nextNode() : Y2(i);
  }
}
function Y2(l) {
  do
    if (l.nextSibling()) return l.currentNode;
  while (l.parentNode());
  return null;
}
function fp(l) {
  for (const i of l) i.removeAttribute("data-sweep-unnamed");
  l.clear();
}
let bo;
const F2 = 393 * 852, V2 = 9e6, Q2 = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function Z2() {
  if (bo !== void 0) return bo;
  bo = null;
  const l = document.createElement("canvas"), i = new H2(l, { alpha: !0 });
  if (!i.ok) return null;
  l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const s = () => {
    const c = document.createElement("canvas");
    return c.setAttribute("aria-hidden", "true"), c.setAttribute("data-glass-skip", ""), c.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", c;
  }, r = { canvas: l, renderer: i, pictures: [s(), s()], cut: null };
  l.addEventListener("webglcontextlost", () => {
    l.remove();
    for (const c of r.pictures) c.remove();
    bo = void 0;
  }), cp();
  try {
    const c = document.createElement("style");
    c.setAttribute("data-sweep-cut", ""), document.head.appendChild(c);
    const d = c.sheet;
    d && (d.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), d.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [d.cssRules[0], d.cssRules[1]]);
  } catch {
  }
  return bo = r, r;
}
const K2 = (l) => {
  const [i, s, r] = hp(l);
  return [i * 255, s * 255, r * 255];
}, ts = (l, i, s) => [l[0] + (i[0] - l[0]) * s, l[1] + (i[1] - l[1]) * s, l[2] + (i[2] - l[2]) * s];
function J2(l, i) {
  if (l) {
    const [r, c, d, h] = [0, 1, 2, 3].map((m) => K2(l[m % l.length]));
    return { colors: [c, d, r, h, c, ts(d, h, 0.5), ts(c, r, 0.5)], ahead: h, behind: r };
  }
  const s = (r) => [0, 1, 2].map((c) => bt(i.a[c] + i.b[c] * Math.cos(2 * Math.PI * (i.c[c] * r + i.d[c]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((r) => s(r / 7)), ahead: ts(s(0.2), [255, 255, 255], 0.45), behind: ts(s(0.7), [0, 0, 0], 0.3) };
}
function W2({ point: l, keep: i, under: s, span: r, above: c, work: d, change: h, S: m, from: g, colors: y, taken: x, engine: v, w }) {
  Bi = !0;
  const C = i instanceof HTMLElement ? i : null, D = C?.contains(document.activeElement) ? document.activeElement : null;
  C && (C.inert = !0);
  const B = () => {
    !C || !C.inert || (C.inert = !1, D?.isConnected && document.activeElement === document.body && D.focus({ preventScroll: !0 }));
  }, { canvas: Q, renderer: F, pictures: N } = w, L = document.documentElement, q = innerWidth, H = innerHeight, I = x?.lean.canvas.isConnected ? x : null;
  let lt = I ? I.lean : gp(l, r, i, c);
  const ut = I?.gather ?? 0, Et = I?.haze ?? 0, Nt = vp(i, l, m.sink, ut), Ht = () => m.beat > 0 ? Mu(m.beat) : void 0, tt = g === "center", K = tt ? "center" : g === "left" || g === "right" ? "horizontal" : "vertical", vt = g === "right", rt = g === "top", V = bt(Math.sqrt(q * H / F2), 0.6, 2.2), P = q / V, nt = H / V, dt = g2(K), kt = dt;
  for (const [at, Ct] of Object.entries({ ...Q2, ...m.wave })) typeof Ct == "number" && Number.isFinite(Ct) && (kt[at] = Ct);
  dt.palette = J2(y, m.palette), dt.cornerRadius = 0, dt.hairlineWidth /= Math.sqrt(V), dt.particleSize /= Math.sqrt(V);
  const Pt = ip(dt), Jt = C2(dt), mt = { data: new Float32Array(Jt.length * 3), count: 0 }, T = op(), J = { x: 0, y: 0, a: 0 }, R = tt && s?.isConnected ? s.getBoundingClientRect() : null, st = vt ? q - l.x : l.x, xt = rt ? H - l.y : l.y;
  let At;
  if (tt) At = R && R.width > 0 ? { x: R.left, y: R.top, w: R.width, h: R.height } : { x: st - 29 * V, y: xt - 29 * V, w: 58 * V, h: 58 * V };
  else if (K === "horizontal") {
    const at = Math.min(H * 0.5, 240 * V);
    At = { x: -20 * V, y: xt - at / 2, w: 40 * V, h: at };
  } else {
    const at = Math.min(q - 48 * V, 345 * V);
    At = { x: st - at / 2, y: H - 20 * V, w: at, h: 40 * V };
  }
  const Bt = { x: At.x / V, y: At.y / V, w: At.w / V, h: At.h / V }, it = Math.min(2, devicePixelRatio || 1, Math.sqrt(V2 / (q * H))), St = Math.max(1, Math.round(q * it)), Me = Math.max(1, Math.round(H * it)), ot = (at) => at.hasAttribute("data-glass-skip") || at === i, xn = (at, Ct) => {
    const Ot = N[at];
    Ot.isConnected || document.body.appendChild(Ot), (Ot.width !== St || Ot.height !== Me) && (Ot.width = St, Ot.height = Me);
    const ae = Ot.getContext("2d");
    return ae ? (ae.setTransform(vt ? -it : it, 0, 0, rt ? -it : it, vt ? St : 0, rt ? Me : 0), ae.globalAlpha = 1, ae.fillStyle = zd(document.body), ae.fillRect(0, 0, q, H), xs(ae, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: q, bottom: H }, skip: ot }), F.setScreen(Ot, P, nt, dt.blur, Ct), !0) : !1;
  };
  Q.width = St, Q.height = Me, Q.style.width = `${q}px`, Q.style.height = `${H}px`, Q.style.transform = vt || rt ? `scale(${vt ? -1 : 1}, ${rt ? -1 : 1})` : "", F.clear();
  const ge = (at = 0, Ct = 0) => {
    const Ot = T.radius - hs;
    if (Ot <= 0) return "none";
    const ae = [], we = (Xt, jt) => ae.push(`${(Xt - at).toFixed(1)}px ${(jt - Ct).toFixed(1)}px`);
    for (const [Xt, jt] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) we(Xt * q, jt * H);
    const ue = Math.cos(T.tilt), $t = Math.sin(T.tilt);
    for (let Xt = 0; Xt <= 56; Xt++) {
      const jt = Xt / 56 * Math.PI * 2, _e = ((Math.cos(jt) >= 0 ? T.spine : -T.spine) + Ot * Math.cos(jt)) / T.squash, $e = Ot * Math.sin(jt), Pe = (T.ox + ue * _e - $t * $e) * V, Dn = (T.oy + $t * _e + ue * $e) * V;
      we(vt ? q - Pe : Pe, rt ? H - Dn : Dn);
    }
    return `polygon(evenodd, ${ae.join(", ")})`;
  }, he = hs + dt.swell + 12;
  let Rt = "waiting";
  const Zt = performance.now();
  let ne = 0, pe = 0, Fe = 0, Ln = 1, Ve = { gather: ut, haze: Et }, Nn = !1, cn = null, fn = null;
  const Oe = /* @__PURE__ */ new Set(), Le = () => {
    for (const at of w.cut ?? []) at.style.clipPath = "";
  }, We = () => {
    const at = !!cn && !T.hasCleared;
    cn?.skipTransition(), lt?.end(), lt = null, B(), at && Nn && (Nn = !1, xn(1, "content"));
  }, mn = (at) => {
    We(), at instanceof PointerEvent && at.isPrimary && at.button === 0 && mp(at);
  }, Tn = () => {
    cn = null, fn?.cancel(), fn = null, Le();
    for (const at of ms) removeEventListener(at, mn, !0);
    L.removeAttribute("data-sweep"), fp(Oe), i?.removeAttribute("data-sweep-kept"), Rt === "run" && We();
  }, gn = () => {
    Fe = performance.now(), Ln = Ve.gather, Rt = "run";
  }, sa = (at) => at.catch(() => {
  }).then(() => {
    We(), Nn = !1, xn(0, "content"), requestAnimationFrame(gn);
  }), ta = () => {
    Rt = "turn", lt?.still(), xn(0, "content"), document.body.appendChild(Q), gs(Oe), L.setAttribute("data-sweep", ""), R && i?.setAttribute("data-sweep-kept", "");
    let at = Promise.resolve(), Ct = !1;
    const Ot = document.startViewTransition(async () => {
      at = Promise.resolve().then(h), Ct = !await Promise.race([at.then(() => !0, () => !0), Mu(sp).then(() => !1)]), Ct || (Nn = xn(1, "revealed"), gs(Oe));
    });
    cn = Ot, Ot.finished.catch(() => {
    }).then(Tn), Ot.ready.then(
      () => {
        if (Ct) {
          Ot.skipTransition(), sa(at);
          return;
        }
        if (R)
          try {
            fn = L.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), fn.pause();
          } catch {
          }
        for (const ae of ms) addEventListener(ae, mn, { capture: !0, passive: !0 });
        gn();
      },
      () => {
        sa(at);
      }
    );
  }, ea = () => {
    lt?.end(), lt = null, Nt.end(), cn?.skipTransition(), Le(), F.lost || F.clear(), Q.remove(), Bi = !1, B();
  };
  Promise.all([d, Mu(m.gather)]).then(Ht).then(
    () => {
      ne = performance.now(), pe = Ve.gather, Rt = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ea
  );
  const Aa = R ? Math.max(...[R.left, R.right].flatMap((at) => [R.top, R.bottom].map((Ct) => Math.hypot(at - (R.left + R.width / 2), Ct - (R.top + R.height / 2))))) : 0;
  return v.drive(() => {
    if (!Bi) return !1;
    const at = performance.now();
    let { gather: Ct, haze: Ot } = Ve;
    if (Rt === "waiting" || Rt === "snap") {
      const ae = bt((at - Zt) / (m.gather + m.beat));
      if (Ct = ut + Math.max(0, m.hold - ut) * ka(ae) * ae, Ot = Et, Rt === "snap") {
        const we = Math.max(m.strike, pe), ue = we > 0 ? m.snap * (1 - pe / we) : 0, $t = ue > 0 ? bt((at - ne) / ue) : 1;
        if (Ct = pe + (we - pe) * dp($t), Ot = Et + (1 - Et) * ka($t), $t >= 1)
          return Ve = { gather: Ct, haze: Ot }, lt?.lean(Ct, Ot), Nt.to(Ct), ta(), !0;
      }
    } else if (Rt === "run") {
      if (F.lost)
        return ea(), !1;
      const ae = at - Fe, we = bt(ae / (Pt * 1e3)), ue = Math.max(0, 1 - ae / Math.max(1, m.letGo)) ** 2;
      if (Ct = Ln * ue, Ot = Math.min(1, Ln) * ue, we >= 1)
        return ea(), !1;
      if (T2(we, Bt, P, nt, dt, null, T), cn) {
        if (T.hasCleared) We();
        else if (w.cut) {
          w.cut[0].style.clipPath = ge();
          const Xt = lt?.canvas.getBoundingClientRect();
          w.cut[1].style.clipPath = Xt ? ge(Xt.left, Xt.top) : "";
        }
        fn && (fn.currentTime = ka(bt((T.radius * V - Aa - 24) / (0.3 * H))) * 1e3);
      }
      let $t = 0;
      for (const Xt of Jt)
        O2(Xt, T, Bt, dt, J), !(J.a <= 2e-3) && (mt.data[$t * 3] = J.x, mt.data[$t * 3 + 1] = J.y, mt.data[$t * 3 + 2] = Math.floor(Xt.size * 10) + Math.min(J.a, 0.999), $t++);
      mt.count = $t, F.setSize(P, nt), F.setBlur(dt.blur), F.render(T, dt, A2(we * Pt, P, nt, 0, dt.rimPulse), mt, { floor: 0, gain: 1, round: !0, same: !Nn, release: Nn ? he : 0 });
    }
    return Ve = { gather: Ct, haze: Ot }, lt?.lean(Ct, Ot), Nt.to(Ct), !0;
  }), !0;
}
const ka = (l) => l * l * (3 - 2 * l), dp = (l) => 1 - (1 - l) ** 3, hp = (l) => {
  const i = l.replace("#", ""), s = parseInt(i.length === 3 ? i.replace(/./g, "$&$&") : i, 16) || 0;
  return [(s >> 16) / 255, (s >> 8 & 255) / 255, (s & 255) / 255];
}, Mu = (l) => new Promise((i) => setTimeout(i, l));
function mp(l) {
  const i = (c) => {
    if (r(), c.target !== document.documentElement) return;
    const d = document.elementFromPoint(l.clientX, l.clientY);
    !(d instanceof HTMLElement) || d === document.documentElement || (c.stopImmediatePropagation(), d.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), d.click());
  }, s = setTimeout(() => r(), 1500), r = () => {
    clearTimeout(s), removeEventListener("click", i, !0);
  };
  addEventListener("click", i, !0);
}
function $2({ zone: l, along: i, lag: s, center: r, sideways: c, far: d }) {
  const g = s + l, y = Math.ceil((g + l + 1.5 * i) / 4), x = y * 4, v = document.createElement("canvas");
  v.width = c ? y : 96, v.height = c ? 96 : y;
  const w = v.getContext("2d");
  if (!w) return null;
  const C = w.createImageData(v.width, v.height);
  for (let Q = 0; Q < 96; Q++) {
    const F = bt(((Q + 0.5) / 96 - r) / 0.5, -1, 1), N = g - s * F * F;
    for (let L = 0; L < y; L++) {
      const q = bt(((L + 0.5) * 4 - N + l) / (2 * l)), H = d ? y - 1 - L : L;
      C.data[(c ? Q * v.width + H : H * v.width + Q) * 4 + 3] = Math.round(255 * q * q * (3 - 2 * q));
    }
  }
  w.putImageData(C, 0, 0);
  const D = v.toDataURL("image/png"), B = new Image();
  return B.src = D, B.decode?.().catch(() => {
  }), { url: D, length: x, crest: g, read: B };
}
let Bi = !1;
const P2 = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, gp = (l, i, s, r) => m2(l, { span: i ?? Math.min(innerWidth, innerHeight), keep: s, above: r, skip: s && ((c) => c === s) });
function vp(l, i, s, r) {
  const c = s > 0 && l instanceof HTMLElement ? l : null;
  if (!c) return { to: (m) => {
  }, end: () => {
  } };
  const d = c.getBoundingClientRect(), h = { origin: c.style.transformOrigin, transform: c.style.transform };
  return c.style.transformOrigin = `${i.x - d.left}px ${i.y - d.top}px`, {
    to: (m) => {
      c.style.transform = `scale(${(1 / (1 + s * $n.pull * Math.max(0, m - r))).toFixed(4)})`;
    },
    end: () => {
      c.style.transformOrigin = h.origin, c.style.transform = h.transform;
    }
  };
}
let vv = null;
function I2({ at: l, keep: i, under: s = i, span: r, above: c, tune: d, work: h, change: m, ...g }) {
  const y = { ...rp, ...d }, x = g.from ?? y.from, v = g.colors !== void 0 ? g.colors : y.colors, w = vv;
  vv = null;
  const C = P2() && !Bi ? ws() : null, D = C && (g.look ?? y.look) === "wave" ? Z2() : null;
  if (C && D) return W2({ point: l, keep: i, under: s, span: r, above: c, work: h, change: m, S: y, from: x, colors: v?.length ? v : null, taken: w, engine: C, w: D });
  const B = C && j2();
  if (!C || !B)
    return w?.lean.end(), !1;
  Bi = !0;
  const Q = i instanceof HTMLElement ? i : null, F = Q?.contains(document.activeElement) ? document.activeElement : null;
  Q && (Q.inert = !0);
  const { canvas: N, gl: L, at: q } = B, H = document.documentElement, I = innerWidth, lt = innerHeight, ut = Math.min(2, devicePixelRatio || 1), Et = w?.lean.canvas.isConnected ? w : null;
  let Nt = Et ? Et.lean : gp(l, r, i, c);
  const Ht = Et?.gather ?? 0, tt = Et?.haze ?? 0, K = vp(i, l, y.sink, Ht), vt = () => y.beat > 0 ? Mu(y.beat) : void 0, rt = v?.length ? v : null, V = x === "center", P = x === "left" || x === "right", nt = x === "bottom" || x === "right", dt = y.wake > 0 && !!rt, kt = Math.max(0.2, y.linger), Pt = dt ? kt : Math.max(0.2, Math.sqrt(4.6 / y.tight)), Jt = Math.hypot(Math.max(l.x, I - l.x), Math.max(l.y, lt - l.y)) / lt, mt = V ? { start: 0, end: Jt + Pt } : { start: -0.2, end: 1 + Pt + y.curve }, T = bt(P ? l.y / lt : l.x / I), J = (at, Ct) => {
    const Ot = nt ? 1 - Ct : Ct;
    return P ? [Ot * I, at * lt] : [at * I, Ot * lt];
  }, R = (at, Ct = 0, Ot = 0) => {
    const ae = mt.start + (mt.end - mt.start) * at, we = [], ue = ($t, Xt) => we.push(`${($t - Ct).toFixed(1)}px ${(Xt - Ot).toFixed(1)}px`);
    if (V) {
      const $t = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [Xt, jt] of $t) ue(Xt * I, jt * lt);
      for (let Xt = 0; Xt <= 48; Xt++) {
        const jt = Xt / 48 * Math.PI * 2;
        ue(l.x + Math.cos(jt) * ae * lt, l.y + Math.sin(jt) * ae * lt);
      }
      return `polygon(evenodd, ${we.join(", ")})`;
    }
    for (let $t = 0; $t <= 32; $t++) {
      const Xt = -0.02 + 1.04 * $t / 32, jt = bt((Xt - T) / 0.5, -1, 1);
      ue(...J(Xt, ae - y.curve * jt * jt));
    }
    return ue(...J(1.02, ae + 3)), ue(...J(-0.02, ae + 3)), `polygon(${we.join(", ")})`;
  }, st = P ? I : lt, xt = V ? 0 : Math.max(0, y.soft) * 0.5 * st / Math.sqrt(y.tight), At = xt > 0 ? $2({ zone: xt, along: st, lag: y.curve * st, center: T, sideways: P, far: nt }) : null, Bt = ((V ? Jt : 1 + y.curve + xt / st) - mt.start) / (mt.end - mt.start);
  N.width = Math.round(I * ut), N.height = Math.round(lt * ut), N.style.width = `${I}px`, N.style.height = `${lt}px`, L.viewport(0, 0, N.width, N.height), L.uniform2f(q.uRes, N.width, N.height), L.uniform1f(q.uTight, y.tight), L.uniform2f(q.uTravel, mt.start, mt.end), L.uniform1f(q.uHue, B.hue), L.uniform1f(q.uBrightness, H.getAttribute("data-theme") === "dark" ? y.dim : y.brightness), L.uniform1f(q.uSwell, y.swell), L.uniform1f(q.uCurve, y.curve), L.uniform1f(q.uCenter, T), L.uniform1f(q.uFrom, k2.indexOf(x)), L.uniform2f(q.uOrigin, l.x * ut, l.y * ut), L.uniform1f(q.uEdge, y.edge * ut), L.uniform1f(q.uTones, y.tones), L.uniform1f(q.uWake, y.wake * ut), L.uniform1f(q.uLine, Math.max(0.5, y.line) * ut), L.uniform1f(q.uDots, y.dots), L.uniform1f(q.uDpr, ut), L.uniform1f(q.uLinger, kt);
  const it = V && s ? s.getBoundingClientRect() : null, St = () => {
    const at = s?.isConnected ? s.getBoundingClientRect() : null;
    if (!s || !at || at.width <= 0) return;
    const Ct = Math.min(at.width / 2, at.height / 2, parseFloat(getComputedStyle(s).borderTopLeftRadius) || 0);
    L.uniform4f(q.uUnder, (at.left + at.width / 2) * ut, (at.top + at.height / 2) * ut, at.width / 2 * ut, at.height / 2 * ut), L.uniform1f(q.uUnderR, Ct * ut);
  };
  L.uniform4f(q.uUnder, 0, 0, 0, 0), it && St();
  const Me = it ? Math.max(Math.hypot(it.left - l.x, it.top - l.y), Math.hypot(it.right - l.x, it.top - l.y), Math.hypot(it.left - l.x, it.bottom - l.y), Math.hypot(it.right - l.x, it.bottom - l.y)) : 0, ot = [(Me + 24) / (mt.end * lt), (Me + 24) / (mt.end * lt) + 0.3 / mt.end].map((at) => bt(at, 0, 0.98)), xn = (at) => 1 - ka(bt((at - ot[0]) / Math.max(1e-3, ot[1] - ot[0])));
  if (L.uniform1f(q.uStops, rt ? 1 : 0), rt) for (let at = 0; at < 4; at++) L.uniform3f(q[`uC${at}`], ...hp(rt[at % rt.length]));
  const { a: ge, b: he, c: Rt, d: Zt } = y.palette;
  L.uniform3f(q.uPalA, ge[0], ge[1], ge[2]), L.uniform3f(q.uPalB, he[0], he[1], he[2]), L.uniform3f(q.uPalC, Rt[0], Rt[1], Rt[2]), L.uniform3f(q.uPalD, Zt[0], Zt[1], Zt[2]), L.clearColor(0, 0, 0, 0), L.clear(L.COLOR_BUFFER_BIT), document.body.appendChild(N);
  const ne = y.hold >= y.strike;
  let pe = "waiting";
  const Fe = performance.now();
  let Ln = 0, Ve = 0, Nn = 0, cn = 1, fn = 1, Oe = { gather: Ht, haze: tt, progress: 0, strength: 0 }, Le = null, We = [];
  const mn = /* @__PURE__ */ new Set(), Tn = () => {
    Le?.skipTransition(), Nt?.end(), Nt = null;
  }, gn = (at) => {
    Tn(), at instanceof PointerEvent && at.isPrimary && at.button === 0 && mp(at);
  }, sa = () => {
    Le = null;
    for (const at of We) at.cancel();
    We = [];
    for (const at of ms) removeEventListener(at, gn, !0);
    H.removeAttribute("data-sweep"), fp(mn), i?.removeAttribute("data-sweep-kept"), pe === "run" && Tn();
  }, ta = () => {
    Nn = performance.now(), cn = Oe.strength, fn = Oe.gather, pe = "run";
  }, ea = () => {
    pe = "turn", Nt?.still(), gs(mn), H.setAttribute("data-sweep", ""), it && i?.setAttribute("data-sweep-kept", "");
    let at = Promise.resolve(), Ct = !1;
    const Ot = document.startViewTransition(async () => {
      at = Promise.resolve().then(m), Ct = !await Promise.race([at.then(() => !0, () => !0), Mu(sp).then(() => !1)]), Ct || gs(mn);
    });
    Le = Ot, Ot.finished.catch(() => {
    }).then(sa), Ot.ready.then(
      () => {
        if (Ct) {
          Ot.skipTransition(), at.catch(() => {
          }).then(() => {
            Tn(), requestAnimationFrame(ta);
          });
          return;
        }
        const ae = (Xt, jt = 0, _e = 0) => {
          try {
            const $e = H.animate({ clipPath: [R(0, jt, _e), R(1, jt, _e)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Xt });
            $e.pause(), We.push($e);
          } catch {
          }
        }, we = (Xt, jt = 0, _e = 0) => {
          if (!At) return !1;
          try {
            const $e = (Mn) => {
              const Ie = (mt.start + (mt.end - mt.start) * Mn) * st - At.crest, tn = nt ? st - Ie - At.length : Ie;
              return P ? `${(tn - jt).toFixed(1)}px ${-_e}px` : `${-jt}px ${(tn - _e).toFixed(1)}px`;
            }, Pe = P ? `${At.length}px ${lt}px` : `${I}px ${At.length}px`, Dn = `url("${At.url}")`, Ft = H.animate(
              { maskImage: [Dn, Dn], maskSize: [Pe, Pe], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [$e(0), $e(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Xt }
            );
            return Ft.pause(), We.push(Ft), !0;
          } catch {
            return !1;
          }
        }, ue = (Xt, jt = 0, _e = 0) => {
          we(Xt, jt, _e) || ae(Xt, jt, _e);
        };
        ue("::view-transition-old(root)");
        const $t = Nt?.canvas.getBoundingClientRect();
        if ($t && ue("::view-transition-new(sweep-lean)", $t.left, $t.top), it)
          try {
            const Xt = H.animate({ opacity: [1, 1, 0, 0], offset: [0, ot[0], ot[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            Xt.pause(), We.push(Xt);
          } catch {
          }
        for (const Xt of ms) addEventListener(Xt, gn, { capture: !0, passive: !0 });
        ta();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => at.catch(() => {
      }).then(() => {
        Tn(), ta();
      })
    );
  }, Aa = () => {
    Nt?.end(), Nt = null, K.end(), Le?.skipTransition(), N.remove(), Bi = !1, Q && (Q.inert = !1, F?.isConnected && document.activeElement === document.body && F.focus({ preventScroll: !0 }));
  };
  return Promise.all([h, Mu(y.gather)]).then(vt).then(
    () => {
      Ln = performance.now(), Ve = Oe.gather, pe = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    Aa
  ), C.drive(() => {
    if (!Bi) return !1;
    const at = performance.now();
    let { gather: Ct, haze: Ot, progress: ae, strength: we } = Oe, ue = { along: 0, ring: 0 };
    if (pe === "waiting" || pe === "snap") {
      const $t = bt((at - Fe) / (y.gather + y.beat));
      if (Ct = Ht + Math.max(0, y.hold - Ht) * ka($t) * $t, Ot = ne ? Math.max(tt, Math.min(1, Ct)) : tt, we = (ne ? 1 : 0.55) * ka($t), ae = y.peek * ka($t), pe === "snap") {
        const Xt = Math.max(y.strike, Ve), jt = Xt > 0 ? y.snap * (1 - Ve / Xt) : 0, _e = jt > 0 ? bt((at - Ln) / jt) : 1;
        Ct = Ve + (Xt - Ve) * dp(_e), Ot = tt + (1 - tt) * ka(_e), we = Math.max(we, ka(_e)), _e >= 1 && ea();
      }
    } else if (pe === "run") {
      const $t = at - Nn, Xt = bt($t / y.run), jt = Math.max(0, 1 - $t / y.release) ** 2;
      Ct = fn * jt, Ot = Math.min(1, fn) * jt;
      const _e = y.rippleRun > 0 ? bt($t / y.rippleRun) : 1;
      ue = { along: $n.peek + (1 - $n.peek) * (1 - (1 - _e) ** 2.4), ring: y.ripple * (1 - _e) ** 1.2 * ka(bt($t / y.ramp)) }, ae = y.peek + (1 - y.peek) * (1 - (1 - Xt) ** 2.4), we = (dt ? 1 - ka(bt((Xt - 0.7) / 0.3)) : (1 - Xt) ** 1.2) * (cn + (1 - cn) * ka(bt($t / y.ramp)));
      for (const $e of We) $e.currentTime = bt(ae) * 1e3;
      if (Le && ae >= Bt && Tn(), Xt >= 1)
        return Aa(), !1;
    }
    return Oe = { gather: Ct, haze: Ot, progress: ae, strength: we }, Nt?.lean(Ct, Ot), K.to(Ct), Nt?.ripple(ue.along, ue.ring), L.uniform1f(q.uTime, (at - B.born) / 1e3), L.uniform1f(q.uProgress, ae), L.uniform1f(q.uAlpha, bt(we * y.alpha, 0, 1.5)), L.uniform1f(q.uUnderA, pe === "run" ? xn(ae) : 1), L.uniform1f(q.uDusk, bt(y.dusk) * bt(Ct)), it && St(), L.clear(L.COLOR_BUFFER_BIT), L.drawArrays(L.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function tx(l, i = rp.from) {
  const s = l.getBoundingClientRect(), r = i === "center" && l.matches('[role="slider"]'), c = { x: r ? s.right - s.height / 2 : s.left + s.width / 2, y: s.top + s.height / 2 };
  let d = 0;
  for (const x of document.querySelectorAll("[data-sweep-above]")) d = Math.max(d, x.getBoundingClientRect().bottom);
  const h = d < c.y ? d : 0, m = i === "top" ? { x: c.x, y: h } : i === "bottom" ? { x: c.x, y: innerHeight } : i === "left" ? { x: 0, y: c.y } : i === "right" ? { x: innerWidth, y: c.y } : c, g = i === "center" && d < c.y ? (c.y - d) / $n.reach : 1 / 0, y = r && l.querySelector('[data-glass-slide="disc"]') || l;
  return { at: m, keep: l.closest("[data-sweep-keep]") ?? l, under: y, span: Math.min(innerWidth, innerHeight, g), above: h, from: i };
}
const ex = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, nx = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, pv = { duration: 0.25, gap: 0.01 }, ax = 0.25, lx = 0.54, ix = 0.6, ux = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, es = (l) => `linear-gradient(${l},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, ox = {
  maskImage: `${es("to right")},${es("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${es("to right")},${es("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, yv = { scale: "var(--glass-bend, 1)" }, td = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Od = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, rx = () => /* @__PURE__ */ Mt.jsxs("svg", { ...Od, strokeWidth: "2", children: [
  /* @__PURE__ */ Mt.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ Mt.jsx("path", { d: "m11 5 7 7-7 7" })
] }), sx = () => /* @__PURE__ */ Mt.jsx("svg", { ...Od, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ Mt.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), cx = () => /* @__PURE__ */ Mt.jsx("svg", { ...Od, strokeWidth: "2.5", children: /* @__PURE__ */ Mt.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function fx({
  children: l,
  onAction: i,
  onActionError: s,
  pendingLabel: r,
  successLabel: c,
  errorLabel: d,
  resetAfter: h = 0,
  resetKey: m,
  icon: g,
  sweep: y = !1,
  material: x = "clear",
  size: v = "md",
  tint: w,
  disabled: C = !1,
  className: D = "",
  type: B = "button",
  ...Q
}) {
  const F = ex[v], [N, L] = yt.useState("idle"), [q, H] = yt.useState(!1), [I, lt] = yt.useState(!1), [ut, Et] = yt.useState(), [Nt, Ht] = yt.useState(0), tt = yt.useRef(null), K = yt.useRef(!0), vt = N === "pending" ? r ?? l : N === "success" ? c ?? l : q ? d ?? l : l;
  yt.useEffect(() => {
    const Jt = tt.current;
    if (!Jt) return;
    const mt = new ResizeObserver(() => Et(Jt.offsetWidth));
    return mt.observe(Jt), () => mt.disconnect();
  }, []), yt.useEffect(() => (K.current = !0, () => {
    K.current = !1;
  }), []), yt.useEffect(() => {
    if (N !== "success" || !h) return;
    const Jt = setTimeout(() => L("idle"), h);
    return () => clearTimeout(Jt);
  }, [N, h]);
  const rt = yt.useRef(0), V = yt.useRef(m);
  yt.useEffect(() => {
    Object.is(V.current, m) || (V.current = m, rt.current++, L("idle"), H(!1));
  }, [m]);
  const P = (Jt) => {
    if (N !== "idle" || C) return;
    const mt = ++rt.current, T = () => K.current && mt === rt.current;
    lt(!0), H(!1), L("pending");
    const J = new Promise((it) => it(i())), R = () => {
      T() && (L("success"), Ht((it) => it + 1));
    }, st = (it) => {
      T() && (L("idle"), H(!0)), s?.(it);
    }, xt = y === !0 ? {} : y || null;
    if (!xt) return void J.then(R, st);
    const At = () => {
      let it;
      return Hb.flushSync(() => {
        R(), it = xt.change?.();
      }), it;
    }, Bt = tx(Jt, xt.from);
    x === "clear" && (Bt.under = null), I2({ ...Bt, colors: xt.colors, look: xt.look, tune: xt.tune, work: J, change: At }) ? J.catch(st) : J.then(At, st);
  }, nt = I ? { "data-glass-in": "" } : {}, dt = typeof vt == "string", kt = I ? dt ? pv.duration + pv.gap * Math.max(0, Array.from(vt).length - 1) : ax : 0, Pt = Math.max(kt, I ? lx : 0) + ix;
  return /* @__PURE__ */ Mt.jsxs(
    "button",
    {
      type: B,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": N,
      "aria-busy": N === "pending",
      "aria-disabled": N !== "idle" || void 0,
      disabled: C,
      onClick: (Jt) => P(Jt.currentTarget),
      style: { paddingRight: F.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${F.host} ${nx[x]} ${D}`,
      ...Q,
      children: [
        /* @__PURE__ */ Mt.jsx(ap, { material: x, tint: w, droplet: N === "idle" ? "apart" : "merged", pulse: Nt, pulseHold: Pt }),
        /* @__PURE__ */ Mt.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: ux }),
        /* @__PURE__ */ Mt.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${td}`, style: { width: ut, ...ox, ...yv }, children: [
          /* @__PURE__ */ Mt.jsx("span", { ref: tt, className: "invisible absolute", children: vt }),
          dt ? /* @__PURE__ */ Mt.jsx("span", { children: Array.from(vt, (Jt, mt) => /* @__PURE__ */ Mt.jsx("span", { ...I ? { "data-glass-letter": "" } : {}, style: { "--glass-c": mt }, children: Jt }, mt)) }, N) : /* @__PURE__ */ Mt.jsx("span", { ...nt, children: vt }, N)
        ] }),
        /* @__PURE__ */ Mt.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${td}`, style: { width: N === "idle" ? F.apart - F.merged : 0 } }),
        N === "idle" && /* @__PURE__ */ Mt.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: F.cap } }),
        /* @__PURE__ */ Mt.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${td} ${F.drop}`, style: { ...yv, translate: N === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ Mt.jsx("span", { className: "flex", ...nt, children: N === "pending" ? /* @__PURE__ */ Mt.jsx(sx, {}) : N === "success" ? /* @__PURE__ */ Mt.jsx(cx, {}) : g ?? /* @__PURE__ */ Mt.jsx(rx, {}) }, N) }),
        /* @__PURE__ */ Mt.jsx("span", { className: "sr-only", children: l }),
        /* @__PURE__ */ Mt.jsx("span", { role: "status", className: "sr-only", children: N === "pending" ? r ?? "" : N === "success" ? c ?? "" : q ? d ?? "" : "" })
      ]
    }
  );
}
var dx = 4, hx = (l, i) => !!(l.compareDocumentPosition(i) & dx), mx = (l, i) => hx(l, i) ? -1 : 1, pp = (l) => l.isTrusted;
function gx(l, i) {
  setTimeout(() => {
    l.defaultPrevented || i();
  });
}
var vx = /* @__PURE__ */ new Set();
function px(l) {
  for (let i = l; i; i = i.parentElement)
    if (vx.has(i))
      return !0;
  return !1;
}
function yx(l, i) {
  return l !== void 0 && i === void 0;
}
var _d = /* @__PURE__ */ new WeakMap();
function bv(l) {
  return l ? _d.get(l)?.internals : void 0;
}
var ed = /* @__PURE__ */ new Map();
function bx(l) {
  if (typeof document > "u")
    return "";
  if (!ed.has(l)) {
    const i = Object.assign(document.createElement("input"), { type: l });
    i.name = "message", i.required = !0, ed.set(l, i.validationMessage);
  }
  return ed.get(l);
}
var xx = /* @__PURE__ */ new Set([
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
]), wx = /* @__PURE__ */ new WeakSet(), Sx = (l) => Array.from(
  l.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (i) => i.form === l && (i.type === "submit" || i.type === "image")
), Ex = (l) => l.filter(
  (i) => i instanceof HTMLInputElement && xx.has(i.type)
);
function Tx(l) {
  if (!l)
    return;
  const i = Sx(l);
  if (i) {
    i.disabled || i.click();
    return;
  }
  Ex(Array.from(l.elements)).filter((s) => !wx.has(s)).length <= 1 && l.requestSubmit();
}
function Mx(l, i = ["input", "change"]) {
  !l || px(l) || queueMicrotask(() => {
    l.isConnected && (i.includes("input") && l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), i.includes("change") && l.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function Ax(l) {
  for (let i = l.parentElement; i; i = i.parentElement) {
    if (!(i instanceof HTMLFieldSetElement) || !i.disabled)
      continue;
    if (!i.querySelector(":scope > legend")?.contains(l))
      return !0;
  }
  return !1;
}
var Rx = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function zx(l, i) {
  const s = [], r = (d) => {
    d.target === l.form && gx(d, () => {
      i.reset(), i.write();
    });
  };
  l.ownerDocument.addEventListener("reset", r, !0), s.push(
    () => l.ownerDocument.removeEventListener("reset", r, !0)
  );
  const c = () => i.focus();
  return l.addEventListener("focus", c), s.push(() => l.removeEventListener("focus", c)), s.push(yp(l, i.disabled)), () => s.forEach((d) => d());
}
var xv = /* @__PURE__ */ new WeakMap();
function yp(l, i) {
  let s, r, c = !0;
  const d = () => {
    if (r) {
      r.disconnect();
      for (let g = l.parentElement; g?.closest("fieldset"); g = g.parentElement)
        r.observe(g, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const m = Ax(l);
    m !== s && i(s = m);
  }, h = () => {
    c && (typeof MutationObserver < "u" && (r = new MutationObserver(d)), d(), xv.set(l, d));
  };
  return l.isConnected ? h() : queueMicrotask(h), () => {
    c = !1, r?.disconnect(), xv.delete(l);
  };
}
var ga = (l) => l.disabled || l.formDisabled, Cx = (l, i) => yp(l, (s) => i.set({ formDisabled: s }));
function Ox(l, i) {
  const s = () => {
    const d = i.checked();
    l.checked !== d && (l.checked = d);
    const h = i.indeterminate?.() ?? !1;
    l.indeterminate !== h && (l.indeterminate = h);
  };
  s();
  const r = [
    i.subscribe(s),
    zx(l, { ...i, write: s })
  ], c = (d) => {
    const h = i.control?.();
    !h || wv(h) || (d.preventDefault(), i.focus(), i.activate?.(d));
  };
  return l.addEventListener("click", c), r.push(() => l.removeEventListener("click", c)), queueMicrotask(() => {
    const d = i.control?.();
    d && !wv(d) && r.push(Bx(d, () => Dx(l)));
  }), () => r.forEach((d) => d());
}
function _x(l, i) {
  const s = _d.get(l);
  return s ? s.bind(l, s.internals, i) : () => {
  };
}
var Nx = 0;
function wv(l) {
  return l instanceof HTMLButtonElement || l instanceof HTMLInputElement || l instanceof HTMLSelectElement || l instanceof HTMLTextAreaElement || l instanceof HTMLMeterElement || l instanceof HTMLOutputElement || l instanceof HTMLProgressElement || _d.has(l);
}
function Dx(l) {
  const i = [], s = l.closest("label");
  return s?.control === l && i.push(s), l.id && l.getRootNode().querySelectorAll(`label[for="${CSS.escape(l.id)}"]`).forEach((c) => {
    c !== s && c.control === l && i.push(c);
  }), i.sort(mx);
}
function Bx(l, i, s = l) {
  let r;
  const c = () => {
    const d = l.getAttribute("aria-labelledby");
    if (l.hasAttribute("aria-label") || d !== null && d !== r)
      return;
    const h = i();
    for (const g of h)
      g.id || (g.id = `ui-sdk-label-${++Nx}`);
    const m = h.map((g) => g.id).join(" ");
    if (!m) {
      r !== void 0 && l.removeAttribute("aria-labelledby"), r = void 0;
      return;
    }
    r = m, d !== m && l.setAttribute("aria-labelledby", m);
  };
  return queueMicrotask(c), s.addEventListener("focusin", c), () => s.removeEventListener("focusin", c);
}
var Sv = !1;
function Ux(l) {
  l();
}
var Lx = /* @__PURE__ */ new Set([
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
function bp(l, i) {
  if (oi === "agent")
    return oi;
  if (Lx.has(l))
    return "programmatic";
  if (i) {
    const s = i();
    return s === "programmatic" && oi ? oi : s;
  }
  return oi ?? "programmatic";
}
function Ss(l, i) {
  const s = oi;
  oi = l;
  try {
    return i();
  } finally {
    oi = s;
  }
}
function Hx(l, i, s = !0) {
  if (!s)
    return { ...l, source: i };
  let r = !1;
  return {
    ...l,
    source: i,
    cancel: () => {
      r = !0;
    },
    get canceled() {
      return r;
    }
  };
}
var kx = "Loading", qx = 1e3, Gx = /* @__PURE__ */ new WeakSet(), Xx = (l) => !!l && typeof l.then == "function" && !Gx.has(l), jx = /* @__PURE__ */ Symbol("canceled action");
function Yx(l, i, s) {
  const r = (h) => {
    s.failed(h);
  }, c = () => Ss(i, s.done);
  let d;
  try {
    d = l({ source: i });
  } catch (h) {
    return r(h);
  }
  if (d !== jx) {
    if (!Xx(d))
      return c();
    s.pending(!0), d.then(
      () => {
        s.pending(!1), c();
      },
      (h) => {
        s.pending(!1), r(h);
      }
    );
  }
}
function Fx(l, i) {
  const s = () => {
    const h = l.options().pendingAnnouncement ?? kx;
    import("./announce-aYsFyrIR.mjs").then(
      ({ announce: m }) => c && m(h),
      () => {
      }
    );
  };
  let r, c = !1;
  const d = l.store.subscribe(() => {
    const h = i();
    h !== c && (c = h, clearTimeout(r), h && (r = setTimeout(s, qx)));
  });
  l.onDestroy(() => {
    c = !1, clearTimeout(r), d();
  });
}
function Nd(l) {
  return l.tagName === "BUTTON" ? "button" : l.matches("a[href]") ? "link" : "other";
}
function Vx(l) {
  return {
    role: (i, s) => l(i, s) === "other" ? "button" : void 0,
    roles: ["button"]
  };
}
function Qx(l, i) {
  const s = l === "button", r = l === "unknown", c = s || r, d = i.disabled && !i.focusable, m = d && !c ? "-1" : l === "other" ? "0" : void 0;
  return {
    type: c ? i.type : void 0,
    disabled: c && d ? "" : void 0,
    "aria-disabled": i.disabled && (r || !(s && d)) ? "true" : void 0,
    tabindex: i.tabindex ?? m
  };
}
function xp(l, i) {
  pp(l) ? Ss("keyboard", () => i.click()) : i.click();
}
function Zx(l, i) {
  l.target !== i || Nd(i) !== "other" || (l.key === "Enter" ? (l.preventDefault(), l.repeat || xp(l, i)) : l.key === " " && l.preventDefault());
}
function Kx(l, i) {
  l.target === i && l.key === " " && Nd(i) === "other" && xp(l, i);
}
var Oo = /* @__PURE__ */ new WeakMap(), ci, rs = !1;
function Jx(l) {
  l();
}
function Wx(l) {
  const i = ci, s = { starts: [] };
  ci = s;
  let r;
  try {
    r = l();
  } finally {
    ci = i;
  }
  return Oo.set(r, s), i ? i.starts.push(() => (hd(r), () => Dd(r))) : !rs && typeof document < "u" && hd(r), r;
}
function $x(l) {
  const i = rs;
  rs = !0;
  try {
    return l();
  } finally {
    rs = i;
  }
}
function wp(l) {
  ci && ci.starts.push(l);
}
function Px(l, i) {
  const s = ci, r = { starts: [] };
  ci = r;
  try {
    i();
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
function hd(l) {
  const i = Oo.get(l);
  if (!i || i.stops)
    return;
  const s = i.stops = [];
  for (const r of i.starts) {
    const c = r();
    c && s.push(c);
  }
}
function Dd(l) {
  const i = Oo.get(l), s = i?.stops;
  s && (i.stops = void 0, s.forEach((r) => r()));
}
function Ix(l) {
  Dd(l), Oo.delete(l);
}
var tw = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), ew = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function Ev(l, i) {
  l?.[tw]?.(i);
}
function Tv(l, i) {
  l?.[ew]?.(i);
}
function nw(l, i) {
  let s = l.options().controller, r = !1;
  wp(() => (r = !0, Ev(s, i), () => {
    r = !1, Tv(s, i);
  })), l.onOptions(({ controller: c }) => {
    c !== s && (Tv(s, i), s = c, r && Ev(c, i));
  });
}
var md = /* @__PURE__ */ new WeakMap();
function aw(l, i) {
  let s = md.get(l);
  s || md.set(l, s = []), s.push(i);
}
function lw(l, i, s) {
  aw(l.store, {
    from: "options",
    keys: i,
    derive: s
  });
}
function iw(l, i, s, r) {
  const c = md.get(l);
  if (!c)
    return s;
  let d = s ?? {};
  for (const h of c) {
    if (!s && h.from === "state")
      continue;
    const m = { ...r, ...d }, g = h.from === "state" ? l.view(m, () => h.derive(m)) : h.derive(d, r, i);
    d = { ...d };
    for (const y of h.keys)
      g && y in g ? d[y] = g[y] : h.from === "state" && (d[y] = m[y]);
  }
  return s || Object.keys(d).length ? d : void 0;
}
var vs = /* @__PURE__ */ new Set();
function uw(l) {
  vs.add(l), queueMicrotask(() => {
    vs.delete(l) && l();
  });
}
function ow() {
  for (const l of vs)
    vs.delete(l), l();
}
var Mv = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), nd = /* @__PURE__ */ new WeakMap();
function Sp(l) {
  if (nd.has(l))
    return nd.get(l);
  let i;
  for (let r = l; r && !i; r = r.defaultView?.frameElement?.ownerDocument)
    i = r.head?.querySelector('meta[property="csp-nonce"]');
  const s = i ? i.nonce || i.getAttribute("nonce") || "" : null;
  return nd.set(l, s), s;
}
function rw(l, i, s) {
  if (!l.head)
    return;
  const r = l.defaultView;
  Sp(l) === "" && r && "adoptedStyleSheets" in l ? cw(l, r, i, s) : sw(l, i, s);
}
var ad = /* @__PURE__ */ new WeakMap();
function sw(l, i, s) {
  const r = l.getElementById(i);
  if (r) {
    if (ad.get(r) === s)
      return;
    r.textContent !== s && (r.textContent = s), ad.set(r, s);
    return;
  }
  const c = l.createElement("style");
  c.id = i;
  const d = Sp(l);
  d && (c.nonce = d), c.textContent = s, ad.set(c, s);
  const h = l.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  h.length ? h[h.length - 1].after(c) : l.head.prepend(c);
}
function cw(l, i, s, r) {
  let c = Mv().get(l);
  c || Mv().set(l, c = /* @__PURE__ */ new Map());
  let d = c.get(s);
  d || c.set(s, d = { sheet: new i.CSSStyleSheet(), css: "" }), d.css !== r && (d.sheet.replaceSync(r), d.css = r), l.adoptedStyleSheets.includes(d.sheet) || (l.adoptedStyleSheets = [...l.adoptedStyleSheets, d.sheet]);
}
function fw(l) {
  rw(
    l,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function dw(l, i, s, r) {
  return l.addEventListener(i, s, r), () => l.removeEventListener(i, s, r);
}
function hw(l) {
  const i = "nativeEvent" in l ? l.nativeEvent : l;
  return i.isComposing === !0 || i.keyCode === 229;
}
var ps = /* @__PURE__ */ new WeakSet();
function fi(l, i) {
  return Object.is(l, i) ? !0 : !Array.isArray(l) || !Array.isArray(i) || l.length !== i.length || ps.has(l) || ps.has(i) ? !1 : l.every((s, r) => Object.is(s, i[r]));
}
var Av = (l) => {
  if (typeof l != "object" || l === null)
    return !1;
  const i = Object.getPrototypeOf(l);
  return i === Object.prototype || i === null;
};
function mw(l, i) {
  return gd(l, i, void 0);
}
function gd(l, i, s) {
  if (Object.is(l, i))
    return !0;
  const r = Array.isArray(l) && Array.isArray(i);
  if (!r && !(Av(l) && Av(i)))
    return !1;
  if (s) {
    for (let d = 0; d < s.length; d += 2)
      if (s[d] === l && s[d + 1] === i)
        return !0;
  }
  const c = s ?? [];
  c.push(l, i);
  try {
    if (r) {
      const g = l, y = i;
      if (g.length !== y.length || ps.has(g) || ps.has(y))
        return !1;
      for (let x = 0; x < g.length; x++)
        if (!gd(g[x], y[x], c))
          return !1;
      return !0;
    }
    const d = l, h = i, m = Object.keys(d);
    if (m.length !== Object.keys(h).length)
      return !1;
    for (const g of m)
      if (!(g in h) || !gd(d[g], h[g], c))
        return !1;
    return !0;
  } finally {
    c.length -= 2;
  }
}
function gw(l, i) {
  let s = l, r = 0, c = 0, d, h, m = !1, g;
  const y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
  let v;
  const w = {
    get() {
      return g ?? C();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(B, Q = !1) {
      if (d && !Q && !m) {
        const q = C();
        if (q !== s) {
          const H = { ...q };
          for (const I in B)
            delete H[I];
          w.set(H, !0);
        }
      }
      const F = [];
      for (const q in B)
        fi(s[q], B[q]) || F.push(q);
      if (!F.length)
        return;
      const N = s;
      s = { ...s, ...B };
      const L = F.every((q) => i.includes(q));
      D(F, N, L, Q);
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
    view(B, Q) {
      const F = g;
      g = B;
      try {
        return Q();
      } finally {
        g = F;
      }
    }
  };
  function C() {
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
    let Q = s;
    for (const F in B)
      if (!fi(s[F], B[F])) {
        Q = { ...s, ...B };
        break;
      }
    return h = { state: s, over: B, result: Q }, Q;
  }
  function D(B, Q, F, N) {
    F || r++, N || c++;
    const L = (q) => q(F, N, B);
    y.forEach(L);
    for (const [q, H] of x)
      (!B.length || B.some((I) => !Object.hasOwn(q, I))) && H.forEach(L);
    v?.(B, Q, L);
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
function vw(l, i, s) {
  return pw(Ui.get(l).skipping, i, s);
}
function pw(l, i, s) {
  let r = l.get(i);
  return r || l.set(i, r = /* @__PURE__ */ new Set()), r.add(s), () => {
    r.delete(s), !r.size && l.get(i) === r && l.delete(i);
  };
}
var ns = (l) => Ui.get(l).state(), Ep = (l) => Ui.get(l).renders(), yw = (l, i) => {
  Ui.set(l, Ui.get(i));
}, bw = (l) => Ui.get(l).touch(), Ao = (l) => l.owner, qa = (l) => Ao(l).slots[l.slot], Au = (l, i) => ({
  id: l.id,
  key: l.key,
  props: i,
  api: l.api
}), Rv = (l, i = l.props) => ({
  el: l.el,
  id: l.id,
  key: l.key,
  props: i,
  store: l.store,
  api: l.api
});
function Tp(l) {
  const { parts: i } = l.owner, s = `${l.slot}:${l.key}`;
  i.has(s) || i.set(s, l), l.leases++;
  let r = !0;
  return () => {
    if (!r || (r = !1, --l.leases))
      return;
    const { owner: c } = l;
    c.released.length || queueMicrotask(() => Mp(c)), c.released.push(l);
  };
}
function xw(l) {
  const { owner: i } = l;
  i.released.length || queueMicrotask(() => Mp(i)), i.released.push(l);
}
function Mp(l) {
  for (const i of l.released) {
    const s = `${i.slot}:${i.key}`;
    !i.leases && l.parts.get(s) === i && l.parts.delete(s);
  }
  l.released = [];
}
function vd(l, i = l.props, s = l.store.get()) {
  const r = qa(l), c = Au(l, i), d = r.attrs?.(s, c), h = r.role, m = typeof h == "function" ? h(s, c) : h, { name: g } = Ao(l), y = {
    "data-slot": l.slot === "root" ? g : `${g}-${l.slot}`,
    ...h === void 0 ? void 0 : { role: m },
    ...d
  };
  return h !== void 0 && (y.role = m), Dp(l, y);
}
var Ap = /* @__PURE__ */ new Set([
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
function ww(l, i) {
  let s;
  for (const r in l)
    l[r] !== void 0 && Ap.has(r) && i(r) && ((s ??= { ...l })[r] = void 0);
  return s ?? l;
}
var Rp = (l) => typeof l == "string" && l.split(/\s+/).every((i) => i.startsWith("ui-sdk-"));
function zv(l, i = l.props, s = l.store.get()) {
  return qa(l).state?.(s, Au(l, i)) ?? {};
}
function pd(l, i = l.props, s = l.store.get()) {
  return qa(l).present?.(s, Au(l, i)) ?? !0;
}
function Sw(l, i = l.props) {
  return Dp(
    l,
    qa(l).live?.read(l.store.get(), Au(l, i)) ?? {}
  );
}
var Ew = (l) => qa(l).direct?.names, Tw = (l, i = l.props) => qa(l).selects?.selection(l, i) ?? "", Mw = {};
function zp(l, i, s = l.props) {
  const r = qa(l).selects, c = [
    Tp(l),
    r ? r.subscribe(l, i, s) : vw(l.store, Mw, i)
  ];
  return () => c.forEach((d) => d());
}
function Cp(l) {
  const { on: i, press: s } = qa(l), r = {};
  for (const c in i) {
    const d = i[c];
    r[c] = (h) => {
      h.defaultPrevented || Bw(h) || (Ao(l).sleeping?.wake(), d(h, Rv(l)));
    };
  }
  return typeof s == "function" && !r.click && (r.click = (c) => {
    c.defaultPrevented || (Ao(l).sleeping?.wake(), s(Rv(l), c));
  }), r;
}
function Aw(l, i) {
  l.props !== i && (l.props = i, Op(l));
}
function Op(l) {
  l.propsListeners?.forEach((i) => i());
}
var Cv = /* @__PURE__ */ new WeakMap();
function Rw(l) {
  const i = qa(l);
  let s = Cv.get(i);
  return s === void 0 && (s = !!i.attrs && "hidden" in i.attrs(l.store.get(), Au(l, l.props)), Cv.set(i, s)), s;
}
function zw(l, i, s = { by: "core" }) {
  const r = l, { parts: c } = r.owner, d = `${l.slot}:${l.key}`;
  !l.el && (c.get(d) ?? r) === r && (c.delete(d), c.set(d, r));
  const h = {};
  l.el = i, r.binding = h;
  const m = [Tp(r)];
  Rw(l) && fw(i.ownerDocument);
  for (const [w, C] of Object.entries(Cp(l)))
    (s.by === "core" || s.attaches !== "all" && !s.attaches.includes(w)) && m.push(dw(i, w, C));
  const g = qa(l);
  g.live && m.push(g.live.attach(l, i)), s.by === "framework" && g.direct && m.push(g.direct.attach(l, i));
  const y = g.asleep?.(i, l);
  y && m.push(y);
  const x = () => {
    const w = g.bind?.(i, l);
    w && m.push(w);
  }, { sleeping: v } = r.owner;
  return v && g.bind ? (v.binds.add(x), m.push(() => v.binds.delete(x))) : x(), g.attrs && typeof MutationObserver < "u" && m.push(Ow(r, i)), () => {
    m.forEach((w) => w()), r.binding === h && (l.el = r.binding = void 0, r.own !== void 0 && bd(r));
  };
}
function _p(l, i) {
  const s = l;
  if (s.ref)
    return s.ref;
  let r = null, c = () => {
  };
  return s.ref = (d) => {
    d !== r && (c(), r = d, c = d ? zw(l, d, i) : () => {
    });
  };
}
var yd = [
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
], Np = (l) => qa(l).attrs?.(
  l.store.get(),
  Au(l, { ...l.props, id: void 0 })
).id;
function Dp(l, i) {
  const { owner: s } = l;
  if (!s.named?.size || !yd.some((d) => i[d]))
    return i;
  const r = Cw(s, l.store);
  if (!r.size)
    return i;
  const c = { ...i };
  for (const d of yd) {
    const h = c[d];
    h && (c[d] = h.split(" ").map((m) => r.get(m) ?? m).join(" "));
  }
  return c;
}
function Cw(l, i) {
  const s = Ep(i);
  if (l.aliases?.version === s)
    return l.aliases.map;
  const r = /* @__PURE__ */ new Map();
  for (const c of l.named) {
    const d = Np(c);
    d !== void 0 && d !== c.own && r.set(d, c.own);
  }
  return l.aliases = { version: s, map: r }, r;
}
function Ow(l, i) {
  (i.hasAttribute("id") || l.own !== void 0) && bd(l);
  const s = new MutationObserver(() => bd(l));
  return s.observe(i, { attributeFilter: ["id"] }), () => s.disconnect();
}
function bd(l) {
  const { owner: i } = l;
  i.unread || (i.unread = /* @__PURE__ */ new Set(), uw(() => _w(i, l.store))), i.unread.add(l);
}
function _w(l, i) {
  const s = l.unread;
  l.unread = void 0;
  let r = l.renamed === !0;
  l.renamed = void 0;
  for (const c of s)
    r = Bp(c, c.el && Nw(c.el)) || r;
  r && bw(i);
}
var Nw = (l) => l.localName === "form" ? l.getAttribute("id") : l.id;
function Dw(l, i) {
  l.el || typeof i != "string" || !qa(l).attrs || Bp(l, i) && (Ao(l).renamed = !0);
}
function Bp(l, i) {
  const s = Np(l), r = i && i !== s ? i : void 0;
  if (r === l.own)
    return !1;
  const { owner: c } = l;
  return l.own = r, c.named ??= /* @__PURE__ */ new Set(), r === void 0 ? c.named.delete(l) : c.named.add(l), c.aliases = void 0, s !== void 0;
}
function Bw(l) {
  return (l.type === "keydown" || l.type === "keyup") && hw(l);
}
var ss = {}, xo = /* @__PURE__ */ new Set(), Uw = /* @__PURE__ */ new WeakMap();
function Lw(l, i, s) {
  let r, c;
  const d = () => {
    r?.(), r = void 0, c && xo.delete(c), c = void 0;
  };
  wp(() => {
    if (ss.add)
      r = ss.add(l, i, s);
    else if (typeof document < "u" && (xo.add(c = new WeakRef(l)), Uw.set(
      l,
      () => r = ss.add?.(l, i, s)
    ), xo.size % 1e3 === 0))
      for (const h of xo)
        h.deref() || xo.delete(h);
    return d;
  });
}
function Up(l) {
  const i = l.slots((h) => h), s = l.name, r = l.label ?? s, c = (h) => {
    let m = h;
    const g = h.id, y = gw(
      { ...l.state(m), ...l.sync?.(m) },
      l.live ?? []
    ), x = [], v = [], w = Object.create(
      i
    ), C = /* @__PURE__ */ new Set();
    function D(tt) {
      C.has(tt) || (C.add(tt), Object.assign(w, tt.slots), ut(), tt.extend?.(I));
    }
    const B = {
      name: s,
      label: r,
      slots: w,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: Q } = B;
    function F(tt = {}) {
      return tt.id ?? (tt.value == null ? "" : String(tt.value));
    }
    let N;
    function L(tt, K = {}, vt = !1) {
      const rt = F(K), V = `${tt}:${rt}`;
      let P = Q.get(V);
      if (!P)
        Q.set(
          V,
          P = {
            slot: tt,
            key: rt,
            id: g,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return I;
            },
            store: y,
            props: K,
            el: void 0,
            owner: B,
            leases: 0
          }
        ), vt && xw(P);
      else if (vt)
        return P;
      return P.props = K, Op(P), P;
    }
    function q(tt, K) {
      if (K === void 0) {
        for (const rt of Q.values())
          if (rt.slot === tt && rt.el?.isConnected)
            return rt.el;
        return;
      }
      const vt = Q.get(`${tt}:${K}`)?.el;
      return vt?.isConnected ? vt : void 0;
    }
    const H = {
      id: g,
      label: r,
      store: y,
      options: () => m,
      onOptions: (tt) => v.push(tt),
      onDestroy: (tt) => x.push(tt),
      parts: () => Q.values(),
      element: q,
      props: (tt, K = "") => {
        const vt = N?.[tt];
        return vt && F(vt) === K ? vt : Q.get(`${tt}:${K}`)?.props;
      }
    };
    let I;
    function lt() {
      I = l.api(H), nw(H, I);
    }
    function ut() {
      const { sleeping: tt } = B;
      if (tt) {
        B.sleeping = void 0, Px(Ht, lt);
        for (const K of [...tt.binds])
          K();
      }
    }
    l.asleep?.(m) ? B.sleeping = { wake: ut, binds: /* @__PURE__ */ new Set() } : lt();
    let Et = !1;
    const Nt = (tt, K) => iw(y, tt, l.sync?.(tt), K), Ht = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: s,
      id: g,
      get: y.get,
      subscribe: y.subscribe,
      get api() {
        return ut(), I;
      },
      part: L,
      use: D,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(tt) {
        const K = Nt({ ...tt, id: g }, y.get()), vt = y.get();
        for (const rt in K)
          if (!fi(vt[rt], K[rt]))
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
        m = tt.id === g ? tt : { ...tt, id: g }, B.sleeping && !l.asleep(m) && ut();
        const rt = Nt(m, K);
        let V;
        {
          for (const nt of v)
            V = nt(m, rt) ?? V;
          const P = ns(y) === K ? rt : Nt(m, ns(y));
          P && Ss(V, () => y.set(P, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (tt) => l.state({ ...tt, id: g }),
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
        const rt = (V = ns(y), P) => {
          if (P)
            return Nt({ ...P, id: g }, V);
          if (Et)
            return vt;
          const nt = tt();
          return (K?.options !== nt || K.state !== V) && (K = { options: nt, state: V }, vt = Nt({ ...nt, id: g }, V)), vt;
        };
        return y.follow(rt), rt;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        Et || (Et = !0, Ix(Ht), Jx(() => x.forEach((tt) => tt())));
      }
    };
    return yw(Ht, y), Lw(Ht, Q, l), Ht;
  }, d = (h) => Wx(() => c(h));
  return Object.defineProperty(d, "name", { value: s }), Object.assign(d, {
    options: l.options,
    slots: i
  });
}
var Ov = /* @__PURE__ */ new WeakMap();
function Lp(l) {
  let i = Ov.get(l);
  if (!i) {
    const { options: s, slots: r = {} } = l;
    i = {
      options: { debug: "boolean", ...s },
      slots: Object.fromEntries(
        Object.entries(r).map(([c, d]) => [
          c,
          d.props ?? {}
        ])
      )
    }, Ov.set(l, i);
  }
  return i;
}
var cs = (l) => Ep(l), Hw = (l) => `${l[0].toUpperCase()}${l.slice(1)}`, kw = (l, i) => `on${Hw(l)}${i}`;
function qw(l, i) {
  const { store: s, options: r } = l, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.onOptions((m, g) => {
    if (!g)
      return;
    let y;
    for (const [x, v] of c)
      x in g && (fi(g[x], v.value) && (y = v.source), c.delete(x));
    return y;
  }), (m, g, y) => {
    if (h.has(m) && fi(h.get(m), g))
      return !1;
    const x = (d.get(m) ?? 0) + 1;
    d.set(m, x);
    const v = s.get()[m];
    if (fi(v, g))
      return !1;
    const { reason: w, event: C } = y, D = Hx(
      y,
      y.source ?? i(w, C)
    );
    D.source;
    const B = r(), Q = B[m] !== void 0, F = h.has(m), N = h.get(m);
    h.set(m, g);
    try {
      Ss(D.source, () => {
        const L = kw(m, "Change"), q = B[L];
        if (typeof q == "function") {
          const I = Sv && !!C?.defaultPrevented;
          q(g, D);
        }
        const H = d.get(m) !== x;
        !D.canceled && !Q && !H && s.set({ [m]: g });
      });
    } finally {
      F ? h.set(m, N) : h.delete(m);
    }
    return D.canceled ? !1 : (ss.change?.(l.id, m, g, D, v), Q && c.set(m, { value: g, source: D.source }), !0);
  };
}
function Gw(l, i, s, r) {
  r.source ?? bp(r.reason);
}
var Bd = "pointer", xd = !1, _v = !1, Ro = "mouse", wd = !1, Xw = () => wd = !1, ys = null, jw = () => ys = null;
function Hp(l) {
  l.key !== "Enter" && l.key !== " " || (ys = l.target, setTimeout(jw));
}
function Yw(l) {
  Hp(l);
  const i = l.metaKey || l.ctrlKey || l.altKey || /^(Meta|Control|Alt|Shift)$/.test(l.key);
  (l.key === "Tab" || !i) && (Bd = "keyboard");
}
function Nv(l) {
  if (Bd = "pointer", !("pointerType" in l)) {
    wd || (Ro = "touch");
    return;
  }
  wd = !0, setTimeout(Xw);
  const i = l.pointerType;
  Ro = qp(l) ? "virtual" : i === "touch" || i === "pen" ? i : "mouse";
}
function kp() {
  xd || typeof document > "u" || (xd = !0, document.addEventListener("keydown", Yw, !0), document.addEventListener("keyup", Hp, !0), document.addEventListener("pointerdown", Nv, !0), document.addEventListener("touchstart", Nv, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (l) => {
    l.target;
  }));
}
function Fw() {
  xd || _v || (_v = !0, queueMicrotask(kp));
}
function qp(l) {
  return l.type === "pointermove" ? !1 : l.width === 0 && l.height === 0 && l.pressure === 0 ? !0 : l.pointerType === "mouse" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0;
}
function Vw(l) {
  return l.detail > 0 ? Ro : !!ys && ys.contains(l.target) ? "keyboard" : "virtual";
}
var Dv = () => Bd === "keyboard" ? "keyboard" : Ro;
function Qw(l) {
  if (kp(), !l)
    return Dv();
  if (!pp(l))
    return "programmatic";
  if (l.type.startsWith("key"))
    return "keyboard";
  if (l.type.startsWith("touch"))
    return "touch";
  if (l.type === "click")
    return Vw(l);
  const i = l.pointerType;
  return i === "mouse" || i === "touch" || i === "pen" ? qp(l) ? "virtual" : i : "button" in l ? Ro : Dv();
}
var Zw = (l, i) => bp(l, i && (() => Qw(i)));
function Gp() {
  return Fw(), Zw;
}
function Kw(l, i = Gp()) {
  return qw(l, i);
}
function Jw(l) {
  const { store: i, options: s } = l, r = Gp(), c = (d, h, m) => {
    fi(i.get()[d], h) || (i.set({ [d]: h }), Gw(l, d, h, { reason: "action", source: m }));
  };
  return Fx(l, () => i.get().pending), {
    internal: {
      // A press runs the action, unless the button is disabled or still pending,
      // when the press is refused: preventing the click stops a second submit
      // and a disabled link from navigating. A returned Promise makes the
      // button pending until it settles. Adapters whose framework hands the
      // handler its own event, like React, pass `action` themselves.
      press(d, h = (m) => s().action?.(d, m)) {
        const m = i.get();
        if (ga(m) || m.pending)
          return d?.preventDefault();
        const g = r("action", d);
        c("error", void 0, g), Yx(h, g, {
          pending: (y) => c("pending", y, g),
          done: () => {
          },
          failed: (y) => c("error", y, g)
        });
      }
    }
  };
}
var Ww = Jw, $w = /* @__PURE__ */ Up({
  name: "button",
  options: {
    disabled: "boolean",
    focusableWhenDisabled: "boolean",
    type: "string",
    pendingAnnouncement: "string",
    // Internal: passed by renderers.
    action: "action"
  },
  state: (l) => ({
    disabled: !!l.disabled,
    formDisabled: !1,
    focusableWhenDisabled: !!l.focusableWhenDisabled,
    type: l.type ?? "button",
    element: "unknown",
    pending: !1,
    error: void 0
  }),
  sync: (l) => ({
    disabled: !!l.disabled,
    focusableWhenDisabled: !!l.focusableWhenDisabled,
    type: l.type ?? "button"
  }),
  api: (l) => Ww(l),
  slots: (l) => ({
    root: l({
      ...Vx((i) => i.element),
      focus: "tab-stop",
      state: (i) => ({
        disabled: ga(i),
        pending: i.pending,
        error: i.error
      }),
      attrs: (i) => ({
        ...Qx(i.element, {
          type: i.type,
          disabled: ga(i),
          focusable: i.focusableWhenDisabled
        }),
        // Presses do nothing while it's pending, so screen readers hear it's
        // unavailable. Not the native attribute, which would drop focus.
        ...i.pending && !ga(i) && { "aria-disabled": "true" },
        "aria-busy": i.pending ? "true" : void 0,
        "data-disabled": ga(i) ? "" : void 0,
        "data-pending": i.pending ? "" : void 0
      }),
      press: ({ api: i }, s) => i.internal.press(s),
      on: {
        keydown: (i, { el: s }) => Zx(i, s),
        keyup: (i, { el: s }) => Kx(i, s)
      },
      bind(i, { store: s }) {
        return s.set({ element: Nd(i) }), Cx(i, s);
      }
    })
  })
}), Pw = $w;
function Iw(l) {
  return {
    "data-checked": l === !0 ? "" : void 0,
    "data-unchecked": l === !1 ? "" : void 0,
    "data-indeterminate": l === "indeterminate" ? "" : void 0
  };
}
var fs = /* @__PURE__ */ new WeakMap();
function Bv(l, i) {
  fs.get(l)?.();
  const s = l.getAnimations?.({ subtree: !0 }).filter(Uv), r = s?.every((h) => Sd(h) !== l);
  if (l.setAttribute("data-starting-style", ""), s && r)
    for (const h of l.getAnimations({ subtree: !0 }))
      Uv(h) && !s.some((m) => tS(h, m)) && h.finish();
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
var Uv = (l) => "transitionProperty" in l, Sd = (l) => l.effect?.target, tS = (l, i) => Sd(l) === Sd(i) && l.transitionProperty === i.transitionProperty;
function Lv(l) {
  return l.split(",").map((i) => {
    const s = parseFloat(i) || 0;
    return i.trim().endsWith("ms") ? s / 1e3 : s;
  });
}
function eS(l) {
  return Math.max(
    Hv(getComputedStyle(l)),
    Hv(getComputedStyle(l, "::backdrop"))
  );
}
function Hv(l) {
  const i = (s, r, c = "1") => {
    const d = Lv(s), h = Lv(r), m = c.split(",").map((g) => g.trim() === "infinite" ? 1 : parseFloat(g) || 1);
    return d.map(
      (g, y) => (g * (m[y % m.length] ?? 1) + (h[y % h.length] ?? 0)) * 1e3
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
function nS(l) {
  let i = 0;
  for (const s of l) {
    const r = s.effect?.getComputedTiming(), c = Number(r?.endTime);
    !r || !Number.isFinite(c) || (i = Math.max(i, c - (Number(r.localTime) || 0)));
  }
  return i;
}
function aS(l, i) {
  let s = !1;
  const r = l.getAnimations({ subtree: !0 }), c = () => {
    s || (s = !0, clearTimeout(d), i());
  }, d = r.length ? setTimeout(c, Math.max(eS(l), nS(r)) + 50) : void 0;
  return r.length ? Promise.allSettled(r.map((h) => h.finished)).then(
    c
  ) : Ux(c), () => {
    s = !0, clearTimeout(d);
  };
}
function lS(l, i) {
  fs.get(l)?.(), l.removeAttribute("data-starting-style"), l.setAttribute("data-ending-style", "");
  const s = l.hasAttribute("inert");
  l.setAttribute("inert", "");
  const r = l.ownerDocument?.defaultView?.MutationObserver;
  let c = !1;
  const d = r && new r(() => c = !0);
  d?.observe(l, { attributeFilter: ["inert"] });
  let h = 0;
  const m = () => {
    cancelAnimationFrame(h), fs.delete(l), l.removeAttribute("data-ending-style"), c ||= !!d?.takeRecords().length, d?.disconnect(), c || l.toggleAttribute("inert", s);
  };
  let g = !1;
  const y = aS(l, () => {
    if (!g)
      return m(), i();
    fs.set(l, m), h = requestAnimationFrame(() => {
      h = requestAnimationFrame(m);
    }), i();
  });
  return g = !0, () => {
    y(), m();
  };
}
function iS(l) {
  return {
    read: l,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(i, s) {
      const r = `live:${i.id}`, c = () => qv(s, Sw(i), r);
      c();
      const d = zp(i, c);
      return () => {
        d(), qv(s, {}, r);
      };
    }
  };
}
var kv = /* @__PURE__ */ new WeakMap(), ld = /* @__PURE__ */ new WeakMap();
function qv(l, i, s = "render") {
  uS(l, i, s, !1);
}
function uS(l, i, s, r) {
  oS(l, i, s, r);
}
function oS(l, i, s, r) {
  const c = kv.get(l) ?? {}, d = c[s] ?? /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = i.style === void 0 ? [] : fS(i.style);
  for (const [w, C] of m)
    h.set(`style:${w}`, C);
  for (const [w, C] of Object.entries(i))
    C !== void 0 && w !== "style" && h.set(w, C);
  const g = h.has("id") || d.has("id") ? l.getAttribute("id") : null, y = sS(g, c, s);
  y && h.delete("id");
  const x = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map();
  for (const w of /* @__PURE__ */ new Set([...h.keys(), ...d.keys()])) {
    if (!Ap.has(w))
      continue;
    const C = l.getAttribute(w);
    v.set(w, C), !(C === null || C === h.get(w) || w === "aria-labelledby" && Rp(C)) && (Object.values(c).some((D) => D.get(w) === C) || x.add(w));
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
        l.removeAttribute(w), Gv(l, s, w, null);
        continue;
      }
    }
  for (const [w, C] of m)
    l.style.getPropertyValue(w) !== C && l.style.setProperty(w, C);
  for (const [w, C] of Object.entries(i)) {
    if (C === void 0 || !h.has(w))
      continue;
    const D = w === "id" ? g : v.has(w) ? v.get(w) : l.getAttribute(w);
    D !== (d.get(w) ?? null) && Gv(l, s, w, D), D !== C && (w === "value" && cS(l) && l.value !== C && (l.value = C), l.setAttribute(w, C));
  }
  c[s] = h, kv.set(l, c);
}
function Gv(l, i, s, r) {
  const c = r == null || s === "id" ? void 0 : yd.includes(s) ? rS(r) : r;
  if (c === void 0)
    return void ld.get(l)?.[i]?.delete(s);
  let d = ld.get(l);
  d || ld.set(l, d = {}), (d[i] ??= /* @__PURE__ */ new Map()).set(s, c);
}
var rS = (l) => l.split(/\s+/).filter((i) => i && !i.startsWith("ui-sdk-")).join(" ") || void 0;
function sS(l, i, s) {
  return l === null || l === i[s]?.get("id") ? !1 : !l.startsWith("ui-sdk-") || Object.values(i).some((r) => r.get("id") === l);
}
var cS = (l) => l.localName === "textarea" || l.localName === "input" && l.type !== "file";
function fS(l) {
  const i = [];
  for (const s of l.split(";")) {
    const r = s.indexOf(":");
    r > 0 && i.push([
      s.slice(0, r).trim(),
      s.slice(r + 1).trim()
    ]);
  }
  return i;
}
function dS(l) {
  const i = l;
  return !!(i?.isDefaultPrevented?.() ?? i?.defaultPrevented);
}
function Xp(...l) {
  const i = {};
  for (const s of l)
    for (const r in s) {
      const c = s[r];
      if (c === void 0)
        continue;
      const d = i[r];
      d === void 0 ? i[r] = c : r === "className" && d ? i.className = `${d} ${c}` : r === "style" && d ? i.style = hS(d, c) : r === "ref" && d ? i.ref = mS(d, c) : /^on[A-Z]/.test(r) && typeof d == "function" && typeof c == "function" ? i[r] = (...h) => {
        c(...h), dS(h[0]) || d(...h);
      } : i[r] = c;
    }
  return i;
}
function hS(l, i) {
  if (typeof l != "function" && typeof i != "function")
    return { ...l, ...i };
  const s = (r, c) => typeof r == "function" ? r(c) : r;
  return (r) => ({
    ...s(l, r),
    ...s(i, r)
  });
}
var Xv = /* @__PURE__ */ new WeakMap();
function id(l, i) {
  if (typeof l == "function")
    return l(i);
  l && (l.current = i);
}
function mS(l, i) {
  if (!l || !i)
    return l ?? i;
  let s = Xv.get(l);
  s || Xv.set(l, s = /* @__PURE__ */ new WeakMap());
  let r = s.get(i);
  return r || (r = (c) => {
    const d = [id(l, c), id(i, c)];
    return () => d.forEach(
      (h, m) => typeof h == "function" ? h() : id(m ? i : l, null)
    );
  }, s.set(i, r)), r;
}
function Ud(l) {
  let i = l, s = i;
  for (; s?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    i = s._init(s._payload), s = i;
  return i;
}
function Ld(l, i, s, r = {}) {
  if (typeof i.className == "function" && (i = { ...i, className: i.className(r) }), typeof i.style == "function" && (i = { ...i, style: i.style(r) }), typeof i.children == "function" && (i = { ...i, children: i.children(r) }), typeof s == "function")
    return s(i, r);
  const c = Ud(s);
  return c ? yt.cloneElement(
    c,
    Xp(i, c.props)
  ) : yt.createElement(l, i);
}
var jp = (l, i = "") => Object.fromEntries(
  l.split(" ").map((s) => [s.toLowerCase(), i + s])
), Yp = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ jp(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, gS = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), as = /* @__PURE__ */ new Map();
function vS(l) {
  let i = as.get(l);
  if (i)
    return i;
  i = {};
  for (const s of l.split(";")) {
    const r = s.indexOf(":");
    if (r === -1)
      continue;
    const c = s.slice(0, r).trim();
    i[c.startsWith("--") ? c : c.replace(/-(\w)/g, (d, h) => h.toUpperCase())] = s.slice(r + 1).trim();
  }
  return as.size >= 500 && as.clear(), as.set(l, i), i;
}
var Fp = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ jp(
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
), Vp = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(Fp)
};
function pS(l) {
  const i = {};
  for (const s in l) {
    const r = l[s];
    r !== void 0 && (i[Yp[s] ?? s] = gS.has(s) ? !0 : s === "style" ? vS(r) : r);
  }
  return i;
}
function Qp(l, i) {
  const s = `ui-sdk-${yt.useId()}`, r = (D = {}) => $x(
    () => l({
      ...i,
      ...D,
      controller: void 0,
      id: s
    })
  ), [c, d] = yt.useState(() => r());
  yt.useLayoutEffect(() => hd(c), [c]);
  const h = { ...i, id: s }, m = xS(i), g = c.get(), y = Hd(m, () => c.preview(h)), x = y && {
    options: h,
    outers: m,
    base: g,
    state: y,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  yt.useLayoutEffect(() => {
    yS(c, h, x, m);
  });
  const v = yt.useRef({ mounted: 0, destroyed: !1 });
  yt.useEffect(() => {
    const D = v.current;
    return D.mounted++, So.delete(c), jv?.unregister(D), D.destroyed && (D.destroyed = !1, d(r(TS(l, c, i)))), () => {
      D.mounted--, queueMicrotask(() => {
        if (D.mounted || D.destroyed)
          return;
        Dd(c);
        const B = () => {
          D.destroyed = !0, c.destroy();
        };
        qd.has(c) ? Gd(c) ? ES(c, B) : B() : jv?.register(D, c, D);
      });
    };
  }, [c]), yt.useEffect(() => ow());
  const w = yt.useMemo(() => ({
    primitive: l,
    instance: c,
    get state() {
      return kd(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return c.api;
    }
  }), [c]);
  if (!x)
    return w;
  const C = wS(w, {});
  return zo.set(C, x), C;
}
var zo = /* @__PURE__ */ new WeakMap(), ds;
function yS(l, i, s, r) {
  s && (s.handed = !0);
  const c = ds;
  ds = s;
  try {
    Hd(r, () => l.setOptions(i));
  } finally {
    ds = c;
  }
}
var Zp = /* @__PURE__ */ new WeakMap();
function bS(l, i) {
  return Zp.set(i, l), i;
}
function xS(l) {
  let i;
  for (const s in l) {
    const r = Zp.get(l[s]);
    r && (i ??= []).push(r);
  }
  return i;
}
function Hd(l, i) {
  if (!l)
    return i();
  let s = i;
  for (const r of l) {
    const c = s;
    s = () => Co(r, c);
  }
  return s();
}
function wS(l, i) {
  const s = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(l),
    ...Object.getOwnPropertyDescriptors(i),
    state: { get: () => kd(s), enumerable: !0 }
  }), r = zo.get(l);
  return r && zo.set(s, r), s;
}
function SS(l, i, s, r = {}) {
  const c = l.instance.part(i, s);
  return Co(
    l,
    (d) => Kp(c, c.props, r, d)
  );
}
function kd(l) {
  const { instance: i } = l, s = i.get(), r = zo.get(l);
  return !r || r.handed ? s : (r.base !== s && (r.base = s, r.state = Hd(
    r.outers,
    () => i.preview(r.options)
  )), r.state ?? s);
}
function Co(l, i, s) {
  const r = kd(l);
  return r === l.instance.get() && !s ? i(r) : l.instance.view(r, () => i(r), s);
}
var qd = /* @__PURE__ */ new WeakMap(), Gd = (l) => !!qd.get(l)?.isConnected, jv = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (l) => l.destroy()
), So = /* @__PURE__ */ new Map(), ud;
function ES(l, i) {
  So.set(l, i), ud ??= setInterval(() => {
    for (const [s, r] of So)
      Gd(s) || (So.delete(s), r());
    So.size || (clearInterval(ud), ud = void 0);
  }, 1e3);
}
function TS(l, i, s) {
  const r = Lp(l).options, c = i.get(), d = {};
  for (const h in c) {
    const m = `default${h[0].toUpperCase()}${h.slice(1)}`;
    m in r && s[h] === void 0 && (d[m] = c[h]);
  }
  return d;
}
var Yv = /* @__PURE__ */ new WeakMap();
function MS(l) {
  let i = Yv.get(l);
  if (i)
    return i;
  const s = _p(l, Vp);
  let r = !1;
  return i = (c) => {
    if (r = !c, c)
      return s(c);
    queueMicrotask(() => {
      r && s(null);
    });
  }, Yv.set(l, i), i;
}
function Kp(l, i, s, r) {
  Dw(l, s.id);
  const c = {};
  for (const [h, m] of Object.entries(Cp(l))) {
    const g = Fp[h];
    g && (c[g] = (y) => {
      m(y.nativeEvent), y.nativeEvent.defaultPrevented && !y.isDefaultPrevented() && y.preventDefault();
    });
  }
  const d = ww(
    vd(l, i, r),
    (h) => s[Yp[h] ?? h] != null
  );
  return Xp(c, s, pS(d), {
    id: s.id,
    ref: MS(l)
  });
}
function AS(l, i, s = []) {
  const r = Object.keys(l);
  return r.length === Object.keys(i).length && r.every((c) => l[c] === i[c] || s.includes(c));
}
var od = /* @__PURE__ */ new WeakMap();
function RS(l, i) {
  for (const s in { ...l, ...i })
    if (!(typeof l[s] == "function" && typeof i[s] == "function") && !fi(l[s], i[s]))
      return !0;
  return !1;
}
function zS(l, i, s, r) {
  const { instance: c } = l, [, d] = yt.useReducer((C) => C + 1, 0), h = c.part(i, s, !0), m = Co(
    l,
    (C) => ({
      handle: l,
      around: r,
      props: s,
      snapshot: zv(h, s, C),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: vd(h, s, C),
      present: pd(h, s, C),
      version: cs(c)
    }),
    r
  ), g = new Proxy(m.snapshot, {
    get(C, D) {
      return typeof D == "string" && m.read.add(D), C[D];
    }
  }), y = yt.useRef(m), x = zo.get(l);
  x && !x.handed && x.pending.add(y);
  const v = yt.useCallback(
    (C, D = !1) => {
      const B = y.current;
      Co(
        B.handle,
        (F) => {
          if (B.read.size) {
            const L = zv(
              h,
              B.props,
              F
            );
            for (const q of B.read)
              if (!mw(L[q], B.snapshot[q]))
                return B.snapshot = L, !0;
          }
          const N = pd(h, B.props, F);
          return N !== B.present ? !0 : cs(c) === B.version && !D ? !1 : (B.version = cs(c), N && !AS(
            vd(h, B.props, F),
            B.attrs,
            C ? void 0 : Ew(h)
          ));
        },
        B.around
      ) && d();
    },
    [c, h]
  );
  yt.useLayoutEffect(() => {
    const C = h.props !== s && RS(h.props, s);
    Aw(h, s), x?.pending.delete(y), h.el && !Gd(c) && qd.set(c, h.el), y.current = m, v(!0), C && od.get(c)?.forEach((D) => D());
  });
  const w = Tw(h, s);
  return yt.useLayoutEffect(() => {
    const C = () => v(!0, !0);
    let D = od.get(c);
    D || od.set(c, D = /* @__PURE__ */ new Set()), D.add(C);
    const B = zp(
      h,
      () => {
        ds?.pending.has(y) || v(!1);
      },
      y.current.props
    );
    return () => {
      D.delete(C), B();
    };
  }, [h, w, v]), g;
}
var rd = (l) => typeof l == "object" ? l.kind : l, Fv = (l, i) => {
  if (typeof l != "object")
    return;
  const [s, r = i] = l.from.split(".");
  return { slot: s, prop: r };
}, ls = (l) => l.replace(/(^|-)(\w)/g, (i, s, r) => r.toUpperCase());
function sd(l, i) {
  const s = {}, r = {};
  for (const c in l)
    (c in i ? s : r)[c] = l[c];
  return [s, r];
}
var Vv = /* @__PURE__ */ new WeakMap();
function Xd(l) {
  let i = Vv.get(l);
  return i || Vv.set(
    l,
    i = {
      context: yt.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), i;
}
function CS({
  handle: l,
  children: i
}) {
  const { context: s } = Xd(l.primitive), r = yt.useMemo(() => ({ handle: l, around: {} }), [l]);
  return /* @__PURE__ */ Mt.jsx(s.Provider, { value: r, children: i });
}
function bs(l, i, s, r = {}, c = "div") {
  const d = typeof l == "function" ? l : l.primitive, { context: h, provides: m, keyed: g } = Xd(d), y = yt.useContext(h), x = typeof l == "function" ? y?.handle : l;
  if (!x)
    throw new Error(
      `The ${d.name} ${i} part must be used inside its root.`
    );
  const { render: v, ...w } = r, C = yt.useMemo(
    () => ({ handle: x, around: {} }),
    [x]
  ), D = y?.handle === x ? y : C, B = g.has(i) ? { ...s, value: s.id } : s, Q = m.has(i) ? {
    handle: x,
    around: { ...D.around, [i]: B },
    shown: { ...D.shown, [i]: s }
  } : D, F = zS(
    x,
    i,
    s,
    Q.shown
  ), N = x.instance.part(i, s, !0);
  yt.useLayoutEffect(() => () => _p(N, Vp)(null), [N]);
  const L = Co(
    x,
    (H) => {
      if (!pd(N, s, H))
        return;
      const I = Ud(v), lt = yt.isValidElement(I) ? I.props.id : void 0, ut = lt === void 0 ? w : { ...w, id: lt };
      return Kp(N, s, ut, H);
    },
    Q.shown
  ), q = L ? Ld(c, L, v, F) : null;
  return Q === y ? q : /* @__PURE__ */ Mt.jsx(h.Provider, { value: Q, children: q });
}
function OS(l, i) {
  const s = Lp(l), { context: r, provides: c, keyed: d } = Xd(l);
  for (const [y, x] of Object.entries(s.slots))
    for (const v in x) {
      const w = Fv(x[v], v);
      w && c.add(w.slot), rd(x[v]) === "key" && d.add(y);
    }
  const h = ls(l.name ?? ""), m = {};
  function g(y) {
    const [x, v] = sd(y, s.options), w = Qp(
      l,
      x
    );
    return i.root ? bs(
      w,
      "root",
      ...sd(v, s.slots.root ?? {}),
      i.root
    ) : /* @__PURE__ */ Mt.jsx(CS, { handle: w, children: y.children });
  }
  g.displayName = h, m.Root = g;
  for (const [y, x] of Object.entries(i)) {
    if (y === "root")
      continue;
    const v = s.slots[y] ?? {}, w = Object.keys(v).filter((B) => rd(v[B]) === "id"), C = Object.keys(v).find((B) => rd(v[B]) === "key"), D = (B) => {
      const [Q, F] = sd(B, v);
      B.id !== void 0 && (F.id = B.id);
      for (const L of w) {
        const q = yt.useId();
        Q[L] ??= q;
      }
      const N = yt.useContext(r);
      C && (Q.id ??= N?.handle.api?.internal.keyOf(Q[C]));
      for (const L in v) {
        const q = v[L], H = Fv(q, L);
        if (!H || Q[L] !== void 0)
          continue;
        const I = N?.around[H.slot];
        if (!I && q.required)
          throw new Error(
            `<${D.displayName}> must be used inside <${h}${ls(H.slot)}>.`
          );
        Q[L] = I?.[H.prop];
      }
      return bs(
        l,
        y,
        Q,
        F,
        x
      );
    };
    D.displayName = h + ls(y), m[ls(y)] = D;
  }
  return m;
}
function _S({
  disabled: l,
  focusableWhenDisabled: i,
  type: s,
  pendingAnnouncement: r,
  debug: c,
  onClick: d,
  render: h,
  ...m
}) {
  const g = Qp(Pw, {
    disabled: l,
    focusableWhenDisabled: i,
    type: s,
    pendingAnnouncement: r,
    debug: c
  }), y = (x) => {
    g.api.internal.press(
      x.nativeEvent,
      (v) => d?.(x, v)
    ), x.nativeEvent.defaultPrevented && !x.isDefaultPrevented() && x.preventDefault();
  };
  return bs(
    g,
    "root",
    {},
    {
      ...m,
      render: (x, v) => Ld("button", { ...x, onClick: y }, h, v)
    },
    "button"
  );
}
const NS = {
  sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
  xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, DS = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
};
function cd({
  children: l,
  material: i = "clear",
  size: s = "md",
  icon: r,
  iconPosition: c = "end",
  tint: d,
  pull: h = !0,
  asChild: m = !1,
  tempo: g,
  className: y = "",
  type: x = "button",
  ...v
}) {
  const w = m ? `${yt.Children.only(l).props.className ?? ""} ${y}` : y, D = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(w) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${NS[s]} ${DS[i]}`, B = (Q) => /* @__PURE__ */ Mt.jsxs(Mt.Fragment, { children: [
    /* @__PURE__ */ Mt.jsx(ap, { material: i, tint: d, pull: h }),
    r && c === "start" && /* @__PURE__ */ Mt.jsx(os, { children: r }),
    /* @__PURE__ */ Mt.jsx(os, { children: Q }),
    r && c === "end" && /* @__PURE__ */ Mt.jsx(os, { children: r })
  ] });
  if (m) {
    const Q = yt.Children.only(l);
    return yt.cloneElement(
      Q,
      { ...v, "data-glass-host": "", "data-glass-tempo": g, className: `${D} ${Q.props.className ?? ""} ${y}` },
      B(Q.props.children)
    );
  }
  return /* @__PURE__ */ Mt.jsx(_S, { "data-glass-host": "", "data-glass-tempo": g, type: x, className: `${D} ${y}`, ...v, children: B(l) });
}
function Qv(l) {
  if (l !== null)
    return l === "indeterminate" ? "indeterminate" : l !== "false";
}
function BS(l) {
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
function US(l) {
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
function LS({
  store: l,
  element: i,
  options: s
}, r, c) {
  const d = () => {
    const y = i("root");
    return bv(y) ? y : i("input");
  }, h = () => {
    const y = i("root");
    return bv(y)?.form ?? i("input")?.form ?? c?.owner()?.formOwner();
  };
  function m(y, x) {
    const v = c?.owner();
    return c && v ? c.write(v, y, x) : r("checked", y, x);
  }
  function g(y, { reason: x = "imperative", event: v } = {}) {
    const w = l.get();
    if (ga(w) || w.readOnly)
      return !1;
    const C = m(y, { reason: x, event: v });
    return C && x !== "restore" && Mx(d()), C;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => l.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (y, x) => g(y, x),
    // An indeterminate checkbox becomes checked.
    toggle(y = {}) {
      return g(l.get().checked !== !0, y);
    },
    focus: () => i("root")?.focus(),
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
        c?.owner() || yx(s().checked, s().defaultChecked) || r("checked", l.get().initial, { reason: "reset" });
      },
      setFormDisabled(y) {
        l.set({ formDisabled: y });
      },
      root: () => i("root")
    }
  };
}
var Zv = (l) => l instanceof HTMLButtonElement, HS = (l) => ({
  checked: l.checked === !0,
  disabled: ga(l),
  readOnly: l.readOnly,
  required: l.required
}), Jp = (l) => ({
  ...Iw(l.checked),
  "data-disabled": ga(l) ? "" : void 0,
  "data-readonly": l.readOnly ? "" : void 0,
  "data-required": l.required ? "" : void 0
});
function kS(l, i, s) {
  return {
    // The control itself: a button in React and Vue, the custom element on the web.
    root: i({
      role: "checkbox",
      focus: "tab-stop",
      state: s,
      attrs: (r) => ({
        type: "button",
        "aria-checked": r.checked === "indeterminate" ? "mixed" : String(r.checked),
        "aria-readonly": r.readOnly ? "true" : void 0,
        "aria-required": r.required ? "true" : void 0,
        // Custom elements and fieldsets disable without the native attribute.
        "aria-disabled": ga(r) ? "true" : void 0,
        disabled: r.disabled ? "" : void 0,
        tabindex: ga(r) ? void 0 : "0",
        ...Jp(r)
      }),
      press: ({ api: r }, c) => {
        c?.preventDefault(), r.toggle({ reason: "press", event: c });
      },
      on: {
        keydown: (r, { api: c, el: d }) => {
          r.key === "Enter" ? (r.preventDefault(), r.repeat || Tx(c.form())) : r.key === " " && !Zv(d) && r.preventDefault();
        },
        keyup: (r, { api: c, el: d }) => {
          r.key === " " && !Zv(d) && c.toggle({ reason: "press", event: r });
        }
      },
      bind: (r, { api: c, store: d }) => _x(r, {
        value: () => d.get().checked === !0 && d.get().name !== void 0 ? d.get().value : null,
        state: () => String(d.get().checked),
        restore: c.internal.restore,
        valueMissing: () => d.get().required && d.get().checked !== !0,
        message: () => bx("checkbox"),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled,
        subscribe: d.subscribe
      })
    }),
    // React and Vue: the native input that takes part in the form.
    input: i({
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
        style: Rx
      }),
      bind: (r, { api: c, store: d }) => Ox(r, {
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
function jd(l) {
  const i = l.group?.();
  if (!i)
    return;
  const s = !!l.parent;
  return {
    checked: s ? i.parentChecked() : i.checked(l.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: s ? void 0 : l.name ?? i.name(),
    disabled: !!l.disabled || i.disabled(),
    readOnly: !!l.readOnly || i.readOnly(),
    form: l.form ?? i.form()
  };
}
function qS(l) {
  const i = jd(l);
  return i ? {
    ...i,
    required: !!l.required,
    value: l.value ?? "on"
  } : US(l);
}
function GS(l) {
  const { store: i, element: s, options: r } = l, c = Kw(l), d = () => r().group?.(), h = () => !!r().parent, m = LS(
    l,
    c,
    {
      owner: d,
      write(v, w, C) {
        const { reason: D, event: B } = C, Q = {
          reason: D === "press" ? "item-press" : D,
          event: B
        };
        return (h() ? v.setAll(
          w === !0 && !v.allEnabledChecked(),
          Q
        ) : v.setChild(i.get().value, w === !0, Q)) ? (c(
          "checked",
          h() ? v.parentChecked() : v.checked(i.get().value),
          C
        ), !0) : !1;
      }
    }
  );
  let g = !1;
  const y = (v, w) => w === !1 && v !== !1 && !!s("indicator");
  lw(
    l,
    ["exiting"],
    (v, w) => "checked" in v && v.checked !== w.checked ? { exiting: y(w.checked, v.checked) } : void 0
  );
  let x = i.get().checked;
  return i.subscribe(() => {
    const { checked: v } = i.get();
    if (v === x)
      return;
    const w = x;
    x = v, g = !0, i.set({ exiting: y(w, v) });
  }), {
    ...m,
    isChanged: () => g,
    internal: {
      ...m.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(v) {
        const w = d();
        if (!w)
          return () => {
          };
        const C = () => {
          const { name: q, disabled: H, readOnly: I, form: lt } = jd(r());
          i.set({
            checked: h() ? w.parentChecked() : w.checked(i.get().value),
            controls: h() && w.childIds() || void 0,
            name: q,
            disabled: H,
            readOnly: I,
            form: lt
          });
        }, D = w.subscribe(C);
        if (C(), h())
          return D;
        const B = () => w.register(i.get().value, v, () => ga(i.get()));
        let Q = B(), { value: F } = i.get(), N = ga(i.get());
        const L = i.subscribe(() => {
          const q = i.get();
          q.value !== F ? (F = q.value, Q(), Q = B()) : ga(q) !== N && w.internal.refreshChildren(), N = ga(q);
        });
        return () => {
          D(), L(), Q();
        };
      },
      finishExit() {
        i.set({ exiting: !1 });
      }
    }
  };
}
var XS = GS, Kv = (l) => ({
  ...HS(l),
  indeterminate: l.checked === "indeterminate"
}), jS = /* @__PURE__ */ Up({
  name: "checkbox",
  options: {
    checked: Qv,
    defaultChecked: Qv,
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
    const i = jd(l);
    return {
      ...BS(i ? { ...l, ...i } : l),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: qS,
  api: XS,
  slots: (l) => {
    const { root: i, input: s } = kS("checkbox", l, Kv);
    return {
      root: l({
        ...i,
        // A parent checkbox points at the checkboxes it controls.
        live: iS((r) => ({ "aria-controls": r.controls })),
        bind: (r, c) => {
          const d = c.api.internal.joinGroup(r), h = i.bind?.(r, c);
          return () => {
            h?.(), d();
          };
        }
      }),
      input: s,
      indicator: l({
        props: { keepMounted: "boolean" },
        present: (r, { props: c }) => !!c.keepMounted || r.checked !== !1 || r.exiting,
        state: Kv,
        attrs: (r) => Jp(r),
        bind(r, { api: c, store: d, props: h }) {
          let m, g = d.get().checked !== !1;
          g && c.isChanged() && (m = Bv(r));
          const y = d.subscribe(() => {
            const { checked: x, exiting: v } = d.get();
            r.toggleAttribute("data-checked", x === !0), r.toggleAttribute("data-unchecked", x === !1), r.toggleAttribute(
              "data-indeterminate",
              x === "indeterminate"
            ), x !== !1 !== g && (g = x !== !1, m?.(), m = void 0, g ? m = Bv(r) : (v || h.keepMounted) && (m = lS(r, () => {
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
}), Wp = jS, YS = yt.createContext(null), FS = () => () => {
}, VS = () => 0;
function QS(l) {
  return ZS(yt.useContext(YS));
}
function ZS(l, i) {
  const s = l ? () => cs(l.instance) : VS;
  return yt.useSyncExternalStore(
    l ? l.instance.subscribe : FS,
    s,
    s
  ), l ? {
    name: l.name,
    disabled: l.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (r) => {
      const c = r["aria-labelledby"], d = SS(
        l,
        "control",
        { id: r.id, describedBy: r["aria-describedby"] },
        {
          ...r,
          id: void 0,
          "aria-labelledby": Rp(c) ? void 0 : c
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
function KS(l, i) {
  const s = Ud(i), r = yt.isValidElement(s) ? s.props["aria-describedby"] : void 0;
  if (r === void 0 || !yt.isValidElement(s))
    return [l, s];
  const c = yt.cloneElement(s, {
    "aria-describedby": void 0
  });
  return [{ ...l, "aria-describedby": r }, c];
}
function JS(l, i, s, r) {
  return !l && !r ? s : (c, d) => {
    const [h, m] = l ? KS(c, s) : [c, s];
    return yt.createElement(
      yt.Fragment,
      null,
      Ld(i, l ? l.props(h) : h, m, d),
      r
    );
  };
}
var $p = OS(Wp, { root: "button", indicator: "span" }), WS = yt.createContext(null);
function $S() {
  return bs(Wp, "input", {}, {}, "input");
}
function PS({
  disabled: l,
  name: i,
  render: s,
  ...r
}) {
  const c = yt.useContext(WS), d = QS(), h = c ? null : d;
  return /* @__PURE__ */ Mt.jsx(
    $p.Root,
    {
      ...r,
      disabled: l || h?.disabled,
      name: i ?? h?.name,
      group: c ? bS(c, () => c.api) : void 0,
      render: JS(h, "button", s, /* @__PURE__ */ Mt.jsx($S, {}))
    }
  );
}
$p.Indicator;
function Jv(l, i, s, r, c, d) {
  const h = Math.max(0, Math.min(d, r / 2, c / 2));
  l.beginPath(), l.roundRect(i, s, Math.max(r, 0), Math.max(c, 0), h);
}
function IS(l, i) {
  return {
    ...l,
    refraction: l.refraction * i,
    restRefraction: l.restRefraction * i,
    bevelWidth: l.bevelWidth * i,
    shadowSoftness: l.shadowSoftness * i,
    shadowOffset: l.shadowOffset * i
  };
}
function Wv(l, i, s, r, c) {
  const d = l.x - i;
  if (r > 0.9995) {
    const m = l.v + s * d, g = Math.exp(-s * c);
    l.x = i + (d + m * c) * g, l.v = (l.v - s * m * c) * g;
  } else {
    const m = s * Math.sqrt(1 - r * r), g = (l.v + r * s * d) / m, y = Math.exp(-r * s * c), x = Math.cos(m * c), v = Math.sin(m * c), w = (d * x + g * v) * y;
    l.x = i + w, l.v = y * m * (g * x - d * v) - r * s * w;
  }
  const h = Math.abs(l.x - i) < 5e-4 * Math.max(1, Math.abs(i)) && Math.abs(l.v) < 5e-3;
  return h && (l.x = i, l.v = 0), !h;
}
const $v = { omega: 16, zeta: 0.6 }, Ha = (l, i, s) => l + (i - l) * s, Pp = (l) => Math.max(0, Math.min(1, l)), Ip = {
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
function tE(l, i, s, r, c = Ip) {
  const d = Math.max(-0.12, Math.min(1.15, l)), h = Pp(l), m = Ha(i.w / 2, s.w / 2, d), g = Ha(i.h / 2, s.h / 2, d), y = r * (1 - h), x = 1 - y;
  return {
    hx: m,
    hy: g,
    radius: Math.min(Ha(i.h / 2, c.cornerRadius, h), Math.min(m, g) - 1),
    bevel: Math.max(Ha(i.h * 0.42, c.bevelWidth, h), 2),
    refract: Ha(c.restRefraction, c.refraction, h) * Ha(0.06, 1, x),
    mag: c.magnification * h,
    disp: c.dispersion * x,
    blurCenter: Ha(c.blurCenter, c.frostBlur, y),
    blurEdge: Ha(c.blurEdge, c.frostBlur, y),
    frost: y,
    rim: c.rimIntensity * Ha(0.04, 1, x),
    caustic: c.causticStrength * x,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: c.innerShading * x,
    topRefl: c.topReflection * x,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: c.shadowOpacity * Ha(0.55, 1, h) * x,
    shadowSoftness: c.shadowSoftness * Ha(0.6, 1, h),
    shadowOffset: c.shadowOffset * Ha(0.5, 1, h)
  };
}
function eE(l) {
  const i = yt.useRef(null), s = yt.useRef(l);
  s.current = l;
  const r = yt.useRef(null);
  yt.useEffect(() => {
    const h = i.current;
    if (!h) return;
    let m = !1;
    return import("./runtime-DtUIsuGo.mjs").then(({ getGlassRuntime: g }) => g()).then((g) => g.createView(h, () => s.current)).then((g) => {
      m ? g.dispose() : r.current = g;
    }).catch((g) => console.warn("Liquid glass renderer unavailable", g)), () => {
      m = !0, r.current?.dispose(), r.current = null;
    };
  }, []), yt.useEffect(() => {
    r.current?.invalidate();
  });
  const c = yt.useCallback(() => r.current?.invalidate(), []), d = yt.useCallback(() => r.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: i, invalidate: c, stats: d };
}
function nE(l, i) {
  const [s, r] = yt.useState(l);
  return yt.useEffect(() => r(l), [l]), [s, (d) => {
    r(d), i?.(d);
  }];
}
const aE = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", lE = { sm: 18, md: 22, lg: 28 }, Ma = 100, Di = { x: 40, top: 40, bottom: 120 }, wu = 1.2, iE = 0.55;
function uE({
  box: l,
  radius: i,
  on: s,
  pressed: r,
  swell: c,
  color: d,
  drawMark: h
}) {
  const m = l / Ma, g = yt.useRef({ fill: { x: s ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), y = { width: (Ma + Di.x * 2) * m, height: (Ma + Di.top + Di.bottom) * m }, { canvasRef: x } = eE({
    ...y,
    unit: m,
    cursorLight: !0,
    step(w, C) {
      const D = g.current;
      if (C)
        return D.fill = { x: s ? 1 : 0, v: 0 }, D.press = { x: r() ? 1 : 0, v: 0 }, !1;
      const B = Wv(D.fill, s ? 1 : 0, 18, 1, w), Q = Wv(D.press, r() ? 1 : 0, $v.omega, $v.zeta, w);
      return B || Q;
    },
    draw(w, C, D) {
      const B = g.current, Q = Di.x * m, F = Di.top * m, N = i / Ma * l;
      Jv(w, Q, F, l, l, N), w.fillStyle = D.well, w.fill();
      const L = Pp(B.fill.x);
      L > 0 && (w.save(), w.globalAlpha = L, Jv(w, Q, F, l, l, N), w.fillStyle = d ?? D.accent, w.fill(), h(w, L, Q + l / 2, F + l / 2, l, D), w.restore());
      const q = IS(Ip, Ma * wu * c / 120), H = { ...q, restRefraction: q.refraction * iE, cornerRadius: i * wu * c }, I = tE(B.press.x, { w: Ma * wu, h: Ma * wu }, { w: Ma * wu * c, h: Ma * wu * c }, 0, H);
      return I.radius = i * (I.hy / (Ma / 2)), { ...I, x: Di.x + Ma / 2, y: Di.top + Ma / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ Mt.jsx(
    "canvas",
    {
      ref: x,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * m, top: -40 * m, ...y }
    }
  );
}
function oE({
  checked: l = !0,
  onChange: i,
  label: s = "Remember this device",
  description: r,
  theme: c,
  color: d,
  shape: h = "rounded",
  size: m = "md",
  disabled: g = !1,
  name: y,
  swell: x = 1.18
}) {
  const v = yt.useId(), [w, C] = nE(l, i), D = lE[m], B = yt.useRef(!1), Q = uE({
    box: D,
    radius: h === "circle" ? Ma / 2 : 30,
    on: w,
    pressed: () => B.current,
    swell: x,
    color: d,
    drawMark(F, N, L, q, H) {
      if (N <= 0.02) return;
      const I = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([Et, Nt]) => [L + Et * H, q + Nt * H]), lt = Math.hypot(I[1][0] - I[0][0], I[1][1] - I[0][1]), ut = Math.hypot(I[2][0] - I[1][0], I[2][1] - I[1][1]);
      F.save(), F.strokeStyle = "#ffffff", F.lineWidth = H * 0.13, F.lineCap = "round", F.lineJoin = "round", F.setLineDash([lt + ut, lt + ut]), F.lineDashOffset = (lt + ut) * (1 - N), F.beginPath(), F.moveTo(I[0][0], I[0][1]), F.lineTo(I[1][0], I[1][1]), F.lineTo(I[2][0], I[2][1]), F.stroke(), F.restore();
    }
  });
  return /* @__PURE__ */ Mt.jsxs("div", { "data-theme": c, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ Mt.jsx(
      PS,
      {
        id: v,
        checked: w,
        onCheckedChange: (F) => C(F === !0),
        disabled: g,
        name: y,
        onPointerDown: () => B.current = !0,
        onPointerUp: () => B.current = !1,
        onPointerLeave: () => B.current = !1,
        onPointerCancel: () => B.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${aE}`,
        style: { width: D, height: D, borderRadius: h === "circle" ? D / 2 : D * 0.3 },
        children: Q
      }
    ),
    s && /* @__PURE__ */ Mt.jsxs("label", { htmlFor: v, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: D }, children: [
      /* @__PURE__ */ Mt.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: s }),
      r && /* @__PURE__ */ Mt.jsx("span", { className: "text-[12px] text-neutral-500", children: r })
    ] })
  ] });
}
const Pv = document.getElementById("glass-hero-actions");
function rE() {
  const l = document.getElementById("about"), i = l?.querySelector("h2");
  l?.scrollIntoView({ behavior: "instant", block: "start" }), i?.focus({ preventScroll: !0 });
}
function sE() {
  return /* @__PURE__ */ Mt.jsx("div", { className: "portal-entry", children: /* @__PURE__ */ Mt.jsx(fx, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
  }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: rE }, children: "Explore the portfolio" }) });
}
Pv && Md.createRoot(Pv).render(/* @__PURE__ */ Mt.jsx(sE, {}));
const Ed = document.getElementById("glass-contact-topic");
function cE() {
  const [l, i] = yt.useState(!1);
  return yt.useEffect(() => {
    const s = Ed?.closest("form"), r = () => i(!1);
    return s?.addEventListener("reset", r), () => s?.removeEventListener("reset", r);
  }, []), /* @__PURE__ */ Mt.jsx(oE, { checked: l, onChange: i, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
Ed && Md.createRoot(Ed).render(/* @__PURE__ */ Mt.jsx(cE, {}));
document.querySelectorAll("[data-glass-controls]").forEach((l) => {
  const i = l.closest("[data-carousel]")?.getAttribute("aria-label") || "music";
  Md.createRoot(l).render(
    /* @__PURE__ */ Mt.jsxs(Mt.Fragment, { children: [
      /* @__PURE__ */ Mt.jsx(cd, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "previous", "aria-label": `Previous item in ${i}`, children: "‹" }),
      /* @__PURE__ */ Mt.jsx(cd, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "next", "aria-label": `Next item in ${i}`, children: "›" }),
      /* @__PURE__ */ Mt.jsx(cd, { material: "tinted", size: "md", className: "music-glass-button music-pause-button", "data-action": "toggle", "aria-label": `Pause ${i} rotation`, children: "Pause" })
    ] })
  );
});
export {
  Kf as H,
  cl as L,
  Wa as s
};
