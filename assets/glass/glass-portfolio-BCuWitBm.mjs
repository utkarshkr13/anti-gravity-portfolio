var Qf = { exports: {} }, yo = {};
var Pg;
function t2() {
  if (Pg) return yo;
  Pg = 1;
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
  return yo.Fragment = i, yo.jsx = s, yo.jsxs = s, yo;
}
var Ig;
function n2() {
  return Ig || (Ig = 1, Qf.exports = t2()), Qf.exports;
}
var me = n2(), Zf = { exports: {} }, We = {};
var ev;
function a2() {
  if (ev) return We;
  ev = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), i = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), g = /* @__PURE__ */ Symbol.for("react.suspense"), v = /* @__PURE__ */ Symbol.for("react.memo"), w = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), R = Symbol.iterator;
  function z(T) {
    return T === null || typeof T != "object" ? null : (T = R && T[R] || T["@@iterator"], typeof T == "function" ? T : null);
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
  }, F = Object.assign, G = {};
  function B(T, J, C) {
    this.props = T, this.context = J, this.refs = G, this.updater = C || O;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(T, J) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, J, "setState");
  }, B.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function U() {
  }
  U.prototype = B.prototype;
  function q(T, J, C) {
    this.props = T, this.context = J, this.refs = G, this.updater = C || O;
  }
  var L = q.prototype = new U();
  L.constructor = q, F(L, B.prototype), L.isPureReactComponent = !0;
  var I = Array.isArray;
  function le() {
  }
  var ie = { H: null, A: null, T: null, S: null }, we = Object.prototype.hasOwnProperty;
  function Oe(T, J, C) {
    var se = C.ref;
    return {
      $$typeof: l,
      type: T,
      key: J,
      ref: se !== void 0 ? se : null,
      props: C
    };
  }
  function Be(T, J) {
    return Oe(T.type, J, T.props);
  }
  function ee(T) {
    return typeof T == "object" && T !== null && T.$$typeof === l;
  }
  function K(T) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(C) {
      return J[C];
    });
  }
  var fe = /\/+/g;
  function oe(T, J) {
    return typeof T == "object" && T !== null && T.key != null ? K("" + T.key) : J.toString(36);
  }
  function V(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(le, le) : (T.status = "pending", T.then(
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
  function W(T, J, C, se, Se) {
    var Ae = typeof T;
    (Ae === "undefined" || Ae === "boolean") && (T = null);
    var Le = !1;
    if (T === null) Le = !0;
    else
      switch (Ae) {
        case "bigint":
        case "string":
        case "number":
          Le = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case l:
            case i:
              Le = !0;
              break;
            case w:
              return Le = T._init, W(
                Le(T._payload),
                J,
                C,
                se,
                Se
              );
          }
      }
    if (Le)
      return Se = Se(T), Le = se === "" ? "." + oe(T, 0) : se, I(Se) ? (C = "", Le != null && (C = Le.replace(fe, "$&/") + "/"), W(Se, J, C, "", function(Mt) {
        return Mt;
      })) : Se != null && (ee(Se) && (Se = Be(
        Se,
        C + (Se.key == null || T && T.key === Se.key ? "" : ("" + Se.key).replace(
          fe,
          "$&/"
        ) + "/") + Le
      )), J.push(Se)), 1;
    Le = 0;
    var ue = se === "" ? "." : se + ":";
    if (I(T))
      for (var Te = 0; Te < T.length; Te++)
        se = T[Te], Ae = ue + oe(se, Te), Le += W(
          se,
          J,
          C,
          Ae,
          Se
        );
    else if (Te = z(T), typeof Te == "function")
      for (T = Te.call(T), Te = 0; !(se = T.next()).done; )
        se = se.value, Ae = ue + oe(se, Te++), Le += W(
          se,
          J,
          C,
          Ae,
          Se
        );
    else if (Ae === "object") {
      if (typeof T.then == "function")
        return W(
          V(T),
          J,
          C,
          se,
          Se
        );
      throw J = String(T), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Le;
  }
  function te(T, J, C) {
    if (T == null) return T;
    var se = [], Se = 0;
    return W(T, se, "", "", function(Ae) {
      return J.call(C, Ae, Se++);
    }), se;
  }
  function de(T) {
    if (T._status === -1) {
      var J = T._result, C = J();
      C.then(
        function(se) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = se, C.status === void 0 && (C.status = "fulfilled", C.value = se));
        },
        function(se) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = se, C.status === void 0 && (C.status = "rejected", C.reason = se));
        }
      ), T._status === -1 && (T._status = 0, T._result = C);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var _e = typeof reportError == "function" ? reportError : function(T) {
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
  function Pe(T) {
    var J = ie.T, C = {};
    C.types = J !== null ? J.types : null, ie.T = C;
    try {
      var se = T(), Se = ie.S;
      Se !== null && Se(C, se), typeof se == "object" && se !== null && typeof se.then == "function" && se.then(le, _e);
    } catch (Ae) {
      _e(Ae);
    } finally {
      J !== null && C.types !== null && (J.types = C.types), ie.T = J;
    }
  }
  function Je(T) {
    var J = ie.T;
    if (J !== null) {
      var C = J.types;
      C === null ? J.types = [T] : C.indexOf(T) === -1 && C.push(T);
    } else Pe(Je.bind(null, T));
  }
  var ve = {
    map: te,
    forEach: function(T, J, C) {
      te(
        T,
        function() {
          J.apply(this, arguments);
        },
        C
      );
    },
    count: function(T) {
      var J = 0;
      return te(T, function() {
        J++;
      }), J;
    },
    toArray: function(T) {
      return te(T, function(J) {
        return J;
      }) || [];
    },
    only: function(T) {
      if (!ee(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return We.Activity = p, We.Children = ve, We.Component = B, We.Fragment = s, We.Profiler = c, We.PureComponent = q, We.StrictMode = r, We.Suspense = g, We.ViewTransition = x, We.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ie, We.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return ie.H.useMemoCache(T);
    }
  }, We.addTransitionType = Je, We.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, We.cacheSignal = function() {
    return null;
  }, We.cloneElement = function(T, J, C) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var se = F({}, T.props), Se = T.key;
    if (J != null)
      for (Ae in J.key !== void 0 && (Se = "" + J.key), J)
        !we.call(J, Ae) || Ae === "key" || Ae === "__self" || Ae === "__source" || Ae === "ref" && J.ref === void 0 || (se[Ae] = J[Ae]);
    var Ae = arguments.length - 2;
    if (Ae === 1) se.children = C;
    else if (1 < Ae) {
      for (var Le = Array(Ae), ue = 0; ue < Ae; ue++)
        Le[ue] = arguments[ue + 2];
      se.children = Le;
    }
    return Oe(T.type, Se, se);
  }, We.createContext = function(T) {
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
  }, We.createElement = function(T, J, C) {
    var se, Se = {}, Ae = null;
    if (J != null)
      for (se in J.key !== void 0 && (Ae = "" + J.key), J)
        we.call(J, se) && se !== "key" && se !== "__self" && se !== "__source" && (Se[se] = J[se]);
    var Le = arguments.length - 2;
    if (Le === 1) Se.children = C;
    else if (1 < Le) {
      for (var ue = Array(Le), Te = 0; Te < Le; Te++)
        ue[Te] = arguments[Te + 2];
      Se.children = ue;
    }
    if (T && T.defaultProps)
      for (se in Le = T.defaultProps, Le)
        Se[se] === void 0 && (Se[se] = Le[se]);
    return Oe(T, Ae, Se);
  }, We.createRef = function() {
    return { current: null };
  }, We.forwardRef = function(T) {
    return { $$typeof: m, render: T };
  }, We.isValidElement = ee, We.lazy = function(T) {
    return {
      $$typeof: w,
      _payload: { _status: -1, _result: T },
      _init: de
    };
  }, We.memo = function(T, J) {
    return {
      $$typeof: v,
      type: T,
      compare: J === void 0 ? null : J
    };
  }, We.startTransition = Pe, We.unstable_useCacheRefresh = function() {
    return ie.H.useCacheRefresh();
  }, We.use = function(T) {
    return ie.H.use(T);
  }, We.useActionState = function(T, J, C) {
    return ie.H.useActionState(T, J, C);
  }, We.useCallback = function(T, J) {
    return ie.H.useCallback(T, J);
  }, We.useContext = function(T) {
    return ie.H.useContext(T);
  }, We.useDebugValue = function() {
  }, We.useDeferredValue = function(T, J) {
    return ie.H.useDeferredValue(T, J);
  }, We.useEffect = function(T, J) {
    return ie.H.useEffect(T, J);
  }, We.useEffectEvent = function(T) {
    return ie.H.useEffectEvent(T);
  }, We.useId = function() {
    return ie.H.useId();
  }, We.useImperativeHandle = function(T, J, C) {
    return ie.H.useImperativeHandle(T, J, C);
  }, We.useInsertionEffect = function(T, J) {
    return ie.H.useInsertionEffect(T, J);
  }, We.useLayoutEffect = function(T, J) {
    return ie.H.useLayoutEffect(T, J);
  }, We.useMemo = function(T, J) {
    return ie.H.useMemo(T, J);
  }, We.useOptimistic = function(T, J) {
    return ie.H.useOptimistic(T, J);
  }, We.useReducer = function(T, J, C) {
    return ie.H.useReducer(T, J, C);
  }, We.useRef = function(T) {
    return ie.H.useRef(T);
  }, We.useState = function(T) {
    return ie.H.useState(T);
  }, We.useSyncExternalStore = function(T, J, C) {
    return ie.H.useSyncExternalStore(
      T,
      J,
      C
    );
  }, We.useTransition = function() {
    return ie.H.useTransition();
  }, We.version = "19.3.1", We;
}
var tv;
function Ud() {
  return tv || (tv = 1, Zf.exports = a2()), Zf.exports;
}
var ye = Ud(), Kf = { exports: {} }, bo = {}, Jf = { exports: {} }, Wf = {};
var nv;
function l2() {
  return nv || (nv = 1, (function(l) {
    function i(V, W) {
      var te = V.length;
      V.push(W);
      e: for (; 0 < te; ) {
        var de = te - 1 >>> 1, _e = V[de];
        if (0 < c(_e, W))
          V[de] = W, V[te] = _e, te = de;
        else break e;
      }
    }
    function s(V) {
      return V.length === 0 ? null : V[0];
    }
    function r(V) {
      if (V.length === 0) return null;
      var W = V[0], te = V.pop();
      if (te !== W) {
        V[0] = te;
        e: for (var de = 0, _e = V.length, Pe = _e >>> 1; de < Pe; ) {
          var Je = 2 * (de + 1) - 1, ve = V[Je], T = Je + 1, J = V[T];
          if (0 > c(ve, te))
            T < _e && 0 > c(J, ve) ? (V[de] = J, V[T] = te, de = T) : (V[de] = ve, V[Je] = te, de = Je);
          else if (T < _e && 0 > c(J, te))
            V[de] = J, V[T] = te, de = T;
          else break e;
        }
      }
      return W;
    }
    function c(V, W) {
      var te = V.sortIndex - W.sortIndex;
      return te !== 0 ? te : V.id - W.id;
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
    var g = [], v = [], w = 1, p = null, x = 3, R = !1, z = !1, O = !1, F = !1, G = typeof setTimeout == "function" ? setTimeout : null, B = typeof clearTimeout == "function" ? clearTimeout : null, U = typeof setImmediate < "u" ? setImmediate : null;
    function q(V) {
      for (var W = s(v); W !== null; ) {
        if (W.callback === null) r(v);
        else if (W.startTime <= V)
          r(v), W.sortIndex = W.expirationTime, i(g, W);
        else break;
        W = s(v);
      }
    }
    function L(V) {
      if (O = !1, q(V), !z)
        if (s(g) !== null)
          z = !0, I || (I = !0, ee());
        else {
          var W = s(v);
          W !== null && oe(L, W.startTime - V);
        }
    }
    var I = !1, le = -1, ie = 5, we = -1;
    function Oe() {
      return F ? !0 : !(l.unstable_now() - we < ie);
    }
    function Be() {
      if (F = !1, I) {
        var V = l.unstable_now();
        we = V;
        var W = !0;
        try {
          e: {
            z = !1, O && (O = !1, B(le), le = -1), R = !0;
            var te = x;
            try {
              t: {
                for (q(V), p = s(g); p !== null && !(p.expirationTime > V && Oe()); ) {
                  var de = p.callback;
                  if (typeof de == "function") {
                    p.callback = null, x = p.priorityLevel;
                    var _e = de(
                      p.expirationTime <= V
                    );
                    if (V = l.unstable_now(), typeof _e == "function") {
                      p.callback = _e, q(V), W = !0;
                      break t;
                    }
                    p === s(g) && r(g), q(V);
                  } else r(g);
                  p = s(g);
                }
                if (p !== null) W = !0;
                else {
                  var Pe = s(v);
                  Pe !== null && oe(
                    L,
                    Pe.startTime - V
                  ), W = !1;
                }
              }
              break e;
            } finally {
              p = null, x = te, R = !1;
            }
            W = void 0;
          }
        } finally {
          W ? ee() : I = !1;
        }
      }
    }
    var ee;
    if (typeof U == "function")
      ee = function() {
        U(Be);
      };
    else if (typeof MessageChannel < "u") {
      var K = new MessageChannel(), fe = K.port2;
      K.port1.onmessage = Be, ee = function() {
        fe.postMessage(null);
      };
    } else
      ee = function() {
        G(Be, 0);
      };
    function oe(V, W) {
      le = G(function() {
        V(l.unstable_now());
      }, W);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(V) {
      V.callback = null;
    }, l.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ie = 0 < V ? Math.floor(1e3 / V) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, l.unstable_next = function(V) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = x;
      }
      var te = x;
      x = W;
      try {
        return V();
      } finally {
        x = te;
      }
    }, l.unstable_requestPaint = function() {
      F = !0;
    }, l.unstable_runWithPriority = function(V, W) {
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
      var te = x;
      x = V;
      try {
        return W();
      } finally {
        x = te;
      }
    }, l.unstable_scheduleCallback = function(V, W, te) {
      var de = l.unstable_now();
      switch (typeof te == "object" && te !== null ? (te = te.delay, te = typeof te == "number" && 0 < te ? de + te : de) : te = de, V) {
        case 1:
          var _e = -1;
          break;
        case 2:
          _e = 250;
          break;
        case 5:
          _e = 1073741823;
          break;
        case 4:
          _e = 1e4;
          break;
        default:
          _e = 5e3;
      }
      return _e = te + _e, V = {
        id: w++,
        callback: W,
        priorityLevel: V,
        startTime: te,
        expirationTime: _e,
        sortIndex: -1
      }, te > de ? (V.sortIndex = te, i(v, V), s(g) === null && V === s(v) && (O ? (B(le), le = -1) : O = !0, oe(L, te - de))) : (V.sortIndex = _e, i(g, V), z || R || (z = !0, I || (I = !0, ee()))), V;
    }, l.unstable_shouldYield = Oe, l.unstable_wrapCallback = function(V) {
      var W = x;
      return function() {
        var te = x;
        x = W;
        try {
          return V.apply(this, arguments);
        } finally {
          x = te;
        }
      };
    };
  })(Wf)), Wf;
}
var av;
function i2() {
  return av || (av = 1, Jf.exports = l2()), Jf.exports;
}
var $f = { exports: {} }, Zn = {};
var lv;
function u2() {
  if (lv) return Zn;
  lv = 1;
  var l = Ud();
  function i(w) {
    var p = "https://react.dev/errors/" + w;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        p += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + w + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  function m(w, p, x) {
    var R = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: R == null ? null : R === h ? h : "" + R,
      children: w,
      containerInfo: p,
      implementation: x
    };
  }
  var g = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function v(w, p) {
    if (w === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return Zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, Zn.browser = function(w) {
    return { $$typeof: d, _reason: w };
  }, Zn.createPortal = function(w, p) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(i(299));
    return m(w, p, null, x);
  }, Zn.flushSync = function(w) {
    var p = g.T, x = r.p;
    try {
      if (g.T = null, r.p = 2, w) return w();
    } finally {
      g.T = p, r.p = x, r.d.f();
    }
  }, Zn.preconnect = function(w, p) {
    typeof w == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(w, p));
  }, Zn.prefetchDNS = function(w) {
    typeof w == "string" && r.d.D(w);
  }, Zn.preinit = function(w, p) {
    if (typeof w == "string" && p && typeof p.as == "string") {
      var x = p.as, R = v(x, p.crossOrigin), z = typeof p.integrity == "string" ? p.integrity : void 0, O = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      x === "style" ? r.d.S(
        w,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: R,
          integrity: z,
          fetchPriority: O
        }
      ) : x === "script" && r.d.X(w, {
        crossOrigin: R,
        integrity: z,
        fetchPriority: O,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, Zn.preinitModule = function(w, p) {
    if (typeof w == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var x = v(
            p.as,
            p.crossOrigin
          );
          r.d.M(w, {
            crossOrigin: x,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && r.d.M(w);
  }, Zn.preload = function(w, p) {
    if (typeof w == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var x = p.as, R = v(x, p.crossOrigin);
      r.d.L(w, x, {
        crossOrigin: R,
        integrity: typeof p.integrity == "string" ? p.integrity : void 0,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0,
        type: typeof p.type == "string" ? p.type : void 0,
        fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
        referrerPolicy: typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
        imageSrcSet: typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
        imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
        media: typeof p.media == "string" ? p.media : void 0
      });
    }
  }, Zn.preloadModule = function(w, p) {
    if (typeof w == "string")
      if (p) {
        var x = v(p.as, p.crossOrigin);
        r.d.m(w, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: x,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else r.d.m(w);
  }, Zn.requestFormReset = function(w) {
    r.d.r(w);
  }, Zn.unstable_batchedUpdates = function(w, p) {
    return w(p);
  }, Zn.useFormState = function(w, p, x) {
    return g.H.useFormState(w, p, x);
  }, Zn.useFormStatus = function() {
    return g.H.useHostTransitionStatus();
  }, Zn.version = "19.3.1", Zn;
}
var iv;
function xp() {
  if (iv) return $f.exports;
  iv = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), $f.exports = u2(), $f.exports;
}
var uv;
function o2() {
  if (uv) return bo;
  uv = 1;
  var l = i2(), i = Ud(), s = xp();
  function r(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function c(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function d(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function h(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function g(e) {
    if (d(e) !== e)
      throw Error(r(188));
  }
  function v(e) {
    var t = e.alternate;
    if (!t) {
      if (t = d(e), t === null) throw Error(r(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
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
          if (o === n) return g(u), e;
          if (o === a) return g(u), t;
          o = o.sibling;
        }
        throw Error(r(188));
      }
      if (n.return !== a.return) n = u, a = o;
      else {
        for (var f = !1, y = u.child; y; ) {
          if (y === n) {
            f = !0, n = u, a = o;
            break;
          }
          if (y === a) {
            f = !0, a = u, n = o;
            break;
          }
          y = y.sibling;
        }
        if (!f) {
          for (y = o.child; y; ) {
            if (y === n) {
              f = !0, n = o, a = u;
              break;
            }
            if (y === a) {
              f = !0, a = o, n = u;
              break;
            }
            y = y.sibling;
          }
          if (!f) throw Error(r(189));
        }
      }
      if (n.alternate !== a) throw Error(r(190));
    }
    if (n.tag !== 3) throw Error(r(188));
    return n.stateNode.current === n ? e : t;
  }
  function w(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = w(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function p(e, t, n, a, u, o) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, u, o) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && p(
        e.child,
        t,
        n,
        a,
        u,
        o
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function x(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function R(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function z(e) {
    var t = [null, null], n = x(e);
    return n === null || O(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function O(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && O(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function F(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(r(559));
    }
  }
  var G = null, B = null;
  function U(e, t, n) {
    return e === n ? !0 : e === t ? (G = e, !0) : !1;
  }
  function q(e, t, n) {
    return e === n ? (B = e, !1) : e === t ? (B !== null && (G = e), !0) : !1;
  }
  function L(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function I(e, t, n) {
    for (var a = 0, u = e; u; u = n(u)) a++;
    u = 0;
    for (var o = t; o; o = n(o)) u++;
    for (; 0 < a - u; ) e = n(e), a--;
    for (; 0 < u - a; ) t = n(t), u--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var le = Object.assign, ie = /* @__PURE__ */ Symbol.for("react.element"), we = /* @__PURE__ */ Symbol.for("react.transitional.element"), Oe = /* @__PURE__ */ Symbol.for("react.portal"), Be = /* @__PURE__ */ Symbol.for("react.fragment"), ee = /* @__PURE__ */ Symbol.for("react.strict_mode"), K = /* @__PURE__ */ Symbol.for("react.profiler"), fe = /* @__PURE__ */ Symbol.for("react.consumer"), oe = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), te = /* @__PURE__ */ Symbol.for("react.suspense_list"), de = /* @__PURE__ */ Symbol.for("react.memo"), _e = /* @__PURE__ */ Symbol.for("react.lazy"), Pe = /* @__PURE__ */ Symbol.for("react.activity"), Je = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), ve = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), T = /* @__PURE__ */ Symbol.for("react.view_transition"), J = /* @__PURE__ */ Symbol.for("react.recoverable"), C = Symbol.iterator;
  function se(e) {
    return e === null || typeof e != "object" ? null : (e = C && e[C] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Se = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Ae(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Se ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Be:
        return "Fragment";
      case K:
        return "Profiler";
      case ee:
        return "StrictMode";
      case W:
        return "Suspense";
      case te:
        return "SuspenseList";
      case Pe:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Oe:
          return "Portal";
        case oe:
          return e.displayName || "Context";
        case fe:
          return (e._context.displayName || "Context") + ".Consumer";
        case V:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case de:
          return t = e.displayName || null, t !== null ? t : Ae(e.type) || "Memo";
        case _e:
          t = e._payload, e = e._init;
          try {
            return Ae(e(t));
          } catch {
          }
      }
    return null;
  }
  var Le = Array.isArray, ue = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Te = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Mt = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, re = [], xn = -1;
  function gt(e) {
    return { current: e };
  }
  function ht(e) {
    0 > xn || (e.current = re[xn], re[xn] = null, xn--);
  }
  function Re(e, t) {
    xn++, re[xn] = e.current, e.current = t;
  }
  var Ze = gt(null), nt = gt(null), pt = gt(null), Ft = gt(null);
  function Ln(e, t) {
    switch (Re(pt, t), Re(nt, e), Re(Ze, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? og(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = og(t), e = rg(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    ht(Ze), Re(Ze, e);
  }
  function Vt() {
    ht(Ze), ht(nt), ht(pt);
  }
  function Nn(e) {
    var t = e.memoizedState;
    t !== null && (vu._currentValue = t.memoizedState, Re(Ft, e)), t = Ze.current;
    var n = rg(t, e.type);
    t !== n && (Re(nt, e), Re(Ze, n));
  }
  function cn(e) {
    nt.current === e && (ht(Ze), ht(nt)), Ft.current === e && (ht(Ft), vu._currentValue = Mt);
  }
  var fn, Ot;
  function Lt(e) {
    if (fn === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        fn = t && t[1] || "", Ot = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + fn + e + Ot;
  }
  var Wt = !1;
  function mn(e, t) {
    if (!e || Wt) return "";
    Wt = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var P = function() {
                throw Error();
              };
              if (Object.defineProperty(P.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(P, []);
                } catch (be) {
                  var _ = be;
                }
                Reflect.construct(e, [], P);
              } else {
                try {
                  P.call();
                } catch (be) {
                  _ = be;
                }
                P = !1;
                try {
                  var H = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), P = !0, new e();
                } finally {
                  P && (H !== void 0 ? Object.defineProperty(e.prototype, "props", H) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (be) {
                _ = be;
              }
              (P = e()) && typeof P.catch == "function" && P.catch(function() {
              });
            }
          } catch (be) {
            if (be && _ && typeof be.stack == "string")
              return [be.stack, _.stack];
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
      var o = a.DetermineComponentFrameRoot(), f = o[0], y = o[1];
      if (f && y) {
        var E = f.split(`
`), D = y.split(`
`);
        for (u = a = 0; a < E.length && !E[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; u < D.length && !D[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (a === E.length || u === D.length)
          for (a = E.length - 1, u = D.length - 1; 1 <= a && 0 <= u && E[a] !== D[u]; )
            u--;
        for (; 1 <= a && 0 <= u; a--, u--)
          if (E[a] !== D[u]) {
            if (a !== 1 || u !== 1)
              do
                if (a--, u--, 0 > u || E[a] !== D[u]) {
                  var j = `
` + E[a].replace(" at new ", " at ");
                  return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
                }
              while (1 <= a && 0 <= u);
            break;
          }
      }
    } finally {
      Wt = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Lt(n) : "";
  }
  function Tn(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Lt(e.type);
      case 16:
        return Lt("Lazy");
      case 13:
        return e.child !== t && t !== null ? Lt("Suspense Fallback") : Lt("Suspense");
      case 19:
        return Lt("SuspenseList");
      case 0:
      case 15:
        return mn(e.type, !1);
      case 11:
        return mn(e.type.render, !1);
      case 1:
        return mn(e.type, !0);
      case 31:
        return Lt("Activity");
      case 30:
        return Lt("ViewTransition");
      default:
        return "";
    }
  }
  function gn(e) {
    try {
      var t = "", n = null;
      do
        t += Tn(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var sa = Object.prototype.hasOwnProperty, ea = l.unstable_scheduleCallback, ta = l.unstable_cancelCallback, Aa = l.unstable_shouldYield, ae = l.unstable_requestPaint, ze = l.unstable_now, Ne = l.unstable_getCurrentPriorityLevel, at = l.unstable_ImmediatePriority, wt = l.unstable_UserBlockingPriority, ut = l.unstable_NormalPriority, $e = l.unstable_LowPriority, Xe = l.unstable_IdlePriority, je = l.log, _t = l.unstable_setDisableYieldValue, $t = null, Pt = null;
  function Dn(e) {
    if (typeof je == "function" && _t(e), Pt && typeof Pt.setStrictMode == "function")
      try {
        Pt.setStrictMode($t, e);
      } catch {
      }
  }
  var Fe = Math.clz32 ? Math.clz32 : en, Mn = Math.log, It = Math.LN2;
  function en(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Mn(e) / It | 0) | 0;
  }
  var tn = 256, An = 262144, kn = 4194304;
  function Bn(e) {
    var t = e & 42;
    if (t !== 0) return t;
    switch (e & -e) {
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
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
        return e;
    }
  }
  function na(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var u = 0, o = e.suspendedLanes, f = e.pingedLanes;
    e = e.warmLanes;
    var y = a & 134217727;
    return y !== 0 ? (a = y & ~o, a !== 0 ? u = Bn(a) : (f &= y, f !== 0 ? u = Bn(f) : n || (n = y & ~e, n !== 0 && (u = Bn(n))))) : (y = a & ~o, y !== 0 ? u = Bn(y) : f !== 0 ? u = Bn(f) : n || (n = a & ~e, n !== 0 && (u = Bn(n)))), u === 0 ? 0 : t !== 0 && t !== u && (t & o) === 0 && (o = u & -u, n = t & -t, o >= n || o === 32 && (n & 4194048) !== 0) ? t : u;
  }
  function wn(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Ra(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Fe(n), u = 1 << a;
        t |= e[a], n &= ~u;
      }
    return t;
  }
  function aa(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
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
        return t + 5e3;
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
    var e = kn;
    return kn <<= 1, (kn & 62914560) === 0 && (kn = 4194304), e;
  }
  function Rn(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function vn(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function ml(e, t, n, a, u, o) {
    var f = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var y = e.entanglements, E = e.expirationTimes, D = e.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var j = 31 - Fe(n), P = 1 << j;
      y[j] = 0, E[j] = -1;
      var _ = D[j];
      if (_ !== null)
        for (D[j] = null, j = 0; j < _.length; j++) {
          var H = _[j];
          H !== null && (H.lane &= -536870913);
        }
      n &= ~P;
    }
    a !== 0 && st(e, a, 0), o !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= o & ~(f & ~t));
  }
  function st(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Fe(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function dn(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Fe(n), u = 1 << a;
      u & t | e[a] & t && (e[a] |= t), n &= ~u;
    }
  }
  function Dl(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : Pa(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function Pa(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Bl(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function gl() {
    var e = Te.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Vg(e.type));
  }
  function vl(e, t) {
    var n = Te.p;
    try {
      return Te.p = e, t();
    } finally {
      Te.p = n;
    }
  }
  var Xn = Math.random().toString(36).slice(2), b = "__reactFiber$" + Xn, S = "__reactProps$" + Xn, Y = "__reactContainer$" + Xn, Q = "__reactEvents$" + Xn, M = "__reactListeners$" + Xn, X = "__reactHandles$" + Xn, Z = "__reactResources$" + Xn, ne = "__reactMarker$" + Xn, he = "__reactLoad$" + Xn;
  function ce(e) {
    delete e[b], delete e[S], delete e[M], delete e[X];
  }
  function ge(e) {
    var t;
    if (t = e[b]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Y] || n[b]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Mg(e); e !== null; ) {
            if (n = e[b]) return n;
            e = Mg(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function De(e) {
    if (e = e[b] || e[Y]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function Ee(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(r(33));
  }
  function ke(e) {
    var t = e[Z];
    return t || (t = e[Z] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Ve(e) {
    e[ne] = !0;
  }
  function kt(e) {
    e[he] = void 0;
  }
  var Ue = /* @__PURE__ */ new Set(), nn = {};
  function Et(e, t) {
    Qt(e, t), Qt(e + "Capture", t);
  }
  function Qt(e, t) {
    for (nn[e] = t, e = 0; e < t.length; e++)
      Ue.add(t[e]);
  }
  var an = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), lt = {}, Gt = {};
  function qe(e) {
    return sa.call(Gt, e) ? !0 : sa.call(lt, e) ? !1 : an.test(e) ? Gt[e] = !0 : (lt[e] = !0, !1);
  }
  var Ge = !1;
  function Sn() {
    var e = Ge;
    return Ge = !1, e;
  }
  function Ht(e, t, n) {
    if (qe(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function pn(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function Ye(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function At(e) {
    switch (typeof e) {
      case "bigint":
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ln(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Ke(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var u = a.get, o = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(f) {
          n = "" + f, o.call(this, f);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(f) {
          n = "" + f;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Zt(e) {
    if (!e._valueTracker) {
      var t = ln(e) ? "checked" : "value";
      e._valueTracker = Ke(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Ie(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = ln(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var Nt = /[\n"\\]/g;
  function dt(e) {
    return e.replace(
      Nt,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function yt(e, t, n, a, u, o, f, y) {
    e.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? e.type = f : e.removeAttribute("type"), t != null ? f === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + At(t)) : e.value !== "" + At(t) && (e.value = "" + At(t)) : f !== "submit" && f !== "reset" || e.removeAttribute("value"), t != null ? f === "number" && e.value == t ? pl(e, At(e.value)) : pl(e, At(t)) : n != null ? pl(e, At(n)) : a != null && e.removeAttribute("value"), u == null && o != null && (e.defaultChecked = !!o), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? e.name = "" + At(y) : e.removeAttribute("name");
  }
  function Kt(e, t, n, a, u, o, f, y) {
    if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.type = o), t != null || n != null) {
      if (!(o !== "submit" && o !== "reset" || t != null)) {
        Zt(e);
        return;
      }
      n = n != null ? "" + At(n) : "", t = t != null ? "" + At(t) : n, y || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? u, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = y ? e.checked : !!a, e.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.name = f), Zt(e);
  }
  function pl(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function Kn(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < n.length; u++)
        t["$" + n[u]] = !0;
      for (n = 0; n < e.length; n++)
        u = t.hasOwnProperty("$" + e[n].value), e[n].selected !== u && (e[n].selected = u), u && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + At(n), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === n) {
          e[u].selected = !0, a && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ga(e, t, n) {
    if (t != null && (t = "" + At(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + At(n) : "";
  }
  function Ia(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(r(92));
        if (Le(a)) {
          if (1 < a.length) throw Error(r(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = At(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Zt(e);
  }
  function Xa(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Jn = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function bt(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Jn.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function va(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(r(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ge = !0);
      for (var u in t)
        a = t[u], t.hasOwnProperty(u) && n[u] !== a && (bt(e, u, a), Ge = !0);
    } else
      for (var o in t)
        t.hasOwnProperty(o) && bt(e, o, t[o]);
  }
  function Ca(e) {
    if (e.indexOf("-") === -1) return !1;
    switch (e) {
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
  function un(e) {
    return yl.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function vt() {
  }
  var ja = null;
  function Ya(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var on = null, pe = null;
  function Jt(e) {
    var t = De(e);
    if (t && (e = t.stateNode)) {
      var n = e[S] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (yt(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + dt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var u = a[S] || null;
                if (!u) throw Error(r(90));
                yt(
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
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && Ie(a);
          }
          break e;
        case "textarea":
          Ga(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && Kn(e, !!n.multiple, t, !1);
      }
    }
  }
  var Dt = !1;
  function Bt(e, t, n) {
    if (Dt) return e(t, n);
    Dt = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (Dt = !1, (on !== null || pe !== null) && (Dr(), on && (t = on, e = pe, pe = on = null, Jt(t), e)))
        for (t = 0; t < e.length; t++) Jt(e[t]);
    }
  }
  function la(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[S] || null;
    if (a === null) return null;
    n = a[t];
    e: switch (t) {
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        r(231, t, typeof n)
      );
    return n;
  }
  var Xt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Ul = !1;
  if (Xt)
    try {
      var Ou = {};
      Object.defineProperty(Ou, "passive", {
        get: function() {
          Ul = !0;
        }
      }), window.addEventListener("test", Ou, Ou), window.removeEventListener("test", Ou, Ou);
    } catch {
      Ul = !1;
    }
  var Ll = null, zs = null, Bo = null;
  function ah() {
    if (Bo) return Bo;
    var e, t = zs, n = t.length, a, u = "value" in Ll ? Ll.value : Ll.textContent, o = u.length;
    for (e = 0; e < n && t[e] === u[e]; e++) ;
    var f = n - e;
    for (a = 1; a <= f && t[n - a] === u[o - a]; a++) ;
    return Bo = u.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Uo(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Lo() {
    return !0;
  }
  function lh() {
    return !1;
  }
  function ia(e) {
    function t(n, a, u, o, f) {
      this._reactName = n, this._targetInst = u, this.type = a, this.nativeEvent = o, this.target = f, this.currentTarget = null;
      for (var y in e)
        e.hasOwnProperty(y) && (n = e[y], this[y] = n ? n(o) : o[y]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Lo : lh, this.isPropagationStopped = lh, this;
    }
    return le(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Lo);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Lo);
      },
      persist: function() {
      },
      isPersistent: Lo
    }), t;
  }
  var kl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, ko = ia(kl), _u = le({}, kl, { view: 0, detail: 0 }), A1 = ia(_u), Os, _s, Nu, Ho = le({}, _u, {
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
    getModifierState: Ds,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Nu && (Nu && e.type === "mousemove" ? (Os = e.screenX - Nu.screenX, _s = e.screenY - Nu.screenY) : _s = Os = 0, Nu = e), Os);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : _s;
    }
  }), ih = ia(Ho), R1 = le({}, Ho, { dataTransfer: 0 }), C1 = ia(R1), z1 = le({}, _u, { relatedTarget: 0 }), Ns = ia(z1), O1 = le({}, kl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), _1 = ia(O1), N1 = le({}, kl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), D1 = ia(N1), B1 = le({}, kl, { data: 0 }), uh = ia(B1), U1 = {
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
  }, L1 = {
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
  }, k1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function H1(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = k1[e]) ? !!t[e] : !1;
  }
  function Ds() {
    return H1;
  }
  var q1 = le({}, _u, {
    key: function(e) {
      if (e.key) {
        var t = U1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Uo(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? L1[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ds,
    charCode: function(e) {
      return e.type === "keypress" ? Uo(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Uo(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), G1 = ia(q1), X1 = le({}, Ho, {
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
  }), oh = ia(X1), j1 = le({}, kl, { submitter: 0 }), Y1 = ia(j1), F1 = le({}, _u, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ds
  }), V1 = ia(F1), Q1 = le({}, kl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Z1 = ia(Q1), K1 = le({}, Ho, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), J1 = ia(K1), W1 = le({}, kl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), $1 = ia(W1), P1 = [9, 13, 27, 32], Bs = Xt && "CompositionEvent" in window, Du = null;
  Xt && "documentMode" in document && (Du = document.documentMode);
  var I1 = Xt && "TextEvent" in window && !Du, rh = Xt && (!Bs || Du && 8 < Du && 11 >= Du), sh = " ", ch = !1;
  function fh(e, t) {
    switch (e) {
      case "keyup":
        return P1.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function dh(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Hi = !1;
  function ey(e, t) {
    switch (e) {
      case "compositionend":
        return dh(t);
      case "keypress":
        return t.which !== 32 ? null : (ch = !0, sh);
      case "textInput":
        return e = t.data, e === sh && ch ? null : e;
      default:
        return null;
    }
  }
  function ty(e, t) {
    if (Hi)
      return e === "compositionend" || !Bs && fh(e, t) ? (e = ah(), Bo = zs = Ll = null, Hi = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return rh && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ny = {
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
  function hh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ny[e.type] : t === "textarea";
  }
  function mh(e, t, n, a) {
    on ? pe ? pe.push(a) : pe = [a] : on = a, t = qr(t, "onChange"), 0 < t.length && (n = new ko(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var Bu = null, Uu = null;
  function ay(e) {
    tg(e, 0);
  }
  function qo(e) {
    var t = Ee(e);
    if (Ie(t)) return e;
  }
  function gh(e, t) {
    if (e === "change") return t;
  }
  var vh = !1;
  if (Xt) {
    var Us;
    if (Xt) {
      var Ls = "oninput" in document;
      if (!Ls) {
        var ph = document.createElement("div");
        ph.setAttribute("oninput", "return;"), Ls = typeof ph.oninput == "function";
      }
      Us = Ls;
    } else Us = !1;
    vh = Us && (!document.documentMode || 9 < document.documentMode);
  }
  function yh() {
    Bu && (Bu.detachEvent("onpropertychange", bh), Uu = Bu = null);
  }
  function bh(e) {
    if (e.propertyName === "value" && qo(Uu)) {
      var t = [];
      mh(
        t,
        Uu,
        e,
        Ya(e)
      ), Bt(ay, t);
    }
  }
  function ly(e, t, n) {
    e === "focusin" ? (yh(), Bu = t, Uu = n, Bu.attachEvent("onpropertychange", bh)) : e === "focusout" && yh();
  }
  function iy(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return qo(Uu);
  }
  function uy(e, t) {
    if (e === "click") return qo(t);
  }
  function oy(e, t) {
    if (e === "input" || e === "change")
      return qo(t);
  }
  function ry(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ya = typeof Object.is == "function" ? Object.is : ry;
  function Lu(e, t) {
    if (ya(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var u = n[a];
      if (!sa.call(t, u) || !ya(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function ks(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function xh(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function wh(e, t) {
    var n = xh(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = xh(n);
    }
  }
  function Sh(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Sh(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Eh(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ks(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = ks(e.document);
    }
    return t;
  }
  function Hs(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var sy = Xt && "documentMode" in document && 11 >= document.documentMode, qi = null, qs = null, ku = null, Gs = !1;
  function Th(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Gs || qi == null || qi !== ks(a) || (a = qi, "selectionStart" in a && Hs(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), ku && Lu(ku, a) || (ku = a, a = qr(qs, "onSelect"), 0 < a.length && (t = new ko(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = qi)));
  }
  function mi(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Gi = {
    animationend: mi("Animation", "AnimationEnd"),
    animationiteration: mi("Animation", "AnimationIteration"),
    animationstart: mi("Animation", "AnimationStart"),
    transitionrun: mi("Transition", "TransitionRun"),
    transitionstart: mi("Transition", "TransitionStart"),
    transitioncancel: mi("Transition", "TransitionCancel"),
    transitionend: mi("Transition", "TransitionEnd")
  }, Xs = {}, Mh = {};
  Xt && (Mh = document.createElement("div").style, "AnimationEvent" in window || (delete Gi.animationend.animation, delete Gi.animationiteration.animation, delete Gi.animationstart.animation), "TransitionEvent" in window || delete Gi.transitionend.transition);
  function gi(e) {
    if (Xs[e]) return Xs[e];
    if (!Gi[e]) return e;
    var t = Gi[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Mh)
        return Xs[e] = t[n];
    return e;
  }
  var Ah = gi("animationend"), Rh = gi("animationiteration"), Ch = gi("animationstart"), cy = gi("transitionrun"), fy = gi("transitionstart"), dy = gi("transitioncancel"), zh = gi("transitionend"), Oh = /* @__PURE__ */ new Map(), js = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  js.push("scrollEnd");
  function Fa(e, t) {
    Oh.set(e, t), Et(t, [e]);
  }
  var hy = 0;
  function bl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Ka.identifierPrefix;
    var n = hy++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function _h(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = uu;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = e[n[a]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function xl(e, t) {
    return e = _h(e), t = _h(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Go = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, za = [], Xi = 0, Ys = 0;
  function Xo() {
    for (var e = Xi, t = Ys = Xi = 0; t < e; ) {
      var n = za[t];
      za[t++] = null;
      var a = za[t];
      za[t++] = null;
      var u = za[t];
      za[t++] = null;
      var o = za[t];
      if (za[t++] = null, a !== null && u !== null) {
        var f = a.pending;
        f === null ? u.next = u : (u.next = f.next, f.next = u), a.pending = u;
      }
      o !== 0 && Nh(n, u, o);
    }
  }
  function jo(e, t, n, a) {
    za[Xi++] = e, za[Xi++] = t, za[Xi++] = n, za[Xi++] = a, Ys |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Fs(e, t, n, a) {
    return jo(e, t, n, a), Yo(e);
  }
  function vi(e, t) {
    return jo(e, null, null, t), Yo(e);
  }
  function Nh(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var u = !1, o = e.return; o !== null; )
      o.childLanes |= n, a = o.alternate, a !== null && (a.childLanes |= n), o.tag === 22 && (e = o.stateNode, e === null || e._visibility & 1 || (u = !0)), e = o, o = o.return;
    return e.tag === 3 ? (o = e.stateNode, u && t !== null && (u = 31 - Fe(n), e = o.hiddenUpdates, a = e[u], a === null ? e[u] = [t] : a.push(t), t.lane = n | 536870912), o) : null;
  }
  function Yo(e) {
    if (50 < io)
      throw io = 0, Nr = null, Error(r(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var ji = {};
  function my(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ca(e, t, n, a) {
    return new my(e, t, n, a);
  }
  function Vs(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function wl(e, t) {
    var n = e.alternate;
    return n === null ? (n = ca(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Dh(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Fo(e, t, n, a, u, o) {
    var f = 0;
    if (a = e, typeof a == "function") Vs(a) && (f = 1);
    else if (typeof a == "string")
      f = jb(
        e,
        n,
        Ze.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Pe:
          return e = ca(31, n, t, u), e.elementType = Pe, e.lanes = o, e;
        case Be:
          return pi(n.children, u, o, t);
        case ee:
          f = 8, u |= 24;
          break;
        case K:
          return e = ca(12, n, t, u | 2), e.elementType = K, e.lanes = o, e;
        case W:
          return e = ca(13, n, t, u), e.elementType = W, e.lanes = o, e;
        case te:
          return e = ca(19, n, t, u), e.elementType = te, e.lanes = o, e;
        case Je:
        case T:
          return e = u | 32, e = ca(30, n, t, e), e.elementType = T, e.lanes = o, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case oe:
                f = 10;
                break e;
              case fe:
                f = 9;
                break e;
              case V:
                f = 11;
                break e;
              case de:
                f = 14;
                break e;
              case _e:
                f = 16, a = null;
                break e;
            }
          f = 29, n = Error(
            r(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = ca(f, n, t, u), t.elementType = e, t.type = a, t.lanes = o, t;
  }
  function pi(e, t, n, a) {
    return e = ca(7, e, a, t), e.lanes = n, e;
  }
  function Qs(e, t, n) {
    return e = ca(6, e, null, t), e.lanes = n, e;
  }
  function Bh(e) {
    var t = ca(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Zs(e, t, n) {
    return t = ca(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Uh = /* @__PURE__ */ new WeakMap();
  function Oa(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = Uh.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: gn(t)
      }, Uh.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: gn(t)
    };
  }
  var Yi = [], Fi = 0, Vo = null, Hu = 0, _a = [], Na = 0, Hl = null, el = 1, tl = "";
  function Sl(e, t) {
    Yi[Fi++] = Hu, Yi[Fi++] = Vo, Vo = e, Hu = t;
  }
  function Lh(e, t, n) {
    _a[Na++] = el, _a[Na++] = tl, _a[Na++] = Hl, Hl = e;
    var a = el;
    e = tl;
    var u = 32 - Fe(a) - 1;
    a &= ~(1 << u), n += 1;
    var o = 32 - Fe(t) + u;
    if (30 < o) {
      var f = u - u % 5;
      o = (a & (1 << f) - 1).toString(32), a >>= f, u -= f, el = 1 << 32 - Fe(t) + u | n << u | a, tl = o + e;
    } else
      el = 1 << o | n << u | a, tl = e;
  }
  function Qo(e) {
    e.return !== null && (Sl(e, 1), Lh(e, 1, 0));
  }
  function Ks(e) {
    for (; e === Vo; )
      Vo = Yi[--Fi], Yi[Fi] = null, Hu = Yi[--Fi], Yi[Fi] = null;
    for (; e === Hl; )
      Hl = _a[--Na], _a[Na] = null, tl = _a[--Na], _a[Na] = null, el = _a[--Na], _a[Na] = null;
  }
  function kh(e, t) {
    _a[Na++] = el, _a[Na++] = tl, _a[Na++] = Hl, el = t.id, tl = t.overflow, Hl = e;
  }
  var Hn = null, jt = null, it = !1, ql = null, Da = !1, Js = Error(r(519));
  function Gl(e) {
    var t = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw qu(Oa(t, e)), Js;
  }
  function Hh(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[b] = e, t[S] = a, n) {
      case "dialog":
        rt("cancel", t), rt("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        rt("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < oo.length; n++)
          rt(oo[n], t);
        break;
      case "source":
        rt("error", t);
        break;
      case "img":
      case "image":
      case "link":
        rt("error", t), rt("load", t);
        break;
      case "details":
        rt("toggle", t);
        break;
      case "input":
        rt("invalid", t), Kt(
          t,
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
        rt("invalid", t);
        break;
      case "textarea":
        rt("invalid", t), Ia(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || ig(t.textContent, n) ? (a.popover != null && (rt("beforetoggle", t), rt("toggle", t)), a.onScroll != null && rt("scroll", t), a.onScrollEnd != null && rt("scrollend", t), a.onClick != null && (t.onclick = vt), t = !0) : t = !1, t || Gl(e, !0);
  }
  function Zo(e) {
    for (Hn = e.return; Hn; )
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
  function Vi(e) {
    if (e !== Hn) return !1;
    if (!it) return Zo(e), it = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Af(e.type, e.memoizedProps)), n = !n), n && jt && Gl(e), Zo(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      jt = Tg(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(317));
      jt = Tg(e);
    } else
      t === 27 ? (t = jt, ni(e.type) ? (e = Uf, Uf = null, jt = e) : jt = t) : jt = Hn ? Ua(e.stateNode.nextSibling) : null;
    return !0;
  }
  function yi() {
    jt = Hn = null, it = !1;
  }
  function Ws() {
    var e = ql;
    return e !== null && (ha === null ? ha = e : ha.push.apply(
      ha,
      e
    ), ql = null), e;
  }
  function qu(e) {
    ql === null ? ql = [e] : ql.push(e);
  }
  var $s = gt(null), bi = null, El = null;
  function Xl(e, t, n) {
    Re($s, t._currentValue), t._currentValue = n;
  }
  function Tl(e) {
    e._currentValue = $s.current, ht($s);
  }
  function Ko(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function Ps(e, t, n, a) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var o = u.dependencies;
      if (o !== null) {
        var f = u.child;
        o = o.firstContext;
        e: for (; o !== null; ) {
          var y = o;
          o = u;
          for (var E = 0; E < t.length; E++)
            if (y.context === t[E]) {
              o.lanes |= n, y = o.alternate, y !== null && (y.lanes |= n), Ko(
                o.return,
                n,
                e
              ), a || (f = null);
              break e;
            }
          o = y.next;
        }
      } else if (u.tag === 18) {
        if (f = u.return, f === null) throw Error(r(341));
        f.lanes |= n, o = f.alternate, o !== null && (o.lanes |= n), Ko(f, n, e), f = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= n, f = u.alternate, f !== null && (f.lanes |= n), Ko(
          u.return,
          n,
          e
        ), f = u.child, f = f !== null ? f.sibling : null) : f = u.child;
      if (f !== null) f.return = u;
      else
        for (f = u; f !== null; ) {
          if (f === e) {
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
  function xi(e, t, n, a) {
    e = null;
    for (var u = t, o = !1; u !== null; ) {
      if (!o) {
        if ((u.flags & 524288) !== 0) o = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var f = u.alternate;
        if (f === null) throw Error(r(387));
        if (f = f.memoizedProps, f !== null) {
          var y = u.type;
          ya(u.pendingProps.value, f.value) || (e !== null ? e.push(y) : e = [y]);
        }
      } else if (u === Ft.current) {
        if (f = u.alternate, f === null) throw Error(r(387));
        f.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(vu) : e = [vu]);
      }
      u = u.return;
    }
    return e !== null && Ps(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function Jo(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!ya(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function wi(e) {
    bi = e, El = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function jn(e) {
    return qh(bi, e);
  }
  function Wo(e, t) {
    return bi === null && wi(e), qh(e, t);
  }
  function qh(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, El === null) {
      if (e === null) throw Error(r(308));
      El = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else El = El.next = t;
    return n;
  }
  var gy = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, vy = l.unstable_scheduleCallback, py = l.unstable_NormalPriority, Cn = {
    $$typeof: oe,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Is() {
    return {
      controller: new gy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Gu(e) {
    e.refCount--, e.refCount === 0 && vy(py, function() {
      e.controller.abort();
    });
  }
  function Gh(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Xu = null;
  function yy(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var ju = null, ec = 0, Si = 0, Qi = null;
  function by(e, t) {
    if (ju === null) {
      var n = ju = [];
      ec = 0, Si = pf(), Qi = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return ec++, t.then(Xh, Xh), t;
  }
  function Xh() {
    if (--ec === 0 && (Xu = null, ju !== null)) {
      Qi !== null && (Qi.status = "fulfilled");
      var e = ju;
      ju = null, Si = 0, Qi = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function xy(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        n.push(u);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var u = 0; u < n.length; u++) (0, n[u])(t);
      },
      function(u) {
        for (a.status = "rejected", a.reason = u, u = 0; u < n.length; u++)
          (0, n[u])(void 0);
      }
    ), a;
  }
  var jh = ue.S;
  ue.S = function(e, t) {
    if (Bm = ze(), typeof t == "object" && t !== null && typeof t.then == "function" && by(e, t), Xu !== null)
      for (var n = cu; n !== null; )
        Gh(n, Xu), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = cu; a !== null; )
        Gh(a, n), a = a.next;
      if (Si !== 0) {
        a = Xu, a === null && (a = Xu = []);
        for (var u = 0; u < n.length; u++) {
          var o = n[u];
          a.indexOf(o) === -1 && a.push(o);
        }
      }
    }
    jh !== null && jh(e, t);
  };
  var Ei = gt(null);
  function tc() {
    var e = Ei.current;
    return e !== null ? e : qt.pooledCache;
  }
  function $o(e, t) {
    t === null ? Re(Ei, Ei.current) : Re(Ei, t.pool);
  }
  function Yh() {
    var e = tc();
    return e === null ? null : { parent: Cn._currentValue, pool: e };
  }
  var Zi = Error(r(460)), nc = Error(r(474)), Po = Error(r(542)), Io = { then: function() {
  } };
  function Fh(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Vh(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(vt, vt), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Zh(e), e === void 0 && !("reason" in t) ? Error(r(600)) : e;
      default:
        if (typeof t.status == "string") t.then(vt, vt);
        else {
          if (e = qt, e !== null && 100 < e.shellSuspendCounter)
            throw Error(r(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Zh(e), e;
        }
        throw Mi = t, Zi;
    }
  }
  function Ti(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Mi = n, Zi) : n;
    }
  }
  var Mi = null;
  function Qh() {
    if (Mi === null) throw Error(r(459));
    var e = Mi;
    return Mi = null, e;
  }
  function Zh(e) {
    if (e === Zi || e === Po)
      throw Error(r(483));
  }
  var Ki = null, Yu = 0;
  function er(e) {
    var t = Yu;
    return Yu += 1, Ki === null && (Ki = []), Vh(Ki, e, t);
  }
  function jl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function tr(e, t) {
    throw t.$$typeof === ie ? Error(r(525)) : (e = Object.prototype.toString.call(t), Error(
      r(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Kh(e) {
    function t(N, A) {
      if (e) {
        var k = N.deletions;
        k === null ? (N.deletions = [A], N.flags |= 16) : k.push(A);
      }
    }
    function n(N, A) {
      if (!e) return null;
      for (; A !== null; )
        t(N, A), A = A.sibling;
      return null;
    }
    function a(N) {
      for (var A = /* @__PURE__ */ new Map(); N !== null; )
        N.key === null ? A.set(N.index, N) : A.set(N.key, N), N = N.sibling;
      return A;
    }
    function u(N, A) {
      return N = wl(N, A), N.index = 0, N.sibling = null, N;
    }
    function o(N, A, k) {
      return N.index = k, e ? (k = N.alternate, k !== null ? (k = k.index, k < A ? (N.flags |= 2, A) : k) : (N.flags |= 134217730, A)) : (N.flags |= 1048576, A);
    }
    function f(N) {
      return e && N.alternate === null && (N.flags |= 134217730), N;
    }
    function y(N, A, k, $) {
      return A === null || A.tag !== 6 ? (A = Qs(k, N.mode, $), A.return = N, A) : (A = u(A, k), A.return = N, A);
    }
    function E(N, A, k, $) {
      var Me = k.type;
      return Me === Be ? (N = j(
        N,
        A,
        k.props.children,
        $,
        k.key
      ), jl(N, k), N) : A !== null && (A.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === _e && Ti(Me) === A.type) ? (A = u(A, k.props), jl(A, k), A.return = N, A) : (A = Fo(
        k.type,
        k.key,
        k.props,
        null,
        N.mode,
        $
      ), jl(A, k), A.return = N, A);
    }
    function D(N, A, k, $) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== k.containerInfo || A.stateNode.implementation !== k.implementation ? (A = Zs(k, N.mode, $), A.return = N, A) : (A = u(A, k.children || []), A.return = N, A);
    }
    function j(N, A, k, $, Me) {
      return A === null || A.tag !== 7 ? (A = pi(
        k,
        N.mode,
        $,
        Me
      ), A.return = N, A) : (A = u(A, k), A.return = N, A);
    }
    function P(N, A, k) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = Qs(
          "" + A,
          N.mode,
          k
        ), A.return = N, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case we:
            return k = Fo(
              A.type,
              A.key,
              A.props,
              null,
              N.mode,
              k
            ), jl(k, A), k.return = N, k;
          case Oe:
            return A = Zs(
              A,
              N.mode,
              k
            ), A.return = N, A;
          case _e:
            return A = Ti(A), P(N, A, k);
        }
        if (Le(A) || se(A))
          return A = pi(
            A,
            N.mode,
            k,
            null
          ), A.return = N, A;
        if (typeof A.then == "function")
          return P(N, er(A), k);
        if (A.$$typeof === oe)
          return P(
            N,
            Wo(N, A),
            k
          );
        tr(N, A);
      }
      return null;
    }
    function _(N, A, k, $) {
      var Me = A !== null ? A.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return Me !== null ? null : y(N, A, "" + k, $);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case we:
            return k.key === Me ? E(N, A, k, $) : null;
          case Oe:
            return k.key === Me ? D(N, A, k, $) : null;
          case _e:
            return k = Ti(k), _(N, A, k, $);
        }
        if (Le(k) || se(k))
          return Me !== null ? null : j(N, A, k, $, null);
        if (typeof k.then == "function")
          return _(
            N,
            A,
            er(k),
            $
          );
        if (k.$$typeof === oe)
          return _(
            N,
            A,
            Wo(N, k),
            $
          );
        tr(N, k);
      }
      return null;
    }
    function H(N, A, k, $, Me) {
      if (typeof $ == "string" && $ !== "" || typeof $ == "number" || typeof $ == "bigint")
        return N = N.get(k) || null, y(A, N, "" + $, Me);
      if (typeof $ == "object" && $ !== null) {
        switch ($.$$typeof) {
          case we:
            return N = N.get(
              $.key === null ? k : $.key
            ) || null, E(A, N, $, Me);
          case Oe:
            return N = N.get(
              $.key === null ? k : $.key
            ) || null, D(A, N, $, Me);
          case _e:
            return $ = Ti($), H(
              N,
              A,
              k,
              $,
              Me
            );
        }
        if (Le($) || se($))
          return N = N.get(k) || null, j(A, N, $, Me, null);
        if (typeof $.then == "function")
          return H(
            N,
            A,
            k,
            er($),
            Me
          );
        if ($.$$typeof === oe)
          return H(
            N,
            A,
            k,
            Wo(A, $),
            Me
          );
        tr(A, $);
      }
      return null;
    }
    function be(N, A, k, $) {
      for (var Me = null, ft = null, He = A, Qe = A = 0, _n = null; He !== null && Qe < k.length; Qe++) {
        He.index > Qe ? (_n = He, He = null) : _n = He.sibling;
        var mt = _(
          N,
          He,
          k[Qe],
          $
        );
        if (mt === null) {
          He === null && (He = _n);
          break;
        }
        e && He && mt.alternate === null && t(N, He), A = o(mt, A, Qe), ft === null ? Me = mt : ft.sibling = mt, ft = mt, He = _n;
      }
      if (Qe === k.length)
        return n(N, He), it && Sl(N, Qe), Me;
      if (He === null) {
        for (; Qe < k.length; Qe++)
          He = P(N, k[Qe], $), He !== null && (A = o(
            He,
            A,
            Qe
          ), ft === null ? Me = He : ft.sibling = He, ft = He);
        return it && Sl(N, Qe), Me;
      }
      for (He = a(He); Qe < k.length; Qe++)
        _n = H(
          He,
          N,
          Qe,
          k[Qe],
          $
        ), _n !== null && (e && (mt = _n.alternate, mt !== null && He.delete(mt.key === null ? Qe : mt.key)), A = o(
          _n,
          A,
          Qe
        ), ft === null ? Me = _n : ft.sibling = _n, ft = _n);
      return e && He.forEach(function(oi) {
        return t(N, oi);
      }), it && Sl(N, Qe), Me;
    }
    function Ce(N, A, k, $) {
      if (k == null) throw Error(r(151));
      for (var Me = null, ft = null, He = A, Qe = A = 0, _n = null, mt = k.next(); He !== null && !mt.done; Qe++, mt = k.next()) {
        He.index > Qe ? (_n = He, He = null) : _n = He.sibling;
        var oi = _(N, He, mt.value, $);
        if (oi === null) {
          He === null && (He = _n);
          break;
        }
        e && He && oi.alternate === null && t(N, He), A = o(oi, A, Qe), ft === null ? Me = oi : ft.sibling = oi, ft = oi, He = _n;
      }
      if (mt.done)
        return n(N, He), it && Sl(N, Qe), Me;
      if (He === null) {
        for (; !mt.done; Qe++, mt = k.next())
          mt = P(N, mt.value, $), mt !== null && (A = o(mt, A, Qe), ft === null ? Me = mt : ft.sibling = mt, ft = mt);
        return it && Sl(N, Qe), Me;
      }
      for (He = a(He); !mt.done; Qe++, mt = k.next())
        mt = H(He, N, Qe, mt.value, $), mt !== null && (e && (_n = mt.alternate, _n !== null && He.delete(
          _n.key === null ? Qe : _n.key
        )), A = o(mt, A, Qe), ft === null ? Me = mt : ft.sibling = mt, ft = mt);
      return e && He.forEach(function(e2) {
        return t(N, e2);
      }), it && Sl(N, Qe), Me;
    }
    function tt(N, A, k, $) {
      if (typeof k == "object" && k !== null && k.type === Be && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case we:
            e: {
              for (var Me = k.key; A !== null; ) {
                if (A.key === Me) {
                  if (Me = k.type, Me === Be) {
                    if (A.tag === 7) {
                      n(
                        N,
                        A.sibling
                      ), $ = u(
                        A,
                        k.props.children
                      ), jl($, k), $.return = N, N = $;
                      break e;
                    }
                  } else if (A.elementType === Me || typeof Me == "object" && Me !== null && Me.$$typeof === _e && Ti(Me) === A.type) {
                    n(
                      N,
                      A.sibling
                    ), $ = u(A, k.props), jl($, k), $.return = N, N = $;
                    break e;
                  }
                  n(N, A);
                  break;
                } else t(N, A);
                A = A.sibling;
              }
              k.type === Be ? ($ = pi(
                k.props.children,
                N.mode,
                $,
                k.key
              ), jl($, k), $.return = N, N = $) : ($ = Fo(
                k.type,
                k.key,
                k.props,
                null,
                N.mode,
                $
              ), jl($, k), $.return = N, N = $);
            }
            return f(N);
          case Oe:
            e: {
              for (Me = k.key; A !== null; ) {
                if (A.key === Me)
                  if (A.tag === 4 && A.stateNode.containerInfo === k.containerInfo && A.stateNode.implementation === k.implementation) {
                    n(
                      N,
                      A.sibling
                    ), $ = u(A, k.children || []), $.return = N, N = $;
                    break e;
                  } else {
                    n(N, A);
                    break;
                  }
                else t(N, A);
                A = A.sibling;
              }
              $ = Zs(k, N.mode, $), $.return = N, N = $;
            }
            return f(N);
          case _e:
            return k = Ti(k), tt(
              N,
              A,
              k,
              $
            );
        }
        if (Le(k))
          return be(
            N,
            A,
            k,
            $
          );
        if (se(k)) {
          if (Me = se(k), typeof Me != "function") throw Error(r(150));
          return k = Me.call(k), Ce(
            N,
            A,
            k,
            $
          );
        }
        if (typeof k.then == "function")
          return tt(
            N,
            A,
            er(k),
            $
          );
        if (k.$$typeof === oe)
          return tt(
            N,
            A,
            Wo(N, k),
            $
          );
        tr(N, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, A !== null && A.tag === 6 ? (n(N, A.sibling), $ = u(A, k), $.return = N, N = $) : (n(N, A), $ = Qs(k, N.mode, $), $.return = N, N = $), f(N)) : n(N, A);
    }
    return function(N, A, k, $) {
      try {
        Yu = 0;
        var Me = tt(
          N,
          A,
          k,
          $
        );
        return Ki = null, Me;
      } catch (He) {
        if (He === Zi || He === Po) throw He;
        var ft = ca(29, He, null, N.mode);
        return ft.lanes = $, ft.return = N, ft;
      }
    };
  }
  var Ai = Kh(!0), Jh = Kh(!1), Yl = !1;
  function ac(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function lc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Fl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Vl(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (St & 2) !== 0) {
      var u = a.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), a.pending = t, t = Yo(e), Nh(e, null, n), t;
    }
    return jo(e, a, t, n), Yo(e);
  }
  function Fu(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, dn(e, n);
    }
  }
  function ic(e, t) {
    var n = e.updateQueue, a = e.alternate;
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
        o === null ? u = o = t : o = o.next = t;
      } else u = o = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: o,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var uc = !1;
  function Vu() {
    if (uc) {
      var e = Qi;
      if (e !== null) throw e;
    }
  }
  function Qu(e, t, n, a) {
    uc = !1;
    var u = e.updateQueue;
    Yl = !1;
    var o = u.firstBaseUpdate, f = u.lastBaseUpdate, y = u.shared.pending;
    if (y !== null) {
      u.shared.pending = null;
      var E = y, D = E.next;
      E.next = null, f === null ? o = D : f.next = D, f = E;
      var j = e.alternate;
      j !== null && (j = j.updateQueue, y = j.lastBaseUpdate, y !== f && (y === null ? j.firstBaseUpdate = D : y.next = D, j.lastBaseUpdate = E));
    }
    if (o !== null) {
      var P = u.baseState;
      f = 0, j = D = E = null, y = o;
      do {
        var _ = y.lane & -536870913, H = _ !== y.lane;
        if (H ? (ct & _) === _ : (a & _) === _) {
          _ !== 0 && _ === Si && (uc = !0), j !== null && (j = j.next = {
            lane: 0,
            tag: y.tag,
            payload: y.payload,
            callback: null,
            next: null
          });
          e: {
            var be = e, Ce = y;
            _ = t;
            var tt = n;
            switch (Ce.tag) {
              case 1:
                if (be = Ce.payload, typeof be == "function") {
                  P = be.call(tt, P, _);
                  break e;
                }
                P = be;
                break e;
              case 3:
                be.flags = be.flags & -65537 | 128;
              case 0:
                if (be = Ce.payload, _ = typeof be == "function" ? be.call(tt, P, _) : be, _ == null) break e;
                P = le({}, P, _);
                break e;
              case 2:
                Yl = !0;
            }
          }
          _ = y.callback, _ !== null && (e.flags |= 64, H && (e.flags |= 8192), H = u.callbacks, H === null ? u.callbacks = [_] : H.push(_));
        } else
          H = {
            lane: _,
            tag: y.tag,
            payload: y.payload,
            callback: y.callback,
            next: null
          }, j === null ? (D = j = H, E = P) : j = j.next = H, f |= _;
        if (y = y.next, y === null) {
          if (y = u.shared.pending, y === null)
            break;
          H = y, y = H.next, H.next = null, u.lastBaseUpdate = H, u.shared.pending = null;
        }
      } while (!0);
      j === null && (E = P), u.baseState = E, u.firstBaseUpdate = D, u.lastBaseUpdate = j, o === null && (u.shared.lanes = 0), Pl |= f, e.lanes = f, e.memoizedState = P;
    }
  }
  function Wh(e, t) {
    if (typeof e != "function")
      throw Error(r(191, e));
    e.call(t);
  }
  function $h(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Wh(n[e], t);
  }
  var Ql = gt(null), nr = gt(0);
  function Ph(e, t) {
    e = zl, Re(nr, e), Re(Ql, t), zl = e | t.baseLanes;
  }
  function oc() {
    Re(nr, zl), Re(Ql, Ql.current);
  }
  function rc() {
    zl = nr.current, ht(Ql), ht(nr);
  }
  var Yn = gt(null), Wn = null;
  function Zl(e) {
    var t = e.alternate;
    Re(Fn, Fn.current & 1), Re(Yn, e), Wn === null && (t === null || Ql.current !== null || t.memoizedState !== null) && (Wn = e);
  }
  function sc(e) {
    Re(Fn, Fn.current), Re(Yn, e), Wn === null && (Wn = e);
  }
  function Ih(e) {
    e.tag === 22 ? (Re(Fn, Fn.current), Re(Yn, e), Wn === null && (Wn = e)) : Kl();
  }
  function Kl() {
    Re(Fn, Fn.current), Re(Yn, Yn.current);
  }
  function ba(e) {
    ht(Yn), Wn === e && (Wn = null), ht(Fn);
  }
  var Fn = gt(0);
  function Zu(e, t) {
    Re(Yn, Yn.current), Re(Fn, t);
  }
  function cc(e) {
    ht(Fn), ht(Yn), Wn === e && (Wn = null);
  }
  function ar(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Df(n) || Bf(n)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var Ml = 0, et = null, Ut = null, zn = null, lr = !1, Ji = !1, Ri = !1, ir = 0, Ku = 0, Wi = null, wy = 0;
  function yn() {
    throw Error(r(321));
  }
  function fc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!ya(e[n], t[n])) return !1;
    return !0;
  }
  function dc(e, t, n, a, u, o) {
    return Ml = o, et = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, ue.H = e === null || e.memoizedState === null ? L0 : k0, Ri = !1, o = n(a, u), Ri = !1, Ji && (o = t0(
      t,
      n,
      a,
      u
    )), e0(e), o;
  }
  function e0(e) {
    ue.H = dr;
    var t = Ut !== null && Ut.next !== null;
    if (Ml = 0, zn = Ut = et = null, lr = !1, Ku = 0, Wi = null, t) throw Error(r(300));
    e === null || On || (e = e.dependencies, e !== null && Jo(e) && (On = !0));
  }
  function t0(e, t, n, a) {
    et = e;
    var u = 0;
    do {
      if (Ji && (Wi = null), Ku = 0, Ji = !1, 25 <= u) throw Error(r(301));
      if (u += 1, zn = Ut = null, e.updateQueue != null) {
        var o = e.updateQueue;
        o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
      }
      ue.H = zy, o = t(n, a);
    } while (Ji);
    return o;
  }
  function Sy() {
    var e = ue.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Ju(t) : t, e = e.useState()[0], (Ut !== null ? Ut.memoizedState : null) !== e && (et.flags |= 1024), t;
  }
  function hc() {
    var e = ir !== 0;
    return ir = 0, e;
  }
  function mc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function gc(e) {
    if (lr) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      lr = !1;
    }
    Ml = 0, zn = Ut = et = null, Ji = !1, Ku = ir = 0, Wi = null;
  }
  function ua() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return zn === null ? et.memoizedState = zn = e : zn = zn.next = e, zn;
  }
  function En() {
    if (Ut === null) {
      var e = et.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ut.next;
    var t = zn === null ? et.memoizedState : zn.next;
    if (t !== null)
      zn = t, Ut = e;
    else {
      if (e === null)
        throw et.alternate === null ? Error(r(467)) : Error(r(310));
      Ut = e, e = {
        memoizedState: Ut.memoizedState,
        baseState: Ut.baseState,
        baseQueue: Ut.baseQueue,
        queue: Ut.queue,
        next: null
      }, zn === null ? et.memoizedState = zn = e : zn = zn.next = e;
    }
    return zn;
  }
  function ur() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Ju(e) {
    var t = Ku;
    return Ku += 1, Wi === null && (Wi = []), e = Vh(Wi, e, t), t = et, (zn === null ? t.memoizedState : zn.next) === null && (t = t.alternate, ue.H = t === null || t.memoizedState === null ? L0 : k0), e;
  }
  function or(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Ju(e);
      if (e.$$typeof === J) return;
      if (e.$$typeof === oe) return jn(e);
    }
    throw Error(r(438, String(e)));
  }
  function vc(e) {
    var t = null, n = et.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = et.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = ur(), et.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = ve;
    return t.index++, n;
  }
  function Al(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function rr(e) {
    var t = En();
    return pc(t, Ut, e);
  }
  function pc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(r(311));
    a.lastRenderedReducer = n;
    var u = e.baseQueue, o = a.pending;
    if (o !== null) {
      if (u !== null) {
        var f = u.next;
        u.next = o.next, o.next = f;
      }
      t.baseQueue = u = o, a.pending = null;
    }
    if (o = e.baseState, u === null) e.memoizedState = o;
    else {
      t = u.next;
      var y = f = null, E = null, D = t, j = !1;
      do {
        var P = D.lane & -536870913;
        if (P !== D.lane ? (ct & P) === P : (Ml & P) === P) {
          var _ = D.revertLane;
          if (_ === 0)
            E !== null && (E = E.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }), P === Si && (j = !0);
          else if ((Ml & _) === _) {
            D = D.next, _ === Si && (j = !0);
            continue;
          } else
            P = {
              lane: 0,
              revertLane: D.revertLane,
              gesture: null,
              action: D.action,
              hasEagerState: D.hasEagerState,
              eagerState: D.eagerState,
              next: null
            }, E === null ? (y = E = P, f = o) : E = E.next = P, et.lanes |= _, Pl |= _;
          P = D.action, Ri && n(o, P), o = D.hasEagerState ? D.eagerState : n(o, P);
        } else
          _ = {
            lane: P,
            revertLane: D.revertLane,
            gesture: D.gesture,
            action: D.action,
            hasEagerState: D.hasEagerState,
            eagerState: D.eagerState,
            next: null
          }, E === null ? (y = E = _, f = o) : E = E.next = _, et.lanes |= P, Pl |= P;
        D = D.next;
      } while (D !== null && D !== t);
      if (E === null ? f = o : E.next = y, !ya(o, e.memoizedState) && (On = !0, j && (n = Qi, n !== null)))
        throw n;
      e.memoizedState = o, e.baseState = f, e.baseQueue = E, a.lastRenderedState = o;
    }
    return u === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function yc(e) {
    var t = En(), n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, u = n.pending, o = t.memoizedState;
    if (u !== null) {
      n.pending = null;
      var f = u = u.next;
      do
        o = e(o, f.action), f = f.next;
      while (f !== u);
      ya(o, t.memoizedState) || (On = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, a];
  }
  function n0(e, t, n) {
    var a = et, u = En(), o = it;
    if (o) {
      if (n === void 0) throw Error(r(407));
      n = n();
    } else n = t();
    var f = !ya(
      (Ut || u).memoizedState,
      n
    );
    if (f && (u.memoizedState = n, On = !0), u = u.queue, wc(i0.bind(null, a, u, e), [
      e
    ]), e = u.getSnapshot !== t || f || zn !== null && (zn.memoizedState.tag & 1) !== 0, $i(
      e ? 9 : 8,
      { destroy: void 0 },
      l0.bind(null, a, u, n, t),
      null
    ), e) {
      if (a.flags |= 2048, qt === null) throw Error(r(349));
      o || (Ml & 127) !== 0 || a0(a, t, n);
    }
    return n;
  }
  function a0(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = et.updateQueue, t === null ? (t = ur(), et.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function l0(e, t, n, a) {
    t.value = n, t.getSnapshot = a, u0(t) && o0(e);
  }
  function i0(e, t, n) {
    return n(function() {
      u0(t) && o0(e);
    });
  }
  function u0(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ya(e, n);
    } catch {
      return !0;
    }
  }
  function o0(e) {
    var t = vi(e, 2);
    t !== null && ma(t, e, 2);
  }
  function bc(e) {
    var t = ua();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Ri) {
        Dn(!0);
        try {
          n();
        } finally {
          Dn(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Al,
      lastRenderedState: e
    }, t;
  }
  function r0(e, t, n, a) {
    return e.baseState = n, pc(
      e,
      Ut,
      typeof a == "function" ? a : Al
    );
  }
  function Ey(e, t, n, a, u) {
    if (fr(e)) throw Error(r(485));
    if (e = t.action, e !== null) {
      var o = {
        payload: u,
        action: e,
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
      ue.T !== null ? n(!0) : o.isTransition = !1, a(o), n = t.pending, n === null ? (o.next = t.pending = o, s0(t, o)) : (o.next = n.next, t.pending = n.next = o);
    }
  }
  function s0(e, t) {
    var n = t.action, a = t.payload, u = e.state;
    if (t.isTransition) {
      var o = ue.T, f = {};
      f.types = o !== null ? o.types : null, ue.T = f;
      try {
        var y = n(u, a), E = ue.S;
        E !== null && E(f, y), c0(e, t, y);
      } catch (D) {
        xc(e, t, D);
      } finally {
        o !== null && f.types !== null && (o.types = f.types), ue.T = o;
      }
    } else
      try {
        o = n(u, a), c0(e, t, o);
      } catch (D) {
        xc(e, t, D);
      }
  }
  function c0(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        f0(e, t, a);
      },
      function(a) {
        return xc(e, t, a);
      }
    ) : f0(e, t, n);
  }
  function f0(e, t, n) {
    t.status = "fulfilled", t.value = n, d0(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, s0(e, n)));
  }
  function xc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, d0(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function d0(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function h0(e, t) {
    return t;
  }
  function m0(e, t) {
    if (it) {
      var n = qt.formState;
      if (n !== null) {
        e: {
          var a = et;
          if (it) {
            if (jt) {
              t: {
                for (var u = jt, o = Da; u.nodeType !== 8; ) {
                  if (!o) {
                    u = null;
                    break t;
                  }
                  if (u = Ua(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                o = u.data, u = o === "F!" || o === "F" ? u : null;
              }
              if (u) {
                jt = Ua(
                  u.nextSibling
                ), a = u.data === "F!";
                break e;
              }
            }
            Gl(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = ua(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: h0,
      lastRenderedState: t
    }, n.queue = a, n = D0.bind(
      null,
      et,
      a
    ), a.dispatch = n, a = bc(!1), o = Ac.bind(
      null,
      et,
      !1,
      a.queue
    ), a = ua(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = u, n = Ey.bind(
      null,
      et,
      u,
      o,
      n
    ), u.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function g0(e) {
    var t = En();
    return v0(t, Ut, e);
  }
  function v0(e, t, n) {
    if (t = pc(
      e,
      t,
      h0
    )[0], e = rr(Al)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Ju(t);
      } catch (f) {
        throw f === Zi ? Po : f;
      }
    else a = t;
    t = En();
    var u = t.queue, o = u.dispatch;
    return n !== t.memoizedState && (et.flags |= 2048, $i(
      9,
      { destroy: void 0 },
      Ty.bind(null, u, n),
      null
    )), [a, o, e];
  }
  function Ty(e, t) {
    e.action = t;
  }
  function p0(e) {
    var t = En(), n = Ut;
    if (n !== null)
      return v0(t, n, e);
    En(), t = t.memoizedState, n = En();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function $i(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = et.updateQueue, t === null && (t = ur(), et.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function y0() {
    return En().memoizedState;
  }
  function sr(e, t, n, a) {
    var u = ua();
    et.flags |= e, u.memoizedState = $i(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function cr(e, t, n, a) {
    var u = En();
    a = a === void 0 ? null : a;
    var o = u.memoizedState.inst;
    Ut !== null && a !== null && fc(a, Ut.memoizedState.deps) ? u.memoizedState = $i(t, o, n, a) : (et.flags |= e, u.memoizedState = $i(
      1 | t,
      o,
      n,
      a
    ));
  }
  function b0(e, t) {
    sr(8390656, 8, e, t);
  }
  function wc(e, t) {
    cr(2048, 8, e, t);
  }
  function My(e) {
    et.flags |= 4;
    var t = et.updateQueue;
    if (t === null)
      t = ur(), et.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function x0(e) {
    var t = En().memoizedState;
    return My({ ref: t, nextImpl: e }), function() {
      if ((St & 2) !== 0) throw Error(r(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function w0(e, t) {
    return cr(4, 2, e, t);
  }
  function S0(e, t) {
    return cr(4, 4, e, t);
  }
  function E0(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function T0(e, t, n) {
    n = n != null ? n.concat([e]) : null, cr(4, 4, E0.bind(null, t, e), n);
  }
  function Sc() {
  }
  function M0(e, t) {
    var n = En();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && fc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function A0(e, t) {
    var n = En();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && fc(t, a[1]))
      return a[0];
    if (a = e(), Ri) {
      Dn(!0);
      try {
        e();
      } finally {
        Dn(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function Ec(e, t, n) {
    return n === void 0 || (Ml & 1073741824) !== 0 && (ct & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = Lm(), et.lanes |= e, Pl |= e, n);
  }
  function R0(e, t, n, a) {
    return ya(n, t) ? n : Ql.current !== null ? (e = Ec(e, n, a), ya(e, t) || (On = !0), e) : (Ml & 106) === 0 || (Ml & 1073741824) !== 0 && (ct & 261930) === 0 ? (On = !0, e.memoizedState = n) : (e = Lm(), et.lanes |= e, Pl |= e, t);
  }
  function C0(e, t, n, a, u) {
    var o = Te.p;
    Te.p = o !== 0 && 8 > o ? o : 8;
    var f = ue.T, y = {};
    y.types = f !== null ? f.types : null, ue.T = y, Ac(e, !1, t, n);
    try {
      var E = u(), D = ue.S;
      if (D !== null && D(y, E), E !== null && typeof E == "object" && typeof E.then == "function") {
        var j = xy(
          E,
          a
        );
        Wu(
          e,
          t,
          j,
          Ea(e)
        );
      } else
        Wu(
          e,
          t,
          a,
          Ea(e)
        );
    } catch (P) {
      Wu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: P },
        Ea()
      );
    } finally {
      Te.p = o, f !== null && y.types !== null && (f.types = y.types), ue.T = f;
    }
  }
  function Ay() {
  }
  function Tc(e, t, n, a) {
    if (e.tag !== 5) throw Error(r(476));
    var u = z0(e).queue;
    C0(
      e,
      u,
      t,
      Mt,
      n === null ? Ay : function() {
        return O0(e), n(a);
      }
    );
  }
  function z0(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Mt,
      baseState: Mt,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Al,
        lastRenderedState: Mt
      },
      next: null
    };
    var n = {};
    return t.next = {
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
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function O0(e) {
    var t = z0(e);
    t.next === null && (t = e.alternate.memoizedState), Wu(
      e,
      t.next.queue,
      {},
      Ea()
    );
  }
  function Mc() {
    return jn(vu);
  }
  function _0() {
    return En().memoizedState;
  }
  function N0() {
    return En().memoizedState;
  }
  function Ry(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Ea();
          e = Fl(n);
          var a = Vl(t, e, n);
          a !== null && (ma(a, t, n), Fu(a, t, n)), t = { cache: Is() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function Cy(e, t, n) {
    var a = Ea();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fr(e) ? B0(t, n) : (n = Fs(e, t, n, a), n !== null && (ma(n, e, a), U0(n, t, a)));
  }
  function D0(e, t, n) {
    var a = Ea();
    Wu(e, t, n, a);
  }
  function Wu(e, t, n, a) {
    var u = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (fr(e)) B0(t, u);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null))
        try {
          var f = t.lastRenderedState, y = o(f, n);
          if (u.hasEagerState = !0, u.eagerState = y, ya(y, f))
            return jo(e, t, u, 0), qt === null && Xo(), !1;
        } catch {
        }
      if (n = Fs(e, t, u, a), n !== null)
        return ma(n, e, a), U0(n, t, a), !0;
    }
    return !1;
  }
  function Ac(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: pf(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, fr(e)) {
      if (t) throw Error(r(479));
    } else
      t = Fs(
        e,
        n,
        a,
        2
      ), t !== null && ma(t, e, 2);
  }
  function fr(e) {
    var t = e.alternate;
    return e === et || t !== null && t === et;
  }
  function B0(e, t) {
    Ji = lr = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function U0(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, dn(e, n);
    }
  }
  var dr = {
    readContext: jn,
    use: or,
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
  }, L0 = {
    readContext: jn,
    use: or,
    useCallback: function(e, t) {
      return ua().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: jn,
    useEffect: b0,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, sr(
        4194308,
        4,
        E0.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return sr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      sr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = ua();
      t = t === void 0 ? null : t;
      var a = e();
      if (Ri) {
        Dn(!0);
        try {
          e();
        } finally {
          Dn(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = ua();
      if (n !== void 0) {
        var u = n(t);
        if (Ri) {
          Dn(!0);
          try {
            n(t);
          } finally {
            Dn(!1);
          }
        }
      } else u = t;
      return a.memoizedState = a.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, a.queue = e, e = e.dispatch = Cy.bind(
        null,
        et,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = ua();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = bc(e);
      var t = e.queue, n = D0.bind(null, et, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Sc,
    useDeferredValue: function(e, t) {
      var n = ua();
      return Ec(n, e, t);
    },
    useTransition: function() {
      var e = bc(!1);
      return e = C0.bind(
        null,
        et,
        e.queue,
        !0,
        !1
      ), ua().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = et, u = ua();
      if (it) {
        if (n === void 0)
          throw Error(r(407));
        n = n();
      } else {
        if (n = t(), qt === null)
          throw Error(r(349));
        (ct & 127) !== 0 || a0(a, t, n);
      }
      u.memoizedState = n;
      var o = { value: n, getSnapshot: t };
      return u.queue = o, b0(i0.bind(null, a, o, e), [
        e
      ]), a.flags |= 2048, $i(
        9,
        { destroy: void 0 },
        l0.bind(
          null,
          a,
          o,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = ua(), t = qt.identifierPrefix;
      if (it) {
        var n = tl, a = el;
        n = (a & ~(1 << 32 - Fe(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = ir++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = wy++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Mc,
    useFormState: m0,
    useActionState: m0,
    useOptimistic: function(e) {
      var t = ua();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = Ac.bind(
        null,
        et,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: vc,
    useCacheRefresh: function() {
      return ua().memoizedState = Ry.bind(
        null,
        et
      );
    },
    useEffectEvent: function(e) {
      var t = ua(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((St & 2) !== 0)
          throw Error(r(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, k0 = {
    readContext: jn,
    use: or,
    useCallback: M0,
    useContext: jn,
    useEffect: wc,
    useImperativeHandle: T0,
    useInsertionEffect: w0,
    useLayoutEffect: S0,
    useMemo: A0,
    useReducer: rr,
    useRef: y0,
    useState: function() {
      return rr(Al);
    },
    useDebugValue: Sc,
    useDeferredValue: function(e, t) {
      var n = En();
      return R0(
        n,
        Ut.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = rr(Al)[0], t = En().memoizedState;
      return [
        typeof e == "boolean" ? e : Ju(e),
        t
      ];
    },
    useSyncExternalStore: n0,
    useId: _0,
    useHostTransitionStatus: Mc,
    useFormState: g0,
    useActionState: g0,
    useOptimistic: function(e, t) {
      var n = En();
      return r0(n, Ut, e, t);
    },
    useMemoCache: vc,
    useCacheRefresh: N0,
    useEffectEvent: x0
  }, zy = {
    readContext: jn,
    use: or,
    useCallback: M0,
    useContext: jn,
    useEffect: wc,
    useImperativeHandle: T0,
    useInsertionEffect: w0,
    useLayoutEffect: S0,
    useMemo: A0,
    useReducer: yc,
    useRef: y0,
    useState: function() {
      return yc(Al);
    },
    useDebugValue: Sc,
    useDeferredValue: function(e, t) {
      var n = En();
      return Ut === null ? Ec(n, e, t) : R0(
        n,
        Ut.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = yc(Al)[0], t = En().memoizedState;
      return [
        typeof e == "boolean" ? e : Ju(e),
        t
      ];
    },
    useSyncExternalStore: n0,
    useId: _0,
    useHostTransitionStatus: Mc,
    useFormState: p0,
    useActionState: p0,
    useOptimistic: function(e, t) {
      var n = En();
      return Ut !== null ? r0(n, Ut, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: vc,
    useCacheRefresh: N0,
    useEffectEvent: x0
  };
  function Rc(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : le({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Cc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Ea(), u = Fl(a);
      u.payload = t, n != null && (u.callback = n), t = Vl(e, u, a), t !== null && (ma(t, e, a), Fu(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Ea(), u = Fl(a);
      u.tag = 1, u.payload = t, n != null && (u.callback = n), t = Vl(e, u, a), t !== null && (ma(t, e, a), Fu(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Ea(), a = Fl(n);
      a.tag = 2, t != null && (a.callback = t), t = Vl(e, a, n), t !== null && (ma(t, e, n), Fu(t, e, n));
    }
  };
  function H0(e, t, n, a, u, o, f) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, o, f) : t.prototype && t.prototype.isPureReactComponent ? !Lu(n, a) || !Lu(u, o) : !0;
  }
  function q0(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && Cc.enqueueReplaceState(t, t.state, null);
  }
  function Ci(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = le({}, n));
      for (var u in e)
        n[u] === void 0 && (n[u] = e[u]);
    }
    return n;
  }
  function G0(e) {
    Go(e);
  }
  function X0(e) {
    console.error(e);
  }
  function j0(e) {
    Go(e);
  }
  function hr(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Y0(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function zc(e, t, n) {
    return n = Fl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      hr(e, t);
    }, n;
  }
  function F0(e) {
    return e = Fl(e), e.tag = 3, e;
  }
  function V0(e, t, n, a) {
    var u = n.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var o = a.value;
      e.payload = function() {
        return u(o);
      }, e.callback = function() {
        Y0(t, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (e.callback = function() {
      Y0(t, n, a), typeof u != "function" && (Il === null ? Il = /* @__PURE__ */ new Set([this]) : Il.add(this));
      var y = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: y !== null ? y : ""
      });
    });
  }
  function Oy(e, t, n, a, u) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && xi(
        t,
        n,
        u,
        !0
      ), n = Yn.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Wn === null ? Br() : n.alternate === null && bn === 0 && (bn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = u, a === Io ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), mf(e, a, u)), !1;
          case 22:
            return n.flags |= 65536, a === Io ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), mf(e, a, u)), !1;
        }
        throw Error(r(435, n.tag));
      }
      return mf(e, a, u), Br(), !1;
    }
    if (it)
      return t = Yn.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, a !== Js && (e = Error(r(422), { cause: a }), qu(Oa(e, n)))) : (a !== Js && (t = Error(r(423), {
        cause: a
      }), qu(
        Oa(t, n)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, a = Oa(a, n), u = zc(
        e.stateNode,
        a,
        u
      ), ic(e, u), bn !== 4 && (bn = 2)), !1;
    var o = Error(r(520), { cause: a });
    if (o = Oa(o, n), lo === null ? lo = [o] : lo.push(o), bn !== 4 && (bn = 2), t === null) return !0;
    a = Oa(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = u & -u, n.lanes |= e, e = zc(n.stateNode, a, e), ic(n, e), !1;
        case 1:
          if (t = n.type, o = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Il === null || !Il.has(o))))
            return n.flags |= 65536, u &= -u, n.lanes |= u, u = F0(u), V0(
              u,
              e,
              n,
              a
            ), ic(n, u), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Oc = Error(r(461)), On = !1;
  function Un(e, t, n, a) {
    t.child = e === null ? Jh(t, null, n, a) : Ai(
      t,
      e.child,
      n,
      a
    );
  }
  function Q0(e, t, n, a, u) {
    n = n.render;
    var o = t.ref;
    if ("ref" in a) {
      var f = {};
      for (var y in a)
        y !== "ref" && (f[y] = a[y]);
    } else f = a;
    return wi(t), a = dc(
      e,
      t,
      n,
      f,
      o,
      u
    ), y = hc(), e !== null && !On ? (mc(e, t, u), Rl(e, t, u)) : (it && y && Qo(t), t.flags |= 1, Un(e, t, a, u), t.child);
  }
  function Z0(e, t, n, a, u) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Vs(o) && o.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = o, K0(
        e,
        t,
        o,
        a,
        u
      )) : (e = Fo(
        n.type,
        null,
        a,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, !Hc(e, u)) {
      var f = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Lu, n(f, a) && e.ref === t.ref)
        return Rl(e, t, u);
    }
    return t.flags |= 1, e = wl(o, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function K0(e, t, n, a, u) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Lu(o, a) && e.ref === t.ref)
        if (On = !1, t.pendingProps = a = o, Hc(e, u))
          (e.flags & 131072) !== 0 && (On = !0);
        else
          return t.lanes = e.lanes, Rl(e, t, u);
    }
    return _c(
      e,
      t,
      n,
      a,
      u
    );
  }
  function J0(e, t, n, a) {
    var u = a.children, o = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (o = o !== null ? o.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, u = 0; a !== null; )
            u = u | a.lanes | a.childLanes, a = a.sibling;
          a = u & ~o;
        } else a = 0, t.child = null;
        return W0(
          e,
          t,
          o,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && $o(
          t,
          o !== null ? o.cachePool : null
        ), o !== null ? Ph(t, o) : oc(), Ih(t);
      else
        return a = t.lanes = 536870912, W0(
          e,
          t,
          o !== null ? o.baseLanes | n : n,
          n,
          a
        );
    } else
      o !== null ? ($o(t, o.cachePool), Ph(t, o), Kl(), t.memoizedState = null) : (e !== null && $o(t, null), oc(), Kl());
    return Un(e, t, u, n), t.child;
  }
  function $u(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function W0(e, t, n, a, u) {
    var o = tc();
    return o = o === null ? null : { parent: Cn._currentValue, pool: o }, t.memoizedState = {
      baseLanes: n,
      cachePool: o
    }, e !== null && $o(t, null), oc(), Ih(t), e !== null && xi(e, t, a, !0), t.childLanes = u, null;
  }
  function mr(e, t) {
    return t = gr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function $0(e, t, n) {
    return Ai(t, e.child, null, n), e = mr(t, t.pendingProps), e.flags |= 2, ba(t), t.memoizedState = null, e;
  }
  function _y(e, t, n) {
    var a = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (it) {
        if (a.mode === "hidden")
          return e = mr(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, $u(null, e);
        if (sc(t), (e = jt) ? (e = Eg(
          e,
          Da
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Hl !== null ? { id: el, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Bh(e), n.return = t, t.child = n, Hn = t, jt = null)) : e = null, e === null) throw Gl(t);
        return t.lanes = 536870912, null;
      }
      return mr(t, a);
    }
    var o = e.memoizedState;
    if (o !== null) {
      var f = o.dehydrated;
      if (sc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = $0(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(r(558));
      else if (On || xi(e, t, n, !1), u = (n & e.childLanes) !== 0, On || u) {
        if (Ql.current === null) {
          if (a = qt, a !== null && (f = Dl(a, n), f !== 0 && f !== o.retryLane))
            throw o.retryLane = f, vi(e, f), ma(a, e, f), Oc;
          Br();
        }
        t = $0(
          e,
          t,
          n
        );
      } else
        e = o.treeContext, jt = Ua(f.nextSibling), Hn = t, it = !0, ql = null, Da = !1, e !== null && kh(t, e), t = mr(t, a), t.flags |= 134221824;
      return t;
    }
    return e = wl(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Pi(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(r(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function _c(e, t, n, a, u) {
    return wi(t), n = dc(
      e,
      t,
      n,
      a,
      void 0,
      u
    ), a = hc(), e !== null && !On ? (mc(e, t, u), Rl(e, t, u)) : (it && a && Qo(t), t.flags |= 1, Un(e, t, n, u), t.child);
  }
  function P0(e, t, n, a, u, o) {
    return wi(t), t.updateQueue = null, n = t0(
      t,
      a,
      n,
      u
    ), e0(e), a = hc(), e !== null && !On ? (mc(e, t, o), Rl(e, t, o)) : (it && a && Qo(t), t.flags |= 1, Un(e, t, n, o), t.child);
  }
  function I0(e, t, n, a, u) {
    if (wi(t), t.stateNode === null) {
      var o = ji, f = n.contextType;
      typeof f == "object" && f !== null && (o = jn(f)), o = new n(a, o), t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null, o.updater = Cc, t.stateNode = o, o._reactInternals = t, o = t.stateNode, o.props = a, o.state = t.memoizedState, o.refs = {}, ac(t), f = n.contextType, o.context = typeof f == "object" && f !== null ? jn(f) : ji, o.state = t.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (Rc(
        t,
        n,
        f,
        a
      ), o.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state, typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(), f !== o.state && Cc.enqueueReplaceState(o, o.state, null), Qu(t, a, o, u), Vu(), o.state = t.memoizedState), typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      o = t.stateNode;
      var y = t.memoizedProps, E = Ci(n, y);
      o.props = E;
      var D = o.context, j = n.contextType;
      f = ji, typeof j == "object" && j !== null && (f = jn(j));
      var P = n.getDerivedStateFromProps;
      j = typeof P == "function" || typeof o.getSnapshotBeforeUpdate == "function", y = t.pendingProps !== y, j || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (y || D !== f) && q0(
        t,
        o,
        a,
        f
      ), Yl = !1;
      var _ = t.memoizedState;
      o.state = _, Qu(t, a, o, u), Vu(), D = t.memoizedState, y || _ !== D || Yl ? (typeof P == "function" && (Rc(
        t,
        n,
        P,
        a
      ), D = t.memoizedState), (E = Yl || H0(
        t,
        n,
        E,
        a,
        _,
        D,
        f
      )) ? (j || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(), typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()), typeof o.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = D), o.props = a, o.state = D, o.context = f, a = E) : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      o = t.stateNode, lc(e, t), f = t.memoizedProps, j = Ci(n, f), o.props = j, P = t.pendingProps, _ = o.context, D = n.contextType, E = ji, typeof D == "object" && D !== null && (E = jn(D)), y = n.getDerivedStateFromProps, (D = typeof y == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== P || _ !== E) && q0(
        t,
        o,
        a,
        E
      ), Yl = !1, _ = t.memoizedState, o.state = _, Qu(t, a, o, u), Vu();
      var H = t.memoizedState;
      f !== P || _ !== H || Yl || e !== null && e.dependencies !== null && Jo(e.dependencies) ? (typeof y == "function" && (Rc(
        t,
        n,
        y,
        a
      ), H = t.memoizedState), (j = Yl || H0(
        t,
        n,
        j,
        a,
        _,
        H,
        E
      ) || e !== null && e.dependencies !== null && Jo(e.dependencies)) ? (D || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(a, H, E), typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(
        a,
        H,
        E
      )), typeof o.componentDidUpdate == "function" && (t.flags |= 4), typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = H), o.props = a, o.state = H, o.context = E, a = j) : (typeof o.componentDidUpdate != "function" || f === e.memoizedProps && _ === e.memoizedState || (t.flags |= 4), typeof o.getSnapshotBeforeUpdate != "function" || f === e.memoizedProps && _ === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return o = a, Pi(e, t), a = (t.flags & 128) !== 0, o || a ? (o = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : o.render(), t.flags |= 1, e !== null && a ? (t.child = Ai(
      t,
      e.child,
      null,
      u
    ), t.child = Ai(
      t,
      null,
      n,
      u
    )) : Un(e, t, n, u), t.memoizedState = o.state, e = t.child) : e = Rl(
      e,
      t,
      u
    ), e;
  }
  function em(e, t, n, a) {
    return yi(), t.flags |= 256, Un(e, t, n, a), t.child;
  }
  var Nc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Dc(e) {
    return { baseLanes: e, cachePool: Yh() };
  }
  function Bc(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Sa), e;
  }
  function tm(e, t, n) {
    var a = t.pendingProps, u = !1, o = (t.flags & 128) !== 0, f;
    if ((f = o) || (f = e !== null && e.memoizedState === null ? !1 : (Fn.current & 2) !== 0), f && (u = !0, t.flags &= -129), f = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (it) {
        if (u ? Zl(t) : Kl(), (e = jt) ? (e = Eg(
          e,
          Da
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Hl !== null ? { id: el, overflow: tl } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Bh(e), n.return = t, t.child = n, Hn = t, jt = null)) : e = null, e === null) throw Gl(t);
        return Bf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return o = a.children, a = a.fallback, u ? (Kl(), u = t.mode, o = gr(
        { mode: "hidden", children: o },
        u
      ), a = pi(
        a,
        u,
        n,
        null
      ), o.return = t, a.return = t, o.sibling = a, t.child = o, a = t.child, a.memoizedState = Dc(n), a.childLanes = Bc(
        e,
        f,
        n
      ), t.memoizedState = Nc, $u(null, a)) : (Zl(t), Uc(t, o));
    }
    var y = e.memoizedState;
    if (y !== null) {
      var E = y.dehydrated;
      if (E !== null)
        return Ny(
          e,
          t,
          o,
          f,
          a,
          E,
          y,
          n
        );
    }
    return u ? (Kl(), u = a.fallback, o = t.mode, y = e.child, E = y.sibling, a = wl(y, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = y.subtreeFlags & 1206910976, E !== null ? u = wl(E, u) : (u = pi(
      u,
      o,
      n,
      null
    ), u.flags |= 2), u.return = t, a.return = t, a.sibling = u, t.child = a, $u(null, a), a = t.child, u = e.child.memoizedState, u === null ? u = Dc(n) : (o = u.cachePool, o !== null ? (y = Cn._currentValue, o = o.parent !== y ? { parent: y, pool: y } : o) : o = Yh(), u = {
      baseLanes: u.baseLanes | n,
      cachePool: o
    }), a.memoizedState = u, a.childLanes = Bc(
      e,
      f,
      n
    ), t.memoizedState = Nc, $u(e.child, a)) : (Zl(t), n = e.child, e = n.sibling, n = wl(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (f = t.deletions, f === null ? (t.deletions = [e], t.flags |= 16) : f.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function Uc(e, t) {
    return t = gr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function gr(e, t) {
    return e = ca(22, e, null, t), e.lanes = 0, e;
  }
  function vr(e, t, n) {
    return Ai(t, e.child, null, n), e = Uc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function Ny(e, t, n, a, u, o, f, y) {
    if (n)
      return t.flags & 256 ? (Zl(t), t.flags &= -257, vr(
        e,
        t,
        y
      )) : t.memoizedState !== null ? (Kl(), t.child = e.child, t.flags |= 128, null) : (Kl(), o = u.fallback, f = t.mode, u = gr(
        { mode: "visible", children: u.children },
        f
      ), o = pi(
        o,
        f,
        y,
        null
      ), o.flags |= 2, u.return = t, o.return = t, u.sibling = o, t.child = u, Ai(t, e.child, null, y), u = t.child, u.memoizedState = Dc(y), u.childLanes = Bc(
        e,
        a,
        y
      ), t.memoizedState = Nc, $u(null, u));
    if (Zl(t), Bf(o)) {
      if (a = o.nextSibling && o.nextSibling.dataset, a) var E = a.dgst;
      return a = E, a !== "" && (u = Error(r(419)), u.stack = "", u.digest = a, qu({ value: u, source: null, stack: null })), vr(
        e,
        t,
        y
      );
    }
    if (On || xi(e, t, y, !1), a = (y & e.childLanes) !== 0, On || a) {
      if (Ql.current !== null)
        return vr(
          e,
          t,
          y
        );
      if (a = qt, a !== null && (u = Dl(
        a,
        y
      ), u !== 0 && u !== f.retryLane))
        throw f.retryLane = u, vi(e, u), ma(a, e, u), Oc;
      return Df(o) || Br(), vr(
        e,
        t,
        y
      );
    }
    return Df(o) ? (t.flags |= 192, t.child = e.child, null) : (e = f.treeContext, jt = Ua(o.nextSibling), Hn = t, it = !0, ql = null, Da = !1, e !== null && kh(t, e), t = Uc(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function nm(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Ko(e.return, t, n);
  }
  function am(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && ar(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function pr(e, t, n, a, u, o) {
    var f = e.memoizedState;
    f === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: u,
      treeForkCount: o
    } : (f.isBackwards = t, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = u, f.treeForkCount = o);
  }
  function Lc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function kc(e, t, n) {
    var a = t.pendingProps, u = a.revealOrder, o = a.tail;
    a = a.children;
    var f = Fn.current;
    if (t.flags & 128)
      return Zu(t, f), null;
    var y = (f & 2) !== 0;
    if (y ? (f = f & 1 | 2, t.flags |= 128) : f &= 1, Zu(t, f), u === "backwards" && e !== null ? (Lc(e), Un(e, t, a, n), Lc(e)) : Un(e, t, a, n), a = it ? Hu : 0, !y && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && nm(e, n, t);
        else if (e.tag === 19)
          nm(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "backwards":
        n = am(t.child), n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null, Lc(t)), pr(
          t,
          !0,
          u,
          null,
          o,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && ar(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = n, n = u, u = e;
        }
        pr(
          t,
          !0,
          n,
          null,
          o,
          a
        );
        break;
      case "together":
        pr(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = am(t.child), n === null ? (u = t.child, t.child = null) : (u = n.sibling, n.sibling = null), pr(
          t,
          !1,
          u,
          n,
          o,
          a
        );
    }
    return t.child;
  }
  function lm(e, t, n) {
    var a = t.pendingProps;
    return Xl(t, t.type, a.value), Un(e, t, a.children, n), t.child;
  }
  function Rl(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), Pl |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (xi(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(r(153));
    if (t.child !== null) {
      for (e = t.child, n = wl(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = wl(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Hc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && Jo(e)));
  }
  function Dy(e, t, n) {
    switch (t.tag) {
      case 3:
        Ln(t, t.stateNode.containerInfo), Xl(t, Cn, e.memoizedState.cache), yi();
        break;
      case 27:
      case 5:
        Nn(t);
        break;
      case 4:
        Ln(t, t.stateNode.containerInfo);
        break;
      case 10:
        Xl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, sc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Zl(t), t.flags |= 128, null;
          a = xi(
            e,
            t,
            n,
            !1
          );
          var u = t.child.childLanes;
          return a || (n & u) !== 0 ? tm(e, t, n) : (Zl(t), e = Rl(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        Zl(t);
        break;
      case 19:
        if (t.flags & 128)
          return kc(
            e,
            t,
            n
          );
        if (u = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (xi(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), u) {
          if (a)
            return kc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Zu(t, Fn.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, J0(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        Xl(t, Cn, e.memoizedState.cache);
    }
    return Rl(e, t, n);
  }
  function im(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        On = !0;
      else {
        if (!Hc(e, n) && (t.flags & 128) === 0)
          return On = !1, Dy(
            e,
            t,
            n
          );
        On = (e.flags & 131072) !== 0;
      }
    else
      On = !1, it && (t.flags & 1048576) !== 0 && Lh(t, Hu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Ti(t.elementType), t.type = e, typeof e == "function")
            Vs(e) ? (a = Ci(e, a), t.tag = 1, t = I0(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = _c(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === V) {
                t.tag = 11, t = Q0(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === de) {
                t.tag = 14, t = Z0(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (u === oe) {
                t.tag = 10, t.type = e, t = lm(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = Ae(e) || e, Error(r(306, t, ""));
          }
        }
        return t;
      case 0:
        return _c(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, u = Ci(
          a,
          t.pendingProps
        ), I0(
          e,
          t,
          a,
          u,
          n
        );
      case 3:
        e: {
          if (Ln(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(r(387));
          a = t.pendingProps;
          var o = t.memoizedState;
          u = o.element, lc(e, t), Qu(t, a, null, n);
          var f = t.memoizedState;
          if (a = f.cache, Xl(t, Cn, a), a !== o.cache && Ps(
            t,
            [Cn],
            n,
            !0
          ), Vu(), a = f.element, o.isDehydrated)
            if (o = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
              t = em(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== u) {
              u = Oa(
                Error(r(424)),
                t
              ), qu(u), t = em(
                e,
                t,
                a,
                n
              );
              break e;
            } else
              for (e = t.stateNode.containerInfo, e.nodeType === 9 ? e = e.body : e = e.nodeName === "HTML" ? e.ownerDocument.body : e, jt = Ua(e.firstChild), Hn = t, it = !0, ql = null, Da = !0, n = Jh(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (yi(), a === u) {
              t = Rl(
                e,
                t,
                n
              );
              break e;
            }
            Un(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Pi(e, t), e === null ? (n = Og(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : it || (t.stateNode = sg(
          t.type,
          t.pendingProps,
          pt.current,
          t
        )) : t.memoizedState = Og(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Nn(t), e === null && it && (a = t.stateNode = Ag(
          t.type,
          t.pendingProps,
          pt.current
        ), Hn = t, Da = !0, u = jt, ni(t.type) ? (Uf = u, jt = Ua(a.firstChild)) : jt = u), Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), Pi(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && it && ((u = a = jt) && (a = Rb(
          a,
          t.type,
          t.pendingProps,
          Da
        ), a !== null ? (t.stateNode = a, Hn = t, jt = Ua(a.firstChild), Da = !1, u = !0) : u = !1), u || Gl(t)), Nn(t), u = t.type, o = t.pendingProps, f = e !== null ? e.memoizedProps : null, a = o.children, Af(u, o) ? a = null : f !== null && Af(u, f) && (t.flags |= 32), t.memoizedState !== null && (u = dc(
          e,
          t,
          Sy,
          null,
          null,
          n
        ), vu._currentValue = u), Pi(e, t), Un(e, t, a, n), t.child;
      case 6:
        return e === null && it && ((e = n = jt) && (n = Cb(
          n,
          t.pendingProps,
          Da
        ), n !== null ? (t.stateNode = n, Hn = t, jt = null, e = !0) : e = !1), e || Gl(t)), null;
      case 13:
        return tm(e, t, n);
      case 4:
        return Ln(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Ai(
          t,
          null,
          a,
          n
        ) : Un(e, t, a, n), t.child;
      case 11:
        return Q0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, Pi(e, t), Un(e, t, a, n), t.child;
      case 8:
        return Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return lm(e, t, n);
      case 9:
        return u = t.type._context, a = t.pendingProps.children, wi(t), u = jn(u), a = a(u), t.flags |= 1, Un(e, t, a, n), t.child;
      case 14:
        return Z0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return K0(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return kc(e, t, n);
      case 31:
        return _y(e, t, n);
      case 22:
        return J0(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return wi(t), a = jn(Cn), e === null ? (u = tc(), u === null && (u = qt, o = Is(), u.pooledCache = o, o.refCount++, o !== null && (u.pooledCacheLanes |= n), u = o), t.memoizedState = { parent: a, cache: u }, ac(t), Xl(t, Cn, u)) : ((e.lanes & n) !== 0 && (lc(e, t), Qu(t, null, null, n), Vu()), u = e.memoizedState, o = t.memoizedState, u.parent !== a ? (u = { parent: a, cache: a }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Xl(t, Cn, a)) : (a = o.cache, Xl(t, Cn, a), a !== u.cache && Ps(
          t,
          [Cn],
          n,
          !0
        ))), Un(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : it && Qo(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Pi(e, t), Un(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(r(156, t.tag));
  }
  function Cl(e) {
    e.flags |= 4;
  }
  function qc(e, t, n, a, u) {
    var o;
    if ((o = (e.mode & 32) !== 0) && (o = n === null ? Bg(t, a) : Bg(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), o) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Gm()) e.flags |= 8192;
        else
          throw Mi = Io, nc;
    } else e.flags &= -16777217;
  }
  function um(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Ug(t))
      if (Gm()) e.flags |= 8192;
      else
        throw Mi = Io, nc;
  }
  function yr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? $a() : 536870912, e.lanes |= t, au |= t);
  }
  function Pu(e, t) {
    if (!it)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Yt(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags & 1206910976, a |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        n |= u.lanes | u.childLanes, a |= u.subtreeFlags, a |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function By(e, t, n) {
    var a = t.pendingProps;
    switch (Ks(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Yt(t), null;
      case 1:
        return Yt(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Tl(Cn), Vt(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Vi(t) ? Cl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ws())), Yt(t), null;
      case 26:
        var u = t.type, o = t.memoizedState;
        return e === null ? (Cl(t), o !== null ? (Yt(t), um(t, o)) : (Yt(t), qc(
          t,
          u,
          null,
          a,
          n
        ))) : o ? o !== e.memoizedState ? (Cl(t), Yt(t), um(t, o)) : (Yt(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Cl(t), Yt(t), qc(
          t,
          u,
          e,
          a,
          n
        )), null;
      case 27:
        if (cn(t), n = pt.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Cl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Yt(t), t.subtreeFlags &= -33554433, null;
          }
          e = Ze.current, Vi(t) ? Hh(t) : (e = Ag(u, a, n), t.stateNode = e, Cl(t));
        }
        return Yt(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (cn(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Cl(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(r(166));
            return Yt(t), t.subtreeFlags &= -33554433, null;
          }
          if (o = Ze.current, Vi(t))
            Hh(t);
          else {
            var f = so(
              pt.current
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
            o[b] = t, o[S] = a;
            e: for (f = t.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                o.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                f.child.return = f, f = f.child;
                continue;
              }
              if (f === t) break e;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === t)
                  break e;
                f = f.return;
              }
              f.sibling.return = f.return, f = f.sibling;
            }
            t.stateNode = o;
            e: switch (Qn(o, u, a), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Cl(t);
          }
        }
        return Yt(t), t.subtreeFlags &= -33554433, qc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Cl(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(r(166));
          if (e = pt.current, Vi(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, u = Hn, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  a = u.memoizedProps;
              }
            e[b] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || ig(e.nodeValue, n)), e || Gl(t, !0);
          } else
            e = so(e).createTextNode(
              a
            ), e[b] = t, t.stateNode = e;
        }
        return Yt(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Vi(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(r(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(r(557));
              e[b] = t;
            } else
              yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Yt(t), e = !1;
          } else
            n = Ws(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (ba(t), t) : (ba(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(r(558));
        }
        return Yt(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = Vi(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(r(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
              u[b] = t;
            } else
              yi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Yt(t), u = !1;
          } else
            u = Ws(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (ba(t), t) : (ba(t), null);
        }
        return ba(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, u = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (u = a.alternate.memoizedState.cachePool.pool), o = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (o = a.memoizedState.cachePool.pool), o !== u && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), yr(t, t.updateQueue), Yt(t), null);
      case 4:
        return Vt(), e === null && wf(t.stateNode.containerInfo), t.flags |= 67108864, Yt(t), null;
      case 10:
        return Tl(t.type), Yt(t), null;
      case 19:
        if (cc(t), a = t.memoizedState, a === null) return Yt(t), null;
        if (u = (t.flags & 128) !== 0, o = a.rendering, o === null)
          if (u) Pu(a, !1);
          else {
            if (bn !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (o = ar(e), o !== null) {
                  for (t.flags |= 128, Pu(a, !1), e = o.updateQueue, t.updateQueue = e, yr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Dh(n, e), n = n.sibling;
                  return Zu(
                    t,
                    Fn.current & 1 | 2
                  ), it && Sl(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && ze() > Or && (t.flags |= 128, u = !0, Pu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = ar(o), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, yr(t, e), Pu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !o.alternate && !it)
                return Yt(t), null;
            } else
              2 * ze() - a.renderingStartTime > Or && n !== 536870912 && (t.flags |= 128, u = !0, Pu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (o.sibling = t.child, t.child = o) : (e = a.last, e !== null ? e.sibling = o : t.child = o, a.last = o);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = ze(), e.sibling = null, o = Fn.current, o = u ? o & 1 | 2 : o & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || it ? Zu(t, o) : (n = o, Re(Yn, t), Re(Fn, n), Wn === null && (Wn = t)), it && Sl(t, a.treeForkCount), e;
        }
        return Yt(t), null;
      case 22:
      case 23:
        return ba(t), rc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Yt(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Yt(t), n = t.updateQueue, n !== null && yr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && ht(Ei), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Tl(Cn), Yt(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Yt(t), null;
    }
    throw Error(r(156, t.tag));
  }
  function Uy(e, t) {
    switch (Ks(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Tl(Cn), Vt(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return cn(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (ba(t), t.alternate === null)
            throw Error(r(340));
          yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (ba(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(r(340));
          yi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return cc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Vt(), null;
      case 10:
        return Tl(t.type), null;
      case 22:
      case 23:
        return ba(t), rc(), e !== null && ht(Ei), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Tl(Cn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function om(e, t) {
    switch (Ks(t), t.tag) {
      case 3:
        Tl(Cn), Vt();
        break;
      case 26:
      case 27:
      case 5:
        cn(t);
        break;
      case 4:
        Vt();
        break;
      case 31:
        t.memoizedState !== null && ba(t);
        break;
      case 13:
        ba(t);
        break;
      case 19:
        cc(t);
        break;
      case 10:
        Tl(t.type);
        break;
      case 22:
      case 23:
        ba(t), rc(), e !== null && ht(Ei);
        break;
      case 24:
        Tl(Cn);
    }
  }
  function Iu(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var o = n.create, f = n.inst;
            a = o(), f.destroy = a;
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (y) {
      Ct(t, t.return, y);
    }
  }
  function Jl(e, t, n) {
    try {
      var a = t.updateQueue, u = a !== null ? a.lastEffect : null;
      if (u !== null) {
        var o = u.next;
        a = o;
        do {
          if ((a.tag & e) === e) {
            var f = a.inst, y = f.destroy;
            if (y !== void 0) {
              f.destroy = void 0, u = t;
              var E = n, D = y;
              try {
                D();
              } catch (j) {
                Ct(
                  u,
                  E,
                  j
                );
              }
            }
          }
          a = a.next;
        } while (a !== o);
      }
    } catch (j) {
      Ct(t, t.return, j);
    }
  }
  function rm(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        $h(t, n);
      } catch (a) {
        Ct(e, e.return, a);
      }
    }
  }
  function sm(e, t, n) {
    n.props = Ci(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ct(e, t, a);
    }
  }
  function nl(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, o = bl(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== o) && (u.ref = vg(o)), a = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var f = new Ta(e);
              p(
                e.child,
                !1,
                Mb,
                f,
                void 0,
                void 0
              ), e.stateNode = f;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (y) {
      Ct(e, t, y);
    }
  }
  function Vn(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (u) {
          Ct(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (u) {
          Ct(e, t, u);
        }
      else n.current = null;
  }
  function br(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Sg(
          e.stateNode,
          t[n]
        );
  }
  function cm(e) {
    for (var t = e.return; t !== null && (Xc(t) && Sg(e.stateNode, t.stateNode), !Gc(t)); )
      t = t.return;
  }
  function eo(e) {
    for (var t = e.return; t !== null && (Xc(t) && Ab(e.stateNode, t.stateNode), !Gc(t)); )
      t = t.return;
  }
  function Gc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Xc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function jc(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (u) {
      Ct(e, e.return, u);
    }
  }
  function Yc(e, t, n) {
    try {
      var a = e.stateNode;
      ob(a, e.type, n, t), a[S] = t;
    } catch (u) {
      Ct(e, e.return, u);
    }
  }
  function fm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && ni(e.type) || e.tag === 4;
  }
  function Fc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || fm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && ni(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Vc(e, t, n, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(u, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(u), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = vt)), br(e, a), Ge = !0;
    else if (u !== 4 && (u === 27 && (br(e, a), a = null, ni(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (Vc(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        Vc(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function xr(e, t, n, a) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? n.insertBefore(u, t) : n.appendChild(u), br(e, a), Ge = !0;
    else if (u !== 4 && (u === 27 && (br(e, a), a = null, ni(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (xr(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        xr(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function dm(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      Qn(t, a, n), t[b] = e, t[S] = n;
    } catch (o) {
      Ct(e, e.return, o);
    }
  }
  var wr = !1, xa = null;
  function hm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (wr = !0);
  }
  var al = null;
  function mm() {
    var e = al;
    return al = null, e;
  }
  var fa = 0;
  function Ii(e, t, n, a, u) {
    return fa = 0, gm(
      e.child,
      t,
      n,
      a,
      u
    );
  }
  function gm(e, t, n, a, u) {
    for (var o = !1; e !== null; ) {
      if (e.tag === 5) {
        var f = e.stateNode;
        if (a !== null) {
          var y = zf(f);
          a.push(y), y.view && (o = !0);
        } else
          o || zf(f).view && (o = !0);
        wr = !0, mg(
          f,
          fa === 0 ? t : t + "_" + fa,
          n
        ), fa++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || gm(
        e.child,
        t,
        n,
        a,
        u
      ) && (o = !0));
      e = e.sibling;
    }
    return o;
  }
  function ll(e, t) {
    for (; e !== null; )
      e.tag === 5 ? gg(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || ll(
        e.child,
        t
      )), e = e.sibling;
  }
  function Sr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Sr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(r(544));
          var n = t.name;
          t = xl(t.default, t.share), t !== "none" && (Ii(
            e,
            n,
            t,
            null,
            !1
          ) || ll(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Qc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, u = bl(a, n), o = xl(
        a.default,
        n.paired ? a.share : a.enter
      );
      o !== "none" ? Ii(e, u, o, null, !1) ? (Sr(e), n.paired || t || ou(e, a.onEnter)) : ll(e.child, !1) : Sr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Qc(e, t), e = e.sibling;
    else Sr(e);
  }
  function Zc(e) {
    if (xa !== null && xa.size !== 0) {
      var t = xa;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var u = t.get(a);
                if (u !== void 0) {
                  var o = xl(
                    n.default,
                    n.share
                  );
                  if (o !== "none" && (Ii(
                    e,
                    a,
                    o,
                    null,
                    !1
                  ) ? (o = e.stateNode, u.paired = o, o.paired = u, ou(e, n.onShare)) : ll(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Zc(e);
          }
          e = e.sibling;
        }
    }
  }
  function Kc(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = bl(t, e.stateNode), a = xa !== null ? xa.get(n) : void 0, u = xl(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Ii(e, n, u, null, !1) ? a !== void 0 ? (u = e.stateNode, a.paired = u, u.paired = a, xa.delete(n), ou(e, t.onShare)) : ou(e, t.onExit) : ll(e.child, !1)), xa !== null && Zc(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Kc(e), e = e.sibling;
    else
      xa !== null && Zc(e);
  }
  function vm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = bl(t, e.stateNode);
        t = xl(t.default, t.update), e.flags &= -5, t !== "none" && Ii(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && vm(e);
      e = e.sibling;
    }
  }
  function Jc(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, ll(e.child, !1));
          }
          Jc(e);
        }
        e = e.sibling;
      }
  }
  function Er(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, ll(e.child, !1), Jc(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Er(e), e = e.sibling;
    else Jc(e);
  }
  function pm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? ll(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && pm(e), e = e.sibling;
  }
  function Wc(e, t, n, a, u, o, f) {
    for (var y = !1; t !== null; ) {
      if (t.tag === 5) {
        var E = t.stateNode;
        if (o !== null && fa < o.length) {
          var D = o[fa], j = zf(E);
          (D.view || j.view) && (y = !0);
          var P;
          if (P = (e.flags & 4) === 0)
            if (j.clip) P = !0;
            else {
              P = D.rect;
              var _ = j.rect;
              P = P.y !== _.y || P.x !== _.x || P.height !== _.height || P.width !== _.width;
            }
          P && (e.flags |= 4), j.abs ? j = !D.abs : (D = D.rect, j = j.rect, j = D.height !== j.height || D.width !== j.width), j && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && mg(
          E,
          fa === 0 ? n : n + "_" + fa,
          u
        ), y && (e.flags & 4) !== 0 || (al === null && (al = []), al.push(
          E,
          fa === 0 ? a : a + "_" + fa,
          t.memoizedProps
        )), fa++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && f ? e.flags |= t.flags & 32 : Wc(
        e,
        t.child,
        n,
        a,
        u,
        o,
        f
      ) && (y = !0));
      t = t.sibling;
    }
    return y;
  }
  function ym(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, u = bl(n, a), o = xl(n.default, n.update), f;
        f = e.memoizedState, e.memoizedState = null, a = e;
        var y = e.child;
        fa = 0, u = Wc(
          a,
          y,
          u,
          u,
          o,
          f,
          !1
        ), (e.flags & 4) !== 0 && u && ou(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && ym(e);
      e = e.sibling;
    }
  }
  var qn = !1, Tt = !1, il = !1, $c = !1, bm = typeof WeakSet == "function" ? WeakSet : Set, Gn = null, ul = !1, to = !1, Tr = !1, Pc = !1;
  function Ly(e, t, n) {
    if (e = e.containerInfo, Tf = pu, e = Eh(e), Hs(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var u = a.getSelection && a.getSelection();
          if (u && u.rangeCount !== 0) {
            a = u.anchorNode;
            var o = u.anchorOffset, f = u.focusNode;
            u = u.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break e;
            }
            var y = 0, E = -1, D = -1, j = 0, P = 0, _ = e, H = null;
            t: for (; ; ) {
              for (var be; _ !== a || o !== 0 && _.nodeType !== 3 || (E = y + o), _ !== f || u !== 0 && _.nodeType !== 3 || (D = y + u), _.nodeType === 3 && (y += _.nodeValue.length), (be = _.firstChild) !== null; )
                H = _, _ = be;
              for (; ; ) {
                if (_ === e) break t;
                if (H === a && ++j === o && (E = y), H === f && ++P === u && (D = y), (be = _.nextSibling) !== null) break;
                _ = H, H = _.parentNode;
              }
              _ = be;
            }
            a = E === -1 || D === -1 ? null : { start: E, end: D };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Mf = { focusedElem: e, selectionRange: a }, pu = !1, n = (n & 335544064) === n, Gn = t, t = n ? 9270 : 1024; Gn !== null; ) {
      if (e = Gn, n && (a = e.deletions, a !== null))
        for (o = 0; o < a.length; o++)
          n && Kc(a[o]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && hm(e), Mr(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Kc(a), Mr(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && hm(e), Mr(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, Gn = a) : (n && vm(e), Mr(n));
      }
    }
    xa = null;
  }
  function Mr(e) {
    for (; Gn !== null; ) {
      var t = Gn, n = e, a = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && a !== null) {
            n = void 0, u = a.memoizedProps, a = a.memoizedState;
            var o = t.stateNode;
            try {
              var f = Ci(
                t.type,
                u
              );
              n = o.getSnapshotBeforeUpdate(
                f,
                a
              ), o.__reactInternalSnapshotBeforeUpdate = n;
            } catch (y) {
              Ct(t, t.return, y);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              Nf(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Nf(a);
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
          ), u = t.memoizedProps, u = xl(u.default, u.update), u !== "none" && Ii(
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
      if (a = t.sibling, a !== null) {
        a.return = t.return, Gn = a;
        break;
      }
      Gn = t.return;
    }
  }
  function xm(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        ol(e, n), a & 4 && Iu(5, n);
        break;
      case 1:
        if (ol(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (f) {
              Ct(n, n.return, f);
            }
          else {
            var u = Ci(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (f) {
              Ct(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && rm(n), a & 512 && nl(n, n.return);
        break;
      case 3:
        if (ol(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            $h(e, t);
          } catch (f) {
            Ct(n, n.return, f);
          }
        }
        break;
      case 27:
        t === null && a & 4 && dm(n);
      case 26:
      case 5:
        ol(e, n), t === null && a & 4 && jc(n), a & 512 && nl(n, n.return);
        break;
      case 12:
        ol(e, n);
        break;
      case 31:
        ol(e, n), a & 4 && Tm(e, n);
        break;
      case 13:
        ol(e, n), a & 4 && Mm(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ky.bind(
          null,
          n
        ), zb(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || qn, !a) {
          var o = t !== null && t.memoizedState !== null || Tt;
          t = qn, u = Tt, qn = a, (Tt = o) && !u ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Za(
            e,
            n,
            a
          )) : ol(e, n), qn = t, Tt = u;
        }
        break;
      case 30:
        ol(e, n), a & 512 && nl(n, n.return);
        break;
      case 7:
        a & 512 && nl(n, n.return);
      default:
        ol(e, n);
    }
  }
  function Ic(e, t) {
    for (e = e.child; e !== null; )
      wm(e, t), e = e.sibling;
  }
  function wm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var u = e.stateNode, o = e.memoizedProps.style, f = o != null && o.hasOwnProperty("display") ? o.display : null;
            u.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (E) {
          Ct(e, e.return, E);
        }
        ef(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ge = !0;
        } catch (E) {
          Ct(e, e.return, E);
        }
        break;
      case 18:
        try {
          var y = e.stateNode;
          t ? hg(y, !0) : hg(e.stateNode, !1);
        } catch (E) {
          Ct(e, e.return, E);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Ic(e, t);
        break;
      default:
        Ic(e, t);
    }
  }
  function ef(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              wm(n, a);
              break e;
            case 22:
              n.memoizedState === null && ef(n, a);
              break e;
            default:
              ef(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Sm(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Sm(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ce(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var rn = null, da = !1;
  function Va(e, t, n) {
    for (n = n.child; n !== null; )
      Em(e, t, n), n = n.sibling;
  }
  function Em(e, t, n) {
    if (Pt && typeof Pt.onCommitFiberUnmount == "function")
      try {
        Pt.onCommitFiberUnmount($t, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Tt || Vn(n, t), Va(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Tt && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Tt || Vn(n, t), eo(n);
        var a = rn, u = da;
        ni(n.type) && (rn = n.stateNode, da = !1), Va(
          e,
          t,
          n
        ), Rg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), rn = a, da = u;
        break;
      case 5:
        Tt || Vn(n, t), eo(n);
      case 6:
        if (n.tag === 6 && eo(n), a = rn, u = da, rn = null, Va(
          e,
          t,
          n
        ), rn = a, da = u, rn !== null)
          if (da)
            try {
              (rn.nodeType === 9 ? rn.body : rn.nodeName === "HTML" ? rn.ownerDocument.body : rn).removeChild(n.stateNode), Ge = !0;
            } catch (o) {
              Ct(
                n,
                t,
                o
              );
            }
          else
            try {
              rn.removeChild(n.stateNode), Ge = !0;
            } catch (o) {
              Ct(
                n,
                t,
                o
              );
            }
        break;
      case 18:
        rn !== null && (da ? (e = rn, dg(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), yu(e)) : dg(rn, n.stateNode));
        break;
      case 4:
        a = rn, u = da, rn = n.stateNode.containerInfo, da = !0, Va(
          e,
          t,
          n
        ), rn = a, da = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Jl(2, n, t), Tt || Jl(4, n, t), Va(
          e,
          t,
          n
        );
        break;
      case 1:
        Tt || (Vn(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && sm(
          n,
          t,
          a
        )), Va(
          e,
          t,
          n
        );
        break;
      case 21:
        Va(
          e,
          t,
          n
        );
        break;
      case 22:
        Tt = (a = Tt) || n.memoizedState !== null, Va(
          e,
          t,
          n
        ), Tt = a;
        break;
      case 30:
        Vn(n, t), Va(
          e,
          t,
          n
        );
        break;
      case 7:
        Tt || Vn(n, t), Va(
          e,
          t,
          n
        );
        break;
      default:
        Va(
          e,
          t,
          n
        );
    }
  }
  function Tm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        yu(e);
      } catch (n) {
        Ct(t, t.return, n);
      }
    }
  }
  function Mm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        yu(e);
      } catch (n) {
        Ct(t, t.return, n);
      }
  }
  function ky(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new bm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new bm()), t;
      default:
        throw Error(r(435, e.tag));
    }
  }
  function Ar(e, t) {
    var n = ky(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var u = Jy.bind(null, e, a);
        a.then(u, u);
      }
    });
  }
  function oa(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var u = 0; u < a.length; u++) {
        var o = a[u], f = e, y = t, E = y;
        e: for (; E !== null; ) {
          switch (E.tag) {
            case 27:
              if (ni(E.type)) {
                rn = E.stateNode, da = !1;
                break e;
              }
              break;
            case 5:
              rn = E.stateNode, da = !1;
              break e;
            case 3:
            case 4:
              rn = E.stateNode.containerInfo, da = !0;
              break e;
          }
          E = E.return;
        }
        if (rn === null) throw Error(r(160));
        Em(f, y, o), rn = null, da = !1, f = o.alternate, f !== null && (f.return = null), o.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        Am(t, e, n), t = t.sibling;
  }
  var Qa = null;
  function Am(e, t, n) {
    var a = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var o = 0; o < a.length; o++) {
            var f = a[o];
            f.ref.impl = f.nextImpl;
          }
        oa(t, e, n), ra(e), u & 4 && (Jl(3, e, e.return), Iu(3, e), Jl(5, e, e.return));
        break;
      case 1:
        oa(t, e, n), ra(e), u & 512 && (Tt || a === null || Vn(a, a.return)), u & 64 && qn && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (o = Qa, oa(t, e, n), ra(e), u & 512 && (Tt || a === null || Vn(a, a.return)), u & 4)
          if (u = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (qn)
                  e.stateNode = sg(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, u = o.ownerDocument || o;
                    t: switch (t) {
                      case "title":
                        a = u.getElementsByTagName("title")[0], (!a || a[ne] || a[b] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = u.createElement(t), u.head.insertBefore(
                          a,
                          u.querySelector("head > title")
                        )), Qn(a, t, n), a[b] = e, Ve(a), t = a;
                        break e;
                      case "link":
                        if (o = Dg(
                          "link",
                          "href",
                          u
                        ).get(t + (n.href || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              o.splice(f, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Qn(a, t, n), u.head.appendChild(a);
                        break;
                      case "meta":
                        if (o = Dg(
                          "meta",
                          "content",
                          u
                        ).get(t + (n.content || ""))) {
                          for (f = 0; f < o.length; f++)
                            if (a = o[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              o.splice(f, 1);
                              break t;
                            }
                        }
                        a = u.createElement(t), Qn(a, t, n), u.head.appendChild(a);
                        break;
                      default:
                        throw Error(r(468, t));
                    }
                    a[b] = e, Ve(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                qn || qf(o, e.type, e.stateNode);
            else
              e.stateNode = Ng(
                o,
                n,
                e.memoizedProps
              );
          else
            u !== n ? (u === null ? (t = a.stateNode, t === null || Tt || t.parentNode.removeChild(t)) : u.count--, n === null ? qn || qf(o, e.type, e.stateNode) : Ng(o, n, e.memoizedProps)) : n === null && e.stateNode !== null && Yc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        oa(t, e, n), ra(e), u & 512 && (Tt || a === null || Vn(a, a.return)), a !== null && u & 4 && Yc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (o = il, il = !1, oa(t, e, n), il = o, ra(e), u & 512 && (Tt || a === null || Vn(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            Xa(t, ""), Ge = !0;
          } catch (j) {
            Ct(e, e.return, j);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, Yc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), u & 1024 && ($c = !0);
        break;
      case 6:
        if (oa(t, e, n), ra(e), u & 4) {
          if (e.stateNode === null)
            throw Error(r(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ge = !0;
          } catch (j) {
            Ct(e, e.return, j);
          }
        }
        break;
      case 3:
        if (Ge = !1, Xr = null, o = Qa, Qa = co(t.containerInfo), oa(t, e, n), Qa = o, ra(e), u & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            yu(t.containerInfo);
          } catch (j) {
            Ct(e, e.return, j);
          }
        $c && ($c = !1, Rm(e)), Ge = !1;
        break;
      case 4:
        u = il, il = qn, a = Sn(), o = Qa, Qa = co(
          e.stateNode.containerInfo
        ), oa(t, e, n), ra(e), Qa = o, Ge && to && (Tr = !0), Ge = a, il = u;
        break;
      case 12:
        oa(t, e, n), ra(e);
        break;
      case 31:
        oa(t, e, n), ra(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ar(e, t)));
        break;
      case 13:
        oa(t, e, n), ra(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (zr = ze()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ar(e, t)));
        break;
      case 22:
        o = e.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var y = qn, E = Tt, D = il;
        qn = y || o, il = D || o, Tt = E || f, oa(t, e, n), Tt = E, il = D, qn = y, ra(e), u & 8192 && (t = e.stateNode, t._visibility = o ? t._visibility & -2 : t._visibility | 1, !o || a === null || f || qn || Tt || (t = f || Tt, n = qn, a = Tt, qn = o || qn, Tt = t, Wl(e, 2), qn = n, Tt = a), !o && il || Ic(e, o)), u & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, Ar(e, n))));
        break;
      case 19:
        oa(t, e, n), ra(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, Ar(e, t)));
        break;
      case 30:
        u & 512 && (Tt || a === null || Vn(a, a.return)), u = Sn(), o = to, f = (n & 335544064) === n, y = e.memoizedProps, to = f && xl(
          y.default,
          y.update
        ) !== "none", oa(t, e, n), ra(e), f && a !== null && Ge && (e.flags |= 4), to = o, Ge = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Tt || a === null || Vn(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        oa(t, e, n), ra(e);
    }
  }
  function ra(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (fm(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var u = e.return; u !== null; ) {
          if (Xc(u)) {
            var o = u.stateNode;
            a === null ? a = [o] : a.push(o);
          }
          if (Gc(u)) break;
          u = u.return;
        }
        var f = a;
        if (n == null) throw Error(r(160));
        switch (n.tag) {
          case 27:
            var y = n.stateNode, E = Fc(e);
            xr(
              e,
              E,
              y,
              f
            );
            break;
          case 5:
            var D = n.stateNode;
            n.flags & 32 && (Xa(D, ""), n.flags &= -33);
            var j = Fc(e);
            xr(
              e,
              j,
              D,
              f
            );
            break;
          case 3:
          case 4:
            var P = n.stateNode.containerInfo, _ = Fc(e);
            Vc(
              e,
              _,
              P,
              f
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (H) {
        Ct(e, e.return, H);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Rm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Rm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, pu = !0, t.reset(), pu = !1), e = e.sibling;
      }
  }
  function eu(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Cm(t, e), t = t.sibling;
    else ym(t);
  }
  function Cm(e, t) {
    var n = e.alternate;
    if (n === null) Qc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Pc = ul = !1, mm(), eu(t, e), !ul && !Tr) {
            if (e = al, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var u = e[a + 1];
                gg(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), Pc = !0;
          }
          al = null;
          break;
        case 5:
          eu(t, e);
          break;
        case 4:
          a = ul, ul = !1, eu(t, e), ul && (Tr = !0), ul = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Qc(e, !1) : eu(t, e));
          break;
        case 30:
          a = ul, u = mm(), ul = !1, eu(t, e), ul && (e.flags |= 4);
          var o = e.memoizedProps, f = e.stateNode;
          t = bl(o, f), f = bl(n.memoizedProps, f);
          var y = xl(o.default, o.update);
          y === "none" ? t = !1 : (o = n.memoizedState, n.memoizedState = null, n = e.child, fa = 0, t = Wc(
            e,
            n,
            t,
            f,
            y,
            o,
            !0
          ), fa !== (o === null ? 0 : o.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (ou(
            e,
            e.memoizedProps.onUpdate
          ), al = u) : u !== null && (u.push.apply(u, al), al = u), ul = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          eu(t, e);
      }
  }
  function ol(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        xm(e, t.alternate, t), t = t.sibling;
  }
  function Wl(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Jl(4, n, n.return), Wl(
            n,
            a
          );
          break;
        case 1:
          Vn(n, n.return);
          var u = n.stateNode;
          typeof u.componentWillUnmount == "function" && sm(
            n,
            n.return,
            u
          ), Wl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Rg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          Vn(n, n.return), n.tag !== 5 && n.tag !== 27 || eo(n), Wl(
            n,
            a
          );
          break;
        case 6:
          eo(n);
          break;
        case 26:
          Vn(n, n.return), u = n.stateNode, n.memoizedState !== null || u === null || Tt || u.parentNode.removeChild(u), Wl(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Wl(
            n,
            a
          );
          break;
        case 30:
          Vn(n, n.return), Wl(
            n,
            a
          );
          break;
        case 7:
          Vn(n, n.return);
        default:
          Wl(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function Za(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, u = e, o = t, f = o.flags, y = (n & 1) !== 0;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          Za(
            u,
            o,
            n
          ), Iu(4, o);
          break;
        case 1:
          if (Za(
            u,
            o,
            n
          ), a = o, u = a.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (j) {
              Ct(a, a.return, j);
            }
          if (a = o, u = a.updateQueue, u !== null) {
            var E = a.stateNode;
            try {
              var D = u.shared.hiddenCallbacks;
              if (D !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < D.length; u++)
                  Wh(D[u], E);
            } catch (j) {
              Ct(a, a.return, j);
            }
          }
          y && f & 64 && rm(o), nl(o, o.return);
          break;
        case 27:
          (n & 2) !== 0 && dm(o);
        case 5:
          o.tag !== 5 && o.tag !== 27 || cm(o), Za(
            u,
            o,
            n
          ), y && a === null && f & 4 && jc(o), nl(o, o.return);
          break;
        case 6:
          cm(o);
          break;
        case 26:
          E = o.stateNode, o.memoizedState !== null || E === null || qn || qf(
            co(E.ownerDocument),
            o.type,
            E
          ), Za(
            u,
            o,
            n
          ), y && a === null && f & 4 && jc(o), nl(o, o.return);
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
          ), y && f & 4 && Tm(u, o);
          break;
        case 13:
          Za(
            u,
            o,
            n
          ), y && f & 4 && Mm(u, o);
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
      t = t.sibling;
    }
  }
  function tf(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Gu(n));
  }
  function nf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Gu(e));
  }
  function Ba(e, t, n, a) {
    var u = (n & 335544064) === n;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        zm(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else u && pm(t);
  }
  function zm(e, t, n, a) {
    var u = (n & 335544064) === n;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && Er(t);
    var o = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Ba(
          e,
          t,
          n,
          a
        ), o & 2048 && Iu(9, t);
        break;
      case 1:
        Ba(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        Ba(
          e,
          t,
          n,
          a
        ), u && Pc && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), o & 2048 && (o = null, t.alternate !== null && (o = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== o && (t.refCount++, o != null && Gu(o)));
        break;
      case 12:
        if (o & 2048) {
          Ba(
            e,
            t,
            n,
            a
          ), o = t.stateNode;
          try {
            var f = t.memoizedProps, y = f.id, E = f.onPostCommit;
            typeof E == "function" && E(
              y,
              t.alternate === null ? "mount" : "update",
              o.passiveEffectDuration,
              -0
            );
          } catch (D) {
            Ct(t, t.return, D);
          }
        } else
          Ba(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        Ba(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        Ba(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = t.stateNode, y = t.alternate, t.memoizedState !== null ? (u && y !== null && y.memoizedState === null && Er(y), f._visibility & 2 ? Ba(
          e,
          t,
          n,
          a
        ) : no(
          e,
          t
        )) : (u && y !== null && y.memoizedState !== null && Er(t), f._visibility & 2 ? Ba(
          e,
          t,
          n,
          a
        ) : (f._visibility |= 2, tu(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), o & 2048 && tf(y, t);
        break;
      case 24:
        Ba(
          e,
          t,
          n,
          a
        ), o & 2048 && nf(t.alternate, t);
        break;
      case 30:
        u && (o = t.alternate, o !== null && (ll(o.child, !0), ll(t.child, !0))), Ba(
          e,
          t,
          n,
          a
        );
        break;
      default:
        Ba(
          e,
          t,
          n,
          a
        );
    }
  }
  function tu(e, t, n, a, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var o = e, f = t, y = n, E = a, D = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          tu(
            o,
            f,
            y,
            E,
            u
          ), Iu(8, f);
          break;
        case 23:
          break;
        case 22:
          var j = f.stateNode;
          f.memoizedState !== null ? j._visibility & 2 ? tu(
            o,
            f,
            y,
            E,
            u
          ) : no(
            o,
            f
          ) : (j._visibility |= 2, tu(
            o,
            f,
            y,
            E,
            u
          )), u && D & 2048 && tf(
            f.alternate,
            f
          );
          break;
        case 24:
          tu(
            o,
            f,
            y,
            E,
            u
          ), u && D & 2048 && nf(f.alternate, f);
          break;
        default:
          tu(
            o,
            f,
            y,
            E,
            u
          );
      }
      t = t.sibling;
    }
  }
  function no(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, u = a.flags;
        switch (a.tag) {
          case 22:
            no(n, a), u & 2048 && tf(
              a.alternate,
              a
            );
            break;
          case 24:
            no(n, a), u & 2048 && nf(a.alternate, a);
            break;
          default:
            no(n, a);
        }
        t = t.sibling;
      }
  }
  var zi = 8192;
  function Oi(e, t, n) {
    if (e.subtreeFlags & zi)
      for (e = e.child; e !== null; )
        Om(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Om(e, t, n) {
    switch (e.tag) {
      case 26:
        Oi(
          e,
          t,
          n
        ), e.flags & zi && (e.memoizedState !== null ? Yb(
          n,
          Qa,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && kg(n, e)));
        break;
      case 5:
        Oi(
          e,
          t,
          n
        ), e.flags & zi && (e = e.stateNode, (t & 335544128) === t && kg(n, e));
        break;
      case 3:
      case 4:
        var a = Qa;
        Qa = co(e.stateNode.containerInfo), Oi(
          e,
          t,
          n
        ), Qa = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = zi, zi = 16777216, Oi(
          e,
          t,
          n
        ), zi = a) : Oi(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & zi) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var u = e.stateNode;
          u.paired = null, xa === null && (xa = /* @__PURE__ */ new Map()), xa.set(a, u);
        }
        Oi(
          e,
          t,
          n
        );
        break;
      default:
        Oi(
          e,
          t,
          n
        );
    }
  }
  function _m(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function ao(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Gn = a, Dm(
            a,
            e
          );
        }
      _m(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Nm(e), e = e.sibling;
  }
  function Nm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ao(e), e.flags & 2048 && Jl(9, e, e.return);
        break;
      case 3:
        ao(e);
        break;
      case 12:
        ao(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Rr(e)) : ao(e);
        break;
      default:
        ao(e);
    }
  }
  function Rr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          Gn = a, Dm(
            a,
            e
          );
        }
      _m(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Jl(8, t, t.return), Rr(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Rr(t));
          break;
        default:
          Rr(t);
      }
      e = e.sibling;
    }
  }
  function Dm(e, t) {
    for (; Gn !== null; ) {
      var n = Gn;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Jl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Gu(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, Gn = a;
      else
        e: for (n = e; Gn !== null; ) {
          a = Gn;
          var u = a.sibling, o = a.return;
          if (Sm(a), a === n) {
            Gn = null;
            break e;
          }
          if (u !== null) {
            u.return = o, Gn = u;
            break e;
          }
          Gn = o;
        }
    }
  }
  var Hy = {
    getCacheForType: function(e) {
      var t = jn(Cn), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return jn(Cn).controller.signal;
    }
  }, qy = typeof WeakMap == "function" ? WeakMap : Map, St = 0, qt = null, ot = null, ct = 0, Rt = 0, wa = null, $l = !1, nu = !1, af = !1, zl = 0, bn = 0, Pl = 0, _i = 0, Cr = 0, Sa = 0, au = 0, lo = null, ha = null, lf = !1, zr = 0, Bm = 0, Or = 1 / 0, _r = null, Il = null, hn = 0, Ka = null, Ni = null, rl = 0, uf = 0, of = null, Um = null, lu = null, iu = null, uu = null, io = 0, Nr = null;
  function Ea() {
    return (St & 2) !== 0 && ct !== 0 ? ct & -ct : ue.T !== null ? pf() : gl();
  }
  function Lm() {
    if (Sa === 0)
      if ((ct & 536870912) === 0 || it) {
        var e = An;
        An <<= 1, (An & 3932160) === 0 && (An = 262144), Sa = e;
      } else Sa = 536870912;
    return e = Yn.current, e !== null && (e.flags |= 32), Sa;
  }
  function ou(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = vg(
        bl(e.memoizedProps, n)
      )), iu === null && (iu = []), iu.push(t.bind(null, a));
    }
  }
  function ma(e, t, n) {
    (e === qt && (Rt === 2 || Rt === 9) || e.cancelPendingCommit !== null) && (ru(e, 0), ei(
      e,
      ct,
      Sa,
      !1
    )), vn(e, n), ((St & 2) === 0 || e !== qt) && (e === qt && ((St & 2) === 0 && (_i |= n), bn === 4 && ei(
      e,
      ct,
      Sa,
      !1
    )), sl(e));
  }
  function km(e, t, n) {
    if ((St & 6) !== 0) throw Error(r(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || wn(e, t), u = a ? jy(e, t) : sf(e, t, !0), o = a;
    do {
      if (u === 0) {
        nu && !a && ei(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, o && !Gy(n)) {
          u = sf(e, t, !1), o = !1;
          continue;
        }
        if (u === 2) {
          if (o = t, e.errorRecoveryDisabledLanes & o)
            var f = 0;
          else
            f = e.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            t = f;
            e: {
              var y = e;
              u = lo;
              var E = y.current.memoizedState.isDehydrated;
              if (E && (ru(y, f).flags |= 256), f = sf(
                y,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (af && !E) {
                  y.errorRecoveryDisabledLanes |= o, _i |= o, u = 4;
                  break e;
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
          ru(e, 0), ei(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, o = u, o) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              ei(
                a,
                t,
                Sa,
                !$l
              );
              break e;
            case 2:
              ha = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((t & 62914560) === t && (u = zr + 300 - ze(), 10 < u)) {
            if (ei(
              a,
              t,
              Sa,
              !$l
            ), na(a, 0, !0) !== 0) break e;
            rl = t, a.timeoutHandle = Cf(
              Hm.bind(
                null,
                a,
                n,
                ha,
                _r,
                lf,
                t,
                Sa,
                _i,
                au,
                $l,
                o,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          Hm(
            a,
            n,
            ha,
            _r,
            lf,
            t,
            Sa,
            _i,
            au,
            $l,
            o,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    sl(e);
  }
  function Hm(e, t, n, a, u, o, f, y, E, D, j, P, _, H) {
    e.timeoutHandle = -1;
    var be = t.subtreeFlags, Ce = (o & 335544064) === o;
    if (P = null, (Ce || be & 8192 || (be & 16785408) === 16785408) && (P = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: vt
    }, xa = null, Om(
      t,
      o,
      P
    ), Ce && (be = P, Ce = e.containerInfo, Ce = (Ce.nodeType === 9 ? Ce : Ce.ownerDocument).__reactViewTransition, Ce != null && (be.count++, be.waitingForViewTransition = !0, be = mo.bind(be), Ce.finished.then(be, be))), be = (o & 62914560) === o ? zr - ze() : (o & 4194048) === o ? Bm - ze() : 0, be = Fb(
      P,
      be
    ), be !== null)) {
      rl = o, e.cancelPendingCommit = be(
        Qm.bind(
          null,
          e,
          t,
          o,
          n,
          a,
          u,
          f,
          y,
          E,
          D,
          j,
          P,
          null,
          _,
          H
        )
      ), ei(e, o, f, !D);
      return;
    }
    Qm(
      e,
      t,
      o,
      n,
      a,
      u,
      f,
      y,
      E,
      D,
      j,
      P
    );
  }
  function Gy(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var u = n[a], o = u.getSnapshot;
          u = u.value;
          try {
            if (!ya(o(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function ei(e, t, n, a) {
    t = Ra(e, t), t &= ~Cr, t &= ~_i, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var o = 31 - Fe(u), f = 1 << o;
      a[o] = -1, u &= ~f;
    }
    n !== 0 && st(e, n, t);
  }
  function Dr() {
    return (St & 6) === 0 ? (uo(0), !1) : !0;
  }
  function rf() {
    if (ot !== null) {
      if (Rt === 0)
        var e = ot.return;
      else
        e = ot, El = bi = null, gc(e), Ki = null, Yu = 0, e = ot;
      for (; e !== null; )
        om(e.alternate, e), e = e.return;
      ot = null;
    }
  }
  function ru(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, cb(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), rl = 0, rf(), qt = e, ot = n = wl(e.current, null), ct = t, Rt = 0, wa = null, $l = !1, nu = wn(e, t), af = !1, au = Sa = Cr = _i = Pl = bn = 0, ha = lo = null, lf = !1, zl = Ra(e, t), Xo(), n;
  }
  function qm(e, t) {
    et = null, ue.H = dr, t === Zi || t === Po ? (t = Qh(), Rt = 3) : t === nc ? (t = Qh(), Rt = 4) : Rt = t === Oc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, wa = t, ot === null && (bn = 1, hr(
      e,
      Oa(t, e.current)
    ));
  }
  function Gm() {
    var e = Yn.current;
    return e === null ? !0 : (ct & 4194048) === ct ? Wn === null : (ct & 62914560) === ct || (ct & 536870912) !== 0 ? e === Wn : !1;
  }
  function Xm() {
    var e = ue.H;
    return ue.H = dr, e === null ? dr : e;
  }
  function jm() {
    var e = ue.A;
    return ue.A = Hy, e;
  }
  function Br() {
    bn = 4, $l || (ct & 4194048) !== ct && Yn.current !== null || (nu = !0), (Pl & 134217727) === 0 && (_i & 134217727) === 0 || qt === null || ei(
      qt,
      ct,
      Sa,
      !1
    );
  }
  function sf(e, t, n) {
    var a = St;
    St |= 2;
    var u = Xm(), o = jm();
    (qt !== e || ct !== t) && (_r = null, ru(e, t)), t = !1;
    var f = bn;
    e: do
      try {
        if (Rt !== 0 && ot !== null) {
          var y = ot, E = wa;
          switch (Rt) {
            case 8:
              rf(), f = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              Yn.current === null && (t = !0);
              var D = Rt;
              if (Rt = 0, wa = null, su(e, y, E, D), n && nu) {
                f = 0;
                break e;
              }
              break;
            default:
              D = Rt, Rt = 0, wa = null, su(e, y, E, D);
          }
        }
        Xy(), f = bn;
        break;
      } catch (j) {
        qm(e, j);
      }
    while (!0);
    return t && e.shellSuspendCounter++, El = bi = null, St = a, ue.H = u, ue.A = o, ot === null && (qt = null, ct = 0, Xo()), f;
  }
  function Xy() {
    for (; ot !== null; ) Ym(ot);
  }
  function jy(e, t) {
    var n = St;
    St |= 2;
    var a = Xm(), u = jm();
    qt !== e || ct !== t ? (_r = null, Or = ze() + 500, ru(e, t)) : nu = wn(
      e,
      t
    );
    e: do
      try {
        if (Rt !== 0 && ot !== null) {
          t = ot;
          var o = wa;
          t: switch (Rt) {
            case 1:
              Rt = 0, wa = null, su(e, t, o, 1);
              break;
            case 2:
            case 9:
              if (Fh(o)) {
                Rt = 0, wa = null, Fm(t);
                break;
              }
              t = function() {
                Rt !== 2 && Rt !== 9 || qt !== e || (Rt = 7), sl(e);
              }, o.then(t, t);
              break e;
            case 3:
              Rt = 7;
              break e;
            case 4:
              Rt = 5;
              break e;
            case 7:
              Fh(o) ? (Rt = 0, wa = null, Fm(t)) : (Rt = 0, wa = null, su(e, t, o, 7));
              break;
            case 5:
              var f = null;
              switch (ot.tag) {
                case 26:
                  f = ot.memoizedState;
                case 5:
                case 27:
                  var y = ot;
                  if (f ? Ug(f) : y.stateNode.complete) {
                    Rt = 0, wa = null;
                    var E = y.sibling;
                    if (E !== null) ot = E;
                    else {
                      var D = y.return;
                      D !== null ? (ot = D, Ur(D)) : ot = null;
                    }
                    break t;
                  }
              }
              Rt = 0, wa = null, su(e, t, o, 5);
              break;
            case 6:
              Rt = 0, wa = null, su(e, t, o, 6);
              break;
            case 8:
              rf(), bn = 6;
              break e;
            default:
              throw Error(r(462));
          }
        }
        Yy();
        break;
      } catch (j) {
        qm(e, j);
      }
    while (!0);
    return El = bi = null, ue.H = a, ue.A = u, St = n, ot !== null ? 0 : (qt = null, ct = 0, Xo(), bn);
  }
  function Yy() {
    for (; ot !== null && !Aa(); )
      Ym(ot);
  }
  function Ym(e) {
    var t = im(e.alternate, e, zl);
    e.memoizedProps = e.pendingProps, t === null ? Ur(e) : ot = t;
  }
  function Fm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = P0(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          ct
        );
        break;
      case 11:
        t = P0(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          ct
        );
        break;
      case 5:
        gc(t);
        var a = t;
        a === Hn && (it ? (Zo(a), a.tag === 5 && a.stateNode != null && (jt = a.stateNode)) : (Zo(a), it = !0));
      default:
        om(n, t), t = ot = Dh(t, zl), t = im(n, t, zl);
    }
    e.memoizedProps = e.pendingProps, t === null ? Ur(e) : ot = t;
  }
  function su(e, t, n, a) {
    El = bi = null, gc(t), Ki = null, Yu = 0;
    var u = t.return;
    try {
      if (Oy(
        e,
        u,
        t,
        n,
        ct
      )) {
        bn = 1, hr(
          e,
          Oa(n, e.current)
        ), ot = null;
        return;
      }
    } catch (o) {
      if (u !== null) throw ot = u, o;
      bn = 1, hr(
        e,
        Oa(n, e.current)
      ), ot = null;
      return;
    }
    t.flags & 32768 ? (it || a === 1 ? e = !0 : nu || (ct & 536870912) !== 0 ? e = !1 : ($l = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = Yn.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Vm(t, e)) : Ur(t);
  }
  function Ur(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Vm(
          t,
          $l
        );
        return;
      }
      e = t.return;
      var n = By(
        t.alternate,
        t,
        zl
      );
      if (n !== null) {
        ot = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        ot = t;
        return;
      }
      ot = t = e;
    } while (t !== null);
    bn === 0 && (bn = 5);
  }
  function Vm(e, t) {
    do {
      var n = Uy(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, ot = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        ot = e;
        return;
      }
      ot = e = n;
    } while (e !== null);
    bn = 6, ot = null;
  }
  function Qm(e, t, n, a, u, o, f, y, E, D, j, P) {
    e.cancelPendingCommit = null;
    do
      Lr();
    while (hn !== 0);
    if ((St & 6) !== 0) throw Error(r(327));
    if (t !== null) {
      if (t === e.current) throw Error(r(177));
      e === qt && (ot = qt = null, ct = 0), Ni = t, Ka = e, rl = n, of = u, Um = a, Fy(
        e,
        t,
        n,
        f,
        y,
        E,
        P
      );
    }
  }
  function Fy(e, t, n, a, u, o, f) {
    var y = t.lanes | t.childLanes;
    if (uf = y, y |= Ys, ml(
      e,
      n,
      y,
      a,
      u,
      o
    ), iu = null, (n & 335544064) === n ? (uu = yy(e), a = 10262) : (uu = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, Wy(ut, function() {
      return hf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), wr = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = ue.T, ue.T = null, u = Te.p, Te.p = 2, o = St, St |= 4;
      try {
        Ly(e, t, n);
      } finally {
        St = o, Te.p = u, ue.T = a;
      }
    }
    hn = 1, wr ? lu = vb(
      f,
      e.containerInfo,
      uu,
      cf,
      ff,
      Qy,
      df,
      hf,
      Vy
    ) : (cf(), ff(), df());
  }
  function Vy(e) {
    if (hn !== 0) {
      var t = Ka.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function Qy() {
    hn === 3 && (hn = 0, Cm(Ni, Ka), hn = 4);
  }
  function cf() {
    if (hn === 1) {
      hn = 0;
      var e = Ka, t = Ni, n = rl, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = ue.T, ue.T = null;
        var u = Te.p;
        Te.p = 2;
        var o = St;
        St |= 4;
        try {
          to = Tr = !1, Am(t, e, n), n = Mf;
          var f = Eh(e.containerInfo), y = n.focusedElem, E = n.selectionRange;
          if (f !== y && y && y.ownerDocument && Sh(
            y.ownerDocument.documentElement,
            y
          )) {
            if (E !== null && Hs(y)) {
              var D = E.start, j = E.end;
              if (j === void 0 && (j = D), "selectionStart" in y)
                y.selectionStart = D, y.selectionEnd = Math.min(
                  j,
                  y.value.length
                );
              else {
                var P = y.ownerDocument || document, _ = P && P.defaultView || window;
                if (_.getSelection) {
                  var H = _.getSelection(), be = y.textContent.length, Ce = Math.min(E.start, be), tt = E.end === void 0 ? Ce : Math.min(E.end, be);
                  !H.extend && Ce > tt && (f = tt, tt = Ce, Ce = f);
                  var N = wh(
                    y,
                    Ce
                  ), A = wh(
                    y,
                    tt
                  );
                  if (N && A && (H.rangeCount !== 1 || H.anchorNode !== N.node || H.anchorOffset !== N.offset || H.focusNode !== A.node || H.focusOffset !== A.offset)) {
                    var k = P.createRange();
                    k.setStart(N.node, N.offset), H.removeAllRanges(), Ce > tt ? (H.addRange(k), H.extend(A.node, A.offset)) : (k.setEnd(A.node, A.offset), H.addRange(k));
                  }
                }
              }
            }
            for (P = [], H = y; H = H.parentNode; )
              H.nodeType === 1 && P.push({
                element: H,
                left: H.scrollLeft,
                top: H.scrollTop
              });
            for (typeof y.focus == "function" && y.focus(), y = 0; y < P.length; y++) {
              var $ = P[y];
              $.element.scrollLeft = $.left, $.element.scrollTop = $.top;
            }
          }
          pu = !!Tf, Mf = Tf = null;
        } finally {
          St = o, Te.p = u, ue.T = a;
        }
      }
      e.current = t, hn = 2;
    }
  }
  function ff() {
    if (hn === 2) {
      hn = 0;
      var e = Ka, t = Ni, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = ue.T, ue.T = null;
        var a = Te.p;
        Te.p = 2;
        var u = St;
        St |= 4;
        try {
          xm(e, t.alternate, t);
        } finally {
          St = u, Te.p = a, ue.T = n;
        }
      }
      hn = 3;
    }
  }
  function df() {
    if (hn === 4 || hn === 3) {
      hn = 0;
      var e = lu;
      lu = null, ae();
      var t = Ka, n = Ni, a = rl, u = Um, o = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & o) !== 0 || (n.flags & o) !== 0 ? hn = 5 : (hn = 0, Ni = Ka = null, Zm(t, t.pendingLanes)), o = t.pendingLanes, o === 0 && (Il = null), Bl(a), n = n.stateNode, Pt && typeof Pt.onCommitFiberRoot == "function")
        try {
          Pt.onCommitFiberRoot(
            $t,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        n = ue.T, o = Te.p, Te.p = 2, ue.T = null;
        try {
          for (var f = t.onRecoverableError, y = 0; y < u.length; y++) {
            var E = u[y];
            f(E.value, {
              componentStack: E.stack
            });
          }
        } finally {
          ue.T = n, Te.p = o;
        }
      }
      if (u = iu, f = uu, uu = null, u !== null && (iu = null, f === null && (f = []), e !== null))
        for (E = 0; E < u.length; E++)
          n = (0, u[E])(
            f
          ), n !== void 0 && e.finished.finally(n);
      (rl & 3) !== 0 && Lr(), sl(t), o = t.pendingLanes, (a & 261930) !== 0 && (o & 42) !== 0 ? t === Nr ? io++ : (io = 0, Nr = t) : (io = 0, Nr = null), uo(0);
    }
  }
  function Zm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Gu(t)));
  }
  function Lr() {
    return lu !== null && (lu.skipTransition(), lu = null), cf(), ff(), df(), hf();
  }
  function hf() {
    if (hn !== 5) return !1;
    var e = Ka, t = uf;
    uf = 0;
    var n = Bl(rl), a = ue.T, u = Te.p;
    try {
      Te.p = 32 > n ? 32 : n, ue.T = null, n = of, of = null;
      var o = Ka, f = rl;
      if (hn = 0, Ni = Ka = null, rl = 0, (St & 6) !== 0) throw Error(r(331));
      var y = St;
      if (St |= 4, Nm(o.current), zm(
        o,
        o.current,
        f,
        n
      ), St = y, uo(0, !1), Pt && typeof Pt.onPostCommitFiberRoot == "function")
        try {
          Pt.onPostCommitFiberRoot($t, o);
        } catch {
        }
      return !0;
    } finally {
      Te.p = u, ue.T = a, Zm(e, t);
    }
  }
  function Km(e, t, n) {
    t = Oa(n, t), t = zc(e.stateNode, t, 2), e = Vl(e, t, 2), e !== null && (vn(e, 2), sl(e));
  }
  function Ct(e, t, n) {
    if (e.tag === 3)
      Km(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Km(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Il === null || !Il.has(a))) {
            e = Oa(n, e), n = F0(2), a = Vl(t, n, 2), a !== null && (V0(
              n,
              a,
              t,
              e
            ), vn(a, 2), sl(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function mf(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new qy();
      var u = /* @__PURE__ */ new Set();
      a.set(t, u);
    } else
      u = a.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), a.set(t, u));
    u.has(n) || (af = !0, u.add(n), e = Zy.bind(null, e, t, n), t.then(e, e));
  }
  function Zy(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, qt === e && (ct & n) === n && ((bn === 4 || bn === 3 && (ct & 62914560) === ct && 300 > ze() - zr) && (St & 2) === 0 ? ru(e, 0) : Cr |= n, au === ct && (au = 0)), sl(e);
  }
  function Jm(e, t) {
    t === 0 && (t = $a()), e = vi(e, t), e !== null && (vn(e, t), sl(e));
  }
  function Ky(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Jm(e, n);
  }
  function Jy(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, u = e.memoizedState;
        u !== null && (n = u.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    a !== null && a.delete(t), Jm(e, n);
  }
  function Wy(e, t) {
    return ea(e, t);
  }
  var cu = null, fu = null, gf = !1, kr = !1, vf = !1, ti = 0;
  function sl(e) {
    e !== fu && e.next === null && (fu === null ? cu = fu = e : fu = fu.next = e), kr = !0, gf || (gf = !0, Py());
  }
  function uo(e, t) {
    if (!vf && kr) {
      vf = !0;
      do
        for (var n = !1, a = cu; a !== null; ) {
          if (e !== 0) {
            var u = a.pendingLanes;
            if (u === 0) var o = 0;
            else {
              var f = a.suspendedLanes, y = a.pingedLanes;
              o = (1 << 31 - Fe(42 | e) + 1) - 1, o &= u & ~(f & ~y), o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0;
            }
            o !== 0 && (n = !0, Im(a, o));
          } else
            o = ct, o = na(
              a,
              a === qt ? o : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (o & 3) === 0 || wn(a, o) || (n = !0, Im(a, o));
          a = a.next;
        }
      while (n);
      vf = !1;
    }
  }
  function $y() {
    Wm();
  }
  function Wm() {
    kr = gf = !1;
    var e = 0;
    ti !== 0 && sb() && (e = ti);
    for (var t = ze(), n = null, a = cu; a !== null; ) {
      var u = a.next, o = $m(a, t);
      o === 0 ? (a.next = null, n === null ? cu = u : n.next = u, u === null && (fu = n)) : (n = a, (e !== 0 || (o & 3) !== 0) && (kr = !0)), a = u;
    }
    hn !== 0 && hn !== 5 || uo(e), ti !== 0 && (ti = 0);
  }
  function $m(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, u = e.expirationTimes, o = e.pendingLanes & -62914561; 0 < o; ) {
      var f = 31 - Fe(o), y = 1 << f, E = u[f];
      E === -1 ? ((y & n) === 0 || (y & a) !== 0) && (u[f] = aa(y, t)) : E <= t && (e.expiredLanes |= y), o &= ~y;
    }
    if (t = qt, n = ct, n = na(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Rt === 2 || Rt === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && ta(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || wn(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && ta(a), Bl(n)) {
        case 2:
        case 8:
          n = wt;
          break;
        case 32:
          n = ut;
          break;
        case 268435456:
          n = Xe;
          break;
        default:
          n = ut;
      }
      return a = Pm.bind(null, e), n = ea(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && ta(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Pm(e, t) {
    if (hn !== 0 && hn !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Lr() && e.callbackNode !== n)
      return null;
    var a = ct;
    return a = na(
      e,
      e === qt ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (km(e, a, t), $m(e, ze()), e.callbackNode != null && e.callbackNode === n ? Pm.bind(null, e) : null);
  }
  function Im(e, t) {
    if (Lr()) return null;
    km(e, t, !0);
  }
  function Py() {
    fb(function() {
      (St & 6) !== 0 ? ea(
        at,
        $y
      ) : Wm();
    });
  }
  function pf() {
    if (ti === 0) {
      var e = Si;
      e === 0 && (e = tn, tn <<= 1, (tn & 261888) === 0 && (tn = 256)), ti = e;
    }
    return ti;
  }
  function eg(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : un(e);
  }
  function Iy(e, t, n, a, u) {
    if (t === "submit" && n && n.stateNode === u) {
      var o = eg(
        (u[S] || null).action
      ), f = a.submitter;
      f && (t = (t = f[S] || null) ? eg(t.formAction) : f.getAttribute("formAction"), t !== null && (o = t, f = null));
      var y = new ko(
        "action",
        "action",
        null,
        a,
        u
      );
      e.push({
        event: y,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (ti !== 0) {
                  var E = new FormData(u, f);
                  Tc(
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
                typeof o == "function" && (y.preventDefault(), E = new FormData(u, f), Tc(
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
  for (var yf = 0; yf < js.length; yf++) {
    var bf = js[yf], eb = bf.toLowerCase(), tb = bf[0].toUpperCase() + bf.slice(1);
    Fa(
      eb,
      "on" + tb
    );
  }
  Fa(Ah, "onAnimationEnd"), Fa(Rh, "onAnimationIteration"), Fa(Ch, "onAnimationStart"), Fa("dblclick", "onDoubleClick"), Fa("focusin", "onFocus"), Fa("focusout", "onBlur"), Fa(cy, "onTransitionRun"), Fa(fy, "onTransitionStart"), Fa(dy, "onTransitionCancel"), Fa(zh, "onTransitionEnd"), Qt("onMouseEnter", ["mouseout", "mouseover"]), Qt("onMouseLeave", ["mouseout", "mouseover"]), Qt("onPointerEnter", ["pointerout", "pointerover"]), Qt("onPointerLeave", ["pointerout", "pointerover"]), Et(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Et(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Et("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Et(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Et(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Et(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var oo = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), nb = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oo)
  );
  function tg(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], u = a.event;
      a = a.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var f = a.length - 1; 0 <= f; f--) {
            var y = a[f], E = y.instance, D = y.currentTarget;
            if (y = y.listener, E !== o && u.isPropagationStopped())
              break e;
            o = y, u.currentTarget = D;
            try {
              o(u);
            } catch (j) {
              Go(j);
            }
            u.currentTarget = null, o = E;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (y = a[f], E = y.instance, D = y.currentTarget, y = y.listener, E !== o && u.isPropagationStopped())
              break e;
            o = y, u.currentTarget = D;
            try {
              o(u);
            } catch (j) {
              Go(j);
            }
            u.currentTarget = null, o = E;
          }
      }
    }
  }
  function rt(e, t) {
    var n = t[Q];
    n === void 0 && (n = t[Q] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (ng(t, e, 2, !1), n.add(a));
  }
  function xf(e, t, n) {
    var a = 0;
    t && (a |= 4), ng(
      n,
      e,
      a,
      t
    );
  }
  var Hr = "_reactListening" + Math.random().toString(36).slice(2);
  function wf(e) {
    if (!e[Hr]) {
      e[Hr] = !0, Ue.forEach(function(n) {
        n !== "selectionchange" && (nb.has(n) || xf(n, !1, e), xf(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Hr] || (t[Hr] = !0, xf("selectionchange", !1, t));
    }
  }
  function ng(e, t, n, a) {
    switch (Vg(t)) {
      case 2:
        var u = Kb;
        break;
      case 8:
        u = Jb;
        break;
      default:
        u = Xf;
    }
    n = u.bind(
      null,
      t,
      n,
      e
    ), u = void 0, !Ul || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), a ? u !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, n, !0) : u !== void 0 ? e.addEventListener(t, n, {
      passive: u
    }) : e.addEventListener(t, n, !1);
  }
  function Sf(e, t, n, a, u) {
    var o = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var y = a.stateNode.containerInfo;
          if (y === u) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var E = f.tag;
              if ((E === 3 || E === 4) && f.stateNode.containerInfo === u)
                return;
              f = f.return;
            }
          for (; y !== null; ) {
            if (f = ge(y), f === null) return;
            if (E = f.tag, E === 5 || E === 6 || E === 26 || E === 27) {
              a = o = f;
              continue e;
            }
            y = y.parentNode;
          }
        }
        a = a.return;
      }
    Bt(function() {
      var D = o, j = Ya(n), P = [];
      e: {
        var _ = Oh.get(e);
        if (_ !== void 0) {
          var H = ko, be = e;
          switch (e) {
            case "keypress":
              if (Uo(n) === 0) break e;
            case "keydown":
            case "keyup":
              H = G1;
              break;
            case "focusin":
              be = "focus", H = Ns;
              break;
            case "focusout":
              be = "blur", H = Ns;
              break;
            case "beforeblur":
            case "afterblur":
              H = Ns;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              H = ih;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              H = C1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              H = V1;
              break;
            case Ah:
            case Rh:
            case Ch:
              H = _1;
              break;
            case zh:
              H = Z1;
              break;
            case "scroll":
            case "scrollend":
              H = A1;
              break;
            case "wheel":
              H = J1;
              break;
            case "copy":
            case "cut":
            case "paste":
              H = D1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              H = oh;
              break;
            case "submit":
              H = Y1;
              break;
            case "toggle":
            case "beforetoggle":
              H = $1;
          }
          var Ce = (t & 4) !== 0, tt = !Ce && (e === "scroll" || e === "scrollend"), N = Ce ? _ !== null ? _ + "Capture" : null : _;
          Ce = [];
          for (var A = D, k; A !== null; ) {
            var $ = A;
            if (k = $.stateNode, $ = $.tag, $ !== 5 && $ !== 26 && $ !== 27 || k === null || N === null || ($ = la(A, N), $ != null && Ce.push(
              ro(A, $, k)
            )), tt) break;
            A = A.return;
          }
          0 < Ce.length && (_ = new H(
            _,
            be,
            null,
            n,
            j
          ), P.push({ event: _, listeners: Ce }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (H = e === "mouseover" || e === "pointerover", _ = e === "mouseout" || e === "pointerout", H && n !== ja && (be = n.relatedTarget || n.fromElement) && (ge(be) || be[Y]))
            break e;
          (_ || H) && (be = j.window === j ? j : (H = j.ownerDocument) ? H.defaultView || H.parentWindow : window, _ ? (H = n.relatedTarget || n.toElement, _ = D, H = H ? ge(H) : null, H !== null && (tt = d(H), Ce = H.tag, H !== tt || Ce !== 5 && Ce !== 27 && Ce !== 6) && (H = null)) : (_ = null, H = D), _ !== H && (Ce = ih, $ = "onMouseLeave", N = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (Ce = oh, $ = "onPointerLeave", N = "onPointerEnter", A = "pointer"), tt = _ == null ? be : Ee(_), k = H == null ? be : Ee(H), be = new Ce(
            $,
            A + "leave",
            _,
            n,
            j
          ), be.target = tt, be.relatedTarget = k, $ = null, ge(j) === D && (Ce = new Ce(
            N,
            A + "enter",
            H,
            n,
            j
          ), Ce.target = k, Ce.relatedTarget = tt, $ = Ce), tt = $, Ce = _ && H ? I(
            _,
            H,
            ab
          ) : null, _ !== null && ag(
            P,
            be,
            _,
            Ce,
            !1
          ), H !== null && tt !== null && ag(
            P,
            tt,
            H,
            Ce,
            !0
          )));
        }
        e: {
          if (_ = D ? Ee(D) : window, H = _.nodeName && _.nodeName.toLowerCase(), H === "select" || H === "input" && _.type === "file")
            var Me = gh;
          else if (hh(_))
            if (vh)
              Me = oy;
            else {
              Me = iy;
              var ft = ly;
            }
          else
            H = _.nodeName, !H || H.toLowerCase() !== "input" || _.type !== "checkbox" && _.type !== "radio" ? D && Ca(D.elementType) && (Me = gh) : Me = uy;
          if (Me && (Me = Me(e, D))) {
            mh(
              P,
              Me,
              n,
              j
            );
            break e;
          }
          ft && ft(e, _, D);
        }
        switch (ft = D ? Ee(D) : window, e) {
          case "focusin":
            (hh(ft) || ft.contentEditable === "true") && (qi = ft, qs = D, ku = null);
            break;
          case "focusout":
            ku = qs = qi = null;
            break;
          case "mousedown":
            Gs = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Gs = !1, Th(P, n, j);
            break;
          case "selectionchange":
            if (sy) break;
          case "keydown":
          case "keyup":
            Th(P, n, j);
        }
        var He;
        if (Bs)
          e: {
            switch (e) {
              case "compositionstart":
                var Qe = "onCompositionStart";
                break e;
              case "compositionend":
                Qe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Qe = "onCompositionUpdate";
                break e;
            }
            Qe = void 0;
          }
        else
          Hi ? fh(e, n) && (Qe = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (Qe = "onCompositionStart");
        Qe && (rh && n.locale !== "ko" && (Hi || Qe !== "onCompositionStart" ? Qe === "onCompositionEnd" && Hi && (He = ah()) : (Ll = j, zs = "value" in Ll ? Ll.value : Ll.textContent, Hi = !0)), ft = qr(D, Qe), 0 < ft.length && (Qe = new uh(
          Qe,
          e,
          null,
          n,
          j
        ), P.push({ event: Qe, listeners: ft }), He ? Qe.data = He : (He = dh(n), He !== null && (Qe.data = He)))), (He = I1 ? ey(e, n) : ty(e, n)) && (Qe = qr(D, "onBeforeInput"), 0 < Qe.length && (ft = new uh(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          j
        ), P.push({
          event: ft,
          listeners: Qe
        }), ft.data = He)), Iy(
          P,
          e,
          D,
          n,
          j
        );
      }
      tg(P, t);
    });
  }
  function ro(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function qr(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var u = e, o = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || o === null || (u = la(e, n), u != null && a.unshift(
        ro(e, u, o)
      ), u = la(e, t), u != null && a.push(
        ro(e, u, o)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function ab(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function ag(e, t, n, a, u) {
    for (var o = t._reactName, f = []; n !== null && n !== a; ) {
      var y = n, E = y.alternate, D = y.stateNode;
      if (y = y.tag, E !== null && E === a) break;
      y !== 5 && y !== 26 && y !== 27 || D === null || (E = D, u ? (D = la(n, o), D != null && f.unshift(
        ro(n, D, E)
      )) : u || (D = la(n, o), D != null && f.push(
        ro(n, D, E)
      ))), n = n.return;
    }
    f.length !== 0 && e.push({ event: t, listeners: f });
  }
  var lb = /\r\n?/g, ib = /\u0000|\uFFFD/g;
  function lg(e) {
    return (typeof e == "string" ? e : "" + e).replace(lb, `
`).replace(ib, "");
  }
  function ig(e, t) {
    return t = lg(t), lg(e) === t;
  }
  function zt(e, t, n, a, u, o) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || Xa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && Xa(e, "" + a);
        else return;
        break;
      case "className":
        pn(e, "class", a);
        break;
      case "tabIndex":
        pn(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        pn(e, n, a);
        break;
      case "style":
        va(e, a, o);
        return;
      case "data":
        if (t !== "object") {
          pn(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = un(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof o == "function" && (n === "formAction" ? (t !== "input" && zt(e, t, "name", u.name, u, null), zt(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), zt(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), zt(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (zt(e, t, "encType", u.encType, u, null), zt(e, t, "method", u.method, u, null), zt(e, t, "target", u.target, u, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = un(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = vt);
        return;
      case "onScroll":
        a != null && rt("scroll", e);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(r(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
          e.removeAttribute("xlink:href");
          break;
        }
        n = un(a), e.setAttributeNS(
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        rt("beforetoggle", e), rt("toggle", e), Ht(e, "popover", a);
        break;
      case "xlinkActuate":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        Ye(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        Ye(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        Ye(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        Ye(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ht(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = pa.get(n) || n, Ht(e, n, a);
        else return;
    }
    Ge = !0;
  }
  function Ef(e, t, n, a, u, o) {
    switch (n) {
      case "style":
        va(e, a, o);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(r(61));
          if (n = a.__html, n != null) {
            if (u.children != null) throw Error(r(60));
            o?.__html !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Xa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Xa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && rt("scroll", e);
        return;
      case "onScrollEnd":
        a != null && rt("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = vt);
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
          e: {
            if (n[0] === "o" && n[1] === "n" && (u = n.endsWith("Capture"), o = n.slice(2, u ? n.length - 7 : void 0), t = e[S] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(o, t, u), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(o, a, u);
              break e;
            }
            Ge = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Ht(e, n, a);
          }
        return;
    }
    Ge = !0;
  }
  function Qn(e, t, n) {
    switch (t) {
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
        rt("error", e), rt("load", e);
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
                  throw Error(r(137, t));
                default:
                  zt(e, t, o, f, n, null);
              }
          }
        u && zt(e, t, "srcSet", n.srcSet, n, null), a && zt(e, t, "src", n.src, n, null);
        return;
      case "input":
        rt("invalid", e);
        var y = o = f = u = null, E = null, D = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var j = n[a];
            if (j != null)
              switch (a) {
                case "name":
                  u = j;
                  break;
                case "type":
                  f = j;
                  break;
                case "checked":
                  E = j;
                  break;
                case "defaultChecked":
                  D = j;
                  break;
                case "value":
                  o = j;
                  break;
                case "defaultValue":
                  y = j;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (j != null)
                    throw Error(r(137, t));
                  break;
                default:
                  zt(e, t, a, j, n, null);
              }
          }
        Kt(
          e,
          o,
          y,
          E,
          D,
          f,
          u,
          !1
        );
        return;
      case "select":
        rt("invalid", e), a = f = o = null;
        for (u in n)
          if (n.hasOwnProperty(u) && (y = n[u], y != null))
            switch (u) {
              case "value":
                o = y;
                break;
              case "defaultValue":
                f = y;
                break;
              case "multiple":
                a = y;
              default:
                zt(e, t, u, y, n, null);
            }
        t = o, n = f, e.multiple = !!a, t != null ? Kn(e, !!a, t, !1) : n != null && Kn(e, !!a, n, !0);
        return;
      case "textarea":
        rt("invalid", e), o = u = a = null;
        for (f in n)
          if (n.hasOwnProperty(f) && (y = n[f], y != null))
            switch (f) {
              case "value":
                a = y;
                break;
              case "defaultValue":
                u = y;
                break;
              case "children":
                o = y;
                break;
              case "dangerouslySetInnerHTML":
                if (y != null) throw Error(r(91));
                break;
              default:
                zt(e, t, f, y, n, null);
            }
        Ia(e, a, u, o);
        return;
      case "option":
        for (E in n)
          n.hasOwnProperty(E) && (a = n[E], a != null) && (E === "selected" ? e.selected = a && typeof a != "function" && typeof a != "symbol" : zt(e, t, E, a, n, null));
        return;
      case "dialog":
        rt("beforetoggle", e), rt("toggle", e), rt("cancel", e), rt("close", e);
        break;
      case "iframe":
      case "object":
        rt("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < oo.length; a++)
          rt(oo[a], e);
        break;
      case "image":
        rt("error", e), rt("load", e);
        break;
      case "details":
        rt("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        rt("error", e), rt("load", e);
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
        for (D in n)
          if (n.hasOwnProperty(D) && (a = n[D], a != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, t));
              default:
                zt(e, t, D, a, n, null);
            }
        return;
      default:
        if (Ca(t)) {
          for (j in n)
            n.hasOwnProperty(j) && (a = n[j], a !== void 0 && Ef(
              e,
              t,
              j,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (y in n)
      n.hasOwnProperty(y) && (a = n[y], a != null && zt(e, t, y, a, n, null));
  }
  var ub = {};
  function ob(e, t, n, a) {
    switch (t) {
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
        var u = null, o = null, f = null, y = null, E = null, D = null, j = null;
        for (H in n) {
          var P = n[H];
          if (n.hasOwnProperty(H) && P != null)
            switch (H) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                E = P;
              default:
                a.hasOwnProperty(H) || zt(e, t, H, null, a, P);
            }
        }
        for (var _ in a) {
          var H = a[_];
          if (P = n[_], a.hasOwnProperty(_) && (H != null || P != null))
            switch (_) {
              case "type":
                H !== P && (Ge = !0), o = H;
                break;
              case "name":
                H !== P && (Ge = !0), u = H;
                break;
              case "checked":
                H !== P && (Ge = !0), D = H;
                break;
              case "defaultChecked":
                H !== P && (Ge = !0), j = H;
                break;
              case "value":
                H !== P && (Ge = !0), f = H;
                break;
              case "defaultValue":
                H !== P && (Ge = !0), y = H;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (H != null)
                  throw Error(r(137, t));
                break;
              default:
                H !== P && zt(
                  e,
                  t,
                  _,
                  H,
                  a,
                  P
                );
            }
        }
        yt(
          e,
          f,
          y,
          E,
          D,
          j,
          o,
          u
        );
        return;
      case "select":
        H = f = y = _ = null;
        for (o in n)
          if (E = n[o], n.hasOwnProperty(o) && E != null)
            switch (o) {
              case "value":
                break;
              case "multiple":
                H = E;
              default:
                a.hasOwnProperty(o) || zt(
                  e,
                  t,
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
                o !== E && (Ge = !0), _ = o;
                break;
              case "defaultValue":
                o !== E && (Ge = !0), y = o;
                break;
              case "multiple":
                o !== E && (Ge = !0), f = o;
              default:
                o !== E && zt(
                  e,
                  t,
                  u,
                  o,
                  a,
                  E
                );
            }
        t = y, n = f, a = H, _ != null ? Kn(e, !!n, _, !1) : !!a != !!n && (t != null ? Kn(e, !!n, t, !0) : Kn(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        H = _ = null;
        for (y in n)
          if (u = n[y], n.hasOwnProperty(y) && u != null && !a.hasOwnProperty(y))
            switch (y) {
              case "value":
                break;
              case "children":
                break;
              default:
                zt(e, t, y, null, a, u);
            }
        for (f in a)
          if (u = a[f], o = n[f], a.hasOwnProperty(f) && (u != null || o != null))
            switch (f) {
              case "value":
                u !== o && (Ge = !0), _ = u;
                break;
              case "defaultValue":
                u !== o && (Ge = !0), H = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(r(91));
                break;
              default:
                u !== o && zt(e, t, f, u, a, o);
            }
        Ga(e, _, H);
        return;
      case "option":
        for (var be in n)
          _ = n[be], n.hasOwnProperty(be) && _ != null && !a.hasOwnProperty(be) && (be === "selected" ? e.selected = !1 : zt(
            e,
            t,
            be,
            null,
            a,
            _
          ));
        for (E in a)
          _ = a[E], H = n[E], a.hasOwnProperty(E) && _ !== H && (_ != null || H != null) && (E === "selected" ? (_ !== H && (Ge = !0), e.selected = _ && typeof _ != "function" && typeof _ != "symbol") : zt(
            e,
            t,
            E,
            _,
            a,
            H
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
        for (var Ce in n)
          _ = n[Ce], n.hasOwnProperty(Ce) && _ != null && !a.hasOwnProperty(Ce) && zt(e, t, Ce, null, a, _);
        for (D in a)
          if (_ = a[D], H = n[D], a.hasOwnProperty(D) && _ !== H && (_ != null || H != null))
            switch (D) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (_ != null)
                  throw Error(r(137, t));
                break;
              default:
                zt(
                  e,
                  t,
                  D,
                  _,
                  a,
                  H
                );
            }
        return;
      default:
        if (Ca(t)) {
          for (var tt in n)
            _ = n[tt], n.hasOwnProperty(tt) && _ !== void 0 && !a.hasOwnProperty(tt) && Ef(
              e,
              t,
              tt,
              void 0,
              a,
              _
            );
          for (j in a)
            _ = a[j], H = n[j], !a.hasOwnProperty(j) || _ === H || _ === void 0 && H === void 0 || Ef(
              e,
              t,
              j,
              _,
              a,
              H
            );
          return;
        }
    }
    for (var N in n)
      _ = n[N], n.hasOwnProperty(N) && _ != null && !a.hasOwnProperty(N) && zt(e, t, N, null, a, _);
    for (P in a)
      _ = a[P], H = n[P], !a.hasOwnProperty(P) || _ === H || _ == null && H == null || zt(e, t, P, _, a, H);
  }
  function ug(e) {
    switch (e) {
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
  function rb() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var u = n[a], o = u.transferSize, f = u.initiatorType, y = u.duration;
        if (o && y && ug(f)) {
          for (f = 0, y = u.responseEnd, a += 1; a < n.length; a++) {
            var E = n[a], D = E.startTime;
            if (D > y) break;
            var j = E.transferSize, P = E.initiatorType;
            j && ug(P) && (E = E.responseEnd, f += j * (E < y ? 1 : (y - D) / (E - D)));
          }
          if (--a, t += 8 * (o + f) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Tf = null, Mf = null;
  function so(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function og(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function rg(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function sg(e, t, n, a) {
    return n = so(
      n
    ).createElement(e), n[b] = a, n[S] = t, Qn(n, e, t), Ve(n), n;
  }
  function Af(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Rf = null;
  function sb() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Rf ? !1 : (Rf = e, !0) : (Rf = null, !1);
  }
  var Cf = typeof setTimeout == "function" ? setTimeout : void 0, cb = typeof clearTimeout == "function" ? clearTimeout : void 0, cg = typeof Promise == "function" ? Promise : void 0, fg = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Cf, fb = typeof queueMicrotask == "function" ? queueMicrotask : typeof cg < "u" ? function(e) {
    return cg.resolve(null).then(e).catch(db);
  } : Cf;
  function db(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function ni(e) {
    return e === "head";
  }
  function dg(e, t) {
    var n = t, a = 0;
    do {
      var u = n.nextSibling;
      if (e.removeChild(n), u && u.nodeType === 8)
        if (n = u.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(u), yu(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Lf(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, Lf(n);
          for (var o = n.firstChild; o; ) {
            var f = o.nextSibling, y = o.nodeName;
            o[ne] || y === "SCRIPT" || y === "STYLE" || y === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o), o = f;
          }
        } else
          n === "body" && Lf(e.ownerDocument.body);
      n = u;
    } while (n);
    yu(t);
  }
  function hg(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function mg(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var u = a = 0; u < t.length; u++) {
          var o = t[u];
          0 < o.width && 0 < o.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function gg(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function hb(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function zf(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return hb(t, n, e);
  }
  function mb(e) {
    return e.documentElement.clientHeight;
  }
  function gb(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function vb(e, t, n, a, u, o, f, y, E) {
    var D = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var j = D.startViewTransition({
        update: function() {
          var _ = D.defaultView, H = _.navigation && _.navigation.transition, be = D.fonts.status;
          a();
          var Ce = [];
          if (be === "loaded" && (mb(D), D.fonts.status === "loading" && Ce.push(D.fonts.ready)), be = Ce.length, e !== null)
            for (var tt = e.suspenseyImages, N = 0, A = 0; A < tt.length; A++) {
              var k = tt[A];
              if (!k.complete) {
                var $ = k.getBoundingClientRect();
                if (0 < $.bottom && 0 < $.right && $.top < _.innerHeight && $.left < _.innerWidth) {
                  if (N += Lg(k), N > jr) {
                    Ce.length = be;
                    break;
                  }
                  k = new Promise(
                    gb.bind(k)
                  ), Ce.push(k);
                }
              }
            }
          if (0 < Ce.length)
            return _ = Promise.race([
              Promise.all(Ce),
              new Promise(function(Me) {
                return setTimeout(Me, 500);
              })
            ]).then(u, u), (H ? Promise.allSettled([H.finished, _]) : _).then(o, o);
          if (u(), H)
            return H.finished.then(
              o,
              o
            );
          o();
        },
        types: n
      });
      D.__reactViewTransition = j;
      var P = [];
      return j.ready.then(
        function() {
          for (var _ = D.documentElement.getAnimations({
            subtree: !0
          }), H = 0; H < _.length; H++) {
            var be = _[H], Ce = be.effect, tt = Ce.pseudoElement;
            if (tt != null && tt.startsWith("::view-transition")) {
              P.push(be), be = Ce.getKeyframes();
              for (var N = tt = void 0, A = !0, k = 0; k < be.length; k++) {
                var $ = be[k], Me = $.width;
                if (tt === void 0) tt = Me;
                else if (tt !== Me) {
                  A = !1;
                  break;
                }
                if (Me = $.height, N === void 0) N = Me;
                else if (N !== Me) {
                  A = !1;
                  break;
                }
                delete $.width, delete $.height, $.transform === "none" && delete $.transform;
              }
              A && tt !== void 0 && N !== void 0 && (Ce.setKeyframes(be), A = getComputedStyle(
                Ce.target,
                Ce.pseudoElement
              ), A.width !== tt || A.height !== N) && (A = be[0], A.width = tt, A.height = N, A = be[be.length - 1], A.width = tt, A.height = N, Ce.setKeyframes(be));
            }
          }
          f();
        },
        function(_) {
          D.__reactViewTransition === j && (D.__reactViewTransition = null);
          try {
            typeof _ == "object" && _ !== null && _.name === "InvalidStateError" && (_.message === "View transition was skipped because document visibility state is hidden." || _.message === "Skipping view transition because document visibility state has become hidden." || _.message === "Skipping view transition because viewport size changed." || _.message === "Transition was aborted because of invalid state") && (_ = null), _ !== null && E(_);
          } finally {
            a(), u(), f();
          }
        }
      ), j.finished.finally(function() {
        for (var _ = 0; _ < P.length; _++)
          P[_].cancel();
        D.__reactViewTransition === j && (D.__reactViewTransition = null), y();
      }), j;
    } catch {
      return a(), u(), f(), null;
    }
  }
  function Di(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Di.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : le({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Di.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], u = 0; u < n.length; u++) {
      var o = n[u].effect;
      o !== null && o.target === e && o.pseudoElement === t && a.push(n[u]);
    }
    return a;
  }, Di.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function vg(e) {
    return {
      name: e,
      group: new Di("group", e),
      imagePair: new Di("image-pair", e),
      old: new Di("old", e),
      new: new Di("new", e)
    };
  }
  function Ta(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Ta.prototype.addEventListener = function(e, t, n) {
    var a = null, u = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var o = this._eventListeners;
      if (yg(o, e, t, n) === -1) {
        var f = this, y = t;
        n != null && typeof n != "boolean" && n.once === !0 && (y = function(E) {
          f.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, E) : t.handleEvent(E);
        }), a !== null && (u = f.removeEventListener.bind(
          f,
          e,
          t,
          n
        ), a.addEventListener("abort", u, { once: !0 }), u = a.removeEventListener.bind(a, "abort", u)), a = du(n), o.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: y,
          cleanup: u
        }), p(
          this._fragmentFiber.child,
          !1,
          pb,
          e,
          y,
          a
        );
      }
      this._eventListeners = o;
    }
  };
  function pb(e, t, n, a) {
    return F(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  Ta.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = yg(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var u = a[t];
      n = u.attachedListener;
      var o = u.cleanup;
      u = du(u.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        yb,
        e,
        n,
        u
      ), a.splice(t, 1), o !== null && o();
    }
  };
  function yb(e, t, n, a) {
    return F(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function du(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function pg(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function yg(e, t, n, a) {
    if (e.length === 0) return -1;
    a = pg(a);
    for (var u = 0; u < e.length; u++) {
      var o = e[u];
      if (o.type === t && o.listener === n && pg(o.optionsOrUseCapture) === a)
        return u;
    }
    return -1;
  }
  Ta.prototype.dispatchEvent = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = F(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var u = 0; u < n.length; u++) {
          var o = n[u];
          a.addEventListener(
            o.type,
            o.attachedListener,
            du(o.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (u = 0; u < n.length; u++)
          o = n[u], a.removeEventListener(
            o.type,
            o.attachedListener,
            du(o.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Ta.prototype.focus = function(e) {
    p(
      this._fragmentFiber.child,
      !0,
      bg,
      e,
      void 0,
      void 0
    );
  };
  function bg(e, t) {
    return e.tag === 6 ? !1 : (e = F(e), Ob(e, t));
  }
  Ta.prototype.focusLast = function(e) {
    var t = [];
    p(
      this._fragmentFiber.child,
      !0,
      Of,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !bg(t[n], e); n--) ;
  };
  function Of(e, t) {
    return t.push(e), !1;
  }
  Ta.prototype.blur = function() {
    var e = x(
      this._fragmentFiber
    );
    e !== null && (e = F(e), e = so(e).activeElement, e !== null && p(
      this._fragmentFiber.child,
      !1,
      bb,
      e,
      void 0,
      void 0
    ));
  };
  function bb(e, t) {
    return e.tag === 6 ? !1 : (e = F(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Ta.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), p(
      this._fragmentFiber.child,
      !1,
      xb,
      e,
      void 0,
      void 0
    );
  };
  function xb(e, t) {
    return e.tag === 6 || (e = F(e), t.observe(e)), !1;
  }
  Ta.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), p(
        this._fragmentFiber.child,
        !1,
        wb,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < Ja.length; n++) {
        var a = Ja[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Ja[t++] = a;
      }
      Ja.length = t;
    }
  };
  function wb(e, t) {
    return e.tag === 6 || (e = F(e), t.unobserve(e)), !1;
  }
  var Ja = [], _f = !1;
  function Sb(e, t, n) {
    Ja.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), _f || (_f = !0, _b(function() {
      _f = !1;
      var a = Ja;
      Ja = [];
      for (var u = 0; u < a.length; u++) {
        var o = a[u];
        o.observer.unobserve(o.instance);
      }
    }));
  }
  Ta.prototype.getClientRects = function() {
    var e = [];
    return p(
      this._fragmentFiber.child,
      !1,
      Eb,
      e,
      void 0,
      void 0
    ), e;
  };
  function Eb(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = F(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Ta.prototype.getRootNode = function(e) {
    var t = x(
      this._fragmentFiber
    );
    return t === null ? this : F(t).getRootNode(e);
  }, Ta.prototype.compareDocumentPosition = function(e) {
    var t = x(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    p(
      this._fragmentFiber.child,
      !1,
      Of,
      n,
      void 0,
      void 0
    );
    var a = F(t);
    if (n.length === 0) {
      if (n = a, R(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var u = a = n.compareDocumentPosition(e);
      return n === e ? u = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = z(t)[1], n === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = F(n).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = F(n[0]), u = F(n[n.length - 1]);
    var o = R(this._fragmentFiber) ? t.parentElement : a;
    if (o == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = o.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, o = o.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = t.compareDocumentPosition(e), y = u.compareDocumentPosition(e), E = f & Node.DOCUMENT_POSITION_CONTAINED_BY || y & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return y = a && o && f & Node.DOCUMENT_POSITION_FOLLOWING && y & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || o && u === e || E || y ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !o && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Tb(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Tb(e, t, n, a, u) {
    var o = ge(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!o)
        e: {
          for (; o !== null; ) {
            if (o.tag === 7 && (o === t || o.alternate === t)) {
              n = !0;
              break e;
            }
            o = o.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (o === null)
        return o = u.ownerDocument, u === o || u === o.documentElement || u === o.body;
      e: {
        for (o = t, t = x(t); o !== null; ) {
          if (!(o.tag !== 5 && o.tag !== 3 && o.tag !== 27 || o !== t && o.alternate !== t)) {
            o = !0;
            break e;
          }
          o = o.return;
        }
        o = !1;
      }
      return o;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!o) && !(t = o === n) && (t = I(
      n,
      o,
      L
    ), t === null ? t = !1 : (p(
      t,
      !0,
      U,
      o,
      n
    ), o = G, G = null, t = o !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!o) && !(t = o === a) && (t = I(
      a,
      o,
      L
    ), t === null ? t = !1 : (p(
      t,
      !0,
      q,
      o,
      a
    ), o = G, B = G = null, t = o !== null)), t) : !1;
  }
  function xg(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Ta.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(r(566));
    var t = [];
    p(
      this._fragmentFiber.child,
      !1,
      Of,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = z(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || x(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = F(a), xg(e, n);
        return;
      }
      if (a = F(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var u = t[a];
      u.tag === 6 ? (u = F(u), xg(u, n)) : F(u).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function Mb(e, t) {
    return e = F(e), wg(e, t), !1;
  }
  function wg(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Sg(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        e.addEventListener(
          u.type,
          u.attachedListener,
          du(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      for (var f = 0, y = 0; y < Ja.length; y++) {
        var E = Ja[y];
        (E.fragmentInstance !== t || E.observer !== o || E.instance !== e) && (Ja[f++] = E);
      }
      Ja.length = f, o.observe(e);
    }), wg(e, t));
  }
  function Ab(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          du(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(o) {
      typeof o.rootMargin == "string" ? Sb(
        t,
        o,
        e
      ) : o.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Nf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Nf(n), ce(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function Rb(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var u = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[ne])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (o = e.getAttribute("rel"), o === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (o !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (o = e.getAttribute("src"), (o !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && o && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var o = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === o)
          return e;
      } else return e;
      if (e = Ua(e.nextSibling), e === null) break;
    }
    return null;
  }
  function Cb(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = Ua(e.nextSibling), e === null)) return null;
    return e;
  }
  function Eg(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Ua(e.nextSibling), e === null)) return null;
    return e;
  }
  function Df(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Bf(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function zb(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function Ua(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var Uf = null;
  function Tg(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return Ua(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Mg(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function Ob(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function _b(e) {
    fg(function() {
      fg(function(t) {
        return e(t);
      });
    });
  }
  function Ag(e, t, n) {
    switch (t = so(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(r(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(r(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(r(454));
        return e;
      default:
        throw Error(r(451));
    }
  }
  function Rg(e, t, n) {
    for (var a in n) {
      var u = n[a];
      n.hasOwnProperty(a) && u != null && zt(e, t, a, null, ub, u);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === vt && (e.onclick = null), ce(e);
  }
  function Lf(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ce(e);
  }
  var La = /* @__PURE__ */ new Map(), Cg = /* @__PURE__ */ new Set();
  function co(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var Ol = Te.d;
  Te.d = {
    f: Nb,
    r: Db,
    D: Bb,
    C: Ub,
    L: Lb,
    m: kb,
    X: qb,
    S: Hb,
    M: Gb
  };
  function Nb() {
    var e = Ol.f(), t = Dr();
    return e || t;
  }
  function Db(e) {
    var t = De(e);
    t !== null && t.tag === 5 && t.type === "form" ? O0(t) : Ol.r(e);
  }
  var hu = typeof document > "u" ? null : document;
  function zg(e, t, n) {
    var a = hu;
    if (a && typeof t == "string" && t) {
      var u = dt(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof n == "string" && (u += '[crossorigin="' + n + '"]'), Cg.has(u) || (Cg.add(u), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(u) === null && (t = a.createElement("link"), Qn(t, "link", e), Ve(t), a.head.appendChild(t)));
    }
  }
  function Bb(e) {
    Ol.D(e), zg("dns-prefetch", e, null);
  }
  function Ub(e, t) {
    Ol.C(e, t), zg("preconnect", e, t);
  }
  function Lb(e, t, n) {
    Ol.L(e, t, n);
    var a = hu;
    if (a && e && t) {
      var u = 'link[rel="preload"][as="' + dt(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (u += '[imagesrcset="' + dt(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (u += '[imagesizes="' + dt(
        n.imageSizes
      ) + '"]')) : u += '[href="' + dt(e) + '"]';
      var o = u;
      switch (t) {
        case "style":
          o = mu(e);
          break;
        case "script":
          o = gu(e);
      }
      if (!(La.has(o) || (e = le(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), La.set(o, e), a.querySelector(u) !== null || t === "style" && a.querySelector(fo(o)) || t === "script" && a.querySelector(ho(o))))) {
        var f = a.createElement("link");
        Qn(f, "link", e), t === "style" && (f[he] = !0, f.onload = f.onerror = function() {
          kt(f);
        }), Ve(f), a.head.appendChild(f);
      }
    }
  }
  function kb(e, t) {
    Ol.m(e, t);
    var n = hu;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + dt(a) + '"][href="' + dt(e) + '"]', o = u;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          o = gu(e);
      }
      if (!La.has(o) && (e = le({ rel: "modulepreload", href: e }, t), La.set(o, e), n.querySelector(u) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ho(o)))
              return;
        }
        a = n.createElement("link"), Qn(a, "link", e), Ve(a), n.head.appendChild(a);
      }
    }
  }
  function Hb(e, t, n) {
    Ol.S(e, t, n);
    var a = hu;
    if (a && e) {
      var u = ke(a).hoistableStyles, o = mu(e);
      t = t || "default";
      var f = u.get(o);
      if (!f) {
        var y = { loading: 0, preload: null };
        if (f = a.querySelector(
          fo(o)
        ))
          y.loading = 5;
        else {
          e = le(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = La.get(o)) && kf(e, n);
          var E = f = a.createElement("link");
          Ve(E), Qn(E, "link", e), E._p = new Promise(function(D, j) {
            E.onload = D, E.onerror = j;
          }), E.addEventListener("load", function() {
            y.loading |= 1;
          }), E.addEventListener("error", function() {
            y.loading |= 2;
          }), y.loading |= 4, Gr(f, t, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: y
        }, u.set(o, f);
      }
    }
  }
  function qb(e, t) {
    Ol.X(e, t);
    var n = hu;
    if (n && e) {
      var a = ke(n).hoistableScripts, u = gu(e), o = a.get(u);
      o || (o = n.querySelector(ho(u)), o || (e = le({ src: e, async: !0 }, t), (t = La.get(u)) && Hf(e, t), o = n.createElement("script"), Ve(o), Qn(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(u, o));
    }
  }
  function Gb(e, t) {
    Ol.M(e, t);
    var n = hu;
    if (n && e) {
      var a = ke(n).hoistableScripts, u = gu(e), o = a.get(u);
      o || (o = n.querySelector(ho(u)), o || (e = le({ src: e, async: !0, type: "module" }, t), (t = La.get(u)) && Hf(e, t), o = n.createElement("script"), Ve(o), Qn(o, "link", e), n.head.appendChild(o)), o = {
        type: "script",
        instance: o,
        count: 1,
        state: null
      }, a.set(u, o));
    }
  }
  function Og(e, t, n, a) {
    var u = (u = pt.current) ? co(u) : null;
    if (!u) throw Error(r(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = mu(n.href), t = ke(
          u
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = mu(n.href);
          var o = ke(
            u
          ).hoistableStyles, f = o.get(e);
          if (f || (u = u.ownerDocument || u, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, o.set(e, f), (o = u.querySelector(
            fo(e)
          )) ? o._p || (f.instance = o, f.state.loading = 5) : (o = La.get(e), o || (o = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, La.set(e, o)), Xb(
            u,
            e,
            o,
            f.state
          ))), t && a === null)
            throw Error(r(528, ""));
          return f;
        }
        if (t && a !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = gu(n), t = ke(
          u
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, e));
    }
  }
  function mu(e) {
    return 'href="' + dt(e) + '"';
  }
  function fo(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function _g(e) {
    return le({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function Xb(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[he] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[he] = !0, t.onload = t.onerror = kt.bind(null, t), Qn(t, "link", n), Ve(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function gu(e) {
    return '[src="' + dt(e) + '"]';
  }
  function ho(e) {
    return "script[async]" + e;
  }
  function Ng(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + dt(n.href) + '"]'
          );
          if (a)
            return t.instance = a, Ve(a), a;
          var u = le({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Ve(a), Qn(a, "style", u), Gr(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          u = mu(n.href);
          var o = e.querySelector(
            fo(u)
          );
          if (o)
            return t.state.loading |= 4, t.instance = o, Ve(o), o;
          a = _g(n), (u = La.get(u)) && kf(a, u), o = (e.ownerDocument || e).createElement("link"), Ve(o);
          var f = o;
          return f._p = new Promise(function(y, E) {
            f.onload = y, f.onerror = E;
          }), Qn(o, "link", a), t.state.loading |= 4, Gr(o, n.precedence, e), t.instance = o;
        case "script":
          return o = gu(n.src), (u = e.querySelector(
            ho(o)
          )) ? (t.instance = u, Ve(u), u) : (a = n, (u = La.get(o)) && (a = le({}, n), Hf(a, u)), e = e.ownerDocument || e, u = e.createElement("script"), Ve(u), Qn(u, "link", a), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(r(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Gr(a, n.precedence, e));
    return t.instance;
  }
  function Gr(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = a.length ? a[a.length - 1] : null, o = u, f = 0; f < a.length; f++) {
      var y = a[f];
      if (y.dataset.precedence === t) o = y;
      else if (o !== u) break;
    }
    o ? o.parentNode.insertBefore(e, o.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function kf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Hf(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Xr = null;
  function Dg(e, t, n) {
    if (Xr === null) {
      var a = /* @__PURE__ */ new Map(), u = Xr = /* @__PURE__ */ new Map();
      u.set(n, a);
    } else
      u = Xr, a = u.get(n), a || (a = /* @__PURE__ */ new Map(), u.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), u = 0; u < n.length; u++) {
      var o = n[u];
      if (!(o[ne] || o[b] || e === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = o.getAttribute(t) || "";
        f = e + f;
        var y = a.get(f);
        y ? y.push(o) : a.set(f, [o]);
      }
    }
    return a;
  }
  function qf(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function jb(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        return t.rel === "stylesheet" ? (e = t.disabled, typeof t.precedence == "string" && e == null) : !0;
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function Bg(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Ug(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Lg(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function kg(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Lg(t), e.suspenseyImages.push(t)), e = Vb.bind(e), t.decode().then(e, e));
  }
  function Yb(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var u = mu(a.href), o = t.querySelector(
          fo(u)
        );
        if (o) {
          t = o._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = mo.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = o, Ve(o);
          return;
        }
        o = t.ownerDocument || t, a = _g(a), (u = La.get(u)) && kf(a, u), o = o.createElement("link"), Ve(o);
        var f = o;
        f._p = new Promise(function(y, E) {
          f.onload = y, f.onerror = E;
        }), Qn(o, "link", a), n.instance = o;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = mo.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var jr = 0;
  function Fb(e, t) {
    return e.stylesheets && e.count === 0 && Fr(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Fr(e, e.stylesheets), e.unsuspend) {
          var o = e.unsuspend;
          e.unsuspend = null, o();
        }
      }, 6e4 + t);
      0 < e.imgBytes && jr === 0 && (jr = 62500 * rb());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Fr(e, e.stylesheets), e.unsuspend)) {
            var o = e.unsuspend;
            e.unsuspend = null, o();
          }
        },
        (e.imgBytes > jr ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(u);
      };
    } : null;
  }
  function Hg(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Fr(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function mo() {
    this.count--, Hg(this);
  }
  function Vb() {
    this.imgCount--, Hg(this);
  }
  var Yr = null;
  function Fr(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Yr = /* @__PURE__ */ new Map(), t.forEach(Qb, e), Yr = null, mo.call(e));
  }
  function Qb(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Yr.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Yr.set(e, n);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), o = 0; o < u.length; o++) {
          var f = u[o];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      u = t.instance, f = u.getAttribute("data-precedence"), o = n.get(f) || a, o === a && n.set(null, u), n.set(f, u), this.count++, a = mo.bind(this), u.addEventListener("load", a), u.addEventListener("error", a), o ? o.parentNode.insertBefore(u, o.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var vu = {
    $$typeof: oe,
    Provider: null,
    Consumer: null,
    _currentValue: Mt,
    _currentValue2: Mt,
    _threadCount: 0
  };
  function Zb(e, t, n, a, u, o, f, y, E) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Rn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Rn(0), this.hiddenUpdates = Rn(null), this.identifierPrefix = a, this.onUncaughtError = u, this.onCaughtError = o, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = E, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function qg(e, t, n, a, u, o, f, y, E, D, j, P) {
    return e = new Zb(
      e,
      t,
      n,
      f,
      E,
      D,
      j,
      P,
      y
    ), t = 1, o === !0 && (t |= 24), o = ca(3, null, null, t), e.current = o, o.stateNode = e, t = Is(), t.refCount++, e.pooledCache = t, t.refCount++, o.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, ac(o), e;
  }
  function Gg(e) {
    return e ? (e = ji, e) : ji;
  }
  function Xg(e, t, n, a, u, o) {
    u = Gg(u), a.context === null ? a.context = u : a.pendingContext = u, a = Fl(t), a.payload = { element: n }, o = o === void 0 ? null : o, o !== null && (a.callback = o), n = Vl(e, a, t), n !== null && (ma(n, e, t), Fu(n, e, t));
  }
  function jg(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Gf(e, t) {
    jg(e, t), (e = e.alternate) && jg(e, t);
  }
  function Yg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = vi(e, 67108864);
      t !== null && ma(t, e, 67108864), Gf(e, 67108864);
    }
  }
  function Fg(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ea();
      t = Pa(t);
      var n = vi(e, t);
      n !== null && ma(n, e, t), Gf(e, t);
    }
  }
  var pu = !0;
  function Kb(e, t, n, a) {
    var u = ue.T;
    ue.T = null;
    var o = Te.p;
    try {
      Te.p = 2, Xf(e, t, n, a);
    } finally {
      Te.p = o, ue.T = u;
    }
  }
  function Jb(e, t, n, a) {
    var u = ue.T;
    ue.T = null;
    var o = Te.p;
    try {
      Te.p = 8, Xf(e, t, n, a);
    } finally {
      Te.p = o, ue.T = u;
    }
  }
  function Xf(e, t, n, a) {
    if (pu) {
      var u = jf(a);
      if (u === null)
        Sf(
          e,
          t,
          a,
          Vr,
          n
        ), Qg(e, a);
      else if ($b(
        u,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Qg(e, a), t & 4 && -1 < Wb.indexOf(e)) {
        for (; u !== null; ) {
          var o = De(u);
          if (o !== null)
            switch (o.tag) {
              case 3:
                if (o = o.stateNode, o.current.memoizedState.isDehydrated) {
                  var f = Bn(o.pendingLanes);
                  if (f !== 0) {
                    var y = o;
                    for (y.pendingLanes |= 2, y.entangledLanes |= 2; f; ) {
                      var E = 1 << 31 - Fe(f);
                      y.entanglements[1] |= E, f &= ~E;
                    }
                    sl(o), (St & 6) === 0 && (Or = ze() + 500, uo(0));
                  }
                }
                break;
              case 31:
              case 13:
                y = vi(o, 2), y !== null && ma(y, o, 2), Dr(), Gf(o, 2);
            }
          if (o = jf(a), o === null && Sf(
            e,
            t,
            a,
            Vr,
            n
          ), o === u) break;
          u = o;
        }
        u !== null && a.stopPropagation();
      } else
        Sf(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function jf(e) {
    return e = Ya(e), Yf(e);
  }
  var Vr = null;
  function Yf(e) {
    if (Vr = null, e = ge(e), e !== null) {
      var t = d(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = h(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = m(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Vr = e, null;
  }
  function Vg(e) {
    switch (e) {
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
        switch (Ne()) {
          case at:
            return 2;
          case wt:
            return 8;
          case ut:
          case $e:
            return 32;
          case Xe:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ff = !1, ai = null, li = null, ii = null, go = /* @__PURE__ */ new Map(), vo = /* @__PURE__ */ new Map(), ui = [], Wb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Qg(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        ai = null;
        break;
      case "dragenter":
      case "dragleave":
        li = null;
        break;
      case "mouseover":
      case "mouseout":
        ii = null;
        break;
      case "pointerover":
      case "pointerout":
        go.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        vo.delete(t.pointerId);
    }
  }
  function po(e, t, n, a, u, o) {
    return e === null || e.nativeEvent !== o ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: o,
      targetContainers: [u]
    }, t !== null && (t = De(t), t !== null && Yg(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function $b(e, t, n, a, u) {
    switch (t) {
      case "focusin":
        return ai = po(
          ai,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "dragenter":
        return li = po(
          li,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "mouseover":
        return ii = po(
          ii,
          e,
          t,
          n,
          a,
          u
        ), !0;
      case "pointerover":
        var o = u.pointerId;
        return go.set(
          o,
          po(
            go.get(o) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
      case "gotpointercapture":
        return o = u.pointerId, vo.set(
          o,
          po(
            vo.get(o) || null,
            e,
            t,
            n,
            a,
            u
          )
        ), !0;
    }
    return !1;
  }
  function Zg(e) {
    var t = ge(e.target);
    if (t !== null) {
      var n = d(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = h(n), t !== null) {
            e.blockedOn = t, vl(e.priority, function() {
              Fg(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = m(n), t !== null) {
            e.blockedOn = t, vl(e.priority, function() {
              Fg(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Qr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = jf(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        ja = a, n.target.dispatchEvent(a), ja = null;
      } else
        return t = De(n), t !== null && Yg(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Kg(e, t, n) {
    Qr(e) && n.delete(t);
  }
  function Pb() {
    Ff = !1, ai !== null && Qr(ai) && (ai = null), li !== null && Qr(li) && (li = null), ii !== null && Qr(ii) && (ii = null), go.forEach(Kg), vo.forEach(Kg);
  }
  function Zr(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ff || (Ff = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      Pb
    )));
  }
  var Kr = null;
  function Jg(e) {
    Kr !== e && (Kr = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Kr === e && (Kr = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], u = e[t + 2];
          if (typeof a != "function") {
            if (Yf(a || n) === null)
              continue;
            break;
          }
          var o = De(n);
          o !== null && (e.splice(t, 3), t -= 3, Tc(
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
  function yu(e) {
    function t(E) {
      return Zr(E, e);
    }
    ai !== null && Zr(ai, e), li !== null && Zr(li, e), ii !== null && Zr(ii, e), go.forEach(t), vo.forEach(t);
    for (var n = 0; n < ui.length; n++) {
      var a = ui[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < ui.length && (n = ui[0], n.blockedOn === null); )
      Zg(n), n.blockedOn === null && ui.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var u = n[a], o = n[a + 1], f = u[S] || null;
        if (typeof o == "function")
          f || Jg(n);
        else if (f) {
          var y = null;
          if (o && o.hasAttribute("formAction")) {
            if (u = o, f = o[S] || null)
              y = f.formAction;
            else if (Yf(u) !== null) continue;
          } else y = f.action;
          typeof y == "function" ? n[a + 1] = y : (n.splice(a, 3), a -= 3), Jg(n);
        }
      }
  }
  function Wg() {
    function e(o) {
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
    function t() {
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
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function Vf(e) {
    this._internalRoot = e;
  }
  Jr.prototype.render = Vf.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(r(409));
    var n = t.current, a = Ea();
    Xg(n, a, e, t, null, null);
  }, Jr.prototype.unmount = Vf.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Xg(e.current, 2, null, e, null, null), Dr(), t[Y] = null;
    }
  };
  function Jr(e) {
    this._internalRoot = e;
  }
  Jr.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = gl();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < ui.length && t !== 0 && t < ui[n].priority; n++) ;
      ui.splice(n, 0, e), n === 0 && Zg(e);
    }
  };
  var $g = i.version;
  if ($g !== "19.3.1")
    throw Error(
      r(
        527,
        $g,
        "19.3.1"
      )
    );
  Te.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(r(188)) : (e = Object.keys(e).join(","), Error(r(268, e)));
    return e = v(t), e = e !== null ? w(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Ib = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ue,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Wr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Wr.isDisabled && Wr.supportsFiber)
      try {
        $t = Wr.inject(
          Ib
        ), Pt = Wr;
      } catch {
      }
  }
  return bo.createRoot = function(e, t) {
    if (!c(e)) throw Error(r(299));
    var n = !1, a = "", u = G0, o = X0, f = j0;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (o = t.onCaughtError), t.onRecoverableError !== void 0 && (f = t.onRecoverableError)), t = qg(
      e,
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
      Wg
    ), e[Y] = t.current, wf(e), new Vf(t);
  }, bo.hydrateRoot = function(e, t, n) {
    if (!c(e)) throw Error(r(299));
    var a = !1, u = "", o = G0, f = X0, y = j0, E = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (u = n.identifierPrefix), n.onUncaughtError !== void 0 && (o = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (y = n.onRecoverableError), n.formState !== void 0 && (E = n.formState)), t = qg(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      u,
      E,
      o,
      f,
      y,
      Wg
    ), t.context = Gg(null), n = t.current, a = Ea(), a = Pa(a), u = Fl(a), u.callback = null, Vl(n, u, a), n = a, t.current.lanes = n, vn(t, n), sl(t), e[Y] = t.current, wf(e), new Jr(t);
  }, bo.version = "19.3.1", bo;
}
var ov;
function r2() {
  if (ov) return Kf.exports;
  ov = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (i) {
        console.error(i);
      }
  }
  return l(), Kf.exports = o2(), Kf.exports;
}
var Nl = r2(), s2 = xp();
const Ao = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function si(l, i) {
  const s = [];
  let r = 0, c = 0;
  for (let d = 0; d < l.length; d++) {
    const h = l[d];
    h === "(" ? r++ : h === ")" ? r-- : h === i && r === 0 && (s.push(l.slice(c, d)), c = d + 1);
  }
  return s.push(l.slice(c)), s.map((d) => d.trim()).filter(Boolean);
}
const Co = (l, i) => l.endsWith("%") ? i * parseFloat(l) / 100 : parseFloat(l) || 0;
function bu(l, i) {
  if (!l) return i / 2;
  const s = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(l);
  return s ? i * Number(s[1]) / 100 + (s[2] === "-" ? -1 : 1) * Number(s[3]) : /^-?[\d.]/.test(l) ? Co(l, i) : l === "left" || l === "top" ? 0 : l === "right" || l === "bottom" ? i : i / 2;
}
function Ld(l, i, s) {
  let [r, c, d, h] = si(l, " ");
  return h ? [r === "right" ? i - bu(c, i) : bu(c, i), d === "bottom" ? s - bu(h, s) : bu(h, s)] : ((r === "top" || r === "bottom" || c === "left" || c === "right") && ([r, c] = [c, r]), [bu(r, i), bu(c, s)]);
}
const rv = /* @__PURE__ */ new WeakMap();
function Mu(l, i = "") {
  const s = rv.get(l);
  if (s && s.key === i) return s.ok;
  let r = !1;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const d = c.getContext("2d", { willReadFrequently: !0 });
    d && (d.drawImage(l, 0, 0, 1, 1), d.getImageData(0, 0, 1, 1), r = !0);
  } catch {
  }
  return rv.set(l, { key: i, ok: r }), r;
}
const Pf = /* @__PURE__ */ new WeakMap();
function kd(l, i) {
  if (l.complete) return l.naturalWidth > 0;
  if (!i) return !1;
  let s = Pf.get(l);
  if (!s) {
    const r = s = /* @__PURE__ */ new Set();
    Pf.set(l, r), l.addEventListener(
      "load",
      () => {
        Pf.delete(l), r.forEach((c) => c());
      },
      { once: !0 }
    );
  }
  return s.add(i), !1;
}
const c2 = (l) => {
  try {
    const i = new URL(l, location.href);
    return i.protocol === "data:" || i.protocol === "blob:" || i.origin === location.origin;
  } catch {
    return !1;
  }
}, $r = /* @__PURE__ */ new Map();
function wp(l) {
  let i = $r.get(l);
  return i || ($r.size > 200 && $r.clear(), i = new Image(), c2(l) || (i.crossOrigin = "anonymous"), i.decoding = "async", i.src = l, $r.set(l, i)), i;
}
function sv(l, i, s, r, c, d, h) {
  const m = h.objectFit;
  let g = c.w, v = c.h;
  if (m !== "fill") {
    const R = Math.min(c.w / s, c.h / r), z = m === "cover" ? Math.max(c.w / s, c.h / r) : m === "none" ? 1 : m === "scale-down" ? Math.min(1, R) : R;
    g = s * z, v = r * z;
  }
  const [w, p] = Ld(h.objectPosition, c.w - g, c.h - v), x = d > 0 || g > c.w + 0.5 || v > c.h + 0.5;
  x && (l.save(), l.beginPath(), l.roundRect(c.x, c.y, c.w, c.h, d), l.clip()), l.drawImage(i, c.x + w, c.y + p, g, v), x && l.restore();
}
const cv = /* @__PURE__ */ new WeakMap();
let fv = !1;
function f2(l, i, s, r, c, d) {
  if (fv) return;
  const h = `${s}|${d}|${Math.round(r.w)}x${Math.round(r.h)}`;
  let m = cv.get(i);
  if (!m || m.key !== h) {
    const g = i.cloneNode(!0), v = [i, ...i.querySelectorAll("*")], w = [g, ...g.querySelectorAll("*")];
    v.forEach((x, R) => {
      const z = getComputedStyle(x), O = w[R];
      O.removeAttribute("class"), O.style.fill = z.fill, O.style.stroke = z.stroke, O.style.animation = "none";
    }), g.setAttribute("xmlns", "http://www.w3.org/2000/svg"), g.setAttribute("width", String(r.w)), g.setAttribute("height", String(r.h)), g.style.color = s;
    const p = new Image();
    p.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(g))}`, m = { key: h, image: p }, cv.set(i, m);
  }
  kd(m.image, c) && (Mu(m.image) ? l.drawImage(m.image, r.x, r.y, r.w, r.h) : fv = !0);
}
function dv(l, i) {
  const s = [];
  for (const r of l) {
    const c = si(r, " "), d = [];
    for (; c.length && /^-?[\d.]+(%|px)$/.test(c[c.length - 1]); ) d.unshift(c.pop());
    if (!c.length) continue;
    const h = c.join(" ").replace(/currentcolor/gi, i);
    d.length || s.push({ color: h, at: null, px: !1 });
    for (const m of d) s.push({ color: h, at: parseFloat(m), px: m.endsWith("px") });
  }
  return s.length > 1 ? s : null;
}
function d2(l, i) {
  const s = /^url\((['"]?)(.*)\1\)$/.exec(l);
  if (s) return { kind: "url", src: s[2] };
  const r = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(l);
  if (!r) return null;
  const c = !!r[1], d = si(r[3], ","), h = d[0] ?? "", m = h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), g = m === "" && h !== "";
  if (r[2] === "linear") {
    let z = Math.PI, O = "", F = g;
    if (/^to\s/.test(m)) {
      const B = /top/.test(m) ? "t" : /bottom/.test(m) ? "b" : "", U = /left/.test(m) ? "l" : /right/.test(m) ? "r" : "";
      B && U ? O = B + U : z = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[B || U] ?? Math.PI, F = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)) {
      const B = parseFloat(m);
      z = m.endsWith("turn") ? B * Math.PI * 2 : m.endsWith("grad") ? B * Math.PI / 200 : m.endsWith("rad") ? B : B * Math.PI / 180, F = !0;
    }
    const G = dv(F ? d.slice(1) : d, i);
    return G && { kind: "linear", repeating: c, stops: G, angle: z, corner: O };
  }
  const v = g || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m), [w = "", p = "center"] = v ? m.split(/\s*\bat\s+/) : [], x = w.match(/-?[\d.]+(px|%)/g) ?? [], R = dv(v ? d.slice(1) : d, i);
  return R && {
    kind: "radial",
    repeating: c,
    stops: R,
    circle: /circle/.test(w) || x.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(w)?.[0] ?? "farthest-corner",
    size: x,
    at: p
  };
}
const Pr = /* @__PURE__ */ new Map();
function h2(l) {
  const i = l.backgroundImage, s = /currentcolor/i.test(i) ? `${i}|${l.color}` : i;
  let r = Pr.get(s);
  return r || (Pr.size > 300 && Pr.clear(), r = si(i, ",").map((c) => d2(c, l.color)), Pr.set(s, r)), r;
}
function hv(l) {
  const i = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(l);
  if (i) return `rgba(${i[1]}, ${i[2]}, ${i[3]}, 0)`;
  const s = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(l);
  return s ? `${s[1]} / 0)` : l;
}
function mv(l, i, s, r = 1) {
  const c = l.map((w) => w.at === null ? null : w.px ? w.at / Math.max(i, 1e-6) : w.at / 100);
  c[0] === null && (c[0] = 0), c[c.length - 1] === null && (c[c.length - 1] = 1);
  for (let w = 1; w < c.length; w++) {
    if (c[w] === null) {
      let p = w;
      for (; c[p] === null; ) p++;
      const x = c[w - 1], R = Math.max(c[p], x);
      for (let z = w; z < p; z++) c[z] = x + (R - x) * (z - w + 1) / (p - w + 1);
    }
    c[w] = Math.max(c[w], c[w - 1]);
  }
  let d = [];
  l.forEach((w, p) => {
    const x = c[p], R = l[p - 1], z = l[p + 1], O = !Ao(w.color), F = O && !!R && Ao(R.color), G = O && !!z && Ao(z.color);
    F && d.push([x, hv(R.color)]), G && d.push([x, hv(z.color)]), !F && !G && d.push([x, w.color]);
  });
  let h = d[0][0], m = d[d.length - 1][0];
  const g = m - h;
  if (s && g > 1e-4) {
    const w = Math.floor(-h / g), p = Math.ceil((r - h) / g) - w;
    if (p > 200) return null;
    const x = d;
    d = [];
    for (let R = w; R < w + p; R++) for (const [z, O] of x) d.push([z + R * g, O]);
    h += w * g, m = h + p * g;
  }
  const v = Math.max(m - h, 0.02 / Math.max(i, 1e-6));
  return { from: h, to: h + v, stops: d.map(([w, p]) => [Math.min(1, Math.max(0, (w - h) / v)), p]) };
}
function m2(l, i, s, r) {
  if (i.kind === "linear") {
    let z = i.angle;
    if (i.corner) {
      const I = Math.atan2(r, s);
      z = { tr: I, br: Math.PI - I, bl: Math.PI + I, tl: -I }[i.corner] ?? I;
    }
    const O = Math.sin(z), F = Math.cos(z), G = Math.abs(s * O) + Math.abs(r * F), B = mv(i.stops, G, i.repeating);
    if (!B) return;
    const U = (I) => s / 2 + O * G * (I - 0.5), q = (I) => r / 2 - F * G * (I - 0.5), L = l.createLinearGradient(U(B.from), q(B.from), U(B.to), q(B.to));
    for (const [I, le] of B.stops) L.addColorStop(I, le);
    l.fillStyle = L, l.fillRect(0, 0, s, r);
    return;
  }
  const [c, d] = Ld(i.at, s, r), h = [Math.abs(c), Math.abs(s - c)], m = [Math.abs(d), Math.abs(r - d)], g = i.extent.startsWith("closest") ? Math.min : Math.max;
  let v = g(...h), w = g(...m);
  if (i.size.length ? (v = Co(i.size[0], s), w = i.size[1] ? Co(i.size[1], r) : v) : i.circle ? v = w = i.extent.endsWith("corner") ? Math.hypot(v, w) : g(v, w) : i.extent.endsWith("corner") && (v *= Math.SQRT2, w *= Math.SQRT2), v < 0.01 || w < 0.01) return;
  const p = mv(i.stops, v, i.repeating, Math.hypot(Math.max(...h) / v, Math.max(...m) / w));
  if (!p) return;
  const x = Math.max(0, v * p.from), R = l.createRadialGradient(0, 0, x, 0, 0, Math.max(v * p.to, x + 1e-3));
  for (const [z, O] of p.stops) R.addColorStop(z, O);
  l.save(), l.translate(c, d), l.scale(1, w / v), l.fillStyle = R, l.fillRect(-c, -d * v / w, s, r * v / w), l.restore();
}
function g2(l, i, s, r, c) {
  const d = h2(i), h = si(i.backgroundSize, ","), m = si(i.backgroundPosition, ","), g = si(i.backgroundRepeat, ",");
  for (let v = d.length - 1; v >= 0; v--) {
    const w = d[v];
    if (!w) continue;
    let p = null, x = s.w, R = s.h;
    if (w.kind === "url") {
      if (p = wp(w.src), !kd(p, c) || !Mu(p)) continue;
      x = p.naturalWidth, R = p.naturalHeight;
    }
    const z = h[v % h.length] ?? "auto";
    if (z === "cover" || z === "contain") {
      const ee = (z === "cover" ? Math.max : Math.min)(s.w / x, s.h / R);
      x *= ee, R *= ee;
    } else {
      const [ee = "auto", K = "auto"] = si(z, " "), fe = x / R;
      ee !== "auto" && (x = Co(ee, s.w)), K !== "auto" && (R = Co(K, s.h)), p && ee !== "auto" && K === "auto" && (R = x / fe), p && ee === "auto" && K !== "auto" && (x = R * fe);
    }
    if (!(x >= 0.5 && R >= 0.5)) continue;
    const [O, F] = Ld(m[v % m.length] ?? "0% 0%", s.w - x, s.h - R), G = g[v % g.length] ?? "repeat", [B, U = B] = G.split(" "), q = G !== "repeat-y" && B !== "no-repeat", L = G !== "repeat-x" && U !== "no-repeat", I = s.x + O, le = s.y + F, ie = q ? Math.floor((r.x - I) / x) : 0, we = q ? Math.floor((r.x + r.w - I - 0.01) / x) : 0, Oe = L ? Math.floor((r.y - le) / R) : 0, Be = L ? Math.floor((r.y + r.h - le - 0.01) / R) : 0;
    if (!((we - ie + 1) * (Be - Oe + 1) > 400))
      try {
        for (let ee = Oe; ee <= Be; ee++)
          for (let K = ie; K <= we; K++)
            l.save(), l.translate(I + K * x, le + ee * R), p ? l.drawImage(p, 0, 0, x, R) : m2(l, w, x, R), l.restore();
      } catch {
        l.restore();
      }
  }
}
function v2(l, i, s, r, c, d, h, m) {
  const g = i.textContent ?? "";
  let v = g.replace(/\s+/g, " ").trim();
  if (!v) return;
  m.selectNodeContents(i);
  const w = [...m.getClientRects()].filter((U) => U.width > 0.5);
  if (!w.some(h)) return;
  const p = s.textTransform;
  p === "uppercase" ? v = v.toLocaleUpperCase(d) : p === "lowercase" ? v = v.toLocaleLowerCase(d) : p === "capitalize" && (v = v.replace(/(^|\s)(\S)/g, (U, q, L) => q + L.toUpperCase()));
  const x = s.direction === "rtl";
  l.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`, "letterSpacing" in l && (l.letterSpacing = s.letterSpacing === "normal" ? "0px" : s.letterSpacing), l.direction = x ? "rtl" : "ltr", l.textAlign = "left", l.fillStyle = s.color, l.textBaseline = "alphabetic";
  const R = l.measureText("Hgİş"), z = R.fontBoundingBoxAscent, O = R.fontBoundingBoxDescent, F = l.measureText(" ").width, G = v.split(" ");
  let B = 0;
  w.forEach((U, q) => {
    let L = "";
    if (q === w.length - 1) L = G.slice(B).join(" ");
    else
      for (; B < G.length; ) {
        const ie = L ? `${L} ${G[B]}` : G[B];
        if (L && l.measureText(ie).width > U.width + 1) break;
        L = ie, B++;
      }
    if (!L || !h(U)) return;
    const I = q === 0 && !x && /^\s/.test(g) && U.width - l.measureText(L).width > F * 0.5 ? F : 0, le = U.top - c + (U.height - (z + O)) / 2 + z;
    l.fillText(L, U.left - r + I, le);
  });
}
let _l;
function p2(l, i, s, r) {
  const c = l.getTransform(), d = c.a, h = c.d, m = Math.max(0, Math.floor(i.x * d + c.e)), g = Math.max(0, Math.floor(i.y * h + c.f)), v = Math.min(l.canvas.width, Math.ceil((i.x + i.w) * d + c.e)) - m, w = Math.min(l.canvas.height, Math.ceil((i.y + i.h) * h + c.f)) - g;
  if (v < 1 || w < 1) return;
  const p = Math.ceil(r * d * 3);
  _l ??= document.createElement("canvas"), _l.width = v + 2 * p, _l.height = w + 2 * p;
  const x = _l.getContext("2d");
  x && (x.imageSmoothingEnabled = !1, x.drawImage(l.canvas, m, g, v, w, p, p, v, w), x.drawImage(_l, p, p, 1, w, 0, p, p, w), x.drawImage(_l, p + v - 1, p, 1, w, p + v, p, p, w), x.drawImage(_l, 0, p, v + 2 * p, 1, 0, 0, v + 2 * p, p), x.drawImage(_l, 0, p + w - 1, v + 2 * p, 1, 0, p + w, v + 2 * p, p), l.save(), l.beginPath(), l.roundRect(i.x, i.y, i.w, i.h, s), l.clip(), l.setTransform(1, 0, 0, 1, 0, 0), l.globalAlpha = 1, l.clearRect(m, g, v, w), l.filter = `blur(${r * d}px)`, l.drawImage(_l, m - p, g - p), l.restore());
}
function y2(l, i) {
  const s = l.position !== "static", r = (s || i) && l.zIndex !== "auto" && parseInt(l.zIndex, 10) || 0;
  return r ? [r < 0 ? 0 : 3, r] : [s || l.opacity !== "1" || l.transform !== "none" || l.filter !== "none" || l.isolation === "isolate" || (l.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function b2(l, i) {
  if (!l || l === "none") return null;
  const s = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(l);
  if (s) {
    const O = new Path2D();
    return O.addPath(new Path2D(s[1]), new DOMMatrix().translate(i.x, i.y)), O;
  }
  const r = /^inset\((.*)\)$/s.exec(l);
  if (!r) return null;
  const [c, d = ""] = r[1].split(/\s+round\s+/), h = (O, F) => O.endsWith("%") ? parseFloat(O) / 100 * F : parseFloat(O) || 0, m = c.trim().split(/\s+/), g = h(m[0], i.h), v = h(m[1] ?? m[0], i.w), w = h(m[2] ?? m[0], i.h), p = h(m[3] ?? m[1] ?? m[0], i.w), x = Math.max(0, i.w - p - v), R = Math.max(0, i.h - g - w), z = new Path2D();
  return z.roundRect(i.x + p, i.y + g, x, R, Math.min(d ? h(d.trim().split(/\s+/)[0], Math.min(x, R)) : 0, x / 2, R / 2)), z;
}
const gv = (l) => l.width <= 0 || l.height <= 0 || l.width <= 1 && l.height <= 1;
let If;
function x2(l) {
  if (If?.of === l) return If.is;
  let i;
  try {
    i = Intl.getCanonicalLocales(l)[0];
  } catch {
  }
  return If = { of: l, is: i }, i;
}
function Ts(l, i, s) {
  const { origin: r, region: c, pinnedIn: d, skip: h, onStale: m, cacheKey: g = document.documentElement.className, found: v } = s, w = r.left, p = r.top, x = [], R = (B) => !c || B.right > c.left && B.left < c.right && B.bottom > c.top && B.top < c.bottom, z = x2(document.documentElement.lang), O = document.createRange(), F = (B, U, q = !1, L = getComputedStyle(B), I) => {
    if (h?.(B) || L.display === "none" || L.visibility === "hidden") return;
    const le = U * Number(L.opacity);
    if (le < 0.01) return;
    if (!q && B !== i && (L.position === "fixed" || L.position === "sticky")) {
      x.push({ element: B, opacity: U }), v?.pinned.push(B);
      return;
    }
    const ie = () => {
      const ee = /flex|grid/.test(L.display), K = [];
      for (const fe of B.childNodes) {
        if (!(fe instanceof Element)) {
          K.push({ node: fe, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const oe = getComputedStyle(fe);
        let V;
        if (oe.position !== "fixed" && oe.position !== "sticky" && oe.display !== "contents" && (V = fe.getBoundingClientRect(), gv(V) || !R(V)))
          continue;
        const [W, te] = y2(oe, ee);
        K.push({ node: fe, childStyle: oe, layer: W, z: te, rect: V });
      }
      K.sort((fe, oe) => fe.layer - oe.layer || fe.z - oe.z);
      for (const { node: fe, childStyle: oe, rect: V } of K)
        oe ? F(fe, le, !1, oe, V) : fe.nodeType === Node.TEXT_NODE && (l.globalAlpha = le, v2(l, fe, L, w, p, z, R, O));
    };
    if (L.display === "contents") {
      ie();
      return;
    }
    const we = I ?? B.getBoundingClientRect();
    if (gv(we) || !R(we)) return;
    if (v) {
      if (q) v.touched = !0;
      else if (!v.loose) {
        const ee = B.style;
        v.loose = L.animationName !== "none" || L.backgroundImage !== "none" && L.backgroundAttachment.includes("fixed") || !!ee && !!(ee.transform || ee.translate || ee.rotate || ee.scale);
      }
    }
    const Oe = { x: we.left - w, y: we.top - p, w: we.width, h: we.height }, Be = b2(L.clipPath, Oe);
    Be && (l.save(), l.clip(Be));
    try {
      G(B, L, we, Oe, le, ie);
    } finally {
      Be && l.restore();
    }
  }, G = (B, U, q, L, I, le) => {
    const ie = Math.min(parseFloat(U.borderTopLeftRadius) || 0, q.width / 2, q.height / 2), we = /blur\(([\d.]+)px\)/.exec(U.backdropFilter);
    we && p2(l, L, ie, Number(we[1])), l.globalAlpha = I;
    const Oe = U.backgroundClip !== "text";
    if (Oe && Ao(U.backgroundColor) && (l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, ie), l.fillStyle = U.backgroundColor, l.fill()), Oe && U.backgroundImage !== "none") {
      const K = { ...L };
      c && (K.x = Math.max(L.x, c.left - w), K.y = Math.max(L.y, c.top - p), K.w = Math.min(L.x + L.w, c.right - w) - K.x, K.h = Math.min(L.y + L.h, c.bottom - p) - K.y);
      const fe = U.backgroundAttachment.includes("fixed") ? { x: -w, y: -p, w: innerWidth, h: innerHeight } : L;
      l.save(), l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, ie), l.clip(), g2(l, U, fe, K, m), l.restore();
    }
    const Be = parseFloat(U.borderTopWidth) || 0;
    if (Be > 0 && U.borderTopStyle !== "none" && Ao(U.borderTopColor) && (l.beginPath(), l.roundRect(L.x + Be / 2, L.y + Be / 2, L.w - Be, L.h - Be, Math.max(0, ie - Be / 2)), l.lineWidth = Be, l.strokeStyle = U.borderTopColor, l.setLineDash(U.borderTopStyle === "dashed" ? [4, 3] : []), l.stroke(), l.setLineDash([])), B instanceof SVGSVGElement) {
      f2(l, B, U.color, L, m, g);
      return;
    }
    if (B instanceof HTMLCanvasElement) {
      B.width && B.height && Mu(B) && l.drawImage(B, L.x, L.y, L.w, L.h);
      return;
    }
    if (B instanceof HTMLImageElement) {
      const K = B.currentSrc || B.src;
      if (!K) return;
      const fe = B.complete && B.naturalWidth && Mu(B, K) ? B : wp(K);
      kd(fe, m) && Mu(fe, K) && sv(l, fe, fe.naturalWidth, fe.naturalHeight, L, ie, U);
      return;
    }
    if (B instanceof HTMLVideoElement) {
      B.readyState >= 2 && B.videoWidth && Mu(B, B.currentSrc) && sv(l, B, B.videoWidth, B.videoHeight, L, ie, U);
      return;
    }
    const ee = B !== i && U.overflow !== "visible" && B !== document.body && B !== document.documentElement;
    ee && (l.save(), l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, ie), l.clip()), le(), ee && l.restore();
  };
  F(i, 1);
  for (let B = 0; B < x.length; B++) {
    if (d) {
      const U = x[B].element.getBoundingClientRect();
      if (!(U.right > d.left && U.left < d.right && U.bottom > d.top && U.top < d.bottom)) continue;
    }
    F(x[B].element, x[B].opacity, !0);
  }
  l.globalAlpha = 1;
}
function w2(l, i, s, r, c) {
  Ts(l, i, {
    ...c,
    origin: s,
    region: { left: s.left - r, top: s.top - r, right: s.left + s.width + r, bottom: s.top + s.height + r }
  });
}
function Wa(l, i, { omega: s, zeta: r }, c) {
  const d = l.x - i;
  if (r > 0.9995) {
    const g = l.v + s * d, v = Math.exp(-s * c);
    l.x = i + (d + g * c) * v, l.v = (l.v - s * g * c) * v;
  } else {
    const g = s * Math.sqrt(1 - r * r), v = (l.v + r * s * d) / g, w = Math.exp(-r * s * c), p = Math.cos(g * c), x = Math.sin(g * c), R = (d * p + v * x) * w;
    l.x = i + R, l.v = w * g * (v * p - d * x) - r * s * R;
  }
  const h = Math.max(1, Math.abs(i)), m = Math.abs(l.x - i) < 5e-4 * h && Math.abs(l.v) < 5e-3 * h;
  return m && (l.x = i, l.v = 0), !m;
}
const Ro = {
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
}, xt = {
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
}, bd = { ...Ro, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...Ro });
({ ...bd });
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
}, ci = {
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
function Sp(l) {
  return Math.min(Math.max(ci.reach * l, ci.reachMin), Math.max(ci.reachMin, ci.reachMax));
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
}, ed = /* @__PURE__ */ new WeakSet(), S2 = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function vv(l, i, s = 0.55) {
  return i > 0 ? Math.sign(l) * i * (1 - 1 / (Math.abs(l) * s / i + 1)) : 0;
}
const In = (l, i, s) => l + (i - l) * s, xe = (l, i = 0, s = 1) => Math.max(i, Math.min(s, l)), hl = (l, i, s) => {
  const r = xe((s - l) / (i - l));
  return r * r * (3 - 2 * r);
}, xu = (l, i, s) => [In(l[0], i[0], s), In(l[1], i[1], s), In(l[2], i[2], s)], E2 = (l) => `rgb(${Math.round(l[0] * 255)} ${Math.round(l[1] * 255)} ${Math.round(l[2] * 255)})`, T2 = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function Hd(l) {
  for (let i = l; i; i = i.parentElement) {
    const s = getComputedStyle(i).backgroundColor;
    if (T2(s)) return s;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const To = 120, pv = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], M2 = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, A2 = `#version 300 es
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
function R2() {
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!i) return null;
  const s = (b, S) => {
    const Y = i.createShader(b);
    return Y ? (i.shaderSource(Y, S), i.compileShader(Y), Y) : null;
  }, r = s(i.VERTEX_SHADER, M2), c = s(i.FRAGMENT_SHADER, A2), d = i.createProgram();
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
  }, v = (b) => {
    const S = i.createTexture();
    return i.bindTexture(i.TEXTURE_2D, S), i.texImage2D(i.TEXTURE_2D, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, new Uint8Array(4)), g(b), b && i.generateMipmap(i.TEXTURE_2D), S;
  }, w = m(), p = (b, S, Y, Q) => {
    const M = S.width, X = S.height;
    if (!b.tex || b.w !== M || b.h !== X ? (b.tex && i.deleteTexture(b.tex), b.tex = i.createTexture(), i.bindTexture(i.TEXTURE_2D, b.tex), g(Y), i.texStorage2D(i.TEXTURE_2D, Y ? Math.floor(Math.log2(Math.max(M, X))) + 1 : 1, i.RGBA8, M, X), b.w = M, b.h = X, Q = null) : i.bindTexture(i.TEXTURE_2D, b.tex), Q && w.ctx) {
      const Z = Math.min(M, Math.max(w.canvas.width, Q.w)), ne = Math.min(X, Math.max(w.canvas.height, Q.h));
      (w.canvas.width !== Z || w.canvas.height !== ne) && (w.canvas.width = Z, w.canvas.height = ne), Q = { x: Math.min(Q.x, M - Z), y: Math.min(Q.y, X - ne), w: Z, h: ne };
      const he = w.ctx;
      he.globalCompositeOperation = "copy", he.imageSmoothingEnabled = !1, he.drawImage(S, Q.x, Q.y, Q.w, Q.h, 0, 0, Q.w, Q.h), i.texSubImage2D(i.TEXTURE_2D, 0, Q.x, X - Q.y - Q.h, i.RGBA, i.UNSIGNED_BYTE, w.canvas);
    } else
      Q = null, i.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, i.RGBA, i.UNSIGNED_BYTE, S);
    return Y && i.generateMipmap(i.TEXTURE_2D), Q ?? null;
  }, x = m(), R = m();
  if (!x.ctx || !R.ctx) return null;
  const z = 12, O = /* @__PURE__ */ new Map();
  let F = 0;
  const G = (b, S) => {
    const Y = m();
    return Y.canvas.width = b, Y.canvas.height = S, Y;
  }, B = (b, S, Y, Q) => {
    const M = `${b}x${S}|${Y}x${Q}`;
    let X = O.get(M);
    if (!X) {
      if (O.size >= z) {
        let Z = "", ne = 1 / 0;
        for (const [ce, ge] of O) ge.used < ne && ([Z, ne] = [ce, ge.used]);
        const he = O.get(Z);
        for (const ce of he ? [he.back, he.front] : []) ce && (ce.canvas.width = ce.canvas.height = 0);
        O.delete(Z);
      }
      O.set(M, X = { back: G(b, S), front: null, used: 0 });
    }
    return Y && !X.front && (X.front = G(Y, Q)), X.used = ++F, X;
  }, U = { most: 2 }, q = (b, S) => {
    const Y = b.refraction;
    if (!Y || b.blob?.material || xe(Y.blurMix ?? 1) < 1) return 0;
    const Q = Math.max(0, Y.blur ?? 0) * Math.min(1, Math.max(0.05, b.tune?.frostEdge ?? 1)) * S;
    return Q > 0 ? xe(Math.floor(Math.log2(Q * 0.8) - 0.5), 0, U.most) : 0;
  }, L = /* @__PURE__ */ new Map(), I = m();
  if (!I.ctx) return null;
  const le = [], ie = /* @__PURE__ */ new Map(), we = 0.5, Oe = 400, Be = 2e3;
  let ee = !1, K = !1;
  const fe = { back: v(!0), front: v(!1) };
  i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, fe.front), i.activeTexture(i.TEXTURE0);
  const oe = 120;
  i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, !0), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), i.uniform1i(i.getUniformLocation(d, "uBack"), 0), i.uniform1i(i.getUniformLocation(d, "uFront"), 1), i.uniform1i(i.getUniformLocation(d, "uAround"), 2);
  const V = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  i.uniform1i(i.getUniformLocation(d, "uFrostPic"), 3);
  const W = i.getUniformLocation(d, "uFrostPass");
  let te = 0;
  const de = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, _e = (b, S) => {
    if (de.broken) return !1;
    if (de.tex && de.w >= b && de.h >= S) return !0;
    const Y = Math.max(de.w, b), Q = Math.max(de.h, S);
    return de.tex && i.deleteTexture(de.tex), de.tex = i.createTexture(), i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, de.tex), g(!1), i.texStorage2D(i.TEXTURE_2D, 1, i.RGBA8, Y, Q), de.fbo ??= i.createFramebuffer(), i.bindFramebuffer(i.FRAMEBUFFER, de.fbo), i.framebufferTexture2D(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, de.tex, 0), de.broken = i.checkFramebufferStatus(i.FRAMEBUFFER) !== i.FRAMEBUFFER_COMPLETE, i.bindFramebuffer(i.FRAMEBUFFER, null), de.w = Y, de.h = Q, !de.broken;
  }, Pe = /* @__PURE__ */ new Map(), Je = (b) => (Pe.has(b) || Pe.set(b, i.getUniformLocation(d, b)), Pe.get(b) ?? null), ve = [], T = [], J = [], C = (b, S, Y, Q, M) => {
    T.push(b), J.push(Y === void 0 ? 1 : Q === void 0 ? 2 : M === void 0 ? 3 : 4), ve.push(S, Y ?? 0, Q ?? 0, M ?? 0);
  }, se = /* @__PURE__ */ new Map(), Se = () => {
    for (let b = 0; b < T.length; b++) {
      const S = b * 4, Y = ve[S], Q = ve[S + 1], M = ve[S + 2], X = ve[S + 3];
      let Z = se.get(T[b]);
      if (Z && Z[0] === Y && Z[1] === Q && Z[2] === M && Z[3] === X) continue;
      Z ? [Z[0], Z[1], Z[2], Z[3]] = [Y, Q, M, X] : se.set(T[b], Z = [Y, Q, M, X]);
      const ne = Je(T[b]);
      J[b] === 1 ? i.uniform1f(ne, Y) : J[b] === 2 ? i.uniform2f(ne, Y, Q) : J[b] === 3 ? i.uniform3f(ne, Y, Q, M) : i.uniform4f(ne, Y, Q, M, X);
    }
  }, Ae = /* @__PURE__ */ new WeakMap(), Le = /* @__PURE__ */ new Set(), ue = window.matchMedia("(prefers-reduced-motion: reduce)");
  let Te = !1;
  const Mt = document.createElement("canvas");
  Mt.width = Mt.height = 1;
  const re = Mt.getContext("2d", { willReadFrequently: !0 }), xn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, gt = /* @__PURE__ */ new Map(), ht = (b) => {
    if (!re) return [1, 1, 1, 1];
    const S = xn.test(b) && !/currentcolor/i.test(b), Y = S ? gt.get(b) : void 0;
    if (Y) return [Y[0], Y[1], Y[2], Y[3]];
    const Q = document.createElement("span");
    Q.style.color = b, document.body.appendChild(Q);
    const M = getComputedStyle(Q).color;
    Q.remove(), re.clearRect(0, 0, 1, 1), re.fillStyle = M, re.fillRect(0, 0, 1, 1);
    const [X, Z, ne, he] = re.getImageData(0, 0, 1, 1).data;
    return S && (gt.size > 400 && gt.clear(), gt.set(b, [X / 255, Z / 255, ne / 255, he / 255])), [X / 255, Z / 255, ne / 255, he / 255];
  }, Re = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Ze = { x: 0, y: 0, over: null, id: -1 }, nt = /* @__PURE__ */ new Map();
  let pt = !1;
  const Ft = (b) => b.canvas.parentElement, Ln = (b) => !!b.blob && Math.abs(Ze.x - (b.sx - b.bodyX + b.blob.x)) <= b.blob.hx && Math.abs(Ze.y - (b.sy + b.blob.y)) <= b.blob.hy, Vt = (b, S) => {
    if ((Math.abs(Ze.x - S.sx) > S.hx || Math.abs(Ze.y - S.sy) > S.hy) && !Ln(S)) return !1;
    if (S.free) return !0;
    const Y = Ft(b);
    return !!Y && Ze.over instanceof Node && Y.contains(Ze.over) && !Y.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, Nn = (b) => {
    const S = Ft(b);
    for (const [Y, Q] of nt) {
      const M = Ft(Y);
      if (Y !== b && !Q.free && Y.visible && S && M && M !== S && S.contains(M) && Vt(Y, Q)) return !1;
    }
    return !0;
  }, cn = (b, S, Y) => {
    const Q = nt.get(b);
    if (!Q) return !1;
    const M = Q.press || Q.key, X = M ? cl.press : 0;
    if (Y) {
      const Z = Q.glow.x !== X;
      return Q.glow.x = X, Q.glow.v = 0, Z;
    }
    return Wa(Q.glow, X, M ? { omega: 2 * Math.PI / Math.max(cl.rise, 0.01), zeta: xe(1 - cl.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(cl.fade, 0.01), zeta: 1 }, S);
  }, fn = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Ot = /* @__PURE__ */ new Map(), Lt = (b) => {
    if (b <= 0) return Ro;
    if (b >= 1) return bd;
    const S = { ...Ro };
    for (const Y of Object.keys(S)) S[Y] = In(Ro[Y], bd[Y], b);
    return S;
  }, Wt = (b, S, Y, Q, M, X = !1) => {
    const Z = Ft(b);
    if (!Z) return null;
    let ne = Ot.get(b);
    ne || Ot.set(b, ne = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const he = Z.getBoundingClientRect();
    ne.glow.x < 0.08 && (ne.spread.x = ne.spread.v = 0), ne.x = S === void 0 ? 0 : xe(S - (he.left + he.width / 2), -he.width / 2, he.width / 2), ne.y = Y === void 0 ? 0 : xe(Y - (he.top + he.height / 2), -he.height / 2, he.height / 2), ne.choice = !!Q, ne.halo = X, ne.height = (Q ?? M ?? Z).offsetHeight, ne.small = Q ? 0 : 1 - hl(2, 2.4, (M ?? Z).offsetWidth / Math.max(ne.height, 1));
    const ce = Lt(ne.small);
    return ne.level = Math.min(Math.max(ne.glow.x, 0) + (Q ? ce.select : 1), ce.stack), ne.hold = ce.hold, st(), ne;
  }, mn = (b, S, Y) => {
    const Q = Ot.get(b);
    if (!Q) return !1;
    if (Y) {
      const ce = Q.glow.x !== 0;
      return Q.glow.x = Q.glow.v = Q.spread.x = Q.spread.v = Q.hold = 0, ce;
    }
    const M = Q.by !== -1 || Q.key || Q.hold > 0, X = Q.hold > 0;
    Q.hold = Math.max(0, Q.hold - S);
    const Z = Lt(Q.small), ne = Wa(Q.glow, M ? Q.level : 0, { omega: M ? Z.riseSpeed : Z.fadeSpeed, zeta: 1 }, S), he = Wa(Q.spread, M || Q.glow.x > 4e-3 ? 1 : 0, { omega: Z.spreadSpeed, zeta: 1 }, S);
    return X || ne || he && Q.glow.x > 4e-3;
  }, Tn = (b) => {
    const S = Ot.get(b);
    if (!S || S.glow.x <= 4e-3) return;
    const Y = Lt(S.small), Q = Math.max(0.5, b.grow ?? 1), M = xe(S.spread.x), X = S.choice ? Y.selectReach + Y.selectSpread * M : Y.reach + Y.spread * M;
    return { x: S.x / Q, y: S.y / Q, r: S.height * X, amount: Math.max(0, S.glow.x) * Y.amount, blob: 1, halo: S.halo ? { around: "body", amount: Y.halo } : void 0 };
  }, gn = /* @__PURE__ */ new Map(), sa = (b) => {
    let S = gn.get(b);
    return S || gn.set(b, S = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), S;
  }, ea = (b, S) => {
    const Y = b.getBoundingClientRect();
    return { x: Y.left + Y.width / 2 - S.x.x, y: Y.top + Y.height / 2 - S.y.x };
  }, ta = (b, S) => {
    S.by = null, b.held = !1;
  }, Aa = (b, S, Y) => {
    const Q = gn.get(b);
    if (!Q && b.grow === void 0) return !1;
    const M = Ft(b);
    if (!M) return !1;
    const X = Q ?? sa(b);
    X.by && b.pull !== !0 && ta(b, X);
    let Z = 1, ne = 1, he = !1;
    if (Y)
      X.x.x = X.x.v = X.y.x = X.y.v = X.driftX = X.driftY = 0;
    else if (X.by || X.x.x !== 0 || X.y.x !== 0 || X.x.v !== 0 || X.y.v !== 0 || X.driftX !== 0 || X.driftY !== 0) {
      const nn = Math.max(M.offsetWidth, 1), Et = Math.max(M.offsetHeight, 1), Qt = Math.max(nn, Et), an = Qt <= sn.smallUntil;
      let lt = 0, Gt = 0;
      const qe = X.by;
      if (qe) {
        const Ke = ea(M, X), Zt = an ? qe.nowX - qe.x - (Ke.x - qe.cx) : qe.nowX - xe(qe.nowX, Ke.x - nn / 2, Ke.x + nn / 2), Ie = an ? qe.nowY - qe.y - (Ke.y - qe.cy) : qe.nowY - xe(qe.nowY, Ke.y - Et / 2, Ke.y + Et / 2), Nt = an ? sn.smallReach + sn.smallReachPerPx * Qt : Math.min(sn.reachMax, sn.reach + sn.reachPerPx * Qt);
        lt = vv(Zt, Nt, sn.resistance), Gt = vv(Ie, Nt, sn.resistance), S > 0 && (X.driftX += ((Ke.x - qe.lastX) / S - X.driftX) * Math.min(1, S * sn.driftIn), X.driftY += ((Ke.y - qe.lastY) / S - X.driftY) * Math.min(1, S * sn.driftIn)), qe.lastX = Ke.x, qe.lastY = Ke.y;
      } else
        X.driftX = Math.abs(X.driftX) < 1 ? 0 : X.driftX * Math.exp(-S * sn.driftOut), X.driftY = Math.abs(X.driftY) < 1 ? 0 : X.driftY * Math.exp(-S * sn.driftOut);
      const Ge = qe ? { omega: 2 * Math.PI / (sn.follow + sn.followPerPx * qe.size), zeta: 1 } : { omega: 2 * Math.PI / sn.release, zeta: 1 - sn.releaseBounce }, Sn = Wa(X.x, lt, Ge, S), Ht = Wa(X.y, Gt, Ge, S), pn = an ? sn.smallStretchMax : sn.stretchMax, Ye = (Ke, Zt, Ie) => Math.min(pn, sn.stretch * Math.abs(Ke.x) / Zt + sn.stretchPerSpeed * Math.abs(Ke.v) + sn.stretchPerDrift * Math.abs(Ie)), At = Ye(X.x, nn, X.driftX), ln = Ye(X.y, Et, X.driftY);
      Z = (1 + At) / Math.sqrt(1 + ln), ne = (1 + ln) / Math.sqrt(1 + At), he = !!qe || Sn || Ht || X.driftX !== 0 || X.driftY !== 0;
    }
    const ce = Math.abs(X.x.x) > 0.01 || Math.abs(X.y.x) > 0.01, ge = `${X.x.x.toFixed(3)}px`, De = `${X.y.x.toFixed(3)}px`, Ee = ce ? X.own ? `calc(${X.own[0]} + ${ge}) calc(${X.own[1] ?? "0px"} + ${De})` : `${ge} ${De}` : "", ke = b.grow ?? 1, Ve = Math.abs(Z - 1) < 1e-4 && Math.abs(ne - 1) < 1e-4, kt = Ve ? ke === 1 ? "" : ke.toFixed(4) : `${(ke * Z).toFixed(5)} ${(ke * ne).toFixed(5)}`;
    (Ee !== X.moved || kt !== X.scaled) && (he = !0), Ee !== X.moved && (M.style.translate = X.moved = Ee), kt !== X.scaled && (M.style.scale = X.scaled = kt);
    const Ue = b.pulled ?? (b.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return Ue.x = ce ? X.x.x : 0, Ue.y = ce ? X.y.x : 0, Ue.sx = Ve ? 1 : Z, Ue.sy = Ve ? 1 : ne, he;
  }, ae = (b) => {
    const S = Re.x - b.screenX, Y = Re.y - b.screenY, Q = Math.hypot(S, Y), M = b.cursorLight ? Re.mix : 0;
    return { aim: M > 0 && Q > 0.5 ? Math.round(Math.atan2(Y, S) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: M };
  }, ze = (b, S) => {
    const Y = S.pointerLight !== !1 ? xe(b.glow.x) : 0;
    if (Y <= 0) return null;
    const Q = 0.2126 * S.surface[0] + 0.7152 * S.surface[1] + 0.0722 * S.surface[2], M = b.onBlob && b.blob ? Math.max(b.blob.hx, b.blob.hy) : Math.max(S.hx, S.hy), X = xe(cl.size * 2 * M, cl.sizeMin, Math.max(cl.sizeMin, cl.sizeMax));
    return [b.x, b.y, X, Y * xe(In(cl.strengthDark, cl.strength, hl(0.25, 0.6, Q)))];
  }, Ne = 4, at = Array.from(
    { length: Ne },
    (b, S) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((Y) => `${Y}[${S}]`)
  ), wt = Array.from({ length: Ne }, (b, S) => `uNearPair[${S}]`), ut = at[0].length * 4 + 2, $e = (b) => b.refraction ? b.strength * Math.max(0, b.tune?.mirror ?? 1) * xe((1 - b.refraction.frost) / 0.4) : 0, Xe = (b) => {
    const S = b.reflection ? xe(b.reflection.height * xt.reach, xt.reachMin, Math.max(xt.reachMin, xt.reachMax)) : 0;
    return { deep: Math.max(0.01, xt.depth) * Math.max(1, Math.min(b.hx, b.hy, S || 1 / 0)), reach: $e(b) > 0 && b.reflection ? S : 0, soft: Math.max(0, xt.soft) * S };
  }, je = /* @__PURE__ */ new Map();
  let _t = /* @__PURE__ */ new Set(), $t = !1;
  const Pt = (b, S) => {
    const Y = Ft(b);
    if (!Y || !S || S.width < 2 || S.height < 2) return null;
    const Q = S.scale && S.scale > 0 ? S.scale : 1, M = Math.max(0, Math.min(S.radius, S.hx - 0.5, S.hy - 0.5)), X = S.refraction ? (S.band ?? 0) * S.unit : 0;
    return {
      v: b,
      m: S,
      host: Y,
      g: Q,
      sx: S.screenX,
      sy: S.screenY,
      x: S.screenX + S.bodyX * Q,
      y: S.screenY,
      hx: Math.max(S.hx, 0.5 * S.unit) * Q,
      hy: Math.max(S.hy, 0.5 * S.unit) * Q,
      r: M * Q,
      fr: Math.min(Math.max(M, X), Math.max(0, Math.min(S.hx, S.hy) - 0.5)) * Q,
      rest: To * S.unit * Q,
      du: S.unit * Q
    };
  }, Dn = (b, S, Y, Q, M) => {
    const X = 1 / b.du, Z = S.m, ne = Z.refraction, he = Z.border ? Math.max(0, Z.borderWidth ?? 1) : 0, ce = Z.border ?? Z.color;
    M.push((S.x - b.sx) * X, (S.y - b.sy) * X, S.hx * X, S.hy * X), M.push(S.r * X, S.fr * X, Math.max(Y * X, 1e-3), Math.max(Z.bevel, 2) * S.du * X), M.push(Z.color[0], Z.color[1], Z.color[2], ne ? xe(ne.frost) : 0), M.push(ce[0], ce[1], ce[2], he > 0 ? xe(Z.borderAlpha ?? 1) : 0), M.push((ne?.refract ?? 0) * S.du * X, ne ? 1 : 0, he * S.g * X, ae(Z).aim), M.push(Z.shadow * Z.strength, Z.shadowSoftness * S.du * X, Z.shadowOffset * S.du * X, S.du * X);
    const ge = Xe(Z), De = $e(b.m);
    M.push(ge.deep * S.g * X, ge.reach * S.g * X, ge.soft * S.g * X, De > 0 ? $e(Z) / De : 0);
    const Ee = Z.glow ?? Tn(S.v);
    Ee ? M.push((S.sx + Ee.x * S.g - b.sx) * X, (S.sy + Ee.y * S.g - b.sy) * X, Ee.r * S.g * X, Math.max(0, Ee.amount)) : M.push(0, 0, 1, 0);
    const ke = nt.get(S.v), Ve = ke ? ze(ke, Z) : null;
    Ve ? M.push((S.sx + Ve[0] * S.g - b.sx) * X, (S.sy + Ve[1] * S.g - b.sy) * X, Ve[2] * S.g * X, Ve[3]) : M.push(0, 0, 1, 0), M.push(b.host.compareDocumentPosition(S.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, Q);
  }, Fe = (b) => {
    const S = [], Y = /* @__PURE__ */ new Set();
    for (const Z of Le) {
      if (Z.button !== !0 || !Z.visible) continue;
      Y.add(Z);
      let ne = b.get(Z);
      ne === void 0 && b.set(Z, ne = Z.lens(!1));
      const he = Pt(Z, ne);
      he && S.push(he);
    }
    _t = Y;
    const Q = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set();
    for (const Z of S) {
      const ne = [];
      for (const Ee of S) {
        if (Ee === Z || Z.host.contains(Ee.host) || Ee.host.contains(Z.host)) continue;
        const ke = Sp(Math.min(Z.rest, Ee.rest));
        if (ke <= 0) continue;
        const Ve = Math.max(Math.abs(Ee.x - Z.x) - Z.hx - Ee.hx, Math.abs(Ee.y - Z.y) - Z.hy - Ee.hy), kt = ke * (1 - hl(0.5, 1, Ve / ke));
        kt > 0.05 && ne.push({ b: Ee, gap: Ve, k: kt, join: (1 - hl(ke / 4, ke / 2, Ve)) * xe(ci.light) });
      }
      ne.sort((Ee, ke) => Ee.gap - ke.gap);
      const he = [], ce = [];
      for (const { b: Ee, k: ke, join: Ve } of ne.slice(0, Ne))
        Dn(Z, Ee, ke, Ve, he), ce.push(Ee.host);
      const ge = je.get(Z.v);
      ((ge?.length ?? 0) !== he.length || he.some((Ee, ke) => Ee !== ge[ke])) && Q.add(Z.v), he.length ? (je.set(Z.v, he), X.add(Z.v)) : je.delete(Z.v);
      const De = Z.v.near ?? [];
      (De.length !== ce.length || ce.some((Ee) => !De.includes(Ee))) && (Z.v.near = ce.length ? ce : void 0, M.add(Z.v));
    }
    for (const Z of [...je.keys()])
      X.has(Z) || (je.delete(Z), Q.add(Z));
    return { changed: Q, regrouped: M };
  }, Mn = { grain: 32, most: 0.85 }, It = (b, S, Y, Q, M, X) => {
    const Z = S.refraction;
    if (!Z?.part || X || (Z.blur ?? 0) > 0 || (Z.radial ?? 0) > 0 || Z.bezel && Z.bezel.depth > 0 || Z.magnify <= -1 || S.blob || S.droplet && S.droplet.r > 0 || S.droplets?.length || b.button === !0 && ci.on && je.get(b)?.length) return null;
    const ne = S.unit, he = Z.magnify >= 0 ? 1 : 1 / (1 + Z.magnify), ce = Math.max(S.hx, ne / 2) + 2, ge = Math.max(S.hy, ne / 2) + 2, De = Math.abs(Z.refract) * (1 + 0.35 * Math.abs(Z.dispersion)) * ne, Ee = Math.max(Z.blurCenter, Z.blurEdge) + Math.log2(Math.max(ne * Y / 2.27, 1e-3)), ke = 2 ** (Math.ceil(Math.max(Ee, 0)) + 2) + 4, Ve = (Qt, an, lt) => {
      const Gt = Math.max(0, Math.floor(xe(Qt * Y, 0, lt) - ke)), qe = Math.min(lt, Math.ceil(xe(an * Y, 0, lt) + ke)), Ge = Math.min(lt, Math.ceil((qe - Gt) / Mn.grain) * Mn.grain);
      return [Math.max(0, Math.min(Gt, lt - Ge)), Ge];
    }, [kt, Ue] = Ve(S.cx + Math.min(0, he * (S.bodyX - ce)) - De, S.cx + Math.max(0, he * (S.bodyX + ce)) + De, Q), [nn, Et] = Ve(S.cy - he * ge - De, S.cy + he * ge + De, M);
    return Ue * Et < Mn.most * Q * M ? { x: kt, y: nn, w: Ue, h: Et } : null;
  }, en = (b, S) => !b || !!S && b.x <= S.x && b.y <= S.y && b.x + b.w >= S.x + S.w && b.y + b.h >= S.y + S.h, tn = { pad: 3, most: 0.85 }, An = (b, S, Y, Q, M, X) => {
    if (M || X || b.blob || b.droplet && b.droplet.r > 0 || b.droplets?.length) return null;
    const Z = b.unit, ne = Math.max(b.hx / Z, 0.5), he = Math.max(b.hy / Z, 0.5);
    let ce = ne, ge = he, De = he;
    if (b.shadow * b.strength > 0) {
      const Qt = b.shadowSoftness, an = b.shadowOffset;
      if (!(Qt > 0) || !Number.isFinite(an)) return null;
      ce = ne + 1.5 * Qt, ge = he + Math.max(0, Qt - an, 1.5 * Qt - 1.6 * an), De = he + Math.max(0, Qt + an, 1.5 * Qt + 1.6 * an);
    }
    const Ee = Z * S, ke = (b.cx + b.bodyX) / Z, Ve = b.cy / Z, kt = Math.max(0, Math.floor((ke - ce) * Ee) - tn.pad), Ue = Math.min(Y, Math.ceil((ke + ce) * Ee) + tn.pad), nn = Math.max(0, Math.floor((Ve - ge) * Ee) - tn.pad), Et = Math.min(Q, Math.ceil((Ve + De) * Ee) + tn.pad);
    return Ue > kt && Et > nn && (Ue - kt) * (Et - nn) < tn.most * Y * Q ? { x: kt, y: nn, w: Ue - kt, h: Et - nn } : null;
  }, kn = (b, S, Y, Q) => {
    const M = Q !== void 0 ? Q : b.lens(S);
    let X = Ae.get(b);
    if (X || Ae.set(b, X = { sent: [], box: "" }), !M || M.width < 2 || M.height < 2) {
      b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height), X.sent.length = 0;
      return;
    }
    const Z = `${M.left}|${M.top}|${M.width}|${M.height}`;
    if (Z !== X.box) {
      X.box = Z;
      const pe = b.canvas.style;
      pe.left = `${M.left}px`, pe.top = `${M.top}px`, pe.width = `${M.width}px`, pe.height = `${M.height}px`;
    }
    const ne = Math.min(window.devicePixelRatio || 1, 2), he = Math.max(2, Math.round(M.width * ne)), ce = Math.max(2, Math.round(M.height * ne));
    (b.canvas.width !== he || b.canvas.height !== ce) && (b.canvas.width = he, b.canvas.height = ce, X.sent.length = 0);
    const ge = M.unit, De = M.refraction;
    let Ee = !0, ke, Ve;
    const kt = !!De && De.paint.length > 1, Ue = q(M, ne), nn = De?.part ? It(b, M, ne, he, ce, Ue) : null;
    if (De) {
      ke = L.get(b), ke || L.set(b, ke = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const pe = performance.now(), Jt = ke.w === he && ke.h === ce && ke.skip === Ue, Dt = en(ke.held, nn);
      if (Ee = !Y && Jt && Dt && pe - ke.at < oe, !Ee) {
        const Bt = Ue ? Math.max(2, Math.ceil(he / 2 ** Ue)) : he, la = Ue ? Math.max(2, Math.ceil(ce / 2 ** Ue)) : ce, Xt = B(Bt, la, kt ? he : 0, kt ? ce : 0);
        Xt.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Xt.back.ctx.clearRect(0, 0, Bt, la), Ue ? Xt.back.ctx.setTransform(Bt / M.width, 0, 0, la / M.height, 0, 0) : Xt.back.ctx.setTransform(ne, 0, 0, ne, 0, 0), kt && Xt.front && (Xt.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Xt.front.ctx.clearRect(0, 0, he, ce), Xt.front.ctx.setTransform(ne, 0, 0, ne, 0, 0)), Ee = De.paint(Xt.back.ctx, (Xt.front ?? R).ctx) === !1 && Jt && Dt, Ee || (Ve = Xt, ke.w = he, ke.h = ce, ke.skip = Ue, ke.at = pe);
      }
    }
    ve.length = T.length = J.length = 0;
    const Et = De ? xe((1 - De.frost) / 0.4) : 0, Qt = M.strength * Math.max(0, M.tune?.mirror ?? 1) * Et, an = Qt > 1e-3 ? M.reflection : void 0;
    if (S && M.reflection && !an) {
      const pe = ie.get(b);
      pe && (pe.due = !0);
    }
    let lt;
    if (an) {
      let pe = ie.get(b);
      pe || ie.set(b, pe = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Jt = pe, Dt = xe(an.height * xt.reach, xt.reachMin, Math.max(xt.reachMin, xt.reachMax)), Bt = Math.max(2, Math.ceil((M.width + 2 * Dt) * we)), la = Math.max(2, Math.ceil((M.height + 2 * Dt) * we)), Xt = performance.now();
      if ((S || an.live && Y || pe.w !== Bt || pe.h !== la || pe.reach !== Dt) && (pe.due = !0), pe.due && pe.w && ee && !an.live && Xt - pe.at < Be)
        pe.busy = !0;
      else if (pe.due && pe.w && Xt - pe.at < Oe)
        pe.timer || (pe.timer = window.setTimeout(
          () => {
            Jt.timer = 0, ie.get(b) === Jt && (b.repaint = !0, st());
          },
          Oe - (Xt - pe.at)
        ));
      else if (pe.due) {
        pe.due = !1, (I.canvas.width !== Bt || I.canvas.height !== la) && (I.canvas.width = Bt, I.canvas.height = la);
        const Ul = I.ctx;
        Ul.setTransform(1, 0, 0, 1, 0, 0), Ul.clearRect(0, 0, Bt, la), Ul.setTransform(we, 0, 0, we, Dt * we, Dt * we), an.paint(Ul, Dt), lt = pe, pe.w = Bt, pe.h = la, pe.at = Xt, pe.left = M.left, pe.top = M.top, pe.reach = Dt, le.push(pe), Ee = !1;
      }
      C("uAroundBox", (pe.left - M.left - pe.reach) / ge, (pe.top - M.top - pe.reach) / ge, pe.w / we / ge, pe.h / we / ge), C("uAroundScale", we * ge), C("uReach", Dt / ge);
    } else
      C("uAroundBox", 0, 0, 1, 1), C("uAroundScale", 1), C("uReach", 0);
    C("uTextured", De ? 1 : 0), C("uRefract", De?.refract ?? 0), C("uMag", De?.magnify ?? 0), C("uDisp", De?.dispersion ?? 0), C("uBlurCenter", De?.blurCenter ?? 0), C("uBlurEdge", De?.blurEdge ?? 0), C("uBlurShift", Math.log2(Math.max(ge * ne / 2.27, 1e-3))), C("uFrost", De?.frost ?? 0), C("uBackSkip", Ue), C("uFrostBlur", Math.max(0, De?.blur ?? 0) / ge), C("uFrostMix", xe(De?.blurMix ?? 1));
    const Gt = Math.max(0, De?.radial ?? 0);
    C("uRadial", Gt * window.innerWidth / ge, Gt * window.innerHeight / ge);
    const qe = De?.bezel && De.bezel.depth > 0 ? De.bezel : void 0;
    C("uBezel", qe ? qe.depth / ge : 0, qe ? qe.bend / ge : 0, qe ? xe(qe.zoom ?? 1, 0.25, 8) : 1, qe ? Math.max(0, qe.split ?? 0) : 0), C("uBezelShine", qe ? xe(qe.shine ?? 0) : 0), C("uCssPx", 1 / ge), C("uSize", he, ce), C("uUnit", ge * ne), C("uDevicePx", 1 / (ge * ne)), C("uCenter", M.cx / ge, M.cy / ge), C("uHalf", Math.max(M.hx / ge, 0.5), Math.max(M.hy / ge, 0.5));
    const Ge = Math.max(0, Math.min(M.radius, M.hx - 0.5, M.hy - 0.5) / ge);
    C("uRadius", Ge);
    const Sn = De ? qe ? qe.depth / ge : M.band ?? 0 : 0;
    C("uBand", Sn);
    const Ht = (pe) => Math.min(Math.max(pe, Sn), Math.max(0, (Math.min(M.hx, M.hy) - 0.5) / ge));
    C("uFieldRadius", Ht(Ge));
    const [pn, Ye, At, ln] = M.corners ? M.corners.map((pe) => Math.max(0, Math.min(pe, M.hx - 0.5, M.hy - 0.5) / ge)) : [Ge, Ge, Ge, Ge];
    C("uCorners", pn, Ye, At, ln), C("uFieldCorners", Ht(pn), Ht(Ye), Ht(At), Ht(ln)), C("uBodyX", M.bodyX / ge), C("uDrop", (M.droplet?.x ?? 0) / ge, (M.droplet?.r ?? 0) / ge, (M.droplet?.k ?? 0) / ge);
    const Ke = M.droplets, Zt = Ke ? Math.min(pv.length, Ke.length) : 0;
    C("uDropCount", Zt);
    for (let pe = 0; pe < Zt; pe++) C(pv[pe], Ke[pe].x / ge, Ke[pe].y / ge, Ke[pe].r / ge, Ke[pe].k / ge);
    const Ie = M.blob;
    C("uBlob", (Ie?.x ?? 0) / ge, (Ie?.y ?? 0) / ge, (Ie?.hx ?? 0) / ge, (Ie?.hy ?? 0) / ge), C("uBlobShape", (Ie?.r ?? 0) / ge, (Ie?.k ?? 0) / ge), C("uBlobNeck", (Ie?.neck?.x ?? 0) / ge, (Ie?.neck?.w ?? 0) / ge), C("uBlobFade", Ie?.fade?.amount ?? 0, Ie?.fade?.reach ?? 0.5);
    const Nt = Ie?.material;
    C("uBlobMat", xe(Nt?.frost ?? 0), Math.max(0, Nt?.blur ?? 0) / ge, Math.max(0.05, Nt?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, Nt?.bendDepth ?? 1)), C("uBlobLine", Math.max(0, Nt?.borderWidth ?? 0) / ge, xe(Nt?.borderAlpha ?? 0), Nt ? 1 : 0, xe(Nt?.borderShade ?? 1));
    const dt = Nt?.color ?? M.color;
    C("uBlobLook", dt[0], dt[1], dt[2], Math.max(0, Nt?.saturation ?? M.tune?.saturation ?? 1)), C("uBevel", Math.max(M.bevel, 2));
    const yt = M.tune ?? {};
    C("uRim", 0.55 * M.strength * (yt.rim ?? 1)), C("uCaustic", 0.08 * M.strength * (yt.caustic ?? 1)), C("uInner", 0.1 * M.strength * (yt.inner ?? 1)), C("uTopRefl", 0.3 * M.strength * (yt.reflection ?? 1)), C("uTopBase", 0.02 * M.strength * (yt.reflection ?? 1)), C("uRimWidth", Math.max(0.05, yt.rimWidth ?? 1)), C("uFresnel", 0.02 * (yt.fresnel ?? 1));
    const Kt = M.reflection ? xe(M.reflection.height * xt.reach, xt.reachMin, Math.max(xt.reachMin, xt.reachMax)) : 0, pl = Math.max(0.01, xt.depth) * Math.max(1, Math.min(M.hx, M.hy, Kt || 1 / 0)) / ge;
    C("uMirror", xe(xt.line) * Qt, xt.band * Qt, pl, xe(xt.dim)), C("uSoft", Math.max(0, xt.soft) * Kt / ge);
    const Kn = Math.max(xt.near + xt.mid + xt.far, 1e-3);
    C("uSeen", xt.near / Kn, xt.mid / Kn, xt.far / Kn, Math.max(0, xt.gain)), C("uBounce", Math.max(0, xt.bounce), xe(xt.tint) * Et), C("uFall", Math.max(0.05, xt.fall)), C("uUnder", Math.max(0, xt.under), Math.max(xt.under + 1e-3, xt.underFull)), C("uBendCurve", Math.max(0.05, yt.bendCurve ?? 1.6)), C("uEdgeBand", 0.35 * Math.max(0.05, yt.bendDepth ?? 1)), C("uSaturation", Math.max(0, yt.saturation ?? 1)), C("uFrostEdge", Math.max(0.05, yt.frostEdge ?? 1)), C("uShadow", M.shadow * M.strength), C("uShadowSoft", M.shadowSoftness), C("uShadowOffset", M.shadowOffset), C("uShadowFlush", M.shadowFlush ? 1 : 0), C("uSurface", ...M.surface), C("uColor", ...M.color), C("uEdgeClear", M.edgeClear), C("uBorder", ...M.border ?? M.color);
    const Ga = M.outline && M.outline.alpha > 0 ? Math.max(0, M.outline.width) : 0;
    C("uBorderWidth", M.border ? (Math.max(0, M.borderWidth ?? 1) + Ga) / ge : 0), C("uOutline", ...M.outline?.color ?? M.color, Ga ? xe(M.outline.alpha) : 0), C("uOutlineWidth", Ga / ge), C("uBorderAlpha", xe(M.borderAlpha ?? 1));
    const { aim: Ia, mix: Xa } = ae(M);
    C("uLightDir", Math.cos(Ia), Math.sin(Ia)), C("uLightMix", Xa);
    const Jn = M.glow ?? Tn(b);
    C("uGlow", (Jn?.x ?? 0) / ge, (Jn?.y ?? 0) / ge, (Jn?.r ?? 0) / ge, Math.max(0, Jn?.amount ?? 0)), C("uGlowHalo", Jn?.halo ? Jn.halo.around === "blob" && Ie ? 2 : 1 : 0, xe(Jn?.halo?.amount ?? 0)), C("uGlowBlob", xe(Jn?.blob ?? 1));
    let bt = nt.get(b);
    const va = M.lightOf && M.lightOf !== b ? nt.get(M.lightOf) : void 0;
    if (va)
      bt = { ...va, x: va.x + va.sx - va.bodyX - M.screenX, y: va.y + va.sy - M.screenY };
    else if (M.pointerLight !== !1) {
      if (!bt) {
        const Jt = Ft(b);
        bt = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Jt && getComputedStyle(Jt).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, nt.set(b, bt);
      }
      bt.sx = M.screenX + M.bodyX, bt.sy = M.screenY, bt.hx = M.hx, bt.hy = M.hy, bt.bodyX = M.bodyX, bt.blob = Ie ? { x: Ie.x, y: Ie.y, hx: Ie.hx, hy: Ie.hy } : null;
      const pe = bt.press || Ze.id !== -1 && Vt(b, bt) && Nn(b);
      pe !== bt.press && (pt = !0, pe && (bt.x = Ze.x - M.screenX, bt.y = Ze.y - M.screenY, bt.onBlob = Ln(bt) && (Math.abs(Ze.x - bt.sx) > bt.hx || Math.abs(Ze.y - bt.sy) > bt.hy))), bt.press = pe;
    }
    const Ca = bt ? ze(bt, M) : null;
    Ca ? C("uLight", Ca[0] / ge, Ca[1] / ge, Ca[2] / ge, Ca[3]) : C("uLight", 0, 0, 1, 0);
    const pa = b.button === !0 && ci.on ? je.get(b) : void 0, yl = pa ? Math.min(Ne, pa.length / ut) : 0;
    C("uNearCount", yl), yl && C("uNearFade", Math.max(0.01, ci.lightFade));
    for (let pe = 0; pe < yl; pe++) {
      const Jt = at[pe];
      for (let Dt = 0; Dt < Jt.length; Dt++) {
        const Bt = pe * ut + Dt * 4;
        C(Jt[Dt], pa[Bt], pa[Bt + 1], pa[Bt + 2], pa[Bt + 3]);
      }
      C(wt[pe], pa[pe * ut + ut - 2], pa[pe * ut + ut - 1]);
    }
    if (Ee && X.sent.length === ve.length && ve.every((pe, Jt) => pe === X.sent[Jt])) return;
    X.sent = ve.slice(), (l.width < he || l.height < ce) && (l.width = Math.max(l.width, he), l.height = Math.max(l.height, ce)), i.viewport(0, 0, he, ce), i.activeTexture(i.TEXTURE0), ke && Ve ? ke.held = p(ke.back, Ve.back.canvas, !0, nn) : i.bindTexture(i.TEXTURE_2D, ke?.back.tex ?? fe.back), i.activeTexture(i.TEXTURE1), ke && Ve?.front && kt ? p(ke.front, Ve.front.canvas, !1) : i.bindTexture(i.TEXTURE_2D, kt && ke?.front.tex || fe.front), i.activeTexture(i.TEXTURE2), lt ? p(lt.pic, I.canvas, !0) : i.bindTexture(i.TEXTURE_2D, an && ie.get(b)?.pic.tex || fe.back), Se();
    const un = De && !Ie?.material ? Math.max(0, De.blur ?? 0) * Math.min(1, Math.max(0.05, yt.frostEdge ?? 1)) * ne : 0, vt = un >= V.sigma && 4 * M.hx * M.hy * ne * ne >= V.area ? Math.min(V.most, Math.floor(un / V.texel)) : 0, ja = vt >= 2 ? Math.ceil(he / vt) + 1 : 0, Ya = vt >= 2 ? Math.ceil(ce / vt) + 1 : 0;
    if (vt >= 2 && _e(ja, Ya)) {
      const pe = 1 / (vt * de.w), Jt = 1 / (vt * de.h);
      i.activeTexture(i.TEXTURE3), i.bindTexture(i.TEXTURE_2D, fe.front), i.bindFramebuffer(i.FRAMEBUFFER, de.fbo), i.invalidateFramebuffer(i.FRAMEBUFFER, [i.COLOR_ATTACHMENT0]), i.viewport(0, 0, ja, Ya), i.uniform4f(W, 1, vt, pe, Jt), i.drawArrays(i.TRIANGLES, 0, 3), i.bindFramebuffer(i.FRAMEBUFFER, null), i.viewport(0, 0, he, ce), i.bindTexture(i.TEXTURE_2D, de.tex), i.uniform4f(W, 2, vt, pe, Jt), te = 2;
    } else te && (i.uniform4f(W, 0, 1, 0, 0), te = 0);
    const on = An(M, ne, he, ce, yl, !!Jn?.halo);
    on && (i.enable(i.SCISSOR_TEST), i.scissor(on.x, ce - on.y - on.h, on.w, on.h)), i.drawArrays(i.TRIANGLES, 0, 3), b.ctx.clearRect(0, 0, he, ce), on ? (i.disable(i.SCISSOR_TEST), b.ctx.drawImage(l, on.x, l.height - ce + on.y, on.w, on.h, on.x, on.y, on.w, on.h)) : b.ctx.drawImage(l, 0, l.height - ce, he, ce, 0, 0, he, ce), b.drawn?.();
  }, Bn = /* @__PURE__ */ new Set(), na = (b) => {
    let S = !1;
    for (const Y of [...Bn])
      Y(b) ? S = !0 : Bn.delete(Y);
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
    if (Rn = 0, Te) return;
    const S = vn ? Math.min((b - vn) / 1e3, 1 / 30) : 1 / 60;
    vn = b;
    const Y = ue.matches, Q = Re.active && !Y ? 1 : 0, M = Re.mix;
    Re.mix += (Q - Re.mix) * Math.min(1, S * 6), Math.abs(Re.mix - Q) < 2e-3 && (Re.mix = Q);
    const X = Re.moved || Re.mix !== M;
    Re.moved = !1;
    let Z = Re.mix !== Q;
    ee = K || Z, na(S) && (Z = ee = !0);
    const ne = [];
    let he = $t;
    $t = !1;
    for (const ce of Le) {
      const ge = ce.step(S, Y), De = Aa(ce, S, Y), Ee = ge || De, ke = cn(ce, S, Y), Ve = mn(ce, S, Y), kt = ke || Ve;
      (Ee || kt) && (Z = ee = !0);
      const Ue = ce.button === !0;
      if (Ue && ce.visible !== _t.has(ce) && (he = !0), !ce.visible) continue;
      const nn = ce.repaint === !0;
      if (Ee || kt || ce.dirty || nn || X) {
        const Et = ce.dirty;
        ce.dirty = !1, ce.repaint = !1, Ue ? ne.push({ v: ce, refresh: Et, repaint: Ee || Et || nn }) : kn(ce, Et, Ee || Et || nn);
      }
    }
    if (ne.length || he) {
      const ce = /* @__PURE__ */ new Map();
      for (const Ee of ne) ce.set(Ee.v, Ee.v.lens(Ee.refresh));
      const { changed: ge, regrouped: De } = Fe(ce);
      for (const Ee of ne) kn(Ee.v, Ee.refresh, Ee.repaint || De.has(Ee.v), ce.get(Ee.v));
      for (const Ee of ge) Ee.visible && !ne.some((ke) => ke.v === Ee) && kn(Ee, !1, De.has(Ee), ce.get(Ee));
    }
    if (pt && (Z = !0), pt = !1, Z) for (const ce of le) ce.busy = !0;
    if (le.length = 0, K = Z, Z) st();
    else {
      Rn || (vn = 0);
      let ce = !1;
      for (const [ge, De] of ie)
        De.busy && (De.busy = !1, De.due = !0, De.at = 0, ge.repaint = !0, ce = !0);
      ce && st();
    }
  }, st = () => {
    !Rn && !Te && (Rn = requestAnimationFrame(ml));
  }, dn = () => {
    for (const b of Le) b.dirty = !0;
    st();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerType === "mouse" && (Re.x = b.clientX, Re.y = b.clientY, Re.active = !0, Re.moved = !0, st());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    Re.active = !1, Re.moved = !0, st();
  }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || ue.matches || !(b.target instanceof Node) || ed.has(b)) return;
      let S = null, Y = null;
      for (const X of Le) {
        const Z = Ft(X);
        if (!(X.pull !== !0 || !Z || !Z.contains(b.target) || Z.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (gn.get(X)?.by) return;
          (!Y || Y.contains(Z)) && (S = X, Y = Z);
        }
      }
      if (!S || !Y) return;
      const Q = sa(S);
      if (!Q.moved) {
        const X = getComputedStyle(Y).translate;
        Q.own = !X || X === "none" ? null : X.split(" ");
      }
      const M = ea(Y, Q);
      Q.by = { id: b.pointerId, x: b.clientX, y: b.clientY, nowX: b.clientX, nowY: b.clientY, cx: M.x, cy: M.y, lastX: M.x, lastY: M.y, size: Math.max(Y.offsetWidth, Y.offsetHeight) }, Q.driftX = Q.driftY = 0, S.held = !0, st();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (b) => {
      for (const S of gn.values())
        S.by?.id === b.pointerId && (S.by.nowX = b.clientX, S.by.nowY = b.clientY, st());
    },
    { passive: !0, capture: !0 }
  );
  const Dl = (b) => {
    for (const [S, Y] of gn)
      Y.by?.id === b.pointerId && (ta(S, Y), st());
  };
  window.addEventListener("pointerup", Dl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Dl, { passive: !0, capture: !0 });
  const Pa = () => {
    Re.moved = !0, st();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerId === Ze.id && (Ze.x = b.clientX, Ze.y = b.clientY, Ze.over = b.target, Pa());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (b) => {
      b.button !== 0 || ed.has(b) || (Ze.x = b.clientX, Ze.y = b.clientY, Ze.over = b.target, Ze.id = b.pointerId, Pa());
    },
    { passive: !0, capture: !0 }
  );
  const Bl = (b) => {
    if (b.pointerId === Ze.id) {
      Ze.id = -1;
      for (const S of nt.values()) S.press = !1;
      Pa();
    }
  };
  window.addEventListener("pointerup", Bl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Bl, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || ed.has(b) || !(b.target instanceof Node)) return;
      const S = b.target instanceof Element ? b.target.closest(fn) : null, Y = S && !S.matches('[data-disabled], [aria-disabled="true"]') ? S : null;
      let Q = null, M = null;
      for (const Z of Le) {
        const ne = Ft(Z);
        !ne || ne.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (Z.button === !0 ? !(Z.pressArea ?? ne).contains(b.target) : !Y || Z.choices === !1 || !Z.visible || !ne.contains(Y)) || (!M || M.contains(ne)) && (Q = Z, M = ne);
      }
      const X = Q && Wt(Q, b.clientX, b.clientY, Q.button === !0 ? void 0 : Y ?? void 0);
      X && (X.by = b.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const gl = (b) => {
    for (const S of Ot.values())
      S.by === b.pointerId && (S.by = -1, st());
  };
  window.addEventListener("pointerup", gl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", gl, { passive: !0, capture: !0 });
  const vl = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    if (!S) {
      for (const ne of Ot.values()) ne.key = !1;
      return st();
    }
    const Y = document.activeElement;
    if (!Y) return;
    const Q = Y.closest(fn), M = Q && !Q.matches('[data-disabled], [aria-disabled="true"]') ? Q : null;
    let X = null, Z = null;
    for (const ne of Le) {
      const he = Ft(ne);
      if (!(!he || he.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (ne.button === !0) {
          if (!Y.contains(ne.canvas)) continue;
          const ce = Wt(ne);
          ce && (ce.key = !0);
        } else M && ne.choices !== !1 && ne.visible && he.contains(M) && (!Z || Z.contains(he)) && (X = ne, Z = he);
    }
    if (X && M) {
      const ne = M.getBoundingClientRect(), he = Wt(X, ne.left + ne.width / 2, ne.top + ne.height / 2, M);
      he && (he.key = !0);
    }
    st();
  };
  window.addEventListener("keydown", vl, !0), window.addEventListener("keyup", vl, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of Ot.values()) b.key = !1;
      st();
    },
    !0
  );
  const Xn = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    const Y = document.activeElement;
    for (const [Q, M] of nt) {
      const X = S && !M.free && !!Y && Y.contains(Q.canvas);
      X && !M.key && !M.press && (M.x = M.bodyX, M.y = 0), M.key = X;
    }
    st();
  };
  return window.addEventListener("keydown", Xn, !0), window.addEventListener("keyup", Xn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of nt.values()) b.key = !1;
      st();
    },
    !0
  ), new MutationObserver(dn).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(dn).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", dn), window.addEventListener("resize", dn, { passive: !0 }), l.addEventListener("webglcontextlost", () => {
    Te = !0;
    for (const b of Le)
      b.lost(), b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height);
    for (const [b, S] of gn) {
      const Y = Ft(b);
      b.held = !1, Y && S.moved && (Y.style.translate = ""), Y && S.scaled && (Y.style.scale = "");
    }
    gn.clear(), $a(), rs = void 0;
  }), {
    add: (b) => {
      Le.add(b), $t = !0, st();
    },
    remove: (b) => {
      Le.delete(b), nt.delete(b), Ot.delete(b), b.button === !0 && ($t = !0, st()), je.delete(b), _t.delete(b), b.near = void 0;
      const S = gn.get(b);
      if (S) {
        gn.delete(b), b.held = !1;
        const M = Ft(b);
        M && S.moved && (M.style.translate = ""), M && S.scaled && (M.style.scale = "");
      }
      const Y = ie.get(b);
      Y && (ie.delete(b), clearTimeout(Y.timer), i.deleteTexture(Y.pic.tex));
      const Q = L.get(b);
      Q && (L.delete(b), i.deleteTexture(Q.back.tex), i.deleteTexture(Q.front.tex));
    },
    wake: st,
    light: (b, S) => {
      b.button === !0 || S?.press ? Wt(b, void 0, void 0, void 0, S?.on, S?.press === !0 && b.button !== !0) : Wt(b, void 0, void 0, S?.on ?? Ft(b) ?? void 0);
    },
    lit: (b) => (Ot.get(b)?.glow.x ?? 0) > 4e-3 || (nt.get(b)?.glow.x ?? 0) > 4e-3,
    drive: (b) => (Bn.add(b), Te ? $a() : st(), () => {
      Bn.delete(b);
    }),
    resolveColor: ht
  };
}
let rs;
function Ms() {
  return typeof window > "u" ? null : (rs === void 0 && (rs = R2()), rs);
}
const yv = 1.08, C2 = 1.04, bv = 0.08, z2 = 6, O2 = 0.25, xv = /* @__PURE__ */ new WeakMap(), wv = 0.16, Sv = 0.15, Ir = { x: 24, y: 20 }, xo = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, ss = { after: 120, apart: 50 };
let Ev = 0, Ep = 0;
function _2(l, i) {
  const s = () => {
    const r = Math.max(Ev, Ep + ss.after) - performance.now();
    if (r > 0) return l(window.setTimeout(s, r));
    Ev = performance.now() + ss.apart, l(0), i();
  };
  l(window.setTimeout(s, ss.after));
}
const td = 24, nd = 128, N2 = `
${S2}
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
  if (Array.isArray(l) && Array.isArray(i)) return l.length === i.length && l.every((c, d) => xd(c, i[d]));
  if (!ye.isValidElement(l) || !ye.isValidElement(i) || l.type !== i.type || l.key !== i.key) return !1;
  const s = l.props, r = i.props;
  for (const c of /* @__PURE__ */ new Set([...Object.keys(s), ...Object.keys(r)])) {
    const d = s[c], h = r[c];
    if (c === "children") {
      if (!xd(d, h)) return !1;
    } else if ((c === "icon" || (d === null || typeof d != "object") && typeof d != "function" || (h === null || typeof h != "object") && typeof h != "function") && !Object.is(d, h) && !(typeof d == "function" && typeof h == "function"))
      return !1;
  }
  return !0;
}
function cs({ children: l }) {
  const [i, s] = ye.useState({ look: l, turn: 0 }), r = Array.isArray(l);
  if (!r && !xd(i.look, l) && s({ look: l, turn: i.turn + 1 }), r) return /* @__PURE__ */ me.jsx(me.Fragment, { children: l.map((c, d) => /* @__PURE__ */ me.jsx(cs, { children: c }, d)) });
  if (i.turn === 0 || l === null || l === void 0 || typeof l == "boolean") return /* @__PURE__ */ me.jsx(me.Fragment, { children: l });
  if (typeof l == "string" || typeof l == "number") {
    const c = String(l);
    return /* @__PURE__ */ me.jsxs(me.Fragment, { children: [
      /* @__PURE__ */ me.jsx("span", { "aria-hidden": !0, children: Array.from(c, (d, h) => /* @__PURE__ */ me.jsx("span", { "data-glass-letter": "", style: { "--glass-c": h }, children: d }, h)) }, i.turn),
      /* @__PURE__ */ me.jsx("span", { className: "sr-only", children: c })
    ] });
  }
  return /* @__PURE__ */ me.jsx("span", { "data-glass-in": "", style: { display: "inline-flex" }, children: l }, i.turn);
}
function D2() {
  return /* @__PURE__ */ me.jsx("style", { href: "liquid-glass", precedence: "default", children: N2 });
}
function qd({
  material: l = "clear",
  droplet: i = "none",
  tint: s = 0.6,
  blur: r = 0,
  backdrop: c,
  live: d = !1,
  slack: h = 0,
  except: m,
  trigger: g,
  disabled: v = !1,
  swell: w = !0,
  pulse: p,
  pulseHold: x,
  pull: R = !0,
  restHeight: z,
  optics: O
}) {
  const F = ye.useRef(null), G = ye.useRef(i);
  G.current = i;
  const B = Math.max(0, typeof h == "number" ? h : h.x ?? 0), U = Math.max(0, typeof h == "number" ? h : h.y ?? 0), q = typeof h == "object" && !!h.fixedWidth, L = ye.useRef({ tint: s, blur: r, optics: O, restHeight: z });
  L.current = { tint: s, blur: r, optics: O, restHeight: z };
  const I = ye.useRef(null);
  ye.useEffect(() => I.current?.(), [i, s, r, O, z]);
  const le = ye.useRef(null), ie = ye.useRef(x);
  ie.current = x;
  const we = ye.useRef(null), Oe = ye.useRef(i);
  ye.useEffect(() => {
    const ee = Oe.current;
    Oe.current = i, ee !== i && ee !== "none" && i !== "none" && we.current?.();
  }, [i]);
  const Be = ye.useRef(p);
  return ye.useEffect(() => {
    Object.is(Be.current, p) || (Be.current = p, le.current?.());
  }, [p]), ye.useEffect(() => {
    const ee = F.current, K = ee?.parentElement, fe = ee?.getContext("2d"), oe = v ? null : Ms();
    if (!ee || !K || !fe || !oe) return;
    const V = l === "clear";
    let W = 0, te = 0, de = !1, _e = null, Pe = null, Je = [1, 1, 1], ve = [
      [1, 1, 1],
      [1, 1, 1]
    ], T = null, J = 1, C = null, se = !1, Se = 1, Ae = !1, Le = !1, ue = !1, Te = !1, Mt = !1;
    const re = {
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
    }, xn = { x: 0, v: 0 }, gt = { x: 0, v: 0 }, ht = { x: 0, v: 0 }, Re = { x: 1, v: 0 }, Ze = { x: 0, v: 0 };
    let nt = [];
    const pt = [], Ft = (Fe, Mn, It, en) => {
      const tn = `${Mn.toFixed(1)}|${It.toFixed(3)}|${en.toFixed(3)}`;
      if (pt[Fe] === tn) return;
      pt[Fe] = tn;
      const An = nt[Fe].el.style;
      An.setProperty("--glass-drop-x", `${Mn.toFixed(1)}px`), An.setProperty("--glass-drop-size", It.toFixed(3)), An.setProperty("--glass-drop-out", en.toFixed(3));
    };
    let Ln = 0, Vt = 0;
    const Nn = [];
    let cn = 0, fn = 0, Ot = 0, Lt = !1;
    const Wt = () => {
      Lt = !1, Te ? (gt.v += Ir.x, ht.v += Ir.y) : Ot = wv;
    };
    let mn = 0, Tn = 0, gn = "", sa = "", ea = "";
    const ta = (Fe) => {
      gn !== Fe && (gn = Fe, Fe ? K.style.setProperty("--glass-bend", Fe) : K.style.removeProperty("--glass-bend"));
    }, Aa = () => 1 + 2 * z2 / Math.max(W, 1), ae = {
      canvas: ee,
      ctx: fe,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: w,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: R && w,
      grow: 1,
      step: (Fe, Mn) => {
        if (Mn) {
          xn.x = gt.x = ht.x = xn.v = gt.v = ht.v = 0, Ze.x = de && G.current === "apart" ? 1 : 0, Ze.v = 0;
          for (const st of Nn)
            st.x = Ze.x, st.v = 0;
          return cn = Ze.x ? 0 : 1, Tn = Te ? 1 : 0, fn = Ot = mn = 0, Lt = !1, ta(""), Re.x = 1, ae.grow = 1, Se !== 1 && (ae.dirty = !0), Se = 1, !1;
        }
        const It = fn > 0;
        fn = Math.max(0, fn - Fe);
        const en = Ot > 0;
        Ot = Math.max(0, Ot - Fe);
        const tn = Te || It || en ? 1 : 0, An = ue || w && ae.held === !0 || It, kn = An ? Math.min(yv, Aa()) : tn ? Math.min(C2, Aa()) : 1, Bn = Wa(xn, An ? 1 : 0, fl.press, Fe), na = Wa(gt, tn, fl.hoverX, Fe), wn = Wa(ht, tn, fl.hoverY, Fe), Ra = Wa(Re, kn, fl.press, Fe), aa = G.current === "apart" && ae.visible && !ue, $a = nt.length > 0;
        let Rn = de ? Wa(Ze, aa ? 1 : 0, $a ? aa ? fl.budBody : fl.budIn : aa ? fl.dropletOut : fl.dropletIn, Fe) : !1;
        Vt = $a && aa ? Vt + Fe : 0;
        for (let st = 0; st < nt.length; st++) {
          const dn = aa && Vt >= dl.wait + (st ? dl.lead + (st - 1) * dl.stagger : 0);
          (Wa(Nn[st] ??= { x: 0, v: 0 }, dn ? 1 : 0, dn ? fl.budOut : fl.budIn, Fe) || aa && !dn) && (Rn = !0);
        }
        cn = xe(cn + (aa ? -1 : 1) * Fe * 12), Lt && (aa || Ze.x < Sv) && Wt(), mn = xe(mn + ((It ? 1 : 0) - mn) * Math.min(1, Fe * (It ? xo.in : xo.out))), !It && mn < 4e-3 && (mn = 0), Tn = xe(Tn + (tn - Tn) * Math.min(1, Fe * (tn > Tn ? xo.even : xo.back)));
        const vn = mn * xo.amount * 2 * bv;
        ta(mn ? `${(1 + vn * (gt.x - Tn) * te / Math.max(W, 1)).toFixed(4)} ${(1 + vn * (ht.x - Tn)).toFixed(4)}` : ""), ae.grow = Re.x;
        const ml = 1 - Se > 4e-3;
        return Se = ml ? Se + (1 - Se) * Math.min(1, Fe * 14) : 1, Bn || na || wn || Ra || Rn || It || en || Lt || mn > 0 || ml || V && d && ae.visible;
      },
      lens: (Fe) => {
        if (Fe) {
          W = K.offsetWidth, te = K.offsetHeight;
          const lt = getComputedStyle(K), Gt = (Ye) => Ye.endsWith("%") ? Math.min(W, te) * parseFloat(Ye) / 100 : parseFloat(Ye) || 0, qe = Gt(lt.borderTopLeftRadius);
          _e = qe >= Math.min(W, te) / 2 - 0.5 ? null : qe;
          const Ge = [qe, Gt(lt.borderTopRightRadius), Gt(lt.borderBottomRightRadius), Gt(lt.borderBottomLeftRadius)];
          Pe = _e !== null && Ge.some((Ye) => Math.abs(Ye - qe) > 0.01) ? Ge : null;
          const Sn = de, Ht = G.current === "none" ? [] : [...K.children].filter((Ye) => Ye.hasAttribute("data-glass-drop"));
          de = Ht.length > 0, nt = Ht.length > 1 ? Ht.map((Ye) => ({ x: Ye.offsetLeft + K.clientLeft + Ye.offsetWidth / 2 - W / 2, y: Ye.offsetTop + K.clientTop + Ye.offsetHeight / 2 - te / 2, r: Ye.offsetWidth / 2, el: Ye })).sort((Ye, At) => Ye.x - At.x).slice(0, 4) : [], pt.length = 0, Ln = nt.length ? Math.max(0, W / 2 - (nt[0].x - nt[0].r - Math.max(0, nt[1].x - nt[1].r - nt[0].x - nt[0].r))) : 0, de !== Sn && oe.wake();
          const pn = oe.resolveColor(Hd(K.parentElement));
          if (Je = [pn[0], pn[1], pn[2]], V) {
            const Ye = L.current.optics, At = 0.2126 * Je[0] + 0.7152 * Je[1] + 0.0722 * Je[2], ln = Ye?.tintColor || getComputedStyle(K).getPropertyValue("--glass-tint").trim() || (At > 0.5 ? "" : Ye?.dark?.tintColor ?? ""), Ke = ln ? oe.resolveColor(ln) : null, Zt = Ke ? [Ke[0], Ke[1], Ke[2]] : At > 0.5 ? [1, 1, 1] : [0, 0, 0], Ie = 0.2126 * Zt[0] + 0.7152 * Zt[1] + 0.0722 * Zt[2] > 0.5 ? "light" : "dark";
            K.dataset.glassTone !== Ie && (K.dataset.glassTone = Ie), se = Ie === "dark", ve = [Zt, Zt];
            const Nt = se ? { ...Ye, ...Ye?.dark } : Ye, dt = Nt?.borderColor && (Nt.borderAlpha ?? 0) > 0 ? oe.resolveColor(Nt.borderColor) : null;
            T = dt ? [[dt[0], dt[1], dt[2]], [dt[0], dt[1], dt[2]]] : null, J = dt ? xe((Nt?.borderAlpha ?? 0) * dt[3]) : 1;
            const yt = (Nt?.outlineAlpha ?? 0) > 0 ? oe.resolveColor(Nt?.outlineColor || "#000000") : null;
            C = yt ? { color: [yt[0], yt[1], yt[2]], alpha: xe((Nt?.outlineAlpha ?? 0) * yt[3]) } : null, Se = 1, Le = !0;
          } else {
            const Ye = "glassReady" in K.dataset, At = K.style.transition;
            K.style.transition = "none", Ye && delete K.dataset.glassReady;
            const ln = getComputedStyle(K), Ke = oe.resolveColor(ln.backgroundColor), Zt = ln.borderTopStyle === "solid" && parseFloat(ln.borderTopWidth) || 0, Ie = oe.resolveColor(ln.borderTopColor), Nt = ln.backgroundImage !== "none" || ln.borderTopStyle !== "solid" && ln.borderTopStyle !== "none";
            Ye && (K.dataset.glassReady = "", getComputedStyle(K).backgroundColor), K.style.transition = At;
            const dt = xu(Je, [Ke[0], Ke[1], Ke[2]], Ke[3]), yt = Zt > 0 && Ie[3] > 0.02 ? xu(dt, [Ie[0], Ie[1], Ie[2]], Ie[3]) : null;
            Ae = Nt || Ke[3] < 0.02 && !yt;
            const Kt = Le ? xu(ve[0], ve[1], Se) : dt, pl = Le && T ? xu(T[0], T[1], Se) : yt ?? dt, Kn = Le && (Kt.some((Ga, Ia) => Math.abs(Ga - dt[Ia]) > 4e-3) || !!T != !!yt);
            ve = [Kt, dt], T = yt ? [pl, yt] : null, Se = Kn ? 0 : 1, Le = !0, Kn && oe.wake();
          }
        }
        if (W < 2 || te < 2) return null;
        if (Ae)
          return Mt && (Mt = !1, delete K.dataset.glassReady), null;
        const Mn = xe(xn.x, -0.12, 1.15), It = Math.max(0.5, Re.x), en = In(1, Math.min(yv, Aa()), Mn) / It, tn = te * bv / It, An = nt.length > 0, kn = de ? xe(Ze.x, 0, An ? 1.2 : 1.06) : 0, Bn = An ? Ln * kn : te * (1 + O2) * kn, na = Math.max(1, L.current.restHeight ?? te), wn = te / 2 * en + tn * ht.x, Ra = (W / 2 - te / 2) * en + tn * In(gt.x - ht.x, gt.x * 0.5, hl(0, 0.15, kn)), aa = An ? Math.ceil((nt[nt.length - 1].x - (W / 2 - Ln)) * dl.overshoot) + 2 : 0, $a = Math.max(W / 2 * en + tn * gt.x, !An && kn > 1e-3 ? Ra + wn : 0), Rn = ae.pulled?.sx ?? 1, vn = ae.pulled?.sy ?? 1, ml = Rn === 1 && vn === 1 ? 0 : Math.max(W, te) <= sn.smallUntil ? sn.smallStretchMax : sn.stretchMax, st = w ? Math.ceil(Sp(te) / 4) + 3 : 0, dn = L.current.optics, Dl = (dn?.shadow ?? 1) > 0, Pa = (w ? 34 : 34 * 0.6) * Math.max(0.05, dn?.shadowSoftness ?? 1) * 1.5, Bl = ((w ? 22 : 22 * 0.5) * Math.max(0, dn?.shadowOffset ?? 1) * 1.6 + Pa) / To, gl = Dl && (dn?.shadowSoftness ?? 1) > 1 ? Math.ceil(na * Pa / To) + 8 : 0, vl = dn?.bendMode !== "bezel" ? 0 : dn.bendDepth === void 0 ? Math.min(0.3 * Math.min(W, te), 36) : xe(dn.bendDepth) * Math.min(W, te) / 2, Xn = vl > 0 ? { depth: vl, bend: (dn?.refraction ?? 2) * 0.5 * vl, zoom: dn?.zoom, split: 0.2 * Math.max(0, dn?.dispersion ?? 0.6), shine: dn?.rimShine } : void 0, b = Xn && Xn.bend < 0 ? Math.ceil(-Xn.bend) + 2 : 0, S = Math.max(8, Math.ceil($a * (1 + ml) - W / 2 + 2), st, aa, gl, b), Y = Math.max(10, Math.ceil(wn * (1 + ml) - te / 2 + 2), st, Math.ceil(gl / 3), b), Q = Math.max(Dl ? Math.round(na * Math.max(0.8, Bl + 0.08) + 4) + (gl ? 8 : 0) : Y, b), M = Y + (B > 0 || U > 0 ? (td - (Math.ceil(te) + Y + Q) % td) % td : 0), X = B > 0 && !q ? (nd - (Math.ceil(W) + 2 * S) % nd) % nd : 0, Z = `${S + W / 2}px ${M + te / 2}px`, ne = Rn === 1 && vn === 1 ? "" : `${(1 / Rn).toFixed(6)} ${(1 / vn).toFixed(6)}`;
        (ne !== sa || ne && Z !== ea) && (ee.style.transformOrigin = ea = Z, ee.style.scale = sa = ne);
        const he = K.getBoundingClientRect(), ce = xe(xn.x), ge = na / To, De = In(To * 0.42, 62, ce), Ee = _e === null ? 999 : _e * (wn / (te / 2)), ke = Pe ? Pe.map((lt) => lt * (wn / (te / 2))) : void 0, { tint: Ve, blur: kt, optics: Ue } = L.current, nn = Math.max(xe(Ue?.light ?? 1, 0, 3), 1e-4), Et = te * 0.34 * vn * hl(0, 0.15, kn) * (1 - hl(0.8, 1, kn)), Qt = Math.hypot(wn * vn, Bn * en * Rn / 2) - wn * vn, an = An ? nt.flatMap((lt, Gt) => {
          const qe = Math.min(Nn[Gt]?.x ?? 0, 1 + dl.overshoot), Ge = In(dl.seed, 1, hl(0, Math.min(1, dl.grown + Gt * dl.grownStep), qe)), Sn = In(In(nt[0].x, lt.x, xe(dl.from)), lt.x, qe);
          if (Ft(Gt, Sn - lt.x, Ge, xe(qe)), qe <= 1e-3) return [];
          const Ht = na * dl.softness * hl(0, 0.15, qe) * (1 - hl(0.8, 1, qe));
          return [{ x: Sn, y: lt.y, r: lt.r * Ge, k: Ht * (1 - 0.6 * cn) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -S - K.clientLeft,
          top: -M - K.clientTop,
          width: W + 2 * S + X,
          height: te + M + Q,
          unit: ge,
          cx: S + W / 2,
          cy: M + te / 2,
          hx: ((W / 2 - Bn / 2) * en + tn * gt.x) * Rn,
          hy: wn * vn,
          radius: Ee,
          corners: ke,
          bodyX: -Bn / 2 * en * Rn,
          droplets: an,
          droplet: !An && kn > 1e-3 ? {
            x: Ra * Rn,
            r: wn * vn,
            k: In(Et, Math.min(Et, 4 * Qt), cn)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (_e === null ? De : Math.min(De, Ee / ge * 1.2)) * Math.max(0.05, Ue?.bevel ?? 1),
          band: _e === null || de ? void 0 : De * 0.35 * Math.max(0.05, Ue?.bendDepth ?? 1),
          shadow: 0.12 * In(0.55, 1, ce) * Math.max(0, Ue?.shadow ?? 1) / nn,
          shadowSoftness: 34 * In(0.6, 1, ce) * Math.max(0.05, Ue?.shadowSoftness ?? 1),
          shadowOffset: 22 * In(0.5, 1, ce) * Math.max(0, Ue?.shadowOffset ?? 1),
          shadowFlush: Ue?.shadowFlush,
          strength: nn,
          tune: Ue && {
            rim: Ue.rim,
            rimWidth: Ue.rimWidth,
            fresnel: Ue.fresnel,
            inner: Ue.inner,
            reflection: Ue.reflection,
            caustic: Ue.caustic,
            mirror: Ue.mirror,
            bendCurve: Ue.bendCurve,
            bendDepth: Ue.bendDepth,
            saturation: Ue.saturation,
            frostEdge: Ue.frostEdge
          },
          color: xu(ve[0], ve[1], Se),
          border: T ? xu(T[0], T[1], Se) : void 0,
          borderAlpha: V ? J : void 0,
          borderWidth: V ? Ue?.borderWidth : void 0,
          outline: V && C ? { ...C, width: Math.max(0, Ue?.outlineWidth ?? 1) } : void 0,
          surface: Je,
          edgeClear: 0.2,
          cursorLight: Ue?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: V ? {
            height: na,
            live: d,
            paint: (lt, Gt) => {
              const qe = K.getBoundingClientRect(), Ge = { left: qe.left + (qe.width - W) / 2 - S, top: qe.top + (qe.height - te) / 2 - M, width: W + 2 * S + X, height: te + M + Q };
              w2(lt, (c ? K.closest(c) : null) ?? document.body, Ge, Gt, {
                skip: (Sn) => Sn === K || Sn.hasAttribute("data-glass-skip") || !!m && Sn.matches(m),
                onStale: Ne
              });
            }
          } : void 0,
          refraction: V ? {
            paint: (lt) => {
              lt.translate(S, M);
              const Gt = E2(Je), qe = Gt !== re.fill;
              re.fill = Gt, lt.fillStyle = Gt, lt.fillRect(-S, -M, W + 2 * S + X, te + M + Q);
              const Ge = (c ? K.closest(c) : null) ?? document.body, Sn = K.getBoundingClientRect(), Ht = Sn.left + (Sn.width - W) / 2, pn = Sn.top + (Sn.height - te) / 2, Ye = lt.canvas, At = `${Ye.width}:${Ye.height}:${Math.round(Ht * 2)}:${Math.round(pn * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, ln = performance.now();
              re.ctx || (re.ctx = re.canvas.getContext("2d"));
              const Ke = { left: Ht - S, top: pn - M, right: Ht + W + S, bottom: pn + te + Q }, Zt = Ht - re.lx + scrollX - re.sx, Ie = pn - re.ly + scrollY - re.sy, Nt = re.pinned.filter((un) => {
                const vt = un.getBoundingClientRect();
                return vt.width > 0 && vt.height > 0 && vt.right > Ke.left && vt.left < Ke.right && vt.bottom > Ke.top && vt.top < Ke.bottom;
              }), dt = scrollX === re.sx && scrollY === re.sy ? Nt.every((un) => re.painted.includes(un)) : re.rigid && !Nt.length && !re.pins.some((un) => un.right > Zt - S && un.left < Zt + W + S && un.bottom > Ie - M && un.top < Ie + te + Q), yt = !d && dt && re.size === `${Ye.width}:${Ye.height}` && Math.abs(Zt) < 0.05 && Math.abs(Ie) < 0.05, Kt = lt.getTransform(), pl = At !== re.key, Kn = !d && re.ex + re.ey > 0 && dt && Kt.a === re.a && Kt.d === re.d && Zt - S > re.box.left - 0.05 && Ie - M > re.box.top - 0.05 && Zt + W + S < re.box.right + 0.05 && Ie + te + Q < re.box.bottom + 0.05, Ga = re.scrolled;
              re.scrolled = !1, re.near !== ae.near && (re.near = ae.near, re.stale = !0);
              const Ia = ln - re.at > (d ? 12 : 120), Xa = yt && Ga, Jn = !!re.ctx && (re.stale || (Kn ? qe : pl && !yt || Ia && !Xa));
              if (clearTimeout(re.timer), re.timer = 0, re.ctx && Jn) {
                re.stale = !1, re.key = At, re.at = ln, re.size = `${Ye.width}:${Ye.height}`, re.lx = Ht, re.ly = pn, re.sx = scrollX, re.sy = scrollY;
                const un = d ? 0 : B, vt = d ? 0 : U, ja = Math.round(un * Kt.a), Ya = Math.round(vt * Kt.d);
                re.ex = ja, re.ey = Ya, re.a = Kt.a, re.d = Kt.d, re.e = Kt.e, re.f = Kt.f, re.box = { left: -S - un, top: -M - vt, right: W + S + un, bottom: te + Q + vt };
                const on = { left: Ke.left - un, top: Ke.top - vt, right: Ke.right + un, bottom: Ke.bottom + vt };
                (re.canvas.width !== Ye.width + 2 * ja || re.canvas.height !== Ye.height + 2 * Ya) && (re.canvas.width = Ye.width + 2 * ja, re.canvas.height = Ye.height + 2 * Ya);
                const pe = re.ctx;
                pe.setTransform(1, 0, 0, 1, 0, 0), pe.clearRect(0, 0, re.canvas.width, re.canvas.height), pe.setTransform(Kt.a, Kt.b, Kt.c, Kt.d, Kt.e + ja, Kt.f + Ya);
                const Jt = { pinned: [], touched: !1, loose: !1 };
                Ts(pe, Ge, {
                  origin: { left: Ht, top: pn },
                  region: on,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Ke,
                  skip: (Dt) => Dt === K || Dt.hasAttribute("data-glass-skip") || !!ae.near?.includes(Dt) || !!m && Dt.matches(m),
                  onStale: () => {
                    re.stale = !0, ae.dirty = !0, oe.wake();
                  },
                  found: Jt
                }), re.pinned = Jt.pinned, re.rigid = !Jt.loose, re.painted = [], re.pins = [];
                for (const Dt of Jt.touched ? Jt.pinned : []) {
                  const Bt = Dt.getBoundingClientRect();
                  Bt.width > 0 && Bt.height > 0 && Bt.right > Ke.left && Bt.left < Ke.right && Bt.bottom > Ke.top && Bt.top < Ke.bottom && (re.painted.push(Dt), re.pins.push({ left: Bt.left - Ht, top: Bt.top - pn, right: Bt.right - Ht, bottom: Bt.bottom - pn }));
                }
              }
              lt.save(), lt.setTransform(1, 0, 0, 1, 0, 0);
              const bt = Kn && !Jn, va = bt ? -Math.round(re.ex + re.a * Zt + re.e - Kt.e) : -re.ex, Ca = bt ? -Math.round(re.ey + re.d * Ie + re.f - Kt.f) : -re.ey;
              lt.drawImage(re.canvas, va, Ca), lt.restore(), (bt ? !yt || !Ga && ln - re.at > ss.after : Xa && Ia && !Jn) && _2(
                (un) => re.timer = un,
                () => {
                  re.stale = !0, ae.repaint = !0, oe.wake();
                }
              );
              const pa = `${Ye.width}:${Ye.height}:${va}:${Ca}`, yl = pa !== re.read;
              return re.read = pa, bt && yl && (Ep = ln), Jn || qe || yl;
            },
            refract: In(44, 37, ce) * Math.max(0, Ue?.refraction ?? 1),
            magnify: Math.max(0, Ue?.magnify ?? 0),
            dispersion: Math.max(0, Ue?.dispersion ?? 0.12),
            blurCenter: Math.max(0, Ue?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, Ue?.clearBlurEdge ?? 2.2),
            frost: xe(se ? Ue?.dark?.tint ?? Ve : Ve),
            blur: kt,
            blurMix: Ue?.frostMix,
            radial: Ue?.bendMode === "radial" ? 0.065 * Math.max(0, Ue?.refraction ?? 1) : void 0,
            bezel: Xn
          } : void 0,
          screenX: he.left + he.width / 2,
          screenY: he.top + he.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: he.width / Math.max(W * Rn, 1e-3)
        };
      },
      drawn: () => {
        Mt || (Mt = !0, K.dataset.glassReady = "");
      },
      lost: () => {
        delete K.dataset.glassReady, ae.grow = 1;
      }
    }, ze = () => K.matches(":disabled, [aria-disabled='true']"), Ne = () => {
      ae.dirty = !0, oe.wake();
    };
    I.current = Ne, we.current = () => {
      !w || K.matches(":disabled") || (de && G.current === "merged" && Ze.x >= Sv ? Lt = !0 : Wt(), Ne());
    }, le.current = () => {
      !w || K.matches(":disabled") || (Te && (gt.v += Ir.x, ht.v += Ir.y), fn = Math.max(0, ie.current ?? wv), oe.light(ae), Ne());
    }, xv.set(K, () => {
      oe.light(ae), Ne();
    });
    const at = () => xv.delete(K), wt = () => {
      !w || ze() || (ue = !0, oe.wake());
    }, ut = () => {
      ue = !1, oe.wake();
    }, $e = (Fe) => {
      !w || Fe.pointerType !== "mouse" || ze() || (Te = !0, Ne());
    }, Xe = () => {
      ue = !1, Te = !1, Ne();
    }, je = (g ? K.closest(g) : null) ?? K;
    je !== K && (ae.pressArea = je), je.addEventListener("pointerdown", wt), je.addEventListener("pointerup", ut), je.addEventListener("pointercancel", ut), je.addEventListener("pointerenter", $e), je.addEventListener("pointerleave", Xe);
    const _t = new IntersectionObserver(([Fe]) => {
      ae.visible = Fe.isIntersecting, Ne();
    });
    _t.observe(K);
    const $t = new ResizeObserver(Ne);
    $t.observe(K), K.addEventListener("glass-measure", Ne);
    const Pt = new MutationObserver(Ne);
    Pt.observe(K, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const Dn = (Fe) => {
      const Mn = Fe.target instanceof Element ? Fe.target : null;
      if (!Mn) re.scrolled = !0;
      else if (Mn.contains(K)) re.stale = !0;
      else {
        const It = Mn.getBoundingClientRect(), en = ee.getBoundingClientRect();
        if (!(It.right > en.left && It.left < en.right && It.bottom > en.top && It.top < en.bottom)) return;
      }
      ae.repaint = !0, oe.wake();
    };
    return V && addEventListener("scroll", Dn, { passive: !0, capture: !0 }), oe.add(ae), () => {
      oe.remove(ae), clearTimeout(re.timer), fe.clearRect(0, 0, ee.width, ee.height), _t.disconnect(), $t.disconnect(), K.removeEventListener("glass-measure", Ne), Pt.disconnect(), removeEventListener("scroll", Dn, { capture: !0 }), je.removeEventListener("pointerdown", wt), je.removeEventListener("pointerup", ut), je.removeEventListener("pointercancel", ut), je.removeEventListener("pointerenter", $e), je.removeEventListener("pointerleave", Xe), delete K.dataset.glassReady, delete K.dataset.glassTone, K.style.removeProperty("--glass-bend");
      for (const Fe of nt) for (const Mn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Fe.el.style.removeProperty(Mn);
      ee.style.scale = "", I.current = null, le.current = null, we.current = null, at();
    };
  }, [l, c, d, B, U, q, m, g, v, w, R]), /* @__PURE__ */ me.jsxs(me.Fragment, { children: [
    /* @__PURE__ */ me.jsx(D2, {}),
    /* @__PURE__ */ me.jsx(
      "canvas",
      {
        ref: F,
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
}, B2 = 120, U2 = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, L2 = `#version 300 es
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
function k2(l, i, s, r) {
  const c = (m) => m * l * Math.exp(-m / s) + i * Math.exp(-2 * m / s);
  if (l * s / Math.E + i * Math.exp(-96 / s) < es) return 0;
  if (c(r) >= es) return r;
  let d = Math.min(s, r);
  if (c(d) < es) return d;
  let h = r;
  for (let m = 0; m < 24; m++) {
    const g = (d + h) / 2;
    c(g) >= es ? d = g : h = g;
  }
  return h;
}
let wu;
function Tp() {
  if (wu !== void 0) return wu;
  wu = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), s = document.createElement("canvas"), r = s.getContext("2d");
  if (!i || !r) return null;
  const c = (w, p) => {
    const x = i.createShader(w);
    return x ? (i.shaderSource(x, p), i.compileShader(x), x) : null;
  }, d = c(i.VERTEX_SHADER, U2), h = c(i.FRAGMENT_SHADER, L2), m = i.createProgram();
  if (!d || !h || !m) return null;
  if (i.attachShader(m, d), i.attachShader(m, h), i.linkProgram(m), !i.getProgramParameter(m, i.LINK_STATUS)) {
    for (const w of [d, h]) i.getShaderParameter(w, i.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", i.getShaderInfoLog(w));
    return null;
  }
  i.useProgram(m), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), i.STATIC_DRAW);
  const g = i.getAttribLocation(m, "aPos");
  i.enableVertexAttribArray(g), i.vertexAttribPointer(g, 2, i.FLOAT, !1, 0, 0), i.uniform1i(i.getUniformLocation(m, "uPage"), 0);
  const v = {};
  for (const w of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) v[w] = i.getUniformLocation(m, w);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-glass-gather", ""), l.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    Tu?.end(), wu = null;
  }), wu = { canvas: l, gl: i, at: v, tex: null, tw: 0, th: 0, picture: s, ctx: r }, wu;
}
let Tu = null;
function H2(l, i, s, r) {
  if (!q2()) return null;
  const c = Ms(), d = Tp();
  if (!c || !d) return null;
  const { canvas: h, gl: m, at: g, picture: v, ctx: w } = d, p = Math.max(120, i.span ?? $n.span), x = p * $n.reach, R = Math.max(0, Math.floor(l.x - x)), z = Math.max(0, Math.ceil(i.above ?? 0), Math.floor(l.y - x)), O = Math.min(innerWidth, Math.ceil(l.x + x)), F = Math.min(innerHeight, Math.ceil(l.y + x)), G = O - R, B = F - z;
  if (G < 8 || B < 8) return null;
  const U = Math.min(2, devicePixelRatio || 1), q = Tu?.gather ?? 0;
  Tu?.end();
  const L = (C) => C.hasAttribute("data-glass-skip") || !!i.skip?.(C);
  let I = !1;
  const le = () => {
    I = !1, w.setTransform(U, 0, 0, U, 0, 0), w.fillStyle = Hd(document.body), w.fillRect(0, 0, G, B), Ts(w, document.body, { origin: { left: R, top: z }, region: { left: R, top: z, right: O, bottom: F }, skip: L, onStale: () => {
      I = !0;
    } }), m.texSubImage2D(m.TEXTURE_2D, 0, 0, 0, m.RGBA, m.UNSIGNED_BYTE, v), m.generateMipmap(m.TEXTURE_2D);
  }, ie = () => document.getAnimations().some((C) => {
    if (C.playState !== "running") return !1;
    const se = C.effect?.target;
    if (!se) return !1;
    for (let Ae = se; Ae; Ae = Ae.parentElement) if (L(Ae)) return !1;
    const Se = se.getBoundingClientRect();
    return Se.width > 0 && Se.height > 0 && Se.right > R && Se.left < O && Se.bottom > z && Se.top < F;
  });
  v.width = Math.round(G * U), v.height = Math.round(B * U), h.width = v.width, h.height = v.height, h.style.left = `${R}px`, h.style.top = `${z}px`, h.style.width = `${G}px`, h.style.height = `${B}px`, m.viewport(0, 0, h.width, h.height), m.activeTexture(m.TEXTURE0), !d.tex || d.tw !== v.width || d.th !== v.height ? (d.tex && m.deleteTexture(d.tex), d.tex = m.createTexture(), m.bindTexture(m.TEXTURE_2D, d.tex), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_S, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_T, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MAG_FILTER, m.LINEAR), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MIN_FILTER, m.LINEAR_MIPMAP_LINEAR), m.texStorage2D(m.TEXTURE_2D, Math.floor(Math.log2(Math.max(v.width, v.height))) + 1, m.RGBA8, v.width, v.height), d.tw = v.width, d.th = v.height) : m.bindTexture(m.TEXTURE_2D, d.tex), le();
  let we = performance.now();
  const Oe = xe(p / 600, 0.25, 1), Be = 0.5 * x / Math.sqrt($n.tight);
  m.uniform2f(g.uRes, G, B), m.uniform1f(g.uDpr, U), m.uniform2f(g.uO, l.x - R, l.y - z), m.uniform1f(g.uSpan, p), m.uniform1f(g.uReach, x), m.uniform1f(g.uScale, Oe), m.uniform1f(g.uWidth, Be);
  const ee = $n.pull, K = $n.falloff * p, fe = (i.haze ?? $n.haze) * Oe;
  m.uniform2f(g.uLean, ee, $n.falloff), m.uniform4f(g.uWave, i.haze ?? $n.haze, $n.crest, $n.trough, $n.wake), m.uniform1f(g.uSplit, $n.split);
  const oe = i.keep && parseFloat(getComputedStyle(i.keep).borderTopLeftRadius) || 0;
  let V = "";
  const W = () => {
    const C = i.keep?.getBoundingClientRect(), se = C ? `${C.left},${C.top},${C.width},${C.height}` : "";
    !C || se === V || (V = se, m.uniform4f(g.uKeep, C.left + C.width / 2 - R, C.top + C.height / 2 - z, C.width / 2, C.height / 2), m.uniform1f(g.uKeepR, Math.min(C.width / 2, C.height / 2, oe)));
  };
  m.uniform4f(g.uKeep, 0, 0, 0, 0), m.uniform1f(g.uKeepR, 0), W();
  const te = performance.now();
  let de = !1, _e = () => {
  };
  const Pe = () => {
    de || (de = !0, _e(), removeEventListener("scroll", Je, { capture: !0 }), removeEventListener("resize", Pe), h.remove(), Tu === ve && (Tu = null));
  }, Je = () => {
    r?.() || Pe();
  }, ve = { end: Pe, gather: q };
  Tu = ve;
  let T = !0;
  const J = () => {
    if (de) return !1;
    const C = performance.now();
    r?.() || (I ? le() : C - we >= B2 && (we = C, ie() && le())), i.keep?.isConnected && !r?.() && W();
    const se = s(C - te, q, x);
    if (!se)
      return Pe(), !1;
    ve.gather = se.gather;
    const Se = se.ring > 0 ? x : k2(Math.abs(se.gather) * ee, Math.abs(se.haze) * fe, K, x);
    if (Se <= 0)
      return T || (T = !0, m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT)), !0;
    T = !1, m.uniform1f(g.uGather, se.gather), m.uniform1f(g.uHaze, se.haze), m.uniform1f(g.uFront, se.front), m.uniform1f(g.uRing, se.ring), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT);
    const Ae = Math.max(0, Math.floor((l.x - R - Se - 1) * U)), Le = Math.min(h.width, Math.ceil((l.x - R + Se + 1) * U)), ue = Math.max(0, Math.floor((l.y - z - Se - 1) * U)), Te = Math.min(h.height, Math.ceil((l.y - z + Se + 1) * U)), Mt = Le - Ae < h.width || Te - ue < h.height;
    return Mt && (m.enable(m.SCISSOR_TEST), m.scissor(Ae, h.height - Te, Math.max(0, Le - Ae), Math.max(0, Te - ue))), m.drawArrays(m.TRIANGLES, 0, 3), Mt && m.disable(m.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", Je, { capture: !0, passive: !0 }), addEventListener("resize", Pe), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT), document.body.appendChild(h), _e = c.drive(J), { end: Pe, canvas: h };
}
function q2() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!Ms() && !!Tp();
}
const Tv = 2;
function G2(l, i = {}) {
  let s = 0, r = 0, c = 0, d = 0, h = !1;
  const m = H2(
    l,
    i,
    (g, v, w) => ({ gather: s, haze: r, front: c * w, ring: d }),
    () => h
  );
  return m && {
    lean: (g, v = g) => {
      s = xe(g, 0, Tv), r = xe(v);
    },
    ripple: (g, v) => {
      c = xe(g), d = xe(v, 0, Tv);
    },
    still: () => {
      h = !0;
    },
    end: m.end,
    canvas: m.canvas
  };
}
const Mv = {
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
function X2(l) {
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
    palette: Mv.colorful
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
    palette: Mv.green,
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
function Mp(l) {
  return l.anticipation + Math.max(l.travel * 0.6, l.linger + l.rimFade, l.linger + l.hairlineLinger + l.hairlineFade, l.particleLife);
}
function Gd(l, i, s, r) {
  const c = (d, h, m) => {
    const g = 1 - d;
    return 3 * g * g * d * h + 3 * g * d * d * m + d * d * d;
  };
  return (d) => {
    if (d <= 0) return 0;
    if (d >= 1) return 1;
    let h = 0, m = 1;
    for (let g = 0; g < 24; g++) {
      const v = (h + m) / 2;
      c(v, l, s) < d ? h = v : m = v;
    }
    return c((h + m) / 2, i, r);
  };
}
const Ap = Gd(0.22, 1, 0.36, 1);
let wo = [0.22, 1, 0.36, 1], Av = Ap;
function j2(l) {
  const i = l.easeX1 ?? 0.22, s = l.easeY1 ?? 1, r = l.easeX2 ?? 0.36, c = l.easeY2 ?? 1;
  return i === 0.22 && s === 1 && r === 0.36 && c === 1 ? Ap : ((i !== wo[0] || s !== wo[1] || r !== wo[2] || c !== wo[3]) && (wo = [i, s, r, c], Av = Gd(Math.min(Math.max(i, 0), 1), s, Math.min(Math.max(r, 0), 1), c)), Av);
}
const Rv = Gd(0.42, 0, 0.58, 1), Pn = (l, i, s) => {
  const r = Math.min(Math.max((s - l) / (i - l), 0), 1);
  return r * r * (3 - 2 * r);
};
function Rp() {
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
const ys = 60, Y2 = 1.4, F2 = 0.22, V2 = 0.5, Q2 = 100, Z2 = 0.45, K2 = 0.2, J2 = 0.55;
function W2(l, i, s, r, c, d, h) {
  const m = Mp(c), g = Math.min(Math.max(l, 0), 1) * m, v = g - c.anticipation, w = Pn(0, Math.max(c.anticipation, 1e-3), g), p = Math.min(Math.max(v / c.travel, 0), 1), x = j2(c)(p), R = c.type === "center", z = c.type === "horizontal", O = R ? 1 : Y2, F = i.x + i.w / 2, G = i.y + i.h / 2, B = Math.min(i.w, i.h) / 2, U = z ? i.h : i.w, q = R ? 0 : Math.max(0, U / 2 - B), L = z ? Math.PI / 2 : 0, I = Math.cos(L), le = Math.sin(L);
  let ie = 0;
  const we = ie * U / 2 * c.orientation, Oe = ie * c.orientation * Z2, Be = L + Oe, ee = Pn(0, 0.45, x), K = Math.cos(Be), fe = Math.sin(Be);
  let oe = 0;
  for (let J = 0; J < 4; J++) {
    const C = (J & 1 ? s : 0) - F - we * I, se = (J & 2 ? r : 0) - G - we * le;
    oe = Math.max(oe, Math.hypot((K * C + fe * se) * O, -fe * C + K * se));
  }
  const V = oe + (c.swell + ys) * O, W = 1 - Pn(K2, J2, p), te = B + Math.max(c.launchGap, 0), de = v < 0 ? te + c.inhale * (1 - w) : te + (V + Q2 - te) * x, _e = Math.min(V2 * Math.max(c.gatherGlow, 0), 1), Pe = B - c.rimSoftness, Je = oe + (c.rimSoftness + c.swell) * O, ve = h ?? Rp(), T = Pn(0, 0.1, x);
  return ve.ox = F + we * T * I, ve.oy = G + we * T * le, ve.tilt = L + Oe * T, ve.spine = q * (1 - ee), ve.radius = de, ve.moved = x, ve.squash = 1 + (O - 1) * Pn(0, 0.5, x), ve.time = g, ve.energy = Pn(0, 0.05, p) * W, ve.swell = c.swell * Pn(0, 0.3, x), ve.width = s, ve.height = r, ve.gravity = c.pull * w * (1 - Pn(0, F2, v)), ve.glow = v < 0 ? _e * w : (_e + (1 - _e) * Pn(0, 0.07, p)) * W, ve.clearRadius = Pe + (Je - Pe) * Rv((v - c.linger) / Math.max(c.rimFade, 0.01)), ve.hairClearRadius = Pe + (Je - Pe) * Rv((v - c.linger - c.hairlineLinger) / Math.max(c.hairlineFade, 0.01)), ve.rim = c.rimStrength * Pn(0, 0.1, p) * (1 - Pn(0.9, 1, g / m)), ve.sparkle = Pn(0, Math.max(c.anticipation, 1e-3) * 0.35, g), ve.flying = Math.max(v, 0), ve.launched = v > 0, ve.hasCleared = de > V, ve.ring = R, ve.sideways = z, ve.hold = R ? B : 0, ve;
}
const Au = 7, $2 = new Float32Array(Au * 3), ad = (l, i, s) => {
  const r = Math.sin(l * i + s) * 43758.5453;
  return r - Math.floor(r);
};
function P2(l, i, s, r, c) {
  const d = Math.max(i / 2 - r, 0), h = Math.max(s / 2 - r, 0), m = 4 * (d + h + 0.5 * Math.PI * r), g = $2;
  for (let v = 0; v < Au; v++) {
    const w = ad(v, 12.9898, 1.3), p = ad(v, 78.233, 4.1), x = ad(v, 39.425, 2.7), R = m * (v + 0.35 * w) / Au + l * (-22 + 44 * p) * (1 + 2 * c), z = m / Au * (0.2 + 0.25 * x), O = (0.25 + 0.3 * c) * Math.sin(l * (1.1 + 1.2 * w) * (1 + c) + v * 2.4);
    g[v * 3] = R, g[v * 3 + 1] = z, g[v * 3 + 2] = (0.2 + 2.6 * p) * (1 + O);
  }
  return g;
}
const I2 = 0.22, ex = 0.3, ts = (l, i, s) => {
  const r = Math.sin(l * 12.9898 + i * 78.233 + s * 37.719) * 43758.5453;
  return r - Math.floor(r);
};
function tx(l) {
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
function nx(l, i, s, r, c = { x: 0, y: 0, a: 0 }) {
  const d = 0.5 + 0.5 * Math.sin(i.time * l.twinkleRate + l.phase), h = l.brightness * (0.7 + 0.3 * d), m = Math.min(Math.max(r.particleSpread, 0), 1), g = s.x + s.w / 2, v = s.y + s.h / 2;
  if (!i.launched) {
    const U = i.time / l.hop + l.hopOffset, q = Math.floor(U), L = U - q, I = Pn(0, 0.25, L) * (1 - Pn(0.55, 1, L)), le = 1 - Pn(r.anticipation * 0.75, r.anticipation, i.time), ie = i.sparkle * I * le * h * r.gatherDots;
    if (i.ring) {
      const ve = ts(l.index, q, 1) * 2 * Math.PI, T = Math.min(s.w, s.h) / 2 + r.particleGap + r.particleFlight, C = T + Math.max(r.particleReach - T, 0) * ts(l.index, q, 2) - r.particleFlight * L * L;
      return c.x = g + Math.cos(ve) * C, c.y = v + Math.sin(ve) * C, c.a = ie, c;
    }
    const we = (i.sideways ? s.h : s.w) / 2, Oe = (i.sideways ? s.w : s.h) / 2, Be = (ts(l.index, q, 1) * 2 - 1) * (we + 24), ee = r.particleGap + r.particleFlight, K = ee + Math.max(r.particleReach - ee, 0) * ts(l.index, q, 2), fe = Math.min(s.w, s.h) / 2, oe = Oe + K, V = Math.min(Math.max(Be, -we + fe), we - fe), W = i.sideways ? g + oe : g + Be, te = i.sideways ? v + Be : v - oe, de = (i.sideways ? g + Oe : g + V) - W, _e = (i.sideways ? v + V : v - Oe) - te, Pe = Math.max(Math.hypot(de, _e), 1), Je = r.particleFlight * L * L;
    return c.x = W + de / Pe * Je, c.y = te + _e / Pe * Je, c.a = ie, c;
  }
  const p = (1 - Pn(l.life * 0.55, l.life, i.flying)) * h, x = l.sway * Math.sin(l.swayRate * i.flying + l.phase) * Math.min(i.flying / 0.25, 1);
  if (i.ring) {
    const U = Math.min(s.w, s.h) / 2, q = U + ((i.radius - U) * l.pace + l.drift * i.flying) * m, L = Math.cos(l.heading), I = Math.sin(l.heading);
    return c.x = i.ox + L * q - I * x, c.y = i.oy + I * q + L * x, c.a = p, c;
  }
  const R = Math.min(s.w, s.h) / 2, z = 1 + I2 * i.moved * l.pace * m, O = l.column * (i.sideways ? s.h : s.w) / 2 * z + x, F = (R + (i.radius - R) * l.pace * m) * (1 - ex * l.column * l.column) + l.drift * i.flying * m, G = Math.cos(i.tilt), B = Math.sin(i.tilt);
  return c.x = i.ox + G * O + B * F, c.y = i.oy + B * O - G * F, c.a = p, c;
}
function ld(l) {
  const i = (g) => {
    const v = g / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }, [s, r, c] = [i(l[0]), i(l[1]), i(l[2])], d = Math.cbrt(0.4122214708 * s + 0.5363325363 * r + 0.0514459929 * c), h = Math.cbrt(0.2119034982 * s + 0.6806995451 * r + 0.1073969566 * c), m = Math.cbrt(0.0883024619 * s + 0.2817188376 * r + 0.6299787005 * c);
  return [0.2104542553 * d + 0.793617785 * h - 0.0040720468 * m, 1.9779984951 * d - 2.428592205 * h + 0.4505937099 * m, 0.0259040371 * d + 0.7827717662 * h - 0.808675766 * m];
}
const id = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, ax = `#version 300 es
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
}`, lx = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, ix = `#version 300 es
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
uniform vec3 uLumps[${Au}];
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
  for (int i = 0; i < ${Au}; i++) {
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
}`, ux = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, ox = `#version 300 es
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
function Cv(l, i, s) {
  const r = l.createShader(i);
  if (l.shaderSource(r, s), l.compileShader(r), !l.getShaderParameter(r, l.COMPILE_STATUS))
    throw new Error(`${i === l.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${l.isContextLost() ? "context lost" : l.getShaderInfoLog(r)}`);
  return r;
}
function ns(l, i, s) {
  const r = l.createProgram();
  if (l.attachShader(r, Cv(l, l.VERTEX_SHADER, i)), l.attachShader(r, Cv(l, l.FRAGMENT_SHADER, s)), l.bindAttribLocation(r, 0, "aPos"), l.bindAttribLocation(r, 0, "aDot"), l.linkProgram(r), !l.getProgramParameter(r, l.LINK_STATUS)) throw new Error(l.getProgramInfoLog(r) || "link");
  const c = /* @__PURE__ */ new Map();
  return { p: r, loc: (h) => (c.has(h) || c.set(h, l.getUniformLocation(r, h)), c.get(h)) };
}
const rx = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], Bi = 7;
function zv(l) {
  const i = l;
  return {
    w: i.naturalWidth || i.videoWidth || i.displayWidth || i.width || 1,
    h: i.naturalHeight || i.videoHeight || i.displayHeight || i.height || 1
  };
}
class sx {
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
    this.main = ns(r, id, ix), this.blur = ns(r, id, ax), this.copy = ns(r, id, lx), this.dot = ns(r, ux, ox), this.quad = r.createBuffer(), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.bufferData(r.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), r.STATIC_DRAW), this.dots = r.createBuffer();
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
    const h = this.gl, m = s / this.sizePt.w, g = c * m, v = Math.max(1, Math.round(g / 5)), w = Math.max(1, Math.round(s / v)), p = Math.max(1, Math.round(r / v));
    let x = d;
    (!x || x.w !== w || x.h !== p) && (this.drop(x), x = this.target(w, p));
    const R = this.scratch(w, p);
    h.viewport(0, 0, w, p), h.bindFramebuffer(h.FRAMEBUFFER, x.fb), h.activeTexture(h.TEXTURE0), h.bindTexture(h.TEXTURE_2D, i), h.useProgram(this.copy.p), h.uniform1i(this.copy.loc("uTex"), 0), h.uniform1f(this.copy.loc("uLod"), Math.log2(v)), this.quadDraw(this.copy);
    const z = g / v;
    return h.useProgram(this.blur.p), h.uniform1i(this.blur.loc("uTex"), 0), h.uniform1f(this.blur.loc("uSigma"), Math.max(z, 0.01)), h.bindFramebuffer(h.FRAMEBUFFER, R.fb), h.bindTexture(h.TEXTURE_2D, x.tex), h.uniform2f(this.blur.loc("uStep"), 1 / w, 0), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, x.fb), h.bindTexture(h.TEXTURE_2D, R.tex), h.uniform2f(this.blur.loc("uStep"), 0, 1 / p), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, null), x;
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
    const h = this.gl, { w: m, h: g } = zv(i);
    this.sizePt.w = s, this.sizePt.h = r;
    let v = this.screens[d];
    v && (v.w !== m || v.h !== g) && (this.dropScreen(v), v = null), v ? (h.bindTexture(h.TEXTURE_2D, v.sharp), h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), h.texImage2D(h.TEXTURE_2D, 0, h.RGBA, h.RGBA, h.UNSIGNED_BYTE, i), h.generateMipmap(h.TEXTURE_2D)) : v = { sharp: this.texture(m, g, i, !0), near: null, far: null, w: m, h: g }, v.near = this.blurred(v.sharp, v.w, v.h, Bi, v.near), v.far = this.blurred(v.sharp, v.w, v.h, Math.max(c, Bi), v.far), this.screens[d] = v, this.farBlur = c;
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
    const { w: h, h: m } = zv(s);
    if (r < 0 || c < 0 || r + h > d.w || c + m > d.h) return;
    const g = this.gl;
    g.bindTexture(g.TEXTURE_2D, d.sharp), g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), g.texSubImage2D(g.TEXTURE_2D, 0, r, c, g.RGBA, g.UNSIGNED_BYTE, s), g.generateMipmap(g.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(i) {
    if (!this.ok) return;
    const s = this.screens[i];
    s && (s.near = this.blurred(s.sharp, s.w, s.h, Bi, s.near), s.far = this.blurred(s.sharp, s.w, s.h, Math.max(this.farBlur, Bi), s.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(i) {
    if (!(!this.ok || i === this.farBlur)) {
      this.farBlur = i;
      for (const s of [this.screens.content, this.screens.revealed])
        s && (s.far = this.blurred(s.sharp, s.w, s.h, Math.max(i, Bi), s.far));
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
    const m = d.same ? h : this.screens.revealed ?? h, g = this.gl, v = this.canvas.width, w = this.canvas.height;
    g.bindFramebuffer(g.FRAMEBUFFER, null), g.viewport(0, 0, v, w), g.disable(g.BLEND);
    const p = this.main;
    g.useProgram(p.p);
    const x = h ? null : this.blankTexture();
    for (let q = 0; q < 6; q++) {
      const L = q < 3 ? h : m, I = L ? q % 3 === 0 ? L.sharp : q % 3 === 1 ? L.near.tex : L.far.tex : x;
      g.activeTexture(g.TEXTURE0 + q), g.bindTexture(g.TEXTURE_2D, I), g.uniform1i(p.loc(rx[q]), q);
    }
    g.uniform2f(p.loc("uSize"), this.sizePt.w, this.sizePt.h), g.uniform2f(p.loc("uPx"), v, w);
    const R = !!i;
    if (g.uniform1i(p.loc("uLive"), R ? 1 : 0), !i) {
      g.uniform1i(p.loc("uRevealed"), 0), this.quadDraw(p);
      return;
    }
    const z = h ? Math.min(Math.max(d.gain ?? 1, 0), 1) : 0, O = i.energy * z, F = i.gravity * z, G = this.field;
    G[0] = i.ox, G[1] = i.oy, G[2] = i.spine, G[3] = i.radius, G[4] = i.squash, G[5] = i.time, G[6] = O, G[7] = i.swell, G[8] = i.width, G[9] = i.height, G[10] = F, G[11] = i.glow, G[12] = i.clearRadius, G[13] = i.rim, G[14] = i.tilt, G[15] = i.ring ? 1 : 0, G[16] = i.hold, G[17] = i.launched ? 1 : 0, G[18] = i.hairClearRadius, g.uniform1fv(p.loc("uF"), G);
    const B = O > 0;
    g.uniform1i(p.loc("uContent"), i.hasCleared ? 0 : 1), g.uniform1i(p.loc("uRevealed"), i.launched ? 1 : 0), g.uniform1i(p.loc("uLens"), B || F > 0 ? 1 : 0), g.uniform1i(p.loc("uSame"), d.same || m === h ? 1 : 0), g.uniform1i(p.loc("uRound"), d.round ? 1 : 0), g.uniform1f(p.loc("uFloor"), Math.min(Math.max(d.floor ?? (this.alpha ? 0 : 1), 0), 1)), g.uniform1f(p.loc("uRelease"), Math.max(d.release ?? 0, 0)), g.uniform1f(p.loc("uAmplitude"), s.amplitude), g.uniform1f(p.loc("uLensWidth"), s.lensWidth), g.uniform1f(p.loc("uAberration"), s.aberration), g.uniform1f(p.loc("uBlur"), B ? Math.max(s.blur, Bi) : 0), g.uniform1f(p.loc("uBlurAhead"), s.blurAhead), g.uniform1f(p.loc("uBlurBehind"), s.blurBehind), g.uniform1f(p.loc("uNear"), Bi);
    const U = Math.min(s.palette.colors.length, 9);
    if (this.palKey !== s.palette) {
      this.palKey = s.palette;
      for (let q = 0; q < U; q++) this.pal.set(ld(s.palette.colors[q]), q * 3);
      this.ahead.set(ld(s.palette.ahead)), this.behind.set(ld(s.palette.behind));
    }
    if (g.uniform3fv(p.loc("uPal"), this.pal), g.uniform1i(p.loc("uPalCount"), Math.max(U, 1)), g.uniform3fv(p.loc("uAhead"), this.ahead), g.uniform3fv(p.loc("uBehind"), this.behind), g.uniform1f(p.loc("uLead"), s.lead), g.uniform1f(p.loc("uTail"), s.tail), g.uniform1f(p.loc("uStrength"), s.strength), g.uniform1f(p.loc("uRimWidth"), s.rimWidth), g.uniform1f(p.loc("uRimSoftness"), s.rimSoftness), g.uniform1f(p.loc("uCorner"), s.cornerRadius), g.uniform1f(p.loc("uUneven"), s.rimUnevenness), g.uniform1f(p.loc("uPulse"), s.rimPulse), g.uniform1f(p.loc("uHairW"), s.hairlineWidth), g.uniform1f(p.loc("uHairO"), s.hairlineOpacity), g.uniform1f(p.loc("uHairWhite"), s.hairlineWhite), g.uniform3fv(p.loc("uLumps"), r), this.quadDraw(p), c && c.count > 0) {
      const q = this.dot;
      g.enable(g.BLEND), g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA), g.useProgram(q.p), g.uniform2f(q.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const L = v / this.sizePt.w;
      g.uniform1f(q.loc("uScale"), L), g.uniform1f(q.loc("uPoint"), Math.ceil((s.particleSize + 1) * L) + 2), g.bindBuffer(g.ARRAY_BUFFER, this.dots), this.dotsSize < c.data.length && (g.bufferData(g.ARRAY_BUFFER, c.data.byteLength, g.DYNAMIC_DRAW), this.dotsSize = c.data.length), g.bufferSubData(g.ARRAY_BUFFER, 0, c.data, 0, c.count * 3), g.enableVertexAttribArray(0), g.vertexAttribPointer(0, 3, g.FLOAT, !1, 0, 0), g.drawArrays(g.POINTS, 0, c.count), g.disable(g.BLEND);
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
const cx = ["top", "bottom", "left", "right", "center"], Cp = {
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
}, fx = `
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
`, zp = 200, bs = ["pointerdown", "wheel", "keydown"], dx = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`, hx = `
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
let Su;
function mx() {
  if (Su !== void 0) return Su;
  Su = null;
  const l = document.createElement("canvas"), i = l.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!i) return null;
  const s = (g, v) => {
    const w = i.createShader(g);
    return w ? (i.shaderSource(w, v), i.compileShader(w), w) : null;
  }, r = s(i.VERTEX_SHADER, dx), c = s(i.FRAGMENT_SHADER, hx), d = i.createProgram();
  if (!r || !c || !d) return null;
  if (i.attachShader(d, r), i.attachShader(d, c), i.linkProgram(d), !i.getProgramParameter(d, i.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", i.getShaderInfoLog(c)), null;
  i.useProgram(d), i.bindBuffer(i.ARRAY_BUFFER, i.createBuffer()), i.bufferData(i.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), i.STATIC_DRAW);
  const h = i.getAttribLocation(d, "a");
  i.enableVertexAttribArray(h), i.vertexAttribPointer(h, 2, i.FLOAT, !1, 0, 0);
  const m = {};
  for (const g of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) m[g] = i.getUniformLocation(d, g);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    l.remove(), Su = void 0;
  }), Op(), Su = { canvas: l, gl: i, at: m, hue: Math.random() * 0.4, born: performance.now() }, Su;
}
function Op() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const l = document.createElement("style");
  l.setAttribute("data-sweep-css", ""), l.textContent = fx, document.head.appendChild(l);
}
function xs(l) {
  const i = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let s = i.nextNode();
  for (; s; ) {
    let r = !0;
    if (!l.has(s) && !s.hasAttribute("data-glass-gather") && !s.hasAttribute("data-sweep-band")) {
      const c = getComputedStyle(s), d = c.getPropertyValue("view-transition-name");
      d && d !== "none" && (s.setAttribute("data-sweep-unnamed", ""), l.add(s)), r = c.display !== "none";
    }
    s = r ? i.nextNode() : gx(i);
  }
}
function gx(l) {
  do
    if (l.nextSibling()) return l.currentNode;
  while (l.parentNode());
  return null;
}
function _p(l) {
  for (const i of l) i.removeAttribute("data-sweep-unnamed");
  l.clear();
}
let So;
const vx = 393 * 852, px = 9e6, yx = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function bx() {
  if (So !== void 0) return So;
  So = null;
  const l = document.createElement("canvas"), i = new sx(l, { alpha: !0 });
  if (!i.ok) return null;
  l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const s = () => {
    const c = document.createElement("canvas");
    return c.setAttribute("aria-hidden", "true"), c.setAttribute("data-glass-skip", ""), c.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", c;
  }, r = { canvas: l, renderer: i, pictures: [s(), s()], cut: null };
  l.addEventListener("webglcontextlost", () => {
    l.remove();
    for (const c of r.pictures) c.remove();
    So = void 0;
  }), Op();
  try {
    const c = document.createElement("style");
    c.setAttribute("data-sweep-cut", ""), document.head.appendChild(c);
    const d = c.sheet;
    d && (d.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), d.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), r.cut = [d.cssRules[0], d.cssRules[1]]);
  } catch {
  }
  return So = r, r;
}
const xx = (l) => {
  const [i, s, r] = Dp(l);
  return [i * 255, s * 255, r * 255];
}, as = (l, i, s) => [l[0] + (i[0] - l[0]) * s, l[1] + (i[1] - l[1]) * s, l[2] + (i[2] - l[2]) * s];
function wx(l, i) {
  if (l) {
    const [r, c, d, h] = [0, 1, 2, 3].map((m) => xx(l[m % l.length]));
    return { colors: [c, d, r, h, c, as(d, h, 0.5), as(c, r, 0.5)], ahead: h, behind: r };
  }
  const s = (r) => [0, 1, 2].map((c) => xe(i.a[c] + i.b[c] * Math.cos(2 * Math.PI * (i.c[c] * r + i.d[c]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((r) => s(r / 7)), ahead: as(s(0.2), [255, 255, 255], 0.45), behind: as(s(0.7), [0, 0, 0], 0.3) };
}
function Sx({ point: l, keep: i, under: s, span: r, above: c, work: d, change: h, S: m, from: g, colors: v, taken: w, engine: p, w: x }) {
  Li = !0;
  const R = i instanceof HTMLElement ? i : null, z = R?.contains(document.activeElement) ? document.activeElement : null;
  R && (R.inert = !0);
  const O = () => {
    !R || !R.inert || (R.inert = !1, z?.isConnected && document.activeElement === document.body && z.focus({ preventScroll: !0 }));
  }, { canvas: F, renderer: G, pictures: B } = x, U = document.documentElement, q = innerWidth, L = innerHeight, I = w?.lean.canvas.isConnected ? w : null;
  let le = I ? I.lean : Up(l, r, i, c);
  const ie = I?.gather ?? 0, we = I?.haze ?? 0, Oe = Lp(i, l, m.sink, ie), Be = () => m.beat > 0 ? Ru(m.beat) : void 0, ee = g === "center", K = ee ? "center" : g === "left" || g === "right" ? "horizontal" : "vertical", fe = g === "right", oe = g === "top", V = xe(Math.sqrt(q * L / vx), 0.6, 2.2), W = q / V, te = L / V, de = X2(K), _e = de;
  for (const [ae, ze] of Object.entries({ ...yx, ...m.wave })) typeof ze == "number" && Number.isFinite(ze) && (_e[ae] = ze);
  de.palette = wx(v, m.palette), de.cornerRadius = 0, de.hairlineWidth /= Math.sqrt(V), de.particleSize /= Math.sqrt(V);
  const Pe = Mp(de), Je = tx(de), ve = { data: new Float32Array(Je.length * 3), count: 0 }, T = Rp(), J = { x: 0, y: 0, a: 0 }, C = ee && s?.isConnected ? s.getBoundingClientRect() : null, se = fe ? q - l.x : l.x, Se = oe ? L - l.y : l.y;
  let Ae;
  if (ee) Ae = C && C.width > 0 ? { x: C.left, y: C.top, w: C.width, h: C.height } : { x: se - 29 * V, y: Se - 29 * V, w: 58 * V, h: 58 * V };
  else if (K === "horizontal") {
    const ae = Math.min(L * 0.5, 240 * V);
    Ae = { x: -20 * V, y: Se - ae / 2, w: 40 * V, h: ae };
  } else {
    const ae = Math.min(q - 48 * V, 345 * V);
    Ae = { x: se - ae / 2, y: L - 20 * V, w: ae, h: 40 * V };
  }
  const Le = { x: Ae.x / V, y: Ae.y / V, w: Ae.w / V, h: Ae.h / V }, ue = Math.min(2, devicePixelRatio || 1, Math.sqrt(px / (q * L))), Te = Math.max(1, Math.round(q * ue)), Mt = Math.max(1, Math.round(L * ue)), re = (ae) => ae.hasAttribute("data-glass-skip") || ae === i, xn = (ae, ze) => {
    const Ne = B[ae];
    Ne.isConnected || document.body.appendChild(Ne), (Ne.width !== Te || Ne.height !== Mt) && (Ne.width = Te, Ne.height = Mt);
    const at = Ne.getContext("2d");
    return at ? (at.setTransform(fe ? -ue : ue, 0, 0, oe ? -ue : ue, fe ? Te : 0, oe ? Mt : 0), at.globalAlpha = 1, at.fillStyle = Hd(document.body), at.fillRect(0, 0, q, L), Ts(at, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: q, bottom: L }, skip: re }), G.setScreen(Ne, W, te, de.blur, ze), !0) : !1;
  };
  F.width = Te, F.height = Mt, F.style.width = `${q}px`, F.style.height = `${L}px`, F.style.transform = fe || oe ? `scale(${fe ? -1 : 1}, ${oe ? -1 : 1})` : "", G.clear();
  const gt = (ae = 0, ze = 0) => {
    const Ne = T.radius - ys;
    if (Ne <= 0) return "none";
    const at = [], wt = (Xe, je) => at.push(`${(Xe - ae).toFixed(1)}px ${(je - ze).toFixed(1)}px`);
    for (const [Xe, je] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) wt(Xe * q, je * L);
    const ut = Math.cos(T.tilt), $e = Math.sin(T.tilt);
    for (let Xe = 0; Xe <= 56; Xe++) {
      const je = Xe / 56 * Math.PI * 2, _t = ((Math.cos(je) >= 0 ? T.spine : -T.spine) + Ne * Math.cos(je)) / T.squash, $t = Ne * Math.sin(je), Pt = (T.ox + ut * _t - $e * $t) * V, Dn = (T.oy + $e * _t + ut * $t) * V;
      wt(fe ? q - Pt : Pt, oe ? L - Dn : Dn);
    }
    return `polygon(evenodd, ${at.join(", ")})`;
  }, ht = ys + de.swell + 12;
  let Re = "waiting";
  const Ze = performance.now();
  let nt = 0, pt = 0, Ft = 0, Ln = 1, Vt = { gather: ie, haze: we }, Nn = !1, cn = null, fn = null;
  const Ot = /* @__PURE__ */ new Set(), Lt = () => {
    for (const ae of x.cut ?? []) ae.style.clipPath = "";
  }, Wt = () => {
    const ae = !!cn && !T.hasCleared;
    cn?.skipTransition(), le?.end(), le = null, O(), ae && Nn && (Nn = !1, xn(1, "content"));
  }, mn = (ae) => {
    Wt(), ae instanceof PointerEvent && ae.isPrimary && ae.button === 0 && Bp(ae);
  }, Tn = () => {
    cn = null, fn?.cancel(), fn = null, Lt();
    for (const ae of bs) removeEventListener(ae, mn, !0);
    U.removeAttribute("data-sweep"), _p(Ot), i?.removeAttribute("data-sweep-kept"), Re === "run" && Wt();
  }, gn = () => {
    Ft = performance.now(), Ln = Vt.gather, Re = "run";
  }, sa = (ae) => ae.catch(() => {
  }).then(() => {
    Wt(), Nn = !1, xn(0, "content"), requestAnimationFrame(gn);
  }), ea = () => {
    Re = "turn", le?.still(), xn(0, "content"), document.body.appendChild(F), xs(Ot), U.setAttribute("data-sweep", ""), C && i?.setAttribute("data-sweep-kept", "");
    let ae = Promise.resolve(), ze = !1;
    const Ne = document.startViewTransition(async () => {
      ae = Promise.resolve().then(h), ze = !await Promise.race([ae.then(() => !0, () => !0), Ru(zp).then(() => !1)]), ze || (Nn = xn(1, "revealed"), xs(Ot));
    });
    cn = Ne, Ne.finished.catch(() => {
    }).then(Tn), Ne.ready.then(
      () => {
        if (ze) {
          Ne.skipTransition(), sa(ae);
          return;
        }
        if (C)
          try {
            fn = U.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), fn.pause();
          } catch {
          }
        for (const at of bs) addEventListener(at, mn, { capture: !0, passive: !0 });
        gn();
      },
      () => {
        sa(ae);
      }
    );
  }, ta = () => {
    le?.end(), le = null, Oe.end(), cn?.skipTransition(), Lt(), G.lost || G.clear(), F.remove(), Li = !1, O();
  };
  Promise.all([d, Ru(m.gather)]).then(Be).then(
    () => {
      nt = performance.now(), pt = Vt.gather, Re = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    ta
  );
  const Aa = C ? Math.max(...[C.left, C.right].flatMap((ae) => [C.top, C.bottom].map((ze) => Math.hypot(ae - (C.left + C.width / 2), ze - (C.top + C.height / 2))))) : 0;
  return p.drive(() => {
    if (!Li) return !1;
    const ae = performance.now();
    let { gather: ze, haze: Ne } = Vt;
    if (Re === "waiting" || Re === "snap") {
      const at = xe((ae - Ze) / (m.gather + m.beat));
      if (ze = ie + Math.max(0, m.hold - ie) * Ha(at) * at, Ne = we, Re === "snap") {
        const wt = Math.max(m.strike, pt), ut = wt > 0 ? m.snap * (1 - pt / wt) : 0, $e = ut > 0 ? xe((ae - nt) / ut) : 1;
        if (ze = pt + (wt - pt) * Np($e), Ne = we + (1 - we) * Ha($e), $e >= 1)
          return Vt = { gather: ze, haze: Ne }, le?.lean(ze, Ne), Oe.to(ze), ea(), !0;
      }
    } else if (Re === "run") {
      if (G.lost)
        return ta(), !1;
      const at = ae - Ft, wt = xe(at / (Pe * 1e3)), ut = Math.max(0, 1 - at / Math.max(1, m.letGo)) ** 2;
      if (ze = Ln * ut, Ne = Math.min(1, Ln) * ut, wt >= 1)
        return ta(), !1;
      if (W2(wt, Le, W, te, de, null, T), cn) {
        if (T.hasCleared) Wt();
        else if (x.cut) {
          x.cut[0].style.clipPath = gt();
          const Xe = le?.canvas.getBoundingClientRect();
          x.cut[1].style.clipPath = Xe ? gt(Xe.left, Xe.top) : "";
        }
        fn && (fn.currentTime = Ha(xe((T.radius * V - Aa - 24) / (0.3 * L))) * 1e3);
      }
      let $e = 0;
      for (const Xe of Je)
        nx(Xe, T, Le, de, J), !(J.a <= 2e-3) && (ve.data[$e * 3] = J.x, ve.data[$e * 3 + 1] = J.y, ve.data[$e * 3 + 2] = Math.floor(Xe.size * 10) + Math.min(J.a, 0.999), $e++);
      ve.count = $e, G.setSize(W, te), G.setBlur(de.blur), G.render(T, de, P2(wt * Pe, W, te, 0, de.rimPulse), ve, { floor: 0, gain: 1, round: !0, same: !Nn, release: Nn ? ht : 0 });
    }
    return Vt = { gather: ze, haze: Ne }, le?.lean(ze, Ne), Oe.to(ze), !0;
  }), !0;
}
const Ha = (l) => l * l * (3 - 2 * l), Np = (l) => 1 - (1 - l) ** 3, Dp = (l) => {
  const i = l.replace("#", ""), s = parseInt(i.length === 3 ? i.replace(/./g, "$&$&") : i, 16) || 0;
  return [(s >> 16) / 255, (s >> 8 & 255) / 255, (s & 255) / 255];
}, Ru = (l) => new Promise((i) => setTimeout(i, l));
function Bp(l) {
  const i = (c) => {
    if (r(), c.target !== document.documentElement) return;
    const d = document.elementFromPoint(l.clientX, l.clientY);
    !(d instanceof HTMLElement) || d === document.documentElement || (c.stopImmediatePropagation(), d.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), d.click());
  }, s = setTimeout(() => r(), 1500), r = () => {
    clearTimeout(s), removeEventListener("click", i, !0);
  };
  addEventListener("click", i, !0);
}
function Ex({ zone: l, along: i, lag: s, center: r, sideways: c, far: d }) {
  const g = s + l, v = Math.ceil((g + l + 1.5 * i) / 4), w = v * 4, p = document.createElement("canvas");
  p.width = c ? v : 96, p.height = c ? 96 : v;
  const x = p.getContext("2d");
  if (!x) return null;
  const R = x.createImageData(p.width, p.height);
  for (let F = 0; F < 96; F++) {
    const G = xe(((F + 0.5) / 96 - r) / 0.5, -1, 1), B = g - s * G * G;
    for (let U = 0; U < v; U++) {
      const q = xe(((U + 0.5) * 4 - B + l) / (2 * l)), L = d ? v - 1 - U : U;
      R.data[(c ? F * p.width + L : L * p.width + F) * 4 + 3] = Math.round(255 * q * q * (3 - 2 * q));
    }
  }
  x.putImageData(R, 0, 0);
  const z = p.toDataURL("image/png"), O = new Image();
  return O.src = z, O.decode?.().catch(() => {
  }), { url: z, length: w, crest: g, read: O };
}
let Li = !1;
const Tx = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, Up = (l, i, s, r) => G2(l, { span: i ?? Math.min(innerWidth, innerHeight), keep: s, above: r, skip: s && ((c) => c === s) });
function Lp(l, i, s, r) {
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
let Ov = null;
function Mx({ at: l, keep: i, under: s = i, span: r, above: c, tune: d, work: h, change: m, ...g }) {
  const v = { ...Cp, ...d }, w = g.from ?? v.from, p = g.colors !== void 0 ? g.colors : v.colors, x = Ov;
  Ov = null;
  const R = Tx() && !Li ? Ms() : null, z = R && (g.look ?? v.look) === "wave" ? bx() : null;
  if (R && z) return Sx({ point: l, keep: i, under: s, span: r, above: c, work: h, change: m, S: v, from: w, colors: p?.length ? p : null, taken: x, engine: R, w: z });
  const O = R && mx();
  if (!R || !O)
    return x?.lean.end(), !1;
  Li = !0;
  const F = i instanceof HTMLElement ? i : null, G = F?.contains(document.activeElement) ? document.activeElement : null;
  F && (F.inert = !0);
  const { canvas: B, gl: U, at: q } = O, L = document.documentElement, I = innerWidth, le = innerHeight, ie = Math.min(2, devicePixelRatio || 1), we = x?.lean.canvas.isConnected ? x : null;
  let Oe = we ? we.lean : Up(l, r, i, c);
  const Be = we?.gather ?? 0, ee = we?.haze ?? 0, K = Lp(i, l, v.sink, Be), fe = () => v.beat > 0 ? Ru(v.beat) : void 0, oe = p?.length ? p : null, V = w === "center", W = w === "left" || w === "right", te = w === "bottom" || w === "right", de = v.wake > 0 && !!oe, _e = Math.max(0.2, v.linger), Pe = de ? _e : Math.max(0.2, Math.sqrt(4.6 / v.tight)), Je = Math.hypot(Math.max(l.x, I - l.x), Math.max(l.y, le - l.y)) / le, ve = V ? { start: 0, end: Je + Pe } : { start: -0.2, end: 1 + Pe + v.curve }, T = xe(W ? l.y / le : l.x / I), J = (ae, ze) => {
    const Ne = te ? 1 - ze : ze;
    return W ? [Ne * I, ae * le] : [ae * I, Ne * le];
  }, C = (ae, ze = 0, Ne = 0) => {
    const at = ve.start + (ve.end - ve.start) * ae, wt = [], ut = ($e, Xe) => wt.push(`${($e - ze).toFixed(1)}px ${(Xe - Ne).toFixed(1)}px`);
    if (V) {
      const $e = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [Xe, je] of $e) ut(Xe * I, je * le);
      for (let Xe = 0; Xe <= 48; Xe++) {
        const je = Xe / 48 * Math.PI * 2;
        ut(l.x + Math.cos(je) * at * le, l.y + Math.sin(je) * at * le);
      }
      return `polygon(evenodd, ${wt.join(", ")})`;
    }
    for (let $e = 0; $e <= 32; $e++) {
      const Xe = -0.02 + 1.04 * $e / 32, je = xe((Xe - T) / 0.5, -1, 1);
      ut(...J(Xe, at - v.curve * je * je));
    }
    return ut(...J(1.02, at + 3)), ut(...J(-0.02, at + 3)), `polygon(${wt.join(", ")})`;
  }, se = W ? I : le, Se = V ? 0 : Math.max(0, v.soft) * 0.5 * se / Math.sqrt(v.tight), Ae = Se > 0 ? Ex({ zone: Se, along: se, lag: v.curve * se, center: T, sideways: W, far: te }) : null, Le = ((V ? Je : 1 + v.curve + Se / se) - ve.start) / (ve.end - ve.start);
  B.width = Math.round(I * ie), B.height = Math.round(le * ie), B.style.width = `${I}px`, B.style.height = `${le}px`, U.viewport(0, 0, B.width, B.height), U.uniform2f(q.uRes, B.width, B.height), U.uniform1f(q.uTight, v.tight), U.uniform2f(q.uTravel, ve.start, ve.end), U.uniform1f(q.uHue, O.hue), U.uniform1f(q.uBrightness, L.getAttribute("data-theme") === "dark" ? v.dim : v.brightness), U.uniform1f(q.uSwell, v.swell), U.uniform1f(q.uCurve, v.curve), U.uniform1f(q.uCenter, T), U.uniform1f(q.uFrom, cx.indexOf(w)), U.uniform2f(q.uOrigin, l.x * ie, l.y * ie), U.uniform1f(q.uEdge, v.edge * ie), U.uniform1f(q.uTones, v.tones), U.uniform1f(q.uWake, v.wake * ie), U.uniform1f(q.uLine, Math.max(0.5, v.line) * ie), U.uniform1f(q.uDots, v.dots), U.uniform1f(q.uDpr, ie), U.uniform1f(q.uLinger, _e);
  const ue = V && s ? s.getBoundingClientRect() : null, Te = () => {
    const ae = s?.isConnected ? s.getBoundingClientRect() : null;
    if (!s || !ae || ae.width <= 0) return;
    const ze = Math.min(ae.width / 2, ae.height / 2, parseFloat(getComputedStyle(s).borderTopLeftRadius) || 0);
    U.uniform4f(q.uUnder, (ae.left + ae.width / 2) * ie, (ae.top + ae.height / 2) * ie, ae.width / 2 * ie, ae.height / 2 * ie), U.uniform1f(q.uUnderR, ze * ie);
  };
  U.uniform4f(q.uUnder, 0, 0, 0, 0), ue && Te();
  const Mt = ue ? Math.max(Math.hypot(ue.left - l.x, ue.top - l.y), Math.hypot(ue.right - l.x, ue.top - l.y), Math.hypot(ue.left - l.x, ue.bottom - l.y), Math.hypot(ue.right - l.x, ue.bottom - l.y)) : 0, re = [(Mt + 24) / (ve.end * le), (Mt + 24) / (ve.end * le) + 0.3 / ve.end].map((ae) => xe(ae, 0, 0.98)), xn = (ae) => 1 - Ha(xe((ae - re[0]) / Math.max(1e-3, re[1] - re[0])));
  if (U.uniform1f(q.uStops, oe ? 1 : 0), oe) for (let ae = 0; ae < 4; ae++) U.uniform3f(q[`uC${ae}`], ...Dp(oe[ae % oe.length]));
  const { a: gt, b: ht, c: Re, d: Ze } = v.palette;
  U.uniform3f(q.uPalA, gt[0], gt[1], gt[2]), U.uniform3f(q.uPalB, ht[0], ht[1], ht[2]), U.uniform3f(q.uPalC, Re[0], Re[1], Re[2]), U.uniform3f(q.uPalD, Ze[0], Ze[1], Ze[2]), U.clearColor(0, 0, 0, 0), U.clear(U.COLOR_BUFFER_BIT), document.body.appendChild(B);
  const nt = v.hold >= v.strike;
  let pt = "waiting";
  const Ft = performance.now();
  let Ln = 0, Vt = 0, Nn = 0, cn = 1, fn = 1, Ot = { gather: Be, haze: ee, progress: 0, strength: 0 }, Lt = null, Wt = [];
  const mn = /* @__PURE__ */ new Set(), Tn = () => {
    Lt?.skipTransition(), Oe?.end(), Oe = null;
  }, gn = (ae) => {
    Tn(), ae instanceof PointerEvent && ae.isPrimary && ae.button === 0 && Bp(ae);
  }, sa = () => {
    Lt = null;
    for (const ae of Wt) ae.cancel();
    Wt = [];
    for (const ae of bs) removeEventListener(ae, gn, !0);
    L.removeAttribute("data-sweep"), _p(mn), i?.removeAttribute("data-sweep-kept"), pt === "run" && Tn();
  }, ea = () => {
    Nn = performance.now(), cn = Ot.strength, fn = Ot.gather, pt = "run";
  }, ta = () => {
    pt = "turn", Oe?.still(), xs(mn), L.setAttribute("data-sweep", ""), ue && i?.setAttribute("data-sweep-kept", "");
    let ae = Promise.resolve(), ze = !1;
    const Ne = document.startViewTransition(async () => {
      ae = Promise.resolve().then(m), ze = !await Promise.race([ae.then(() => !0, () => !0), Ru(zp).then(() => !1)]), ze || xs(mn);
    });
    Lt = Ne, Ne.finished.catch(() => {
    }).then(sa), Ne.ready.then(
      () => {
        if (ze) {
          Ne.skipTransition(), ae.catch(() => {
          }).then(() => {
            Tn(), requestAnimationFrame(ea);
          });
          return;
        }
        const at = (Xe, je = 0, _t = 0) => {
          try {
            const $t = L.animate({ clipPath: [C(0, je, _t), C(1, je, _t)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Xe });
            $t.pause(), Wt.push($t);
          } catch {
          }
        }, wt = (Xe, je = 0, _t = 0) => {
          if (!Ae) return !1;
          try {
            const $t = (Mn) => {
              const It = (ve.start + (ve.end - ve.start) * Mn) * se - Ae.crest, en = te ? se - It - Ae.length : It;
              return W ? `${(en - je).toFixed(1)}px ${-_t}px` : `${-je}px ${(en - _t).toFixed(1)}px`;
            }, Pt = W ? `${Ae.length}px ${le}px` : `${I}px ${Ae.length}px`, Dn = `url("${Ae.url}")`, Fe = L.animate(
              { maskImage: [Dn, Dn], maskSize: [Pt, Pt], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [$t(0), $t(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Xe }
            );
            return Fe.pause(), Wt.push(Fe), !0;
          } catch {
            return !1;
          }
        }, ut = (Xe, je = 0, _t = 0) => {
          wt(Xe, je, _t) || at(Xe, je, _t);
        };
        ut("::view-transition-old(root)");
        const $e = Oe?.canvas.getBoundingClientRect();
        if ($e && ut("::view-transition-new(sweep-lean)", $e.left, $e.top), ue)
          try {
            const Xe = L.animate({ opacity: [1, 1, 0, 0], offset: [0, re[0], re[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            Xe.pause(), Wt.push(Xe);
          } catch {
          }
        for (const Xe of bs) addEventListener(Xe, gn, { capture: !0, passive: !0 });
        ea();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => ae.catch(() => {
      }).then(() => {
        Tn(), ea();
      })
    );
  }, Aa = () => {
    Oe?.end(), Oe = null, K.end(), Lt?.skipTransition(), B.remove(), Li = !1, F && (F.inert = !1, G?.isConnected && document.activeElement === document.body && G.focus({ preventScroll: !0 }));
  };
  return Promise.all([h, Ru(v.gather)]).then(fe).then(
    () => {
      Ln = performance.now(), Vt = Ot.gather, pt = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    Aa
  ), R.drive(() => {
    if (!Li) return !1;
    const ae = performance.now();
    let { gather: ze, haze: Ne, progress: at, strength: wt } = Ot, ut = { along: 0, ring: 0 };
    if (pt === "waiting" || pt === "snap") {
      const $e = xe((ae - Ft) / (v.gather + v.beat));
      if (ze = Be + Math.max(0, v.hold - Be) * Ha($e) * $e, Ne = nt ? Math.max(ee, Math.min(1, ze)) : ee, wt = (nt ? 1 : 0.55) * Ha($e), at = v.peek * Ha($e), pt === "snap") {
        const Xe = Math.max(v.strike, Vt), je = Xe > 0 ? v.snap * (1 - Vt / Xe) : 0, _t = je > 0 ? xe((ae - Ln) / je) : 1;
        ze = Vt + (Xe - Vt) * Np(_t), Ne = ee + (1 - ee) * Ha(_t), wt = Math.max(wt, Ha(_t)), _t >= 1 && ta();
      }
    } else if (pt === "run") {
      const $e = ae - Nn, Xe = xe($e / v.run), je = Math.max(0, 1 - $e / v.release) ** 2;
      ze = fn * je, Ne = Math.min(1, fn) * je;
      const _t = v.rippleRun > 0 ? xe($e / v.rippleRun) : 1;
      ut = { along: $n.peek + (1 - $n.peek) * (1 - (1 - _t) ** 2.4), ring: v.ripple * (1 - _t) ** 1.2 * Ha(xe($e / v.ramp)) }, at = v.peek + (1 - v.peek) * (1 - (1 - Xe) ** 2.4), wt = (de ? 1 - Ha(xe((Xe - 0.7) / 0.3)) : (1 - Xe) ** 1.2) * (cn + (1 - cn) * Ha(xe($e / v.ramp)));
      for (const $t of Wt) $t.currentTime = xe(at) * 1e3;
      if (Lt && at >= Le && Tn(), Xe >= 1)
        return Aa(), !1;
    }
    return Ot = { gather: ze, haze: Ne, progress: at, strength: wt }, Oe?.lean(ze, Ne), K.to(ze), Oe?.ripple(ut.along, ut.ring), U.uniform1f(q.uTime, (ae - O.born) / 1e3), U.uniform1f(q.uProgress, at), U.uniform1f(q.uAlpha, xe(wt * v.alpha, 0, 1.5)), U.uniform1f(q.uUnderA, pt === "run" ? xn(at) : 1), U.uniform1f(q.uDusk, xe(v.dusk) * xe(ze)), ue && Te(), U.clear(U.COLOR_BUFFER_BIT), U.drawArrays(U.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function Ax(l, i = Cp.from) {
  const s = l.getBoundingClientRect(), r = i === "center" && l.matches('[role="slider"]'), c = { x: r ? s.right - s.height / 2 : s.left + s.width / 2, y: s.top + s.height / 2 };
  let d = 0;
  for (const w of document.querySelectorAll("[data-sweep-above]")) d = Math.max(d, w.getBoundingClientRect().bottom);
  const h = d < c.y ? d : 0, m = i === "top" ? { x: c.x, y: h } : i === "bottom" ? { x: c.x, y: innerHeight } : i === "left" ? { x: 0, y: c.y } : i === "right" ? { x: innerWidth, y: c.y } : c, g = i === "center" && d < c.y ? (c.y - d) / $n.reach : 1 / 0, v = r && l.querySelector('[data-glass-slide="disc"]') || l;
  return { at: m, keep: l.closest("[data-sweep-keep]") ?? l, under: v, span: Math.min(innerWidth, innerHeight, g), above: h, from: i };
}
const Rx = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, Cx = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, _v = { duration: 0.25, gap: 0.01 }, zx = 0.25, Ox = 0.54, _x = 0.6, Nx = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, ls = (l) => `linear-gradient(${l},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, Dx = {
  maskImage: `${ls("to right")},${ls("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${ls("to right")},${ls("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, Nv = { scale: "var(--glass-bend, 1)" }, ud = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Xd = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, Bx = () => /* @__PURE__ */ me.jsxs("svg", { ...Xd, strokeWidth: "2", children: [
  /* @__PURE__ */ me.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ me.jsx("path", { d: "m11 5 7 7-7 7" })
] }), Ux = () => /* @__PURE__ */ me.jsx("svg", { ...Xd, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ me.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), Lx = () => /* @__PURE__ */ me.jsx("svg", { ...Xd, strokeWidth: "2.5", children: /* @__PURE__ */ me.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function kx({
  children: l,
  onAction: i,
  onActionError: s,
  pendingLabel: r,
  successLabel: c,
  errorLabel: d,
  resetAfter: h = 0,
  resetKey: m,
  icon: g,
  sweep: v = !1,
  material: w = "clear",
  size: p = "md",
  tint: x,
  disabled: R = !1,
  className: z = "",
  type: O = "button",
  ...F
}) {
  const G = Rx[p], [B, U] = ye.useState("idle"), [q, L] = ye.useState(!1), [I, le] = ye.useState(!1), [ie, we] = ye.useState(), [Oe, Be] = ye.useState(0), ee = ye.useRef(null), K = ye.useRef(!0), fe = B === "pending" ? r ?? l : B === "success" ? c ?? l : q ? d ?? l : l;
  ye.useEffect(() => {
    const Je = ee.current;
    if (!Je) return;
    const ve = new ResizeObserver(() => we(Je.offsetWidth));
    return ve.observe(Je), () => ve.disconnect();
  }, []), ye.useEffect(() => (K.current = !0, () => {
    K.current = !1;
  }), []), ye.useEffect(() => {
    if (B !== "success" || !h) return;
    const Je = setTimeout(() => U("idle"), h);
    return () => clearTimeout(Je);
  }, [B, h]);
  const oe = ye.useRef(0), V = ye.useRef(m);
  ye.useEffect(() => {
    Object.is(V.current, m) || (V.current = m, oe.current++, U("idle"), L(!1));
  }, [m]);
  const W = (Je) => {
    if (B !== "idle" || R) return;
    const ve = ++oe.current, T = () => K.current && ve === oe.current;
    le(!0), L(!1), U("pending");
    const J = new Promise((ue) => ue(i())), C = () => {
      T() && (U("success"), Be((ue) => ue + 1));
    }, se = (ue) => {
      T() && (U("idle"), L(!0)), s?.(ue);
    }, Se = v === !0 ? {} : v || null;
    if (!Se) return void J.then(C, se);
    const Ae = () => {
      let ue;
      return s2.flushSync(() => {
        C(), ue = Se.change?.();
      }), ue;
    }, Le = Ax(Je, Se.from);
    w === "clear" && (Le.under = null), Mx({ ...Le, colors: Se.colors, look: Se.look, tune: Se.tune, work: J, change: Ae }) ? J.catch(se) : J.then(Ae, se);
  }, te = I ? { "data-glass-in": "" } : {}, de = typeof fe == "string", _e = I ? de ? _v.duration + _v.gap * Math.max(0, Array.from(fe).length - 1) : zx : 0, Pe = Math.max(_e, I ? Ox : 0) + _x;
  return /* @__PURE__ */ me.jsxs(
    "button",
    {
      type: O,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": B,
      "aria-busy": B === "pending",
      "aria-disabled": B !== "idle" || void 0,
      disabled: R,
      onClick: (Je) => W(Je.currentTarget),
      style: { paddingRight: G.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${G.host} ${Cx[w]} ${z}`,
      ...F,
      children: [
        /* @__PURE__ */ me.jsx(qd, { material: w, tint: x, droplet: B === "idle" ? "apart" : "merged", pulse: Oe, pulseHold: Pe }),
        /* @__PURE__ */ me.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: Nx }),
        /* @__PURE__ */ me.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${ud}`, style: { width: ie, ...Dx, ...Nv }, children: [
          /* @__PURE__ */ me.jsx("span", { ref: ee, className: "invisible absolute", children: fe }),
          de ? /* @__PURE__ */ me.jsx("span", { children: Array.from(fe, (Je, ve) => /* @__PURE__ */ me.jsx("span", { ...I ? { "data-glass-letter": "" } : {}, style: { "--glass-c": ve }, children: Je }, ve)) }, B) : /* @__PURE__ */ me.jsx("span", { ...te, children: fe }, B)
        ] }),
        /* @__PURE__ */ me.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${ud}`, style: { width: B === "idle" ? G.apart - G.merged : 0 } }),
        B === "idle" && /* @__PURE__ */ me.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: G.cap } }),
        /* @__PURE__ */ me.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${ud} ${G.drop}`, style: { ...Nv, translate: B === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ me.jsx("span", { className: "flex", ...te, children: B === "pending" ? /* @__PURE__ */ me.jsx(Ux, {}) : B === "success" ? /* @__PURE__ */ me.jsx(Lx, {}) : g ?? /* @__PURE__ */ me.jsx(Bx, {}) }, B) }),
        /* @__PURE__ */ me.jsx("span", { className: "sr-only", children: l }),
        /* @__PURE__ */ me.jsx("span", { role: "status", className: "sr-only", children: B === "pending" ? r ?? "" : B === "success" ? c ?? "" : q ? d ?? "" : "" })
      ]
    }
  );
}
var ws = /* @__PURE__ */ new Set();
function Hx(l) {
  ws.add(l), queueMicrotask(() => {
    ws.delete(l) && l();
  });
}
function qx() {
  for (const l of ws)
    ws.delete(l), l();
}
var Gx = 4, Xx = (l, i) => !!(l.compareDocumentPosition(i) & Gx), jx = (l, i) => Xx(l, i) ? -1 : 1, kp = (l) => l.isTrusted, fs = /* @__PURE__ */ new WeakMap();
function Hp(l) {
  return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(l), "value");
}
function jd(l, i) {
  setTimeout(() => {
    l.defaultPrevented || i();
  });
}
var Yx = /* @__PURE__ */ new Set();
function qp(l) {
  for (let i = l; i; i = i.parentElement)
    if (Yx.has(i))
      return !0;
  return !1;
}
function wd(l, i, s) {
  s?.asUser && !qp(l) ? (Hp(l).set.call(l, i), l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 }))) : l.value !== i && (l.value = i);
}
function od(l, i) {
  fs.get(l)?.forEach((s) => s(i));
}
function Gp(l, i) {
  let s = fs.get(l);
  return s || (s = /* @__PURE__ */ new Set(), fs.set(l, s), Fx(l)), s.add(i), () => {
    s.delete(i), !s.size && (fs.delete(l), Vx(l));
  };
}
var Sd = /* @__PURE__ */ new WeakMap(), rd = /* @__PURE__ */ new WeakMap();
function Fx(l) {
  let i = rd.get(l);
  if (!i || !Object.getOwnPropertyDescriptor(l, "value")) {
    const h = Object.getOwnPropertyDescriptor(l, "value"), m = h ?? Hp(l), g = {
      configurable: !0,
      enumerable: m.enumerable,
      get() {
        return m.get.call(l);
      },
      set(v) {
        m.set.call(l, v), od(l, "write");
      }
    };
    Object.defineProperty(l, "value", g), i = {
      wrapper: g,
      unwrap: () => {
        h ? Object.defineProperty(l, "value", h) : delete l.value;
      }
    }, rd.set(l, i);
  }
  const { wrapper: s, unwrap: r } = i, c = () => od(l, "input"), d = (h) => {
    h.target === l.form && jd(h, () => od(l, "reset"));
  };
  l.addEventListener("input", c), l.ownerDocument.addEventListener("reset", d, !0), Sd.set(l, () => {
    l.removeEventListener("input", c), l.ownerDocument.removeEventListener("reset", d, !0), Object.getOwnPropertyDescriptor(l, "value")?.set === s.set && (r(), rd.delete(l));
  });
}
function Vx(l) {
  Sd.get(l)?.(), Sd.delete(l);
}
function Qx(l, i) {
  return l !== void 0 && i === void 0;
}
var Yd = /* @__PURE__ */ new WeakMap();
function Dv(l) {
  return l ? Yd.get(l)?.internals : void 0;
}
var sd = /* @__PURE__ */ new Map();
function Zx(l) {
  if (typeof document > "u")
    return "";
  if (!sd.has(l)) {
    const i = Object.assign(document.createElement("input"), { type: l });
    i.name = "message", i.required = !0, sd.set(l, i.validationMessage);
  }
  return sd.get(l);
}
var Kx = /* @__PURE__ */ new Set([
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
]), Jx = /* @__PURE__ */ new WeakSet(), Wx = (l) => Array.from(
  l.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (i) => i.form === l && (i.type === "submit" || i.type === "image")
), $x = (l) => l.filter(
  (i) => i instanceof HTMLInputElement && Kx.has(i.type)
);
function Px(l) {
  if (!l)
    return;
  const i = Wx(l);
  if (i) {
    i.disabled || i.click();
    return;
  }
  $x(Array.from(l.elements)).filter((s) => !Jx.has(s)).length <= 1 && l.requestSubmit();
}
function Ix(l, i = ["input", "change"]) {
  !l || qp(l) || queueMicrotask(() => {
    l.isConnected && (i.includes("input") && l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), i.includes("change") && l.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function ew(l) {
  for (let i = l.parentElement; i; i = i.parentElement) {
    if (!(i instanceof HTMLFieldSetElement) || !i.disabled)
      continue;
    if (!i.querySelector(":scope > legend")?.contains(l))
      return !0;
  }
  return !1;
}
var tw = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function nw(l, i) {
  const s = [], r = (d) => {
    d.target === l.form && jd(d, () => {
      i.reset(), i.write();
    });
  };
  l.ownerDocument.addEventListener("reset", r, !0), s.push(
    () => l.ownerDocument.removeEventListener("reset", r, !0)
  );
  const c = () => i.focus();
  return l.addEventListener("focus", c), s.push(() => l.removeEventListener("focus", c)), s.push(Fd(l, i.disabled)), () => s.forEach((d) => d());
}
var Bv = /* @__PURE__ */ new WeakMap();
function Fd(l, i) {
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
    const m = ew(l);
    m !== s && i(s = m);
  }, h = () => {
    c && (typeof MutationObserver < "u" && (r = new MutationObserver(d)), d(), Bv.set(l, d));
  };
  return l.isConnected ? h() : queueMicrotask(h), () => {
    c = !1, r?.disconnect(), Bv.delete(l);
  };
}
var ga = (l) => l.disabled || l.formDisabled, aw = (l, i) => Fd(l, (s) => i.set({ formDisabled: s }));
function lw(l, i) {
  const s = () => {
    const d = i.checked();
    l.checked !== d && (l.checked = d);
    const h = i.indeterminate?.() ?? !1;
    l.indeterminate !== h && (l.indeterminate = h);
  };
  s();
  const r = [
    i.subscribe(s),
    nw(l, { ...i, write: s })
  ], c = (d) => {
    const h = i.control?.();
    !h || Uv(h) || (d.preventDefault(), i.focus(), i.activate?.(d));
  };
  return l.addEventListener("click", c), r.push(() => l.removeEventListener("click", c)), queueMicrotask(() => {
    const d = i.control?.();
    d && !Uv(d) && r.push(rw(d, () => ow(l)));
  }), () => r.forEach((d) => d());
}
function iw(l, i) {
  const s = Yd.get(l);
  return s ? s.bind(l, s.internals, i) : () => {
  };
}
var uw = 0;
function Uv(l) {
  return l instanceof HTMLButtonElement || l instanceof HTMLInputElement || l instanceof HTMLSelectElement || l instanceof HTMLTextAreaElement || l instanceof HTMLMeterElement || l instanceof HTMLOutputElement || l instanceof HTMLProgressElement || Yd.has(l);
}
function ow(l) {
  const i = [], s = l.closest("label");
  return s?.control === l && i.push(s), l.id && l.getRootNode().querySelectorAll(`label[for="${CSS.escape(l.id)}"]`).forEach((c) => {
    c !== s && c.control === l && i.push(c);
  }), i.sort(jx);
}
function rw(l, i, s = l) {
  let r;
  const c = () => {
    const d = l.getAttribute("aria-labelledby");
    if (l.hasAttribute("aria-label") || d !== null && d !== r)
      return;
    const h = i();
    for (const g of h)
      g.id || (g.id = `ui-sdk-label-${++uw}`);
    const m = h.map((g) => g.id).join(" ");
    if (!m) {
      r !== void 0 && l.removeAttribute("aria-labelledby"), r = void 0;
      return;
    }
    r = m, d !== m && l.setAttribute("aria-labelledby", m);
  };
  return queueMicrotask(c), s.addEventListener("focusin", c), () => s.removeEventListener("focusin", c);
}
var Lv = !1;
function sw(l) {
  l();
}
var kv = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), cd = /* @__PURE__ */ new WeakMap();
function Xp(l) {
  if (cd.has(l))
    return cd.get(l);
  let i;
  for (let r = l; r && !i; r = r.defaultView?.frameElement?.ownerDocument)
    i = r.head?.querySelector('meta[property="csp-nonce"]');
  const s = i ? i.nonce || i.getAttribute("nonce") || "" : null;
  return cd.set(l, s), s;
}
function cw(l, i, s) {
  if (!l.head)
    return;
  const r = l.defaultView;
  Xp(l) === "" && r && "adoptedStyleSheets" in l ? dw(l, r, i, s) : fw(l, i, s);
}
var fd = /* @__PURE__ */ new WeakMap();
function fw(l, i, s) {
  const r = l.getElementById(i);
  if (r) {
    if (fd.get(r) === s)
      return;
    r.textContent !== s && (r.textContent = s), fd.set(r, s);
    return;
  }
  const c = l.createElement("style");
  c.id = i;
  const d = Xp(l);
  d && (c.nonce = d), c.textContent = s, fd.set(c, s);
  const h = l.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  h.length ? h[h.length - 1].after(c) : l.head.prepend(c);
}
function dw(l, i, s, r) {
  let c = kv().get(l);
  c || kv().set(l, c = /* @__PURE__ */ new Map());
  let d = c.get(s);
  d || c.set(s, d = { sheet: new i.CSSStyleSheet(), css: "" }), d.css !== r && (d.sheet.replaceSync(r), d.css = r), l.adoptedStyleSheets.includes(d.sheet) || (l.adoptedStyleSheets = [...l.adoptedStyleSheets, d.sheet]);
}
function hw(l) {
  cw(
    l,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function ds(l, i, s, r) {
  return l.addEventListener(i, s, r), () => l.removeEventListener(i, s, r);
}
function mw(l) {
  const i = "nativeEvent" in l ? l.nativeEvent : l;
  return i.isComposing === !0 || i.keyCode === 229;
}
var Ss = /* @__PURE__ */ new WeakSet();
function fi(l, i) {
  return Object.is(l, i) ? !0 : !Array.isArray(l) || !Array.isArray(i) || l.length !== i.length || Ss.has(l) || Ss.has(i) ? !1 : l.every((s, r) => Object.is(s, i[r]));
}
var Hv = (l) => {
  if (typeof l != "object" || l === null)
    return !1;
  const i = Object.getPrototypeOf(l);
  return i === Object.prototype || i === null;
};
function gw(l, i) {
  return Ed(l, i, void 0);
}
function Ed(l, i, s) {
  if (Object.is(l, i))
    return !0;
  const r = Array.isArray(l) && Array.isArray(i);
  if (!r && !(Hv(l) && Hv(i)))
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
      const g = l, v = i;
      if (g.length !== v.length || Ss.has(g) || Ss.has(v))
        return !1;
      for (let w = 0; w < g.length; w++)
        if (!Ed(g[w], v[w], c))
          return !1;
      return !0;
    }
    const d = l, h = i, m = Object.keys(d);
    if (m.length !== Object.keys(h).length)
      return !1;
    for (const g of m)
      if (!(g in h) || !Ed(d[g], h[g], c))
        return !1;
    return !0;
  } finally {
    c.length -= 2;
  }
}
function vw(l, i) {
  let s = l, r = 0, c = 0, d, h, m = !1, g;
  const v = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Map();
  let p;
  const x = {
    get() {
      return g ?? R();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(O, F = !1) {
      if (d && !F && !m) {
        const q = R();
        if (q !== s) {
          const L = { ...q };
          for (const I in O)
            delete L[I];
          x.set(L, !0);
        }
      }
      const G = [];
      for (const q in O)
        fi(s[q], O[q]) || G.push(q);
      if (!G.length)
        return;
      const B = s;
      s = { ...s, ...O };
      const U = G.every((q) => i.includes(q));
      z(G, B, U, F);
    },
    subscribe(O) {
      return v.add(O), () => {
        v.delete(O);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(O) {
      p = O;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(O) {
      d = O;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(O, F) {
      const G = g;
      g = O;
      try {
        return F();
      } finally {
        g = G;
      }
    }
  };
  function R() {
    if (!d || m)
      return s;
    m = !0;
    let O;
    try {
      O = d(s);
    } finally {
      m = !1;
    }
    if (!O)
      return s;
    if (h?.state === s && h.over === O)
      return h.result;
    let F = s;
    for (const G in O)
      if (!fi(s[G], O[G])) {
        F = { ...s, ...O };
        break;
      }
    return h = { state: s, over: O, result: F }, F;
  }
  function z(O, F, G, B) {
    G || r++, B || c++;
    const U = (q) => q(G, B, O);
    v.forEach(U);
    for (const [q, L] of w)
      (!O.length || O.some((I) => !Object.hasOwn(q, I))) && L.forEach(U);
    p?.(O, F, U);
  }
  return ki.set(x, {
    state: () => s,
    renders: () => r,
    writes: () => c,
    touch: () => z([], s, !1, !1),
    skipping: w
  }), x;
}
var ki = /* @__PURE__ */ new WeakMap();
function pw(l, i, s) {
  return yw(ki.get(l).skipping, i, s);
}
function yw(l, i, s) {
  let r = l.get(i);
  return r || l.set(i, r = /* @__PURE__ */ new Set()), r.add(s), () => {
    r.delete(s), !r.size && l.get(i) === r && l.delete(i);
  };
}
var is = (l) => ki.get(l).state(), jp = (l) => ki.get(l).renders(), bw = (l, i) => {
  ki.set(l, ki.get(i));
}, xw = (l) => ki.get(l).touch(), zo = (l) => l.owner, qa = (l) => zo(l).slots[l.slot], zu = (l, i) => ({
  id: l.id,
  key: l.key,
  props: i,
  api: l.api
}), qv = (l, i = l.props) => ({
  el: l.el,
  id: l.id,
  key: l.key,
  props: i,
  store: l.store,
  api: l.api
});
function Yp(l) {
  const { parts: i } = l.owner, s = `${l.slot}:${l.key}`;
  i.has(s) || i.set(s, l), l.leases++;
  let r = !0;
  return () => {
    if (!r || (r = !1, --l.leases))
      return;
    const { owner: c } = l;
    c.released.length || queueMicrotask(() => Fp(c)), c.released.push(l);
  };
}
function ww(l) {
  const { owner: i } = l;
  i.released.length || queueMicrotask(() => Fp(i)), i.released.push(l);
}
function Fp(l) {
  for (const i of l.released) {
    const s = `${i.slot}:${i.key}`;
    !i.leases && l.parts.get(s) === i && l.parts.delete(s);
  }
  l.released = [];
}
function Td(l, i = l.props, s = l.store.get()) {
  const r = qa(l), c = zu(l, i), d = r.attrs?.(s, c), h = r.role, m = typeof h == "function" ? h(s, c) : h, { name: g } = zo(l), v = {
    "data-slot": l.slot === "root" ? g : `${g}-${l.slot}`,
    ...h === void 0 ? void 0 : { role: m },
    ...d
  };
  return h !== void 0 && (v.role = m), Pp(l, v);
}
var Vp = /* @__PURE__ */ new Set([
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
function Sw(l, i) {
  let s;
  for (const r in l)
    l[r] !== void 0 && Vp.has(r) && i(r) && ((s ??= { ...l })[r] = void 0);
  return s ?? l;
}
var Qp = (l) => typeof l == "string" && l.split(/\s+/).every((i) => i.startsWith("ui-sdk-"));
function Gv(l, i = l.props, s = l.store.get()) {
  return qa(l).state?.(s, zu(l, i)) ?? {};
}
function Md(l, i = l.props, s = l.store.get()) {
  return qa(l).present?.(s, zu(l, i)) ?? !0;
}
function Ew(l, i = l.props) {
  return Pp(
    l,
    qa(l).live?.read(l.store.get(), zu(l, i)) ?? {}
  );
}
var Tw = (l) => qa(l).direct?.names, Mw = (l, i = l.props) => qa(l).selects?.selection(l, i) ?? "", Aw = {};
function Zp(l, i, s = l.props) {
  const r = qa(l).selects, c = [
    Yp(l),
    r ? r.subscribe(l, i, s) : pw(l.store, Aw, i)
  ];
  return () => c.forEach((d) => d());
}
function Kp(l) {
  const { on: i, press: s } = qa(l), r = {};
  for (const c in i) {
    const d = i[c];
    r[c] = (h) => {
      h.defaultPrevented || Uw(h) || (zo(l).sleeping?.wake(), d(h, qv(l)));
    };
  }
  return typeof s == "function" && !r.click && (r.click = (c) => {
    c.defaultPrevented || (zo(l).sleeping?.wake(), s(qv(l), c));
  }), r;
}
function Rw(l, i) {
  l.props !== i && (l.props = i, Jp(l));
}
function Jp(l) {
  l.propsListeners?.forEach((i) => i());
}
var Xv = /* @__PURE__ */ new WeakMap();
function Cw(l) {
  const i = qa(l);
  let s = Xv.get(i);
  return s === void 0 && (s = !!i.attrs && "hidden" in i.attrs(l.store.get(), zu(l, l.props)), Xv.set(i, s)), s;
}
function zw(l, i, s = { by: "core" }) {
  const r = l, { parts: c } = r.owner, d = `${l.slot}:${l.key}`;
  !l.el && (c.get(d) ?? r) === r && (c.delete(d), c.set(d, r));
  const h = {};
  l.el = i, r.binding = h;
  const m = [Yp(r)];
  Cw(l) && hw(i.ownerDocument);
  for (const [x, R] of Object.entries(Kp(l)))
    (s.by === "core" || s.attaches !== "all" && !s.attaches.includes(x)) && m.push(ds(i, x, R));
  const g = qa(l);
  g.live && m.push(g.live.attach(l, i)), s.by === "framework" && g.direct && m.push(g.direct.attach(l, i));
  const v = g.asleep?.(i, l);
  v && m.push(v);
  const w = () => {
    const x = g.bind?.(i, l);
    x && m.push(x);
  }, { sleeping: p } = r.owner;
  return p && g.bind ? (p.binds.add(w), m.push(() => p.binds.delete(w))) : w(), g.attrs && typeof MutationObserver < "u" && m.push(_w(r, i)), () => {
    m.forEach((x) => x()), r.binding === h && (l.el = r.binding = void 0, r.own !== void 0 && Rd(r));
  };
}
function Wp(l, i) {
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
var Ad = [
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
], $p = (l) => qa(l).attrs?.(
  l.store.get(),
  zu(l, { ...l.props, id: void 0 })
).id;
function Pp(l, i) {
  const { owner: s } = l;
  if (!s.named?.size || !Ad.some((d) => i[d]))
    return i;
  const r = Ow(s, l.store);
  if (!r.size)
    return i;
  const c = { ...i };
  for (const d of Ad) {
    const h = c[d];
    h && (c[d] = h.split(" ").map((m) => r.get(m) ?? m).join(" "));
  }
  return c;
}
function Ow(l, i) {
  const s = jp(i);
  if (l.aliases?.version === s)
    return l.aliases.map;
  const r = /* @__PURE__ */ new Map();
  for (const c of l.named) {
    const d = $p(c);
    d !== void 0 && d !== c.own && r.set(d, c.own);
  }
  return l.aliases = { version: s, map: r }, r;
}
function _w(l, i) {
  (i.hasAttribute("id") || l.own !== void 0) && Rd(l);
  const s = new MutationObserver(() => Rd(l));
  return s.observe(i, { attributeFilter: ["id"] }), () => s.disconnect();
}
function Rd(l) {
  const { owner: i } = l;
  i.unread || (i.unread = /* @__PURE__ */ new Set(), Hx(() => Nw(i, l.store))), i.unread.add(l);
}
function Nw(l, i) {
  const s = l.unread;
  l.unread = void 0;
  let r = l.renamed === !0;
  l.renamed = void 0;
  for (const c of s)
    r = Ip(c, c.el && Dw(c.el)) || r;
  r && xw(i);
}
var Dw = (l) => l.localName === "form" ? l.getAttribute("id") : l.id;
function Bw(l, i) {
  l.el || typeof i != "string" || !qa(l).attrs || Ip(l, i) && (zo(l).renamed = !0);
}
function Ip(l, i) {
  const s = $p(l), r = i && i !== s ? i : void 0;
  if (r === l.own)
    return !1;
  const { owner: c } = l;
  return l.own = r, c.named ??= /* @__PURE__ */ new Set(), r === void 0 ? c.named.delete(l) : c.named.add(l), c.aliases = void 0, s !== void 0;
}
function Uw(l) {
  return (l.type === "keydown" || l.type === "keyup") && mw(l);
}
var Do = /* @__PURE__ */ new WeakMap(), di, hs = !1;
function Lw(l) {
  l();
}
function kw(l) {
  const i = di, s = { starts: [] };
  di = s;
  let r;
  try {
    r = l();
  } finally {
    di = i;
  }
  return Do.set(r, s), i ? i.starts.push(() => (Cd(r), () => Vd(r))) : !hs && typeof document < "u" && Cd(r), r;
}
function Hw(l) {
  const i = hs;
  hs = !0;
  try {
    return l();
  } finally {
    hs = i;
  }
}
function e1(l) {
  di && di.starts.push(l);
}
function qw(l, i) {
  const s = di, r = { starts: [] };
  di = r;
  try {
    i();
  } finally {
    di = s;
  }
  const c = Do.get(l);
  if (c) {
    c.starts.push(...r.starts);
    for (const d of c.stops ? r.starts : []) {
      const h = d();
      h && c.stops.push(h);
    }
  }
}
function Cd(l) {
  const i = Do.get(l);
  if (!i || i.stops)
    return;
  const s = i.stops = [];
  for (const r of i.starts) {
    const c = r();
    c && s.push(c);
  }
}
function Vd(l) {
  const i = Do.get(l), s = i?.stops;
  s && (i.stops = void 0, s.forEach((r) => r()));
}
function Gw(l) {
  Vd(l), Do.delete(l);
}
var t1 = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), n1 = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach"), Xw = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attached");
function jv(l, i) {
  l?.[t1]?.(i);
}
function Yv(l, i) {
  l?.[n1]?.(i);
}
var jw = (l) => typeof l == "string" && /^[a-z]/.test(l) && !/^(internal|then|toJSON)$/.test(l) && !(l in {});
function Yw() {
  let l;
  const i = /* @__PURE__ */ new Map(), s = (h) => h === "internal" ? void 0 : l?.[h], r = (h) => {
    let m = i.get(h);
    return m || (m = (...g) => {
      const v = s(h);
      if (typeof v == "function")
        return v.apply(l, g);
    }, i.set(h, m), m);
  }, c = (h) => {
    if (!l)
      return jw(h) ? r(h) : void 0;
    const m = s(h);
    return typeof m == "function" ? r(h) : m;
  }, d = (h) => h !== "internal" && !!l && Object.hasOwn(l, h);
  return new Proxy(/* @__PURE__ */ Object.create(null), {
    get(h, m) {
      return m === t1 ? (g) => {
        l = g;
      } : m === Xw ? l !== void 0 : m === n1 ? (g) => {
        l === g && (l = void 0);
      } : c(m);
    },
    has: (h, m) => d(m),
    ownKeys: () => l ? Reflect.ownKeys(l).filter(d) : [],
    getOwnPropertyDescriptor: (h, m) => d(m) ? { value: c(m), enumerable: !0, configurable: !0 } : void 0
  });
}
function Fw(l, i) {
  let s = l.options().controller, r = !1;
  e1(() => (r = !0, jv(s, i), () => {
    r = !1, Yv(s, i);
  })), l.onOptions(({ controller: c }) => {
    c !== s && (Yv(s, i), s = c, r && jv(c, i));
  });
}
var zd = /* @__PURE__ */ new WeakMap();
function Vw(l, i) {
  let s = zd.get(l);
  s || zd.set(l, s = []), s.push(i);
}
function Qw(l, i, s) {
  Vw(l.store, {
    from: "options",
    keys: i,
    derive: s
  });
}
function Zw(l, i, s, r) {
  const c = zd.get(l);
  if (!c)
    return s;
  let d = s ?? {};
  for (const h of c) {
    if (!s && h.from === "state")
      continue;
    const m = { ...r, ...d }, g = h.from === "state" ? l.view(m, () => h.derive(m)) : h.derive(d, r, i);
    d = { ...d };
    for (const v of h.keys)
      g && v in g ? d[v] = g[v] : h.from === "state" && (d[v] = m[v]);
  }
  return s || Object.keys(d).length ? d : void 0;
}
var Kw = /* @__PURE__ */ new Set([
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
]), ri;
function a1(l, i) {
  if (ri === "agent")
    return ri;
  if (Kw.has(l))
    return "programmatic";
  if (i) {
    const s = i();
    return s === "programmatic" && ri ? ri : s;
  }
  return ri ?? "programmatic";
}
function As(l, i) {
  const s = ri;
  ri = l;
  try {
    return i();
  } finally {
    ri = s;
  }
}
function Jw(l, i, s = !0) {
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
var ms = {}, Eo = /* @__PURE__ */ new Set(), Ww = /* @__PURE__ */ new WeakMap();
function $w(l, i, s) {
  let r, c;
  const d = () => {
    r?.(), r = void 0, c && Eo.delete(c), c = void 0;
  };
  e1(() => {
    if (ms.add)
      r = ms.add(l, i, s);
    else if (typeof document < "u" && (Eo.add(c = new WeakRef(l)), Ww.set(
      l,
      () => r = ms.add?.(l, i, s)
    ), Eo.size % 1e3 === 0))
      for (const h of Eo)
        h.deref() || Eo.delete(h);
    return d;
  });
}
function Rs(l) {
  const i = l.slots((h) => h), s = l.name, r = l.label ?? s, c = (h) => {
    let m = h;
    const g = h.id, v = vw(
      { ...l.state(m), ...l.sync?.(m) },
      l.live ?? []
    ), w = [], p = [], x = Object.create(
      i
    ), R = /* @__PURE__ */ new Set();
    function z(ee) {
      R.has(ee) || (R.add(ee), Object.assign(x, ee.slots), ie(), ee.extend?.(I));
    }
    const O = {
      name: s,
      label: r,
      slots: x,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: F } = O;
    function G(ee = {}) {
      return ee.id ?? (ee.value == null ? "" : String(ee.value));
    }
    let B;
    function U(ee, K = {}, fe = !1) {
      const oe = G(K), V = `${ee}:${oe}`;
      let W = F.get(V);
      if (!W)
        F.set(
          V,
          W = {
            slot: ee,
            key: oe,
            id: g,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return I;
            },
            store: v,
            props: K,
            el: void 0,
            owner: O,
            leases: 0
          }
        ), fe && ww(W);
      else if (fe)
        return W;
      return W.props = K, Jp(W), W;
    }
    function q(ee, K) {
      if (K === void 0) {
        for (const oe of F.values())
          if (oe.slot === ee && oe.el?.isConnected)
            return oe.el;
        return;
      }
      const fe = F.get(`${ee}:${K}`)?.el;
      return fe?.isConnected ? fe : void 0;
    }
    const L = {
      id: g,
      label: r,
      store: v,
      options: () => m,
      onOptions: (ee) => p.push(ee),
      onDestroy: (ee) => w.push(ee),
      parts: () => F.values(),
      element: q,
      props: (ee, K = "") => {
        const fe = B?.[ee];
        return fe && G(fe) === K ? fe : F.get(`${ee}:${K}`)?.props;
      }
    };
    let I;
    function le() {
      I = l.api(L), Fw(L, I);
    }
    function ie() {
      const { sleeping: ee } = O;
      if (ee) {
        O.sleeping = void 0, qw(Be, le);
        for (const K of [...ee.binds])
          K();
      }
    }
    l.asleep?.(m) ? O.sleeping = { wake: ie, binds: /* @__PURE__ */ new Set() } : le();
    let we = !1;
    const Oe = (ee, K) => Zw(v, ee, l.sync?.(ee), K), Be = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: s,
      id: g,
      get: v.get,
      subscribe: v.subscribe,
      get api() {
        return ie(), I;
      },
      part: U,
      use: z,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(ee) {
        const K = Oe({ ...ee, id: g }, v.get()), fe = v.get();
        for (const oe in K)
          if (!fi(fe[oe], K[oe]))
            return { ...fe, ...K };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view(ee, K, fe) {
        const oe = B;
        B = fe;
        try {
          return v.view(ee, K);
        } finally {
          B = oe;
        }
      },
      setOptions(ee) {
        const K = is(v);
        m = ee.id === g ? ee : { ...ee, id: g }, O.sleeping && !l.asleep(m) && ie();
        const oe = Oe(m, K);
        let V;
        {
          for (const te of p)
            V = te(m, oe) ?? V;
          const W = is(v) === K ? oe : Oe(m, is(v));
          W && As(V, () => v.set(W, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (ee) => l.state({ ...ee, id: g }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow(ee) {
        let K, fe;
        const oe = (V = is(v), W) => {
          if (W)
            return Oe({ ...W, id: g }, V);
          if (we)
            return fe;
          const te = ee();
          return (K?.options !== te || K.state !== V) && (K = { options: te, state: V }, fe = Oe({ ...te, id: g }, V)), fe;
        };
        return v.follow(oe), oe;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        we || (we = !0, Gw(Be), Lw(() => w.forEach((ee) => ee())));
      }
    };
    return bw(Be, v), $w(Be, F, l), Be;
  }, d = (h) => kw(() => c(h));
  return Object.defineProperty(d, "name", { value: s }), Object.assign(d, {
    options: l.options,
    slots: i
  });
}
var Fv = /* @__PURE__ */ new WeakMap();
function l1(l) {
  let i = Fv.get(l);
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
    }, Fv.set(l, i);
  }
  return i;
}
var gs = (l) => jp(l);
function Pw(l) {
  return {
    "data-checked": l === !0 ? "" : void 0,
    "data-unchecked": l === !1 ? "" : void 0,
    "data-indeterminate": l === "indeterminate" ? "" : void 0
  };
}
var Qd = "pointer", Od = !1, Vv = !1, Oo = "mouse", _d = !1, Iw = () => _d = !1, Es = null, eS = () => Es = null;
function i1(l) {
  l.key !== "Enter" && l.key !== " " || (Es = l.target, setTimeout(eS));
}
function tS(l) {
  i1(l);
  const i = l.metaKey || l.ctrlKey || l.altKey || /^(Meta|Control|Alt|Shift)$/.test(l.key);
  (l.key === "Tab" || !i) && (Qd = "keyboard");
}
function Qv(l) {
  if (Qd = "pointer", !("pointerType" in l)) {
    _d || (Oo = "touch");
    return;
  }
  _d = !0, setTimeout(Iw);
  const i = l.pointerType;
  Oo = o1(l) ? "virtual" : i === "touch" || i === "pen" ? i : "mouse";
}
function u1() {
  Od || typeof document > "u" || (Od = !0, document.addEventListener("keydown", tS, !0), document.addEventListener("keyup", i1, !0), document.addEventListener("pointerdown", Qv, !0), document.addEventListener("touchstart", Qv, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (l) => {
    l.target;
  }));
}
function nS() {
  Od || Vv || (Vv = !0, queueMicrotask(u1));
}
function o1(l) {
  return l.type === "pointermove" ? !1 : l.width === 0 && l.height === 0 && l.pressure === 0 ? !0 : l.pointerType === "mouse" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0;
}
function aS(l) {
  return l.detail > 0 ? Oo : !!Es && Es.contains(l.target) ? "keyboard" : "virtual";
}
var Zv = () => Qd === "keyboard" ? "keyboard" : Oo;
function lS(l) {
  if (u1(), !l)
    return Zv();
  if (!kp(l))
    return "programmatic";
  if (l.type.startsWith("key"))
    return "keyboard";
  if (l.type.startsWith("touch"))
    return "touch";
  if (l.type === "click")
    return aS(l);
  const i = l.pointerType;
  return i === "mouse" || i === "touch" || i === "pen" ? o1(l) ? "virtual" : i : "button" in l ? Oo : Zv();
}
var vs = /* @__PURE__ */ new WeakMap();
function Kv(l, i) {
  vs.get(l)?.();
  const s = l.getAnimations?.({ subtree: !0 }).filter(Jv), r = s?.every((h) => Nd(h) !== l);
  if (l.setAttribute("data-starting-style", ""), s && r)
    for (const h of l.getAnimations({ subtree: !0 }))
      Jv(h) && !s.some((m) => iS(h, m)) && h.finish();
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
var Jv = (l) => "transitionProperty" in l, Nd = (l) => l.effect?.target, iS = (l, i) => Nd(l) === Nd(i) && l.transitionProperty === i.transitionProperty;
function Wv(l) {
  return l.split(",").map((i) => {
    const s = parseFloat(i) || 0;
    return i.trim().endsWith("ms") ? s / 1e3 : s;
  });
}
function uS(l) {
  return Math.max(
    $v(getComputedStyle(l)),
    $v(getComputedStyle(l, "::backdrop"))
  );
}
function $v(l) {
  const i = (s, r, c = "1") => {
    const d = Wv(s), h = Wv(r), m = c.split(",").map((g) => g.trim() === "infinite" ? 1 : parseFloat(g) || 1);
    return d.map(
      (g, v) => (g * (m[v % m.length] ?? 1) + (h[v % h.length] ?? 0)) * 1e3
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
function oS(l) {
  let i = 0;
  for (const s of l) {
    const r = s.effect?.getComputedTiming(), c = Number(r?.endTime);
    !r || !Number.isFinite(c) || (i = Math.max(i, c - (Number(r.localTime) || 0)));
  }
  return i;
}
function rS(l, i) {
  let s = !1;
  const r = l.getAnimations({ subtree: !0 }), c = () => {
    s || (s = !0, clearTimeout(d), i());
  }, d = r.length ? setTimeout(c, Math.max(uS(l), oS(r)) + 50) : void 0;
  return r.length ? Promise.allSettled(r.map((h) => h.finished)).then(
    c
  ) : sw(c), () => {
    s = !0, clearTimeout(d);
  };
}
function sS(l, i) {
  vs.get(l)?.(), l.removeAttribute("data-starting-style"), l.setAttribute("data-ending-style", "");
  const s = l.hasAttribute("inert");
  l.setAttribute("inert", "");
  const r = l.ownerDocument?.defaultView?.MutationObserver;
  let c = !1;
  const d = r && new r(() => c = !0);
  d?.observe(l, { attributeFilter: ["inert"] });
  let h = 0;
  const m = () => {
    cancelAnimationFrame(h), vs.delete(l), l.removeAttribute("data-ending-style"), c ||= !!d?.takeRecords().length, d?.disconnect(), c || l.toggleAttribute("inert", s);
  };
  let g = !1;
  const v = rS(l, () => {
    if (!g)
      return m(), i();
    vs.set(l, m), h = requestAnimationFrame(() => {
      h = requestAnimationFrame(m);
    }), i();
  });
  return g = !0, () => {
    v(), m();
  };
}
var cS = (l) => `${l[0].toUpperCase()}${l.slice(1)}`, fS = (l, i) => `on${cS(l)}${i}`;
function dS(l, i) {
  const { store: s, options: r } = l, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.onOptions((m, g) => {
    if (!g)
      return;
    let v;
    for (const [w, p] of c)
      w in g && (fi(g[w], p.value) && (v = p.source), c.delete(w));
    return v;
  }), (m, g, v) => {
    if (h.has(m) && fi(h.get(m), g))
      return !1;
    const w = (d.get(m) ?? 0) + 1;
    d.set(m, w);
    const p = s.get()[m];
    if (fi(p, g))
      return !1;
    const { reason: x, event: R } = v, z = Jw(
      v,
      v.source ?? i(x, R)
    );
    z.source;
    const O = r(), F = O[m] !== void 0, G = h.has(m), B = h.get(m);
    h.set(m, g);
    try {
      As(z.source, () => {
        const U = fS(m, "Change"), q = O[U];
        if (typeof q == "function") {
          const I = Lv && !!R?.defaultPrevented;
          q(g, z);
        }
        const L = d.get(m) !== w;
        !z.canceled && !F && !L && s.set({ [m]: g });
      });
    } finally {
      G ? h.set(m, B) : h.delete(m);
    }
    return z.canceled ? !1 : (ms.change?.(l.id, m, g, z, p), F && c.set(m, { value: g, source: z.source }), !0);
  };
}
function hS(l, i, s, r) {
  r.source ?? a1(r.reason);
}
var mS = (l, i) => a1(l, i && (() => lS(i)));
function Zd() {
  return nS(), mS;
}
function r1(l, i = Zd()) {
  return dS(l, i);
}
var gS = "Loading", vS = 1e3, pS = /* @__PURE__ */ new WeakSet(), yS = (l) => !!l && typeof l.then == "function" && !pS.has(l), bS = /* @__PURE__ */ Symbol("canceled action");
function xS(l, i, s) {
  const r = (h) => {
    s.failed(h);
  }, c = () => As(i, s.done);
  let d;
  try {
    d = l({ source: i });
  } catch (h) {
    return r(h);
  }
  if (d !== bS) {
    if (!yS(d))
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
function wS(l, i) {
  const s = () => {
    const h = l.options().pendingAnnouncement ?? gS;
    import("./announce-aYsFyrIR.mjs").then(
      ({ announce: m }) => c && m(h),
      () => {
      }
    );
  };
  let r, c = !1;
  const d = l.store.subscribe(() => {
    const h = i();
    h !== c && (c = h, clearTimeout(r), h && (r = setTimeout(s, vS)));
  });
  l.onDestroy(() => {
    c = !1, clearTimeout(r), d();
  });
}
function SS(l) {
  return {
    read: l,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(i, s) {
      const r = `live:${i.id}`, c = () => Iv(s, Ew(i), r);
      c();
      const d = Zp(i, c);
      return () => {
        d(), Iv(s, {}, r);
      };
    }
  };
}
var Pv = /* @__PURE__ */ new WeakMap(), dd = /* @__PURE__ */ new WeakMap();
function Iv(l, i, s = "render") {
  ES(l, i, s, !1);
}
function ES(l, i, s, r) {
  TS(l, i, s, r);
}
function TS(l, i, s, r) {
  const c = Pv.get(l) ?? {}, d = c[s] ?? /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = i.style === void 0 ? [] : CS(i.style);
  for (const [x, R] of m)
    h.set(`style:${x}`, R);
  for (const [x, R] of Object.entries(i))
    R !== void 0 && x !== "style" && h.set(x, R);
  const g = h.has("id") || d.has("id") ? l.getAttribute("id") : null, v = AS(g, c, s);
  v && h.delete("id");
  const w = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
  for (const x of /* @__PURE__ */ new Set([...h.keys(), ...d.keys()])) {
    if (!Vp.has(x))
      continue;
    const R = l.getAttribute(x);
    p.set(x, R), !(R === null || R === h.get(x) || x === "aria-labelledby" && Qp(R)) && (Object.values(c).some((z) => z.get(x) === R) || w.add(x));
  }
  for (const x of w)
    h.delete(x);
  for (const x of d.keys())
    if (!(h.has(x) || w.has(x) || x === "id" && v)) {
      if (x.startsWith("style:")) {
        l.style.removeProperty(x.slice(6));
        continue;
      }
      {
        l.removeAttribute(x), ep(l, s, x, null);
        continue;
      }
    }
  for (const [x, R] of m)
    l.style.getPropertyValue(x) !== R && l.style.setProperty(x, R);
  for (const [x, R] of Object.entries(i)) {
    if (R === void 0 || !h.has(x))
      continue;
    const z = x === "id" ? g : p.has(x) ? p.get(x) : l.getAttribute(x);
    z !== (d.get(x) ?? null) && ep(l, s, x, z), z !== R && (x === "value" && RS(l) && l.value !== R && (l.value = R), l.setAttribute(x, R));
  }
  c[s] = h, Pv.set(l, c);
}
function ep(l, i, s, r) {
  const c = r == null || s === "id" ? void 0 : Ad.includes(s) ? MS(r) : r;
  if (c === void 0)
    return void dd.get(l)?.[i]?.delete(s);
  let d = dd.get(l);
  d || dd.set(l, d = {}), (d[i] ??= /* @__PURE__ */ new Map()).set(s, c);
}
var MS = (l) => l.split(/\s+/).filter((i) => i && !i.startsWith("ui-sdk-")).join(" ") || void 0;
function AS(l, i, s) {
  return l === null || l === i[s]?.get("id") ? !1 : !l.startsWith("ui-sdk-") || Object.values(i).some((r) => r.get("id") === l);
}
var RS = (l) => l.localName === "textarea" || l.localName === "input" && l.type !== "file";
function CS(l) {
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
function Kd(l) {
  return l.tagName === "BUTTON" ? "button" : l.matches("a[href]") ? "link" : "other";
}
function zS(l) {
  return {
    role: (i, s) => l(i, s) === "other" ? "button" : void 0,
    roles: ["button"]
  };
}
function OS(l, i) {
  const s = l === "button", r = l === "unknown", c = s || r, d = i.disabled && !i.focusable, m = d && !c ? "-1" : l === "other" ? "0" : void 0;
  return {
    type: c ? i.type : void 0,
    disabled: c && d ? "" : void 0,
    "aria-disabled": i.disabled && (r || !(s && d)) ? "true" : void 0,
    tabindex: i.tabindex ?? m
  };
}
function s1(l, i) {
  kp(l) ? As("keyboard", () => i.click()) : i.click();
}
function _S(l, i) {
  l.target !== i || Kd(i) !== "other" || (l.key === "Enter" ? (l.preventDefault(), l.repeat || s1(l, i)) : l.key === " " && l.preventDefault());
}
function NS(l, i) {
  l.target === i && l.key === " " && Kd(i) === "other" && s1(l, i);
}
function DS(l) {
  const i = l;
  return !!(i?.isDefaultPrevented?.() ?? i?.defaultPrevented);
}
function c1(...l) {
  const i = {};
  for (const s of l)
    for (const r in s) {
      const c = s[r];
      if (c === void 0)
        continue;
      const d = i[r];
      d === void 0 ? i[r] = c : r === "className" && d ? i.className = `${d} ${c}` : r === "style" && d ? i.style = BS(d, c) : r === "ref" && d ? i.ref = US(d, c) : /^on[A-Z]/.test(r) && typeof d == "function" && typeof c == "function" ? i[r] = (...h) => {
        c(...h), DS(h[0]) || d(...h);
      } : i[r] = c;
    }
  return i;
}
function BS(l, i) {
  if (typeof l != "function" && typeof i != "function")
    return { ...l, ...i };
  const s = (r, c) => typeof r == "function" ? r(c) : r;
  return (r) => ({
    ...s(l, r),
    ...s(i, r)
  });
}
var tp = /* @__PURE__ */ new WeakMap();
function hd(l, i) {
  if (typeof l == "function")
    return l(i);
  l && (l.current = i);
}
function US(l, i) {
  if (!l || !i)
    return l ?? i;
  let s = tp.get(l);
  s || tp.set(l, s = /* @__PURE__ */ new WeakMap());
  let r = s.get(i);
  return r || (r = (c) => {
    const d = [hd(l, c), hd(i, c)];
    return () => d.forEach(
      (h, m) => typeof h == "function" ? h() : hd(m ? i : l, null)
    );
  }, s.set(i, r)), r;
}
function Jd(l) {
  let i = l, s = i;
  for (; s?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    i = s._init(s._payload), s = i;
  return i;
}
function Wd(l, i, s, r = {}) {
  if (typeof i.className == "function" && (i = { ...i, className: i.className(r) }), typeof i.style == "function" && (i = { ...i, style: i.style(r) }), typeof i.children == "function" && (i = { ...i, children: i.children(r) }), typeof s == "function")
    return s(i, r);
  const c = Jd(s);
  return c ? ye.cloneElement(
    c,
    c1(i, c.props)
  ) : ye.createElement(l, i);
}
var f1 = (l, i = "") => Object.fromEntries(
  l.split(" ").map((s) => [s.toLowerCase(), i + s])
), d1 = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ f1(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, LS = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), us = /* @__PURE__ */ new Map();
function kS(l) {
  let i = us.get(l);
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
  return us.size >= 500 && us.clear(), us.set(l, i), i;
}
var h1 = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ f1(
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
), m1 = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(h1)
};
function HS(l) {
  const i = {};
  for (const s in l) {
    const r = l[s];
    r !== void 0 && (i[d1[s] ?? s] = LS.has(s) ? !0 : s === "style" ? kS(r) : r);
  }
  return i;
}
function Cs(l, i) {
  const s = `ui-sdk-${ye.useId()}`, r = (z = {}) => Hw(
    () => l({
      ...i,
      ...z,
      controller: void 0,
      id: s
    })
  ), [c, d] = ye.useState(() => r());
  ye.useLayoutEffect(() => Cd(c), [c]);
  const h = { ...i, id: s }, m = XS(i), g = c.get(), v = $d(m, () => c.preview(h)), w = v && {
    options: h,
    outers: m,
    base: g,
    state: v,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  ye.useLayoutEffect(() => {
    qS(c, h, w, m);
  });
  const p = ye.useRef({ mounted: 0, destroyed: !1 });
  ye.useEffect(() => {
    const z = p.current;
    return z.mounted++, Mo.delete(c), np?.unregister(z), z.destroyed && (z.destroyed = !1, d(r(VS(l, c, i)))), () => {
      z.mounted--, queueMicrotask(() => {
        if (z.mounted || z.destroyed)
          return;
        Vd(c);
        const O = () => {
          z.destroyed = !0, c.destroy();
        };
        Id.has(c) ? eh(c) ? FS(c, O) : O() : np?.register(z, c, z);
      });
    };
  }, [c]), ye.useEffect(() => qx());
  const x = ye.useMemo(() => ({
    primitive: l,
    instance: c,
    get state() {
      return Pd(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return c.api;
    }
  }), [c]);
  if (!w)
    return x;
  const R = jS(x, {});
  return _o.set(R, w), R;
}
var _o = /* @__PURE__ */ new WeakMap(), ps;
function qS(l, i, s, r) {
  s && (s.handed = !0);
  const c = ps;
  ps = s;
  try {
    $d(r, () => l.setOptions(i));
  } finally {
    ps = c;
  }
}
var g1 = /* @__PURE__ */ new WeakMap();
function GS(l, i) {
  return g1.set(i, l), i;
}
function XS(l) {
  let i;
  for (const s in l) {
    const r = g1.get(l[s]);
    r && (i ??= []).push(r);
  }
  return i;
}
function $d(l, i) {
  if (!l)
    return i();
  let s = i;
  for (const r of l) {
    const c = s;
    s = () => No(r, c);
  }
  return s();
}
function jS(l, i) {
  const s = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(l),
    ...Object.getOwnPropertyDescriptors(i),
    state: { get: () => Pd(s), enumerable: !0 }
  }), r = _o.get(l);
  return r && _o.set(s, r), s;
}
function YS(l, i, s, r = {}) {
  const c = l.instance.part(i, s);
  return No(
    l,
    (d) => v1(c, c.props, r, d)
  );
}
function Pd(l) {
  const { instance: i } = l, s = i.get(), r = _o.get(l);
  return !r || r.handed ? s : (r.base !== s && (r.base = s, r.state = $d(
    r.outers,
    () => i.preview(r.options)
  )), r.state ?? s);
}
function No(l, i, s) {
  const r = Pd(l);
  return r === l.instance.get() && !s ? i(r) : l.instance.view(r, () => i(r), s);
}
var Id = /* @__PURE__ */ new WeakMap(), eh = (l) => !!Id.get(l)?.isConnected, np = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (l) => l.destroy()
), Mo = /* @__PURE__ */ new Map(), md;
function FS(l, i) {
  Mo.set(l, i), md ??= setInterval(() => {
    for (const [s, r] of Mo)
      eh(s) || (Mo.delete(s), r());
    Mo.size || (clearInterval(md), md = void 0);
  }, 1e3);
}
function VS(l, i, s) {
  const r = l1(l).options, c = i.get(), d = {};
  for (const h in c) {
    const m = `default${h[0].toUpperCase()}${h.slice(1)}`;
    m in r && s[h] === void 0 && (d[m] = c[h]);
  }
  return d;
}
var ap = /* @__PURE__ */ new WeakMap();
function QS(l) {
  let i = ap.get(l);
  if (i)
    return i;
  const s = Wp(l, m1);
  let r = !1;
  return i = (c) => {
    if (r = !c, c)
      return s(c);
    queueMicrotask(() => {
      r && s(null);
    });
  }, ap.set(l, i), i;
}
function v1(l, i, s, r) {
  Bw(l, s.id);
  const c = {};
  for (const [h, m] of Object.entries(Kp(l))) {
    const g = h1[h];
    g && (c[g] = (v) => {
      m(v.nativeEvent), v.nativeEvent.defaultPrevented && !v.isDefaultPrevented() && v.preventDefault();
    });
  }
  const d = Sw(
    Td(l, i, r),
    (h) => s[d1[h] ?? h] != null
  );
  return c1(c, s, HS(d), {
    id: s.id,
    ref: QS(l)
  });
}
function ZS(l, i, s = []) {
  const r = Object.keys(l);
  return r.length === Object.keys(i).length && r.every((c) => l[c] === i[c] || s.includes(c));
}
var gd = /* @__PURE__ */ new WeakMap();
function KS(l, i) {
  for (const s in { ...l, ...i })
    if (!(typeof l[s] == "function" && typeof i[s] == "function") && !fi(l[s], i[s]))
      return !0;
  return !1;
}
function JS(l, i, s, r) {
  const { instance: c } = l, [, d] = ye.useReducer((R) => R + 1, 0), h = c.part(i, s, !0), m = No(
    l,
    (R) => ({
      handle: l,
      around: r,
      props: s,
      snapshot: Gv(h, s, R),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: Td(h, s, R),
      present: Md(h, s, R),
      version: gs(c)
    }),
    r
  ), g = new Proxy(m.snapshot, {
    get(R, z) {
      return typeof z == "string" && m.read.add(z), R[z];
    }
  }), v = ye.useRef(m), w = _o.get(l);
  w && !w.handed && w.pending.add(v);
  const p = ye.useCallback(
    (R, z = !1) => {
      const O = v.current;
      No(
        O.handle,
        (G) => {
          if (O.read.size) {
            const U = Gv(
              h,
              O.props,
              G
            );
            for (const q of O.read)
              if (!gw(U[q], O.snapshot[q]))
                return O.snapshot = U, !0;
          }
          const B = Md(h, O.props, G);
          return B !== O.present ? !0 : gs(c) === O.version && !z ? !1 : (O.version = gs(c), B && !ZS(
            Td(h, O.props, G),
            O.attrs,
            R ? void 0 : Tw(h)
          ));
        },
        O.around
      ) && d();
    },
    [c, h]
  );
  ye.useLayoutEffect(() => {
    const R = h.props !== s && KS(h.props, s);
    Rw(h, s), w?.pending.delete(v), h.el && !eh(c) && Id.set(c, h.el), v.current = m, p(!0), R && gd.get(c)?.forEach((z) => z());
  });
  const x = Mw(h, s);
  return ye.useLayoutEffect(() => {
    const R = () => p(!0, !0);
    let z = gd.get(c);
    z || gd.set(c, z = /* @__PURE__ */ new Set()), z.add(R);
    const O = Zp(
      h,
      () => {
        ps?.pending.has(v) || p(!1);
      },
      v.current.props
    );
    return () => {
      z.delete(R), O();
    };
  }, [h, x, p]), g;
}
var vd = (l) => typeof l == "object" ? l.kind : l, lp = (l, i) => {
  if (typeof l != "object")
    return;
  const [s, r = i] = l.from.split(".");
  return { slot: s, prop: r };
}, os = (l) => l.replace(/(^|-)(\w)/g, (i, s, r) => r.toUpperCase());
function pd(l, i) {
  const s = {}, r = {};
  for (const c in l)
    (c in i ? s : r)[c] = l[c];
  return [s, r];
}
var ip = /* @__PURE__ */ new WeakMap();
function th(l) {
  let i = ip.get(l);
  return i || ip.set(
    l,
    i = {
      context: ye.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), i;
}
function WS({
  handle: l,
  children: i
}) {
  const { context: s } = th(l.primitive), r = ye.useMemo(() => ({ handle: l, around: {} }), [l]);
  return /* @__PURE__ */ me.jsx(s.Provider, { value: r, children: i });
}
function Cu(l, i, s, r = {}, c = "div") {
  const d = typeof l == "function" ? l : l.primitive, { context: h, provides: m, keyed: g } = th(d), v = ye.useContext(h), w = typeof l == "function" ? v?.handle : l;
  if (!w)
    throw new Error(
      `The ${d.name} ${i} part must be used inside its root.`
    );
  const { render: p, ...x } = r, R = ye.useMemo(
    () => ({ handle: w, around: {} }),
    [w]
  ), z = v?.handle === w ? v : R, O = g.has(i) ? { ...s, value: s.id } : s, F = m.has(i) ? {
    handle: w,
    around: { ...z.around, [i]: O },
    shown: { ...z.shown, [i]: s }
  } : z, G = JS(
    w,
    i,
    s,
    F.shown
  ), B = w.instance.part(i, s, !0);
  ye.useLayoutEffect(() => () => Wp(B, m1)(null), [B]);
  const U = No(
    w,
    (L) => {
      if (!Md(B, s, L))
        return;
      const I = Jd(p), le = ye.isValidElement(I) ? I.props.id : void 0, ie = le === void 0 ? x : { ...x, id: le };
      return v1(B, s, ie, L);
    },
    F.shown
  ), q = U ? Wd(c, U, p, G) : null;
  return F === v ? q : /* @__PURE__ */ me.jsx(h.Provider, { value: F, children: q });
}
function p1(l, i) {
  const s = l1(l), { context: r, provides: c, keyed: d } = th(l);
  for (const [v, w] of Object.entries(s.slots))
    for (const p in w) {
      const x = lp(w[p], p);
      x && c.add(x.slot), vd(w[p]) === "key" && d.add(v);
    }
  const h = os(l.name ?? ""), m = {};
  function g(v) {
    const [w, p] = pd(v, s.options), x = Cs(
      l,
      w
    );
    return i.root ? Cu(
      x,
      "root",
      ...pd(p, s.slots.root ?? {}),
      i.root
    ) : /* @__PURE__ */ me.jsx(WS, { handle: x, children: v.children });
  }
  g.displayName = h, m.Root = g;
  for (const [v, w] of Object.entries(i)) {
    if (v === "root")
      continue;
    const p = s.slots[v] ?? {}, x = Object.keys(p).filter((O) => vd(p[O]) === "id"), R = Object.keys(p).find((O) => vd(p[O]) === "key"), z = (O) => {
      const [F, G] = pd(O, p);
      O.id !== void 0 && (G.id = O.id);
      for (const U of x) {
        const q = ye.useId();
        F[U] ??= q;
      }
      const B = ye.useContext(r);
      R && (F.id ??= B?.handle.api?.internal.keyOf(F[R]));
      for (const U in p) {
        const q = p[U], L = lp(q, U);
        if (!L || F[U] !== void 0)
          continue;
        const I = B?.around[L.slot];
        if (!I && q.required)
          throw new Error(
            `<${z.displayName}> must be used inside <${h}${os(L.slot)}>.`
          );
        F[U] = I?.[L.prop];
      }
      return Cu(
        l,
        v,
        F,
        G,
        w
      );
    };
    z.displayName = h + os(v), m[os(v)] = z;
  }
  return m;
}
var $S = ye.createContext(null), PS = () => () => {
}, IS = () => 0;
function y1(l) {
  return eE(ye.useContext($S));
}
function eE(l, i) {
  const s = l ? () => gs(l.instance) : IS;
  return ye.useSyncExternalStore(
    l ? l.instance.subscribe : PS,
    s,
    s
  ), l ? {
    name: l.name,
    disabled: l.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (r) => {
      const c = r["aria-labelledby"], d = YS(
        l,
        "control",
        { id: r.id, describedBy: r["aria-describedby"] },
        {
          ...r,
          id: void 0,
          "aria-labelledby": Qp(c) ? void 0 : c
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
function tE(l, i) {
  const s = Jd(i), r = ye.isValidElement(s) ? s.props["aria-describedby"] : void 0;
  if (r === void 0 || !ye.isValidElement(s))
    return [l, s];
  const c = ye.cloneElement(s, {
    "aria-describedby": void 0
  });
  return [{ ...l, "aria-describedby": r }, c];
}
function b1(l, i, s, r) {
  return !l && !r ? s : (c, d) => {
    const [h, m] = l ? tE(c, s) : [c, s];
    return ye.createElement(
      ye.Fragment,
      null,
      Wd(i, l ? l.props(h) : h, m, d),
      r
    );
  };
}
var Dd = /* @__PURE__ */ new WeakMap(), nE = (l) => {
  const i = l.value ?? l.defaultValue ?? "";
  return { value: i, filled: i !== "" };
}, aE = (l) => l.value === void 0 ? {} : { value: l.value, filled: l.value !== "" };
function lE({
  store: l,
  options: i,
  element: s
}, r, c) {
  const d = () => s(c), h = () => i().value !== void 0;
  let m = !1;
  const g = (x) => l.set({ value: x, filled: x !== "" });
  function v(x, R, z) {
    if (!r("value", x, { reason: R, event: z }))
      return !1;
    h() || g(x);
    const O = d();
    return !O || O.value === x || (m = !0, wd(O, x, { asUser: !0 }), m = !1), !0;
  }
  function w(x, R) {
    if (m)
      return;
    const z = l.get().value, O = x.value;
    if (O === z)
      return;
    if (r("value", O, { reason: "input-change", event: R })) {
      h() || g(O);
      return;
    }
    if (R.isComposing)
      return;
    const F = O.length - z.length, G = Math.max(0, (x.selectionStart ?? O.length) - F);
    x.value = z, x.setSelectionRange?.(G, G);
  }
  const p = {
    getValue: () => l.get().value,
    setValue: (x, {
      reason: R = "imperative",
      event: z
    } = {}) => v(x, R, z),
    clear: ({
      reason: x = "imperative",
      event: R
    } = {}) => v("", x, R),
    focus: () => d()?.focus(),
    internal: {
      clearPress: (x) => v("", "clear-press", x),
      bind(x) {
        Dd.set(x, p), h() || (x.value === "" && x.defaultValue === "" && wd(x, l.get().value), g(x.value));
        const R = [
          // Typing goes through `change` below, and resets through the reset listener.
          Gp(x, (z) => {
            z === "write" && !h() && g(x.value);
          }),
          // Bound on the element, so it runs before frameworks hear the event at their root.
          ds(x, "input", (z) => w(x, z)),
          // Browsers differ on whether an `input` follows the end of a composition.
          ds(x, "compositionend", (z) => w(x, z)),
          // A reset puts the default back, unless the change is canceled. The
          // browser restores the element's own default, which React moves with
          // a controlled input's value, so `defaultValue` wins when it's set.
          ds(
            x.ownerDocument,
            "reset",
            (z) => {
              z.target === x.form && jd(z, () => {
                const O = i().defaultValue ?? x.value, F = (G) => {
                  x.value !== G && (x.value = G);
                };
                if (O === l.get().value) {
                  F(O);
                  return;
                }
                r("value", O, { reason: "reset" }) ? h() || (F(O), g(O)) : F(l.get().value);
              });
            },
            { capture: !0 }
          )
        ];
        return () => {
          Dd.delete(x), R.forEach((z) => z());
        };
      }
    }
  };
  return p;
}
function iE(l, i, s) {
  const r = l?.target;
  if (!(r instanceof Element) || !i || !s)
    return;
  const c = r.closest(
    "button, a[href], input, textarea, select, label, [tabindex]"
  );
  c && i.contains(c) || s.focus();
}
function uE() {
  return Yw();
}
function oE(l, i) {
  return {
    filled: l.filled,
    disabled: !!i.disabled,
    readOnly: !!i.readOnly,
    required: !!i.required
  };
}
function rE(l, i) {
  return {
    "data-filled": l.filled ? "" : void 0,
    "data-disabled": i.disabled ? "" : void 0,
    "data-readonly": i.readOnly ? "" : void 0,
    "data-required": i.required ? "" : void 0
  };
}
var sE = /* @__PURE__ */ Rs({
  name: "input",
  options: {
    value: "string",
    defaultValue: "string",
    onValueChange: "callback",
    controller: "value"
  },
  state: (l) => nE(l),
  live: ["value"],
  sync: aE,
  api: (l) => lE(l, r1(l), "root"),
  slots: (l) => ({
    root: l({
      props: { disabled: "boolean", readOnly: "boolean", required: "boolean" },
      state: (i, { props: s }) => oE(i, s),
      attrs: (i, { props: s }) => rE(i, s),
      bind: (i, { api: s }) => s.internal.bind(i)
    })
  }),
  agent: { actions: ["setValue", "clear"] }
}), cE = sE, fE = 'input:not([type="hidden"]), textarea';
function up(l) {
  return {
    "data-filled": l.filled ? "" : void 0,
    "data-disabled": l.disabled ? "" : void 0,
    "data-readonly": l.readOnly ? "" : void 0
  };
}
var dE = /* @__PURE__ */ Rs({
  // Its parts are `input-group` and `input-clear`.
  name: "input",
  state: (l) => ({
    filled: !1,
    disabled: !1,
    readOnly: !1
  }),
  api: ({ store: l, element: i }) => {
    Zd();
    const s = () => i("group")?.querySelector(fE) ?? void 0;
    return {
      control: s,
      // Empties the field the way typing would, then returns focus to it.
      clear(r) {
        const c = s();
        if (!c || l.get().disabled || l.get().readOnly)
          return;
        const d = Dd.get(c);
        d ? d.internal.clearPress(r) : wd(c, "", { asUser: !0 }), c.focus();
      },
      internal: {
        // Sets the state the group shows, like the docs' attribute tables do without a field.
        update: (r) => l.set(r)
      }
    };
  },
  slots: (l) => ({
    group: l({
      state: (i) => i,
      attrs: (i) => up(i),
      // Presses on the group's own text and icons focus the field, like a label would.
      press: ({ api: i, el: s }, r) => iE(r, s, i.control()),
      bind: (i, { store: s, api: r }) => {
        let c, d = !1, h = [], m = !0;
        const g = () => {
          c && s.set({
            filled: c.value !== "",
            disabled: c.disabled || d,
            readOnly: c.readOnly
          });
        }, v = () => {
          if (!m)
            return;
          const p = r.control();
          if (p === c || (h.forEach((R) => R()), h = [], c = p, !c))
            return;
          const x = new MutationObserver(g);
          x.observe(c, { attributeFilter: ["disabled", "readonly"] }), h = [
            Gp(c, g),
            Fd(c, (R) => {
              d = R, g();
            }),
            () => x.disconnect()
          ], g();
        };
        queueMicrotask(v);
        const w = new MutationObserver(v);
        return w.observe(i, { childList: !0, subtree: !0 }), () => {
          m = !1, w.disconnect(), h.forEach((p) => p());
        };
      }
    }),
    // Shown while the field has text it can clear.
    clear: l({
      present: (i) => i.filled && !i.disabled && !i.readOnly,
      state: (i) => i,
      attrs: (i) => ({ type: "button", ...up(i) }),
      press: ({ api: i }, s) => i.clear(s)
    })
  }),
  // The Input inside is the component an agent reads and clears.
  agent: { shown: () => !1 }
}), x1 = dE, hE = () => {
};
function mE(l, i) {
  return {
    disabled: l.disabled || i?.disabled,
    readOnly: l.readOnly,
    required: l.required
  };
}
function gE(l, i, s, r) {
  return {
    name: i?.name,
    ...l,
    value: s,
    defaultValue: r,
    onChange: l.onChange ?? (s === void 0 ? void 0 : hE)
  };
}
function vE({
  value: l,
  defaultValue: i,
  onValueChange: s,
  controller: r,
  debug: c,
  render: d,
  ...h
}) {
  const m = y1(), g = Cs(cE, {
    value: l,
    defaultValue: i,
    onValueChange: s,
    controller: r,
    debug: c
  }), v = {
    ...gE(h, m, l, i),
    render: b1(m, "input", d)
  };
  return Cu(g, "root", mE(h, m), v, "input");
}
var pE = p1(x1, { clear: "button" });
function yE({
  debug: l,
  ...i
}) {
  return Cu(Cs(x1, { debug: l }), "group", {}, i, "div");
}
pE.Clear;
const bE = {
  sm: { h: 32, pad: 12, text: "text-[16px] sm:text-[13px]", icon: "[&_svg]:size-3.5" },
  md: { h: 40, pad: 16, text: "text-[16px] sm:text-sm", icon: "[&_svg]:size-4" },
  lg: { h: 48, pad: 18, text: "text-[16px]", icon: "[&_svg]:size-[18px]" }
}, xE = 1.25, wE = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/70 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-neutral-900/70 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, op = "ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", yd = { x: [0, -2, 2, -2, 2, 0], ms: 200, ease: "cubic-bezier(.42,0,1,1)" }, SE = () => typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
function EE(l) {
  const i = document.timeline.currentTime;
  return i !== null && (l.startTime = i), l;
}
const TE = () => /* @__PURE__ */ me.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.25, strokeLinecap: "round", "aria-hidden": !0, children: /* @__PURE__ */ me.jsx("path", { d: "M7 7l10 10M17 7 7 17" }) });
function ME({
  size: l = "md",
  start: i,
  end: s,
  clearable: r = !0,
  clearLabel: c = "Clear",
  shake: d = !0,
  material: h = "clear",
  tint: m = 0.6,
  blur: g = 0,
  optics: v,
  className: w = "",
  inputClassName: p = "",
  controller: x,
  value: R,
  defaultValue: z,
  onValueChange: O,
  disabled: F,
  readOnly: G,
  ...B
}) {
  const U = bE[l], [q] = ye.useState(uE), L = x ?? q, [I, le] = ye.useState(() => (z ?? "") !== ""), we = r && (R !== void 0 ? R !== "" : I) && !F && !G, Oe = (K) => {
    L.clear({ reason: "clear-press", event: K.nativeEvent }), L.focus();
  }, Be = ye.useRef(null);
  ye.useEffect(() => {
    const K = Be.current, fe = K?.querySelector("input"), oe = K?.closest('[data-slot="field"]') ?? K;
    if (!oe || !fe || !d) return;
    let V;
    const W = () => {
      SE() || V?.playState === "running" && Number(V.currentTime ?? 0) < 60 || (V?.cancel(), V = EE(
        oe.animate(
          yd.x.map((_e) => ({ transform: `translateX(${_e}px)`, easing: yd.ease })),
          { duration: yd.ms }
        )
      ));
    };
    let te = fe.getAttribute("aria-invalid") === "true";
    const de = new MutationObserver(() => {
      const _e = fe.getAttribute("aria-invalid") === "true";
      _e && !te && W(), te = _e;
    });
    return de.observe(fe, { attributes: !0, attributeFilter: ["aria-invalid"] }), fe.addEventListener("invalid", W), () => {
      de.disconnect(), fe.removeEventListener("invalid", W), V?.cancel();
    };
  }, [d]);
  const ee = /(^|\s)!?(w-|max-w-full)/.test(w) ? "" : "w-72 max-w-full";
  return /* @__PURE__ */ me.jsxs(
    yE,
    {
      ref: Be,
      "data-glass-host": "",
      style: { height: U.h, paddingLeft: U.pad, paddingRight: U.pad },
      className: `group/glass relative inline-flex shrink-0 cursor-text items-center gap-2 rounded-full has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-40 ${U.text} ${U.icon} ${ee} ${wE[h]} ${w}`,
      children: [
        /* @__PURE__ */ me.jsx(qd, { material: h, tint: m, blur: g, swell: !1, droplet: r ? we ? "apart" : "merged" : "none", optics: v }),
        i && /* @__PURE__ */ me.jsx("span", { className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none", children: i }),
        /* @__PURE__ */ me.jsx(
          vE,
          {
            controller: L,
            value: R,
            defaultValue: z,
            disabled: F,
            readOnly: G,
            onValueChange: (K, fe) => {
              O?.(K, fe), queueMicrotask(() => le(L.getValue() !== ""));
            },
            className: `h-full min-w-0 flex-1 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${p}`,
            ...B
          }
        ),
        s && /* @__PURE__ */ me.jsx("span", { className: "flex shrink-0 items-center whitespace-nowrap opacity-60 select-none", children: s }),
        r && /* @__PURE__ */ me.jsxs(me.Fragment, { children: [
          /* @__PURE__ */ me.jsx("span", { "aria-hidden": !0, className: `-ml-2 shrink-0 transition-[width] duration-300 ${op}`, style: { width: we ? U.h * xE - U.pad / 2 : 0 } }),
          /* @__PURE__ */ me.jsx(
            "button",
            {
              type: "button",
              "data-glass-drop": "",
              "aria-label": c,
              "aria-hidden": !we || void 0,
              tabIndex: we ? 0 : -1,
              onClick: Oe,
              style: { width: U.h, height: U.h },
              className: `absolute top-1/2 -translate-y-1/2 ${h === "clear" ? "-right-px" : "right-0"} grid cursor-pointer place-items-center rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] ${we ? "" : "pointer-events-none"}`,
              children: /* @__PURE__ */ me.jsx(
                "span",
                {
                  "aria-hidden": !0,
                  className: `grid place-items-center transition-[opacity,scale,filter] ${op} ${we ? "scale-100 opacity-70 blur-none delay-150 duration-300" : "scale-[.4] opacity-0 blur-[6px] duration-150 motion-reduce:scale-100 motion-reduce:blur-none"}`,
                  children: /* @__PURE__ */ me.jsx(TE, {})
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function AE(l) {
  const { store: i, options: s } = l, r = Zd(), c = (d, h, m) => {
    fi(i.get()[d], h) || (i.set({ [d]: h }), hS(l, d, h, { reason: "action", source: m }));
  };
  return wS(l, () => i.get().pending), {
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
        c("error", void 0, g), xS(h, g, {
          pending: (v) => c("pending", v, g),
          done: () => {
          },
          failed: (v) => c("error", v, g)
        });
      }
    }
  };
}
var RE = AE, CE = /* @__PURE__ */ Rs({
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
  api: (l) => RE(l),
  slots: (l) => ({
    root: l({
      ...zS((i) => i.element),
      focus: "tab-stop",
      state: (i) => ({
        disabled: ga(i),
        pending: i.pending,
        error: i.error
      }),
      attrs: (i) => ({
        ...OS(i.element, {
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
        keydown: (i, { el: s }) => _S(i, s),
        keyup: (i, { el: s }) => NS(i, s)
      },
      bind(i, { store: s }) {
        return s.set({ element: Kd(i) }), aw(i, s);
      }
    })
  })
}), zE = CE;
function OE({
  disabled: l,
  focusableWhenDisabled: i,
  type: s,
  pendingAnnouncement: r,
  debug: c,
  onClick: d,
  render: h,
  ...m
}) {
  const g = Cs(zE, {
    disabled: l,
    focusableWhenDisabled: i,
    type: s,
    pendingAnnouncement: r,
    debug: c
  }), v = (w) => {
    g.api.internal.press(
      w.nativeEvent,
      (p) => d?.(w, p)
    ), w.nativeEvent.defaultPrevented && !w.isDefaultPrevented() && w.preventDefault();
  };
  return Cu(
    g,
    "root",
    {},
    {
      ...m,
      render: (w, p) => Wd("button", { ...w, onClick: v }, h, p)
    },
    "button"
  );
}
const _E = {
  sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
  xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, NE = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
};
function hi({
  children: l,
  material: i = "clear",
  size: s = "md",
  icon: r,
  iconPosition: c = "end",
  tint: d,
  pull: h = !0,
  asChild: m = !1,
  tempo: g,
  className: v = "",
  type: w = "button",
  ...p
}) {
  const x = m ? `${ye.Children.only(l).props.className ?? ""} ${v}` : v, z = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(x) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${_E[s]} ${NE[i]}`, O = (F) => /* @__PURE__ */ me.jsxs(me.Fragment, { children: [
    /* @__PURE__ */ me.jsx(qd, { material: i, tint: d, pull: h }),
    r && c === "start" && /* @__PURE__ */ me.jsx(cs, { children: r }),
    /* @__PURE__ */ me.jsx(cs, { children: F }),
    r && c === "end" && /* @__PURE__ */ me.jsx(cs, { children: r })
  ] });
  if (m) {
    const F = ye.Children.only(l);
    return ye.cloneElement(
      F,
      { ...p, "data-glass-host": "", "data-glass-tempo": g, className: `${z} ${F.props.className ?? ""} ${v}` },
      O(F.props.children)
    );
  }
  return /* @__PURE__ */ me.jsx(OE, { "data-glass-host": "", "data-glass-tempo": g, type: w, className: `${z} ${v}`, ...p, children: O(l) });
}
function rp(l) {
  if (l !== null)
    return l === "indeterminate" ? "indeterminate" : l !== "false";
}
function DE(l) {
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
function BE(l) {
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
function UE({
  store: l,
  element: i,
  options: s
}, r, c) {
  const d = () => {
    const v = i("root");
    return Dv(v) ? v : i("input");
  }, h = () => {
    const v = i("root");
    return Dv(v)?.form ?? i("input")?.form ?? c?.owner()?.formOwner();
  };
  function m(v, w) {
    const p = c?.owner();
    return c && p ? c.write(p, v, w) : r("checked", v, w);
  }
  function g(v, { reason: w = "imperative", event: p } = {}) {
    const x = l.get();
    if (ga(x) || x.readOnly)
      return !1;
    const R = m(v, { reason: w, event: p });
    return R && w !== "restore" && Ix(d()), R;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => l.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (v, w) => g(v, w),
    // An indeterminate checkbox becomes checked.
    toggle(v = {}) {
      return g(l.get().checked !== !0, v);
    },
    focus: () => i("root")?.focus(),
    form: h,
    internal: {
      // The state a form restores after a reload, as `String(checked)` saved
      // it. The browser restores a disabled or read-only control too, as a native one.
      restore(v) {
        m(v === "indeterminate" ? "indeterminate" : v === "true", {
          reason: "restore"
        });
      },
      reset() {
        c?.owner() || Qx(s().checked, s().defaultChecked) || r("checked", l.get().initial, { reason: "reset" });
      },
      setFormDisabled(v) {
        l.set({ formDisabled: v });
      },
      root: () => i("root")
    }
  };
}
var sp = (l) => l instanceof HTMLButtonElement, LE = (l) => ({
  checked: l.checked === !0,
  disabled: ga(l),
  readOnly: l.readOnly,
  required: l.required
}), w1 = (l) => ({
  ...Pw(l.checked),
  "data-disabled": ga(l) ? "" : void 0,
  "data-readonly": l.readOnly ? "" : void 0,
  "data-required": l.required ? "" : void 0
});
function kE(l, i, s) {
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
        ...w1(r)
      }),
      press: ({ api: r }, c) => {
        c?.preventDefault(), r.toggle({ reason: "press", event: c });
      },
      on: {
        keydown: (r, { api: c, el: d }) => {
          r.key === "Enter" ? (r.preventDefault(), r.repeat || Px(c.form())) : r.key === " " && !sp(d) && r.preventDefault();
        },
        keyup: (r, { api: c, el: d }) => {
          r.key === " " && !sp(d) && c.toggle({ reason: "press", event: r });
        }
      },
      bind: (r, { api: c, store: d }) => iw(r, {
        value: () => d.get().checked === !0 && d.get().name !== void 0 ? d.get().value : null,
        state: () => String(d.get().checked),
        restore: c.internal.restore,
        valueMissing: () => d.get().required && d.get().checked !== !0,
        message: () => Zx("checkbox"),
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
        style: tw
      }),
      bind: (r, { api: c, store: d }) => lw(r, {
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
function nh(l) {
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
function HE(l) {
  const i = nh(l);
  return i ? {
    ...i,
    required: !!l.required,
    value: l.value ?? "on"
  } : BE(l);
}
function qE(l) {
  const { store: i, element: s, options: r } = l, c = r1(l), d = () => r().group?.(), h = () => !!r().parent, m = UE(
    l,
    c,
    {
      owner: d,
      write(p, x, R) {
        const { reason: z, event: O } = R, F = {
          reason: z === "press" ? "item-press" : z,
          event: O
        };
        return (h() ? p.setAll(
          x === !0 && !p.allEnabledChecked(),
          F
        ) : p.setChild(i.get().value, x === !0, F)) ? (c(
          "checked",
          h() ? p.parentChecked() : p.checked(i.get().value),
          R
        ), !0) : !1;
      }
    }
  );
  let g = !1;
  const v = (p, x) => x === !1 && p !== !1 && !!s("indicator");
  Qw(
    l,
    ["exiting"],
    (p, x) => "checked" in p && p.checked !== x.checked ? { exiting: v(x.checked, p.checked) } : void 0
  );
  let w = i.get().checked;
  return i.subscribe(() => {
    const { checked: p } = i.get();
    if (p === w)
      return;
    const x = w;
    w = p, g = !0, i.set({ exiting: v(x, p) });
  }), {
    ...m,
    isChanged: () => g,
    internal: {
      ...m.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(p) {
        const x = d();
        if (!x)
          return () => {
          };
        const R = () => {
          const { name: q, disabled: L, readOnly: I, form: le } = nh(r());
          i.set({
            checked: h() ? x.parentChecked() : x.checked(i.get().value),
            controls: h() && x.childIds() || void 0,
            name: q,
            disabled: L,
            readOnly: I,
            form: le
          });
        }, z = x.subscribe(R);
        if (R(), h())
          return z;
        const O = () => x.register(i.get().value, p, () => ga(i.get()));
        let F = O(), { value: G } = i.get(), B = ga(i.get());
        const U = i.subscribe(() => {
          const q = i.get();
          q.value !== G ? (G = q.value, F(), F = O()) : ga(q) !== B && x.internal.refreshChildren(), B = ga(q);
        });
        return () => {
          z(), U(), F();
        };
      },
      finishExit() {
        i.set({ exiting: !1 });
      }
    }
  };
}
var GE = qE, cp = (l) => ({
  ...LE(l),
  indeterminate: l.checked === "indeterminate"
}), XE = /* @__PURE__ */ Rs({
  name: "checkbox",
  options: {
    checked: rp,
    defaultChecked: rp,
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
    const i = nh(l);
    return {
      ...DE(i ? { ...l, ...i } : l),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: HE,
  api: GE,
  slots: (l) => {
    const { root: i, input: s } = kE("checkbox", l, cp);
    return {
      root: l({
        ...i,
        // A parent checkbox points at the checkboxes it controls.
        live: SS((r) => ({ "aria-controls": r.controls })),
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
        state: cp,
        attrs: (r) => w1(r),
        bind(r, { api: c, store: d, props: h }) {
          let m, g = d.get().checked !== !1;
          g && c.isChanged() && (m = Kv(r));
          const v = d.subscribe(() => {
            const { checked: w, exiting: p } = d.get();
            r.toggleAttribute("data-checked", w === !0), r.toggleAttribute("data-unchecked", w === !1), r.toggleAttribute(
              "data-indeterminate",
              w === "indeterminate"
            ), w !== !1 !== g && (g = w !== !1, m?.(), m = void 0, g ? m = Kv(r) : (p || h.keepMounted) && (m = sS(r, () => {
              m = void 0, c.internal.finishExit();
            })));
          });
          return () => {
            v(), m?.();
          };
        }
      })
    };
  },
  agent: { actions: ["setChecked"] }
}), S1 = XE, E1 = p1(S1, { root: "button", indicator: "span" }), jE = ye.createContext(null);
function YE() {
  return Cu(S1, "input", {}, {}, "input");
}
function FE({
  disabled: l,
  name: i,
  render: s,
  ...r
}) {
  const c = ye.useContext(jE), d = y1(), h = c ? null : d;
  return /* @__PURE__ */ me.jsx(
    E1.Root,
    {
      ...r,
      disabled: l || h?.disabled,
      name: i ?? h?.name,
      group: c ? GS(c, () => c.api) : void 0,
      render: b1(h, "button", s, /* @__PURE__ */ me.jsx(YE, {}))
    }
  );
}
E1.Indicator;
function fp(l, i, s, r, c, d) {
  const h = Math.max(0, Math.min(d, r / 2, c / 2));
  l.beginPath(), l.roundRect(i, s, Math.max(r, 0), Math.max(c, 0), h);
}
function VE(l, i) {
  return {
    ...l,
    refraction: l.refraction * i,
    restRefraction: l.restRefraction * i,
    bevelWidth: l.bevelWidth * i,
    shadowSoftness: l.shadowSoftness * i,
    shadowOffset: l.shadowOffset * i
  };
}
function dp(l, i, s, r, c) {
  const d = l.x - i;
  if (r > 0.9995) {
    const m = l.v + s * d, g = Math.exp(-s * c);
    l.x = i + (d + m * c) * g, l.v = (l.v - s * m * c) * g;
  } else {
    const m = s * Math.sqrt(1 - r * r), g = (l.v + r * s * d) / m, v = Math.exp(-r * s * c), w = Math.cos(m * c), p = Math.sin(m * c), x = (d * w + g * p) * v;
    l.x = i + x, l.v = v * m * (g * w - d * p) - r * s * x;
  }
  const h = Math.abs(l.x - i) < 5e-4 * Math.max(1, Math.abs(i)) && Math.abs(l.v) < 5e-3;
  return h && (l.x = i, l.v = 0), !h;
}
const hp = { omega: 16, zeta: 0.6 }, ka = (l, i, s) => l + (i - l) * s, T1 = (l) => Math.max(0, Math.min(1, l)), M1 = {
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
function QE(l, i, s, r, c = M1) {
  const d = Math.max(-0.12, Math.min(1.15, l)), h = T1(l), m = ka(i.w / 2, s.w / 2, d), g = ka(i.h / 2, s.h / 2, d), v = r * (1 - h), w = 1 - v;
  return {
    hx: m,
    hy: g,
    radius: Math.min(ka(i.h / 2, c.cornerRadius, h), Math.min(m, g) - 1),
    bevel: Math.max(ka(i.h * 0.42, c.bevelWidth, h), 2),
    refract: ka(c.restRefraction, c.refraction, h) * ka(0.06, 1, w),
    mag: c.magnification * h,
    disp: c.dispersion * w,
    blurCenter: ka(c.blurCenter, c.frostBlur, v),
    blurEdge: ka(c.blurEdge, c.frostBlur, v),
    frost: v,
    rim: c.rimIntensity * ka(0.04, 1, w),
    caustic: c.causticStrength * w,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: c.innerShading * w,
    topRefl: c.topReflection * w,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: c.shadowOpacity * ka(0.55, 1, h) * w,
    shadowSoftness: c.shadowSoftness * ka(0.6, 1, h),
    shadowOffset: c.shadowOffset * ka(0.5, 1, h)
  };
}
function ZE(l) {
  const i = ye.useRef(null), s = ye.useRef(l);
  s.current = l;
  const r = ye.useRef(null);
  ye.useEffect(() => {
    const h = i.current;
    if (!h) return;
    let m = !1;
    return import("./runtime-Cs3pHGkk.mjs").then(({ getGlassRuntime: g }) => g()).then((g) => g.createView(h, () => s.current)).then((g) => {
      m ? g.dispose() : r.current = g;
    }).catch((g) => console.warn("Liquid glass renderer unavailable", g)), () => {
      m = !0, r.current?.dispose(), r.current = null;
    };
  }, []), ye.useEffect(() => {
    r.current?.invalidate();
  });
  const c = ye.useCallback(() => r.current?.invalidate(), []), d = ye.useCallback(() => r.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: i, invalidate: c, stats: d };
}
function KE(l, i) {
  const [s, r] = ye.useState(l);
  return ye.useEffect(() => r(l), [l]), [s, (d) => {
    r(d), i?.(d);
  }];
}
const JE = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", WE = { sm: 18, md: 22, lg: 28 }, Ma = 100, Ui = { x: 40, top: 40, bottom: 120 }, Eu = 1.2, $E = 0.55;
function PE({
  box: l,
  radius: i,
  on: s,
  pressed: r,
  swell: c,
  color: d,
  drawMark: h
}) {
  const m = l / Ma, g = ye.useRef({ fill: { x: s ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), v = { width: (Ma + Ui.x * 2) * m, height: (Ma + Ui.top + Ui.bottom) * m }, { canvasRef: w } = ZE({
    ...v,
    unit: m,
    cursorLight: !0,
    step(x, R) {
      const z = g.current;
      if (R)
        return z.fill = { x: s ? 1 : 0, v: 0 }, z.press = { x: r() ? 1 : 0, v: 0 }, !1;
      const O = dp(z.fill, s ? 1 : 0, 18, 1, x), F = dp(z.press, r() ? 1 : 0, hp.omega, hp.zeta, x);
      return O || F;
    },
    draw(x, R, z) {
      const O = g.current, F = Ui.x * m, G = Ui.top * m, B = i / Ma * l;
      fp(x, F, G, l, l, B), x.fillStyle = z.well, x.fill();
      const U = T1(O.fill.x);
      U > 0 && (x.save(), x.globalAlpha = U, fp(x, F, G, l, l, B), x.fillStyle = d ?? z.accent, x.fill(), h(x, U, F + l / 2, G + l / 2, l, z), x.restore());
      const q = VE(M1, Ma * Eu * c / 120), L = { ...q, restRefraction: q.refraction * $E, cornerRadius: i * Eu * c }, I = QE(O.press.x, { w: Ma * Eu, h: Ma * Eu }, { w: Ma * Eu * c, h: Ma * Eu * c }, 0, L);
      return I.radius = i * (I.hy / (Ma / 2)), { ...I, x: Ui.x + Ma / 2, y: Ui.top + Ma / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ me.jsx(
    "canvas",
    {
      ref: w,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * m, top: -40 * m, ...v }
    }
  );
}
function IE({
  checked: l = !0,
  onChange: i,
  label: s = "Remember this device",
  description: r,
  theme: c,
  color: d,
  shape: h = "rounded",
  size: m = "md",
  disabled: g = !1,
  name: v,
  swell: w = 1.18
}) {
  const p = ye.useId(), [x, R] = KE(l, i), z = WE[m], O = ye.useRef(!1), F = PE({
    box: z,
    radius: h === "circle" ? Ma / 2 : 30,
    on: x,
    pressed: () => O.current,
    swell: w,
    color: d,
    drawMark(G, B, U, q, L) {
      if (B <= 0.02) return;
      const I = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([we, Oe]) => [U + we * L, q + Oe * L]), le = Math.hypot(I[1][0] - I[0][0], I[1][1] - I[0][1]), ie = Math.hypot(I[2][0] - I[1][0], I[2][1] - I[1][1]);
      G.save(), G.strokeStyle = "#ffffff", G.lineWidth = L * 0.13, G.lineCap = "round", G.lineJoin = "round", G.setLineDash([le + ie, le + ie]), G.lineDashOffset = (le + ie) * (1 - B), G.beginPath(), G.moveTo(I[0][0], I[0][1]), G.lineTo(I[1][0], I[1][1]), G.lineTo(I[2][0], I[2][1]), G.stroke(), G.restore();
    }
  });
  return /* @__PURE__ */ me.jsxs("div", { "data-theme": c, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ me.jsx(
      FE,
      {
        id: p,
        checked: x,
        onCheckedChange: (G) => R(G === !0),
        disabled: g,
        name: v,
        onPointerDown: () => O.current = !0,
        onPointerUp: () => O.current = !1,
        onPointerLeave: () => O.current = !1,
        onPointerCancel: () => O.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${JE}`,
        style: { width: z, height: z, borderRadius: h === "circle" ? z / 2 : z * 0.3 },
        children: F
      }
    ),
    s && /* @__PURE__ */ me.jsxs("label", { htmlFor: p, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: z }, children: [
      /* @__PURE__ */ me.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: s }),
      r && /* @__PURE__ */ me.jsx("span", { className: "text-[12px] text-neutral-500", children: r })
    ] })
  ] });
}
const mp = document.getElementById("glass-hero-actions");
function e3() {
  const l = document.getElementById("about"), i = l?.querySelector("h2");
  l?.scrollIntoView({ behavior: "instant", block: "start" }), i?.focus({ preventScroll: !0 });
}
function t3() {
  return /* @__PURE__ */ me.jsx("div", { className: "portal-entry", children: /* @__PURE__ */ me.jsx(kx, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
  }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: e3 }, children: "Explore the portfolio" }) });
}
mp && Nl.createRoot(mp).render(/* @__PURE__ */ me.jsx(t3, {}));
const Bd = document.getElementById("glass-contact-topic");
function n3() {
  const [l, i] = ye.useState(!1);
  return ye.useEffect(() => {
    const s = Bd?.closest("form"), r = () => i(!1);
    return s?.addEventListener("reset", r), () => s?.removeEventListener("reset", r);
  }, []), /* @__PURE__ */ me.jsx(IE, { checked: l, onChange: i, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
Bd && Nl.createRoot(Bd).render(/* @__PURE__ */ me.jsx(n3, {}));
document.querySelectorAll("[data-glass-controls]").forEach((l) => {
  const i = l.closest("[data-carousel]")?.getAttribute("aria-label") || "music";
  Nl.createRoot(l).render(
    /* @__PURE__ */ me.jsxs(me.Fragment, { children: [
      /* @__PURE__ */ me.jsx(hi, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "previous", "aria-label": `Previous item in ${i}`, children: "‹" }),
      /* @__PURE__ */ me.jsx(hi, { material: "tinted", size: "md", className: "music-glass-button", "data-action": "next", "aria-label": `Next item in ${i}`, children: "›" }),
      /* @__PURE__ */ me.jsx(hi, { material: "tinted", size: "md", className: "music-glass-button music-pause-button", "data-action": "toggle", "aria-label": `Pause ${i} rotation`, children: "Pause" })
    ] })
  );
});
const gp = document.getElementById("primaryNav");
if (gp) {
  const l = [["#about", "About"], ["#current-work", "AI work"], ["#experience", "Work history"], ["#contact", "Contact"]];
  Nl.createRoot(gp).render(l.map(([i, s]) => /* @__PURE__ */ me.jsx(hi, { asChild: !0, size: "sm", material: "tinted", className: "glass-nav-link", children: /* @__PURE__ */ me.jsx("a", { href: i, className: "nav-link", children: s }) }, i)));
}
for (const l of [
  { root: "glass-contact-name", id: "contactName", name: "name", type: "text", autoComplete: "name", label: "name" },
  { root: "glass-contact-email", id: "contactEmail", name: "email", type: "email", autoComplete: "email", label: "email" }
]) {
  const i = document.getElementById(l.root);
  i && Nl.createRoot(i).render(/* @__PURE__ */ me.jsx(ME, { id: l.id, name: l.name, type: l.type, autoComplete: l.autoComplete, required: !0, clearLabel: `Clear ${l.label}`, material: "tinted", className: "glass-form-input", inputClassName: "glass-form-native" }));
}
const vp = document.getElementById("glass-contact-submit");
vp && Nl.createRoot(vp).render(/* @__PURE__ */ me.jsx(hi, { type: "submit", material: "tinted", className: "glass-submit", children: "Send Message" }));
const pp = document.getElementById("glass-credential");
pp && Nl.createRoot(pp).render(/* @__PURE__ */ me.jsx(hi, { asChild: !0, material: "tinted", size: "sm", className: "glass-credential", children: /* @__PURE__ */ me.jsx("a", { href: "https://learn.microsoft.com/en-us/users/utkarshkumarrajput-4148/credentials/certification/azure-administrator?tab=credentials-tab", children: "View Microsoft credential ↗" }) }));
const yp = document.getElementById("glass-theme");
yp && Nl.createRoot(yp).render(/* @__PURE__ */ me.jsx(hi, { id: "themeToggle", material: "tinted", className: "theme-toggle glass-theme-control", "aria-label": "Toggle dark/light mode", children: /* @__PURE__ */ me.jsx("span", { "aria-hidden": "true", children: "◐" }) }));
const bp = document.getElementById("glass-scroll-top");
bp && (Nl.createRoot(bp).render(/* @__PURE__ */ me.jsx(hi, { id: "scrollTopBtn", material: "tinted", className: "scroll-top-btn glass-top-control", "aria-label": "Scroll to Top", children: "↑" })), requestAnimationFrame(() => window.dispatchEvent(new Event("glass-controls-ready"))));
export {
  ed as H,
  cl as L,
  Wa as s
};
