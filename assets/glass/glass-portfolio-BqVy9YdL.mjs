var pf = { exports: {} }, lo = {};
var ig;
function Cp() {
  if (ig) return lo;
  ig = 1;
  var u = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(s, f, h) {
    var g = null;
    if (h !== void 0 && (g = "" + h), f.key !== void 0 && (g = "" + f.key), "key" in f) {
      h = {};
      for (var b in f)
        b !== "key" && (h[b] = f[b]);
    } else h = f;
    return f = h.ref, {
      $$typeof: u,
      type: s,
      key: g,
      ref: f !== void 0 ? f : null,
      props: h
    };
  }
  return lo.Fragment = o, lo.jsx = r, lo.jsxs = r, lo;
}
var og;
function _p() {
  return og || (og = 1, pf.exports = Cp()), pf.exports;
}
var kt = _p(), bf = { exports: {} }, Ht = {};
var sg;
function Dp() {
  if (sg) return Ht;
  sg = 1;
  var u = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), f = /* @__PURE__ */ Symbol.for("react.profiler"), h = /* @__PURE__ */ Symbol.for("react.consumer"), g = /* @__PURE__ */ Symbol.for("react.context"), b = /* @__PURE__ */ Symbol.for("react.forward_ref"), T = /* @__PURE__ */ Symbol.for("react.suspense"), w = /* @__PURE__ */ Symbol.for("react.memo"), S = /* @__PURE__ */ Symbol.for("react.lazy"), v = /* @__PURE__ */ Symbol.for("react.activity"), x = /* @__PURE__ */ Symbol.for("react.view_transition"), H = Symbol.iterator;
  function X(E) {
    return E === null || typeof E != "object" ? null : (E = H && E[H] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var Y = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, K = Object.assign, P = {};
  function G(E, J, L) {
    this.props = E, this.context = J, this.refs = P, this.updater = L || Y;
  }
  G.prototype.isReactComponent = {}, G.prototype.setState = function(E, J) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, J, "setState");
  }, G.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function at() {
  }
  at.prototype = G.prototype;
  function st(E, J, L) {
    this.props = E, this.context = J, this.refs = P, this.updater = L || Y;
  }
  var Z = st.prototype = new at();
  Z.constructor = st, K(Z, G.prototype), Z.isPureReactComponent = !0;
  var ut = Array.isArray;
  function ct() {
  }
  var ft = { H: null, A: null, T: null, S: null }, Lt = Object.prototype.hasOwnProperty;
  function Pt(E, J, L) {
    var yt = L.ref;
    return {
      $$typeof: u,
      type: E,
      key: J,
      ref: yt !== void 0 ? yt : null,
      props: L
    };
  }
  function Zt(E, J) {
    return Pt(E.type, J, E.props);
  }
  function $(E) {
    return typeof E == "object" && E !== null && E.$$typeof === u;
  }
  function V(E) {
    var J = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(L) {
      return J[L];
    });
  }
  var pt = /\/+/g;
  function dt(E, J) {
    return typeof E == "object" && E !== null && E.key != null ? V("" + E.key) : J.toString(36);
  }
  function F(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(ct, ct) : (E.status = "pending", E.then(
          function(J) {
            E.status === "pending" && (E.status = "fulfilled", E.value = J);
          },
          function(J) {
            E.status === "pending" && (E.status = "rejected", E.reason = J);
          }
        )), E.status) {
          case "fulfilled":
            return E.value;
          case "rejected":
            throw E.reason;
        }
    }
    throw E;
  }
  function W(E, J, L, yt, _t) {
    var Kt = typeof E;
    (Kt === "undefined" || Kt === "boolean") && (E = null);
    var Bt = !1;
    if (E === null) Bt = !0;
    else
      switch (Kt) {
        case "bigint":
        case "string":
        case "number":
          Bt = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case u:
            case o:
              Bt = !0;
              break;
            case S:
              return Bt = E._init, W(
                Bt(E._payload),
                J,
                L,
                yt,
                _t
              );
          }
      }
    if (Bt)
      return _t = _t(E), Bt = yt === "" ? "." + dt(E, 0) : yt, ut(_t) ? (L = "", Bt != null && (L = Bt.replace(pt, "$&/") + "/"), W(_t, J, L, "", function(hn) {
        return hn;
      })) : _t != null && ($(_t) && (_t = Zt(
        _t,
        L + (_t.key == null || E && E.key === _t.key ? "" : ("" + _t.key).replace(
          pt,
          "$&/"
        ) + "/") + Bt
      )), J.push(_t)), 1;
    Bt = 0;
    var ht = yt === "" ? "." : yt + ":";
    if (ut(E))
      for (var wt = 0; wt < E.length; wt++)
        yt = E[wt], Kt = ht + dt(yt, wt), Bt += W(
          yt,
          J,
          L,
          Kt,
          _t
        );
    else if (wt = X(E), typeof wt == "function")
      for (E = wt.call(E), wt = 0; !(yt = E.next()).done; )
        yt = yt.value, Kt = ht + dt(yt, wt++), Bt += W(
          yt,
          J,
          L,
          Kt,
          _t
        );
    else if (Kt === "object") {
      if (typeof E.then == "function")
        return W(
          F(E),
          J,
          L,
          yt,
          _t
        );
      throw J = String(E), Error(
        "Objects are not valid as a React child (found: " + (J === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : J) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Bt;
  }
  function et(E, J, L) {
    if (E == null) return E;
    var yt = [], _t = 0;
    return W(E, yt, "", "", function(Kt) {
      return J.call(L, Kt, _t++);
    }), yt;
  }
  function xt(E) {
    if (E._status === -1) {
      var J = E._result, L = J();
      L.then(
        function(yt) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = yt, L.status === void 0 && (L.status = "fulfilled", L.value = yt));
        },
        function(yt) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = yt, L.status === void 0 && (L.status = "rejected", L.reason = yt));
        }
      ), E._status === -1 && (E._status = 0, E._result = L);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var Vt = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var J = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(J)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function on(E) {
    var J = ft.T, L = {};
    L.types = J !== null ? J.types : null, ft.T = L;
    try {
      var yt = E(), _t = ft.S;
      _t !== null && _t(L, yt), typeof yt == "object" && yt !== null && typeof yt.then == "function" && yt.then(ct, Vt);
    } catch (Kt) {
      Vt(Kt);
    } finally {
      J !== null && L.types !== null && (J.types = L.types), ft.T = J;
    }
  }
  function sn(E) {
    var J = ft.T;
    if (J !== null) {
      var L = J.types;
      L === null ? J.types = [E] : L.indexOf(E) === -1 && L.push(E);
    } else on(sn.bind(null, E));
  }
  var _e = {
    map: et,
    forEach: function(E, J, L) {
      et(
        E,
        function() {
          J.apply(this, arguments);
        },
        L
      );
    },
    count: function(E) {
      var J = 0;
      return et(E, function() {
        J++;
      }), J;
    },
    toArray: function(E) {
      return et(E, function(J) {
        return J;
      }) || [];
    },
    only: function(E) {
      if (!$(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return Ht.Activity = v, Ht.Children = _e, Ht.Component = G, Ht.Fragment = r, Ht.Profiler = f, Ht.PureComponent = st, Ht.StrictMode = s, Ht.Suspense = T, Ht.ViewTransition = x, Ht.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ft, Ht.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return ft.H.useMemoCache(E);
    }
  }, Ht.addTransitionType = sn, Ht.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, Ht.cacheSignal = function() {
    return null;
  }, Ht.cloneElement = function(E, J, L) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var yt = K({}, E.props), _t = E.key;
    if (J != null)
      for (Kt in J.key !== void 0 && (_t = "" + J.key), J)
        !Lt.call(J, Kt) || Kt === "key" || Kt === "__self" || Kt === "__source" || Kt === "ref" && J.ref === void 0 || (yt[Kt] = J[Kt]);
    var Kt = arguments.length - 2;
    if (Kt === 1) yt.children = L;
    else if (1 < Kt) {
      for (var Bt = Array(Kt), ht = 0; ht < Kt; ht++)
        Bt[ht] = arguments[ht + 2];
      yt.children = Bt;
    }
    return Pt(E.type, _t, yt);
  }, Ht.createContext = function(E) {
    return E = {
      $$typeof: g,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: h,
      _context: E
    }, E;
  }, Ht.createElement = function(E, J, L) {
    var yt, _t = {}, Kt = null;
    if (J != null)
      for (yt in J.key !== void 0 && (Kt = "" + J.key), J)
        Lt.call(J, yt) && yt !== "key" && yt !== "__self" && yt !== "__source" && (_t[yt] = J[yt]);
    var Bt = arguments.length - 2;
    if (Bt === 1) _t.children = L;
    else if (1 < Bt) {
      for (var ht = Array(Bt), wt = 0; wt < Bt; wt++)
        ht[wt] = arguments[wt + 2];
      _t.children = ht;
    }
    if (E && E.defaultProps)
      for (yt in Bt = E.defaultProps, Bt)
        _t[yt] === void 0 && (_t[yt] = Bt[yt]);
    return Pt(E, Kt, _t);
  }, Ht.createRef = function() {
    return { current: null };
  }, Ht.forwardRef = function(E) {
    return { $$typeof: b, render: E };
  }, Ht.isValidElement = $, Ht.lazy = function(E) {
    return {
      $$typeof: S,
      _payload: { _status: -1, _result: E },
      _init: xt
    };
  }, Ht.memo = function(E, J) {
    return {
      $$typeof: w,
      type: E,
      compare: J === void 0 ? null : J
    };
  }, Ht.startTransition = on, Ht.unstable_useCacheRefresh = function() {
    return ft.H.useCacheRefresh();
  }, Ht.use = function(E) {
    return ft.H.use(E);
  }, Ht.useActionState = function(E, J, L) {
    return ft.H.useActionState(E, J, L);
  }, Ht.useCallback = function(E, J) {
    return ft.H.useCallback(E, J);
  }, Ht.useContext = function(E) {
    return ft.H.useContext(E);
  }, Ht.useDebugValue = function() {
  }, Ht.useDeferredValue = function(E, J) {
    return ft.H.useDeferredValue(E, J);
  }, Ht.useEffect = function(E, J) {
    return ft.H.useEffect(E, J);
  }, Ht.useEffectEvent = function(E) {
    return ft.H.useEffectEvent(E);
  }, Ht.useId = function() {
    return ft.H.useId();
  }, Ht.useImperativeHandle = function(E, J, L) {
    return ft.H.useImperativeHandle(E, J, L);
  }, Ht.useInsertionEffect = function(E, J) {
    return ft.H.useInsertionEffect(E, J);
  }, Ht.useLayoutEffect = function(E, J) {
    return ft.H.useLayoutEffect(E, J);
  }, Ht.useMemo = function(E, J) {
    return ft.H.useMemo(E, J);
  }, Ht.useOptimistic = function(E, J) {
    return ft.H.useOptimistic(E, J);
  }, Ht.useReducer = function(E, J, L) {
    return ft.H.useReducer(E, J, L);
  }, Ht.useRef = function(E) {
    return ft.H.useRef(E);
  }, Ht.useState = function(E) {
    return ft.H.useState(E);
  }, Ht.useSyncExternalStore = function(E, J, L) {
    return ft.H.useSyncExternalStore(
      E,
      J,
      L
    );
  }, Ht.useTransition = function() {
    return ft.H.useTransition();
  }, Ht.version = "19.3.1", Ht;
}
var cg;
function Wf() {
  return cg || (cg = 1, bf.exports = Dp()), bf.exports;
}
var vt = Wf(), Sf = { exports: {} }, uo = {}, xf = { exports: {} }, wf = {};
var rg;
function Bp() {
  return rg || (rg = 1, (function(u) {
    function o(F, W) {
      var et = F.length;
      F.push(W);
      t: for (; 0 < et; ) {
        var xt = et - 1 >>> 1, Vt = F[xt];
        if (0 < f(Vt, W))
          F[xt] = W, F[et] = Vt, et = xt;
        else break t;
      }
    }
    function r(F) {
      return F.length === 0 ? null : F[0];
    }
    function s(F) {
      if (F.length === 0) return null;
      var W = F[0], et = F.pop();
      if (et !== W) {
        F[0] = et;
        t: for (var xt = 0, Vt = F.length, on = Vt >>> 1; xt < on; ) {
          var sn = 2 * (xt + 1) - 1, _e = F[sn], E = sn + 1, J = F[E];
          if (0 > f(_e, et))
            E < Vt && 0 > f(J, _e) ? (F[xt] = J, F[E] = et, xt = E) : (F[xt] = _e, F[sn] = et, xt = sn);
          else if (E < Vt && 0 > f(J, et))
            F[xt] = J, F[E] = et, xt = E;
          else break t;
        }
      }
      return W;
    }
    function f(F, W) {
      var et = F.sortIndex - W.sortIndex;
      return et !== 0 ? et : F.id - W.id;
    }
    if (u.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      u.unstable_now = function() {
        return h.now();
      };
    } else {
      var g = Date, b = g.now();
      u.unstable_now = function() {
        return g.now() - b;
      };
    }
    var T = [], w = [], S = 1, v = null, x = 3, H = !1, X = !1, Y = !1, K = !1, P = typeof setTimeout == "function" ? setTimeout : null, G = typeof clearTimeout == "function" ? clearTimeout : null, at = typeof setImmediate < "u" ? setImmediate : null;
    function st(F) {
      for (var W = r(w); W !== null; ) {
        if (W.callback === null) s(w);
        else if (W.startTime <= F)
          s(w), W.sortIndex = W.expirationTime, o(T, W);
        else break;
        W = r(w);
      }
    }
    function Z(F) {
      if (Y = !1, st(F), !X)
        if (r(T) !== null)
          X = !0, ut || (ut = !0, $());
        else {
          var W = r(w);
          W !== null && dt(Z, W.startTime - F);
        }
    }
    var ut = !1, ct = -1, ft = 5, Lt = -1;
    function Pt() {
      return K ? !0 : !(u.unstable_now() - Lt < ft);
    }
    function Zt() {
      if (K = !1, ut) {
        var F = u.unstable_now();
        Lt = F;
        var W = !0;
        try {
          t: {
            X = !1, Y && (Y = !1, G(ct), ct = -1), H = !0;
            var et = x;
            try {
              e: {
                for (st(F), v = r(T); v !== null && !(v.expirationTime > F && Pt()); ) {
                  var xt = v.callback;
                  if (typeof xt == "function") {
                    v.callback = null, x = v.priorityLevel;
                    var Vt = xt(
                      v.expirationTime <= F
                    );
                    if (F = u.unstable_now(), typeof Vt == "function") {
                      v.callback = Vt, st(F), W = !0;
                      break e;
                    }
                    v === r(T) && s(T), st(F);
                  } else s(T);
                  v = r(T);
                }
                if (v !== null) W = !0;
                else {
                  var on = r(w);
                  on !== null && dt(
                    Z,
                    on.startTime - F
                  ), W = !1;
                }
              }
              break t;
            } finally {
              v = null, x = et, H = !1;
            }
            W = void 0;
          }
        } finally {
          W ? $() : ut = !1;
        }
      }
    }
    var $;
    if (typeof at == "function")
      $ = function() {
        at(Zt);
      };
    else if (typeof MessageChannel < "u") {
      var V = new MessageChannel(), pt = V.port2;
      V.port1.onmessage = Zt, $ = function() {
        pt.postMessage(null);
      };
    } else
      $ = function() {
        P(Zt, 0);
      };
    function dt(F, W) {
      ct = P(function() {
        F(u.unstable_now());
      }, W);
    }
    u.unstable_IdlePriority = 5, u.unstable_ImmediatePriority = 1, u.unstable_LowPriority = 4, u.unstable_NormalPriority = 3, u.unstable_Profiling = null, u.unstable_UserBlockingPriority = 2, u.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, u.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ft = 0 < F ? Math.floor(1e3 / F) : 5;
    }, u.unstable_getCurrentPriorityLevel = function() {
      return x;
    }, u.unstable_next = function(F) {
      switch (x) {
        case 1:
        case 2:
        case 3:
          var W = 3;
          break;
        default:
          W = x;
      }
      var et = x;
      x = W;
      try {
        return F();
      } finally {
        x = et;
      }
    }, u.unstable_requestPaint = function() {
      K = !0;
    }, u.unstable_runWithPriority = function(F, W) {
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
      var et = x;
      x = F;
      try {
        return W();
      } finally {
        x = et;
      }
    }, u.unstable_scheduleCallback = function(F, W, et) {
      var xt = u.unstable_now();
      switch (typeof et == "object" && et !== null ? (et = et.delay, et = typeof et == "number" && 0 < et ? xt + et : xt) : et = xt, F) {
        case 1:
          var Vt = -1;
          break;
        case 2:
          Vt = 250;
          break;
        case 5:
          Vt = 1073741823;
          break;
        case 4:
          Vt = 1e4;
          break;
        default:
          Vt = 5e3;
      }
      return Vt = et + Vt, F = {
        id: S++,
        callback: W,
        priorityLevel: F,
        startTime: et,
        expirationTime: Vt,
        sortIndex: -1
      }, et > xt ? (F.sortIndex = et, o(w, F), r(T) === null && F === r(w) && (Y ? (G(ct), ct = -1) : Y = !0, dt(Z, et - xt))) : (F.sortIndex = Vt, o(T, F), X || H || (X = !0, ut || (ut = !0, $()))), F;
    }, u.unstable_shouldYield = Pt, u.unstable_wrapCallback = function(F) {
      var W = x;
      return function() {
        var et = x;
        x = W;
        try {
          return F.apply(this, arguments);
        } finally {
          x = et;
        }
      };
    };
  })(wf)), wf;
}
var fg;
function Up() {
  return fg || (fg = 1, xf.exports = Bp()), xf.exports;
}
var Mf = { exports: {} }, An = {};
var dg;
function Hp() {
  if (dg) return An;
  dg = 1;
  var u = Wf();
  function o(S) {
    var v = "https://react.dev/errors/" + S;
    if (1 < arguments.length) {
      v += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var x = 2; x < arguments.length; x++)
        v += "&args[]=" + encodeURIComponent(arguments[x]);
    }
    return "Minified React error #" + S + "; visit " + v + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var s = {
    d: {
      f: r,
      r: function() {
        throw Error(o(522));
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
  }, f = /* @__PURE__ */ Symbol.for("react.portal"), h = /* @__PURE__ */ Symbol.for("react.recoverable"), g = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function b(S, v, x) {
    var H = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: f,
      key: H == null ? null : H === g ? g : "" + H,
      children: S,
      containerInfo: v,
      implementation: x
    };
  }
  var T = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function w(S, v) {
    if (S === "font") return "";
    if (typeof v == "string")
      return v === "use-credentials" ? v : "";
  }
  return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, An.browser = function(S) {
    return { $$typeof: h, _reason: S };
  }, An.createPortal = function(S, v) {
    var x = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!v || v.nodeType !== 1 && v.nodeType !== 9 && v.nodeType !== 11)
      throw Error(o(299));
    return b(S, v, null, x);
  }, An.flushSync = function(S) {
    var v = T.T, x = s.p;
    try {
      if (T.T = null, s.p = 2, S) return S();
    } finally {
      T.T = v, s.p = x, s.d.f();
    }
  }, An.preconnect = function(S, v) {
    typeof S == "string" && (v ? (v = v.crossOrigin, v = typeof v == "string" ? v === "use-credentials" ? v : "" : void 0) : v = null, s.d.C(S, v));
  }, An.prefetchDNS = function(S) {
    typeof S == "string" && s.d.D(S);
  }, An.preinit = function(S, v) {
    if (typeof S == "string" && v && typeof v.as == "string") {
      var x = v.as, H = w(x, v.crossOrigin), X = typeof v.integrity == "string" ? v.integrity : void 0, Y = typeof v.fetchPriority == "string" ? v.fetchPriority : void 0;
      x === "style" ? s.d.S(
        S,
        typeof v.precedence == "string" ? v.precedence : void 0,
        {
          crossOrigin: H,
          integrity: X,
          fetchPriority: Y
        }
      ) : x === "script" && s.d.X(S, {
        crossOrigin: H,
        integrity: X,
        fetchPriority: Y,
        nonce: typeof v.nonce == "string" ? v.nonce : void 0
      });
    }
  }, An.preinitModule = function(S, v) {
    if (typeof S == "string")
      if (typeof v == "object" && v !== null) {
        if (v.as == null || v.as === "script") {
          var x = w(
            v.as,
            v.crossOrigin
          );
          s.d.M(S, {
            crossOrigin: x,
            integrity: typeof v.integrity == "string" ? v.integrity : void 0,
            nonce: typeof v.nonce == "string" ? v.nonce : void 0,
            fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
          });
        }
      } else v == null && s.d.M(S);
  }, An.preload = function(S, v) {
    if (typeof S == "string" && typeof v == "object" && v !== null && typeof v.as == "string") {
      var x = v.as, H = w(x, v.crossOrigin);
      s.d.L(S, x, {
        crossOrigin: H,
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
  }, An.preloadModule = function(S, v) {
    if (typeof S == "string")
      if (v) {
        var x = w(v.as, v.crossOrigin);
        s.d.m(S, {
          as: typeof v.as == "string" && v.as !== "script" ? v.as : void 0,
          crossOrigin: x,
          integrity: typeof v.integrity == "string" ? v.integrity : void 0,
          nonce: typeof v.nonce == "string" ? v.nonce : void 0,
          fetchPriority: typeof v.fetchPriority == "string" ? v.fetchPriority : void 0
        });
      } else s.d.m(S);
  }, An.requestFormReset = function(S) {
    s.d.r(S);
  }, An.unstable_batchedUpdates = function(S, v) {
    return S(v);
  }, An.useFormState = function(S, v, x) {
    return T.H.useFormState(S, v, x);
  }, An.useFormStatus = function() {
    return T.H.useHostTransitionStatus();
  }, An.version = "19.3.1", An;
}
var hg;
function Lp() {
  if (hg) return Mf.exports;
  hg = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (o) {
        console.error(o);
      }
  }
  return u(), Mf.exports = Hp(), Mf.exports;
}
var mg;
function qp() {
  if (mg) return uo;
  mg = 1;
  var u = Up(), o = Wf(), r = Lp();
  function s(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function f(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function h(t) {
    for (var e = t, n = e; n && !n.alternate; )
      e = n, (e.flags & 4098) !== 0 && (t = e.return), n = e.return;
    for (; e.return; ) e = e.return;
    return e.tag === 3 ? t : null;
  }
  function g(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function b(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated;
    }
    return null;
  }
  function T(t) {
    if (h(t) !== t)
      throw Error(s(188));
  }
  function w(t) {
    var e = t.alternate;
    if (!e) {
      if (e = h(t), e === null) throw Error(s(188));
      return e !== t ? null : t;
    }
    for (var n = t, a = e; ; ) {
      var l = n.return;
      if (l === null) break;
      var i = l.alternate;
      if (i === null) {
        if (a = l.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (l.child === i.child) {
        for (i = l.child; i; ) {
          if (i === n) return T(l), t;
          if (i === a) return T(l), e;
          i = i.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== a.return) n = l, a = i;
      else {
        for (var c = !1, d = l.child; d; ) {
          if (d === n) {
            c = !0, n = l, a = i;
            break;
          }
          if (d === a) {
            c = !0, a = l, n = i;
            break;
          }
          d = d.sibling;
        }
        if (!c) {
          for (d = i.child; d; ) {
            if (d === n) {
              c = !0, n = i, a = l;
              break;
            }
            if (d === a) {
              c = !0, a = i, n = l;
              break;
            }
            d = d.sibling;
          }
          if (!c) throw Error(s(189));
        }
      }
      if (n.alternate !== a) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
    return n.stateNode.current === n ? t : e;
  }
  function S(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (e = S(t), e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  function v(t, e, n, a, l, i) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, a, l, i) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && v(
        t.child,
        e,
        n,
        a,
        l,
        i
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function x(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function H(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function X(t) {
    var e = [null, null], n = x(t);
    return n === null || Y(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function Y(t, e, n, a) {
    for (; n !== null; ) {
      if (n === e) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && Y(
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
  function K(t) {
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
  var P = null, G = null;
  function at(t, e, n) {
    return t === n ? !0 : t === e ? (P = t, !0) : !1;
  }
  function st(t, e, n) {
    return t === n ? (G = t, !1) : t === e ? (G !== null && (P = t), !0) : !1;
  }
  function Z(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function ut(t, e, n) {
    for (var a = 0, l = t; l; l = n(l)) a++;
    l = 0;
    for (var i = e; i; i = n(i)) l++;
    for (; 0 < a - l; ) t = n(t), a--;
    for (; 0 < l - a; ) e = n(e), l--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var ct = Object.assign, ft = /* @__PURE__ */ Symbol.for("react.element"), Lt = /* @__PURE__ */ Symbol.for("react.transitional.element"), Pt = /* @__PURE__ */ Symbol.for("react.portal"), Zt = /* @__PURE__ */ Symbol.for("react.fragment"), $ = /* @__PURE__ */ Symbol.for("react.strict_mode"), V = /* @__PURE__ */ Symbol.for("react.profiler"), pt = /* @__PURE__ */ Symbol.for("react.consumer"), dt = /* @__PURE__ */ Symbol.for("react.context"), F = /* @__PURE__ */ Symbol.for("react.forward_ref"), W = /* @__PURE__ */ Symbol.for("react.suspense"), et = /* @__PURE__ */ Symbol.for("react.suspense_list"), xt = /* @__PURE__ */ Symbol.for("react.memo"), Vt = /* @__PURE__ */ Symbol.for("react.lazy"), on = /* @__PURE__ */ Symbol.for("react.activity"), sn = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), _e = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), J = /* @__PURE__ */ Symbol.for("react.recoverable"), L = Symbol.iterator;
  function yt(t) {
    return t === null || typeof t != "object" ? null : (t = L && t[L] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var _t = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Kt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === _t ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Zt:
        return "Fragment";
      case V:
        return "Profiler";
      case $:
        return "StrictMode";
      case W:
        return "Suspense";
      case et:
        return "SuspenseList";
      case on:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Pt:
          return "Portal";
        case dt:
          return t.displayName || "Context";
        case pt:
          return (t._context.displayName || "Context") + ".Consumer";
        case F:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case xt:
          return e = t.displayName || null, e !== null ? e : Kt(t.type) || "Memo";
        case Vt:
          e = t._payload, t = t._init;
          try {
            return Kt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Bt = Array.isArray, ht = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, wt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, tt = [], Vn = -1;
  function Me(t) {
    return { current: t };
  }
  function me(t) {
    0 > Vn || (t.current = tt[Vn], tt[Vn] = null, Vn--);
  }
  function At(t, e) {
    Vn++, tt[Vn] = t.current, t.current = e;
  }
  var Gt = Me(null), te = Me(null), Nn = Me(null), Pe = Me(null);
  function Oa(t, e) {
    switch (At(Nn, e), At(te, t), At(Gt, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? gm(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = gm(e), t = vm(e, t);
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
    me(Gt), At(Gt, t);
  }
  function $n() {
    me(Gt), me(te), me(Nn);
  }
  function el(t) {
    var e = t.memoizedState;
    e !== null && (ci._currentValue = e.memoizedState, At(Pe, t)), e = Gt.current;
    var n = vm(e, t.type);
    e !== n && (At(te, t), At(Gt, n));
  }
  function ra(t) {
    te.current === t && (me(Gt), me(te)), Pe.current === t && (me(Pe), ci._currentValue = hn);
  }
  var fa, mn;
  function gn(t) {
    if (fa === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        fa = e && e[1] || "", mn = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + fa + t + mn;
  }
  var da = !1;
  function Hn(t, e) {
    if (!t || da) return "";
    da = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
              var k = function() {
                throw Error();
              };
              if (Object.defineProperty(k.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(k, []);
                } catch (ot) {
                  var z = ot;
                }
                Reflect.construct(t, [], k);
              } else {
                try {
                  k.call();
                } catch (ot) {
                  z = ot;
                }
                k = !1;
                try {
                  var C = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), k = !0, new t();
                } finally {
                  k && (C !== void 0 ? Object.defineProperty(t.prototype, "props", C) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ot) {
                z = ot;
              }
              (k = t()) && typeof k.catch == "function" && k.catch(function() {
              });
            }
          } catch (ot) {
            if (ot && z && typeof ot.stack == "string")
              return [ot.stack, z.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var l = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      l && l.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var i = a.DetermineComponentFrameRoot(), c = i[0], d = i[1];
      if (c && d) {
        var p = c.split(`
`), N = d.split(`
`);
        for (l = a = 0; a < p.length && !p[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; l < N.length && !N[l].includes(
          "DetermineComponentFrameRoot"
        ); )
          l++;
        if (a === p.length || l === N.length)
          for (a = p.length - 1, l = N.length - 1; 1 <= a && 0 <= l && p[a] !== N[l]; )
            l--;
        for (; 1 <= a && 0 <= l; a--, l--)
          if (p[a] !== N[l]) {
            if (a !== 1 || l !== 1)
              do
                if (a--, l--, 0 > l || p[a] !== N[l]) {
                  var D = `
` + p[a].replace(" at new ", " at ");
                  return t.displayName && D.includes("<anonymous>") && (D = D.replace("<anonymous>", t.displayName)), D;
                }
              while (1 <= a && 0 <= l);
            break;
          }
      }
    } finally {
      da = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? gn(n) : "";
  }
  function ha(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return gn(t.type);
      case 16:
        return gn("Lazy");
      case 13:
        return t.child !== e && e !== null ? gn("Suspense Fallback") : gn("Suspense");
      case 19:
        return gn("SuspenseList");
      case 0:
      case 15:
        return Hn(t.type, !1);
      case 11:
        return Hn(t.type.render, !1);
      case 1:
        return Hn(t.type, !0);
      case 31:
        return gn("Activity");
      case 30:
        return gn("ViewTransition");
      default:
        return "";
    }
  }
  function Rn(t) {
    try {
      var e = "", n = null;
      do
        e += ha(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var nl = Object.prototype.hasOwnProperty, al = u.unstable_scheduleCallback, ll = u.unstable_cancelCallback, uu = u.unstable_shouldYield, be = u.unstable_requestPaint, cn = u.unstable_now, rn = u.unstable_getCurrentPriorityLevel, iu = u.unstable_ImmediatePriority, ou = u.unstable_UserBlockingPriority, Cn = u.unstable_NormalPriority, Ml = u.unstable_LowPriority, su = u.unstable_IdlePriority, Ge = u.log, El = u.unstable_setDisableYieldValue, In = null, vn = null;
  function Pn(t) {
    if (typeof Ge == "function" && El(t), vn && typeof vn.setStrictMode == "function")
      try {
        vn.setStrictMode(In, t);
      } catch {
      }
  }
  var Ct = Math.clz32 ? Math.clz32 : Fe, yn = Math.log, Je = Math.LN2;
  function Fe(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (yn(t) / Je | 0) | 0;
  }
  var De = 256, tn = 262144, pn = 4194304;
  function fn(t) {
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
  function Ln(t, e, n) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var l = 0, i = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var d = a & 134217727;
    return d !== 0 ? (a = d & ~i, a !== 0 ? l = fn(a) : (c &= d, c !== 0 ? l = fn(c) : n || (n = d & ~t, n !== 0 && (l = fn(n))))) : (d = a & ~i, d !== 0 ? l = fn(d) : c !== 0 ? l = fn(c) : n || (n = a & ~t, n !== 0 && (l = fn(n)))), l === 0 ? 0 : e !== 0 && e !== l && (e & i) === 0 && (i = l & -l, n = e & -e, i >= n || i === 32 && (n & 4194048) !== 0) ? e : l;
  }
  function We(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ma(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var a = 31 - Ct(n), l = 1 << a;
        e |= t[a], n &= ~l;
      }
    return e;
  }
  function qn(t, e) {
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
  function qa() {
    var t = pn;
    return pn <<= 1, (pn & 62914560) === 0 && (pn = 4194304), t;
  }
  function en(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function Ve(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function ul(t, e, n, a, l, i) {
    var c = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var d = t.entanglements, p = t.expirationTimes, N = t.hiddenUpdates;
    for (n = c & ~n; 0 < n; ) {
      var D = 31 - Ct(n), k = 1 << D;
      d[D] = 0, p[D] = -1;
      var z = N[D];
      if (z !== null)
        for (N[D] = null, D = 0; D < z.length; D++) {
          var C = z[D];
          C !== null && (C.lane &= -536870913);
        }
      n &= ~k;
    }
    a !== 0 && Wt(t, a, 0), i !== 0 && l === 0 && t.tag !== 0 && (t.suspendedLanes |= i & ~(c & ~e));
  }
  function Wt(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - Ct(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930;
  }
  function je(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var a = 31 - Ct(n), l = 1 << a;
      l & e | t[a] & e && (t[a] |= e), n &= ~l;
    }
  }
  function Tl(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : Ya(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function Ya(t) {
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
  function Ol(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function il() {
    var t = wt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Pm(t.type));
  }
  function ol(t, e) {
    var n = wt.p;
    try {
      return wt.p = t, e();
    } finally {
      wt.p = n;
    }
  }
  var wn = Math.random().toString(36).slice(2), m = "__reactFiber$" + wn, y = "__reactProps$" + wn, B = "__reactContainer$" + wn, U = "__reactEvents$" + wn, M = "__reactListeners$" + wn, _ = "__reactHandles$" + wn, q = "__reactResources$" + wn, Q = "__reactMarker$" + wn, nt = "__reactLoad$" + wn;
  function I(t) {
    delete t[m], delete t[y], delete t[M], delete t[_];
  }
  function lt(t) {
    var e;
    if (e = t[m]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[B] || n[m]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = Dm(t); t !== null; ) {
            if (n = t[m]) return n;
            t = Dm(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function bt(t) {
    if (t = t[m] || t[B]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function rt(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
  }
  function Mt(t) {
    var e = t[q];
    return e || (e = t[q] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Nt(t) {
    t[Q] = !0;
  }
  function Se(t) {
    t[nt] = void 0;
  }
  var St = /* @__PURE__ */ new Set(), Be = {};
  function se(t, e) {
    Ae(t, e), Ae(t + "Capture", e);
  }
  function Ae(t, e) {
    for (Be[t] = e, t = 0; t < e.length; t++)
      St.add(e[t]);
  }
  var Ue = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), jt = {}, Ee = {};
  function Tt(t) {
    return nl.call(Ee, t) ? !0 : nl.call(jt, t) ? !1 : Ue.test(t) ? Ee[t] = !0 : (jt[t] = !0, !1);
  }
  var Ot = !1;
  function $e() {
    var t = Ot;
    return Ot = !1, t;
  }
  function xe(t, e, n) {
    if (Tt(e))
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
  function Qe(t, e, n) {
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
  function zt(t, e, n, a) {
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
  function re(t) {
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
  function He(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Ut(t, e, n) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var l = a.get, i = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return l.call(this);
        },
        set: function(c) {
          n = "" + c, i.call(this, c);
        }
      }), Object.defineProperty(t, e, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(c) {
          n = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[e];
        }
      };
    }
  }
  function Ne(t) {
    if (!t._valueTracker) {
      var e = He(t) ? "checked" : "value";
      t._valueTracker = Ut(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function qt(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), a = "";
    return t && (a = He(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== n ? (e.setValue(t), !0) : !1;
  }
  var ge = /[\n"\\]/g;
  function ee(t) {
    return t.replace(
      ge,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function le(t, e, n, a, l, i, c, d) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), e != null ? c === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + re(e)) : t.value !== "" + re(e) && (t.value = "" + re(e)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), e != null ? c === "number" && t.value == e ? sl(t, re(t.value)) : sl(t, re(e)) : n != null ? sl(t, re(n)) : a != null && t.removeAttribute("value"), l == null && i != null && (t.defaultChecked = !!i), l != null && (t.checked = l && typeof l != "function" && typeof l != "symbol"), d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? t.name = "" + re(d) : t.removeAttribute("name");
  }
  function Re(t, e, n, a, l, i, c, d) {
    if (i != null && typeof i != "function" && typeof i != "symbol" && typeof i != "boolean" && (t.type = i), e != null || n != null) {
      if (!(i !== "submit" && i !== "reset" || e != null)) {
        Ne(t);
        return;
      }
      n = n != null ? "" + re(n) : "", e = e != null ? "" + re(e) : n, d || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? l, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = d ? t.checked : !!a, t.defaultChecked = !!a, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Ne(t);
  }
  function sl(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function _n(t, e, n, a) {
    if (t = t.options, e) {
      e = {};
      for (var l = 0; l < n.length; l++)
        e["$" + n[l]] = !0;
      for (n = 0; n < t.length; n++)
        l = e.hasOwnProperty("$" + t[n].value), t[n].selected !== l && (t[n].selected = l), l && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + re(n), e = null, l = 0; l < t.length; l++) {
        if (t[l].value === n) {
          t[l].selected = !0, a && (t[l].defaultSelected = !0);
          return;
        }
        e !== null || t[l].disabled || (e = t[l]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function za(t, e, n) {
    if (e != null && (e = "" + re(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + re(n) : "";
  }
  function Xa(t, e, n, a) {
    if (e == null) {
      if (a != null) {
        if (n != null) throw Error(s(92));
        if (Bt(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), e = n;
    }
    n = re(e), t.defaultValue = n, a = t.textContent, a === n && a !== "" && a !== null && (t.value = a), Ne(t);
  }
  function Aa(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Dn = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function ue(t, e, n) {
    var a = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, n) : typeof n != "number" || n === 0 || Dn.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function ta(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(s(62));
    if (t = t.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", Ot = !0);
      for (var l in e)
        a = e[l], e.hasOwnProperty(l) && n[l] !== a && (ue(t, l, a), Ot = !0);
    } else
      for (var i in e)
        e.hasOwnProperty(i) && ue(t, i, e[i]);
  }
  function ga(t) {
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
  var ea = /* @__PURE__ */ new Map([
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
  ]), cl = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Le(t) {
    return cl.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function ae() {
  }
  var Na = null;
  function Ra(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var qe = null, it = null;
  function Ce(t) {
    var e = bt(t);
    if (e && (t = e.stateNode)) {
      var n = t[y] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (le(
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
              'input[name="' + ee(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var a = n[e];
              if (a !== t && a.form === t.form) {
                var l = a[y] || null;
                if (!l) throw Error(s(90));
                le(
                  a,
                  l.value,
                  l.defaultValue,
                  l.defaultValue,
                  l.checked,
                  l.defaultChecked,
                  l.type,
                  l.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              a = n[e], a.form === t.form && qt(a);
          }
          break t;
        case "textarea":
          za(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && _n(t, !!n.multiple, e, !1);
      }
    }
  }
  var ve = !1;
  function ye(t, e, n) {
    if (ve) return t(e, n);
    ve = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (ve = !1, (qe !== null || it !== null) && (ps(), qe && (e = qe, t = it, it = qe = null, Ce(e), t)))
        for (e = 0; e < t.length; e++) Ce(t[e]);
    }
  }
  function Yn(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var a = n[y] || null;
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
  var Te = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), zl = !1;
  if (Te)
    try {
      var yi = {};
      Object.defineProperty(yi, "passive", {
        get: function() {
          zl = !0;
        }
      }), window.addEventListener("test", yi, yi), window.removeEventListener("test", yi, yi);
    } catch {
      zl = !1;
    }
  var Al = null, ec = null, bo = null;
  function fd() {
    if (bo) return bo;
    var t, e = ec, n = e.length, a, l = "value" in Al ? Al.value : Al.textContent, i = l.length;
    for (t = 0; t < n && e[t] === l[t]; t++) ;
    var c = n - t;
    for (a = 1; a <= c && e[n - a] === l[i - a]; a++) ;
    return bo = l.slice(t, 1 < a ? 1 - a : void 0);
  }
  function So(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function xo() {
    return !0;
  }
  function dd() {
    return !1;
  }
  function Xn(t) {
    function e(n, a, l, i, c) {
      this._reactName = n, this._targetInst = l, this.type = a, this.nativeEvent = i, this.target = c, this.currentTarget = null;
      for (var d in t)
        t.hasOwnProperty(d) && (n = t[d], this[d] = n ? n(i) : i[d]);
      return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? xo : dd, this.isPropagationStopped = dd, this;
    }
    return ct(e.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = xo);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = xo);
      },
      persist: function() {
      },
      isPersistent: xo
    }), e;
  }
  var Nl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, wo = Xn(Nl), pi = ct({}, Nl, { view: 0, detail: 0 }), ny = Xn(pi), nc, ac, bi, Mo = ct({}, pi, {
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
    getModifierState: uc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== bi && (bi && t.type === "mousemove" ? (nc = t.screenX - bi.screenX, ac = t.screenY - bi.screenY) : ac = nc = 0, bi = t), nc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : ac;
    }
  }), hd = Xn(Mo), ay = ct({}, Mo, { dataTransfer: 0 }), ly = Xn(ay), uy = ct({}, pi, { relatedTarget: 0 }), lc = Xn(uy), iy = ct({}, Nl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), oy = Xn(iy), sy = ct({}, Nl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), cy = Xn(sy), ry = ct({}, Nl, { data: 0 }), md = Xn(ry), fy = {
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
  }, dy = {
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
  }, hy = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function my(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = hy[t]) ? !!e[t] : !1;
  }
  function uc() {
    return my;
  }
  var gy = ct({}, pi, {
    key: function(t) {
      if (t.key) {
        var e = fy[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = So(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? dy[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: uc,
    charCode: function(t) {
      return t.type === "keypress" ? So(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? So(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), vy = Xn(gy), yy = ct({}, Mo, {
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
  }), gd = Xn(yy), py = ct({}, Nl, { submitter: 0 }), by = Xn(py), Sy = ct({}, pi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: uc
  }), xy = Xn(Sy), wy = ct({}, Nl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), My = Xn(wy), Ey = ct({}, Mo, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Ty = Xn(Ey), Oy = ct({}, Nl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), zy = Xn(Oy), Ay = [9, 13, 27, 32], ic = Te && "CompositionEvent" in window, Si = null;
  Te && "documentMode" in document && (Si = document.documentMode);
  var Ny = Te && "TextEvent" in window && !Si, vd = Te && (!ic || Si && 8 < Si && 11 >= Si), yd = " ", pd = !1;
  function bd(t, e) {
    switch (t) {
      case "keyup":
        return Ay.indexOf(e.keyCode) !== -1;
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
  function Sd(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Cu = !1;
  function Ry(t, e) {
    switch (t) {
      case "compositionend":
        return Sd(e);
      case "keypress":
        return e.which !== 32 ? null : (pd = !0, yd);
      case "textInput":
        return t = e.data, t === yd && pd ? null : t;
      default:
        return null;
    }
  }
  function Cy(t, e) {
    if (Cu)
      return t === "compositionend" || !ic && bd(t, e) ? (t = fd(), bo = ec = Al = null, Cu = !1, t) : null;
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
        return vd && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var _y = {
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
  function xd(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!_y[t.type] : e === "textarea";
  }
  function wd(t, e, n, a) {
    qe ? it ? it.push(a) : it = [a] : qe = a, e = Es(e, "onChange"), 0 < e.length && (n = new wo(
      "onChange",
      "change",
      null,
      n,
      a
    ), t.push({ event: n, listeners: e }));
  }
  var xi = null, wi = null;
  function Dy(t) {
    cm(t, 0);
  }
  function Eo(t) {
    var e = rt(t);
    if (qt(e)) return t;
  }
  function Md(t, e) {
    if (t === "change") return e;
  }
  var Ed = !1;
  if (Te) {
    var oc;
    if (Te) {
      var sc = "oninput" in document;
      if (!sc) {
        var Td = document.createElement("div");
        Td.setAttribute("oninput", "return;"), sc = typeof Td.oninput == "function";
      }
      oc = sc;
    } else oc = !1;
    Ed = oc && (!document.documentMode || 9 < document.documentMode);
  }
  function Od() {
    xi && (xi.detachEvent("onpropertychange", zd), wi = xi = null);
  }
  function zd(t) {
    if (t.propertyName === "value" && Eo(wi)) {
      var e = [];
      wd(
        e,
        wi,
        t,
        Ra(t)
      ), ye(Dy, e);
    }
  }
  function By(t, e, n) {
    t === "focusin" ? (Od(), xi = e, wi = n, xi.attachEvent("onpropertychange", zd)) : t === "focusout" && Od();
  }
  function Uy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Eo(wi);
  }
  function Hy(t, e) {
    if (t === "click") return Eo(e);
  }
  function Ly(t, e) {
    if (t === "input" || t === "change")
      return Eo(e);
  }
  function qy(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var na = typeof Object.is == "function" ? Object.is : qy;
  function Mi(t, e) {
    if (na(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var l = n[a];
      if (!nl.call(e, l) || !na(t[l], e[l]))
        return !1;
    }
    return !0;
  }
  function cc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Ad(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Nd(t, e) {
    var n = Ad(t);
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
      n = Ad(n);
    }
  }
  function Rd(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? Rd(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function Cd(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = cc(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = cc(t.document);
    }
    return e;
  }
  function rc(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var Yy = Te && "documentMode" in document && 11 >= document.documentMode, _u = null, fc = null, Ei = null, dc = !1;
  function _d(t, e, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    dc || _u == null || _u !== cc(a) || (a = _u, "selectionStart" in a && rc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ei && Mi(Ei, a) || (Ei = a, a = Es(fc, "onSelect"), 0 < a.length && (e = new wo(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: a }), e.target = _u)));
  }
  function cu(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var Du = {
    animationend: cu("Animation", "AnimationEnd"),
    animationiteration: cu("Animation", "AnimationIteration"),
    animationstart: cu("Animation", "AnimationStart"),
    transitionrun: cu("Transition", "TransitionRun"),
    transitionstart: cu("Transition", "TransitionStart"),
    transitioncancel: cu("Transition", "TransitionCancel"),
    transitionend: cu("Transition", "TransitionEnd")
  }, hc = {}, Dd = {};
  Te && (Dd = document.createElement("div").style, "AnimationEvent" in window || (delete Du.animationend.animation, delete Du.animationiteration.animation, delete Du.animationstart.animation), "TransitionEvent" in window || delete Du.transitionend.transition);
  function ru(t) {
    if (hc[t]) return hc[t];
    if (!Du[t]) return t;
    var e = Du[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in Dd)
        return hc[t] = e[n];
    return t;
  }
  var Bd = ru("animationend"), Ud = ru("animationiteration"), Hd = ru("animationstart"), Xy = ru("transitionrun"), Gy = ru("transitionstart"), jy = ru("transitioncancel"), Ld = ru("transitionend"), qd = /* @__PURE__ */ new Map(), mc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  mc.push("scrollEnd");
  function Ca(t, e) {
    qd.set(t, e), se(e, [t]);
  }
  var ky = 0;
  function rl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = Ua.identifierPrefix;
    var n = ky++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function Yd(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = Pu;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = t[n[a]];
        if (l != null) {
          if (l === "none") return "none";
          e = e == null ? l : e + (" " + l);
        }
      }
    return e ?? t.default;
  }
  function fl(t, e) {
    return t = Yd(t), e = Yd(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var To = typeof reportError == "function" ? reportError : function(t) {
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
  }, va = [], Bu = 0, gc = 0;
  function Oo() {
    for (var t = Bu, e = gc = Bu = 0; e < t; ) {
      var n = va[e];
      va[e++] = null;
      var a = va[e];
      va[e++] = null;
      var l = va[e];
      va[e++] = null;
      var i = va[e];
      if (va[e++] = null, a !== null && l !== null) {
        var c = a.pending;
        c === null ? l.next = l : (l.next = c.next, c.next = l), a.pending = l;
      }
      i !== 0 && Xd(n, l, i);
    }
  }
  function zo(t, e, n, a) {
    va[Bu++] = t, va[Bu++] = e, va[Bu++] = n, va[Bu++] = a, gc |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function vc(t, e, n, a) {
    return zo(t, e, n, a), Ao(t);
  }
  function fu(t, e) {
    return zo(t, null, null, e), Ao(t);
  }
  function Xd(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var l = !1, i = t.return; i !== null; )
      i.childLanes |= n, a = i.alternate, a !== null && (a.childLanes |= n), i.tag === 22 && (t = i.stateNode, t === null || t._visibility & 1 || (l = !0)), t = i, i = i.return;
    return t.tag === 3 ? (i = t.stateNode, l && e !== null && (l = 31 - Ct(n), t = i.hiddenUpdates, a = t[l], a === null ? t[l] = [e] : a.push(e), e.lane = n | 536870912), i) : null;
  }
  function Ao(t) {
    if (50 < Zi)
      throw Zi = 0, ys = null, Error(s(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Uu = {};
  function Vy(t, e, n, a) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Qn(t, e, n, a) {
    return new Vy(t, e, n, a);
  }
  function yc(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function dl(t, e) {
    var n = t.alternate;
    return n === null ? (n = Qn(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function Gd(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function No(t, e, n, a, l, i) {
    var c = 0;
    if (a = t, typeof a == "function") yc(a) && (c = 1);
    else if (typeof a == "string")
      c = pp(
        t,
        n,
        Gt.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case on:
          return t = Qn(31, n, e, l), t.elementType = on, t.lanes = i, t;
        case Zt:
          return du(n.children, l, i, e);
        case $:
          c = 8, l |= 24;
          break;
        case V:
          return t = Qn(12, n, e, l | 2), t.elementType = V, t.lanes = i, t;
        case W:
          return t = Qn(13, n, e, l), t.elementType = W, t.lanes = i, t;
        case et:
          return t = Qn(19, n, e, l), t.elementType = et, t.lanes = i, t;
        case sn:
        case E:
          return t = l | 32, t = Qn(30, n, e, t), t.elementType = E, t.lanes = i, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case dt:
                c = 10;
                break t;
              case pt:
                c = 9;
                break t;
              case F:
                c = 11;
                break t;
              case xt:
                c = 14;
                break t;
              case Vt:
                c = 16, a = null;
                break t;
            }
          c = 29, n = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = Qn(c, n, e, l), e.elementType = t, e.type = a, e.lanes = i, e;
  }
  function du(t, e, n, a) {
    return t = Qn(7, t, a, e), t.lanes = n, t;
  }
  function pc(t, e, n) {
    return t = Qn(6, t, null, e), t.lanes = n, t;
  }
  function jd(t) {
    var e = Qn(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function bc(t, e, n) {
    return e = Qn(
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
  var kd = /* @__PURE__ */ new WeakMap();
  function ya(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = kd.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: Rn(e)
      }, kd.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: Rn(e)
    };
  }
  var Hu = [], Lu = 0, Ro = null, Ti = 0, pa = [], ba = 0, Rl = null, Ga = 1, ja = "";
  function hl(t, e) {
    Hu[Lu++] = Ti, Hu[Lu++] = Ro, Ro = t, Ti = e;
  }
  function Vd(t, e, n) {
    pa[ba++] = Ga, pa[ba++] = ja, pa[ba++] = Rl, Rl = t;
    var a = Ga;
    t = ja;
    var l = 32 - Ct(a) - 1;
    a &= ~(1 << l), n += 1;
    var i = 32 - Ct(e) + l;
    if (30 < i) {
      var c = l - l % 5;
      i = (a & (1 << c) - 1).toString(32), a >>= c, l -= c, Ga = 1 << 32 - Ct(e) + l | n << l | a, ja = i + t;
    } else
      Ga = 1 << i | n << l | a, ja = t;
  }
  function Co(t) {
    t.return !== null && (hl(t, 1), Vd(t, 1, 0));
  }
  function Sc(t) {
    for (; t === Ro; )
      Ro = Hu[--Lu], Hu[Lu] = null, Ti = Hu[--Lu], Hu[Lu] = null;
    for (; t === Rl; )
      Rl = pa[--ba], pa[ba] = null, ja = pa[--ba], pa[ba] = null, Ga = pa[--ba], pa[ba] = null;
  }
  function Qd(t, e) {
    pa[ba++] = Ga, pa[ba++] = ja, pa[ba++] = Rl, Ga = e.id, ja = e.overflow, Rl = t;
  }
  var bn = null, Oe = null, Qt = !1, Cl = null, Sa = !1, xc = Error(s(519));
  function _l(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Oi(ya(e, t)), xc;
  }
  function Zd(t) {
    var e = t.stateNode, n = t.type, a = t.memoizedProps;
    switch (e[m] = t, e[y] = a, n) {
      case "dialog":
        Ft("cancel", e), Ft("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ft("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Ji.length; n++)
          Ft(Ji[n], e);
        break;
      case "source":
        Ft("error", e);
        break;
      case "img":
      case "image":
      case "link":
        Ft("error", e), Ft("load", e);
        break;
      case "details":
        Ft("toggle", e);
        break;
      case "input":
        Ft("invalid", e), Re(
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
        Ft("invalid", e);
        break;
      case "textarea":
        Ft("invalid", e), Xa(e, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || hm(e.textContent, n) ? (a.popover != null && (Ft("beforetoggle", e), Ft("toggle", e)), a.onScroll != null && Ft("scroll", e), a.onScrollEnd != null && Ft("scrollend", e), a.onClick != null && (e.onclick = ae), e = !0) : e = !1, e || _l(t, !0);
  }
  function _o(t) {
    for (bn = t.return; bn; )
      switch (bn.tag) {
        case 5:
        case 31:
        case 13:
          Sa = !1;
          return;
        case 27:
        case 3:
          Sa = !0;
          return;
        default:
          bn = bn.return;
      }
  }
  function qu(t) {
    if (t !== bn) return !1;
    if (!Qt) return _o(t), Qt = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || $r(t.type, t.memoizedProps)), n = !n), n && Oe && _l(t), _o(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Oe = _m(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Oe = _m(t);
    } else
      e === 27 ? (e = Oe, Jl(t.type) ? (t = of, of = null, Oe = t) : Oe = e) : Oe = bn ? wa(t.stateNode.nextSibling) : null;
    return !0;
  }
  function hu() {
    Oe = bn = null, Qt = !1;
  }
  function wc() {
    var t = Cl;
    return t !== null && (Jn === null ? Jn = t : Jn.push.apply(
      Jn,
      t
    ), Cl = null), t;
  }
  function Oi(t) {
    Cl === null ? Cl = [t] : Cl.push(t);
  }
  var Mc = Me(null), mu = null, ml = null;
  function Dl(t, e, n) {
    At(Mc, e._currentValue), e._currentValue = n;
  }
  function gl(t) {
    t._currentValue = Mc.current, me(Mc);
  }
  function Do(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function Ec(t, e, n, a) {
    var l = t.child;
    for (l !== null && (l.return = t); l !== null; ) {
      var i = l.dependencies;
      if (i !== null) {
        var c = l.child;
        i = i.firstContext;
        t: for (; i !== null; ) {
          var d = i;
          i = l;
          for (var p = 0; p < e.length; p++)
            if (d.context === e[p]) {
              i.lanes |= n, d = i.alternate, d !== null && (d.lanes |= n), Do(
                i.return,
                n,
                t
              ), a || (c = null);
              break t;
            }
          i = d.next;
        }
      } else if (l.tag === 18) {
        if (c = l.return, c === null) throw Error(s(341));
        c.lanes |= n, i = c.alternate, i !== null && (i.lanes |= n), Do(c, n, t), c = null;
      } else
        l.tag === 13 && l.memoizedState !== null && l.memoizedState.dehydrated === null ? (l.lanes |= n, c = l.alternate, c !== null && (c.lanes |= n), Do(
          l.return,
          n,
          t
        ), c = l.child, c = c !== null ? c.sibling : null) : c = l.child;
      if (c !== null) c.return = l;
      else
        for (c = l; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (l = c.sibling, l !== null) {
            l.return = c.return, c = l;
            break;
          }
          c = c.return;
        }
      l = c;
    }
  }
  function gu(t, e, n, a) {
    t = null;
    for (var l = e, i = !1; l !== null; ) {
      if (!i) {
        if ((l.flags & 524288) !== 0) i = !0;
        else if ((l.flags & 262144) !== 0) break;
      }
      if (l.tag === 10) {
        var c = l.alternate;
        if (c === null) throw Error(s(387));
        if (c = c.memoizedProps, c !== null) {
          var d = l.type;
          na(l.pendingProps.value, c.value) || (t !== null ? t.push(d) : t = [d]);
        }
      } else if (l === Pe.current) {
        if (c = l.alternate, c === null) throw Error(s(387));
        c.memoizedState.memoizedState !== l.memoizedState.memoizedState && (t !== null ? t.push(ci) : t = [ci]);
      }
      l = l.return;
    }
    return t !== null && Ec(
      e,
      t,
      n,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Bo(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!na(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function vu(t) {
    mu = t, ml = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function Mn(t) {
    return Kd(mu, t);
  }
  function Uo(t, e) {
    return mu === null && vu(t), Kd(t, e);
  }
  function Kd(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, ml === null) {
      if (t === null) throw Error(s(308));
      ml = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else ml = ml.next = e;
    return n;
  }
  var Qy = typeof AbortController < "u" ? AbortController : function() {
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
  }, Zy = u.unstable_scheduleCallback, Ky = u.unstable_NormalPriority, nn = {
    $$typeof: dt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Tc() {
    return {
      controller: new Qy(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function zi(t) {
    t.refCount--, t.refCount === 0 && Zy(Ky, function() {
      t.controller.abort();
    });
  }
  function Jd(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Ai = null;
  function Jy(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Ni = null, Oc = 0, yu = 0, Yu = null;
  function Fy(t, e) {
    if (Ni === null) {
      var n = Ni = [];
      Oc = 0, yu = jr(), Yu = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Oc++, e.then(Fd, Fd), e;
  }
  function Fd() {
    if (--Oc === 0 && (Ai = null, Ni !== null)) {
      Yu !== null && (Yu.status = "fulfilled");
      var t = Ni;
      Ni = null, yu = 0, Yu = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function Wy(t, e) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(l) {
        n.push(l);
      }
    };
    return t.then(
      function() {
        a.status = "fulfilled", a.value = e;
        for (var l = 0; l < n.length; l++) (0, n[l])(e);
      },
      function(l) {
        for (a.status = "rejected", a.reason = l, l = 0; l < n.length; l++)
          (0, n[l])(void 0);
      }
    ), a;
  }
  var Wd = ht.S;
  ht.S = function(t, e) {
    if (j0 = cn(), typeof e == "object" && e !== null && typeof e.then == "function" && Fy(t, e), Ai !== null)
      for (var n = ai; n !== null; )
        Jd(n, Ai), n = n.next;
    if (n = t.types, n !== null) {
      for (var a = ai; a !== null; )
        Jd(a, n), a = a.next;
      if (yu !== 0) {
        a = Ai, a === null && (a = Ai = []);
        for (var l = 0; l < n.length; l++) {
          var i = n[l];
          a.indexOf(i) === -1 && a.push(i);
        }
      }
    }
    Wd !== null && Wd(t, e);
  };
  var pu = Me(null);
  function zc() {
    var t = pu.current;
    return t !== null ? t : we.pooledCache;
  }
  function Ho(t, e) {
    e === null ? At(pu, pu.current) : At(pu, e.pool);
  }
  function $d() {
    var t = zc();
    return t === null ? null : { parent: nn._currentValue, pool: t };
  }
  var Xu = Error(s(460)), Ac = Error(s(474)), Lo = Error(s(542)), qo = { then: function() {
  } };
  function Id(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Pd(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(ae, ae), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, eh(t), t === void 0 && !("reason" in e) ? Error(s(600)) : t;
      default:
        if (typeof e.status == "string") e.then(ae, ae);
        else {
          if (t = we, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
          t = e, t.status = "pending", t.then(
            function(a) {
              if (e.status === "pending") {
                var l = e;
                l.status = "fulfilled", l.value = a;
              }
            },
            function(a) {
              if (e.status === "pending") {
                var l = e;
                l.status = "rejected", l.reason = a;
              }
            }
          );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw t = e.reason, eh(t), t;
        }
        throw Su = e, Xu;
    }
  }
  function bu(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Su = n, Xu) : n;
    }
  }
  var Su = null;
  function th() {
    if (Su === null) throw Error(s(459));
    var t = Su;
    return Su = null, t;
  }
  function eh(t) {
    if (t === Xu || t === Lo)
      throw Error(s(483));
  }
  var Gu = null, Ri = 0;
  function Yo(t) {
    var e = Ri;
    return Ri += 1, Gu === null && (Gu = []), Pd(Gu, t, e);
  }
  function Bl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function Xo(t, e) {
    throw e.$$typeof === ft ? Error(s(525)) : (t = Object.prototype.toString.call(e), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function nh(t) {
    function e(A, O) {
      if (t) {
        var R = A.deletions;
        R === null ? (A.deletions = [O], A.flags |= 16) : R.push(O);
      }
    }
    function n(A, O) {
      if (!t) return null;
      for (; O !== null; )
        e(A, O), O = O.sibling;
      return null;
    }
    function a(A) {
      for (var O = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? O.set(A.index, A) : O.set(A.key, A), A = A.sibling;
      return O;
    }
    function l(A, O) {
      return A = dl(A, O), A.index = 0, A.sibling = null, A;
    }
    function i(A, O, R) {
      return A.index = R, t ? (R = A.alternate, R !== null ? (R = R.index, R < O ? (A.flags |= 2, O) : R) : (A.flags |= 134217730, O)) : (A.flags |= 1048576, O);
    }
    function c(A) {
      return t && A.alternate === null && (A.flags |= 134217730), A;
    }
    function d(A, O, R, j) {
      return O === null || O.tag !== 6 ? (O = pc(R, A.mode, j), O.return = A, O) : (O = l(O, R), O.return = A, O);
    }
    function p(A, O, R, j) {
      var mt = R.type;
      return mt === Zt ? (A = D(
        A,
        O,
        R.props.children,
        j,
        R.key
      ), Bl(A, R), A) : O !== null && (O.elementType === mt || typeof mt == "object" && mt !== null && mt.$$typeof === Vt && bu(mt) === O.type) ? (O = l(O, R.props), Bl(O, R), O.return = A, O) : (O = No(
        R.type,
        R.key,
        R.props,
        null,
        A.mode,
        j
      ), Bl(O, R), O.return = A, O);
    }
    function N(A, O, R, j) {
      return O === null || O.tag !== 4 || O.stateNode.containerInfo !== R.containerInfo || O.stateNode.implementation !== R.implementation ? (O = bc(R, A.mode, j), O.return = A, O) : (O = l(O, R.children || []), O.return = A, O);
    }
    function D(A, O, R, j, mt) {
      return O === null || O.tag !== 7 ? (O = du(
        R,
        A.mode,
        j,
        mt
      ), O.return = A, O) : (O = l(O, R), O.return = A, O);
    }
    function k(A, O, R) {
      if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint")
        return O = pc(
          "" + O,
          A.mode,
          R
        ), O.return = A, O;
      if (typeof O == "object" && O !== null) {
        switch (O.$$typeof) {
          case Lt:
            return R = No(
              O.type,
              O.key,
              O.props,
              null,
              A.mode,
              R
            ), Bl(R, O), R.return = A, R;
          case Pt:
            return O = bc(
              O,
              A.mode,
              R
            ), O.return = A, O;
          case Vt:
            return O = bu(O), k(A, O, R);
        }
        if (Bt(O) || yt(O))
          return O = du(
            O,
            A.mode,
            R,
            null
          ), O.return = A, O;
        if (typeof O.then == "function")
          return k(A, Yo(O), R);
        if (O.$$typeof === dt)
          return k(
            A,
            Uo(A, O),
            R
          );
        Xo(A, O);
      }
      return null;
    }
    function z(A, O, R, j) {
      var mt = O !== null ? O.key : null;
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return mt !== null ? null : d(A, O, "" + R, j);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case Lt:
            return R.key === mt ? p(A, O, R, j) : null;
          case Pt:
            return R.key === mt ? N(A, O, R, j) : null;
          case Vt:
            return R = bu(R), z(A, O, R, j);
        }
        if (Bt(R) || yt(R))
          return mt !== null ? null : D(A, O, R, j, null);
        if (typeof R.then == "function")
          return z(
            A,
            O,
            Yo(R),
            j
          );
        if (R.$$typeof === dt)
          return z(
            A,
            O,
            Uo(A, R),
            j
          );
        Xo(A, R);
      }
      return null;
    }
    function C(A, O, R, j, mt) {
      if (typeof j == "string" && j !== "" || typeof j == "number" || typeof j == "bigint")
        return A = A.get(R) || null, d(O, A, "" + j, mt);
      if (typeof j == "object" && j !== null) {
        switch (j.$$typeof) {
          case Lt:
            return A = A.get(
              j.key === null ? R : j.key
            ) || null, p(O, A, j, mt);
          case Pt:
            return A = A.get(
              j.key === null ? R : j.key
            ) || null, N(O, A, j, mt);
          case Vt:
            return j = bu(j), C(
              A,
              O,
              R,
              j,
              mt
            );
        }
        if (Bt(j) || yt(j))
          return A = A.get(R) || null, D(O, A, j, mt, null);
        if (typeof j.then == "function")
          return C(
            A,
            O,
            R,
            Yo(j),
            mt
          );
        if (j.$$typeof === dt)
          return C(
            A,
            O,
            R,
            Uo(O, j),
            mt
          );
        Xo(O, j);
      }
      return null;
    }
    function ot(A, O, R, j) {
      for (var mt = null, It = null, Et = O, Rt = O = 0, un = null; Et !== null && Rt < R.length; Rt++) {
        Et.index > Rt ? (un = Et, Et = null) : un = Et.sibling;
        var ne = z(
          A,
          Et,
          R[Rt],
          j
        );
        if (ne === null) {
          Et === null && (Et = un);
          break;
        }
        t && Et && ne.alternate === null && e(A, Et), O = i(ne, O, Rt), It === null ? mt = ne : It.sibling = ne, It = ne, Et = un;
      }
      if (Rt === R.length)
        return n(A, Et), Qt && hl(A, Rt), mt;
      if (Et === null) {
        for (; Rt < R.length; Rt++)
          Et = k(A, R[Rt], j), Et !== null && (O = i(
            Et,
            O,
            Rt
          ), It === null ? mt = Et : It.sibling = Et, It = Et);
        return Qt && hl(A, Rt), mt;
      }
      for (Et = a(Et); Rt < R.length; Rt++)
        un = C(
          Et,
          A,
          Rt,
          R[Rt],
          j
        ), un !== null && (t && (ne = un.alternate, ne !== null && Et.delete(ne.key === null ? Rt : ne.key)), O = i(
          un,
          O,
          Rt
        ), It === null ? mt = un : It.sibling = un, It = un);
      return t && Et.forEach(function(Pl) {
        return e(A, Pl);
      }), Qt && hl(A, Rt), mt;
    }
    function gt(A, O, R, j) {
      if (R == null) throw Error(s(151));
      for (var mt = null, It = null, Et = O, Rt = O = 0, un = null, ne = R.next(); Et !== null && !ne.done; Rt++, ne = R.next()) {
        Et.index > Rt ? (un = Et, Et = null) : un = Et.sibling;
        var Pl = z(A, Et, ne.value, j);
        if (Pl === null) {
          Et === null && (Et = un);
          break;
        }
        t && Et && Pl.alternate === null && e(A, Et), O = i(Pl, O, Rt), It === null ? mt = Pl : It.sibling = Pl, It = Pl, Et = un;
      }
      if (ne.done)
        return n(A, Et), Qt && hl(A, Rt), mt;
      if (Et === null) {
        for (; !ne.done; Rt++, ne = R.next())
          ne = k(A, ne.value, j), ne !== null && (O = i(ne, O, Rt), It === null ? mt = ne : It.sibling = ne, It = ne);
        return Qt && hl(A, Rt), mt;
      }
      for (Et = a(Et); !ne.done; Rt++, ne = R.next())
        ne = C(Et, A, Rt, ne.value, j), ne !== null && (t && (un = ne.alternate, un !== null && Et.delete(
          un.key === null ? Rt : un.key
        )), O = i(ne, O, Rt), It === null ? mt = ne : It.sibling = ne, It = ne);
      return t && Et.forEach(function(Rp) {
        return e(A, Rp);
      }), Qt && hl(A, Rt), mt;
    }
    function Xt(A, O, R, j) {
      if (typeof R == "object" && R !== null && R.type === Zt && R.key === null && R.props.ref === void 0 && (R = R.props.children), typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case Lt:
            t: {
              for (var mt = R.key; O !== null; ) {
                if (O.key === mt) {
                  if (mt = R.type, mt === Zt) {
                    if (O.tag === 7) {
                      n(
                        A,
                        O.sibling
                      ), j = l(
                        O,
                        R.props.children
                      ), Bl(j, R), j.return = A, A = j;
                      break t;
                    }
                  } else if (O.elementType === mt || typeof mt == "object" && mt !== null && mt.$$typeof === Vt && bu(mt) === O.type) {
                    n(
                      A,
                      O.sibling
                    ), j = l(O, R.props), Bl(j, R), j.return = A, A = j;
                    break t;
                  }
                  n(A, O);
                  break;
                } else e(A, O);
                O = O.sibling;
              }
              R.type === Zt ? (j = du(
                R.props.children,
                A.mode,
                j,
                R.key
              ), Bl(j, R), j.return = A, A = j) : (j = No(
                R.type,
                R.key,
                R.props,
                null,
                A.mode,
                j
              ), Bl(j, R), j.return = A, A = j);
            }
            return c(A);
          case Pt:
            t: {
              for (mt = R.key; O !== null; ) {
                if (O.key === mt)
                  if (O.tag === 4 && O.stateNode.containerInfo === R.containerInfo && O.stateNode.implementation === R.implementation) {
                    n(
                      A,
                      O.sibling
                    ), j = l(O, R.children || []), j.return = A, A = j;
                    break t;
                  } else {
                    n(A, O);
                    break;
                  }
                else e(A, O);
                O = O.sibling;
              }
              j = bc(R, A.mode, j), j.return = A, A = j;
            }
            return c(A);
          case Vt:
            return R = bu(R), Xt(
              A,
              O,
              R,
              j
            );
        }
        if (Bt(R))
          return ot(
            A,
            O,
            R,
            j
          );
        if (yt(R)) {
          if (mt = yt(R), typeof mt != "function") throw Error(s(150));
          return R = mt.call(R), gt(
            A,
            O,
            R,
            j
          );
        }
        if (typeof R.then == "function")
          return Xt(
            A,
            O,
            Yo(R),
            j
          );
        if (R.$$typeof === dt)
          return Xt(
            A,
            O,
            Uo(A, R),
            j
          );
        Xo(A, R);
      }
      return typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint" ? (R = "" + R, O !== null && O.tag === 6 ? (n(A, O.sibling), j = l(O, R), j.return = A, A = j) : (n(A, O), j = pc(R, A.mode, j), j.return = A, A = j), c(A)) : n(A, O);
    }
    return function(A, O, R, j) {
      try {
        Ri = 0;
        var mt = Xt(
          A,
          O,
          R,
          j
        );
        return Gu = null, mt;
      } catch (Et) {
        if (Et === Xu || Et === Lo) throw Et;
        var It = Qn(29, Et, null, A.mode);
        return It.lanes = j, It.return = A, It;
      }
    };
  }
  var xu = nh(!0), ah = nh(!1), Ul = !1;
  function Nc(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rc(t, e) {
    t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Hl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ll(t, e, n) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (oe & 2) !== 0) {
      var l = a.pending;
      return l === null ? e.next = e : (e.next = l.next, l.next = e), a.pending = e, e = Ao(t), Xd(t, null, n), e;
    }
    return zo(t, a, e, n), Ao(t);
  }
  function Ci(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, je(t, n);
    }
  }
  function Cc(t, e) {
    var n = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var l = null, i = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var c = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          i === null ? l = i = c : i = i.next = c, n = n.next;
        } while (n !== null);
        i === null ? l = i = e : i = i.next = e;
      } else l = i = e;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: l,
        lastBaseUpdate: i,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var _c = !1;
  function _i() {
    if (_c) {
      var t = Yu;
      if (t !== null) throw t;
    }
  }
  function Di(t, e, n, a) {
    _c = !1;
    var l = t.updateQueue;
    Ul = !1;
    var i = l.firstBaseUpdate, c = l.lastBaseUpdate, d = l.shared.pending;
    if (d !== null) {
      l.shared.pending = null;
      var p = d, N = p.next;
      p.next = null, c === null ? i = N : c.next = N, c = p;
      var D = t.alternate;
      D !== null && (D = D.updateQueue, d = D.lastBaseUpdate, d !== c && (d === null ? D.firstBaseUpdate = N : d.next = N, D.lastBaseUpdate = p));
    }
    if (i !== null) {
      var k = l.baseState;
      c = 0, D = N = p = null, d = i;
      do {
        var z = d.lane & -536870913, C = z !== d.lane;
        if (C ? ($t & z) === z : (a & z) === z) {
          z !== 0 && z === yu && (_c = !0), D !== null && (D = D.next = {
            lane: 0,
            tag: d.tag,
            payload: d.payload,
            callback: null,
            next: null
          });
          t: {
            var ot = t, gt = d;
            z = e;
            var Xt = n;
            switch (gt.tag) {
              case 1:
                if (ot = gt.payload, typeof ot == "function") {
                  k = ot.call(Xt, k, z);
                  break t;
                }
                k = ot;
                break t;
              case 3:
                ot.flags = ot.flags & -65537 | 128;
              case 0:
                if (ot = gt.payload, z = typeof ot == "function" ? ot.call(Xt, k, z) : ot, z == null) break t;
                k = ct({}, k, z);
                break t;
              case 2:
                Ul = !0;
            }
          }
          z = d.callback, z !== null && (t.flags |= 64, C && (t.flags |= 8192), C = l.callbacks, C === null ? l.callbacks = [z] : C.push(z));
        } else
          C = {
            lane: z,
            tag: d.tag,
            payload: d.payload,
            callback: d.callback,
            next: null
          }, D === null ? (N = D = C, p = k) : D = D.next = C, c |= z;
        if (d = d.next, d === null) {
          if (d = l.shared.pending, d === null)
            break;
          C = d, d = C.next, C.next = null, l.lastBaseUpdate = C, l.shared.pending = null;
        }
      } while (!0);
      D === null && (p = k), l.baseState = p, l.firstBaseUpdate = N, l.lastBaseUpdate = D, i === null && (l.shared.lanes = 0), Vl |= c, t.lanes = c, t.memoizedState = k;
    }
  }
  function lh(t, e) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(e);
  }
  function uh(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        lh(n[t], e);
  }
  var ql = Me(null), Go = Me(0);
  function ih(t, e) {
    t = Sl, At(Go, t), At(ql, e), Sl = t | e.baseLanes;
  }
  function Dc() {
    At(Go, Sl), At(ql, ql.current);
  }
  function Bc() {
    Sl = Go.current, me(ql), me(Go);
  }
  var En = Me(null), Bn = null;
  function Yl(t) {
    var e = t.alternate;
    At(Tn, Tn.current & 1), At(En, t), Bn === null && (e === null || ql.current !== null || e.memoizedState !== null) && (Bn = t);
  }
  function Uc(t) {
    At(Tn, Tn.current), At(En, t), Bn === null && (Bn = t);
  }
  function oh(t) {
    t.tag === 22 ? (At(Tn, Tn.current), At(En, t), Bn === null && (Bn = t)) : Xl();
  }
  function Xl() {
    At(Tn, Tn.current), At(En, En.current);
  }
  function aa(t) {
    me(En), Bn === t && (Bn = null), me(Tn);
  }
  var Tn = Me(0);
  function Bi(t, e) {
    At(En, En.current), At(Tn, e);
  }
  function Hc(t) {
    me(Tn), me(En), Bn === t && (Bn = null);
  }
  function jo(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || lf(n) || uf(n)))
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
  var vl = 0, Yt = null, pe = null, an = null, ko = !1, ju = !1, wu = !1, Vo = 0, Ui = 0, ku = null, $y = 0;
  function Ze() {
    throw Error(s(321));
  }
  function Lc(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!na(t[n], e[n])) return !1;
    return !0;
  }
  function qc(t, e, n, a, l, i) {
    return vl = i, Yt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ht.H = t === null || t.memoizedState === null ? Vh : Qh, wu = !1, i = n(a, l), wu = !1, ju && (i = ch(
      e,
      n,
      a,
      l
    )), sh(t), i;
  }
  function sh(t) {
    ht.H = $o;
    var e = pe !== null && pe.next !== null;
    if (vl = 0, an = pe = Yt = null, ko = !1, Ui = 0, ku = null, e) throw Error(s(300));
    t === null || ln || (t = t.dependencies, t !== null && Bo(t) && (ln = !0));
  }
  function ch(t, e, n, a) {
    Yt = t;
    var l = 0;
    do {
      if (ju && (ku = null), Ui = 0, ju = !1, 25 <= l) throw Error(s(301));
      if (l += 1, an = pe = null, t.updateQueue != null) {
        var i = t.updateQueue;
        i.lastEffect = null, i.events = null, i.stores = null, i.memoCache != null && (i.memoCache.index = 0);
      }
      ht.H = u1, i = e(n, a);
    } while (ju);
    return i;
  }
  function Iy() {
    var t = ht.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Hi(e) : e, t = t.useState()[0], (pe !== null ? pe.memoizedState : null) !== t && (Yt.flags |= 1024), e;
  }
  function Yc() {
    var t = Vo !== 0;
    return Vo = 0, t;
  }
  function Xc(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function Gc(t) {
    if (ko) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      ko = !1;
    }
    vl = 0, an = pe = Yt = null, ju = !1, Ui = Vo = 0, ku = null;
  }
  function Gn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return an === null ? Yt.memoizedState = an = t : an = an.next = t, an;
  }
  function Ie() {
    if (pe === null) {
      var t = Yt.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = pe.next;
    var e = an === null ? Yt.memoizedState : an.next;
    if (e !== null)
      an = e, pe = t;
    else {
      if (t === null)
        throw Yt.alternate === null ? Error(s(467)) : Error(s(310));
      pe = t, t = {
        memoizedState: pe.memoizedState,
        baseState: pe.baseState,
        baseQueue: pe.baseQueue,
        queue: pe.queue,
        next: null
      }, an === null ? Yt.memoizedState = an = t : an = an.next = t;
    }
    return an;
  }
  function Qo() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hi(t) {
    var e = Ui;
    return Ui += 1, ku === null && (ku = []), t = Pd(ku, t, e), e = Yt, (an === null ? e.memoizedState : an.next) === null && (e = e.alternate, ht.H = e === null || e.memoizedState === null ? Vh : Qh), t;
  }
  function Zo(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Hi(t);
      if (t.$$typeof === J) return;
      if (t.$$typeof === dt) return Mn(t);
    }
    throw Error(s(438, String(t)));
  }
  function jc(t) {
    var e = null, n = Yt.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var a = Yt.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(l) {
          return l.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = Qo(), Yt.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++)
        n[a] = _e;
    return e.index++, n;
  }
  function yl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Ko(t) {
    var e = Ie();
    return kc(e, pe, t);
  }
  function kc(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = n;
    var l = t.baseQueue, i = a.pending;
    if (i !== null) {
      if (l !== null) {
        var c = l.next;
        l.next = i.next, i.next = c;
      }
      e.baseQueue = l = i, a.pending = null;
    }
    if (i = t.baseState, l === null) t.memoizedState = i;
    else {
      e = l.next;
      var d = c = null, p = null, N = e, D = !1;
      do {
        var k = N.lane & -536870913;
        if (k !== N.lane ? ($t & k) === k : (vl & k) === k) {
          var z = N.revertLane;
          if (z === 0)
            p !== null && (p = p.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), k === yu && (D = !0);
          else if ((vl & z) === z) {
            N = N.next, z === yu && (D = !0);
            continue;
          } else
            k = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, p === null ? (d = p = k, c = i) : p = p.next = k, Yt.lanes |= z, Vl |= z;
          k = N.action, wu && n(i, k), i = N.hasEagerState ? N.eagerState : n(i, k);
        } else
          z = {
            lane: k,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, p === null ? (d = p = z, c = i) : p = p.next = z, Yt.lanes |= k, Vl |= k;
        N = N.next;
      } while (N !== null && N !== e);
      if (p === null ? c = i : p.next = d, !na(i, t.memoizedState) && (ln = !0, D && (n = Yu, n !== null)))
        throw n;
      t.memoizedState = i, t.baseState = c, t.baseQueue = p, a.lastRenderedState = i;
    }
    return l === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function Vc(t) {
    var e = Ie(), n = e.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch, l = n.pending, i = e.memoizedState;
    if (l !== null) {
      n.pending = null;
      var c = l = l.next;
      do
        i = t(i, c.action), c = c.next;
      while (c !== l);
      na(i, e.memoizedState) || (ln = !0), e.memoizedState = i, e.baseQueue === null && (e.baseState = i), n.lastRenderedState = i;
    }
    return [i, a];
  }
  function rh(t, e, n) {
    var a = Yt, l = Ie(), i = Qt;
    if (i) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = e();
    var c = !na(
      (pe || l).memoizedState,
      n
    );
    if (c && (l.memoizedState = n, ln = !0), l = l.queue, Kc(hh.bind(null, a, l, t), [
      t
    ]), t = l.getSnapshot !== e || c || an !== null && (an.memoizedState.tag & 1) !== 0, Vu(
      t ? 9 : 8,
      { destroy: void 0 },
      dh.bind(null, a, l, n, e),
      null
    ), t) {
      if (a.flags |= 2048, we === null) throw Error(s(349));
      i || (vl & 127) !== 0 || fh(a, e, n);
    }
    return n;
  }
  function fh(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = Yt.updateQueue, e === null ? (e = Qo(), Yt.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function dh(t, e, n, a) {
    e.value = n, e.getSnapshot = a, mh(e) && gh(t);
  }
  function hh(t, e, n) {
    return n(function() {
      mh(e) && gh(t);
    });
  }
  function mh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !na(t, n);
    } catch {
      return !0;
    }
  }
  function gh(t) {
    var e = fu(t, 2);
    e !== null && Fn(e, t, 2);
  }
  function Qc(t) {
    var e = Gn();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), wu) {
        Pn(!0);
        try {
          n();
        } finally {
          Pn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: yl,
      lastRenderedState: t
    }, e;
  }
  function vh(t, e, n, a) {
    return t.baseState = n, kc(
      t,
      pe,
      typeof a == "function" ? a : yl
    );
  }
  function Py(t, e, n, a, l) {
    if (Wo(t)) throw Error(s(485));
    if (t = e.action, t !== null) {
      var i = {
        payload: l,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          i.listeners.push(c);
        }
      };
      ht.T !== null ? n(!0) : i.isTransition = !1, a(i), n = e.pending, n === null ? (i.next = e.pending = i, yh(e, i)) : (i.next = n.next, e.pending = n.next = i);
    }
  }
  function yh(t, e) {
    var n = e.action, a = e.payload, l = t.state;
    if (e.isTransition) {
      var i = ht.T, c = {};
      c.types = i !== null ? i.types : null, ht.T = c;
      try {
        var d = n(l, a), p = ht.S;
        p !== null && p(c, d), ph(t, e, d);
      } catch (N) {
        Zc(t, e, N);
      } finally {
        i !== null && c.types !== null && (i.types = c.types), ht.T = i;
      }
    } else
      try {
        i = n(l, a), ph(t, e, i);
      } catch (N) {
        Zc(t, e, N);
      }
  }
  function ph(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        bh(t, e, a);
      },
      function(a) {
        return Zc(t, e, a);
      }
    ) : bh(t, e, n);
  }
  function bh(t, e, n) {
    e.status = "fulfilled", e.value = n, Sh(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, yh(t, n)));
  }
  function Zc(t, e, n) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = n, Sh(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function Sh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function xh(t, e) {
    return e;
  }
  function wh(t, e) {
    if (Qt) {
      var n = we.formState;
      if (n !== null) {
        t: {
          var a = Yt;
          if (Qt) {
            if (Oe) {
              e: {
                for (var l = Oe, i = Sa; l.nodeType !== 8; ) {
                  if (!i) {
                    l = null;
                    break e;
                  }
                  if (l = wa(
                    l.nextSibling
                  ), l === null) {
                    l = null;
                    break e;
                  }
                }
                i = l.data, l = i === "F!" || i === "F" ? l : null;
              }
              if (l) {
                Oe = wa(
                  l.nextSibling
                ), a = l.data === "F!";
                break t;
              }
            }
            _l(a);
          }
          a = !1;
        }
        a && (e = n[0]);
      }
    }
    return n = Gn(), n.memoizedState = n.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: xh,
      lastRenderedState: e
    }, n.queue = a, n = Gh.bind(
      null,
      Yt,
      a
    ), a.dispatch = n, a = Qc(!1), i = Ic.bind(
      null,
      Yt,
      !1,
      a.queue
    ), a = Gn(), l = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = l, n = Py.bind(
      null,
      Yt,
      l,
      i,
      n
    ), l.dispatch = n, a.memoizedState = t, [e, n, !1];
  }
  function Mh(t) {
    var e = Ie();
    return Eh(e, pe, t);
  }
  function Eh(t, e, n) {
    if (e = kc(
      t,
      e,
      xh
    )[0], t = Ko(yl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Hi(e);
      } catch (c) {
        throw c === Xu ? Lo : c;
      }
    else a = e;
    e = Ie();
    var l = e.queue, i = l.dispatch;
    return n !== e.memoizedState && (Yt.flags |= 2048, Vu(
      9,
      { destroy: void 0 },
      t1.bind(null, l, n),
      null
    )), [a, i, t];
  }
  function t1(t, e) {
    t.action = e;
  }
  function Th(t) {
    var e = Ie(), n = pe;
    if (n !== null)
      return Eh(e, n, t);
    Ie(), e = e.memoizedState, n = Ie();
    var a = n.queue.dispatch;
    return n.memoizedState = t, [e, a, !1];
  }
  function Vu(t, e, n, a) {
    return t = { tag: t, create: n, deps: a, inst: e, next: null }, e = Yt.updateQueue, e === null && (e = Qo(), Yt.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (a = n.next, n.next = t, t.next = a, e.lastEffect = t), t;
  }
  function Oh() {
    return Ie().memoizedState;
  }
  function Jo(t, e, n, a) {
    var l = Gn();
    Yt.flags |= t, l.memoizedState = Vu(
      1 | e,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function Fo(t, e, n, a) {
    var l = Ie();
    a = a === void 0 ? null : a;
    var i = l.memoizedState.inst;
    pe !== null && a !== null && Lc(a, pe.memoizedState.deps) ? l.memoizedState = Vu(e, i, n, a) : (Yt.flags |= t, l.memoizedState = Vu(
      1 | e,
      i,
      n,
      a
    ));
  }
  function zh(t, e) {
    Jo(8390656, 8, t, e);
  }
  function Kc(t, e) {
    Fo(2048, 8, t, e);
  }
  function e1(t) {
    Yt.flags |= 4;
    var e = Yt.updateQueue;
    if (e === null)
      e = Qo(), Yt.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function Ah(t) {
    var e = Ie().memoizedState;
    return e1({ ref: e, nextImpl: t }), function() {
      if ((oe & 2) !== 0) throw Error(s(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function Nh(t, e) {
    return Fo(4, 2, t, e);
  }
  function Rh(t, e) {
    return Fo(4, 4, t, e);
  }
  function Ch(t, e) {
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
  function _h(t, e, n) {
    n = n != null ? n.concat([t]) : null, Fo(4, 4, Ch.bind(null, e, t), n);
  }
  function Jc() {
  }
  function Dh(t, e) {
    var n = Ie();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && Lc(e, a[1]) ? a[0] : (n.memoizedState = [t, e], t);
  }
  function Bh(t, e) {
    var n = Ie();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && Lc(e, a[1]))
      return a[0];
    if (a = t(), wu) {
      Pn(!0);
      try {
        t();
      } finally {
        Pn(!1);
      }
    }
    return n.memoizedState = [a, e], a;
  }
  function Fc(t, e, n) {
    return n === void 0 || (vl & 1073741824) !== 0 && ($t & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = V0(), Yt.lanes |= t, Vl |= t, n);
  }
  function Uh(t, e, n, a) {
    return na(n, e) ? n : ql.current !== null ? (t = Fc(t, n, a), na(t, e) || (ln = !0), t) : (vl & 106) === 0 || (vl & 1073741824) !== 0 && ($t & 261930) === 0 ? (ln = !0, t.memoizedState = n) : (t = V0(), Yt.lanes |= t, Vl |= t, e);
  }
  function Hh(t, e, n, a, l) {
    var i = wt.p;
    wt.p = i !== 0 && 8 > i ? i : 8;
    var c = ht.T, d = {};
    d.types = c !== null ? c.types : null, ht.T = d, Ic(t, !1, e, n);
    try {
      var p = l(), N = ht.S;
      if (N !== null && N(d, p), p !== null && typeof p == "object" && typeof p.then == "function") {
        var D = Wy(
          p,
          a
        );
        Li(
          t,
          e,
          D,
          oa(t)
        );
      } else
        Li(
          t,
          e,
          a,
          oa(t)
        );
    } catch (k) {
      Li(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: k },
        oa()
      );
    } finally {
      wt.p = i, c !== null && d.types !== null && (c.types = d.types), ht.T = c;
    }
  }
  function n1() {
  }
  function Wc(t, e, n, a) {
    if (t.tag !== 5) throw Error(s(476));
    var l = Lh(t).queue;
    Hh(
      t,
      l,
      e,
      hn,
      n === null ? n1 : function() {
        return qh(t), n(a);
      }
    );
  }
  function Lh(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: hn,
      baseState: hn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: yl,
        lastRenderedState: hn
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
        lastRenderedReducer: yl,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function qh(t) {
    var e = Lh(t);
    e.next === null && (e = t.alternate.memoizedState), Li(
      t,
      e.next.queue,
      {},
      oa()
    );
  }
  function $c() {
    return Mn(ci);
  }
  function Yh() {
    return Ie().memoizedState;
  }
  function Xh() {
    return Ie().memoizedState;
  }
  function a1(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = oa();
          t = Hl(n);
          var a = Ll(e, t, n);
          a !== null && (Fn(a, e, n), Ci(a, e, n)), e = { cache: Tc() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function l1(t, e, n) {
    var a = oa();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wo(t) ? jh(e, n) : (n = vc(t, e, n, a), n !== null && (Fn(n, t, a), kh(n, e, a)));
  }
  function Gh(t, e, n) {
    var a = oa();
    Li(t, e, n, a);
  }
  function Li(t, e, n, a) {
    var l = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Wo(t)) jh(e, l);
    else {
      var i = t.alternate;
      if (t.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer, i !== null))
        try {
          var c = e.lastRenderedState, d = i(c, n);
          if (l.hasEagerState = !0, l.eagerState = d, na(d, c))
            return zo(t, e, l, 0), we === null && Oo(), !1;
        } catch {
        }
      if (n = vc(t, e, l, a), n !== null)
        return Fn(n, t, a), kh(n, e, a), !0;
    }
    return !1;
  }
  function Ic(t, e, n, a) {
    if (a = {
      lane: 2,
      revertLane: jr(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Wo(t)) {
      if (e) throw Error(s(479));
    } else
      e = vc(
        t,
        n,
        a,
        2
      ), e !== null && Fn(e, t, 2);
  }
  function Wo(t) {
    var e = t.alternate;
    return t === Yt || e !== null && e === Yt;
  }
  function jh(t, e) {
    ju = ko = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function kh(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, je(t, n);
    }
  }
  var $o = {
    readContext: Mn,
    use: Zo,
    useCallback: Ze,
    useContext: Ze,
    useEffect: Ze,
    useImperativeHandle: Ze,
    useLayoutEffect: Ze,
    useInsertionEffect: Ze,
    useMemo: Ze,
    useReducer: Ze,
    useRef: Ze,
    useState: Ze,
    useDebugValue: Ze,
    useDeferredValue: Ze,
    useTransition: Ze,
    useSyncExternalStore: Ze,
    useId: Ze,
    useHostTransitionStatus: Ze,
    useFormState: Ze,
    useActionState: Ze,
    useOptimistic: Ze,
    useMemoCache: Ze,
    useCacheRefresh: Ze,
    useEffectEvent: Ze
  }, Vh = {
    readContext: Mn,
    use: Zo,
    useCallback: function(t, e) {
      return Gn().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: Mn,
    useEffect: zh,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, Jo(
        4194308,
        4,
        Ch.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return Jo(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      Jo(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = Gn();
      e = e === void 0 ? null : e;
      var a = t();
      if (wu) {
        Pn(!0);
        try {
          t();
        } finally {
          Pn(!1);
        }
      }
      return n.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, n) {
      var a = Gn();
      if (n !== void 0) {
        var l = n(e);
        if (wu) {
          Pn(!0);
          try {
            n(e);
          } finally {
            Pn(!1);
          }
        }
      } else l = e;
      return a.memoizedState = a.baseState = l, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: l
      }, a.queue = t, t = t.dispatch = l1.bind(
        null,
        Yt,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = Gn();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = Qc(t);
      var e = t.queue, n = Gh.bind(null, Yt, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: Jc,
    useDeferredValue: function(t, e) {
      var n = Gn();
      return Fc(n, t, e);
    },
    useTransition: function() {
      var t = Qc(!1);
      return t = Hh.bind(
        null,
        Yt,
        t.queue,
        !0,
        !1
      ), Gn().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var a = Yt, l = Gn();
      if (Qt) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = e(), we === null)
          throw Error(s(349));
        ($t & 127) !== 0 || fh(a, e, n);
      }
      l.memoizedState = n;
      var i = { value: n, getSnapshot: e };
      return l.queue = i, zh(hh.bind(null, a, i, t), [
        t
      ]), a.flags |= 2048, Vu(
        9,
        { destroy: void 0 },
        dh.bind(
          null,
          a,
          i,
          n,
          e
        ),
        null
      ), n;
    },
    useId: function() {
      var t = Gn(), e = we.identifierPrefix;
      if (Qt) {
        var n = ja, a = Ga;
        n = (a & ~(1 << 32 - Ct(a) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = Vo++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = $y++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: $c,
    useFormState: wh,
    useActionState: wh,
    useOptimistic: function(t) {
      var e = Gn();
      e.memoizedState = e.baseState = t;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return e.queue = n, e = Ic.bind(
        null,
        Yt,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: jc,
    useCacheRefresh: function() {
      return Gn().memoizedState = a1.bind(
        null,
        Yt
      );
    },
    useEffectEvent: function(t) {
      var e = Gn(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((oe & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Qh = {
    readContext: Mn,
    use: Zo,
    useCallback: Dh,
    useContext: Mn,
    useEffect: Kc,
    useImperativeHandle: _h,
    useInsertionEffect: Nh,
    useLayoutEffect: Rh,
    useMemo: Bh,
    useReducer: Ko,
    useRef: Oh,
    useState: function() {
      return Ko(yl);
    },
    useDebugValue: Jc,
    useDeferredValue: function(t, e) {
      var n = Ie();
      return Uh(
        n,
        pe.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Ko(yl)[0], e = Ie().memoizedState;
      return [
        typeof t == "boolean" ? t : Hi(t),
        e
      ];
    },
    useSyncExternalStore: rh,
    useId: Yh,
    useHostTransitionStatus: $c,
    useFormState: Mh,
    useActionState: Mh,
    useOptimistic: function(t, e) {
      var n = Ie();
      return vh(n, pe, t, e);
    },
    useMemoCache: jc,
    useCacheRefresh: Xh,
    useEffectEvent: Ah
  }, u1 = {
    readContext: Mn,
    use: Zo,
    useCallback: Dh,
    useContext: Mn,
    useEffect: Kc,
    useImperativeHandle: _h,
    useInsertionEffect: Nh,
    useLayoutEffect: Rh,
    useMemo: Bh,
    useReducer: Vc,
    useRef: Oh,
    useState: function() {
      return Vc(yl);
    },
    useDebugValue: Jc,
    useDeferredValue: function(t, e) {
      var n = Ie();
      return pe === null ? Fc(n, t, e) : Uh(
        n,
        pe.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = Vc(yl)[0], e = Ie().memoizedState;
      return [
        typeof t == "boolean" ? t : Hi(t),
        e
      ];
    },
    useSyncExternalStore: rh,
    useId: Yh,
    useHostTransitionStatus: $c,
    useFormState: Th,
    useActionState: Th,
    useOptimistic: function(t, e) {
      var n = Ie();
      return pe !== null ? vh(n, pe, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: jc,
    useCacheRefresh: Xh,
    useEffectEvent: Ah
  };
  function Pc(t, e, n, a) {
    e = t.memoizedState, n = n(a, e), n = n == null ? e : ct({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var tr = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var a = oa(), l = Hl(a);
      l.payload = e, n != null && (l.callback = n), e = Ll(t, l, a), e !== null && (Fn(e, t, a), Ci(e, t, a));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var a = oa(), l = Hl(a);
      l.tag = 1, l.payload = e, n != null && (l.callback = n), e = Ll(t, l, a), e !== null && (Fn(e, t, a), Ci(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = oa(), a = Hl(n);
      a.tag = 2, e != null && (a.callback = e), e = Ll(t, a, n), e !== null && (Fn(e, t, n), Ci(e, t, n));
    }
  };
  function Zh(t, e, n, a, l, i, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, i, c) : e.prototype && e.prototype.isPureReactComponent ? !Mi(n, a) || !Mi(l, i) : !0;
  }
  function Kh(t, e, n, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a), e.state !== t && tr.enqueueReplaceState(e, e.state, null);
  }
  function Mu(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var a in e)
        a !== "ref" && (n[a] = e[a]);
    }
    if (t = t.defaultProps) {
      n === e && (n = ct({}, n));
      for (var l in t)
        n[l] === void 0 && (n[l] = t[l]);
    }
    return n;
  }
  function Jh(t) {
    To(t);
  }
  function Fh(t) {
    console.error(t);
  }
  function Wh(t) {
    To(t);
  }
  function Io(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function $h(t, e, n) {
    try {
      var a = t.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null
      });
    } catch (l) {
      setTimeout(function() {
        throw l;
      });
    }
  }
  function er(t, e, n) {
    return n = Hl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      Io(t, e);
    }, n;
  }
  function Ih(t) {
    return t = Hl(t), t.tag = 3, t;
  }
  function Ph(t, e, n, a) {
    var l = n.type.getDerivedStateFromError;
    if (typeof l == "function") {
      var i = a.value;
      t.payload = function() {
        return l(i);
      }, t.callback = function() {
        $h(e, n, a);
      };
    }
    var c = n.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      $h(e, n, a), typeof l != "function" && (Ql === null ? Ql = /* @__PURE__ */ new Set([this]) : Ql.add(this));
      var d = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: d !== null ? d : ""
      });
    });
  }
  function i1(t, e, n, a, l) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = n.alternate, e !== null && gu(
        e,
        n,
        l,
        !0
      ), n = En.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return Bn === null ? bs() : n.alternate === null && Ke === 0 && (Ke = 3), n.flags &= -257, n.flags |= 65536, n.lanes = l, a === qo ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), Yr(t, a, l)), !1;
          case 22:
            return n.flags |= 65536, a === qo ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Yr(t, a, l)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return Yr(t, a, l), bs(), !1;
    }
    if (Qt)
      return e = En.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = l, a !== xc && (t = Error(s(422), { cause: a }), Oi(ya(t, n)))) : (a !== xc && (e = Error(s(423), {
        cause: a
      }), Oi(
        ya(e, n)
      )), t = t.current.alternate, t.flags |= 65536, l &= -l, t.lanes |= l, a = ya(a, n), l = er(
        t.stateNode,
        a,
        l
      ), Cc(t, l), Ke !== 4 && (Ke = 2)), !1;
    var i = Error(s(520), { cause: a });
    if (i = ya(i, n), Qi === null ? Qi = [i] : Qi.push(i), Ke !== 4 && (Ke = 2), e === null) return !0;
    a = ya(a, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = l & -l, n.lanes |= t, t = er(n.stateNode, a, t), Cc(n, t), !1;
        case 1:
          if (e = n.type, i = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || i !== null && typeof i.componentDidCatch == "function" && (Ql === null || !Ql.has(i))))
            return n.flags |= 65536, l &= -l, n.lanes |= l, l = Ih(l), Ph(
              l,
              t,
              n,
              a
            ), Cc(n, l), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var nr = Error(s(461)), ln = !1;
  function dn(t, e, n, a) {
    e.child = t === null ? ah(e, null, n, a) : xu(
      e,
      t.child,
      n,
      a
    );
  }
  function t0(t, e, n, a, l) {
    n = n.render;
    var i = e.ref;
    if ("ref" in a) {
      var c = {};
      for (var d in a)
        d !== "ref" && (c[d] = a[d]);
    } else c = a;
    return vu(e), a = qc(
      t,
      e,
      n,
      c,
      i,
      l
    ), d = Yc(), t !== null && !ln ? (Xc(t, e, l), pl(t, e, l)) : (Qt && d && Co(e), e.flags |= 1, dn(t, e, a, l), e.child);
  }
  function e0(t, e, n, a, l) {
    if (t === null) {
      var i = n.type;
      return typeof i == "function" && !yc(i) && i.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = i, n0(
        t,
        e,
        i,
        a,
        l
      )) : (t = No(
        n.type,
        null,
        a,
        e,
        e.mode,
        l
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (i = t.child, !rr(t, l)) {
      var c = i.memoizedProps;
      if (n = n.compare, n = n !== null ? n : Mi, n(c, a) && t.ref === e.ref)
        return pl(t, e, l);
    }
    return e.flags |= 1, t = dl(i, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function n0(t, e, n, a, l) {
    if (t !== null) {
      var i = t.memoizedProps;
      if (Mi(i, a) && t.ref === e.ref)
        if (ln = !1, e.pendingProps = a = i, rr(t, l))
          (t.flags & 131072) !== 0 && (ln = !0);
        else
          return e.lanes = t.lanes, pl(t, e, l);
    }
    return ar(
      t,
      e,
      n,
      a,
      l
    );
  }
  function a0(t, e, n, a) {
    var l = a.children, i = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (i = i !== null ? i.baseLanes | n : n, t !== null) {
          for (a = e.child = t.child, l = 0; a !== null; )
            l = l | a.lanes | a.childLanes, a = a.sibling;
          a = l & ~i;
        } else a = 0, e.child = null;
        return l0(
          t,
          e,
          i,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        e.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && Ho(
          e,
          i !== null ? i.cachePool : null
        ), i !== null ? ih(e, i) : Dc(), oh(e);
      else
        return a = e.lanes = 536870912, l0(
          t,
          e,
          i !== null ? i.baseLanes | n : n,
          n,
          a
        );
    } else
      i !== null ? (Ho(e, i.cachePool), ih(e, i), Xl(), e.memoizedState = null) : (t !== null && Ho(e, null), Dc(), Xl());
    return dn(t, e, l, n), e.child;
  }
  function qi(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function l0(t, e, n, a, l) {
    var i = zc();
    return i = i === null ? null : { parent: nn._currentValue, pool: i }, e.memoizedState = {
      baseLanes: n,
      cachePool: i
    }, t !== null && Ho(e, null), Dc(), oh(e), t !== null && gu(t, e, a, !0), e.childLanes = l, null;
  }
  function Po(t, e) {
    return e = ts(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function u0(t, e, n) {
    return xu(e, t.child, null, n), t = Po(e, e.pendingProps), t.flags |= 2, aa(e), e.memoizedState = null, t;
  }
  function o1(t, e, n) {
    var a = e.pendingProps, l = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Qt) {
        if (a.mode === "hidden")
          return t = Po(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, qi(null, t);
        if (Uc(e), (t = Oe) ? (t = Cm(
          t,
          Sa
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Rl !== null ? { id: Ga, overflow: ja } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = jd(t), n.return = e, e.child = n, bn = e, Oe = null)) : t = null, t === null) throw _l(e);
        return e.lanes = 536870912, null;
      }
      return Po(e, a);
    }
    var i = t.memoizedState;
    if (i !== null) {
      var c = i.dehydrated;
      if (Uc(e), l)
        if (e.flags & 256)
          e.flags &= -257, e = u0(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(s(558));
      else if (ln || gu(t, e, n, !1), l = (n & t.childLanes) !== 0, ln || l) {
        if (ql.current === null) {
          if (a = we, a !== null && (c = Tl(a, n), c !== 0 && c !== i.retryLane))
            throw i.retryLane = c, fu(t, c), Fn(a, t, c), nr;
          bs();
        }
        e = u0(
          t,
          e,
          n
        );
      } else
        t = i.treeContext, Oe = wa(c.nextSibling), bn = e, Qt = !0, Cl = null, Sa = !1, t !== null && Qd(e, t), e = Po(e, a), e.flags |= 134221824;
      return e;
    }
    return t = dl(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Qu(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function ar(t, e, n, a, l) {
    return vu(e), n = qc(
      t,
      e,
      n,
      a,
      void 0,
      l
    ), a = Yc(), t !== null && !ln ? (Xc(t, e, l), pl(t, e, l)) : (Qt && a && Co(e), e.flags |= 1, dn(t, e, n, l), e.child);
  }
  function i0(t, e, n, a, l, i) {
    return vu(e), e.updateQueue = null, n = ch(
      e,
      a,
      n,
      l
    ), sh(t), a = Yc(), t !== null && !ln ? (Xc(t, e, i), pl(t, e, i)) : (Qt && a && Co(e), e.flags |= 1, dn(t, e, n, i), e.child);
  }
  function o0(t, e, n, a, l) {
    if (vu(e), e.stateNode === null) {
      var i = Uu, c = n.contextType;
      typeof c == "object" && c !== null && (i = Mn(c)), i = new n(a, i), e.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null, i.updater = tr, e.stateNode = i, i._reactInternals = e, i = e.stateNode, i.props = a, i.state = e.memoizedState, i.refs = {}, Nc(e), c = n.contextType, i.context = typeof c == "object" && c !== null ? Mn(c) : Uu, i.state = e.memoizedState, c = n.getDerivedStateFromProps, typeof c == "function" && (Pc(
        e,
        n,
        c,
        a
      ), i.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (c = i.state, typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(), c !== i.state && tr.enqueueReplaceState(i, i.state, null), Di(e, a, i, l), _i(), i.state = e.memoizedState), typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      i = e.stateNode;
      var d = e.memoizedProps, p = Mu(n, d);
      i.props = p;
      var N = i.context, D = n.contextType;
      c = Uu, typeof D == "object" && D !== null && (c = Mn(D));
      var k = n.getDerivedStateFromProps;
      D = typeof k == "function" || typeof i.getSnapshotBeforeUpdate == "function", d = e.pendingProps !== d, D || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (d || N !== c) && Kh(
        e,
        i,
        a,
        c
      ), Ul = !1;
      var z = e.memoizedState;
      i.state = z, Di(e, a, i, l), _i(), N = e.memoizedState, d || z !== N || Ul ? (typeof k == "function" && (Pc(
        e,
        n,
        k,
        a
      ), N = e.memoizedState), (p = Ul || Zh(
        e,
        n,
        p,
        a,
        z,
        N,
        c
      )) ? (D || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = N), i.props = a, i.state = N, i.context = c, a = p) : (typeof i.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      i = e.stateNode, Rc(t, e), c = e.memoizedProps, D = Mu(n, c), i.props = D, k = e.pendingProps, z = i.context, N = n.contextType, p = Uu, typeof N == "object" && N !== null && (p = Mn(N)), d = n.getDerivedStateFromProps, (N = typeof d == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (c !== k || z !== p) && Kh(
        e,
        i,
        a,
        p
      ), Ul = !1, z = e.memoizedState, i.state = z, Di(e, a, i, l), _i();
      var C = e.memoizedState;
      c !== k || z !== C || Ul || t !== null && t.dependencies !== null && Bo(t.dependencies) ? (typeof d == "function" && (Pc(
        e,
        n,
        d,
        a
      ), C = e.memoizedState), (D = Ul || Zh(
        e,
        n,
        D,
        a,
        z,
        C,
        p
      ) || t !== null && t.dependencies !== null && Bo(t.dependencies)) ? (N || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(a, C, p), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(
        a,
        C,
        p
      )), typeof i.componentDidUpdate == "function" && (e.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || c === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = C), i.props = a, i.state = C, i.context = p, a = D) : (typeof i.componentDidUpdate != "function" || c === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return i = a, Qu(t, e), a = (e.flags & 128) !== 0, i || a ? (i = e.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : i.render(), e.flags |= 1, t !== null && a ? (e.child = xu(
      e,
      t.child,
      null,
      l
    ), e.child = xu(
      e,
      null,
      n,
      l
    )) : dn(t, e, n, l), e.memoizedState = i.state, t = e.child) : t = pl(
      t,
      e,
      l
    ), t;
  }
  function s0(t, e, n, a) {
    return hu(), e.flags |= 256, dn(t, e, n, a), e.child;
  }
  var lr = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ur(t) {
    return { baseLanes: t, cachePool: $d() };
  }
  function ir(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= ia), t;
  }
  function c0(t, e, n) {
    var a = e.pendingProps, l = !1, i = (e.flags & 128) !== 0, c;
    if ((c = i) || (c = t !== null && t.memoizedState === null ? !1 : (Tn.current & 2) !== 0), c && (l = !0, e.flags &= -129), c = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Qt) {
        if (l ? Yl(e) : Xl(), (t = Oe) ? (t = Cm(
          t,
          Sa
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Rl !== null ? { id: Ga, overflow: ja } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = jd(t), n.return = e, e.child = n, bn = e, Oe = null)) : t = null, t === null) throw _l(e);
        return uf(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return i = a.children, a = a.fallback, l ? (Xl(), l = e.mode, i = ts(
        { mode: "hidden", children: i },
        l
      ), a = du(
        a,
        l,
        n,
        null
      ), i.return = e, a.return = e, i.sibling = a, e.child = i, a = e.child, a.memoizedState = ur(n), a.childLanes = ir(
        t,
        c,
        n
      ), e.memoizedState = lr, qi(null, a)) : (Yl(e), or(e, i));
    }
    var d = t.memoizedState;
    if (d !== null) {
      var p = d.dehydrated;
      if (p !== null)
        return s1(
          t,
          e,
          i,
          c,
          a,
          p,
          d,
          n
        );
    }
    return l ? (Xl(), l = a.fallback, i = e.mode, d = t.child, p = d.sibling, a = dl(d, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = d.subtreeFlags & 1206910976, p !== null ? l = dl(p, l) : (l = du(
      l,
      i,
      n,
      null
    ), l.flags |= 2), l.return = e, a.return = e, a.sibling = l, e.child = a, qi(null, a), a = e.child, l = t.child.memoizedState, l === null ? l = ur(n) : (i = l.cachePool, i !== null ? (d = nn._currentValue, i = i.parent !== d ? { parent: d, pool: d } : i) : i = $d(), l = {
      baseLanes: l.baseLanes | n,
      cachePool: i
    }), a.memoizedState = l, a.childLanes = ir(
      t,
      c,
      n
    ), e.memoizedState = lr, qi(t.child, a)) : (Yl(e), n = t.child, t = n.sibling, n = dl(n, {
      mode: "visible",
      children: a.children
    }), n.return = e, n.sibling = null, t !== null && (c = e.deletions, c === null ? (e.deletions = [t], e.flags |= 16) : c.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function or(t, e) {
    return e = ts(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function ts(t, e) {
    return t = Qn(22, t, null, e), t.lanes = 0, t;
  }
  function es(t, e, n) {
    return xu(e, t.child, null, n), t = or(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function s1(t, e, n, a, l, i, c, d) {
    if (n)
      return e.flags & 256 ? (Yl(e), e.flags &= -257, es(
        t,
        e,
        d
      )) : e.memoizedState !== null ? (Xl(), e.child = t.child, e.flags |= 128, null) : (Xl(), i = l.fallback, c = e.mode, l = ts(
        { mode: "visible", children: l.children },
        c
      ), i = du(
        i,
        c,
        d,
        null
      ), i.flags |= 2, l.return = e, i.return = e, l.sibling = i, e.child = l, xu(e, t.child, null, d), l = e.child, l.memoizedState = ur(d), l.childLanes = ir(
        t,
        a,
        d
      ), e.memoizedState = lr, qi(null, l));
    if (Yl(e), uf(i)) {
      if (a = i.nextSibling && i.nextSibling.dataset, a) var p = a.dgst;
      return a = p, a !== "" && (l = Error(s(419)), l.stack = "", l.digest = a, Oi({ value: l, source: null, stack: null })), es(
        t,
        e,
        d
      );
    }
    if (ln || gu(t, e, d, !1), a = (d & t.childLanes) !== 0, ln || a) {
      if (ql.current !== null)
        return es(
          t,
          e,
          d
        );
      if (a = we, a !== null && (l = Tl(
        a,
        d
      ), l !== 0 && l !== c.retryLane))
        throw c.retryLane = l, fu(t, l), Fn(a, t, l), nr;
      return lf(i) || bs(), es(
        t,
        e,
        d
      );
    }
    return lf(i) ? (e.flags |= 192, e.child = t.child, null) : (t = c.treeContext, Oe = wa(i.nextSibling), bn = e, Qt = !0, Cl = null, Sa = !1, t !== null && Qd(e, t), e = or(
      e,
      l.children
    ), e.flags |= 134221824, e);
  }
  function r0(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Do(t.return, e, n);
  }
  function f0(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && jo(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function ns(t, e, n, a, l, i) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: l,
      treeForkCount: i
    } : (c.isBackwards = e, c.rendering = null, c.renderingStartTime = 0, c.last = a, c.tail = n, c.tailMode = l, c.treeForkCount = i);
  }
  function sr(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function cr(t, e, n) {
    var a = e.pendingProps, l = a.revealOrder, i = a.tail;
    a = a.children;
    var c = Tn.current;
    if (e.flags & 128)
      return Bi(e, c), null;
    var d = (c & 2) !== 0;
    if (d ? (c = c & 1 | 2, e.flags |= 128) : c &= 1, Bi(e, c), l === "backwards" && t !== null ? (sr(t), dn(t, e, a, n), sr(t)) : dn(t, e, a, n), a = Qt ? Ti : 0, !d && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && r0(t, n, e);
        else if (t.tag === 19)
          r0(t, n, e);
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
    switch (l) {
      case "backwards":
        n = f0(e.child), n === null ? (l = e.child, e.child = null) : (l = n.sibling, n.sibling = null, sr(e)), ns(
          e,
          !0,
          l,
          null,
          i,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, l = e.child, e.child = null; l !== null; ) {
          if (t = l.alternate, t !== null && jo(t) === null) {
            e.child = l;
            break;
          }
          t = l.sibling, l.sibling = n, n = l, l = t;
        }
        ns(
          e,
          !0,
          n,
          null,
          i,
          a
        );
        break;
      case "together":
        ns(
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
        n = f0(e.child), n === null ? (l = e.child, e.child = null) : (l = n.sibling, n.sibling = null), ns(
          e,
          !1,
          l,
          n,
          i,
          a
        );
    }
    return e.child;
  }
  function d0(t, e, n) {
    var a = e.pendingProps;
    return Dl(e, e.type, a.value), dn(t, e, a.children, n), e.child;
  }
  function pl(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), Vl |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (gu(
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
      for (t = e.child, n = dl(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = dl(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function rr(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Bo(t)));
  }
  function c1(t, e, n) {
    switch (e.tag) {
      case 3:
        Oa(e, e.stateNode.containerInfo), Dl(e, nn, t.memoizedState.cache), hu();
        break;
      case 27:
      case 5:
        el(e);
        break;
      case 4:
        Oa(e, e.stateNode.containerInfo);
        break;
      case 10:
        Dl(
          e,
          e.type,
          e.memoizedProps.value
        );
        break;
      case 31:
        if (e.memoizedState !== null)
          return e.flags |= 128, Uc(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return Yl(e), e.flags |= 128, null;
          a = gu(
            t,
            e,
            n,
            !1
          );
          var l = e.child.childLanes;
          return a || (n & l) !== 0 ? c0(t, e, n) : (Yl(e), t = pl(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        Yl(e);
        break;
      case 19:
        if (e.flags & 128)
          return cr(
            t,
            e,
            n
          );
        if (l = (t.flags & 128) !== 0, a = (n & e.childLanes) !== 0, a || (gu(
          t,
          e,
          n,
          !1
        ), a = (n & e.childLanes) !== 0), l) {
          if (a)
            return cr(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (l = e.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), Bi(e, Tn.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, a0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Dl(e, nn, t.memoizedState.cache);
    }
    return pl(t, e, n);
  }
  function h0(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        ln = !0;
      else {
        if (!rr(t, n) && (e.flags & 128) === 0)
          return ln = !1, c1(
            t,
            e,
            n
          );
        ln = (t.flags & 131072) !== 0;
      }
    else
      ln = !1, Qt && (e.flags & 1048576) !== 0 && Vd(e, Ti, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = bu(e.elementType), e.type = t, typeof t == "function")
            yc(t) ? (a = Mu(t, a), e.tag = 1, e = o0(
              null,
              e,
              t,
              a,
              n
            )) : (e.tag = 0, e = ar(
              null,
              e,
              t,
              a,
              n
            ));
          else {
            if (t != null) {
              var l = t.$$typeof;
              if (l === F) {
                e.tag = 11, e = t0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (l === xt) {
                e.tag = 14, e = e0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (l === dt) {
                e.tag = 10, e.type = t, e = d0(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = Kt(t) || t, Error(s(306, e, ""));
          }
        }
        return e;
      case 0:
        return ar(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 1:
        return a = e.type, l = Mu(
          a,
          e.pendingProps
        ), o0(
          t,
          e,
          a,
          l,
          n
        );
      case 3:
        t: {
          if (Oa(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = e.pendingProps;
          var i = e.memoizedState;
          l = i.element, Rc(t, e), Di(e, a, null, n);
          var c = e.memoizedState;
          if (a = c.cache, Dl(e, nn, a), a !== i.cache && Ec(
            e,
            [nn],
            n,
            !0
          ), _i(), a = c.element, i.isDehydrated)
            if (i = {
              element: a,
              isDehydrated: !1,
              cache: c.cache
            }, e.updateQueue.baseState = i, e.memoizedState = i, e.flags & 256) {
              e = s0(
                t,
                e,
                a,
                n
              );
              break t;
            } else if (a !== l) {
              l = ya(
                Error(s(424)),
                e
              ), Oi(l), e = s0(
                t,
                e,
                a,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Oe = wa(t.firstChild), bn = e, Qt = !0, Cl = null, Sa = !0, n = ah(
                e,
                null,
                a,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (hu(), a === l) {
              e = pl(
                t,
                e,
                n
              );
              break t;
            }
            dn(t, e, a, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return Qu(t, e), t === null ? (n = qm(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : Qt || (e.stateNode = ym(
          e.type,
          e.pendingProps,
          Nn.current,
          e
        )) : e.memoizedState = qm(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return el(e), t === null && Qt && (a = e.stateNode = Bm(
          e.type,
          e.pendingProps,
          Nn.current
        ), bn = e, Sa = !0, l = Oe, Jl(e.type) ? (of = l, Oe = wa(a.firstChild)) : Oe = l), dn(
          t,
          e,
          e.pendingProps.children,
          n
        ), Qu(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Qt && ((l = a = Oe) && (a = ap(
          a,
          e.type,
          e.pendingProps,
          Sa
        ), a !== null ? (e.stateNode = a, bn = e, Oe = wa(a.firstChild), Sa = !1, l = !0) : l = !1), l || _l(e)), el(e), l = e.type, i = e.pendingProps, c = t !== null ? t.memoizedProps : null, a = i.children, $r(l, i) ? a = null : c !== null && $r(l, c) && (e.flags |= 32), e.memoizedState !== null && (l = qc(
          t,
          e,
          Iy,
          null,
          null,
          n
        ), ci._currentValue = l), Qu(t, e), dn(t, e, a, n), e.child;
      case 6:
        return t === null && Qt && ((t = n = Oe) && (n = lp(
          n,
          e.pendingProps,
          Sa
        ), n !== null ? (e.stateNode = n, bn = e, Oe = null, t = !0) : t = !1), t || _l(e)), null;
      case 13:
        return c0(t, e, n);
      case 4:
        return Oa(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = xu(
          e,
          null,
          a,
          n
        ) : dn(t, e, a, n), e.child;
      case 11:
        return t0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return a = e.pendingProps, Qu(t, e), dn(t, e, a, n), e.child;
      case 8:
        return dn(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return dn(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return d0(t, e, n);
      case 9:
        return l = e.type._context, a = e.pendingProps.children, vu(e), l = Mn(l), a = a(l), e.flags |= 1, dn(t, e, a, n), e.child;
      case 14:
        return e0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return n0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return cr(t, e, n);
      case 31:
        return o1(t, e, n);
      case 22:
        return a0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return vu(e), a = Mn(nn), t === null ? (l = zc(), l === null && (l = we, i = Tc(), l.pooledCache = i, i.refCount++, i !== null && (l.pooledCacheLanes |= n), l = i), e.memoizedState = { parent: a, cache: l }, Nc(e), Dl(e, nn, l)) : ((t.lanes & n) !== 0 && (Rc(t, e), Di(e, null, null, n), _i()), l = t.memoizedState, i = e.memoizedState, l.parent !== a ? (l = { parent: a, cache: a }, e.memoizedState = l, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = l), Dl(e, nn, a)) : (a = i.cache, Dl(e, nn, a), a !== l.cache && Ec(
          e,
          [nn],
          n,
          !0
        ))), dn(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Qt && Co(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : Qu(t, e), dn(t, e, a.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function bl(t) {
    t.flags |= 4;
  }
  function fr(t, e, n, a, l) {
    var i;
    if ((i = (t.mode & 32) !== 0) && (i = n === null ? jm(e, a) : jm(e, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), i) {
      if (t.flags |= 16777216, (l & 335544128) === l)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (J0()) t.flags |= 8192;
        else
          throw Su = qo, Ac;
    } else t.flags &= -16777217;
  }
  function m0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !km(e))
      if (J0()) t.flags |= 8192;
      else
        throw Su = qo, Ac;
  }
  function as(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? qa() : 536870912, t.lanes |= e, Wu |= e);
  }
  function Yi(t, e) {
    if (!Qt)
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
  function ze(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, a = 0;
    if (e)
      for (var l = t.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags & 1206910976, a |= l.flags & 1206910976, l.return = t, l = l.sibling;
    else
      for (l = t.child; l !== null; )
        n |= l.lanes | l.childLanes, a |= l.subtreeFlags, a |= l.flags, l.return = t, l = l.sibling;
    return t.subtreeFlags |= a, t.childLanes = n, e;
  }
  function r1(t, e, n) {
    var a = e.pendingProps;
    switch (Sc(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ze(e), null;
      case 1:
        return ze(e), null;
      case 3:
        return n = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), gl(nn), $n(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (qu(e) ? bl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, wc())), ze(e), null;
      case 26:
        var l = e.type, i = e.memoizedState;
        return t === null ? (bl(e), i !== null ? (ze(e), m0(e, i)) : (ze(e), fr(
          e,
          l,
          null,
          a,
          n
        ))) : i ? i !== t.memoizedState ? (bl(e), ze(e), m0(e, i)) : (ze(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && bl(e), ze(e), fr(
          e,
          l,
          t,
          a,
          n
        )), null;
      case 27:
        if (ra(e), n = Nn.current, l = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && bl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return ze(e), e.subtreeFlags &= -33554433, null;
          }
          t = Gt.current, qu(e) ? Zd(e) : (t = Bm(l, a, n), e.stateNode = t, bl(e));
        }
        return ze(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (ra(e), l = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && bl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return ze(e), e.subtreeFlags &= -33554433, null;
          }
          if (i = Gt.current, qu(e))
            Zd(e);
          else {
            var c = Wi(
              Nn.current
            );
            switch (i) {
              case 1:
                i = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  l
                );
                break;
              case 2:
                i = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  l
                );
                break;
              default:
                switch (l) {
                  case "svg":
                    i = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      l
                    );
                    break;
                  case "math":
                    i = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      l
                    );
                    break;
                  case "script":
                    i = c.createElement("div"), i.innerHTML = "<script><\/script>", i = i.removeChild(
                      i.firstChild
                    );
                    break;
                  case "select":
                    i = typeof a.is == "string" ? c.createElement("select", {
                      is: a.is
                    }) : c.createElement("select"), a.multiple ? i.multiple = !0 : a.size && (i.size = a.size);
                    break;
                  default:
                    i = typeof a.is == "string" ? c.createElement(l, { is: a.is }) : c.createElement(l);
                }
            }
            i[m] = e, i[y] = a;
            t: for (c = e.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                i.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === e) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === e)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            e.stateNode = i;
            t: switch (zn(i, l, a), l) {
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
            a && bl(e);
          }
        }
        return ze(e), e.subtreeFlags &= -33554433, fr(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && bl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(s(166));
          if (t = Nn.current, qu(e)) {
            if (t = e.stateNode, n = e.memoizedProps, a = null, l = bn, l !== null)
              switch (l.tag) {
                case 27:
                case 5:
                  a = l.memoizedProps;
              }
            t[m] = e, t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || hm(t.nodeValue, n)), t || _l(e, !0);
          } else
            t = Wi(t).createTextNode(
              a
            ), t[m] = e, e.stateNode = t;
        }
        return ze(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = qu(e), n !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[m] = e;
            } else
              hu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ze(e), t = !1;
          } else
            n = wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (aa(e), e) : (aa(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(s(558));
        }
        return ze(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (l = qu(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!l) throw Error(s(318));
              if (l = e.memoizedState, l = l !== null ? l.dehydrated : null, !l) throw Error(s(317));
              l[m] = e;
            } else
              hu(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            ze(e), l = !1;
          } else
            l = wc(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = l), l = !0;
          if (!l)
            return e.flags & 256 ? (aa(e), e) : (aa(e), null);
        }
        return aa(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = a !== null, t = t !== null && t.memoizedState !== null, n && (a = e.child, l = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (l = a.alternate.memoizedState.cachePool.pool), i = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (i = a.memoizedState.cachePool.pool), i !== l && (a.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), as(e, e.updateQueue), ze(e), null);
      case 4:
        return $n(), t === null && Zr(e.stateNode.containerInfo), e.flags |= 67108864, ze(e), null;
      case 10:
        return gl(e.type), ze(e), null;
      case 19:
        if (Hc(e), a = e.memoizedState, a === null) return ze(e), null;
        if (l = (e.flags & 128) !== 0, i = a.rendering, i === null)
          if (l) Yi(a, !1);
          else {
            if (Ke !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (i = jo(t), i !== null) {
                  for (e.flags |= 128, Yi(a, !1), t = i.updateQueue, e.updateQueue = t, as(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    Gd(n, t), n = n.sibling;
                  return Bi(
                    e,
                    Tn.current & 1 | 2
                  ), Qt && hl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && cn() > gs && (e.flags |= 128, l = !0, Yi(a, !1), e.lanes = 4194304);
          }
        else {
          if (!l)
            if (t = jo(i), t !== null) {
              if (e.flags |= 128, l = !0, t = t.updateQueue, e.updateQueue = t, as(e, t), Yi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !i.alternate && !Qt)
                return ze(e), null;
            } else
              2 * cn() - a.renderingStartTime > gs && n !== 536870912 && (e.flags |= 128, l = !0, Yi(a, !1), e.lanes = 4194304);
          a.isBackwards ? (i.sibling = e.child, e.child = i) : (t = a.last, t !== null ? t.sibling = i : e.child = i, a.last = i);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = cn(), t.sibling = null, i = Tn.current, i = l ? i & 1 | 2 : i & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || Qt ? Bi(e, i) : (n = i, At(En, e), At(Tn, n), Bn === null && (Bn = e)), Qt && hl(e, a.treeForkCount), t;
        }
        return ze(e), null;
      case 22:
      case 23:
        return aa(e), Bc(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (ze(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : ze(e), n = e.updateQueue, n !== null && as(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== n && (e.flags |= 2048), t !== null && me(pu), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), gl(nn), ze(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, ze(e), null;
    }
    throw Error(s(156, e.tag));
  }
  function f1(t, e) {
    switch (Sc(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return gl(nn), $n(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return ra(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (aa(e), e.alternate === null)
            throw Error(s(340));
          hu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (aa(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(s(340));
          hu();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return Hc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return $n(), null;
      case 10:
        return gl(e.type), null;
      case 22:
      case 23:
        return aa(e), Bc(), t !== null && me(pu), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return gl(nn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function g0(t, e) {
    switch (Sc(e), e.tag) {
      case 3:
        gl(nn), $n();
        break;
      case 26:
      case 27:
      case 5:
        ra(e);
        break;
      case 4:
        $n();
        break;
      case 31:
        e.memoizedState !== null && aa(e);
        break;
      case 13:
        aa(e);
        break;
      case 19:
        Hc(e);
        break;
      case 10:
        gl(e.type);
        break;
      case 22:
      case 23:
        aa(e), Bc(), t !== null && me(pu);
        break;
      case 24:
        gl(nn);
    }
  }
  function Xi(t, e) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var l = a.next;
        n = l;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var i = n.create, c = n.inst;
            a = i(), c.destroy = a;
          }
          n = n.next;
        } while (n !== l);
      }
    } catch (d) {
      de(e, e.return, d);
    }
  }
  function Gl(t, e, n) {
    try {
      var a = e.updateQueue, l = a !== null ? a.lastEffect : null;
      if (l !== null) {
        var i = l.next;
        a = i;
        do {
          if ((a.tag & t) === t) {
            var c = a.inst, d = c.destroy;
            if (d !== void 0) {
              c.destroy = void 0, l = e;
              var p = n, N = d;
              try {
                N();
              } catch (D) {
                de(
                  l,
                  p,
                  D
                );
              }
            }
          }
          a = a.next;
        } while (a !== i);
      }
    } catch (D) {
      de(e, e.return, D);
    }
  }
  function v0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        uh(e, n);
      } catch (a) {
        de(t, t.return, a);
      }
    }
  }
  function y0(t, e, n) {
    n.props = Mu(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      de(t, e, a);
    }
  }
  function ka(t, e) {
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
            var l = t.stateNode, i = rl(t.memoizedProps, l);
            (l.ref === null || l.ref.name !== i) && (l.ref = Em(i)), a = l.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new sa(t);
              v(
                t.child,
                !1,
                ep,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof n == "function" ? t.refCleanup = n(a) : n.current = a;
      }
    } catch (d) {
      de(t, e, d);
    }
  }
  function On(t, e) {
    var n = t.ref, a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (l) {
          de(t, e, l);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (l) {
          de(t, e, l);
        }
      else n.current = null;
  }
  function ls(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        Rm(
          t.stateNode,
          e[n]
        );
  }
  function p0(t) {
    for (var e = t.return; e !== null && (hr(e) && Rm(t.stateNode, e.stateNode), !dr(e)); )
      e = e.return;
  }
  function Gi(t) {
    for (var e = t.return; e !== null && (hr(e) && np(t.stateNode, e.stateNode), !dr(e)); )
      e = e.return;
  }
  function dr(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function hr(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function mr(t) {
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
    } catch (l) {
      de(t, t.return, l);
    }
  }
  function gr(t, e, n) {
    try {
      var a = t.stateNode;
      L1(a, t.type, n, e), a[y] = e;
    } catch (l) {
      de(t, t.return, l);
    }
  }
  function b0(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Jl(t.type) || t.tag === 4;
  }
  function vr(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || b0(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && Jl(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function yr(t, e, n, a) {
    var l = t.tag;
    if (l === 5 || l === 6)
      l = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(l, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(l), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = ae)), ls(t, a), Ot = !0;
    else if (l !== 4 && (l === 27 && (ls(t, a), a = null, Jl(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (yr(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        yr(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function us(t, e, n, a) {
    var l = t.tag;
    if (l === 5 || l === 6)
      l = t.stateNode, e ? n.insertBefore(l, e) : n.appendChild(l), ls(t, a), Ot = !0;
    else if (l !== 4 && (l === 27 && (ls(t, a), a = null, Jl(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (us(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        us(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function S0(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var a = t.type, l = e.attributes; l.length; )
        e.removeAttributeNode(l[0]);
      zn(e, a, n), e[m] = t, e[y] = n;
    } catch (i) {
      de(t, t.return, i);
    }
  }
  var is = !1, la = null;
  function x0(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (is = !0);
  }
  var Va = null;
  function w0() {
    var t = Va;
    return Va = null, t;
  }
  var Zn = 0;
  function Zu(t, e, n, a, l) {
    return Zn = 0, M0(
      t.child,
      e,
      n,
      a,
      l
    );
  }
  function M0(t, e, n, a, l) {
    for (var i = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (a !== null) {
          var d = tf(c);
          a.push(d), d.view && (i = !0);
        } else
          i || tf(c).view && (i = !0);
        is = !0, wm(
          c,
          Zn === 0 ? e : e + "_" + Zn,
          n
        ), Zn++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || M0(
        t.child,
        e,
        n,
        a,
        l
      ) && (i = !0));
      t = t.sibling;
    }
    return i;
  }
  function Qa(t, e) {
    for (; t !== null; )
      t.tag === 5 ? Mm(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || Qa(
        t.child,
        e
      )), t = t.sibling;
  }
  function os(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (os(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(s(544));
          var n = e.name;
          e = fl(e.default, e.share), e !== "none" && (Zu(
            t,
            n,
            e,
            null,
            !1
          ) || Qa(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function pr(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, a = t.memoizedProps, l = rl(a, n), i = fl(
        a.default,
        n.paired ? a.share : a.enter
      );
      i !== "none" ? Zu(t, l, i, null, !1) ? (os(t), n.paired || e || ti(t, a.onEnter)) : Qa(t.child, !1) : os(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        pr(t, e), t = t.sibling;
    else os(t);
  }
  function br(t) {
    if (la !== null && la.size !== 0) {
      var e = la;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var l = e.get(a);
                if (l !== void 0) {
                  var i = fl(
                    n.default,
                    n.share
                  );
                  if (i !== "none" && (Zu(
                    t,
                    a,
                    i,
                    null,
                    !1
                  ) ? (i = t.stateNode, l.paired = i, i.paired = l, ti(t, n.onShare)) : Qa(t.child, !1)), e.delete(a), e.size === 0) break;
                }
              }
            }
            br(t);
          }
          t = t.sibling;
        }
    }
  }
  function Sr(t) {
    if (t.tag === 30) {
      var e = t.memoizedProps, n = rl(e, t.stateNode), a = la !== null ? la.get(n) : void 0, l = fl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      l !== "none" && (Zu(t, n, l, null, !1) ? a !== void 0 ? (l = t.stateNode, a.paired = l, l.paired = a, la.delete(n), ti(t, e.onShare)) : ti(t, e.onExit) : Qa(t.child, !1)), la !== null && br(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Sr(t), t = t.sibling;
    else
      la !== null && br(t);
  }
  function E0(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = rl(e, t.stateNode);
        e = fl(e.default, e.update), t.flags &= -5, e !== "none" && Zu(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && E0(t);
      t = t.sibling;
    }
  }
  function xr(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, Qa(t.child, !1));
          }
          xr(t);
        }
        t = t.sibling;
      }
  }
  function ss(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, Qa(t.child, !1), xr(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ss(t), t = t.sibling;
    else xr(t);
  }
  function T0(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? Qa(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && T0(t), t = t.sibling;
  }
  function wr(t, e, n, a, l, i, c) {
    for (var d = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (i !== null && Zn < i.length) {
          var N = i[Zn], D = tf(p);
          (N.view || D.view) && (d = !0);
          var k;
          if (k = (t.flags & 4) === 0)
            if (D.clip) k = !0;
            else {
              k = N.rect;
              var z = D.rect;
              k = k.y !== z.y || k.x !== z.x || k.height !== z.height || k.width !== z.width;
            }
          k && (t.flags |= 4), D.abs ? D = !N.abs : (N = N.rect, D = D.rect, D = N.height !== D.height || N.width !== D.width), D && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && wm(
          p,
          Zn === 0 ? n : n + "_" + Zn,
          l
        ), d && (t.flags & 4) !== 0 || (Va === null && (Va = []), Va.push(
          p,
          Zn === 0 ? a : a + "_" + Zn,
          e.memoizedProps
        )), Zn++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && c ? t.flags |= e.flags & 32 : wr(
        t,
        e.child,
        n,
        a,
        l,
        i,
        c
      ) && (d = !0));
      e = e.sibling;
    }
    return d;
  }
  function O0(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, a = t.stateNode, l = rl(n, a), i = fl(n.default, n.update), c;
        c = t.memoizedState, t.memoizedState = null, a = t;
        var d = t.child;
        Zn = 0, l = wr(
          a,
          d,
          l,
          l,
          i,
          c,
          !1
        ), (t.flags & 4) !== 0 && l && ti(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && O0(t);
      t = t.sibling;
    }
  }
  var Sn = !1, ce = !1, Za = !1, Mr = !1, z0 = typeof WeakSet == "function" ? WeakSet : Set, xn = null, Ka = !1, ji = !1, cs = !1, Er = !1;
  function d1(t, e, n) {
    if (t = t.containerInfo, Fr = ri, t = Cd(t), rc(t)) {
      if ("selectionStart" in t)
        var a = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          a = (a = t.ownerDocument) && a.defaultView || window;
          var l = a.getSelection && a.getSelection();
          if (l && l.rangeCount !== 0) {
            a = l.anchorNode;
            var i = l.anchorOffset, c = l.focusNode;
            l = l.focusOffset;
            try {
              a.nodeType, c.nodeType;
            } catch {
              a = null;
              break t;
            }
            var d = 0, p = -1, N = -1, D = 0, k = 0, z = t, C = null;
            e: for (; ; ) {
              for (var ot; z !== a || i !== 0 && z.nodeType !== 3 || (p = d + i), z !== c || l !== 0 && z.nodeType !== 3 || (N = d + l), z.nodeType === 3 && (d += z.nodeValue.length), (ot = z.firstChild) !== null; )
                C = z, z = ot;
              for (; ; ) {
                if (z === t) break e;
                if (C === a && ++D === i && (p = d), C === c && ++k === l && (N = d), (ot = z.nextSibling) !== null) break;
                z = C, C = z.parentNode;
              }
              z = ot;
            }
            a = p === -1 || N === -1 ? null : { start: p, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Wr = { focusedElem: t, selectionRange: a }, ri = !1, n = (n & 335544064) === n, xn = e, e = n ? 9270 : 1024; xn !== null; ) {
      if (t = xn, n && (a = t.deletions, a !== null))
        for (i = 0; i < a.length; i++)
          n && Sr(a[i]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && x0(t), rs(n);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Sr(a), rs(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && x0(t), rs(n);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, xn = a) : (n && E0(t), rs(n));
      }
    }
    la = null;
  }
  function rs(t) {
    for (; xn !== null; ) {
      var e = xn, n = t, a = e.alternate, l = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((l & 1024) !== 0 && a !== null) {
            n = void 0, l = a.memoizedProps, a = a.memoizedState;
            var i = e.stateNode;
            try {
              var c = Mu(
                e.type,
                l
              );
              n = i.getSnapshotBeforeUpdate(
                c,
                a
              ), i.__reactInternalSnapshotBeforeUpdate = n;
            } catch (d) {
              de(e, e.return, d);
            }
          }
          break;
        case 3:
          if ((l & 1024) !== 0) {
            if (a = e.stateNode.containerInfo, n = a.nodeType, n === 9)
              af(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  af(a);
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
          n && a !== null && (n = rl(
            a.memoizedProps,
            a.stateNode
          ), l = e.memoizedProps, l = fl(l.default, l.update), l !== "none" && Zu(
            a,
            n,
            l,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((l & 1024) !== 0) throw Error(s(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, xn = a;
        break;
      }
      xn = e.return;
    }
  }
  function A0(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        Ja(t, n), a & 4 && Xi(5, n);
        break;
      case 1:
        if (Ja(t, n), a & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (c) {
              de(n, n.return, c);
            }
          else {
            var l = Mu(
              n.type,
              e.memoizedProps
            );
            e = e.memoizedState;
            try {
              t.componentDidUpdate(
                l,
                e,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              de(
                n,
                n.return,
                c
              );
            }
          }
        a & 64 && v0(n), a & 512 && ka(n, n.return);
        break;
      case 3:
        if (Ja(t, n), a & 64 && (t = n.updateQueue, t !== null)) {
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
            uh(t, e);
          } catch (c) {
            de(n, n.return, c);
          }
        }
        break;
      case 27:
        e === null && a & 4 && S0(n);
      case 26:
      case 5:
        Ja(t, n), e === null && a & 4 && mr(n), a & 512 && ka(n, n.return);
        break;
      case 12:
        Ja(t, n);
        break;
      case 31:
        Ja(t, n), a & 4 && _0(t, n);
        break;
      case 13:
        Ja(t, n), a & 4 && D0(t, n), a & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = E1.bind(
          null,
          n
        ), up(t, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || Sn, !a) {
          var i = e !== null && e.memoizedState !== null || ce;
          e = Sn, l = ce, Sn = a, (ce = i) && !l ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), Ba(
            t,
            n,
            a
          )) : Ja(t, n), Sn = e, ce = l;
        }
        break;
      case 30:
        Ja(t, n), a & 512 && ka(n, n.return);
        break;
      case 7:
        a & 512 && ka(n, n.return);
      default:
        Ja(t, n);
    }
  }
  function Tr(t, e) {
    for (t = t.child; t !== null; )
      N0(t, e), t = t.sibling;
  }
  function N0(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var l = t.stateNode, i = t.memoizedProps.style, c = i != null && i.hasOwnProperty("display") ? i.display : null;
            l.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (p) {
          de(t, t.return, p);
        }
        Or(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, Ot = !0;
        } catch (p) {
          de(t, t.return, p);
        }
        break;
      case 18:
        try {
          var d = t.stateNode;
          e ? xm(d, !0) : xm(t.stateNode, !1);
        } catch (p) {
          de(t, t.return, p);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Tr(t, e);
        break;
      default:
        Tr(t, e);
    }
  }
  function Or(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, a = e;
          switch (n.tag) {
            case 4:
              N0(n, a);
              break t;
            case 22:
              n.memoizedState === null && Or(n, a);
              break t;
            default:
              Or(n, a);
          }
        }
        t = t.sibling;
      }
  }
  function R0(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, R0(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && I(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Ye = null, Kn = !1;
  function _a(t, e, n) {
    for (n = n.child; n !== null; )
      C0(t, e, n), n = n.sibling;
  }
  function C0(t, e, n) {
    if (vn && typeof vn.onCommitFiberUnmount == "function")
      try {
        vn.onCommitFiberUnmount(In, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        ce || On(n, e), _a(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !ce && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        ce || On(n, e), Gi(n);
        var a = Ye, l = Kn;
        Jl(n.type) && (Ye = n.stateNode, Kn = !1), _a(
          t,
          e,
          n
        ), Um(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Ye = a, Kn = l;
        break;
      case 5:
        ce || On(n, e), Gi(n);
      case 6:
        if (n.tag === 6 && Gi(n), a = Ye, l = Kn, Ye = null, _a(
          t,
          e,
          n
        ), Ye = a, Kn = l, Ye !== null)
          if (Kn)
            try {
              (Ye.nodeType === 9 ? Ye.body : Ye.nodeName === "HTML" ? Ye.ownerDocument.body : Ye).removeChild(n.stateNode), Ot = !0;
            } catch (i) {
              de(
                n,
                e,
                i
              );
            }
          else
            try {
              Ye.removeChild(n.stateNode), Ot = !0;
            } catch (i) {
              de(
                n,
                e,
                i
              );
            }
        break;
      case 18:
        Ye !== null && (Kn ? (t = Ye, Sm(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), fi(t)) : Sm(Ye, n.stateNode));
        break;
      case 4:
        a = Ye, l = Kn, Ye = n.stateNode.containerInfo, Kn = !0, _a(
          t,
          e,
          n
        ), Ye = a, Kn = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Gl(2, n, e), ce || Gl(4, n, e), _a(
          t,
          e,
          n
        );
        break;
      case 1:
        ce || (On(n, e), a = n.stateNode, typeof a.componentWillUnmount == "function" && y0(
          n,
          e,
          a
        )), _a(
          t,
          e,
          n
        );
        break;
      case 21:
        _a(
          t,
          e,
          n
        );
        break;
      case 22:
        ce = (a = ce) || n.memoizedState !== null, _a(
          t,
          e,
          n
        ), ce = a;
        break;
      case 30:
        On(n, e), _a(
          t,
          e,
          n
        );
        break;
      case 7:
        ce || On(n, e), _a(
          t,
          e,
          n
        );
        break;
      default:
        _a(
          t,
          e,
          n
        );
    }
  }
  function _0(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        fi(t);
      } catch (n) {
        de(e, e.return, n);
      }
    }
  }
  function D0(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        fi(t);
      } catch (n) {
        de(e, e.return, n);
      }
  }
  function h1(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new z0()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new z0()), e;
      default:
        throw Error(s(435, t.tag));
    }
  }
  function fs(t, e) {
    var n = h1(t);
    e.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var l = T1.bind(null, t, a);
        a.then(l, l);
      }
    });
  }
  function jn(t, e, n) {
    var a = e.deletions;
    if (a !== null)
      for (var l = 0; l < a.length; l++) {
        var i = a[l], c = t, d = e, p = d;
        t: for (; p !== null; ) {
          switch (p.tag) {
            case 27:
              if (Jl(p.type)) {
                Ye = p.stateNode, Kn = !1;
                break t;
              }
              break;
            case 5:
              Ye = p.stateNode, Kn = !1;
              break t;
            case 3:
            case 4:
              Ye = p.stateNode.containerInfo, Kn = !0;
              break t;
          }
          p = p.return;
        }
        if (Ye === null) throw Error(s(160));
        C0(c, d, i), Ye = null, Kn = !1, c = i.alternate, c !== null && (c.return = null), i.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        B0(e, t, n), e = e.sibling;
  }
  var Da = null;
  function B0(t, e, n) {
    var a = t.alternate, l = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (l & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var i = 0; i < a.length; i++) {
            var c = a[i];
            c.ref.impl = c.nextImpl;
          }
        jn(e, t, n), kn(t), l & 4 && (Gl(3, t, t.return), Xi(3, t), Gl(5, t, t.return));
        break;
      case 1:
        jn(e, t, n), kn(t), l & 512 && (ce || a === null || On(a, a.return)), l & 64 && Sn && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (i = Da, jn(e, t, n), kn(t), l & 512 && (ce || a === null || On(a, a.return)), l & 4)
          if (l = a !== null ? a.memoizedState : null, n = t.memoizedState, a === null)
            if (n === null)
              if (t.stateNode === null)
                if (Sn)
                  t.stateNode = ym(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, l = i.ownerDocument || i;
                    e: switch (e) {
                      case "title":
                        a = l.getElementsByTagName("title")[0], (!a || a[Q] || a[m] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = l.createElement(e), l.head.insertBefore(
                          a,
                          l.querySelector("head > title")
                        )), zn(a, e, n), a[m] = t, Nt(a), e = a;
                        break t;
                      case "link":
                        if (i = Gm(
                          "link",
                          "href",
                          l
                        ).get(e + (n.href || ""))) {
                          for (c = 0; c < i.length; c++)
                            if (a = i[c], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              i.splice(c, 1);
                              break e;
                            }
                        }
                        a = l.createElement(e), zn(a, e, n), l.head.appendChild(a);
                        break;
                      case "meta":
                        if (i = Gm(
                          "meta",
                          "content",
                          l
                        ).get(e + (n.content || ""))) {
                          for (c = 0; c < i.length; c++)
                            if (a = i[c], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              i.splice(c, 1);
                              break e;
                            }
                        }
                        a = l.createElement(e), zn(a, e, n), l.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, e));
                    }
                    a[m] = t, Nt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                Sn || ff(i, t.type, t.stateNode);
            else
              t.stateNode = Xm(
                i,
                n,
                t.memoizedProps
              );
          else
            l !== n ? (l === null ? (e = a.stateNode, e === null || ce || e.parentNode.removeChild(e)) : l.count--, n === null ? Sn || ff(i, t.type, t.stateNode) : Xm(i, n, t.memoizedProps)) : n === null && t.stateNode !== null && gr(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        jn(e, t, n), kn(t), l & 512 && (ce || a === null || On(a, a.return)), a !== null && l & 4 && gr(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (i = Za, Za = !1, jn(e, t, n), Za = i, kn(t), l & 512 && (ce || a === null || On(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            Aa(e, ""), Ot = !0;
          } catch (D) {
            de(t, t.return, D);
          }
        }
        l & 4 && t.stateNode != null && (e = t.memoizedProps, gr(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), l & 1024 && (Mr = !0);
        break;
      case 6:
        if (jn(e, t, n), kn(t), l & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, Ot = !0;
          } catch (D) {
            de(t, t.return, D);
          }
        }
        break;
      case 3:
        if (Ot = !1, Os = null, i = Da, Da = $i(e.containerInfo), jn(e, t, n), Da = i, kn(t), l & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            fi(e.containerInfo);
          } catch (D) {
            de(t, t.return, D);
          }
        Mr && (Mr = !1, U0(t)), Ot = !1;
        break;
      case 4:
        l = Za, Za = Sn, a = $e(), i = Da, Da = $i(
          t.stateNode.containerInfo
        ), jn(e, t, n), kn(t), Da = i, Ot && ji && (cs = !0), Ot = a, Za = l;
        break;
      case 12:
        jn(e, t, n), kn(t);
        break;
      case 31:
        jn(e, t, n), kn(t), l & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, fs(t, e)));
        break;
      case 13:
        jn(e, t, n), kn(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (ms = cn()), l & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, fs(t, e)));
        break;
      case 22:
        i = t.memoizedState !== null, c = a !== null && a.memoizedState !== null;
        var d = Sn, p = ce, N = Za;
        Sn = d || i, Za = N || i, ce = p || c, jn(e, t, n), ce = p, Za = N, Sn = d, kn(t), l & 8192 && (e = t.stateNode, e._visibility = i ? e._visibility & -2 : e._visibility | 1, !i || a === null || c || Sn || ce || (e = c || ce, n = Sn, a = ce, Sn = i || Sn, ce = e, jl(t, 2), Sn = n, ce = a), !i && Za || Tr(t, i)), l & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, fs(t, n))));
        break;
      case 19:
        jn(e, t, n), kn(t), l & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, fs(t, e)));
        break;
      case 30:
        l & 512 && (ce || a === null || On(a, a.return)), l = $e(), i = ji, c = (n & 335544064) === n, d = t.memoizedProps, ji = c && fl(
          d.default,
          d.update
        ) !== "none", jn(e, t, n), kn(t), c && a !== null && Ot && (t.flags |= 4), ji = i, Ot = l;
        break;
      case 21:
        break;
      case 7:
        l & 512 && (ce || a === null || On(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        jn(e, t, n), kn(t);
    }
  }
  function kn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if (b0(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var l = t.return; l !== null; ) {
          if (hr(l)) {
            var i = l.stateNode;
            a === null ? a = [i] : a.push(i);
          }
          if (dr(l)) break;
          l = l.return;
        }
        var c = a;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var d = n.stateNode, p = vr(t);
            us(
              t,
              p,
              d,
              c
            );
            break;
          case 5:
            var N = n.stateNode;
            n.flags & 32 && (Aa(N, ""), n.flags &= -33);
            var D = vr(t);
            us(
              t,
              D,
              N,
              c
            );
            break;
          case 3:
          case 4:
            var k = n.stateNode.containerInfo, z = vr(t);
            yr(
              t,
              z,
              k,
              c
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (C) {
        de(t, t.return, C);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function U0(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        U0(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, ri = !0, e.reset(), ri = !1), t = t.sibling;
      }
  }
  function Ku(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        H0(e, t), e = e.sibling;
    else O0(e);
  }
  function H0(t, e) {
    var n = t.alternate;
    if (n === null) pr(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (Er = Ka = !1, w0(), Ku(e, t), !Ka && !cs) {
            if (t = Va, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                n = t[a];
                var l = t[a + 1];
                Mm(n, t[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + l + ")"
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
            )), Er = !0;
          }
          Va = null;
          break;
        case 5:
          Ku(e, t);
          break;
        case 4:
          a = Ka, Ka = !1, Ku(e, t), Ka && (cs = !0), Ka = a;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? pr(t, !1) : Ku(e, t));
          break;
        case 30:
          a = Ka, l = w0(), Ka = !1, Ku(e, t), Ka && (t.flags |= 4);
          var i = t.memoizedProps, c = t.stateNode;
          e = rl(i, c), c = rl(n.memoizedProps, c);
          var d = fl(i.default, i.update);
          d === "none" ? e = !1 : (i = n.memoizedState, n.memoizedState = null, n = t.child, Zn = 0, e = wr(
            t,
            n,
            e,
            c,
            d,
            i,
            !0
          ), Zn !== (i === null ? 0 : i.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (ti(
            t,
            t.memoizedProps.onUpdate
          ), Va = l) : l !== null && (l.push.apply(l, Va), Va = l), Ka = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ku(e, t);
      }
  }
  function Ja(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        A0(t, e.alternate, e), e = e.sibling;
  }
  function jl(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, a = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Gl(4, n, n.return), jl(
            n,
            a
          );
          break;
        case 1:
          On(n, n.return);
          var l = n.stateNode;
          typeof l.componentWillUnmount == "function" && y0(
            n,
            n.return,
            l
          ), jl(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Um(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          On(n, n.return), n.tag !== 5 && n.tag !== 27 || Gi(n), jl(
            n,
            a
          );
          break;
        case 6:
          Gi(n);
          break;
        case 26:
          On(n, n.return), l = n.stateNode, n.memoizedState !== null || l === null || ce || l.parentNode.removeChild(l), jl(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && jl(
            n,
            a
          );
          break;
        case 30:
          On(n, n.return), jl(
            n,
            a
          );
          break;
        case 7:
          On(n, n.return);
        default:
          jl(
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function Ba(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var a = e.alternate, l = t, i = e, c = i.flags, d = (n & 1) !== 0;
      switch (i.tag) {
        case 0:
        case 11:
        case 15:
          Ba(
            l,
            i,
            n
          ), Xi(4, i);
          break;
        case 1:
          if (Ba(
            l,
            i,
            n
          ), a = i, l = a.stateNode, typeof l.componentDidMount == "function")
            try {
              l.componentDidMount();
            } catch (D) {
              de(a, a.return, D);
            }
          if (a = i, l = a.updateQueue, l !== null) {
            var p = a.stateNode;
            try {
              var N = l.shared.hiddenCallbacks;
              if (N !== null)
                for (l.shared.hiddenCallbacks = null, l = 0; l < N.length; l++)
                  lh(N[l], p);
            } catch (D) {
              de(a, a.return, D);
            }
          }
          d && c & 64 && v0(i), ka(i, i.return);
          break;
        case 27:
          (n & 2) !== 0 && S0(i);
        case 5:
          i.tag !== 5 && i.tag !== 27 || p0(i), Ba(
            l,
            i,
            n
          ), d && a === null && c & 4 && mr(i), ka(i, i.return);
          break;
        case 6:
          p0(i);
          break;
        case 26:
          p = i.stateNode, i.memoizedState !== null || p === null || Sn || ff(
            $i(p.ownerDocument),
            i.type,
            p
          ), Ba(
            l,
            i,
            n
          ), d && a === null && c & 4 && mr(i), ka(i, i.return);
          break;
        case 12:
          Ba(
            l,
            i,
            n
          );
          break;
        case 31:
          Ba(
            l,
            i,
            n
          ), d && c & 4 && _0(l, i);
          break;
        case 13:
          Ba(
            l,
            i,
            n
          ), d && c & 4 && D0(l, i);
          break;
        case 22:
          i.memoizedState === null && Ba(
            l,
            i,
            n
          ), ka(i, i.return);
          break;
        case 30:
          Ba(
            l,
            i,
            n
          ), ka(i, i.return);
          break;
        case 7:
          ka(i, i.return);
        default:
          Ba(
            l,
            i,
            n
          );
      }
      e = e.sibling;
    }
  }
  function zr(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && zi(n));
  }
  function Ar(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && zi(t));
  }
  function xa(t, e, n, a) {
    var l = (n & 335544064) === n;
    if (e.subtreeFlags & (l ? 10262 : 10256))
      for (e = e.child; e !== null; )
        L0(
          t,
          e,
          n,
          a
        ), e = e.sibling;
    else l && T0(e);
  }
  function L0(t, e, n, a) {
    var l = (n & 335544064) === n;
    l && e.alternate === null && e.return !== null && e.return.alternate !== null && ss(e);
    var i = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        xa(
          t,
          e,
          n,
          a
        ), i & 2048 && Xi(9, e);
        break;
      case 1:
        xa(
          t,
          e,
          n,
          a
        );
        break;
      case 3:
        xa(
          t,
          e,
          n,
          a
        ), l && Er && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), i & 2048 && (i = null, e.alternate !== null && (i = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== i && (e.refCount++, i != null && zi(i)));
        break;
      case 12:
        if (i & 2048) {
          xa(
            t,
            e,
            n,
            a
          ), i = e.stateNode;
          try {
            var c = e.memoizedProps, d = c.id, p = c.onPostCommit;
            typeof p == "function" && p(
              d,
              e.alternate === null ? "mount" : "update",
              i.passiveEffectDuration,
              -0
            );
          } catch (N) {
            de(e, e.return, N);
          }
        } else
          xa(
            t,
            e,
            n,
            a
          );
        break;
      case 31:
        xa(
          t,
          e,
          n,
          a
        );
        break;
      case 13:
        xa(
          t,
          e,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        c = e.stateNode, d = e.alternate, e.memoizedState !== null ? (l && d !== null && d.memoizedState === null && ss(d), c._visibility & 2 ? xa(
          t,
          e,
          n,
          a
        ) : ki(
          t,
          e
        )) : (l && d !== null && d.memoizedState !== null && ss(e), c._visibility & 2 ? xa(
          t,
          e,
          n,
          a
        ) : (c._visibility |= 2, Ju(
          t,
          e,
          n,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), i & 2048 && zr(d, e);
        break;
      case 24:
        xa(
          t,
          e,
          n,
          a
        ), i & 2048 && Ar(e.alternate, e);
        break;
      case 30:
        l && (i = e.alternate, i !== null && (Qa(i.child, !0), Qa(e.child, !0))), xa(
          t,
          e,
          n,
          a
        );
        break;
      default:
        xa(
          t,
          e,
          n,
          a
        );
    }
  }
  function Ju(t, e, n, a, l) {
    for (l = l && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var i = t, c = e, d = n, p = a, N = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          Ju(
            i,
            c,
            d,
            p,
            l
          ), Xi(8, c);
          break;
        case 23:
          break;
        case 22:
          var D = c.stateNode;
          c.memoizedState !== null ? D._visibility & 2 ? Ju(
            i,
            c,
            d,
            p,
            l
          ) : ki(
            i,
            c
          ) : (D._visibility |= 2, Ju(
            i,
            c,
            d,
            p,
            l
          )), l && N & 2048 && zr(
            c.alternate,
            c
          );
          break;
        case 24:
          Ju(
            i,
            c,
            d,
            p,
            l
          ), l && N & 2048 && Ar(c.alternate, c);
          break;
        default:
          Ju(
            i,
            c,
            d,
            p,
            l
          );
      }
      e = e.sibling;
    }
  }
  function ki(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, a = e, l = a.flags;
        switch (a.tag) {
          case 22:
            ki(n, a), l & 2048 && zr(
              a.alternate,
              a
            );
            break;
          case 24:
            ki(n, a), l & 2048 && Ar(a.alternate, a);
            break;
          default:
            ki(n, a);
        }
        e = e.sibling;
      }
  }
  var Eu = 8192;
  function Tu(t, e, n) {
    if (t.subtreeFlags & Eu)
      for (t = t.child; t !== null; )
        q0(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function q0(t, e, n) {
    switch (t.tag) {
      case 26:
        Tu(
          t,
          e,
          n
        ), t.flags & Eu && (t.memoizedState !== null ? bp(
          n,
          Da,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Qm(n, t)));
        break;
      case 5:
        Tu(
          t,
          e,
          n
        ), t.flags & Eu && (t = t.stateNode, (e & 335544128) === e && Qm(n, t));
        break;
      case 3:
      case 4:
        var a = Da;
        Da = $i(t.stateNode.containerInfo), Tu(
          t,
          e,
          n
        ), Da = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Eu, Eu = 16777216, Tu(
          t,
          e,
          n
        ), Eu = a) : Tu(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Eu) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var l = t.stateNode;
          l.paired = null, la === null && (la = /* @__PURE__ */ new Map()), la.set(a, l);
        }
        Tu(
          t,
          e,
          n
        );
        break;
      default:
        Tu(
          t,
          e,
          n
        );
    }
  }
  function Y0(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function Vi(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          xn = a, G0(
            a,
            t
          );
        }
      Y0(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        X0(t), t = t.sibling;
  }
  function X0(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        Vi(t), t.flags & 2048 && Gl(9, t, t.return);
        break;
      case 3:
        Vi(t);
        break;
      case 12:
        Vi(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, ds(t)) : Vi(t);
        break;
      default:
        Vi(t);
    }
  }
  function ds(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          xn = a, G0(
            a,
            t
          );
        }
      Y0(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, e, e.return), ds(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, ds(e));
          break;
        default:
          ds(e);
      }
      t = t.sibling;
    }
  }
  function G0(t, e) {
    for (; xn !== null; ) {
      var n = xn;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Gl(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          zi(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, xn = a;
      else
        t: for (n = t; xn !== null; ) {
          a = xn;
          var l = a.sibling, i = a.return;
          if (R0(a), a === n) {
            xn = null;
            break t;
          }
          if (l !== null) {
            l.return = i, xn = l;
            break t;
          }
          xn = i;
        }
    }
  }
  var m1 = {
    getCacheForType: function(t) {
      var e = Mn(nn), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return Mn(nn).controller.signal;
    }
  }, g1 = typeof WeakMap == "function" ? WeakMap : Map, oe = 0, we = null, Jt = null, $t = 0, fe = 0, ua = null, kl = !1, Fu = !1, Nr = !1, Sl = 0, Ke = 0, Vl = 0, Ou = 0, hs = 0, ia = 0, Wu = 0, Qi = null, Jn = null, Rr = !1, ms = 0, j0 = 0, gs = 1 / 0, vs = null, Ql = null, ke = 0, Ua = null, zu = null, Fa = 0, Cr = 0, _r = null, k0 = null, $u = null, Iu = null, Pu = null, Zi = 0, ys = null;
  function oa() {
    return (oe & 2) !== 0 && $t !== 0 ? $t & -$t : ht.T !== null ? jr() : il();
  }
  function V0() {
    if (ia === 0)
      if (($t & 536870912) === 0 || Qt) {
        var t = tn;
        tn <<= 1, (tn & 3932160) === 0 && (tn = 262144), ia = t;
      } else ia = 536870912;
    return t = En.current, t !== null && (t.flags |= 32), ia;
  }
  function ti(t, e) {
    if (e != null) {
      var n = t.stateNode, a = n.ref;
      a === null && (a = n.ref = Em(
        rl(t.memoizedProps, n)
      )), Iu === null && (Iu = []), Iu.push(e.bind(null, a));
    }
  }
  function Fn(t, e, n) {
    (t === we && (fe === 2 || fe === 9) || t.cancelPendingCommit !== null) && (ei(t, 0), Zl(
      t,
      $t,
      ia,
      !1
    )), Ve(t, n), ((oe & 2) === 0 || t !== we) && (t === we && ((oe & 2) === 0 && (Ou |= n), Ke === 4 && Zl(
      t,
      $t,
      ia,
      !1
    )), Wa(t));
  }
  function Q0(t, e, n) {
    if ((oe & 6) !== 0) throw Error(s(327));
    var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || We(t, e), l = a ? p1(t, e) : Br(t, e, !0), i = a;
    do {
      if (l === 0) {
        Fu && !a && Zl(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, i && !v1(n)) {
          l = Br(t, e, !1), i = !1;
          continue;
        }
        if (l === 2) {
          if (i = e, t.errorRecoveryDisabledLanes & i)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            e = c;
            t: {
              var d = t;
              l = Qi;
              var p = d.current.memoizedState.isDehydrated;
              if (p && (ei(d, c).flags |= 256), c = Br(
                d,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (Nr && !p) {
                  d.errorRecoveryDisabledLanes |= i, Ou |= i, l = 4;
                  break t;
                }
                i = Jn, Jn = l, i !== null && (Jn === null ? Jn = i : Jn.push.apply(
                  Jn,
                  i
                ));
              }
              l = c;
            }
            if (i = !1, l !== 2) continue;
          }
        }
        if (l === 1) {
          ei(t, 0), Zl(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, i = l, i) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              Zl(
                a,
                e,
                ia,
                !kl
              );
              break t;
            case 2:
              Jn = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && (l = ms + 300 - cn(), 10 < l)) {
            if (Zl(
              a,
              e,
              ia,
              !kl
            ), Ln(a, 0, !0) !== 0) break t;
            Fa = e, a.timeoutHandle = Pr(
              Z0.bind(
                null,
                a,
                n,
                Jn,
                vs,
                Rr,
                e,
                ia,
                Ou,
                Wu,
                kl,
                i,
                "Throttled",
                -0,
                0
              ),
              l
            );
            break t;
          }
          Z0(
            a,
            n,
            Jn,
            vs,
            Rr,
            e,
            ia,
            Ou,
            Wu,
            kl,
            i,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Wa(t);
  }
  function Z0(t, e, n, a, l, i, c, d, p, N, D, k, z, C) {
    t.timeoutHandle = -1;
    var ot = e.subtreeFlags, gt = (i & 335544064) === i;
    if (k = null, (gt || ot & 8192 || (ot & 16785408) === 16785408) && (k = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: ae
    }, la = null, q0(
      e,
      i,
      k
    ), gt && (ot = k, gt = t.containerInfo, gt = (gt.nodeType === 9 ? gt : gt.ownerDocument).__reactViewTransition, gt != null && (ot.count++, ot.waitingForViewTransition = !0, ot = to.bind(ot), gt.finished.then(ot, ot))), ot = (i & 62914560) === i ? ms - cn() : (i & 4194048) === i ? j0 - cn() : 0, ot = Sp(
      k,
      ot
    ), ot !== null)) {
      Fa = i, t.cancelPendingCommit = ot(
        tm.bind(
          null,
          t,
          e,
          i,
          n,
          a,
          l,
          c,
          d,
          p,
          N,
          D,
          k,
          null,
          z,
          C
        )
      ), Zl(t, i, c, !N);
      return;
    }
    tm(
      t,
      e,
      i,
      n,
      a,
      l,
      c,
      d,
      p,
      N,
      D,
      k
    );
  }
  function v1(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var l = n[a], i = l.getSnapshot;
          l = l.value;
          try {
            if (!na(i(), l)) return !1;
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
  function Zl(t, e, n, a) {
    e = ma(t, e), e &= ~hs, e &= ~Ou, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var l = e; 0 < l; ) {
      var i = 31 - Ct(l), c = 1 << i;
      a[i] = -1, l &= ~c;
    }
    n !== 0 && Wt(t, n, e);
  }
  function ps() {
    return (oe & 6) === 0 ? (Ki(0), !1) : !0;
  }
  function Dr() {
    if (Jt !== null) {
      if (fe === 0)
        var t = Jt.return;
      else
        t = Jt, ml = mu = null, Gc(t), Gu = null, Ri = 0, t = Jt;
      for (; t !== null; )
        g0(t.alternate, t), t = t.return;
      Jt = null;
    }
  }
  function ei(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, X1(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), Fa = 0, Dr(), we = t, Jt = n = dl(t.current, null), $t = e, fe = 0, ua = null, kl = !1, Fu = We(t, e), Nr = !1, Wu = ia = hs = Ou = Vl = Ke = 0, Jn = Qi = null, Rr = !1, Sl = ma(t, e), Oo(), n;
  }
  function K0(t, e) {
    Yt = null, ht.H = $o, e === Xu || e === Lo ? (e = th(), fe = 3) : e === Ac ? (e = th(), fe = 4) : fe = e === nr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, ua = e, Jt === null && (Ke = 1, Io(
      t,
      ya(e, t.current)
    ));
  }
  function J0() {
    var t = En.current;
    return t === null ? !0 : ($t & 4194048) === $t ? Bn === null : ($t & 62914560) === $t || ($t & 536870912) !== 0 ? t === Bn : !1;
  }
  function F0() {
    var t = ht.H;
    return ht.H = $o, t === null ? $o : t;
  }
  function W0() {
    var t = ht.A;
    return ht.A = m1, t;
  }
  function bs() {
    Ke = 4, kl || ($t & 4194048) !== $t && En.current !== null || (Fu = !0), (Vl & 134217727) === 0 && (Ou & 134217727) === 0 || we === null || Zl(
      we,
      $t,
      ia,
      !1
    );
  }
  function Br(t, e, n) {
    var a = oe;
    oe |= 2;
    var l = F0(), i = W0();
    (we !== t || $t !== e) && (vs = null, ei(t, e)), e = !1;
    var c = Ke;
    t: do
      try {
        if (fe !== 0 && Jt !== null) {
          var d = Jt, p = ua;
          switch (fe) {
            case 8:
              Dr(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              En.current === null && (e = !0);
              var N = fe;
              if (fe = 0, ua = null, ni(t, d, p, N), n && Fu) {
                c = 0;
                break t;
              }
              break;
            default:
              N = fe, fe = 0, ua = null, ni(t, d, p, N);
          }
        }
        y1(), c = Ke;
        break;
      } catch (D) {
        K0(t, D);
      }
    while (!0);
    return e && t.shellSuspendCounter++, ml = mu = null, oe = a, ht.H = l, ht.A = i, Jt === null && (we = null, $t = 0, Oo()), c;
  }
  function y1() {
    for (; Jt !== null; ) $0(Jt);
  }
  function p1(t, e) {
    var n = oe;
    oe |= 2;
    var a = F0(), l = W0();
    we !== t || $t !== e ? (vs = null, gs = cn() + 500, ei(t, e)) : Fu = We(
      t,
      e
    );
    t: do
      try {
        if (fe !== 0 && Jt !== null) {
          e = Jt;
          var i = ua;
          e: switch (fe) {
            case 1:
              fe = 0, ua = null, ni(t, e, i, 1);
              break;
            case 2:
            case 9:
              if (Id(i)) {
                fe = 0, ua = null, I0(e);
                break;
              }
              e = function() {
                fe !== 2 && fe !== 9 || we !== t || (fe = 7), Wa(t);
              }, i.then(e, e);
              break t;
            case 3:
              fe = 7;
              break t;
            case 4:
              fe = 5;
              break t;
            case 7:
              Id(i) ? (fe = 0, ua = null, I0(e)) : (fe = 0, ua = null, ni(t, e, i, 7));
              break;
            case 5:
              var c = null;
              switch (Jt.tag) {
                case 26:
                  c = Jt.memoizedState;
                case 5:
                case 27:
                  var d = Jt;
                  if (c ? km(c) : d.stateNode.complete) {
                    fe = 0, ua = null;
                    var p = d.sibling;
                    if (p !== null) Jt = p;
                    else {
                      var N = d.return;
                      N !== null ? (Jt = N, Ss(N)) : Jt = null;
                    }
                    break e;
                  }
              }
              fe = 0, ua = null, ni(t, e, i, 5);
              break;
            case 6:
              fe = 0, ua = null, ni(t, e, i, 6);
              break;
            case 8:
              Dr(), Ke = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        b1();
        break;
      } catch (D) {
        K0(t, D);
      }
    while (!0);
    return ml = mu = null, ht.H = a, ht.A = l, oe = n, Jt !== null ? 0 : (we = null, $t = 0, Oo(), Ke);
  }
  function b1() {
    for (; Jt !== null && !uu(); )
      $0(Jt);
  }
  function $0(t) {
    var e = h0(t.alternate, t, Sl);
    t.memoizedProps = t.pendingProps, e === null ? Ss(t) : Jt = e;
  }
  function I0(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = i0(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          $t
        );
        break;
      case 11:
        e = i0(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          $t
        );
        break;
      case 5:
        Gc(e);
        var a = e;
        a === bn && (Qt ? (_o(a), a.tag === 5 && a.stateNode != null && (Oe = a.stateNode)) : (_o(a), Qt = !0));
      default:
        g0(n, e), e = Jt = Gd(e, Sl), e = h0(n, e, Sl);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ss(t) : Jt = e;
  }
  function ni(t, e, n, a) {
    ml = mu = null, Gc(e), Gu = null, Ri = 0;
    var l = e.return;
    try {
      if (i1(
        t,
        l,
        e,
        n,
        $t
      )) {
        Ke = 1, Io(
          t,
          ya(n, t.current)
        ), Jt = null;
        return;
      }
    } catch (i) {
      if (l !== null) throw Jt = l, i;
      Ke = 1, Io(
        t,
        ya(n, t.current)
      ), Jt = null;
      return;
    }
    e.flags & 32768 ? (Qt || a === 1 ? t = !0 : Fu || ($t & 536870912) !== 0 ? t = !1 : (kl = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = En.current, a !== null && a.tag === 13 && (a.flags |= 16384))), P0(e, t)) : Ss(e);
  }
  function Ss(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        P0(
          e,
          kl
        );
        return;
      }
      t = e.return;
      var n = r1(
        e.alternate,
        e,
        Sl
      );
      if (n !== null) {
        Jt = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        Jt = e;
        return;
      }
      Jt = e = t;
    } while (e !== null);
    Ke === 0 && (Ke = 5);
  }
  function P0(t, e) {
    do {
      var n = f1(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, Jt = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        Jt = t;
        return;
      }
      Jt = t = n;
    } while (t !== null);
    Ke = 6, Jt = null;
  }
  function tm(t, e, n, a, l, i, c, d, p, N, D, k) {
    t.cancelPendingCommit = null;
    do
      xs();
    while (ke !== 0);
    if ((oe & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      t === we && (Jt = we = null, $t = 0), zu = e, Ua = t, Fa = n, _r = l, k0 = a, S1(
        t,
        e,
        n,
        c,
        d,
        p,
        k
      );
    }
  }
  function S1(t, e, n, a, l, i, c) {
    var d = e.lanes | e.childLanes;
    if (Cr = d, d |= gc, ul(
      t,
      n,
      d,
      a,
      l,
      i
    ), Iu = null, (n & 335544064) === n ? (Pu = Jy(t), a = 10262) : (Pu = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, O1(Cn, function() {
      return qr(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), is = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ht.T, ht.T = null, l = wt.p, wt.p = 2, i = oe, oe |= 4;
      try {
        d1(t, e, n);
      } finally {
        oe = i, wt.p = l, ht.T = a;
      }
    }
    ke = 1, is ? $u = Z1(
      c,
      t.containerInfo,
      Pu,
      Ur,
      Hr,
      w1,
      Lr,
      qr,
      x1
    ) : (Ur(), Hr(), Lr());
  }
  function x1(t) {
    if (ke !== 0) {
      var e = Ua.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function w1() {
    ke === 3 && (ke = 0, H0(zu, Ua), ke = 4);
  }
  function Ur() {
    if (ke === 1) {
      ke = 0;
      var t = Ua, e = zu, n = Fa, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ht.T, ht.T = null;
        var l = wt.p;
        wt.p = 2;
        var i = oe;
        oe |= 4;
        try {
          ji = cs = !1, B0(e, t, n), n = Wr;
          var c = Cd(t.containerInfo), d = n.focusedElem, p = n.selectionRange;
          if (c !== d && d && d.ownerDocument && Rd(
            d.ownerDocument.documentElement,
            d
          )) {
            if (p !== null && rc(d)) {
              var N = p.start, D = p.end;
              if (D === void 0 && (D = N), "selectionStart" in d)
                d.selectionStart = N, d.selectionEnd = Math.min(
                  D,
                  d.value.length
                );
              else {
                var k = d.ownerDocument || document, z = k && k.defaultView || window;
                if (z.getSelection) {
                  var C = z.getSelection(), ot = d.textContent.length, gt = Math.min(p.start, ot), Xt = p.end === void 0 ? gt : Math.min(p.end, ot);
                  !C.extend && gt > Xt && (c = Xt, Xt = gt, gt = c);
                  var A = Nd(
                    d,
                    gt
                  ), O = Nd(
                    d,
                    Xt
                  );
                  if (A && O && (C.rangeCount !== 1 || C.anchorNode !== A.node || C.anchorOffset !== A.offset || C.focusNode !== O.node || C.focusOffset !== O.offset)) {
                    var R = k.createRange();
                    R.setStart(A.node, A.offset), C.removeAllRanges(), gt > Xt ? (C.addRange(R), C.extend(O.node, O.offset)) : (R.setEnd(O.node, O.offset), C.addRange(R));
                  }
                }
              }
            }
            for (k = [], C = d; C = C.parentNode; )
              C.nodeType === 1 && k.push({
                element: C,
                left: C.scrollLeft,
                top: C.scrollTop
              });
            for (typeof d.focus == "function" && d.focus(), d = 0; d < k.length; d++) {
              var j = k[d];
              j.element.scrollLeft = j.left, j.element.scrollTop = j.top;
            }
          }
          ri = !!Fr, Wr = Fr = null;
        } finally {
          oe = i, wt.p = l, ht.T = a;
        }
      }
      t.current = e, ke = 2;
    }
  }
  function Hr() {
    if (ke === 2) {
      ke = 0;
      var t = Ua, e = zu, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = ht.T, ht.T = null;
        var a = wt.p;
        wt.p = 2;
        var l = oe;
        oe |= 4;
        try {
          A0(t, e.alternate, e);
        } finally {
          oe = l, wt.p = a, ht.T = n;
        }
      }
      ke = 3;
    }
  }
  function Lr() {
    if (ke === 4 || ke === 3) {
      ke = 0;
      var t = $u;
      $u = null, be();
      var e = Ua, n = zu, a = Fa, l = k0, i = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & i) !== 0 || (n.flags & i) !== 0 ? ke = 5 : (ke = 0, zu = Ua = null, em(e, e.pendingLanes)), i = e.pendingLanes, i === 0 && (Ql = null), Ol(a), n = n.stateNode, vn && typeof vn.onCommitFiberRoot == "function")
        try {
          vn.onCommitFiberRoot(
            In,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (l !== null) {
        n = ht.T, i = wt.p, wt.p = 2, ht.T = null;
        try {
          for (var c = e.onRecoverableError, d = 0; d < l.length; d++) {
            var p = l[d];
            c(p.value, {
              componentStack: p.stack
            });
          }
        } finally {
          ht.T = n, wt.p = i;
        }
      }
      if (l = Iu, c = Pu, Pu = null, l !== null && (Iu = null, c === null && (c = []), t !== null))
        for (p = 0; p < l.length; p++)
          n = (0, l[p])(
            c
          ), n !== void 0 && t.finished.finally(n);
      (Fa & 3) !== 0 && xs(), Wa(e), i = e.pendingLanes, (a & 261930) !== 0 && (i & 42) !== 0 ? e === ys ? Zi++ : (Zi = 0, ys = e) : (Zi = 0, ys = null), Ki(0);
    }
  }
  function em(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, zi(e)));
  }
  function xs() {
    return $u !== null && ($u.skipTransition(), $u = null), Ur(), Hr(), Lr(), qr();
  }
  function qr() {
    if (ke !== 5) return !1;
    var t = Ua, e = Cr;
    Cr = 0;
    var n = Ol(Fa), a = ht.T, l = wt.p;
    try {
      wt.p = 32 > n ? 32 : n, ht.T = null, n = _r, _r = null;
      var i = Ua, c = Fa;
      if (ke = 0, zu = Ua = null, Fa = 0, (oe & 6) !== 0) throw Error(s(331));
      var d = oe;
      if (oe |= 4, X0(i.current), L0(
        i,
        i.current,
        c,
        n
      ), oe = d, Ki(0, !1), vn && typeof vn.onPostCommitFiberRoot == "function")
        try {
          vn.onPostCommitFiberRoot(In, i);
        } catch {
        }
      return !0;
    } finally {
      wt.p = l, ht.T = a, em(t, e);
    }
  }
  function nm(t, e, n) {
    e = ya(n, e), e = er(t.stateNode, e, 2), t = Ll(t, e, 2), t !== null && (Ve(t, 2), Wa(t));
  }
  function de(t, e, n) {
    if (t.tag === 3)
      nm(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          nm(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (Ql === null || !Ql.has(a))) {
            t = ya(n, t), n = Ih(2), a = Ll(e, n, 2), a !== null && (Ph(
              n,
              a,
              e,
              t
            ), Ve(a, 2), Wa(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function Yr(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new g1();
      var l = /* @__PURE__ */ new Set();
      a.set(e, l);
    } else
      l = a.get(e), l === void 0 && (l = /* @__PURE__ */ new Set(), a.set(e, l));
    l.has(n) || (Nr = !0, l.add(n), t = M1.bind(null, t, e, n), e.then(t, t));
  }
  function M1(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, we === t && ($t & n) === n && ((Ke === 4 || Ke === 3 && ($t & 62914560) === $t && 300 > cn() - ms) && (oe & 2) === 0 ? ei(t, 0) : hs |= n, Wu === $t && (Wu = 0)), Wa(t);
  }
  function am(t, e) {
    e === 0 && (e = qa()), t = fu(t, e), t !== null && (Ve(t, e), Wa(t));
  }
  function E1(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), am(t, n);
  }
  function T1(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode, l = t.memoizedState;
        l !== null && (n = l.retryLane);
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
    a !== null && a.delete(e), am(t, n);
  }
  function O1(t, e) {
    return al(t, e);
  }
  var ai = null, li = null, Xr = !1, ws = !1, Gr = !1, Kl = 0;
  function Wa(t) {
    t !== li && t.next === null && (li === null ? ai = li = t : li = li.next = t), ws = !0, Xr || (Xr = !0, A1());
  }
  function Ki(t, e) {
    if (!Gr && ws) {
      Gr = !0;
      do
        for (var n = !1, a = ai; a !== null; ) {
          if (t !== 0) {
            var l = a.pendingLanes;
            if (l === 0) var i = 0;
            else {
              var c = a.suspendedLanes, d = a.pingedLanes;
              i = (1 << 31 - Ct(42 | t) + 1) - 1, i &= l & ~(c & ~d), i = i & 201326741 ? i & 201326741 | 1 : i ? i | 2 : 0;
            }
            i !== 0 && (n = !0, om(a, i));
          } else
            i = $t, i = Ln(
              a,
              a === we ? i : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (i & 3) === 0 || We(a, i) || (n = !0, om(a, i));
          a = a.next;
        }
      while (n);
      Gr = !1;
    }
  }
  function z1() {
    lm();
  }
  function lm() {
    ws = Xr = !1;
    var t = 0;
    Kl !== 0 && Y1() && (t = Kl);
    for (var e = cn(), n = null, a = ai; a !== null; ) {
      var l = a.next, i = um(a, e);
      i === 0 ? (a.next = null, n === null ? ai = l : n.next = l, l === null && (li = n)) : (n = a, (t !== 0 || (i & 3) !== 0) && (ws = !0)), a = l;
    }
    ke !== 0 && ke !== 5 || Ki(t), Kl !== 0 && (Kl = 0);
  }
  function um(t, e) {
    for (var n = t.suspendedLanes, a = t.pingedLanes, l = t.expirationTimes, i = t.pendingLanes & -62914561; 0 < i; ) {
      var c = 31 - Ct(i), d = 1 << c, p = l[c];
      p === -1 ? ((d & n) === 0 || (d & a) !== 0) && (l[c] = qn(d, e)) : p <= e && (t.expiredLanes |= d), i &= ~d;
    }
    if (e = we, n = $t, n = Ln(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, n === 0 || t === e && (fe === 2 || fe === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && ll(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || We(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (a !== null && ll(a), Ol(n)) {
        case 2:
        case 8:
          n = ou;
          break;
        case 32:
          n = Cn;
          break;
        case 268435456:
          n = su;
          break;
        default:
          n = Cn;
      }
      return a = im.bind(null, t), n = al(n, a), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return a !== null && a !== null && ll(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function im(t, e) {
    if (ke !== 0 && ke !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (xs() && t.callbackNode !== n)
      return null;
    var a = $t;
    return a = Ln(
      t,
      t === we ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Q0(t, a, e), um(t, cn()), t.callbackNode != null && t.callbackNode === n ? im.bind(null, t) : null);
  }
  function om(t, e) {
    if (xs()) return null;
    Q0(t, e, !0);
  }
  function A1() {
    G1(function() {
      (oe & 6) !== 0 ? al(
        iu,
        z1
      ) : lm();
    });
  }
  function jr() {
    if (Kl === 0) {
      var t = yu;
      t === 0 && (t = De, De <<= 1, (De & 261888) === 0 && (De = 256)), Kl = t;
    }
    return Kl;
  }
  function sm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Le(t);
  }
  function N1(t, e, n, a, l) {
    if (e === "submit" && n && n.stateNode === l) {
      var i = sm(
        (l[y] || null).action
      ), c = a.submitter;
      c && (e = (e = c[y] || null) ? sm(e.formAction) : c.getAttribute("formAction"), e !== null && (i = e, c = null));
      var d = new wo(
        "action",
        "action",
        null,
        a,
        l
      );
      t.push({
        event: d,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (Kl !== 0) {
                  var p = new FormData(l, c);
                  Wc(
                    n,
                    {
                      pending: !0,
                      data: p,
                      method: l.method,
                      action: i
                    },
                    null,
                    p
                  );
                }
              } else
                typeof i == "function" && (d.preventDefault(), p = new FormData(l, c), Wc(
                  n,
                  {
                    pending: !0,
                    data: p,
                    method: l.method,
                    action: i
                  },
                  i,
                  p
                ));
            },
            currentTarget: l
          }
        ]
      });
    }
  }
  for (var kr = 0; kr < mc.length; kr++) {
    var Vr = mc[kr], R1 = Vr.toLowerCase(), C1 = Vr[0].toUpperCase() + Vr.slice(1);
    Ca(
      R1,
      "on" + C1
    );
  }
  Ca(Bd, "onAnimationEnd"), Ca(Ud, "onAnimationIteration"), Ca(Hd, "onAnimationStart"), Ca("dblclick", "onDoubleClick"), Ca("focusin", "onFocus"), Ca("focusout", "onBlur"), Ca(Xy, "onTransitionRun"), Ca(Gy, "onTransitionStart"), Ca(jy, "onTransitionCancel"), Ca(Ld, "onTransitionEnd"), Ae("onMouseEnter", ["mouseout", "mouseover"]), Ae("onMouseLeave", ["mouseout", "mouseover"]), Ae("onPointerEnter", ["pointerout", "pointerover"]), Ae("onPointerLeave", ["pointerout", "pointerover"]), se(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), se(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), se("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), se(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), se(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), se(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Ji = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), _1 = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ji)
  );
  function cm(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n], l = a.event;
      a = a.listeners;
      t: {
        var i = void 0;
        if (e)
          for (var c = a.length - 1; 0 <= c; c--) {
            var d = a[c], p = d.instance, N = d.currentTarget;
            if (d = d.listener, p !== i && l.isPropagationStopped())
              break t;
            i = d, l.currentTarget = N;
            try {
              i(l);
            } catch (D) {
              To(D);
            }
            l.currentTarget = null, i = p;
          }
        else
          for (c = 0; c < a.length; c++) {
            if (d = a[c], p = d.instance, N = d.currentTarget, d = d.listener, p !== i && l.isPropagationStopped())
              break t;
            i = d, l.currentTarget = N;
            try {
              i(l);
            } catch (D) {
              To(D);
            }
            l.currentTarget = null, i = p;
          }
      }
    }
  }
  function Ft(t, e) {
    var n = e[U];
    n === void 0 && (n = e[U] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    n.has(a) || (rm(e, t, 2, !1), n.add(a));
  }
  function Qr(t, e, n) {
    var a = 0;
    e && (a |= 4), rm(
      n,
      t,
      a,
      e
    );
  }
  var Ms = "_reactListening" + Math.random().toString(36).slice(2);
  function Zr(t) {
    if (!t[Ms]) {
      t[Ms] = !0, St.forEach(function(n) {
        n !== "selectionchange" && (_1.has(n) || Qr(n, !1, t), Qr(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ms] || (e[Ms] = !0, Qr("selectionchange", !1, e));
    }
  }
  function rm(t, e, n, a) {
    switch (Pm(e)) {
      case 2:
        var l = Ep;
        break;
      case 8:
        l = Tp;
        break;
      default:
        l = hf;
    }
    n = l.bind(
      null,
      e,
      n,
      t
    ), l = void 0, !zl || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (l = !0), a ? l !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: l
    }) : t.addEventListener(e, n, !0) : l !== void 0 ? t.addEventListener(e, n, {
      passive: l
    }) : t.addEventListener(e, n, !1);
  }
  function Kr(t, e, n, a, l) {
    var i = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var c = a.tag;
        if (c === 3 || c === 4) {
          var d = a.stateNode.containerInfo;
          if (d === l) break;
          if (c === 4)
            for (c = a.return; c !== null; ) {
              var p = c.tag;
              if ((p === 3 || p === 4) && c.stateNode.containerInfo === l)
                return;
              c = c.return;
            }
          for (; d !== null; ) {
            if (c = lt(d), c === null) return;
            if (p = c.tag, p === 5 || p === 6 || p === 26 || p === 27) {
              a = i = c;
              continue t;
            }
            d = d.parentNode;
          }
        }
        a = a.return;
      }
    ye(function() {
      var N = i, D = Ra(n), k = [];
      t: {
        var z = qd.get(t);
        if (z !== void 0) {
          var C = wo, ot = t;
          switch (t) {
            case "keypress":
              if (So(n) === 0) break t;
            case "keydown":
            case "keyup":
              C = vy;
              break;
            case "focusin":
              ot = "focus", C = lc;
              break;
            case "focusout":
              ot = "blur", C = lc;
              break;
            case "beforeblur":
            case "afterblur":
              C = lc;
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
              C = hd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              C = ly;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              C = xy;
              break;
            case Bd:
            case Ud:
            case Hd:
              C = oy;
              break;
            case Ld:
              C = My;
              break;
            case "scroll":
            case "scrollend":
              C = ny;
              break;
            case "wheel":
              C = Ty;
              break;
            case "copy":
            case "cut":
            case "paste":
              C = cy;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              C = gd;
              break;
            case "submit":
              C = by;
              break;
            case "toggle":
            case "beforetoggle":
              C = zy;
          }
          var gt = (e & 4) !== 0, Xt = !gt && (t === "scroll" || t === "scrollend"), A = gt ? z !== null ? z + "Capture" : null : z;
          gt = [];
          for (var O = N, R; O !== null; ) {
            var j = O;
            if (R = j.stateNode, j = j.tag, j !== 5 && j !== 26 && j !== 27 || R === null || A === null || (j = Yn(O, A), j != null && gt.push(
              Fi(O, j, R)
            )), Xt) break;
            O = O.return;
          }
          0 < gt.length && (z = new C(
            z,
            ot,
            null,
            n,
            D
          ), k.push({ event: z, listeners: gt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (C = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", C && n !== Na && (ot = n.relatedTarget || n.fromElement) && (lt(ot) || ot[B]))
            break t;
          (z || C) && (ot = D.window === D ? D : (C = D.ownerDocument) ? C.defaultView || C.parentWindow : window, z ? (C = n.relatedTarget || n.toElement, z = N, C = C ? lt(C) : null, C !== null && (Xt = h(C), gt = C.tag, C !== Xt || gt !== 5 && gt !== 27 && gt !== 6) && (C = null)) : (z = null, C = N), z !== C && (gt = hd, j = "onMouseLeave", A = "onMouseEnter", O = "mouse", (t === "pointerout" || t === "pointerover") && (gt = gd, j = "onPointerLeave", A = "onPointerEnter", O = "pointer"), Xt = z == null ? ot : rt(z), R = C == null ? ot : rt(C), ot = new gt(
            j,
            O + "leave",
            z,
            n,
            D
          ), ot.target = Xt, ot.relatedTarget = R, j = null, lt(D) === N && (gt = new gt(
            A,
            O + "enter",
            C,
            n,
            D
          ), gt.target = R, gt.relatedTarget = Xt, j = gt), Xt = j, gt = z && C ? ut(
            z,
            C,
            D1
          ) : null, z !== null && fm(
            k,
            ot,
            z,
            gt,
            !1
          ), C !== null && Xt !== null && fm(
            k,
            Xt,
            C,
            gt,
            !0
          )));
        }
        t: {
          if (z = N ? rt(N) : window, C = z.nodeName && z.nodeName.toLowerCase(), C === "select" || C === "input" && z.type === "file")
            var mt = Md;
          else if (xd(z))
            if (Ed)
              mt = Ly;
            else {
              mt = Uy;
              var It = By;
            }
          else
            C = z.nodeName, !C || C.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? N && ga(N.elementType) && (mt = Md) : mt = Hy;
          if (mt && (mt = mt(t, N))) {
            wd(
              k,
              mt,
              n,
              D
            );
            break t;
          }
          It && It(t, z, N);
        }
        switch (It = N ? rt(N) : window, t) {
          case "focusin":
            (xd(It) || It.contentEditable === "true") && (_u = It, fc = N, Ei = null);
            break;
          case "focusout":
            Ei = fc = _u = null;
            break;
          case "mousedown":
            dc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            dc = !1, _d(k, n, D);
            break;
          case "selectionchange":
            if (Yy) break;
          case "keydown":
          case "keyup":
            _d(k, n, D);
        }
        var Et;
        if (ic)
          t: {
            switch (t) {
              case "compositionstart":
                var Rt = "onCompositionStart";
                break t;
              case "compositionend":
                Rt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                Rt = "onCompositionUpdate";
                break t;
            }
            Rt = void 0;
          }
        else
          Cu ? bd(t, n) && (Rt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (Rt = "onCompositionStart");
        Rt && (vd && n.locale !== "ko" && (Cu || Rt !== "onCompositionStart" ? Rt === "onCompositionEnd" && Cu && (Et = fd()) : (Al = D, ec = "value" in Al ? Al.value : Al.textContent, Cu = !0)), It = Es(N, Rt), 0 < It.length && (Rt = new md(
          Rt,
          t,
          null,
          n,
          D
        ), k.push({ event: Rt, listeners: It }), Et ? Rt.data = Et : (Et = Sd(n), Et !== null && (Rt.data = Et)))), (Et = Ny ? Ry(t, n) : Cy(t, n)) && (Rt = Es(N, "onBeforeInput"), 0 < Rt.length && (It = new md(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          D
        ), k.push({
          event: It,
          listeners: Rt
        }), It.data = Et)), N1(
          k,
          t,
          N,
          n,
          D
        );
      }
      cm(k, e);
    });
  }
  function Fi(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Es(t, e) {
    for (var n = e + "Capture", a = []; t !== null; ) {
      var l = t, i = l.stateNode;
      if (l = l.tag, l !== 5 && l !== 26 && l !== 27 || i === null || (l = Yn(t, n), l != null && a.unshift(
        Fi(t, l, i)
      ), l = Yn(t, e), l != null && a.push(
        Fi(t, l, i)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function D1(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function fm(t, e, n, a, l) {
    for (var i = e._reactName, c = []; n !== null && n !== a; ) {
      var d = n, p = d.alternate, N = d.stateNode;
      if (d = d.tag, p !== null && p === a) break;
      d !== 5 && d !== 26 && d !== 27 || N === null || (p = N, l ? (N = Yn(n, i), N != null && c.unshift(
        Fi(n, N, p)
      )) : l || (N = Yn(n, i), N != null && c.push(
        Fi(n, N, p)
      ))), n = n.return;
    }
    c.length !== 0 && t.push({ event: e, listeners: c });
  }
  var B1 = /\r\n?/g, U1 = /\u0000|\uFFFD/g;
  function dm(t) {
    return (typeof t == "string" ? t : "" + t).replace(B1, `
`).replace(U1, "");
  }
  function hm(t, e) {
    return e = dm(e), dm(t) === e;
  }
  function he(t, e, n, a, l, i) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || Aa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && Aa(t, "" + a);
        else return;
        break;
      case "className":
        Qe(t, "class", a);
        break;
      case "tabIndex":
        Qe(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Qe(t, n, a);
        break;
      case "style":
        ta(t, a, i);
        return;
      case "data":
        if (e !== "object") {
          Qe(t, "data", a);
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
        a = Le(a), t.setAttribute(n, a);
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
          typeof i == "function" && (n === "formAction" ? (e !== "input" && he(t, e, "name", l.name, l, null), he(
            t,
            e,
            "formEncType",
            l.formEncType,
            l,
            null
          ), he(
            t,
            e,
            "formMethod",
            l.formMethod,
            l,
            null
          ), he(
            t,
            e,
            "formTarget",
            l.formTarget,
            l,
            null
          )) : (he(t, e, "encType", l.encType, l, null), he(t, e, "method", l.method, l, null), he(t, e, "target", l.target, l, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = Le(a), t.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (t.onclick = ae);
        return;
      case "onScroll":
        a != null && Ft("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Ft("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(s(60));
            i?.__html !== n && (t.innerHTML = n);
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
        n = Le(a), t.setAttributeNS(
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
        Ft("beforetoggle", t), Ft("toggle", t), xe(t, "popover", a);
        break;
      case "xlinkActuate":
        zt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        zt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        zt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        zt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        zt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        zt(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        zt(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        zt(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        zt(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        xe(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = ea.get(n) || n, xe(t, n, a);
        else return;
    }
    Ot = !0;
  }
  function Jr(t, e, n, a, l, i) {
    switch (n) {
      case "style":
        ta(t, a, i);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (l.children != null) throw Error(s(60));
            i?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") Aa(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          Aa(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Ft("scroll", t);
        return;
      case "onScrollEnd":
        a != null && Ft("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = ae);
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
        if (!Be.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (l = n.endsWith("Capture"), i = n.slice(2, l ? n.length - 7 : void 0), e = t[y] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(i, e, l), typeof a == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(i, a, l);
              break t;
            }
            Ot = !0, n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : xe(t, n, a);
          }
        return;
    }
    Ot = !0;
  }
  function zn(t, e, n) {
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
        Ft("error", t), Ft("load", t);
        var a = !1, l = !1, i;
        for (i in n)
          if (n.hasOwnProperty(i)) {
            var c = n[i];
            if (c != null)
              switch (i) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  l = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  he(t, e, i, c, n, null);
              }
          }
        l && he(t, e, "srcSet", n.srcSet, n, null), a && he(t, e, "src", n.src, n, null);
        return;
      case "input":
        Ft("invalid", t);
        var d = i = c = l = null, p = null, N = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var D = n[a];
            if (D != null)
              switch (a) {
                case "name":
                  l = D;
                  break;
                case "type":
                  c = D;
                  break;
                case "checked":
                  p = D;
                  break;
                case "defaultChecked":
                  N = D;
                  break;
                case "value":
                  i = D;
                  break;
                case "defaultValue":
                  d = D;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (D != null)
                    throw Error(s(137, e));
                  break;
                default:
                  he(t, e, a, D, n, null);
              }
          }
        Re(
          t,
          i,
          d,
          p,
          N,
          c,
          l,
          !1
        );
        return;
      case "select":
        Ft("invalid", t), a = c = i = null;
        for (l in n)
          if (n.hasOwnProperty(l) && (d = n[l], d != null))
            switch (l) {
              case "value":
                i = d;
                break;
              case "defaultValue":
                c = d;
                break;
              case "multiple":
                a = d;
              default:
                he(t, e, l, d, n, null);
            }
        e = i, n = c, t.multiple = !!a, e != null ? _n(t, !!a, e, !1) : n != null && _n(t, !!a, n, !0);
        return;
      case "textarea":
        Ft("invalid", t), i = l = a = null;
        for (c in n)
          if (n.hasOwnProperty(c) && (d = n[c], d != null))
            switch (c) {
              case "value":
                a = d;
                break;
              case "defaultValue":
                l = d;
                break;
              case "children":
                i = d;
                break;
              case "dangerouslySetInnerHTML":
                if (d != null) throw Error(s(91));
                break;
              default:
                he(t, e, c, d, n, null);
            }
        Xa(t, a, l, i);
        return;
      case "option":
        for (p in n)
          n.hasOwnProperty(p) && (a = n[p], a != null) && (p === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : he(t, e, p, a, n, null));
        return;
      case "dialog":
        Ft("beforetoggle", t), Ft("toggle", t), Ft("cancel", t), Ft("close", t);
        break;
      case "iframe":
      case "object":
        Ft("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Ji.length; a++)
          Ft(Ji[a], t);
        break;
      case "image":
        Ft("error", t), Ft("load", t);
        break;
      case "details":
        Ft("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        Ft("error", t), Ft("load", t);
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
        for (N in n)
          if (n.hasOwnProperty(N) && (a = n[N], a != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(s(137, e));
              default:
                he(t, e, N, a, n, null);
            }
        return;
      default:
        if (ga(e)) {
          for (D in n)
            n.hasOwnProperty(D) && (a = n[D], a !== void 0 && Jr(
              t,
              e,
              D,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (d in n)
      n.hasOwnProperty(d) && (a = n[d], a != null && he(t, e, d, a, n, null));
  }
  var H1 = {};
  function L1(t, e, n, a) {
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
        var l = null, i = null, c = null, d = null, p = null, N = null, D = null;
        for (C in n) {
          var k = n[C];
          if (n.hasOwnProperty(C) && k != null)
            switch (C) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                p = k;
              default:
                a.hasOwnProperty(C) || he(t, e, C, null, a, k);
            }
        }
        for (var z in a) {
          var C = a[z];
          if (k = n[z], a.hasOwnProperty(z) && (C != null || k != null))
            switch (z) {
              case "type":
                C !== k && (Ot = !0), i = C;
                break;
              case "name":
                C !== k && (Ot = !0), l = C;
                break;
              case "checked":
                C !== k && (Ot = !0), N = C;
                break;
              case "defaultChecked":
                C !== k && (Ot = !0), D = C;
                break;
              case "value":
                C !== k && (Ot = !0), c = C;
                break;
              case "defaultValue":
                C !== k && (Ot = !0), d = C;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null)
                  throw Error(s(137, e));
                break;
              default:
                C !== k && he(
                  t,
                  e,
                  z,
                  C,
                  a,
                  k
                );
            }
        }
        le(
          t,
          c,
          d,
          p,
          N,
          D,
          i,
          l
        );
        return;
      case "select":
        C = c = d = z = null;
        for (i in n)
          if (p = n[i], n.hasOwnProperty(i) && p != null)
            switch (i) {
              case "value":
                break;
              case "multiple":
                C = p;
              default:
                a.hasOwnProperty(i) || he(
                  t,
                  e,
                  i,
                  null,
                  a,
                  p
                );
            }
        for (l in a)
          if (i = a[l], p = n[l], a.hasOwnProperty(l) && (i != null || p != null))
            switch (l) {
              case "value":
                i !== p && (Ot = !0), z = i;
                break;
              case "defaultValue":
                i !== p && (Ot = !0), d = i;
                break;
              case "multiple":
                i !== p && (Ot = !0), c = i;
              default:
                i !== p && he(
                  t,
                  e,
                  l,
                  i,
                  a,
                  p
                );
            }
        e = d, n = c, a = C, z != null ? _n(t, !!n, z, !1) : !!a != !!n && (e != null ? _n(t, !!n, e, !0) : _n(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        C = z = null;
        for (d in n)
          if (l = n[d], n.hasOwnProperty(d) && l != null && !a.hasOwnProperty(d))
            switch (d) {
              case "value":
                break;
              case "children":
                break;
              default:
                he(t, e, d, null, a, l);
            }
        for (c in a)
          if (l = a[c], i = n[c], a.hasOwnProperty(c) && (l != null || i != null))
            switch (c) {
              case "value":
                l !== i && (Ot = !0), z = l;
                break;
              case "defaultValue":
                l !== i && (Ot = !0), C = l;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (l != null) throw Error(s(91));
                break;
              default:
                l !== i && he(t, e, c, l, a, i);
            }
        za(t, z, C);
        return;
      case "option":
        for (var ot in n)
          z = n[ot], n.hasOwnProperty(ot) && z != null && !a.hasOwnProperty(ot) && (ot === "selected" ? t.selected = !1 : he(
            t,
            e,
            ot,
            null,
            a,
            z
          ));
        for (p in a)
          z = a[p], C = n[p], a.hasOwnProperty(p) && z !== C && (z != null || C != null) && (p === "selected" ? (z !== C && (Ot = !0), t.selected = z && typeof z != "function" && typeof z != "symbol") : he(
            t,
            e,
            p,
            z,
            a,
            C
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
        for (var gt in n)
          z = n[gt], n.hasOwnProperty(gt) && z != null && !a.hasOwnProperty(gt) && he(t, e, gt, null, a, z);
        for (N in a)
          if (z = a[N], C = n[N], a.hasOwnProperty(N) && z !== C && (z != null || C != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(s(137, e));
                break;
              default:
                he(
                  t,
                  e,
                  N,
                  z,
                  a,
                  C
                );
            }
        return;
      default:
        if (ga(e)) {
          for (var Xt in n)
            z = n[Xt], n.hasOwnProperty(Xt) && z !== void 0 && !a.hasOwnProperty(Xt) && Jr(
              t,
              e,
              Xt,
              void 0,
              a,
              z
            );
          for (D in a)
            z = a[D], C = n[D], !a.hasOwnProperty(D) || z === C || z === void 0 && C === void 0 || Jr(
              t,
              e,
              D,
              z,
              a,
              C
            );
          return;
        }
    }
    for (var A in n)
      z = n[A], n.hasOwnProperty(A) && z != null && !a.hasOwnProperty(A) && he(t, e, A, null, a, z);
    for (k in a)
      z = a[k], C = n[k], !a.hasOwnProperty(k) || z === C || z == null && C == null || he(t, e, k, z, a, C);
  }
  function mm(t) {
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
  function q1() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var l = n[a], i = l.transferSize, c = l.initiatorType, d = l.duration;
        if (i && d && mm(c)) {
          for (c = 0, d = l.responseEnd, a += 1; a < n.length; a++) {
            var p = n[a], N = p.startTime;
            if (N > d) break;
            var D = p.transferSize, k = p.initiatorType;
            D && mm(k) && (p = p.responseEnd, c += D * (p < d ? 1 : (d - N) / (p - N)));
          }
          if (--a, e += 8 * (i + c) / (l.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Fr = null, Wr = null;
  function Wi(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function gm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function vm(t, e) {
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
  function ym(t, e, n, a) {
    return n = Wi(
      n
    ).createElement(t), n[m] = a, n[y] = e, zn(n, t, e), Nt(n), n;
  }
  function $r(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Ir = null;
  function Y1() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Ir ? !1 : (Ir = t, !0) : (Ir = null, !1);
  }
  var Pr = typeof setTimeout == "function" ? setTimeout : void 0, X1 = typeof clearTimeout == "function" ? clearTimeout : void 0, pm = typeof Promise == "function" ? Promise : void 0, bm = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Pr, G1 = typeof queueMicrotask == "function" ? queueMicrotask : typeof pm < "u" ? function(t) {
    return pm.resolve(null).then(t).catch(j1);
  } : Pr;
  function j1(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function Jl(t) {
    return t === "head";
  }
  function Sm(t, e) {
    var n = e, a = 0;
    do {
      var l = n.nextSibling;
      if (t.removeChild(n), l && l.nodeType === 8)
        if (n = l.data, n === "/$" || n === "/&") {
          if (a === 0) {
            t.removeChild(l), fi(e);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          sf(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, sf(n);
          for (var i = n.firstChild; i; ) {
            var c = i.nextSibling, d = i.nodeName;
            i[Q] || d === "SCRIPT" || d === "STYLE" || d === "LINK" && i.rel.toLowerCase() === "stylesheet" || n.removeChild(i), i = c;
          }
        } else
          n === "body" && sf(t.ownerDocument.body);
      n = l;
    } while (n);
    fi(e);
  }
  function xm(t, e) {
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
  function wm(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var l = a = 0; l < e.length; l++) {
          var i = e[l];
          0 < i.width && 0 < i.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function Mm(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function k1(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function tf(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return k1(e, n, t);
  }
  function V1(t) {
    return t.documentElement.clientHeight;
  }
  function Q1(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Z1(t, e, n, a, l, i, c, d, p) {
    var N = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var D = N.startViewTransition({
        update: function() {
          var z = N.defaultView, C = z.navigation && z.navigation.transition, ot = N.fonts.status;
          a();
          var gt = [];
          if (ot === "loaded" && (V1(N), N.fonts.status === "loading" && gt.push(N.fonts.ready)), ot = gt.length, t !== null)
            for (var Xt = t.suspenseyImages, A = 0, O = 0; O < Xt.length; O++) {
              var R = Xt[O];
              if (!R.complete) {
                var j = R.getBoundingClientRect();
                if (0 < j.bottom && 0 < j.right && j.top < z.innerHeight && j.left < z.innerWidth) {
                  if (A += Vm(R), A > zs) {
                    gt.length = ot;
                    break;
                  }
                  R = new Promise(
                    Q1.bind(R)
                  ), gt.push(R);
                }
              }
            }
          if (0 < gt.length)
            return z = Promise.race([
              Promise.all(gt),
              new Promise(function(mt) {
                return setTimeout(mt, 500);
              })
            ]).then(l, l), (C ? Promise.allSettled([C.finished, z]) : z).then(i, i);
          if (l(), C)
            return C.finished.then(
              i,
              i
            );
          i();
        },
        types: n
      });
      N.__reactViewTransition = D;
      var k = [];
      return D.ready.then(
        function() {
          for (var z = N.documentElement.getAnimations({
            subtree: !0
          }), C = 0; C < z.length; C++) {
            var ot = z[C], gt = ot.effect, Xt = gt.pseudoElement;
            if (Xt != null && Xt.startsWith("::view-transition")) {
              k.push(ot), ot = gt.getKeyframes();
              for (var A = Xt = void 0, O = !0, R = 0; R < ot.length; R++) {
                var j = ot[R], mt = j.width;
                if (Xt === void 0) Xt = mt;
                else if (Xt !== mt) {
                  O = !1;
                  break;
                }
                if (mt = j.height, A === void 0) A = mt;
                else if (A !== mt) {
                  O = !1;
                  break;
                }
                delete j.width, delete j.height, j.transform === "none" && delete j.transform;
              }
              O && Xt !== void 0 && A !== void 0 && (gt.setKeyframes(ot), O = getComputedStyle(
                gt.target,
                gt.pseudoElement
              ), O.width !== Xt || O.height !== A) && (O = ot[0], O.width = Xt, O.height = A, O = ot[ot.length - 1], O.width = Xt, O.height = A, gt.setKeyframes(ot));
            }
          }
          c();
        },
        function(z) {
          N.__reactViewTransition === D && (N.__reactViewTransition = null);
          try {
            typeof z == "object" && z !== null && z.name === "InvalidStateError" && (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null), z !== null && p(z);
          } finally {
            a(), l(), c();
          }
        }
      ), D.finished.finally(function() {
        for (var z = 0; z < k.length; z++)
          k[z].cancel();
        N.__reactViewTransition === D && (N.__reactViewTransition = null), d();
      }), D;
    } catch {
      return a(), l(), c(), null;
    }
  }
  function Au(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Au.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : ct({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Au.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), a = [], l = 0; l < n.length; l++) {
      var i = n[l].effect;
      i !== null && i.target === t && i.pseudoElement === e && a.push(n[l]);
    }
    return a;
  }, Au.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Em(t) {
    return {
      name: t,
      group: new Au("group", t),
      imagePair: new Au("image-pair", t),
      old: new Au("old", t),
      new: new Au("new", t)
    };
  }
  function sa(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  sa.prototype.addEventListener = function(t, e, n) {
    var a = null, l = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var i = this._eventListeners;
      if (Om(i, t, e, n) === -1) {
        var c = this, d = e;
        n != null && typeof n != "boolean" && n.once === !0 && (d = function(p) {
          c.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, p) : e.handleEvent(p);
        }), a !== null && (l = c.removeEventListener.bind(
          c,
          t,
          e,
          n
        ), a.addEventListener("abort", l, { once: !0 }), l = a.removeEventListener.bind(a, "abort", l)), a = ui(n), i.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: d,
          cleanup: l
        }), v(
          this._fragmentFiber.child,
          !1,
          K1,
          t,
          d,
          a
        );
      }
      this._eventListeners = i;
    }
  };
  function K1(t, e, n, a) {
    return K(t).addEventListener(
      e,
      n,
      a
    ), !1;
  }
  sa.prototype.removeEventListener = function(t, e, n) {
    var a = this._eventListeners;
    if (a !== null && (e = Om(
      a,
      t,
      e,
      n
    ), e !== -1)) {
      var l = a[e];
      n = l.attachedListener;
      var i = l.cleanup;
      l = ui(l.optionsOrUseCapture), v(
        this._fragmentFiber.child,
        !1,
        J1,
        t,
        n,
        l
      ), a.splice(e, 1), i !== null && i();
    }
  };
  function J1(t, e, n, a) {
    return K(t).removeEventListener(
      e,
      n,
      a
    ), !1;
  }
  function ui(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function Tm(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function Om(t, e, n, a) {
    if (t.length === 0) return -1;
    a = Tm(a);
    for (var l = 0; l < t.length; l++) {
      var i = t[l];
      if (i.type === e && i.listener === n && Tm(i.optionsOrUseCapture) === a)
        return l;
    }
    return -1;
  }
  sa.prototype.dispatchEvent = function(t) {
    var e = x(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = K(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var l = 0; l < n.length; l++) {
          var i = n[l];
          a.addEventListener(
            i.type,
            i.attachedListener,
            ui(i.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), n)
        for (l = 0; l < n.length; l++)
          i = n[l], a.removeEventListener(
            i.type,
            i.attachedListener,
            ui(i.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, sa.prototype.focus = function(t) {
    v(
      this._fragmentFiber.child,
      !0,
      zm,
      t,
      void 0,
      void 0
    );
  };
  function zm(t, e) {
    return t.tag === 6 ? !1 : (t = K(t), ip(t, e));
  }
  sa.prototype.focusLast = function(t) {
    var e = [];
    v(
      this._fragmentFiber.child,
      !0,
      ef,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !zm(e[n], t); n--) ;
  };
  function ef(t, e) {
    return e.push(t), !1;
  }
  sa.prototype.blur = function() {
    var t = x(
      this._fragmentFiber
    );
    t !== null && (t = K(t), t = Wi(t).activeElement, t !== null && v(
      this._fragmentFiber.child,
      !1,
      F1,
      t,
      void 0,
      void 0
    ));
  };
  function F1(t, e) {
    return t.tag === 6 ? !1 : (t = K(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  sa.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), v(
      this._fragmentFiber.child,
      !1,
      W1,
      t,
      void 0,
      void 0
    );
  };
  function W1(t, e) {
    return t.tag === 6 || (t = K(t), e.observe(t)), !1;
  }
  sa.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), v(
        this._fragmentFiber.child,
        !1,
        $1,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < Ha.length; n++) {
        var a = Ha[n];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : Ha[e++] = a;
      }
      Ha.length = e;
    }
  };
  function $1(t, e) {
    return t.tag === 6 || (t = K(t), e.unobserve(t)), !1;
  }
  var Ha = [], nf = !1;
  function I1(t, e, n) {
    Ha.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), nf || (nf = !0, op(function() {
      nf = !1;
      var a = Ha;
      Ha = [];
      for (var l = 0; l < a.length; l++) {
        var i = a[l];
        i.observer.unobserve(i.instance);
      }
    }));
  }
  sa.prototype.getClientRects = function() {
    var t = [];
    return v(
      this._fragmentFiber.child,
      !1,
      P1,
      t,
      void 0,
      void 0
    ), t;
  };
  function P1(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = K(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  sa.prototype.getRootNode = function(t) {
    var e = x(
      this._fragmentFiber
    );
    return e === null ? this : K(e).getRootNode(t);
  }, sa.prototype.compareDocumentPosition = function(t) {
    var e = x(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    v(
      this._fragmentFiber.child,
      !1,
      ef,
      n,
      void 0,
      void 0
    );
    var a = K(e);
    if (n.length === 0) {
      if (n = a, H(this._fragmentFiber)) {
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
      var l = a = n.compareDocumentPosition(t);
      return n === t ? l = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = X(e)[1], n === null ? l = Node.DOCUMENT_POSITION_PRECEDING : (t = K(n).compareDocumentPosition(
        t
      ), l = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), l |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = K(n[0]), l = K(n[n.length - 1]);
    var i = H(this._fragmentFiber) ? e.parentElement : a;
    if (i == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, i = i.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = e.compareDocumentPosition(t), d = l.compareDocumentPosition(t), p = c & Node.DOCUMENT_POSITION_CONTAINED_BY || d & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return d = a && i && c & Node.DOCUMENT_POSITION_FOLLOWING && d & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || i && l === t || p || d ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !i && l === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || tp(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function tp(t, e, n, a, l) {
    var i = lt(l);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!i)
        t: {
          for (; i !== null; ) {
            if (i.tag === 7 && (i === e || i.alternate === e)) {
              n = !0;
              break t;
            }
            i = i.return;
          }
          n = !1;
        }
      return n;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (i === null)
        return i = l.ownerDocument, l === i || l === i.documentElement || l === i.body;
      t: {
        for (i = e, e = x(e); i !== null; ) {
          if (!(i.tag !== 5 && i.tag !== 3 && i.tag !== 27 || i !== e && i.alternate !== e)) {
            i = !0;
            break t;
          }
          i = i.return;
        }
        i = !1;
      }
      return i;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!i) && !(e = i === n) && (e = ut(
      n,
      i,
      Z
    ), e === null ? e = !1 : (v(
      e,
      !0,
      at,
      i,
      n
    ), i = P, P = null, e = i !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!i) && !(e = i === a) && (e = ut(
      a,
      i,
      Z
    ), e === null ? e = !1 : (v(
      e,
      !0,
      st,
      i,
      a
    ), i = P, G = P = null, e = i !== null)), e) : !1;
  }
  function Am(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  sa.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(s(566));
    var e = [];
    v(
      this._fragmentFiber.child,
      !1,
      ef,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var a = X(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || x(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = K(a), Am(t, n);
        return;
      }
      if (a = K(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(t);
          return;
        }
        a.scrollIntoView(t);
      }
    }
    for (a = n ? e.length - 1 : 0; a !== (n ? -1 : e.length); ) {
      var l = e[a];
      l.tag === 6 ? (l = K(l), Am(l, n)) : K(l).scrollIntoView(t), a += n ? -1 : 1;
    }
  };
  function ep(t, e) {
    return t = K(t), Nm(t, e), !1;
  }
  function Nm(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function Rm(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        t.addEventListener(
          l.type,
          l.attachedListener,
          ui(l.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(i) {
      for (var c = 0, d = 0; d < Ha.length; d++) {
        var p = Ha[d];
        (p.fragmentInstance !== e || p.observer !== i || p.instance !== t) && (Ha[c++] = p);
      }
      Ha.length = c, i.observe(t);
    }), Nm(t, e));
  }
  function np(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var l = n[a];
        t.removeEventListener(
          l.type,
          l.attachedListener,
          ui(l.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(i) {
      typeof i.rootMargin == "string" ? I1(
        e,
        i,
        t
      ) : i.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(e));
  }
  function af(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (e = e.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          af(n), I(n);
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
  function ap(t, e, n, a) {
    for (; t.nodeType === 1; ) {
      var l = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (a) {
        if (!t[Q])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (i = t.getAttribute("rel"), i === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (i !== l.rel || t.getAttribute("href") !== (l.href == null || l.href === "" ? null : l.href) || t.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin) || t.getAttribute("title") !== (l.title == null ? null : l.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (i = t.getAttribute("src"), (i !== (l.src == null ? null : l.src) || t.getAttribute("type") !== (l.type == null ? null : l.type) || t.getAttribute("crossorigin") !== (l.crossOrigin == null ? null : l.crossOrigin)) && i && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var i = l.name == null ? null : "" + l.name;
        if (l.type === "hidden" && t.getAttribute("name") === i)
          return t;
      } else return t;
      if (t = wa(t.nextSibling), t === null) break;
    }
    return null;
  }
  function lp(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = wa(t.nextSibling), t === null)) return null;
    return t;
  }
  function Cm(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = wa(t.nextSibling), t === null)) return null;
    return t;
  }
  function lf(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function uf(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function up(t, e) {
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
  function wa(t) {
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
  var of = null;
  function _m(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return wa(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Dm(t) {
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
  function ip(t, e) {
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
  function op(t) {
    bm(function() {
      bm(function(e) {
        return t(e);
      });
    });
  }
  function Bm(t, e, n) {
    switch (e = Wi(n), t) {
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
  function Um(t, e, n) {
    for (var a in n) {
      var l = n[a];
      n.hasOwnProperty(a) && l != null && he(t, e, a, null, H1, l);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === ae && (t.onclick = null), I(t);
  }
  function sf(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    I(t);
  }
  var Ma = /* @__PURE__ */ new Map(), Hm = /* @__PURE__ */ new Set();
  function $i(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var xl = wt.d;
  wt.d = {
    f: sp,
    r: cp,
    D: rp,
    C: fp,
    L: dp,
    m: hp,
    X: gp,
    S: mp,
    M: vp
  };
  function sp() {
    var t = xl.f(), e = ps();
    return t || e;
  }
  function cp(t) {
    var e = bt(t);
    e !== null && e.tag === 5 && e.type === "form" ? qh(e) : xl.r(t);
  }
  var ii = typeof document > "u" ? null : document;
  function Lm(t, e, n) {
    var a = ii;
    if (a && typeof e == "string" && e) {
      var l = ee(e);
      l = 'link[rel="' + t + '"][href="' + l + '"]', typeof n == "string" && (l += '[crossorigin="' + n + '"]'), Hm.has(l) || (Hm.add(l), t = { rel: t, crossOrigin: n, href: e }, a.querySelector(l) === null && (e = a.createElement("link"), zn(e, "link", t), Nt(e), a.head.appendChild(e)));
    }
  }
  function rp(t) {
    xl.D(t), Lm("dns-prefetch", t, null);
  }
  function fp(t, e) {
    xl.C(t, e), Lm("preconnect", t, e);
  }
  function dp(t, e, n) {
    xl.L(t, e, n);
    var a = ii;
    if (a && t && e) {
      var l = 'link[rel="preload"][as="' + ee(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (l += '[imagesrcset="' + ee(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (l += '[imagesizes="' + ee(
        n.imageSizes
      ) + '"]')) : l += '[href="' + ee(t) + '"]';
      var i = l;
      switch (e) {
        case "style":
          i = oi(t);
          break;
        case "script":
          i = si(t);
      }
      if (!(Ma.has(i) || (t = ct(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), Ma.set(i, t), a.querySelector(l) !== null || e === "style" && a.querySelector(Ii(i)) || e === "script" && a.querySelector(Pi(i))))) {
        var c = a.createElement("link");
        zn(c, "link", t), e === "style" && (c[nt] = !0, c.onload = c.onerror = function() {
          Se(c);
        }), Nt(c), a.head.appendChild(c);
      }
    }
  }
  function hp(t, e) {
    xl.m(t, e);
    var n = ii;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", l = 'link[rel="modulepreload"][as="' + ee(a) + '"][href="' + ee(t) + '"]', i = l;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          i = si(t);
      }
      if (!Ma.has(i) && (t = ct({ rel: "modulepreload", href: t }, e), Ma.set(i, t), n.querySelector(l) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(Pi(i)))
              return;
        }
        a = n.createElement("link"), zn(a, "link", t), Nt(a), n.head.appendChild(a);
      }
    }
  }
  function mp(t, e, n) {
    xl.S(t, e, n);
    var a = ii;
    if (a && t) {
      var l = Mt(a).hoistableStyles, i = oi(t);
      e = e || "default";
      var c = l.get(i);
      if (!c) {
        var d = { loading: 0, preload: null };
        if (c = a.querySelector(
          Ii(i)
        ))
          d.loading = 5;
        else {
          t = ct(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = Ma.get(i)) && cf(t, n);
          var p = c = a.createElement("link");
          Nt(p), zn(p, "link", t), p._p = new Promise(function(N, D) {
            p.onload = N, p.onerror = D;
          }), p.addEventListener("load", function() {
            d.loading |= 1;
          }), p.addEventListener("error", function() {
            d.loading |= 2;
          }), d.loading |= 4, Ts(c, e, a);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: d
        }, l.set(i, c);
      }
    }
  }
  function gp(t, e) {
    xl.X(t, e);
    var n = ii;
    if (n && t) {
      var a = Mt(n).hoistableScripts, l = si(t), i = a.get(l);
      i || (i = n.querySelector(Pi(l)), i || (t = ct({ src: t, async: !0 }, e), (e = Ma.get(l)) && rf(t, e), i = n.createElement("script"), Nt(i), zn(i, "link", t), n.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(l, i));
    }
  }
  function vp(t, e) {
    xl.M(t, e);
    var n = ii;
    if (n && t) {
      var a = Mt(n).hoistableScripts, l = si(t), i = a.get(l);
      i || (i = n.querySelector(Pi(l)), i || (t = ct({ src: t, async: !0, type: "module" }, e), (e = Ma.get(l)) && rf(t, e), i = n.createElement("script"), Nt(i), zn(i, "link", t), n.head.appendChild(i)), i = {
        type: "script",
        instance: i,
        count: 1,
        state: null
      }, a.set(l, i));
    }
  }
  function qm(t, e, n, a) {
    var l = (l = Nn.current) ? $i(l) : null;
    if (!l) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = oi(n.href), e = Mt(
          l
        ).hoistableStyles, a = e.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = oi(n.href);
          var i = Mt(
            l
          ).hoistableStyles, c = i.get(t);
          if (c || (l = l.ownerDocument || l, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, i.set(t, c), (i = l.querySelector(
            Ii(t)
          )) ? i._p || (c.instance = i, c.state.loading = 5) : (i = Ma.get(t), i || (i = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Ma.set(t, i)), yp(
            l,
            t,
            i,
            c.state
          ))), e && a === null)
            throw Error(s(528, ""));
          return c;
        }
        if (e && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = si(n), e = Mt(
          l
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
  function oi(t) {
    return 'href="' + ee(t) + '"';
  }
  function Ii(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function Ym(t) {
    return ct({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function yp(t, e, n, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[nt] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[nt] = !0, e.onload = e.onerror = Se.bind(null, e), zn(e, "link", n), Nt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function si(t) {
    return '[src="' + ee(t) + '"]';
  }
  function Pi(t) {
    return "script[async]" + t;
  }
  function Xm(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + ee(n.href) + '"]'
          );
          if (a)
            return e.instance = a, Nt(a), a;
          var l = ct({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Nt(a), zn(a, "style", l), Ts(a, n.precedence, t), e.instance = a;
        case "stylesheet":
          l = oi(n.href);
          var i = t.querySelector(
            Ii(l)
          );
          if (i)
            return e.state.loading |= 4, e.instance = i, Nt(i), i;
          a = Ym(n), (l = Ma.get(l)) && cf(a, l), i = (t.ownerDocument || t).createElement("link"), Nt(i);
          var c = i;
          return c._p = new Promise(function(d, p) {
            c.onload = d, c.onerror = p;
          }), zn(i, "link", a), e.state.loading |= 4, Ts(i, n.precedence, t), e.instance = i;
        case "script":
          return i = si(n.src), (l = t.querySelector(
            Pi(i)
          )) ? (e.instance = l, Nt(l), l) : (a = n, (l = Ma.get(i)) && (a = ct({}, n), rf(a, l)), t = t.ownerDocument || t, l = t.createElement("script"), Nt(l), zn(l, "link", a), t.head.appendChild(l), e.instance = l);
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Ts(a, n.precedence, t));
    return e.instance;
  }
  function Ts(t, e, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), l = a.length ? a[a.length - 1] : null, i = l, c = 0; c < a.length; c++) {
      var d = a[c];
      if (d.dataset.precedence === e) i = d;
      else if (i !== l) break;
    }
    i ? i.parentNode.insertBefore(t, i.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function cf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function rf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var Os = null;
  function Gm(t, e, n) {
    if (Os === null) {
      var a = /* @__PURE__ */ new Map(), l = Os = /* @__PURE__ */ new Map();
      l.set(n, a);
    } else
      l = Os, a = l.get(n), a || (a = /* @__PURE__ */ new Map(), l.set(n, a));
    if (a.has(t)) return a;
    for (a.set(t, null), n = n.getElementsByTagName(t), l = 0; l < n.length; l++) {
      var i = n[l];
      if (!(i[Q] || i[m] || t === "link" && i.getAttribute("rel") === "stylesheet") && i.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = i.getAttribute(e) || "";
        c = t + c;
        var d = a.get(c);
        d ? d.push(i) : a.set(c, [i]);
      }
    }
    return a;
  }
  function ff(t, e, n) {
    t = t.ownerDocument || t, t.head.insertBefore(
      n,
      e === "title" ? t.querySelector("head > title") : null
    );
  }
  function pp(t, e, n) {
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
  function jm(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function km(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Vm(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Qm(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Vm(e), t.suspenseyImages.push(e)), t = xp.bind(t), e.decode().then(t, t));
  }
  function bp(t, e, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var l = oi(a.href), i = e.querySelector(
          Ii(l)
        );
        if (i) {
          e = i._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = to.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = i, Nt(i);
          return;
        }
        i = e.ownerDocument || e, a = Ym(a), (l = Ma.get(l)) && cf(a, l), i = i.createElement("link"), Nt(i);
        var c = i;
        c._p = new Promise(function(d, p) {
          c.onload = d, c.onerror = p;
        }), zn(i, "link", a), n.instance = i;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = to.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var zs = 0;
  function Sp(t, e) {
    return t.stylesheets && t.count === 0 && Ns(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (t.stylesheets && Ns(t, t.stylesheets), t.unsuspend) {
          var i = t.unsuspend;
          t.unsuspend = null, i();
        }
      }, 6e4 + e);
      0 < t.imgBytes && zs === 0 && (zs = 62500 * q1());
      var l = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Ns(t, t.stylesheets), t.unsuspend)) {
            var i = t.unsuspend;
            t.unsuspend = null, i();
          }
        },
        (t.imgBytes > zs ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(l);
      };
    } : null;
  }
  function Zm(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Ns(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function to() {
    this.count--, Zm(this);
  }
  function xp() {
    this.imgCount--, Zm(this);
  }
  var As = null;
  function Ns(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, As = /* @__PURE__ */ new Map(), e.forEach(wp, t), As = null, to.call(t));
  }
  function wp(t, e) {
    if (!(e.state.loading & 4)) {
      var n = As.get(t);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), As.set(t, n);
        for (var l = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), i = 0; i < l.length; i++) {
          var c = l[i];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (n.set(c.dataset.precedence, c), a = c);
        }
        a && n.set(null, a);
      }
      l = e.instance, c = l.getAttribute("data-precedence"), i = n.get(c) || a, i === a && n.set(null, l), n.set(c, l), this.count++, a = to.bind(this), l.addEventListener("load", a), l.addEventListener("error", a), i ? i.parentNode.insertBefore(l, i.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(l, t.firstChild)), e.state.loading |= 4;
    }
  }
  var ci = {
    $$typeof: dt,
    Provider: null,
    Consumer: null,
    _currentValue: hn,
    _currentValue2: hn,
    _threadCount: 0
  };
  function Mp(t, e, n, a, l, i, c, d, p) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = en(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = en(0), this.hiddenUpdates = en(null), this.identifierPrefix = a, this.onUncaughtError = l, this.onCaughtError = i, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = p, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Km(t, e, n, a, l, i, c, d, p, N, D, k) {
    return t = new Mp(
      t,
      e,
      n,
      c,
      p,
      N,
      D,
      k,
      d
    ), e = 1, i === !0 && (e |= 24), i = Qn(3, null, null, e), t.current = i, i.stateNode = t, e = Tc(), e.refCount++, t.pooledCache = e, e.refCount++, i.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: e
    }, Nc(i), t;
  }
  function Jm(t) {
    return t ? (t = Uu, t) : Uu;
  }
  function Fm(t, e, n, a, l, i) {
    l = Jm(l), a.context === null ? a.context = l : a.pendingContext = l, a = Hl(e), a.payload = { element: n }, i = i === void 0 ? null : i, i !== null && (a.callback = i), n = Ll(t, a, e), n !== null && (Fn(n, t, e), Ci(n, t, e));
  }
  function Wm(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function df(t, e) {
    Wm(t, e), (t = t.alternate) && Wm(t, e);
  }
  function $m(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = fu(t, 67108864);
      e !== null && Fn(e, t, 67108864), df(t, 67108864);
    }
  }
  function Im(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = oa();
      e = Ya(e);
      var n = fu(t, e);
      n !== null && Fn(n, t, e), df(t, e);
    }
  }
  var ri = !0;
  function Ep(t, e, n, a) {
    var l = ht.T;
    ht.T = null;
    var i = wt.p;
    try {
      wt.p = 2, hf(t, e, n, a);
    } finally {
      wt.p = i, ht.T = l;
    }
  }
  function Tp(t, e, n, a) {
    var l = ht.T;
    ht.T = null;
    var i = wt.p;
    try {
      wt.p = 8, hf(t, e, n, a);
    } finally {
      wt.p = i, ht.T = l;
    }
  }
  function hf(t, e, n, a) {
    if (ri) {
      var l = mf(a);
      if (l === null)
        Kr(
          t,
          e,
          a,
          Rs,
          n
        ), tg(t, a);
      else if (zp(
        l,
        t,
        e,
        n,
        a
      ))
        a.stopPropagation();
      else if (tg(t, a), e & 4 && -1 < Op.indexOf(t)) {
        for (; l !== null; ) {
          var i = bt(l);
          if (i !== null)
            switch (i.tag) {
              case 3:
                if (i = i.stateNode, i.current.memoizedState.isDehydrated) {
                  var c = fn(i.pendingLanes);
                  if (c !== 0) {
                    var d = i;
                    for (d.pendingLanes |= 2, d.entangledLanes |= 2; c; ) {
                      var p = 1 << 31 - Ct(c);
                      d.entanglements[1] |= p, c &= ~p;
                    }
                    Wa(i), (oe & 6) === 0 && (gs = cn() + 500, Ki(0));
                  }
                }
                break;
              case 31:
              case 13:
                d = fu(i, 2), d !== null && Fn(d, i, 2), ps(), df(i, 2);
            }
          if (i = mf(a), i === null && Kr(
            t,
            e,
            a,
            Rs,
            n
          ), i === l) break;
          l = i;
        }
        l !== null && a.stopPropagation();
      } else
        Kr(
          t,
          e,
          a,
          null,
          n
        );
    }
  }
  function mf(t) {
    return t = Ra(t), gf(t);
  }
  var Rs = null;
  function gf(t) {
    if (Rs = null, t = lt(t), t !== null) {
      var e = h(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (t = g(e), t !== null) return t;
          t = null;
        } else if (n === 31) {
          if (t = b(e), t !== null) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return Rs = t, null;
  }
  function Pm(t) {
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
        switch (rn()) {
          case iu:
            return 2;
          case ou:
            return 8;
          case Cn:
          case Ml:
            return 32;
          case su:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var vf = !1, Fl = null, Wl = null, $l = null, eo = /* @__PURE__ */ new Map(), no = /* @__PURE__ */ new Map(), Il = [], Op = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function tg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Fl = null;
        break;
      case "dragenter":
      case "dragleave":
        Wl = null;
        break;
      case "mouseover":
      case "mouseout":
        $l = null;
        break;
      case "pointerover":
      case "pointerout":
        eo.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        no.delete(e.pointerId);
    }
  }
  function ao(t, e, n, a, l, i) {
    return t === null || t.nativeEvent !== i ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: i,
      targetContainers: [l]
    }, e !== null && (e = bt(e), e !== null && $m(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, l !== null && e.indexOf(l) === -1 && e.push(l), t);
  }
  function zp(t, e, n, a, l) {
    switch (e) {
      case "focusin":
        return Fl = ao(
          Fl,
          t,
          e,
          n,
          a,
          l
        ), !0;
      case "dragenter":
        return Wl = ao(
          Wl,
          t,
          e,
          n,
          a,
          l
        ), !0;
      case "mouseover":
        return $l = ao(
          $l,
          t,
          e,
          n,
          a,
          l
        ), !0;
      case "pointerover":
        var i = l.pointerId;
        return eo.set(
          i,
          ao(
            eo.get(i) || null,
            t,
            e,
            n,
            a,
            l
          )
        ), !0;
      case "gotpointercapture":
        return i = l.pointerId, no.set(
          i,
          ao(
            no.get(i) || null,
            t,
            e,
            n,
            a,
            l
          )
        ), !0;
    }
    return !1;
  }
  function eg(t) {
    var e = lt(t.target);
    if (e !== null) {
      var n = h(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = g(n), e !== null) {
            t.blockedOn = e, ol(t.priority, function() {
              Im(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = b(n), e !== null) {
            t.blockedOn = e, ol(t.priority, function() {
              Im(n);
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
  function Cs(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = mf(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Na = a, n.target.dispatchEvent(a), Na = null;
      } else
        return e = bt(n), e !== null && $m(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function ng(t, e, n) {
    Cs(t) && n.delete(e);
  }
  function Ap() {
    vf = !1, Fl !== null && Cs(Fl) && (Fl = null), Wl !== null && Cs(Wl) && (Wl = null), $l !== null && Cs($l) && ($l = null), eo.forEach(ng), no.forEach(ng);
  }
  function _s(t, e) {
    t.blockedOn === e && (t.blockedOn = null, vf || (vf = !0, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      Ap
    )));
  }
  var Ds = null;
  function ag(t) {
    Ds !== t && (Ds = t, u.unstable_scheduleCallback(
      u.unstable_NormalPriority,
      function() {
        Ds === t && (Ds = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], a = t[e + 1], l = t[e + 2];
          if (typeof a != "function") {
            if (gf(a || n) === null)
              continue;
            break;
          }
          var i = bt(n);
          i !== null && (t.splice(e, 3), e -= 3, Wc(
            i,
            {
              pending: !0,
              data: l,
              method: n.method,
              action: a
            },
            a,
            l
          ));
        }
      }
    ));
  }
  function fi(t) {
    function e(p) {
      return _s(p, t);
    }
    Fl !== null && _s(Fl, t), Wl !== null && _s(Wl, t), $l !== null && _s($l, t), eo.forEach(e), no.forEach(e);
    for (var n = 0; n < Il.length; n++) {
      var a = Il[n];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Il.length && (n = Il[0], n.blockedOn === null); )
      eg(n), n.blockedOn === null && Il.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var l = n[a], i = n[a + 1], c = l[y] || null;
        if (typeof i == "function")
          c || ag(n);
        else if (c) {
          var d = null;
          if (i && i.hasAttribute("formAction")) {
            if (l = i, c = i[y] || null)
              d = c.formAction;
            else if (gf(l) !== null) continue;
          } else d = c.action;
          typeof d == "function" ? n[a + 1] = d : (n.splice(a, 3), a -= 3), ag(n);
        }
      }
  }
  function lg() {
    function t(i) {
      i.canIntercept && i.info === "react-transition" && i.intercept({
        handler: function() {
          return new Promise(function(c) {
            return l = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function e() {
      l !== null && (l(), l = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var i = navigation.currentEntry;
        i && i.url != null && navigation.navigate(i.url, {
          state: i.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, l = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), l !== null && (l(), l = null);
      };
    }
  }
  function yf(t) {
    this._internalRoot = t;
  }
  Bs.prototype.render = yf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(s(409));
    var n = e.current, a = oa();
    Fm(n, a, t, e, null, null);
  }, Bs.prototype.unmount = yf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Fm(t.current, 2, null, t, null, null), ps(), e[B] = null;
    }
  };
  function Bs(t) {
    this._internalRoot = t;
  }
  Bs.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = il();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Il.length && e !== 0 && e < Il[n].priority; n++) ;
      Il.splice(n, 0, t), n === 0 && eg(t);
    }
  };
  var ug = o.version;
  if (ug !== "19.3.1")
    throw Error(
      s(
        527,
        ug,
        "19.3.1"
      )
    );
  wt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = w(e), t = t !== null ? S(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var Np = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ht,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Us = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Us.isDisabled && Us.supportsFiber)
      try {
        In = Us.inject(
          Np
        ), vn = Us;
      } catch {
      }
  }
  return uo.createRoot = function(t, e) {
    if (!f(t)) throw Error(s(299));
    var n = !1, a = "", l = Jh, i = Fh, c = Wh;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (l = e.onUncaughtError), e.onCaughtError !== void 0 && (i = e.onCaughtError), e.onRecoverableError !== void 0 && (c = e.onRecoverableError)), e = Km(
      t,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      l,
      i,
      c,
      lg
    ), t[B] = e.current, Zr(t), new yf(e);
  }, uo.hydrateRoot = function(t, e, n) {
    if (!f(t)) throw Error(s(299));
    var a = !1, l = "", i = Jh, c = Fh, d = Wh, p = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (l = n.identifierPrefix), n.onUncaughtError !== void 0 && (i = n.onUncaughtError), n.onCaughtError !== void 0 && (c = n.onCaughtError), n.onRecoverableError !== void 0 && (d = n.onRecoverableError), n.formState !== void 0 && (p = n.formState)), e = Km(
      t,
      1,
      !0,
      e,
      n ?? null,
      a,
      l,
      p,
      i,
      c,
      d,
      lg
    ), e.context = Jm(null), n = e.current, a = oa(), a = Ya(a), l = Hl(a), l.callback = null, Ll(n, l, a), n = a, e.current.lanes = n, Ve(e, n), Wa(e), t[B] = e.current, Zr(t), new Bs(e);
  }, uo.version = "19.3.1", uo;
}
var gg;
function Yp() {
  if (gg) return Sf.exports;
  gg = 1;
  function u() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u);
      } catch (o) {
        console.error(o);
      }
  }
  return u(), Sf.exports = qp(), Sf.exports;
}
var mv = Yp(), Xp = 4, Gp = (u, o) => !!(u.compareDocumentPosition(o) & Xp), jp = (u, o) => Gp(u, o) ? -1 : 1, gv = (u) => u.isTrusted;
function kp(u, o) {
  setTimeout(() => {
    u.defaultPrevented || o();
  });
}
var Vp = /* @__PURE__ */ new Set();
function Qp(u) {
  for (let o = u; o; o = o.parentElement)
    if (Vp.has(o))
      return !0;
  return !1;
}
function Zp(u, o) {
  return u !== void 0 && o === void 0;
}
var $f = /* @__PURE__ */ new WeakMap();
function vg(u) {
  return u ? $f.get(u)?.internals : void 0;
}
var Ef = /* @__PURE__ */ new Map();
function Kp(u) {
  if (typeof document > "u")
    return "";
  if (!Ef.has(u)) {
    const o = Object.assign(document.createElement("input"), { type: u });
    o.name = "message", o.required = !0, Ef.set(u, o.validationMessage);
  }
  return Ef.get(u);
}
var Jp = /* @__PURE__ */ new Set([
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
]), Fp = /* @__PURE__ */ new WeakSet(), Wp = (u) => Array.from(
  u.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (o) => o.form === u && (o.type === "submit" || o.type === "image")
), $p = (u) => u.filter(
  (o) => o instanceof HTMLInputElement && Jp.has(o.type)
);
function Ip(u) {
  if (!u)
    return;
  const o = Wp(u);
  if (o) {
    o.disabled || o.click();
    return;
  }
  $p(Array.from(u.elements)).filter((r) => !Fp.has(r)).length <= 1 && u.requestSubmit();
}
function Pp(u, o = ["input", "change"]) {
  !u || Qp(u) || queueMicrotask(() => {
    u.isConnected && (o.includes("input") && u.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), o.includes("change") && u.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function tb(u) {
  for (let o = u.parentElement; o; o = o.parentElement) {
    if (!(o instanceof HTMLFieldSetElement) || !o.disabled)
      continue;
    if (!o.querySelector(":scope > legend")?.contains(u))
      return !0;
  }
  return !1;
}
var eb = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function nb(u, o) {
  const r = [], s = (h) => {
    h.target === u.form && kp(h, () => {
      o.reset(), o.write();
    });
  };
  u.ownerDocument.addEventListener("reset", s, !0), r.push(
    () => u.ownerDocument.removeEventListener("reset", s, !0)
  );
  const f = () => o.focus();
  return u.addEventListener("focus", f), r.push(() => u.removeEventListener("focus", f)), r.push(vv(u, o.disabled)), () => r.forEach((h) => h());
}
var yg = /* @__PURE__ */ new WeakMap();
function vv(u, o) {
  let r, s, f = !0;
  const h = () => {
    if (s) {
      s.disconnect();
      for (let T = u.parentElement; T?.closest("fieldset"); T = T.parentElement)
        s.observe(T, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const b = tb(u);
    b !== r && o(r = b);
  }, g = () => {
    f && (typeof MutationObserver < "u" && (s = new MutationObserver(h)), h(), yg.set(u, h));
  };
  return u.isConnected ? g() : queueMicrotask(g), () => {
    f = !1, s?.disconnect(), yg.delete(u);
  };
}
var Wn = (u) => u.disabled || u.formDisabled, ab = (u, o) => vv(u, (r) => o.set({ formDisabled: r }));
function lb(u, o) {
  const r = () => {
    const h = o.checked();
    u.checked !== h && (u.checked = h);
    const g = o.indeterminate?.() ?? !1;
    u.indeterminate !== g && (u.indeterminate = g);
  };
  r();
  const s = [
    o.subscribe(r),
    nb(u, { ...o, write: r })
  ], f = (h) => {
    const g = o.control?.();
    !g || pg(g) || (h.preventDefault(), o.focus(), o.activate?.(h));
  };
  return u.addEventListener("click", f), s.push(() => u.removeEventListener("click", f)), queueMicrotask(() => {
    const h = o.control?.();
    h && !pg(h) && s.push(sb(h, () => ob(u)));
  }), () => s.forEach((h) => h());
}
function ub(u, o) {
  const r = $f.get(u);
  return r ? r.bind(u, r.internals, o) : () => {
  };
}
var ib = 0;
function pg(u) {
  return u instanceof HTMLButtonElement || u instanceof HTMLInputElement || u instanceof HTMLSelectElement || u instanceof HTMLTextAreaElement || u instanceof HTMLMeterElement || u instanceof HTMLOutputElement || u instanceof HTMLProgressElement || $f.has(u);
}
function ob(u) {
  const o = [], r = u.closest("label");
  return r?.control === u && o.push(r), u.id && u.getRootNode().querySelectorAll(`label[for="${CSS.escape(u.id)}"]`).forEach((f) => {
    f !== r && f.control === u && o.push(f);
  }), o.sort(jp);
}
function sb(u, o, r = u) {
  let s;
  const f = () => {
    const h = u.getAttribute("aria-labelledby");
    if (u.hasAttribute("aria-label") || h !== null && h !== s)
      return;
    const g = o();
    for (const T of g)
      T.id || (T.id = `ui-sdk-label-${++ib}`);
    const b = g.map((T) => T.id).join(" ");
    if (!b) {
      s !== void 0 && u.removeAttribute("aria-labelledby"), s = void 0;
      return;
    }
    s = b, h !== b && u.setAttribute("aria-labelledby", b);
  };
  return queueMicrotask(f), r.addEventListener("focusin", f), () => r.removeEventListener("focusin", f);
}
var bg = !1;
function cb(u) {
  u();
}
var rb = /* @__PURE__ */ new Set([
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
]), tu;
function yv(u, o) {
  if (tu === "agent")
    return tu;
  if (rb.has(u))
    return "programmatic";
  if (o) {
    const r = o();
    return r === "programmatic" && tu ? tu : r;
  }
  return tu ?? "programmatic";
}
function tc(u, o) {
  const r = tu;
  tu = u;
  try {
    return o();
  } finally {
    tu = r;
  }
}
function fb(u, o, r = !0) {
  if (!r)
    return { ...u, source: o };
  let s = !1;
  return {
    ...u,
    source: o,
    cancel: () => {
      s = !0;
    },
    get canceled() {
      return s;
    }
  };
}
var db = "Loading", hb = 1e3, mb = /* @__PURE__ */ new WeakSet(), gb = (u) => !!u && typeof u.then == "function" && !mb.has(u), vb = /* @__PURE__ */ Symbol("canceled action");
function yb(u, o, r) {
  const s = (g) => {
    r.failed(g);
  }, f = () => tc(o, r.done);
  let h;
  try {
    h = u({ source: o });
  } catch (g) {
    return s(g);
  }
  if (h !== vb) {
    if (!gb(h))
      return f();
    r.pending(!0), h.then(
      () => {
        r.pending(!1), f();
      },
      (g) => {
        r.pending(!1), s(g);
      }
    );
  }
}
function pb(u, o) {
  const r = () => {
    const g = u.options().pendingAnnouncement ?? db;
    import("./announce-aYsFyrIR.mjs").then(
      ({ announce: b }) => f && b(g),
      () => {
      }
    );
  };
  let s, f = !1;
  const h = u.store.subscribe(() => {
    const g = o();
    g !== f && (f = g, clearTimeout(s), g && (s = setTimeout(r, hb)));
  });
  u.onDestroy(() => {
    f = !1, clearTimeout(s), h();
  });
}
function If(u) {
  return u.tagName === "BUTTON" ? "button" : u.matches("a[href]") ? "link" : "other";
}
function bb(u) {
  return {
    role: (o, r) => u(o, r) === "other" ? "button" : void 0,
    roles: ["button"]
  };
}
function Sb(u, o) {
  const r = u === "button", s = u === "unknown", f = r || s, h = o.disabled && !o.focusable, b = h && !f ? "-1" : u === "other" ? "0" : void 0;
  return {
    type: f ? o.type : void 0,
    disabled: f && h ? "" : void 0,
    "aria-disabled": o.disabled && (s || !(r && h)) ? "true" : void 0,
    tabindex: o.tabindex ?? b
  };
}
function pv(u, o) {
  gv(u) ? tc("keyboard", () => o.click()) : o.click();
}
function xb(u, o) {
  u.target !== o || If(o) !== "other" || (u.key === "Enter" ? (u.preventDefault(), u.repeat || pv(u, o)) : u.key === " " && u.preventDefault());
}
function wb(u, o) {
  u.target === o && u.key === " " && If(o) === "other" && pv(u, o);
}
var po = /* @__PURE__ */ new WeakMap(), au, js = !1;
function Mb(u) {
  u();
}
function Eb(u) {
  const o = au, r = { starts: [] };
  au = r;
  let s;
  try {
    s = u();
  } finally {
    au = o;
  }
  return po.set(s, r), o ? o.starts.push(() => (qf(s), () => Pf(s))) : !js && typeof document < "u" && qf(s), s;
}
function Tb(u) {
  const o = js;
  js = !0;
  try {
    return u();
  } finally {
    js = o;
  }
}
function bv(u) {
  au && au.starts.push(u);
}
function Ob(u, o) {
  const r = au, s = { starts: [] };
  au = s;
  try {
    o();
  } finally {
    au = r;
  }
  const f = po.get(u);
  if (f) {
    f.starts.push(...s.starts);
    for (const h of f.stops ? s.starts : []) {
      const g = h();
      g && f.stops.push(g);
    }
  }
}
function qf(u) {
  const o = po.get(u);
  if (!o || o.stops)
    return;
  const r = o.stops = [];
  for (const s of o.starts) {
    const f = s();
    f && r.push(f);
  }
}
function Pf(u) {
  const o = po.get(u), r = o?.stops;
  r && (o.stops = void 0, r.forEach((s) => s()));
}
function zb(u) {
  Pf(u), po.delete(u);
}
var Ab = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), Nb = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function Sg(u, o) {
  u?.[Ab]?.(o);
}
function xg(u, o) {
  u?.[Nb]?.(o);
}
function Rb(u, o) {
  let r = u.options().controller, s = !1;
  bv(() => (s = !0, Sg(r, o), () => {
    s = !1, xg(r, o);
  })), u.onOptions(({ controller: f }) => {
    f !== r && (xg(r, o), r = f, s && Sg(f, o));
  });
}
var Yf = /* @__PURE__ */ new WeakMap();
function Cb(u, o) {
  let r = Yf.get(u);
  r || Yf.set(u, r = []), r.push(o);
}
function _b(u, o, r) {
  Cb(u.store, {
    from: "options",
    keys: o,
    derive: r
  });
}
function Db(u, o, r, s) {
  const f = Yf.get(u);
  if (!f)
    return r;
  let h = r ?? {};
  for (const g of f) {
    if (!r && g.from === "state")
      continue;
    const b = { ...s, ...h }, T = g.from === "state" ? u.view(b, () => g.derive(b)) : g.derive(h, s, o);
    h = { ...h };
    for (const w of g.keys)
      T && w in T ? h[w] = T[w] : g.from === "state" && (h[w] = b[w]);
  }
  return r || Object.keys(h).length ? h : void 0;
}
var Ws = /* @__PURE__ */ new Set();
function Bb(u) {
  Ws.add(u), queueMicrotask(() => {
    Ws.delete(u) && u();
  });
}
function Ub() {
  for (const u of Ws)
    Ws.delete(u), u();
}
var wg = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), Tf = /* @__PURE__ */ new WeakMap();
function Sv(u) {
  if (Tf.has(u))
    return Tf.get(u);
  let o;
  for (let s = u; s && !o; s = s.defaultView?.frameElement?.ownerDocument)
    o = s.head?.querySelector('meta[property="csp-nonce"]');
  const r = o ? o.nonce || o.getAttribute("nonce") || "" : null;
  return Tf.set(u, r), r;
}
function Hb(u, o, r) {
  if (!u.head)
    return;
  const s = u.defaultView;
  Sv(u) === "" && s && "adoptedStyleSheets" in u ? qb(u, s, o, r) : Lb(u, o, r);
}
var Of = /* @__PURE__ */ new WeakMap();
function Lb(u, o, r) {
  const s = u.getElementById(o);
  if (s) {
    if (Of.get(s) === r)
      return;
    s.textContent !== r && (s.textContent = r), Of.set(s, r);
    return;
  }
  const f = u.createElement("style");
  f.id = o;
  const h = Sv(u);
  h && (f.nonce = h), f.textContent = r, Of.set(f, r);
  const g = u.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  g.length ? g[g.length - 1].after(f) : u.head.prepend(f);
}
function qb(u, o, r, s) {
  let f = wg().get(u);
  f || wg().set(u, f = /* @__PURE__ */ new Map());
  let h = f.get(r);
  h || f.set(r, h = { sheet: new o.CSSStyleSheet(), css: "" }), h.css !== s && (h.sheet.replaceSync(s), h.css = s), u.adoptedStyleSheets.includes(h.sheet) || (u.adoptedStyleSheets = [...u.adoptedStyleSheets, h.sheet]);
}
function Yb(u) {
  Hb(
    u,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function Xb(u, o, r, s) {
  return u.addEventListener(o, r, s), () => u.removeEventListener(o, r, s);
}
function Gb(u) {
  const o = "nativeEvent" in u ? u.nativeEvent : u;
  return o.isComposing === !0 || o.keyCode === 229;
}
var $s = /* @__PURE__ */ new WeakSet();
function lu(u, o) {
  return Object.is(u, o) ? !0 : !Array.isArray(u) || !Array.isArray(o) || u.length !== o.length || $s.has(u) || $s.has(o) ? !1 : u.every((r, s) => Object.is(r, o[s]));
}
var Mg = (u) => {
  if (typeof u != "object" || u === null)
    return !1;
  const o = Object.getPrototypeOf(u);
  return o === Object.prototype || o === null;
};
function jb(u, o) {
  return Xf(u, o, void 0);
}
function Xf(u, o, r) {
  if (Object.is(u, o))
    return !0;
  const s = Array.isArray(u) && Array.isArray(o);
  if (!s && !(Mg(u) && Mg(o)))
    return !1;
  if (r) {
    for (let h = 0; h < r.length; h += 2)
      if (r[h] === u && r[h + 1] === o)
        return !0;
  }
  const f = r ?? [];
  f.push(u, o);
  try {
    if (s) {
      const T = u, w = o;
      if (T.length !== w.length || $s.has(T) || $s.has(w))
        return !1;
      for (let S = 0; S < T.length; S++)
        if (!Xf(T[S], w[S], f))
          return !1;
      return !0;
    }
    const h = u, g = o, b = Object.keys(h);
    if (b.length !== Object.keys(g).length)
      return !1;
    for (const T of b)
      if (!(T in g) || !Xf(h[T], g[T], f))
        return !1;
    return !0;
  } finally {
    f.length -= 2;
  }
}
function kb(u, o) {
  let r = u, s = 0, f = 0, h, g, b = !1, T;
  const w = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Map();
  let v;
  const x = {
    get() {
      return T ?? H();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(Y, K = !1) {
      if (h && !K && !b) {
        const st = H();
        if (st !== r) {
          const Z = { ...st };
          for (const ut in Y)
            delete Z[ut];
          x.set(Z, !0);
        }
      }
      const P = [];
      for (const st in Y)
        lu(r[st], Y[st]) || P.push(st);
      if (!P.length)
        return;
      const G = r;
      r = { ...r, ...Y };
      const at = P.every((st) => o.includes(st));
      X(P, G, at, K);
    },
    subscribe(Y) {
      return w.add(Y), () => {
        w.delete(Y);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(Y) {
      v = Y;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(Y) {
      h = Y;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(Y, K) {
      const P = T;
      T = Y;
      try {
        return K();
      } finally {
        T = P;
      }
    }
  };
  function H() {
    if (!h || b)
      return r;
    b = !0;
    let Y;
    try {
      Y = h(r);
    } finally {
      b = !1;
    }
    if (!Y)
      return r;
    if (g?.state === r && g.over === Y)
      return g.result;
    let K = r;
    for (const P in Y)
      if (!lu(r[P], Y[P])) {
        K = { ...r, ...Y };
        break;
      }
    return g = { state: r, over: Y, result: K }, K;
  }
  function X(Y, K, P, G) {
    P || s++, G || f++;
    const at = (st) => st(P, G, Y);
    w.forEach(at);
    for (const [st, Z] of S)
      (!Y.length || Y.some((ut) => !Object.hasOwn(st, ut))) && Z.forEach(at);
    v?.(Y, K, at);
  }
  return Ru.set(x, {
    state: () => r,
    renders: () => s,
    writes: () => f,
    touch: () => X([], r, !1, !1),
    skipping: S
  }), x;
}
var Ru = /* @__PURE__ */ new WeakMap();
function Vb(u, o, r) {
  return Qb(Ru.get(u).skipping, o, r);
}
function Qb(u, o, r) {
  let s = u.get(o);
  return s || u.set(o, s = /* @__PURE__ */ new Set()), s.add(r), () => {
    s.delete(r), !s.size && u.get(o) === s && u.delete(o);
  };
}
var Hs = (u) => Ru.get(u).state(), xv = (u) => Ru.get(u).renders(), Zb = (u, o) => {
  Ru.set(u, Ru.get(o));
}, Kb = (u) => Ru.get(u).touch(), ho = (u) => u.owner, Ta = (u) => ho(u).slots[u.slot], vi = (u, o) => ({
  id: u.id,
  key: u.key,
  props: o,
  api: u.api
}), Eg = (u, o = u.props) => ({
  el: u.el,
  id: u.id,
  key: u.key,
  props: o,
  store: u.store,
  api: u.api
});
function wv(u) {
  const { parts: o } = u.owner, r = `${u.slot}:${u.key}`;
  o.has(r) || o.set(r, u), u.leases++;
  let s = !0;
  return () => {
    if (!s || (s = !1, --u.leases))
      return;
    const { owner: f } = u;
    f.released.length || queueMicrotask(() => Mv(f)), f.released.push(u);
  };
}
function Jb(u) {
  const { owner: o } = u;
  o.released.length || queueMicrotask(() => Mv(o)), o.released.push(u);
}
function Mv(u) {
  for (const o of u.released) {
    const r = `${o.slot}:${o.key}`;
    !o.leases && u.parts.get(r) === o && u.parts.delete(r);
  }
  u.released = [];
}
function Gf(u, o = u.props, r = u.store.get()) {
  const s = Ta(u), f = vi(u, o), h = s.attrs?.(r, f), g = s.role, b = typeof g == "function" ? g(r, f) : g, { name: T } = ho(u), w = {
    "data-slot": u.slot === "root" ? T : `${T}-${u.slot}`,
    ...g === void 0 ? void 0 : { role: b },
    ...h
  };
  return g !== void 0 && (w.role = b), Cv(u, w);
}
var Ev = /* @__PURE__ */ new Set([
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
function Fb(u, o) {
  let r;
  for (const s in u)
    u[s] !== void 0 && Ev.has(s) && o(s) && ((r ??= { ...u })[s] = void 0);
  return r ?? u;
}
var Tv = (u) => typeof u == "string" && u.split(/\s+/).every((o) => o.startsWith("ui-sdk-"));
function Tg(u, o = u.props, r = u.store.get()) {
  return Ta(u).state?.(r, vi(u, o)) ?? {};
}
function jf(u, o = u.props, r = u.store.get()) {
  return Ta(u).present?.(r, vi(u, o)) ?? !0;
}
function Wb(u, o = u.props) {
  return Cv(
    u,
    Ta(u).live?.read(u.store.get(), vi(u, o)) ?? {}
  );
}
var $b = (u) => Ta(u).direct?.names, Ib = (u, o = u.props) => Ta(u).selects?.selection(u, o) ?? "", Pb = {};
function Ov(u, o, r = u.props) {
  const s = Ta(u).selects, f = [
    wv(u),
    s ? s.subscribe(u, o, r) : Vb(u.store, Pb, o)
  ];
  return () => f.forEach((h) => h());
}
function zv(u) {
  const { on: o, press: r } = Ta(u), s = {};
  for (const f in o) {
    const h = o[f];
    s[f] = (g) => {
      g.defaultPrevented || s2(g) || (ho(u).sleeping?.wake(), h(g, Eg(u)));
    };
  }
  return typeof r == "function" && !s.click && (s.click = (f) => {
    f.defaultPrevented || (ho(u).sleeping?.wake(), r(Eg(u), f));
  }), s;
}
function t2(u, o) {
  u.props !== o && (u.props = o, Av(u));
}
function Av(u) {
  u.propsListeners?.forEach((o) => o());
}
var Og = /* @__PURE__ */ new WeakMap();
function e2(u) {
  const o = Ta(u);
  let r = Og.get(o);
  return r === void 0 && (r = !!o.attrs && "hidden" in o.attrs(u.store.get(), vi(u, u.props)), Og.set(o, r)), r;
}
function n2(u, o, r = { by: "core" }) {
  const s = u, { parts: f } = s.owner, h = `${u.slot}:${u.key}`;
  !u.el && (f.get(h) ?? s) === s && (f.delete(h), f.set(h, s));
  const g = {};
  u.el = o, s.binding = g;
  const b = [wv(s)];
  e2(u) && Yb(o.ownerDocument);
  for (const [x, H] of Object.entries(zv(u)))
    (r.by === "core" || r.attaches !== "all" && !r.attaches.includes(x)) && b.push(Xb(o, x, H));
  const T = Ta(u);
  T.live && b.push(T.live.attach(u, o)), r.by === "framework" && T.direct && b.push(T.direct.attach(u, o));
  const w = T.asleep?.(o, u);
  w && b.push(w);
  const S = () => {
    const x = T.bind?.(o, u);
    x && b.push(x);
  }, { sleeping: v } = s.owner;
  return v && T.bind ? (v.binds.add(S), b.push(() => v.binds.delete(S))) : S(), T.attrs && typeof MutationObserver < "u" && b.push(l2(s, o)), () => {
    b.forEach((x) => x()), s.binding === g && (u.el = s.binding = void 0, s.own !== void 0 && Vf(s));
  };
}
function Nv(u, o) {
  const r = u;
  if (r.ref)
    return r.ref;
  let s = null, f = () => {
  };
  return r.ref = (h) => {
    h !== s && (f(), s = h, f = h ? n2(u, h, o) : () => {
    });
  };
}
var kf = [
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
], Rv = (u) => Ta(u).attrs?.(
  u.store.get(),
  vi(u, { ...u.props, id: void 0 })
).id;
function Cv(u, o) {
  const { owner: r } = u;
  if (!r.named?.size || !kf.some((h) => o[h]))
    return o;
  const s = a2(r, u.store);
  if (!s.size)
    return o;
  const f = { ...o };
  for (const h of kf) {
    const g = f[h];
    g && (f[h] = g.split(" ").map((b) => s.get(b) ?? b).join(" "));
  }
  return f;
}
function a2(u, o) {
  const r = xv(o);
  if (u.aliases?.version === r)
    return u.aliases.map;
  const s = /* @__PURE__ */ new Map();
  for (const f of u.named) {
    const h = Rv(f);
    h !== void 0 && h !== f.own && s.set(h, f.own);
  }
  return u.aliases = { version: r, map: s }, s;
}
function l2(u, o) {
  (o.hasAttribute("id") || u.own !== void 0) && Vf(u);
  const r = new MutationObserver(() => Vf(u));
  return r.observe(o, { attributeFilter: ["id"] }), () => r.disconnect();
}
function Vf(u) {
  const { owner: o } = u;
  o.unread || (o.unread = /* @__PURE__ */ new Set(), Bb(() => u2(o, u.store))), o.unread.add(u);
}
function u2(u, o) {
  const r = u.unread;
  u.unread = void 0;
  let s = u.renamed === !0;
  u.renamed = void 0;
  for (const f of r)
    s = _v(f, f.el && i2(f.el)) || s;
  s && Kb(o);
}
var i2 = (u) => u.localName === "form" ? u.getAttribute("id") : u.id;
function o2(u, o) {
  u.el || typeof o != "string" || !Ta(u).attrs || _v(u, o) && (ho(u).renamed = !0);
}
function _v(u, o) {
  const r = Rv(u), s = o && o !== r ? o : void 0;
  if (s === u.own)
    return !1;
  const { owner: f } = u;
  return u.own = s, f.named ??= /* @__PURE__ */ new Set(), s === void 0 ? f.named.delete(u) : f.named.add(u), f.aliases = void 0, r !== void 0;
}
function s2(u) {
  return (u.type === "keydown" || u.type === "keyup") && Gb(u);
}
var ks = {}, io = /* @__PURE__ */ new Set(), c2 = /* @__PURE__ */ new WeakMap();
function r2(u, o, r) {
  let s, f;
  const h = () => {
    s?.(), s = void 0, f && io.delete(f), f = void 0;
  };
  bv(() => {
    if (ks.add)
      s = ks.add(u, o, r);
    else if (typeof document < "u" && (io.add(f = new WeakRef(u)), c2.set(
      u,
      () => s = ks.add?.(u, o, r)
    ), io.size % 1e3 === 0))
      for (const g of io)
        g.deref() || io.delete(g);
    return h;
  });
}
function Dv(u) {
  const o = u.slots((g) => g), r = u.name, s = u.label ?? r, f = (g) => {
    let b = g;
    const T = g.id, w = kb(
      { ...u.state(b), ...u.sync?.(b) },
      u.live ?? []
    ), S = [], v = [], x = Object.create(
      o
    ), H = /* @__PURE__ */ new Set();
    function X($) {
      H.has($) || (H.add($), Object.assign(x, $.slots), ft(), $.extend?.(ut));
    }
    const Y = {
      name: r,
      label: s,
      slots: x,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: K } = Y;
    function P($ = {}) {
      return $.id ?? ($.value == null ? "" : String($.value));
    }
    let G;
    function at($, V = {}, pt = !1) {
      const dt = P(V), F = `${$}:${dt}`;
      let W = K.get(F);
      if (!W)
        K.set(
          F,
          W = {
            slot: $,
            key: dt,
            id: T,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return ut;
            },
            store: w,
            props: V,
            el: void 0,
            owner: Y,
            leases: 0
          }
        ), pt && Jb(W);
      else if (pt)
        return W;
      return W.props = V, Av(W), W;
    }
    function st($, V) {
      if (V === void 0) {
        for (const dt of K.values())
          if (dt.slot === $ && dt.el?.isConnected)
            return dt.el;
        return;
      }
      const pt = K.get(`${$}:${V}`)?.el;
      return pt?.isConnected ? pt : void 0;
    }
    const Z = {
      id: T,
      label: s,
      store: w,
      options: () => b,
      onOptions: ($) => v.push($),
      onDestroy: ($) => S.push($),
      parts: () => K.values(),
      element: st,
      props: ($, V = "") => {
        const pt = G?.[$];
        return pt && P(pt) === V ? pt : K.get(`${$}:${V}`)?.props;
      }
    };
    let ut;
    function ct() {
      ut = u.api(Z), Rb(Z, ut);
    }
    function ft() {
      const { sleeping: $ } = Y;
      if ($) {
        Y.sleeping = void 0, Ob(Zt, ct);
        for (const V of [...$.binds])
          V();
      }
    }
    u.asleep?.(b) ? Y.sleeping = { wake: ft, binds: /* @__PURE__ */ new Set() } : ct();
    let Lt = !1;
    const Pt = ($, V) => Db(w, $, u.sync?.($), V), Zt = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: r,
      id: T,
      get: w.get,
      subscribe: w.subscribe,
      get api() {
        return ft(), ut;
      },
      part: at,
      use: X,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview($) {
        const V = Pt({ ...$, id: T }, w.get()), pt = w.get();
        for (const dt in V)
          if (!lu(pt[dt], V[dt]))
            return { ...pt, ...V };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view($, V, pt) {
        const dt = G;
        G = pt;
        try {
          return w.view($, V);
        } finally {
          G = dt;
        }
      },
      setOptions($) {
        const V = Hs(w);
        b = $.id === T ? $ : { ...$, id: T }, Y.sleeping && !u.asleep(b) && ft();
        const dt = Pt(b, V);
        let F;
        {
          for (const et of v)
            F = et(b, dt) ?? F;
          const W = Hs(w) === V ? dt : Pt(b, Hs(w));
          W && tc(F, () => w.set(W, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: ($) => u.state({ ...$, id: T }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow($) {
        let V, pt;
        const dt = (F = Hs(w), W) => {
          if (W)
            return Pt({ ...W, id: T }, F);
          if (Lt)
            return pt;
          const et = $();
          return (V?.options !== et || V.state !== F) && (V = { options: et, state: F }, pt = Pt({ ...et, id: T }, F)), pt;
        };
        return w.follow(dt), dt;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        Lt || (Lt = !0, zb(Zt), Mb(() => S.forEach(($) => $())));
      }
    };
    return Zb(Zt, w), r2(Zt, K, u), Zt;
  }, h = (g) => Eb(() => f(g));
  return Object.defineProperty(h, "name", { value: r }), Object.assign(h, {
    options: u.options,
    slots: o
  });
}
var zg = /* @__PURE__ */ new WeakMap();
function Bv(u) {
  let o = zg.get(u);
  if (!o) {
    const { options: r, slots: s = {} } = u;
    o = {
      options: { debug: "boolean", ...r },
      slots: Object.fromEntries(
        Object.entries(s).map(([f, h]) => [
          f,
          h.props ?? {}
        ])
      )
    }, zg.set(u, o);
  }
  return o;
}
var Vs = (u) => xv(u), f2 = (u) => `${u[0].toUpperCase()}${u.slice(1)}`, d2 = (u, o) => `on${f2(u)}${o}`;
function h2(u, o) {
  const { store: r, options: s } = u, f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map();
  return u.onOptions((b, T) => {
    if (!T)
      return;
    let w;
    for (const [S, v] of f)
      S in T && (lu(T[S], v.value) && (w = v.source), f.delete(S));
    return w;
  }), (b, T, w) => {
    if (g.has(b) && lu(g.get(b), T))
      return !1;
    const S = (h.get(b) ?? 0) + 1;
    h.set(b, S);
    const v = r.get()[b];
    if (lu(v, T))
      return !1;
    const { reason: x, event: H } = w, X = fb(
      w,
      w.source ?? o(x, H)
    );
    X.source;
    const Y = s(), K = Y[b] !== void 0, P = g.has(b), G = g.get(b);
    g.set(b, T);
    try {
      tc(X.source, () => {
        const at = d2(b, "Change"), st = Y[at];
        if (typeof st == "function") {
          const ut = bg && !!H?.defaultPrevented;
          st(T, X);
        }
        const Z = h.get(b) !== S;
        !X.canceled && !K && !Z && r.set({ [b]: T });
      });
    } finally {
      P ? g.set(b, G) : g.delete(b);
    }
    return X.canceled ? !1 : (ks.change?.(u.id, b, T, X, v), K && f.set(b, { value: T, source: X.source }), !0);
  };
}
function m2(u, o, r, s) {
  s.source ?? yv(s.reason);
}
var td = "pointer", Qf = !1, Ag = !1, mo = "mouse", Zf = !1, g2 = () => Zf = !1, Is = null, v2 = () => Is = null;
function Uv(u) {
  u.key !== "Enter" && u.key !== " " || (Is = u.target, setTimeout(v2));
}
function y2(u) {
  Uv(u);
  const o = u.metaKey || u.ctrlKey || u.altKey || /^(Meta|Control|Alt|Shift)$/.test(u.key);
  (u.key === "Tab" || !o) && (td = "keyboard");
}
function Ng(u) {
  if (td = "pointer", !("pointerType" in u)) {
    Zf || (mo = "touch");
    return;
  }
  Zf = !0, setTimeout(g2);
  const o = u.pointerType;
  mo = Lv(u) ? "virtual" : o === "touch" || o === "pen" ? o : "mouse";
}
function Hv() {
  Qf || typeof document > "u" || (Qf = !0, document.addEventListener("keydown", y2, !0), document.addEventListener("keyup", Uv, !0), document.addEventListener("pointerdown", Ng, !0), document.addEventListener("touchstart", Ng, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (u) => {
    u.target;
  }));
}
function p2() {
  Qf || Ag || (Ag = !0, queueMicrotask(Hv));
}
function Lv(u) {
  return u.type === "pointermove" ? !1 : u.width === 0 && u.height === 0 && u.pressure === 0 ? !0 : u.pointerType === "mouse" && u.width === 1 && u.height === 1 && u.pressure === 0 && u.detail === 0;
}
function b2(u) {
  return u.detail > 0 ? mo : !!Is && Is.contains(u.target) ? "keyboard" : "virtual";
}
var Rg = () => td === "keyboard" ? "keyboard" : mo;
function S2(u) {
  if (Hv(), !u)
    return Rg();
  if (!gv(u))
    return "programmatic";
  if (u.type.startsWith("key"))
    return "keyboard";
  if (u.type.startsWith("touch"))
    return "touch";
  if (u.type === "click")
    return b2(u);
  const o = u.pointerType;
  return o === "mouse" || o === "touch" || o === "pen" ? Lv(u) ? "virtual" : o : "button" in u ? mo : Rg();
}
var x2 = (u, o) => yv(u, o && (() => S2(o)));
function qv() {
  return p2(), x2;
}
function w2(u, o = qv()) {
  return h2(u, o);
}
function M2(u) {
  const { store: o, options: r } = u, s = qv(), f = (h, g, b) => {
    lu(o.get()[h], g) || (o.set({ [h]: g }), m2(u, h, g, { reason: "action", source: b }));
  };
  return pb(u, () => o.get().pending), {
    internal: {
      // A press runs the action, unless the button is disabled or still pending,
      // when the press is refused: preventing the click stops a second submit
      // and a disabled link from navigating. A returned Promise makes the
      // button pending until it settles. Adapters whose framework hands the
      // handler its own event, like React, pass `action` themselves.
      press(h, g = (b) => r().action?.(h, b)) {
        const b = o.get();
        if (Wn(b) || b.pending)
          return h?.preventDefault();
        const T = s("action", h);
        f("error", void 0, T), yb(g, T, {
          pending: (w) => f("pending", w, T),
          done: () => {
          },
          failed: (w) => f("error", w, T)
        });
      }
    }
  };
}
var E2 = M2, T2 = /* @__PURE__ */ Dv({
  name: "button",
  options: {
    disabled: "boolean",
    focusableWhenDisabled: "boolean",
    type: "string",
    pendingAnnouncement: "string",
    // Internal: passed by renderers.
    action: "action"
  },
  state: (u) => ({
    disabled: !!u.disabled,
    formDisabled: !1,
    focusableWhenDisabled: !!u.focusableWhenDisabled,
    type: u.type ?? "button",
    element: "unknown",
    pending: !1,
    error: void 0
  }),
  sync: (u) => ({
    disabled: !!u.disabled,
    focusableWhenDisabled: !!u.focusableWhenDisabled,
    type: u.type ?? "button"
  }),
  api: (u) => E2(u),
  slots: (u) => ({
    root: u({
      ...bb((o) => o.element),
      focus: "tab-stop",
      state: (o) => ({
        disabled: Wn(o),
        pending: o.pending,
        error: o.error
      }),
      attrs: (o) => ({
        ...Sb(o.element, {
          type: o.type,
          disabled: Wn(o),
          focusable: o.focusableWhenDisabled
        }),
        // Presses do nothing while it's pending, so screen readers hear it's
        // unavailable. Not the native attribute, which would drop focus.
        ...o.pending && !Wn(o) && { "aria-disabled": "true" },
        "aria-busy": o.pending ? "true" : void 0,
        "data-disabled": Wn(o) ? "" : void 0,
        "data-pending": o.pending ? "" : void 0
      }),
      press: ({ api: o }, r) => o.internal.press(r),
      on: {
        keydown: (o, { el: r }) => xb(o, r),
        keyup: (o, { el: r }) => wb(o, r)
      },
      bind(o, { store: r }) {
        return r.set({ element: If(o) }), ab(o, r);
      }
    })
  })
}), O2 = T2;
function z2(u) {
  return {
    "data-checked": u === !0 ? "" : void 0,
    "data-unchecked": u === !1 ? "" : void 0,
    "data-indeterminate": u === "indeterminate" ? "" : void 0
  };
}
var Qs = /* @__PURE__ */ new WeakMap();
function Cg(u, o) {
  Qs.get(u)?.();
  const r = u.getAnimations?.({ subtree: !0 }).filter(_g), s = r?.every((g) => Kf(g) !== u);
  if (u.setAttribute("data-starting-style", ""), r && s)
    for (const g of u.getAnimations({ subtree: !0 }))
      _g(g) && !r.some((b) => A2(g, b)) && g.finish();
  let f;
  const h = requestAnimationFrame(
    () => f = setTimeout(() => {
      u.removeAttribute("data-starting-style");
    })
  );
  return () => {
    cancelAnimationFrame(h), clearTimeout(f), u.removeAttribute("data-starting-style");
  };
}
var _g = (u) => "transitionProperty" in u, Kf = (u) => u.effect?.target, A2 = (u, o) => Kf(u) === Kf(o) && u.transitionProperty === o.transitionProperty;
function Dg(u) {
  return u.split(",").map((o) => {
    const r = parseFloat(o) || 0;
    return o.trim().endsWith("ms") ? r / 1e3 : r;
  });
}
function N2(u) {
  return Math.max(
    Bg(getComputedStyle(u)),
    Bg(getComputedStyle(u, "::backdrop"))
  );
}
function Bg(u) {
  const o = (r, s, f = "1") => {
    const h = Dg(r), g = Dg(s), b = f.split(",").map((T) => T.trim() === "infinite" ? 1 : parseFloat(T) || 1);
    return h.map(
      (T, w) => (T * (b[w % b.length] ?? 1) + (g[w % g.length] ?? 0)) * 1e3
    );
  };
  return Math.max(
    0,
    ...o(u.transitionDuration, u.transitionDelay),
    ...o(
      u.animationDuration,
      u.animationDelay,
      u.animationIterationCount
    )
  );
}
function R2(u) {
  let o = 0;
  for (const r of u) {
    const s = r.effect?.getComputedTiming(), f = Number(s?.endTime);
    !s || !Number.isFinite(f) || (o = Math.max(o, f - (Number(s.localTime) || 0)));
  }
  return o;
}
function C2(u, o) {
  let r = !1;
  const s = u.getAnimations({ subtree: !0 }), f = () => {
    r || (r = !0, clearTimeout(h), o());
  }, h = s.length ? setTimeout(f, Math.max(N2(u), R2(s)) + 50) : void 0;
  return s.length ? Promise.allSettled(s.map((g) => g.finished)).then(
    f
  ) : cb(f), () => {
    r = !0, clearTimeout(h);
  };
}
function _2(u, o) {
  Qs.get(u)?.(), u.removeAttribute("data-starting-style"), u.setAttribute("data-ending-style", "");
  const r = u.hasAttribute("inert");
  u.setAttribute("inert", "");
  const s = u.ownerDocument?.defaultView?.MutationObserver;
  let f = !1;
  const h = s && new s(() => f = !0);
  h?.observe(u, { attributeFilter: ["inert"] });
  let g = 0;
  const b = () => {
    cancelAnimationFrame(g), Qs.delete(u), u.removeAttribute("data-ending-style"), f ||= !!h?.takeRecords().length, h?.disconnect(), f || u.toggleAttribute("inert", r);
  };
  let T = !1;
  const w = C2(u, () => {
    if (!T)
      return b(), o();
    Qs.set(u, b), g = requestAnimationFrame(() => {
      g = requestAnimationFrame(b);
    }), o();
  });
  return T = !0, () => {
    w(), b();
  };
}
function D2(u) {
  return {
    read: u,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(o, r) {
      const s = `live:${o.id}`, f = () => Hg(r, Wb(o), s);
      f();
      const h = Ov(o, f);
      return () => {
        h(), Hg(r, {}, s);
      };
    }
  };
}
var Ug = /* @__PURE__ */ new WeakMap(), zf = /* @__PURE__ */ new WeakMap();
function Hg(u, o, r = "render") {
  B2(u, o, r, !1);
}
function B2(u, o, r, s) {
  U2(u, o, r, s);
}
function U2(u, o, r, s) {
  const f = Ug.get(u) ?? {}, h = f[r] ?? /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), b = o.style === void 0 ? [] : Y2(o.style);
  for (const [x, H] of b)
    g.set(`style:${x}`, H);
  for (const [x, H] of Object.entries(o))
    H !== void 0 && x !== "style" && g.set(x, H);
  const T = g.has("id") || h.has("id") ? u.getAttribute("id") : null, w = L2(T, f, r);
  w && g.delete("id");
  const S = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Map();
  for (const x of /* @__PURE__ */ new Set([...g.keys(), ...h.keys()])) {
    if (!Ev.has(x))
      continue;
    const H = u.getAttribute(x);
    v.set(x, H), !(H === null || H === g.get(x) || x === "aria-labelledby" && Tv(H)) && (Object.values(f).some((X) => X.get(x) === H) || S.add(x));
  }
  for (const x of S)
    g.delete(x);
  for (const x of h.keys())
    if (!(g.has(x) || S.has(x) || x === "id" && w)) {
      if (x.startsWith("style:")) {
        u.style.removeProperty(x.slice(6));
        continue;
      }
      {
        u.removeAttribute(x), Lg(u, r, x, null);
        continue;
      }
    }
  for (const [x, H] of b)
    u.style.getPropertyValue(x) !== H && u.style.setProperty(x, H);
  for (const [x, H] of Object.entries(o)) {
    if (H === void 0 || !g.has(x))
      continue;
    const X = x === "id" ? T : v.has(x) ? v.get(x) : u.getAttribute(x);
    X !== (h.get(x) ?? null) && Lg(u, r, x, X), X !== H && (x === "value" && q2(u) && u.value !== H && (u.value = H), u.setAttribute(x, H));
  }
  f[r] = g, Ug.set(u, f);
}
function Lg(u, o, r, s) {
  const f = s == null || r === "id" ? void 0 : kf.includes(r) ? H2(s) : s;
  if (f === void 0)
    return void zf.get(u)?.[o]?.delete(r);
  let h = zf.get(u);
  h || zf.set(u, h = {}), (h[o] ??= /* @__PURE__ */ new Map()).set(r, f);
}
var H2 = (u) => u.split(/\s+/).filter((o) => o && !o.startsWith("ui-sdk-")).join(" ") || void 0;
function L2(u, o, r) {
  return u === null || u === o[r]?.get("id") ? !1 : !u.startsWith("ui-sdk-") || Object.values(o).some((s) => s.get("id") === u);
}
var q2 = (u) => u.localName === "textarea" || u.localName === "input" && u.type !== "file";
function Y2(u) {
  const o = [];
  for (const r of u.split(";")) {
    const s = r.indexOf(":");
    s > 0 && o.push([
      r.slice(0, s).trim(),
      r.slice(s + 1).trim()
    ]);
  }
  return o;
}
function X2(u) {
  const o = u;
  return !!(o?.isDefaultPrevented?.() ?? o?.defaultPrevented);
}
function Yv(...u) {
  const o = {};
  for (const r of u)
    for (const s in r) {
      const f = r[s];
      if (f === void 0)
        continue;
      const h = o[s];
      h === void 0 ? o[s] = f : s === "className" && h ? o.className = `${h} ${f}` : s === "style" && h ? o.style = G2(h, f) : s === "ref" && h ? o.ref = j2(h, f) : /^on[A-Z]/.test(s) && typeof h == "function" && typeof f == "function" ? o[s] = (...g) => {
        f(...g), X2(g[0]) || h(...g);
      } : o[s] = f;
    }
  return o;
}
function G2(u, o) {
  if (typeof u != "function" && typeof o != "function")
    return { ...u, ...o };
  const r = (s, f) => typeof s == "function" ? s(f) : s;
  return (s) => ({
    ...r(u, s),
    ...r(o, s)
  });
}
var qg = /* @__PURE__ */ new WeakMap();
function Af(u, o) {
  if (typeof u == "function")
    return u(o);
  u && (u.current = o);
}
function j2(u, o) {
  if (!u || !o)
    return u ?? o;
  let r = qg.get(u);
  r || qg.set(u, r = /* @__PURE__ */ new WeakMap());
  let s = r.get(o);
  return s || (s = (f) => {
    const h = [Af(u, f), Af(o, f)];
    return () => h.forEach(
      (g, b) => typeof g == "function" ? g() : Af(b ? o : u, null)
    );
  }, r.set(o, s)), s;
}
function ed(u) {
  let o = u, r = o;
  for (; r?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    o = r._init(r._payload), r = o;
  return o;
}
function nd(u, o, r, s = {}) {
  if (typeof o.className == "function" && (o = { ...o, className: o.className(s) }), typeof o.style == "function" && (o = { ...o, style: o.style(s) }), typeof o.children == "function" && (o = { ...o, children: o.children(s) }), typeof r == "function")
    return r(o, s);
  const f = ed(r);
  return f ? vt.cloneElement(
    f,
    Yv(o, f.props)
  ) : vt.createElement(u, o);
}
var Xv = (u, o = "") => Object.fromEntries(
  u.split(" ").map((r) => [r.toLowerCase(), o + r])
), Gv = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ Xv(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, k2 = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), Ls = /* @__PURE__ */ new Map();
function V2(u) {
  let o = Ls.get(u);
  if (o)
    return o;
  o = {};
  for (const r of u.split(";")) {
    const s = r.indexOf(":");
    if (s === -1)
      continue;
    const f = r.slice(0, s).trim();
    o[f.startsWith("--") ? f : f.replace(/-(\w)/g, (h, g) => g.toUpperCase())] = r.slice(s + 1).trim();
  }
  return Ls.size >= 500 && Ls.clear(), Ls.set(u, o), o;
}
var jv = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ Xv(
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
), kv = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(jv)
};
function Q2(u) {
  const o = {};
  for (const r in u) {
    const s = u[r];
    s !== void 0 && (o[Gv[r] ?? r] = k2.has(r) ? !0 : r === "style" ? V2(s) : s);
  }
  return o;
}
function Vv(u, o) {
  const r = `ui-sdk-${vt.useId()}`, s = (X = {}) => Tb(
    () => u({
      ...o,
      ...X,
      controller: void 0,
      id: r
    })
  ), [f, h] = vt.useState(() => s());
  vt.useLayoutEffect(() => qf(f), [f]);
  const g = { ...o, id: r }, b = J2(o), T = f.get(), w = ad(b, () => f.preview(g)), S = w && {
    options: g,
    outers: b,
    base: T,
    state: w,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  vt.useLayoutEffect(() => {
    Z2(f, g, S, b);
  });
  const v = vt.useRef({ mounted: 0, destroyed: !1 });
  vt.useEffect(() => {
    const X = v.current;
    return X.mounted++, so.delete(f), Yg?.unregister(X), X.destroyed && (X.destroyed = !1, h(s(I2(u, f, o)))), () => {
      X.mounted--, queueMicrotask(() => {
        if (X.mounted || X.destroyed)
          return;
        Pf(f);
        const Y = () => {
          X.destroyed = !0, f.destroy();
        };
        ud.has(f) ? id(f) ? $2(f, Y) : Y() : Yg?.register(X, f, X);
      });
    };
  }, [f]), vt.useEffect(() => Ub());
  const x = vt.useMemo(() => ({
    primitive: u,
    instance: f,
    get state() {
      return ld(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return f.api;
    }
  }), [f]);
  if (!S)
    return x;
  const H = F2(x, {});
  return go.set(H, S), H;
}
var go = /* @__PURE__ */ new WeakMap(), Zs;
function Z2(u, o, r, s) {
  r && (r.handed = !0);
  const f = Zs;
  Zs = r;
  try {
    ad(s, () => u.setOptions(o));
  } finally {
    Zs = f;
  }
}
var Qv = /* @__PURE__ */ new WeakMap();
function K2(u, o) {
  return Qv.set(o, u), o;
}
function J2(u) {
  let o;
  for (const r in u) {
    const s = Qv.get(u[r]);
    s && (o ??= []).push(s);
  }
  return o;
}
function ad(u, o) {
  if (!u)
    return o();
  let r = o;
  for (const s of u) {
    const f = r;
    r = () => vo(s, f);
  }
  return r();
}
function F2(u, o) {
  const r = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(u),
    ...Object.getOwnPropertyDescriptors(o),
    state: { get: () => ld(r), enumerable: !0 }
  }), s = go.get(u);
  return s && go.set(r, s), r;
}
function W2(u, o, r, s = {}) {
  const f = u.instance.part(o, r);
  return vo(
    u,
    (h) => Zv(f, f.props, s, h)
  );
}
function ld(u) {
  const { instance: o } = u, r = o.get(), s = go.get(u);
  return !s || s.handed ? r : (s.base !== r && (s.base = r, s.state = ad(
    s.outers,
    () => o.preview(s.options)
  )), s.state ?? r);
}
function vo(u, o, r) {
  const s = ld(u);
  return s === u.instance.get() && !r ? o(s) : u.instance.view(s, () => o(s), r);
}
var ud = /* @__PURE__ */ new WeakMap(), id = (u) => !!ud.get(u)?.isConnected, Yg = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (u) => u.destroy()
), so = /* @__PURE__ */ new Map(), Nf;
function $2(u, o) {
  so.set(u, o), Nf ??= setInterval(() => {
    for (const [r, s] of so)
      id(r) || (so.delete(r), s());
    so.size || (clearInterval(Nf), Nf = void 0);
  }, 1e3);
}
function I2(u, o, r) {
  const s = Bv(u).options, f = o.get(), h = {};
  for (const g in f) {
    const b = `default${g[0].toUpperCase()}${g.slice(1)}`;
    b in s && r[g] === void 0 && (h[b] = f[g]);
  }
  return h;
}
var Xg = /* @__PURE__ */ new WeakMap();
function P2(u) {
  let o = Xg.get(u);
  if (o)
    return o;
  const r = Nv(u, kv);
  let s = !1;
  return o = (f) => {
    if (s = !f, f)
      return r(f);
    queueMicrotask(() => {
      s && r(null);
    });
  }, Xg.set(u, o), o;
}
function Zv(u, o, r, s) {
  o2(u, r.id);
  const f = {};
  for (const [g, b] of Object.entries(zv(u))) {
    const T = jv[g];
    T && (f[T] = (w) => {
      b(w.nativeEvent), w.nativeEvent.defaultPrevented && !w.isDefaultPrevented() && w.preventDefault();
    });
  }
  const h = Fb(
    Gf(u, o, s),
    (g) => r[Gv[g] ?? g] != null
  );
  return Yv(f, r, Q2(h), {
    id: r.id,
    ref: P2(u)
  });
}
function tS(u, o, r = []) {
  const s = Object.keys(u);
  return s.length === Object.keys(o).length && s.every((f) => u[f] === o[f] || r.includes(f));
}
var Rf = /* @__PURE__ */ new WeakMap();
function eS(u, o) {
  for (const r in { ...u, ...o })
    if (!(typeof u[r] == "function" && typeof o[r] == "function") && !lu(u[r], o[r]))
      return !0;
  return !1;
}
function nS(u, o, r, s) {
  const { instance: f } = u, [, h] = vt.useReducer((H) => H + 1, 0), g = f.part(o, r, !0), b = vo(
    u,
    (H) => ({
      handle: u,
      around: s,
      props: r,
      snapshot: Tg(g, r, H),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: Gf(g, r, H),
      present: jf(g, r, H),
      version: Vs(f)
    }),
    s
  ), T = new Proxy(b.snapshot, {
    get(H, X) {
      return typeof X == "string" && b.read.add(X), H[X];
    }
  }), w = vt.useRef(b), S = go.get(u);
  S && !S.handed && S.pending.add(w);
  const v = vt.useCallback(
    (H, X = !1) => {
      const Y = w.current;
      vo(
        Y.handle,
        (P) => {
          if (Y.read.size) {
            const at = Tg(
              g,
              Y.props,
              P
            );
            for (const st of Y.read)
              if (!jb(at[st], Y.snapshot[st]))
                return Y.snapshot = at, !0;
          }
          const G = jf(g, Y.props, P);
          return G !== Y.present ? !0 : Vs(f) === Y.version && !X ? !1 : (Y.version = Vs(f), G && !tS(
            Gf(g, Y.props, P),
            Y.attrs,
            H ? void 0 : $b(g)
          ));
        },
        Y.around
      ) && h();
    },
    [f, g]
  );
  vt.useLayoutEffect(() => {
    const H = g.props !== r && eS(g.props, r);
    t2(g, r), S?.pending.delete(w), g.el && !id(f) && ud.set(f, g.el), w.current = b, v(!0), H && Rf.get(f)?.forEach((X) => X());
  });
  const x = Ib(g, r);
  return vt.useLayoutEffect(() => {
    const H = () => v(!0, !0);
    let X = Rf.get(f);
    X || Rf.set(f, X = /* @__PURE__ */ new Set()), X.add(H);
    const Y = Ov(
      g,
      () => {
        Zs?.pending.has(w) || v(!1);
      },
      w.current.props
    );
    return () => {
      X.delete(H), Y();
    };
  }, [g, x, v]), T;
}
var Cf = (u) => typeof u == "object" ? u.kind : u, Gg = (u, o) => {
  if (typeof u != "object")
    return;
  const [r, s = o] = u.from.split(".");
  return { slot: r, prop: s };
}, qs = (u) => u.replace(/(^|-)(\w)/g, (o, r, s) => s.toUpperCase());
function _f(u, o) {
  const r = {}, s = {};
  for (const f in u)
    (f in o ? r : s)[f] = u[f];
  return [r, s];
}
var jg = /* @__PURE__ */ new WeakMap();
function od(u) {
  let o = jg.get(u);
  return o || jg.set(
    u,
    o = {
      context: vt.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), o;
}
function aS({
  handle: u,
  children: o
}) {
  const { context: r } = od(u.primitive), s = vt.useMemo(() => ({ handle: u, around: {} }), [u]);
  return /* @__PURE__ */ kt.jsx(r.Provider, { value: s, children: o });
}
function Ps(u, o, r, s = {}, f = "div") {
  const h = typeof u == "function" ? u : u.primitive, { context: g, provides: b, keyed: T } = od(h), w = vt.useContext(g), S = typeof u == "function" ? w?.handle : u;
  if (!S)
    throw new Error(
      `The ${h.name} ${o} part must be used inside its root.`
    );
  const { render: v, ...x } = s, H = vt.useMemo(
    () => ({ handle: S, around: {} }),
    [S]
  ), X = w?.handle === S ? w : H, Y = T.has(o) ? { ...r, value: r.id } : r, K = b.has(o) ? {
    handle: S,
    around: { ...X.around, [o]: Y },
    shown: { ...X.shown, [o]: r }
  } : X, P = nS(
    S,
    o,
    r,
    K.shown
  ), G = S.instance.part(o, r, !0);
  vt.useLayoutEffect(() => () => Nv(G, kv)(null), [G]);
  const at = vo(
    S,
    (Z) => {
      if (!jf(G, r, Z))
        return;
      const ut = ed(v), ct = vt.isValidElement(ut) ? ut.props.id : void 0, ft = ct === void 0 ? x : { ...x, id: ct };
      return Zv(G, r, ft, Z);
    },
    K.shown
  ), st = at ? nd(f, at, v, P) : null;
  return K === w ? st : /* @__PURE__ */ kt.jsx(g.Provider, { value: K, children: st });
}
function lS(u, o) {
  const r = Bv(u), { context: s, provides: f, keyed: h } = od(u);
  for (const [w, S] of Object.entries(r.slots))
    for (const v in S) {
      const x = Gg(S[v], v);
      x && f.add(x.slot), Cf(S[v]) === "key" && h.add(w);
    }
  const g = qs(u.name ?? ""), b = {};
  function T(w) {
    const [S, v] = _f(w, r.options), x = Vv(
      u,
      S
    );
    return o.root ? Ps(
      x,
      "root",
      ..._f(v, r.slots.root ?? {}),
      o.root
    ) : /* @__PURE__ */ kt.jsx(aS, { handle: x, children: w.children });
  }
  T.displayName = g, b.Root = T;
  for (const [w, S] of Object.entries(o)) {
    if (w === "root")
      continue;
    const v = r.slots[w] ?? {}, x = Object.keys(v).filter((Y) => Cf(v[Y]) === "id"), H = Object.keys(v).find((Y) => Cf(v[Y]) === "key"), X = (Y) => {
      const [K, P] = _f(Y, v);
      Y.id !== void 0 && (P.id = Y.id);
      for (const at of x) {
        const st = vt.useId();
        K[at] ??= st;
      }
      const G = vt.useContext(s);
      H && (K.id ??= G?.handle.api?.internal.keyOf(K[H]));
      for (const at in v) {
        const st = v[at], Z = Gg(st, at);
        if (!Z || K[at] !== void 0)
          continue;
        const ut = G?.around[Z.slot];
        if (!ut && st.required)
          throw new Error(
            `<${X.displayName}> must be used inside <${g}${qs(Z.slot)}>.`
          );
        K[at] = ut?.[Z.prop];
      }
      return Ps(
        u,
        w,
        K,
        P,
        S
      );
    };
    X.displayName = g + qs(w), b[qs(w)] = X;
  }
  return b;
}
function uS({
  disabled: u,
  focusableWhenDisabled: o,
  type: r,
  pendingAnnouncement: s,
  debug: f,
  onClick: h,
  render: g,
  ...b
}) {
  const T = Vv(O2, {
    disabled: u,
    focusableWhenDisabled: o,
    type: r,
    pendingAnnouncement: s,
    debug: f
  }), w = (S) => {
    T.api.internal.press(
      S.nativeEvent,
      (v) => h?.(S, v)
    ), S.nativeEvent.defaultPrevented && !S.isDefaultPrevented() && S.preventDefault();
  };
  return Ps(
    T,
    "root",
    {},
    {
      ...b,
      render: (S, v) => nd("button", { ...S, onClick: w }, g, v)
    },
    "button"
  );
}
const ro = (u) => !!u && u !== "transparent" && !/rgba\(.*,\s*0\)$/.test(u) && !/\/\s*0\)$/.test(u);
function eu(u, o) {
  const r = [];
  let s = 0, f = 0;
  for (let h = 0; h < u.length; h++) {
    const g = u[h];
    g === "(" ? s++ : g === ")" ? s-- : g === o && s === 0 && (r.push(u.slice(f, h)), f = h + 1);
  }
  return r.push(u.slice(f)), r.map((h) => h.trim()).filter(Boolean);
}
const yo = (u, o) => u.endsWith("%") ? o * parseFloat(u) / 100 : parseFloat(u) || 0;
function di(u, o) {
  if (!u) return o / 2;
  const r = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(u);
  return r ? o * Number(r[1]) / 100 + (r[2] === "-" ? -1 : 1) * Number(r[3]) : /^-?[\d.]/.test(u) ? yo(u, o) : u === "left" || u === "top" ? 0 : u === "right" || u === "bottom" ? o : o / 2;
}
function sd(u, o, r) {
  let [s, f, h, g] = eu(u, " ");
  return g ? [s === "right" ? o - di(f, o) : di(f, o), h === "bottom" ? r - di(g, r) : di(g, r)] : ((s === "top" || s === "bottom" || f === "left" || f === "right") && ([s, f] = [f, s]), [di(s, o), di(f, r)]);
}
const kg = /* @__PURE__ */ new WeakMap();
function gi(u, o = "") {
  const r = kg.get(u);
  if (r && r.key === o) return r.ok;
  let s = !1;
  try {
    const f = document.createElement("canvas");
    f.width = f.height = 1;
    const h = f.getContext("2d", { willReadFrequently: !0 });
    h && (h.drawImage(u, 0, 0, 1, 1), h.getImageData(0, 0, 1, 1), s = !0);
  } catch {
  }
  return kg.set(u, { key: o, ok: s }), s;
}
const Df = /* @__PURE__ */ new WeakMap();
function cd(u, o) {
  if (u.complete) return u.naturalWidth > 0;
  if (!o) return !1;
  let r = Df.get(u);
  if (!r) {
    const s = r = /* @__PURE__ */ new Set();
    Df.set(u, s), u.addEventListener(
      "load",
      () => {
        Df.delete(u), s.forEach((f) => f());
      },
      { once: !0 }
    );
  }
  return r.add(o), !1;
}
const iS = (u) => {
  try {
    const o = new URL(u, location.href);
    return o.protocol === "data:" || o.protocol === "blob:" || o.origin === location.origin;
  } catch {
    return !1;
  }
}, Ys = /* @__PURE__ */ new Map();
function Kv(u) {
  let o = Ys.get(u);
  return o || (Ys.size > 200 && Ys.clear(), o = new Image(), iS(u) || (o.crossOrigin = "anonymous"), o.decoding = "async", o.src = u, Ys.set(u, o)), o;
}
function Vg(u, o, r, s, f, h, g) {
  const b = g.objectFit;
  let T = f.w, w = f.h;
  if (b !== "fill") {
    const H = Math.min(f.w / r, f.h / s), X = b === "cover" ? Math.max(f.w / r, f.h / s) : b === "none" ? 1 : b === "scale-down" ? Math.min(1, H) : H;
    T = r * X, w = s * X;
  }
  const [S, v] = sd(g.objectPosition, f.w - T, f.h - w), x = h > 0 || T > f.w + 0.5 || w > f.h + 0.5;
  x && (u.save(), u.beginPath(), u.roundRect(f.x, f.y, f.w, f.h, h), u.clip()), u.drawImage(o, f.x + S, f.y + v, T, w), x && u.restore();
}
const Qg = /* @__PURE__ */ new WeakMap();
let Zg = !1;
function oS(u, o, r, s, f, h) {
  if (Zg) return;
  const g = `${r}|${h}|${Math.round(s.w)}x${Math.round(s.h)}`;
  let b = Qg.get(o);
  if (!b || b.key !== g) {
    const T = o.cloneNode(!0), w = [o, ...o.querySelectorAll("*")], S = [T, ...T.querySelectorAll("*")];
    w.forEach((x, H) => {
      const X = getComputedStyle(x), Y = S[H];
      Y.removeAttribute("class"), Y.style.fill = X.fill, Y.style.stroke = X.stroke, Y.style.animation = "none";
    }), T.setAttribute("xmlns", "http://www.w3.org/2000/svg"), T.setAttribute("width", String(s.w)), T.setAttribute("height", String(s.h)), T.style.color = r;
    const v = new Image();
    v.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(T))}`, b = { key: g, image: v }, Qg.set(o, b);
  }
  cd(b.image, f) && (gi(b.image) ? u.drawImage(b.image, s.x, s.y, s.w, s.h) : Zg = !0);
}
function Kg(u, o) {
  const r = [];
  for (const s of u) {
    const f = eu(s, " "), h = [];
    for (; f.length && /^-?[\d.]+(%|px)$/.test(f[f.length - 1]); ) h.unshift(f.pop());
    if (!f.length) continue;
    const g = f.join(" ").replace(/currentcolor/gi, o);
    h.length || r.push({ color: g, at: null, px: !1 });
    for (const b of h) r.push({ color: g, at: parseFloat(b), px: b.endsWith("px") });
  }
  return r.length > 1 ? r : null;
}
function sS(u, o) {
  const r = /^url\((['"]?)(.*)\1\)$/.exec(u);
  if (r) return { kind: "url", src: r[2] };
  const s = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(u);
  if (!s) return null;
  const f = !!s[1], h = eu(s[3], ","), g = h[0] ?? "", b = g.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), T = b === "" && g !== "";
  if (s[2] === "linear") {
    let X = Math.PI, Y = "", K = T;
    if (/^to\s/.test(b)) {
      const G = /top/.test(b) ? "t" : /bottom/.test(b) ? "b" : "", at = /left/.test(b) ? "l" : /right/.test(b) ? "r" : "";
      G && at ? Y = G + at : X = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[G || at] ?? Math.PI, K = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(b)) {
      const G = parseFloat(b);
      X = b.endsWith("turn") ? G * Math.PI * 2 : b.endsWith("grad") ? G * Math.PI / 200 : b.endsWith("rad") ? G : G * Math.PI / 180, K = !0;
    }
    const P = Kg(K ? h.slice(1) : h, o);
    return P && { kind: "linear", repeating: f, stops: P, angle: X, corner: Y };
  }
  const w = T || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(b), [S = "", v = "center"] = w ? b.split(/\s*\bat\s+/) : [], x = S.match(/-?[\d.]+(px|%)/g) ?? [], H = Kg(w ? h.slice(1) : h, o);
  return H && {
    kind: "radial",
    repeating: f,
    stops: H,
    circle: /circle/.test(S) || x.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(S)?.[0] ?? "farthest-corner",
    size: x,
    at: v
  };
}
const Xs = /* @__PURE__ */ new Map();
function cS(u) {
  const o = u.backgroundImage, r = /currentcolor/i.test(o) ? `${o}|${u.color}` : o;
  let s = Xs.get(r);
  return s || (Xs.size > 300 && Xs.clear(), s = eu(o, ",").map((f) => sS(f, u.color)), Xs.set(r, s)), s;
}
function Jg(u) {
  const o = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(u);
  if (o) return `rgba(${o[1]}, ${o[2]}, ${o[3]}, 0)`;
  const r = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(u);
  return r ? `${r[1]} / 0)` : u;
}
function Fg(u, o, r, s = 1) {
  const f = u.map((S) => S.at === null ? null : S.px ? S.at / Math.max(o, 1e-6) : S.at / 100);
  f[0] === null && (f[0] = 0), f[f.length - 1] === null && (f[f.length - 1] = 1);
  for (let S = 1; S < f.length; S++) {
    if (f[S] === null) {
      let v = S;
      for (; f[v] === null; ) v++;
      const x = f[S - 1], H = Math.max(f[v], x);
      for (let X = S; X < v; X++) f[X] = x + (H - x) * (X - S + 1) / (v - S + 1);
    }
    f[S] = Math.max(f[S], f[S - 1]);
  }
  let h = [];
  u.forEach((S, v) => {
    const x = f[v], H = u[v - 1], X = u[v + 1], Y = !ro(S.color), K = Y && !!H && ro(H.color), P = Y && !!X && ro(X.color);
    K && h.push([x, Jg(H.color)]), P && h.push([x, Jg(X.color)]), !K && !P && h.push([x, S.color]);
  });
  let g = h[0][0], b = h[h.length - 1][0];
  const T = b - g;
  if (r && T > 1e-4) {
    const S = Math.floor(-g / T), v = Math.ceil((s - g) / T) - S;
    if (v > 200) return null;
    const x = h;
    h = [];
    for (let H = S; H < S + v; H++) for (const [X, Y] of x) h.push([X + H * T, Y]);
    g += S * T, b = g + v * T;
  }
  const w = Math.max(b - g, 0.02 / Math.max(o, 1e-6));
  return { from: g, to: g + w, stops: h.map(([S, v]) => [Math.min(1, Math.max(0, (S - g) / w)), v]) };
}
function rS(u, o, r, s) {
  if (o.kind === "linear") {
    let X = o.angle;
    if (o.corner) {
      const ut = Math.atan2(s, r);
      X = { tr: ut, br: Math.PI - ut, bl: Math.PI + ut, tl: -ut }[o.corner] ?? ut;
    }
    const Y = Math.sin(X), K = Math.cos(X), P = Math.abs(r * Y) + Math.abs(s * K), G = Fg(o.stops, P, o.repeating);
    if (!G) return;
    const at = (ut) => r / 2 + Y * P * (ut - 0.5), st = (ut) => s / 2 - K * P * (ut - 0.5), Z = u.createLinearGradient(at(G.from), st(G.from), at(G.to), st(G.to));
    for (const [ut, ct] of G.stops) Z.addColorStop(ut, ct);
    u.fillStyle = Z, u.fillRect(0, 0, r, s);
    return;
  }
  const [f, h] = sd(o.at, r, s), g = [Math.abs(f), Math.abs(r - f)], b = [Math.abs(h), Math.abs(s - h)], T = o.extent.startsWith("closest") ? Math.min : Math.max;
  let w = T(...g), S = T(...b);
  if (o.size.length ? (w = yo(o.size[0], r), S = o.size[1] ? yo(o.size[1], s) : w) : o.circle ? w = S = o.extent.endsWith("corner") ? Math.hypot(w, S) : T(w, S) : o.extent.endsWith("corner") && (w *= Math.SQRT2, S *= Math.SQRT2), w < 0.01 || S < 0.01) return;
  const v = Fg(o.stops, w, o.repeating, Math.hypot(Math.max(...g) / w, Math.max(...b) / S));
  if (!v) return;
  const x = Math.max(0, w * v.from), H = u.createRadialGradient(0, 0, x, 0, 0, Math.max(w * v.to, x + 1e-3));
  for (const [X, Y] of v.stops) H.addColorStop(X, Y);
  u.save(), u.translate(f, h), u.scale(1, S / w), u.fillStyle = H, u.fillRect(-f, -h * w / S, r, s * w / S), u.restore();
}
function fS(u, o, r, s, f) {
  const h = cS(o), g = eu(o.backgroundSize, ","), b = eu(o.backgroundPosition, ","), T = eu(o.backgroundRepeat, ",");
  for (let w = h.length - 1; w >= 0; w--) {
    const S = h[w];
    if (!S) continue;
    let v = null, x = r.w, H = r.h;
    if (S.kind === "url") {
      if (v = Kv(S.src), !cd(v, f) || !gi(v)) continue;
      x = v.naturalWidth, H = v.naturalHeight;
    }
    const X = g[w % g.length] ?? "auto";
    if (X === "cover" || X === "contain") {
      const $ = (X === "cover" ? Math.max : Math.min)(r.w / x, r.h / H);
      x *= $, H *= $;
    } else {
      const [$ = "auto", V = "auto"] = eu(X, " "), pt = x / H;
      $ !== "auto" && (x = yo($, r.w)), V !== "auto" && (H = yo(V, r.h)), v && $ !== "auto" && V === "auto" && (H = x / pt), v && $ === "auto" && V !== "auto" && (x = H * pt);
    }
    if (!(x >= 0.5 && H >= 0.5)) continue;
    const [Y, K] = sd(b[w % b.length] ?? "0% 0%", r.w - x, r.h - H), P = T[w % T.length] ?? "repeat", [G, at = G] = P.split(" "), st = P !== "repeat-y" && G !== "no-repeat", Z = P !== "repeat-x" && at !== "no-repeat", ut = r.x + Y, ct = r.y + K, ft = st ? Math.floor((s.x - ut) / x) : 0, Lt = st ? Math.floor((s.x + s.w - ut - 0.01) / x) : 0, Pt = Z ? Math.floor((s.y - ct) / H) : 0, Zt = Z ? Math.floor((s.y + s.h - ct - 0.01) / H) : 0;
    if (!((Lt - ft + 1) * (Zt - Pt + 1) > 400))
      try {
        for (let $ = Pt; $ <= Zt; $++)
          for (let V = ft; V <= Lt; V++)
            u.save(), u.translate(ut + V * x, ct + $ * H), v ? u.drawImage(v, 0, 0, x, H) : rS(u, S, x, H), u.restore();
      } catch {
        u.restore();
      }
  }
}
function dS(u, o, r, s, f, h, g, b) {
  const T = o.textContent ?? "";
  let w = T.replace(/\s+/g, " ").trim();
  if (!w) return;
  b.selectNodeContents(o);
  const S = [...b.getClientRects()].filter((at) => at.width > 0.5);
  if (!S.some(g)) return;
  const v = r.textTransform;
  v === "uppercase" ? w = w.toLocaleUpperCase(h) : v === "lowercase" ? w = w.toLocaleLowerCase(h) : v === "capitalize" && (w = w.replace(/(^|\s)(\S)/g, (at, st, Z) => st + Z.toUpperCase()));
  const x = r.direction === "rtl";
  u.font = `${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`, "letterSpacing" in u && (u.letterSpacing = r.letterSpacing === "normal" ? "0px" : r.letterSpacing), u.direction = x ? "rtl" : "ltr", u.textAlign = "left", u.fillStyle = r.color, u.textBaseline = "alphabetic";
  const H = u.measureText("Hgİş"), X = H.fontBoundingBoxAscent, Y = H.fontBoundingBoxDescent, K = u.measureText(" ").width, P = w.split(" ");
  let G = 0;
  S.forEach((at, st) => {
    let Z = "";
    if (st === S.length - 1) Z = P.slice(G).join(" ");
    else
      for (; G < P.length; ) {
        const ft = Z ? `${Z} ${P[G]}` : P[G];
        if (Z && u.measureText(ft).width > at.width + 1) break;
        Z = ft, G++;
      }
    if (!Z || !g(at)) return;
    const ut = st === 0 && !x && /^\s/.test(T) && at.width - u.measureText(Z).width > K * 0.5 ? K : 0, ct = at.top - f + (at.height - (X + Y)) / 2 + X;
    u.fillText(Z, at.left - s + ut, ct);
  });
}
let wl;
function hS(u, o, r, s) {
  const f = u.getTransform(), h = f.a, g = f.d, b = Math.max(0, Math.floor(o.x * h + f.e)), T = Math.max(0, Math.floor(o.y * g + f.f)), w = Math.min(u.canvas.width, Math.ceil((o.x + o.w) * h + f.e)) - b, S = Math.min(u.canvas.height, Math.ceil((o.y + o.h) * g + f.f)) - T;
  if (w < 1 || S < 1) return;
  const v = Math.ceil(s * h * 3);
  wl ??= document.createElement("canvas"), wl.width = w + 2 * v, wl.height = S + 2 * v;
  const x = wl.getContext("2d");
  x && (x.imageSmoothingEnabled = !1, x.drawImage(u.canvas, b, T, w, S, v, v, w, S), x.drawImage(wl, v, v, 1, S, 0, v, v, S), x.drawImage(wl, v + w - 1, v, 1, S, v + w, v, v, S), x.drawImage(wl, 0, v, w + 2 * v, 1, 0, 0, w + 2 * v, v), x.drawImage(wl, 0, v + S - 1, w + 2 * v, 1, 0, v + S, w + 2 * v, v), u.save(), u.beginPath(), u.roundRect(o.x, o.y, o.w, o.h, r), u.clip(), u.setTransform(1, 0, 0, 1, 0, 0), u.globalAlpha = 1, u.clearRect(b, T, w, S), u.filter = `blur(${s * h}px)`, u.drawImage(wl, b - v, T - v), u.restore());
}
function mS(u, o) {
  const r = u.position !== "static", s = (r || o) && u.zIndex !== "auto" && parseInt(u.zIndex, 10) || 0;
  return s ? [s < 0 ? 0 : 3, s] : [r || u.opacity !== "1" || u.transform !== "none" || u.filter !== "none" || u.isolation === "isolate" || (u.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function gS(u, o) {
  if (!u || u === "none") return null;
  const r = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(u);
  if (r) {
    const Y = new Path2D();
    return Y.addPath(new Path2D(r[1]), new DOMMatrix().translate(o.x, o.y)), Y;
  }
  const s = /^inset\((.*)\)$/s.exec(u);
  if (!s) return null;
  const [f, h = ""] = s[1].split(/\s+round\s+/), g = (Y, K) => Y.endsWith("%") ? parseFloat(Y) / 100 * K : parseFloat(Y) || 0, b = f.trim().split(/\s+/), T = g(b[0], o.h), w = g(b[1] ?? b[0], o.w), S = g(b[2] ?? b[0], o.h), v = g(b[3] ?? b[1] ?? b[0], o.w), x = Math.max(0, o.w - v - w), H = Math.max(0, o.h - T - S), X = new Path2D();
  return X.roundRect(o.x + v, o.y + T, x, H, Math.min(h ? g(h.trim().split(/\s+/)[0], Math.min(x, H)) : 0, x / 2, H / 2)), X;
}
const Wg = (u) => u.width <= 0 || u.height <= 0 || u.width <= 1 && u.height <= 1;
let Bf;
function vS(u) {
  if (Bf?.of === u) return Bf.is;
  let o;
  try {
    o = Intl.getCanonicalLocales(u)[0];
  } catch {
  }
  return Bf = { of: u, is: o }, o;
}
function Jv(u, o, r) {
  const { origin: s, region: f, pinnedIn: h, skip: g, onStale: b, cacheKey: T = document.documentElement.className, found: w } = r, S = s.left, v = s.top, x = [], H = (G) => !f || G.right > f.left && G.left < f.right && G.bottom > f.top && G.top < f.bottom, X = vS(document.documentElement.lang), Y = document.createRange(), K = (G, at, st = !1, Z = getComputedStyle(G), ut) => {
    if (g?.(G) || Z.display === "none" || Z.visibility === "hidden") return;
    const ct = at * Number(Z.opacity);
    if (ct < 0.01) return;
    if (!st && G !== o && (Z.position === "fixed" || Z.position === "sticky")) {
      x.push({ element: G, opacity: at }), w?.pinned.push(G);
      return;
    }
    const ft = () => {
      const $ = /flex|grid/.test(Z.display), V = [];
      for (const pt of G.childNodes) {
        if (!(pt instanceof Element)) {
          V.push({ node: pt, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const dt = getComputedStyle(pt);
        let F;
        if (dt.position !== "fixed" && dt.position !== "sticky" && dt.display !== "contents" && (F = pt.getBoundingClientRect(), Wg(F) || !H(F)))
          continue;
        const [W, et] = mS(dt, $);
        V.push({ node: pt, childStyle: dt, layer: W, z: et, rect: F });
      }
      V.sort((pt, dt) => pt.layer - dt.layer || pt.z - dt.z);
      for (const { node: pt, childStyle: dt, rect: F } of V)
        dt ? K(pt, ct, !1, dt, F) : pt.nodeType === Node.TEXT_NODE && (u.globalAlpha = ct, dS(u, pt, Z, S, v, X, H, Y));
    };
    if (Z.display === "contents") {
      ft();
      return;
    }
    const Lt = ut ?? G.getBoundingClientRect();
    if (Wg(Lt) || !H(Lt)) return;
    if (w) {
      if (st) w.touched = !0;
      else if (!w.loose) {
        const $ = G.style;
        w.loose = Z.animationName !== "none" || Z.backgroundImage !== "none" && Z.backgroundAttachment.includes("fixed") || !!$ && !!($.transform || $.translate || $.rotate || $.scale);
      }
    }
    const Pt = { x: Lt.left - S, y: Lt.top - v, w: Lt.width, h: Lt.height }, Zt = gS(Z.clipPath, Pt);
    Zt && (u.save(), u.clip(Zt));
    try {
      P(G, Z, Lt, Pt, ct, ft);
    } finally {
      Zt && u.restore();
    }
  }, P = (G, at, st, Z, ut, ct) => {
    const ft = Math.min(parseFloat(at.borderTopLeftRadius) || 0, st.width / 2, st.height / 2), Lt = /blur\(([\d.]+)px\)/.exec(at.backdropFilter);
    Lt && hS(u, Z, ft, Number(Lt[1])), u.globalAlpha = ut;
    const Pt = at.backgroundClip !== "text";
    if (Pt && ro(at.backgroundColor) && (u.beginPath(), u.roundRect(Z.x, Z.y, Z.w, Z.h, ft), u.fillStyle = at.backgroundColor, u.fill()), Pt && at.backgroundImage !== "none") {
      const V = { ...Z };
      f && (V.x = Math.max(Z.x, f.left - S), V.y = Math.max(Z.y, f.top - v), V.w = Math.min(Z.x + Z.w, f.right - S) - V.x, V.h = Math.min(Z.y + Z.h, f.bottom - v) - V.y);
      const pt = at.backgroundAttachment.includes("fixed") ? { x: -S, y: -v, w: innerWidth, h: innerHeight } : Z;
      u.save(), u.beginPath(), u.roundRect(Z.x, Z.y, Z.w, Z.h, ft), u.clip(), fS(u, at, pt, V, b), u.restore();
    }
    const Zt = parseFloat(at.borderTopWidth) || 0;
    if (Zt > 0 && at.borderTopStyle !== "none" && ro(at.borderTopColor) && (u.beginPath(), u.roundRect(Z.x + Zt / 2, Z.y + Zt / 2, Z.w - Zt, Z.h - Zt, Math.max(0, ft - Zt / 2)), u.lineWidth = Zt, u.strokeStyle = at.borderTopColor, u.setLineDash(at.borderTopStyle === "dashed" ? [4, 3] : []), u.stroke(), u.setLineDash([])), G instanceof SVGSVGElement) {
      oS(u, G, at.color, Z, b, T);
      return;
    }
    if (G instanceof HTMLCanvasElement) {
      G.width && G.height && gi(G) && u.drawImage(G, Z.x, Z.y, Z.w, Z.h);
      return;
    }
    if (G instanceof HTMLImageElement) {
      const V = G.currentSrc || G.src;
      if (!V) return;
      const pt = G.complete && G.naturalWidth && gi(G, V) ? G : Kv(V);
      cd(pt, b) && gi(pt, V) && Vg(u, pt, pt.naturalWidth, pt.naturalHeight, Z, ft, at);
      return;
    }
    if (G instanceof HTMLVideoElement) {
      G.readyState >= 2 && G.videoWidth && gi(G, G.currentSrc) && Vg(u, G, G.videoWidth, G.videoHeight, Z, ft, at);
      return;
    }
    const $ = G !== o && at.overflow !== "visible" && G !== document.body && G !== document.documentElement;
    $ && (u.save(), u.beginPath(), u.roundRect(Z.x, Z.y, Z.w, Z.h, ft), u.clip()), ct(), $ && u.restore();
  };
  K(o, 1);
  for (let G = 0; G < x.length; G++) {
    if (h) {
      const at = x[G].element.getBoundingClientRect();
      if (!(at.right > h.left && at.left < h.right && at.bottom > h.top && at.top < h.bottom)) continue;
    }
    K(x[G].element, x[G].opacity, !0);
  }
  u.globalAlpha = 1;
}
function yS(u, o, r, s, f) {
  Jv(u, o, {
    ...f,
    origin: r,
    region: { left: r.left - s, top: r.top - s, right: r.left + r.width + s, bottom: r.top + r.height + s }
  });
}
function La(u, o, { omega: r, zeta: s }, f) {
  const h = u.x - o;
  if (s > 0.9995) {
    const T = u.v + r * h, w = Math.exp(-r * f);
    u.x = o + (h + T * f) * w, u.v = (u.v - r * T * f) * w;
  } else {
    const T = r * Math.sqrt(1 - s * s), w = (u.v + s * r * h) / T, S = Math.exp(-s * r * f), v = Math.cos(T * f), x = Math.sin(T * f), H = (h * v + w * x) * S;
    u.x = o + H, u.v = S * T * (w * v - h * x) - s * r * H;
  }
  const g = Math.max(1, Math.abs(o)), b = Math.abs(u.x - o) < 5e-4 * g && Math.abs(u.v) < 5e-3 * g;
  return b && (u.x = o, u.v = 0), !b;
}
const fo = {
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
}, ie = {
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
}, Jf = { ...fo, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...fo });
({ ...Jf });
const $a = {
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
}, Ia = {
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
}, Xe = {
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
}, nu = {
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
function Fv(u) {
  return Math.min(Math.max(nu.reach * u, nu.reachMin), Math.max(nu.reachMin, nu.reachMax));
}
const Pa = {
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
}, Uf = /* @__PURE__ */ new WeakSet(), pS = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function $g(u, o, r = 0.55) {
  return o > 0 ? Math.sign(u) * o * (1 - 1 / (Math.abs(u) * r / o + 1)) : 0;
}
const Un = (u, o, r) => u + (o - u) * r, Dt = (u, o = 0, r = 1) => Math.max(o, Math.min(r, u)), tl = (u, o, r) => {
  const s = Dt((r - u) / (o - u));
  return s * s * (3 - 2 * s);
}, hi = (u, o, r) => [Un(u[0], o[0], r), Un(u[1], o[1], r), Un(u[2], o[2], r)], bS = (u) => `rgb(${Math.round(u[0] * 255)} ${Math.round(u[1] * 255)} ${Math.round(u[2] * 255)})`, SS = (u) => !!u && u !== "transparent" && !/rgba\(.*,\s*0\)$/.test(u) && !/\/\s*0\)$/.test(u);
function xS(u) {
  for (let o = u; o; o = o.parentElement) {
    const r = getComputedStyle(o).backgroundColor;
    if (SS(r)) return r;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const co = 120, Ig = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], wS = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, MS = `#version 300 es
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
function ES() {
  const u = document.createElement("canvas"), o = u.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!o) return null;
  const r = (m, y) => {
    const B = o.createShader(m);
    return B ? (o.shaderSource(B, y), o.compileShader(B), B) : null;
  }, s = r(o.VERTEX_SHADER, wS), f = r(o.FRAGMENT_SHADER, MS), h = o.createProgram();
  if (!s || !f || !h) return null;
  if (o.attachShader(h, s), o.attachShader(h, f), o.linkProgram(h), !o.getProgramParameter(h, o.LINK_STATUS)) {
    for (const m of [s, f]) o.getShaderParameter(m, o.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", o.getShaderInfoLog(m));
    return null;
  }
  o.useProgram(h), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), o.STATIC_DRAW);
  const g = o.getAttribLocation(h, "a");
  o.enableVertexAttribArray(g), o.vertexAttribPointer(g, 2, o.FLOAT, !1, 0, 0);
  const b = () => {
    const m = document.createElement("canvas");
    return { canvas: m, ctx: m.getContext("2d") };
  }, T = (m) => {
    o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, m ? o.LINEAR_MIPMAP_LINEAR : o.LINEAR);
  }, w = (m) => {
    const y = o.createTexture();
    return o.bindTexture(o.TEXTURE_2D, y), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, 1, 1, 0, o.RGBA, o.UNSIGNED_BYTE, new Uint8Array(4)), T(m), m && o.generateMipmap(o.TEXTURE_2D), y;
  }, S = b(), v = (m, y, B, U) => {
    const M = y.width, _ = y.height;
    if (!m.tex || m.w !== M || m.h !== _ ? (m.tex && o.deleteTexture(m.tex), m.tex = o.createTexture(), o.bindTexture(o.TEXTURE_2D, m.tex), T(B), o.texStorage2D(o.TEXTURE_2D, B ? Math.floor(Math.log2(Math.max(M, _))) + 1 : 1, o.RGBA8, M, _), m.w = M, m.h = _, U = null) : o.bindTexture(o.TEXTURE_2D, m.tex), U && S.ctx) {
      const q = Math.min(M, Math.max(S.canvas.width, U.w)), Q = Math.min(_, Math.max(S.canvas.height, U.h));
      (S.canvas.width !== q || S.canvas.height !== Q) && (S.canvas.width = q, S.canvas.height = Q), U = { x: Math.min(U.x, M - q), y: Math.min(U.y, _ - Q), w: q, h: Q };
      const nt = S.ctx;
      nt.globalCompositeOperation = "copy", nt.imageSmoothingEnabled = !1, nt.drawImage(y, U.x, U.y, U.w, U.h, 0, 0, U.w, U.h), o.texSubImage2D(o.TEXTURE_2D, 0, U.x, _ - U.y - U.h, o.RGBA, o.UNSIGNED_BYTE, S.canvas);
    } else
      U = null, o.texSubImage2D(o.TEXTURE_2D, 0, 0, 0, o.RGBA, o.UNSIGNED_BYTE, y);
    return B && o.generateMipmap(o.TEXTURE_2D), U ?? null;
  }, x = b(), H = b();
  if (!x.ctx || !H.ctx) return null;
  const X = 12, Y = /* @__PURE__ */ new Map();
  let K = 0;
  const P = (m, y) => {
    const B = b();
    return B.canvas.width = m, B.canvas.height = y, B;
  }, G = (m, y, B, U) => {
    const M = `${m}x${y}|${B}x${U}`;
    let _ = Y.get(M);
    if (!_) {
      if (Y.size >= X) {
        let q = "", Q = 1 / 0;
        for (const [I, lt] of Y) lt.used < Q && ([q, Q] = [I, lt.used]);
        const nt = Y.get(q);
        for (const I of nt ? [nt.back, nt.front] : []) I && (I.canvas.width = I.canvas.height = 0);
        Y.delete(q);
      }
      Y.set(M, _ = { back: P(m, y), front: null, used: 0 });
    }
    return B && !_.front && (_.front = P(B, U)), _.used = ++K, _;
  }, at = { most: 2 }, st = (m, y) => {
    const B = m.refraction;
    if (!B || m.blob?.material || Dt(B.blurMix ?? 1) < 1) return 0;
    const U = Math.max(0, B.blur ?? 0) * Math.min(1, Math.max(0.05, m.tune?.frostEdge ?? 1)) * y;
    return U > 0 ? Dt(Math.floor(Math.log2(U * 0.8) - 0.5), 0, at.most) : 0;
  }, Z = /* @__PURE__ */ new Map(), ut = b();
  if (!ut.ctx) return null;
  const ct = [], ft = /* @__PURE__ */ new Map(), Lt = 0.5, Pt = 400, Zt = 2e3;
  let $ = !1, V = !1;
  const pt = { back: w(!0), front: w(!1) };
  o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, pt.front), o.activeTexture(o.TEXTURE0);
  const dt = 120;
  o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL, !0), o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), o.uniform1i(o.getUniformLocation(h, "uBack"), 0), o.uniform1i(o.getUniformLocation(h, "uFront"), 1), o.uniform1i(o.getUniformLocation(h, "uAround"), 2);
  const F = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  o.uniform1i(o.getUniformLocation(h, "uFrostPic"), 3);
  const W = o.getUniformLocation(h, "uFrostPass");
  let et = 0;
  const xt = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, Vt = (m, y) => {
    if (xt.broken) return !1;
    if (xt.tex && xt.w >= m && xt.h >= y) return !0;
    const B = Math.max(xt.w, m), U = Math.max(xt.h, y);
    return xt.tex && o.deleteTexture(xt.tex), xt.tex = o.createTexture(), o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, xt.tex), T(!1), o.texStorage2D(o.TEXTURE_2D, 1, o.RGBA8, B, U), xt.fbo ??= o.createFramebuffer(), o.bindFramebuffer(o.FRAMEBUFFER, xt.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, xt.tex, 0), xt.broken = o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE, o.bindFramebuffer(o.FRAMEBUFFER, null), xt.w = B, xt.h = U, !xt.broken;
  }, on = /* @__PURE__ */ new Map(), sn = (m) => (on.has(m) || on.set(m, o.getUniformLocation(h, m)), on.get(m) ?? null), _e = [], E = [], J = [], L = (m, y, B, U, M) => {
    E.push(m), J.push(B === void 0 ? 1 : U === void 0 ? 2 : M === void 0 ? 3 : 4), _e.push(y, B ?? 0, U ?? 0, M ?? 0);
  }, yt = /* @__PURE__ */ new Map(), _t = () => {
    for (let m = 0; m < E.length; m++) {
      const y = m * 4, B = _e[y], U = _e[y + 1], M = _e[y + 2], _ = _e[y + 3];
      let q = yt.get(E[m]);
      if (q && q[0] === B && q[1] === U && q[2] === M && q[3] === _) continue;
      q ? [q[0], q[1], q[2], q[3]] = [B, U, M, _] : yt.set(E[m], q = [B, U, M, _]);
      const Q = sn(E[m]);
      J[m] === 1 ? o.uniform1f(Q, B) : J[m] === 2 ? o.uniform2f(Q, B, U) : J[m] === 3 ? o.uniform3f(Q, B, U, M) : o.uniform4f(Q, B, U, M, _);
    }
  }, Kt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new Set(), ht = window.matchMedia("(prefers-reduced-motion: reduce)");
  let wt = !1;
  const hn = document.createElement("canvas");
  hn.width = hn.height = 1;
  const tt = hn.getContext("2d", { willReadFrequently: !0 }), Vn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, Me = /* @__PURE__ */ new Map(), me = (m) => {
    if (!tt) return [1, 1, 1, 1];
    const y = Vn.test(m) && !/currentcolor/i.test(m), B = y ? Me.get(m) : void 0;
    if (B) return [B[0], B[1], B[2], B[3]];
    const U = document.createElement("span");
    U.style.color = m, document.body.appendChild(U);
    const M = getComputedStyle(U).color;
    U.remove(), tt.clearRect(0, 0, 1, 1), tt.fillStyle = M, tt.fillRect(0, 0, 1, 1);
    const [_, q, Q, nt] = tt.getImageData(0, 0, 1, 1).data;
    return y && (Me.size > 400 && Me.clear(), Me.set(m, [_ / 255, q / 255, Q / 255, nt / 255])), [_ / 255, q / 255, Q / 255, nt / 255];
  }, At = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, Gt = { x: 0, y: 0, over: null, id: -1 }, te = /* @__PURE__ */ new Map();
  let Nn = !1;
  const Pe = (m) => m.canvas.parentElement, Oa = (m) => !!m.blob && Math.abs(Gt.x - (m.sx - m.bodyX + m.blob.x)) <= m.blob.hx && Math.abs(Gt.y - (m.sy + m.blob.y)) <= m.blob.hy, $n = (m, y) => {
    if ((Math.abs(Gt.x - y.sx) > y.hx || Math.abs(Gt.y - y.sy) > y.hy) && !Oa(y)) return !1;
    if (y.free) return !0;
    const B = Pe(m);
    return !!B && Gt.over instanceof Node && B.contains(Gt.over) && !B.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, el = (m) => {
    const y = Pe(m);
    for (const [B, U] of te) {
      const M = Pe(B);
      if (B !== m && !U.free && B.visible && y && M && M !== y && y.contains(M) && $n(B, U)) return !1;
    }
    return !0;
  }, ra = (m, y, B) => {
    const U = te.get(m);
    if (!U) return !1;
    const M = U.press || U.key, _ = M ? $a.press : 0;
    if (B) {
      const q = U.glow.x !== _;
      return U.glow.x = _, U.glow.v = 0, q;
    }
    return La(U.glow, _, M ? { omega: 2 * Math.PI / Math.max($a.rise, 0.01), zeta: Dt(1 - $a.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max($a.fade, 0.01), zeta: 1 }, y);
  }, fa = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", mn = /* @__PURE__ */ new Map(), gn = (m) => {
    if (m <= 0) return fo;
    if (m >= 1) return Jf;
    const y = { ...fo };
    for (const B of Object.keys(y)) y[B] = Un(fo[B], Jf[B], m);
    return y;
  }, da = (m, y, B, U, M, _ = !1) => {
    const q = Pe(m);
    if (!q) return null;
    let Q = mn.get(m);
    Q || mn.set(m, Q = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const nt = q.getBoundingClientRect();
    Q.glow.x < 0.08 && (Q.spread.x = Q.spread.v = 0), Q.x = y === void 0 ? 0 : Dt(y - (nt.left + nt.width / 2), -nt.width / 2, nt.width / 2), Q.y = B === void 0 ? 0 : Dt(B - (nt.top + nt.height / 2), -nt.height / 2, nt.height / 2), Q.choice = !!U, Q.halo = _, Q.height = (U ?? M ?? q).offsetHeight, Q.small = U ? 0 : 1 - tl(2, 2.4, (M ?? q).offsetWidth / Math.max(Q.height, 1));
    const I = gn(Q.small);
    return Q.level = Math.min(Math.max(Q.glow.x, 0) + (U ? I.select : 1), I.stack), Q.hold = I.hold, Wt(), Q;
  }, Hn = (m, y, B) => {
    const U = mn.get(m);
    if (!U) return !1;
    if (B) {
      const I = U.glow.x !== 0;
      return U.glow.x = U.glow.v = U.spread.x = U.spread.v = U.hold = 0, I;
    }
    const M = U.by !== -1 || U.key || U.hold > 0, _ = U.hold > 0;
    U.hold = Math.max(0, U.hold - y);
    const q = gn(U.small), Q = La(U.glow, M ? U.level : 0, { omega: M ? q.riseSpeed : q.fadeSpeed, zeta: 1 }, y), nt = La(U.spread, M || U.glow.x > 4e-3 ? 1 : 0, { omega: q.spreadSpeed, zeta: 1 }, y);
    return _ || Q || nt && U.glow.x > 4e-3;
  }, ha = (m) => {
    const y = mn.get(m);
    if (!y || y.glow.x <= 4e-3) return;
    const B = gn(y.small), U = Math.max(0.5, m.grow ?? 1), M = Dt(y.spread.x), _ = y.choice ? B.selectReach + B.selectSpread * M : B.reach + B.spread * M;
    return { x: y.x / U, y: y.y / U, r: y.height * _, amount: Math.max(0, y.glow.x) * B.amount, blob: 1, halo: y.halo ? { around: "body", amount: B.halo } : void 0 };
  }, Rn = /* @__PURE__ */ new Map(), nl = (m) => {
    let y = Rn.get(m);
    return y || Rn.set(m, y = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), y;
  }, al = (m, y) => {
    const B = m.getBoundingClientRect();
    return { x: B.left + B.width / 2 - y.x.x, y: B.top + B.height / 2 - y.y.x };
  }, ll = (m, y) => {
    y.by = null, m.held = !1;
  }, uu = (m, y, B) => {
    const U = Rn.get(m);
    if (!U && m.grow === void 0) return !1;
    const M = Pe(m);
    if (!M) return !1;
    const _ = U ?? nl(m);
    _.by && m.pull !== !0 && ll(m, _);
    let q = 1, Q = 1, nt = !1;
    if (B)
      _.x.x = _.x.v = _.y.x = _.y.v = _.driftX = _.driftY = 0;
    else if (_.by || _.x.x !== 0 || _.y.x !== 0 || _.x.v !== 0 || _.y.v !== 0 || _.driftX !== 0 || _.driftY !== 0) {
      const Be = Math.max(M.offsetWidth, 1), se = Math.max(M.offsetHeight, 1), Ae = Math.max(Be, se), Ue = Ae <= Xe.smallUntil;
      let jt = 0, Ee = 0;
      const Tt = _.by;
      if (Tt) {
        const Ut = al(M, _), Ne = Ue ? Tt.nowX - Tt.x - (Ut.x - Tt.cx) : Tt.nowX - Dt(Tt.nowX, Ut.x - Be / 2, Ut.x + Be / 2), qt = Ue ? Tt.nowY - Tt.y - (Ut.y - Tt.cy) : Tt.nowY - Dt(Tt.nowY, Ut.y - se / 2, Ut.y + se / 2), ge = Ue ? Xe.smallReach + Xe.smallReachPerPx * Ae : Math.min(Xe.reachMax, Xe.reach + Xe.reachPerPx * Ae);
        jt = $g(Ne, ge, Xe.resistance), Ee = $g(qt, ge, Xe.resistance), y > 0 && (_.driftX += ((Ut.x - Tt.lastX) / y - _.driftX) * Math.min(1, y * Xe.driftIn), _.driftY += ((Ut.y - Tt.lastY) / y - _.driftY) * Math.min(1, y * Xe.driftIn)), Tt.lastX = Ut.x, Tt.lastY = Ut.y;
      } else
        _.driftX = Math.abs(_.driftX) < 1 ? 0 : _.driftX * Math.exp(-y * Xe.driftOut), _.driftY = Math.abs(_.driftY) < 1 ? 0 : _.driftY * Math.exp(-y * Xe.driftOut);
      const Ot = Tt ? { omega: 2 * Math.PI / (Xe.follow + Xe.followPerPx * Tt.size), zeta: 1 } : { omega: 2 * Math.PI / Xe.release, zeta: 1 - Xe.releaseBounce }, $e = La(_.x, jt, Ot, y), xe = La(_.y, Ee, Ot, y), Qe = Ue ? Xe.smallStretchMax : Xe.stretchMax, zt = (Ut, Ne, qt) => Math.min(Qe, Xe.stretch * Math.abs(Ut.x) / Ne + Xe.stretchPerSpeed * Math.abs(Ut.v) + Xe.stretchPerDrift * Math.abs(qt)), re = zt(_.x, Be, _.driftX), He = zt(_.y, se, _.driftY);
      q = (1 + re) / Math.sqrt(1 + He), Q = (1 + He) / Math.sqrt(1 + re), nt = !!Tt || $e || xe || _.driftX !== 0 || _.driftY !== 0;
    }
    const I = Math.abs(_.x.x) > 0.01 || Math.abs(_.y.x) > 0.01, lt = `${_.x.x.toFixed(3)}px`, bt = `${_.y.x.toFixed(3)}px`, rt = I ? _.own ? `calc(${_.own[0]} + ${lt}) calc(${_.own[1] ?? "0px"} + ${bt})` : `${lt} ${bt}` : "", Mt = m.grow ?? 1, Nt = Math.abs(q - 1) < 1e-4 && Math.abs(Q - 1) < 1e-4, Se = Nt ? Mt === 1 ? "" : Mt.toFixed(4) : `${(Mt * q).toFixed(5)} ${(Mt * Q).toFixed(5)}`;
    (rt !== _.moved || Se !== _.scaled) && (nt = !0), rt !== _.moved && (M.style.translate = _.moved = rt), Se !== _.scaled && (M.style.scale = _.scaled = Se);
    const St = m.pulled ?? (m.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return St.x = I ? _.x.x : 0, St.y = I ? _.y.x : 0, St.sx = Nt ? 1 : q, St.sy = Nt ? 1 : Q, nt;
  }, be = (m) => {
    const y = At.x - m.screenX, B = At.y - m.screenY, U = Math.hypot(y, B), M = m.cursorLight ? At.mix : 0;
    return { aim: M > 0 && U > 0.5 ? Math.round(Math.atan2(B, y) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: M };
  }, cn = (m, y) => {
    const B = y.pointerLight !== !1 ? Dt(m.glow.x) : 0;
    if (B <= 0) return null;
    const U = 0.2126 * y.surface[0] + 0.7152 * y.surface[1] + 0.0722 * y.surface[2], M = m.onBlob && m.blob ? Math.max(m.blob.hx, m.blob.hy) : Math.max(y.hx, y.hy), _ = Dt($a.size * 2 * M, $a.sizeMin, Math.max($a.sizeMin, $a.sizeMax));
    return [m.x, m.y, _, B * Dt(Un($a.strengthDark, $a.strength, tl(0.25, 0.6, U)))];
  }, rn = 4, iu = Array.from(
    { length: rn },
    (m, y) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((B) => `${B}[${y}]`)
  ), ou = Array.from({ length: rn }, (m, y) => `uNearPair[${y}]`), Cn = iu[0].length * 4 + 2, Ml = (m) => m.refraction ? m.strength * Math.max(0, m.tune?.mirror ?? 1) * Dt((1 - m.refraction.frost) / 0.4) : 0, su = (m) => {
    const y = m.reflection ? Dt(m.reflection.height * ie.reach, ie.reachMin, Math.max(ie.reachMin, ie.reachMax)) : 0;
    return { deep: Math.max(0.01, ie.depth) * Math.max(1, Math.min(m.hx, m.hy, y || 1 / 0)), reach: Ml(m) > 0 && m.reflection ? y : 0, soft: Math.max(0, ie.soft) * y };
  }, Ge = /* @__PURE__ */ new Map();
  let El = /* @__PURE__ */ new Set(), In = !1;
  const vn = (m, y) => {
    const B = Pe(m);
    if (!B || !y || y.width < 2 || y.height < 2) return null;
    const U = y.scale && y.scale > 0 ? y.scale : 1, M = Math.max(0, Math.min(y.radius, y.hx - 0.5, y.hy - 0.5)), _ = y.refraction ? (y.band ?? 0) * y.unit : 0;
    return {
      v: m,
      m: y,
      host: B,
      g: U,
      sx: y.screenX,
      sy: y.screenY,
      x: y.screenX + y.bodyX * U,
      y: y.screenY,
      hx: Math.max(y.hx, 0.5 * y.unit) * U,
      hy: Math.max(y.hy, 0.5 * y.unit) * U,
      r: M * U,
      fr: Math.min(Math.max(M, _), Math.max(0, Math.min(y.hx, y.hy) - 0.5)) * U,
      rest: co * y.unit * U,
      du: y.unit * U
    };
  }, Pn = (m, y, B, U, M) => {
    const _ = 1 / m.du, q = y.m, Q = q.refraction, nt = q.border ? Math.max(0, q.borderWidth ?? 1) : 0, I = q.border ?? q.color;
    M.push((y.x - m.sx) * _, (y.y - m.sy) * _, y.hx * _, y.hy * _), M.push(y.r * _, y.fr * _, Math.max(B * _, 1e-3), Math.max(q.bevel, 2) * y.du * _), M.push(q.color[0], q.color[1], q.color[2], Q ? Dt(Q.frost) : 0), M.push(I[0], I[1], I[2], nt > 0 ? Dt(q.borderAlpha ?? 1) : 0), M.push((Q?.refract ?? 0) * y.du * _, Q ? 1 : 0, nt * y.g * _, be(q).aim), M.push(q.shadow * q.strength, q.shadowSoftness * y.du * _, q.shadowOffset * y.du * _, y.du * _);
    const lt = su(q), bt = Ml(m.m);
    M.push(lt.deep * y.g * _, lt.reach * y.g * _, lt.soft * y.g * _, bt > 0 ? Ml(q) / bt : 0);
    const rt = q.glow ?? ha(y.v);
    rt ? M.push((y.sx + rt.x * y.g - m.sx) * _, (y.sy + rt.y * y.g - m.sy) * _, rt.r * y.g * _, Math.max(0, rt.amount)) : M.push(0, 0, 1, 0);
    const Mt = te.get(y.v), Nt = Mt ? cn(Mt, q) : null;
    Nt ? M.push((y.sx + Nt[0] * y.g - m.sx) * _, (y.sy + Nt[1] * y.g - m.sy) * _, Nt[2] * y.g * _, Nt[3]) : M.push(0, 0, 1, 0), M.push(m.host.compareDocumentPosition(y.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, U);
  }, Ct = (m) => {
    const y = [], B = /* @__PURE__ */ new Set();
    for (const q of Bt) {
      if (q.button !== !0 || !q.visible) continue;
      B.add(q);
      let Q = m.get(q);
      Q === void 0 && m.set(q, Q = q.lens(!1));
      const nt = vn(q, Q);
      nt && y.push(nt);
    }
    El = B;
    const U = /* @__PURE__ */ new Set(), M = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
    for (const q of y) {
      const Q = [];
      for (const rt of y) {
        if (rt === q || q.host.contains(rt.host) || rt.host.contains(q.host)) continue;
        const Mt = Fv(Math.min(q.rest, rt.rest));
        if (Mt <= 0) continue;
        const Nt = Math.max(Math.abs(rt.x - q.x) - q.hx - rt.hx, Math.abs(rt.y - q.y) - q.hy - rt.hy), Se = Mt * (1 - tl(0.5, 1, Nt / Mt));
        Se > 0.05 && Q.push({ b: rt, gap: Nt, k: Se, join: (1 - tl(Mt / 4, Mt / 2, Nt)) * Dt(nu.light) });
      }
      Q.sort((rt, Mt) => rt.gap - Mt.gap);
      const nt = [], I = [];
      for (const { b: rt, k: Mt, join: Nt } of Q.slice(0, rn))
        Pn(q, rt, Mt, Nt, nt), I.push(rt.host);
      const lt = Ge.get(q.v);
      ((lt?.length ?? 0) !== nt.length || nt.some((rt, Mt) => rt !== lt[Mt])) && U.add(q.v), nt.length ? (Ge.set(q.v, nt), _.add(q.v)) : Ge.delete(q.v);
      const bt = q.v.near ?? [];
      (bt.length !== I.length || I.some((rt) => !bt.includes(rt))) && (q.v.near = I.length ? I : void 0, M.add(q.v));
    }
    for (const q of [...Ge.keys()])
      _.has(q) || (Ge.delete(q), U.add(q));
    return { changed: U, regrouped: M };
  }, yn = { grain: 32, most: 0.85 }, Je = (m, y, B, U, M, _) => {
    const q = y.refraction;
    if (!q?.part || _ || (q.blur ?? 0) > 0 || (q.radial ?? 0) > 0 || q.bezel && q.bezel.depth > 0 || q.magnify <= -1 || y.blob || y.droplet && y.droplet.r > 0 || y.droplets?.length || m.button === !0 && nu.on && Ge.get(m)?.length) return null;
    const Q = y.unit, nt = q.magnify >= 0 ? 1 : 1 / (1 + q.magnify), I = Math.max(y.hx, Q / 2) + 2, lt = Math.max(y.hy, Q / 2) + 2, bt = Math.abs(q.refract) * (1 + 0.35 * Math.abs(q.dispersion)) * Q, rt = Math.max(q.blurCenter, q.blurEdge) + Math.log2(Math.max(Q * B / 2.27, 1e-3)), Mt = 2 ** (Math.ceil(Math.max(rt, 0)) + 2) + 4, Nt = (Ae, Ue, jt) => {
      const Ee = Math.max(0, Math.floor(Dt(Ae * B, 0, jt) - Mt)), Tt = Math.min(jt, Math.ceil(Dt(Ue * B, 0, jt) + Mt)), Ot = Math.min(jt, Math.ceil((Tt - Ee) / yn.grain) * yn.grain);
      return [Math.max(0, Math.min(Ee, jt - Ot)), Ot];
    }, [Se, St] = Nt(y.cx + Math.min(0, nt * (y.bodyX - I)) - bt, y.cx + Math.max(0, nt * (y.bodyX + I)) + bt, U), [Be, se] = Nt(y.cy - nt * lt - bt, y.cy + nt * lt + bt, M);
    return St * se < yn.most * U * M ? { x: Se, y: Be, w: St, h: se } : null;
  }, Fe = (m, y) => !m || !!y && m.x <= y.x && m.y <= y.y && m.x + m.w >= y.x + y.w && m.y + m.h >= y.y + y.h, De = { pad: 3, most: 0.85 }, tn = (m, y, B, U, M, _) => {
    if (M || _ || m.blob || m.droplet && m.droplet.r > 0 || m.droplets?.length) return null;
    const q = m.unit, Q = Math.max(m.hx / q, 0.5), nt = Math.max(m.hy / q, 0.5);
    let I = Q, lt = nt, bt = nt;
    if (m.shadow * m.strength > 0) {
      const Ae = m.shadowSoftness, Ue = m.shadowOffset;
      if (!(Ae > 0) || !Number.isFinite(Ue)) return null;
      I = Q + 1.5 * Ae, lt = nt + Math.max(0, Ae - Ue, 1.5 * Ae - 1.6 * Ue), bt = nt + Math.max(0, Ae + Ue, 1.5 * Ae + 1.6 * Ue);
    }
    const rt = q * y, Mt = (m.cx + m.bodyX) / q, Nt = m.cy / q, Se = Math.max(0, Math.floor((Mt - I) * rt) - De.pad), St = Math.min(B, Math.ceil((Mt + I) * rt) + De.pad), Be = Math.max(0, Math.floor((Nt - lt) * rt) - De.pad), se = Math.min(U, Math.ceil((Nt + bt) * rt) + De.pad);
    return St > Se && se > Be && (St - Se) * (se - Be) < De.most * B * U ? { x: Se, y: Be, w: St - Se, h: se - Be } : null;
  }, pn = (m, y, B, U) => {
    const M = U !== void 0 ? U : m.lens(y);
    let _ = Kt.get(m);
    if (_ || Kt.set(m, _ = { sent: [], box: "" }), !M || M.width < 2 || M.height < 2) {
      m.ctx.clearRect(0, 0, m.canvas.width, m.canvas.height), _.sent.length = 0;
      return;
    }
    const q = `${M.left}|${M.top}|${M.width}|${M.height}`;
    if (q !== _.box) {
      _.box = q;
      const it = m.canvas.style;
      it.left = `${M.left}px`, it.top = `${M.top}px`, it.width = `${M.width}px`, it.height = `${M.height}px`;
    }
    const Q = Math.min(window.devicePixelRatio || 1, 2), nt = Math.max(2, Math.round(M.width * Q)), I = Math.max(2, Math.round(M.height * Q));
    (m.canvas.width !== nt || m.canvas.height !== I) && (m.canvas.width = nt, m.canvas.height = I, _.sent.length = 0);
    const lt = M.unit, bt = M.refraction;
    let rt = !0, Mt, Nt;
    const Se = !!bt && bt.paint.length > 1, St = st(M, Q), Be = bt?.part ? Je(m, M, Q, nt, I, St) : null;
    if (bt) {
      Mt = Z.get(m), Mt || Z.set(m, Mt = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const it = performance.now(), Ce = Mt.w === nt && Mt.h === I && Mt.skip === St, ve = Fe(Mt.held, Be);
      if (rt = !B && Ce && ve && it - Mt.at < dt, !rt) {
        const ye = St ? Math.max(2, Math.ceil(nt / 2 ** St)) : nt, Yn = St ? Math.max(2, Math.ceil(I / 2 ** St)) : I, Te = G(ye, Yn, Se ? nt : 0, Se ? I : 0);
        Te.back.ctx.setTransform(1, 0, 0, 1, 0, 0), Te.back.ctx.clearRect(0, 0, ye, Yn), St ? Te.back.ctx.setTransform(ye / M.width, 0, 0, Yn / M.height, 0, 0) : Te.back.ctx.setTransform(Q, 0, 0, Q, 0, 0), Se && Te.front && (Te.front.ctx.setTransform(1, 0, 0, 1, 0, 0), Te.front.ctx.clearRect(0, 0, nt, I), Te.front.ctx.setTransform(Q, 0, 0, Q, 0, 0)), rt = bt.paint(Te.back.ctx, (Te.front ?? H).ctx) === !1 && Ce && ve, rt || (Nt = Te, Mt.w = nt, Mt.h = I, Mt.skip = St, Mt.at = it);
      }
    }
    _e.length = E.length = J.length = 0;
    const se = bt ? Dt((1 - bt.frost) / 0.4) : 0, Ae = M.strength * Math.max(0, M.tune?.mirror ?? 1) * se, Ue = Ae > 1e-3 ? M.reflection : void 0;
    if (y && M.reflection && !Ue) {
      const it = ft.get(m);
      it && (it.due = !0);
    }
    let jt;
    if (Ue) {
      let it = ft.get(m);
      it || ft.set(m, it = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Ce = it, ve = Dt(Ue.height * ie.reach, ie.reachMin, Math.max(ie.reachMin, ie.reachMax)), ye = Math.max(2, Math.ceil((M.width + 2 * ve) * Lt)), Yn = Math.max(2, Math.ceil((M.height + 2 * ve) * Lt)), Te = performance.now();
      if ((y || Ue.live && B || it.w !== ye || it.h !== Yn || it.reach !== ve) && (it.due = !0), it.due && it.w && $ && !Ue.live && Te - it.at < Zt)
        it.busy = !0;
      else if (it.due && it.w && Te - it.at < Pt)
        it.timer || (it.timer = window.setTimeout(
          () => {
            Ce.timer = 0, ft.get(m) === Ce && (m.repaint = !0, Wt());
          },
          Pt - (Te - it.at)
        ));
      else if (it.due) {
        it.due = !1, (ut.canvas.width !== ye || ut.canvas.height !== Yn) && (ut.canvas.width = ye, ut.canvas.height = Yn);
        const zl = ut.ctx;
        zl.setTransform(1, 0, 0, 1, 0, 0), zl.clearRect(0, 0, ye, Yn), zl.setTransform(Lt, 0, 0, Lt, ve * Lt, ve * Lt), Ue.paint(zl, ve), jt = it, it.w = ye, it.h = Yn, it.at = Te, it.left = M.left, it.top = M.top, it.reach = ve, ct.push(it), rt = !1;
      }
      L("uAroundBox", (it.left - M.left - it.reach) / lt, (it.top - M.top - it.reach) / lt, it.w / Lt / lt, it.h / Lt / lt), L("uAroundScale", Lt * lt), L("uReach", ve / lt);
    } else
      L("uAroundBox", 0, 0, 1, 1), L("uAroundScale", 1), L("uReach", 0);
    L("uTextured", bt ? 1 : 0), L("uRefract", bt?.refract ?? 0), L("uMag", bt?.magnify ?? 0), L("uDisp", bt?.dispersion ?? 0), L("uBlurCenter", bt?.blurCenter ?? 0), L("uBlurEdge", bt?.blurEdge ?? 0), L("uBlurShift", Math.log2(Math.max(lt * Q / 2.27, 1e-3))), L("uFrost", bt?.frost ?? 0), L("uBackSkip", St), L("uFrostBlur", Math.max(0, bt?.blur ?? 0) / lt), L("uFrostMix", Dt(bt?.blurMix ?? 1));
    const Ee = Math.max(0, bt?.radial ?? 0);
    L("uRadial", Ee * window.innerWidth / lt, Ee * window.innerHeight / lt);
    const Tt = bt?.bezel && bt.bezel.depth > 0 ? bt.bezel : void 0;
    L("uBezel", Tt ? Tt.depth / lt : 0, Tt ? Tt.bend / lt : 0, Tt ? Dt(Tt.zoom ?? 1, 0.25, 8) : 1, Tt ? Math.max(0, Tt.split ?? 0) : 0), L("uBezelShine", Tt ? Dt(Tt.shine ?? 0) : 0), L("uCssPx", 1 / lt), L("uSize", nt, I), L("uUnit", lt * Q), L("uDevicePx", 1 / (lt * Q)), L("uCenter", M.cx / lt, M.cy / lt), L("uHalf", Math.max(M.hx / lt, 0.5), Math.max(M.hy / lt, 0.5));
    const Ot = Math.max(0, Math.min(M.radius, M.hx - 0.5, M.hy - 0.5) / lt);
    L("uRadius", Ot);
    const $e = bt ? Tt ? Tt.depth / lt : M.band ?? 0 : 0;
    L("uBand", $e);
    const xe = (it) => Math.min(Math.max(it, $e), Math.max(0, (Math.min(M.hx, M.hy) - 0.5) / lt));
    L("uFieldRadius", xe(Ot));
    const [Qe, zt, re, He] = M.corners ? M.corners.map((it) => Math.max(0, Math.min(it, M.hx - 0.5, M.hy - 0.5) / lt)) : [Ot, Ot, Ot, Ot];
    L("uCorners", Qe, zt, re, He), L("uFieldCorners", xe(Qe), xe(zt), xe(re), xe(He)), L("uBodyX", M.bodyX / lt), L("uDrop", (M.droplet?.x ?? 0) / lt, (M.droplet?.r ?? 0) / lt, (M.droplet?.k ?? 0) / lt);
    const Ut = M.droplets, Ne = Ut ? Math.min(Ig.length, Ut.length) : 0;
    L("uDropCount", Ne);
    for (let it = 0; it < Ne; it++) L(Ig[it], Ut[it].x / lt, Ut[it].y / lt, Ut[it].r / lt, Ut[it].k / lt);
    const qt = M.blob;
    L("uBlob", (qt?.x ?? 0) / lt, (qt?.y ?? 0) / lt, (qt?.hx ?? 0) / lt, (qt?.hy ?? 0) / lt), L("uBlobShape", (qt?.r ?? 0) / lt, (qt?.k ?? 0) / lt), L("uBlobNeck", (qt?.neck?.x ?? 0) / lt, (qt?.neck?.w ?? 0) / lt), L("uBlobFade", qt?.fade?.amount ?? 0, qt?.fade?.reach ?? 0.5);
    const ge = qt?.material;
    L("uBlobMat", Dt(ge?.frost ?? 0), Math.max(0, ge?.blur ?? 0) / lt, Math.max(0.05, ge?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, ge?.bendDepth ?? 1)), L("uBlobLine", Math.max(0, ge?.borderWidth ?? 0) / lt, Dt(ge?.borderAlpha ?? 0), ge ? 1 : 0, Dt(ge?.borderShade ?? 1));
    const ee = ge?.color ?? M.color;
    L("uBlobLook", ee[0], ee[1], ee[2], Math.max(0, ge?.saturation ?? M.tune?.saturation ?? 1)), L("uBevel", Math.max(M.bevel, 2));
    const le = M.tune ?? {};
    L("uRim", 0.55 * M.strength * (le.rim ?? 1)), L("uCaustic", 0.08 * M.strength * (le.caustic ?? 1)), L("uInner", 0.1 * M.strength * (le.inner ?? 1)), L("uTopRefl", 0.3 * M.strength * (le.reflection ?? 1)), L("uTopBase", 0.02 * M.strength * (le.reflection ?? 1)), L("uRimWidth", Math.max(0.05, le.rimWidth ?? 1)), L("uFresnel", 0.02 * (le.fresnel ?? 1));
    const Re = M.reflection ? Dt(M.reflection.height * ie.reach, ie.reachMin, Math.max(ie.reachMin, ie.reachMax)) : 0, sl = Math.max(0.01, ie.depth) * Math.max(1, Math.min(M.hx, M.hy, Re || 1 / 0)) / lt;
    L("uMirror", Dt(ie.line) * Ae, ie.band * Ae, sl, Dt(ie.dim)), L("uSoft", Math.max(0, ie.soft) * Re / lt);
    const _n = Math.max(ie.near + ie.mid + ie.far, 1e-3);
    L("uSeen", ie.near / _n, ie.mid / _n, ie.far / _n, Math.max(0, ie.gain)), L("uBounce", Math.max(0, ie.bounce), Dt(ie.tint) * se), L("uFall", Math.max(0.05, ie.fall)), L("uUnder", Math.max(0, ie.under), Math.max(ie.under + 1e-3, ie.underFull)), L("uBendCurve", Math.max(0.05, le.bendCurve ?? 1.6)), L("uEdgeBand", 0.35 * Math.max(0.05, le.bendDepth ?? 1)), L("uSaturation", Math.max(0, le.saturation ?? 1)), L("uFrostEdge", Math.max(0.05, le.frostEdge ?? 1)), L("uShadow", M.shadow * M.strength), L("uShadowSoft", M.shadowSoftness), L("uShadowOffset", M.shadowOffset), L("uShadowFlush", M.shadowFlush ? 1 : 0), L("uSurface", ...M.surface), L("uColor", ...M.color), L("uEdgeClear", M.edgeClear), L("uBorder", ...M.border ?? M.color);
    const za = M.outline && M.outline.alpha > 0 ? Math.max(0, M.outline.width) : 0;
    L("uBorderWidth", M.border ? (Math.max(0, M.borderWidth ?? 1) + za) / lt : 0), L("uOutline", ...M.outline?.color ?? M.color, za ? Dt(M.outline.alpha) : 0), L("uOutlineWidth", za / lt), L("uBorderAlpha", Dt(M.borderAlpha ?? 1));
    const { aim: Xa, mix: Aa } = be(M);
    L("uLightDir", Math.cos(Xa), Math.sin(Xa)), L("uLightMix", Aa);
    const Dn = M.glow ?? ha(m);
    L("uGlow", (Dn?.x ?? 0) / lt, (Dn?.y ?? 0) / lt, (Dn?.r ?? 0) / lt, Math.max(0, Dn?.amount ?? 0)), L("uGlowHalo", Dn?.halo ? Dn.halo.around === "blob" && qt ? 2 : 1 : 0, Dt(Dn?.halo?.amount ?? 0)), L("uGlowBlob", Dt(Dn?.blob ?? 1));
    let ue = te.get(m);
    const ta = M.lightOf && M.lightOf !== m ? te.get(M.lightOf) : void 0;
    if (ta)
      ue = { ...ta, x: ta.x + ta.sx - ta.bodyX - M.screenX, y: ta.y + ta.sy - M.screenY };
    else if (M.pointerLight !== !1) {
      if (!ue) {
        const Ce = Pe(m);
        ue = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Ce && getComputedStyle(Ce).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, te.set(m, ue);
      }
      ue.sx = M.screenX + M.bodyX, ue.sy = M.screenY, ue.hx = M.hx, ue.hy = M.hy, ue.bodyX = M.bodyX, ue.blob = qt ? { x: qt.x, y: qt.y, hx: qt.hx, hy: qt.hy } : null;
      const it = ue.press || Gt.id !== -1 && $n(m, ue) && el(m);
      it !== ue.press && (Nn = !0, it && (ue.x = Gt.x - M.screenX, ue.y = Gt.y - M.screenY, ue.onBlob = Oa(ue) && (Math.abs(Gt.x - ue.sx) > ue.hx || Math.abs(Gt.y - ue.sy) > ue.hy))), ue.press = it;
    }
    const ga = ue ? cn(ue, M) : null;
    ga ? L("uLight", ga[0] / lt, ga[1] / lt, ga[2] / lt, ga[3]) : L("uLight", 0, 0, 1, 0);
    const ea = m.button === !0 && nu.on ? Ge.get(m) : void 0, cl = ea ? Math.min(rn, ea.length / Cn) : 0;
    L("uNearCount", cl), cl && L("uNearFade", Math.max(0.01, nu.lightFade));
    for (let it = 0; it < cl; it++) {
      const Ce = iu[it];
      for (let ve = 0; ve < Ce.length; ve++) {
        const ye = it * Cn + ve * 4;
        L(Ce[ve], ea[ye], ea[ye + 1], ea[ye + 2], ea[ye + 3]);
      }
      L(ou[it], ea[it * Cn + Cn - 2], ea[it * Cn + Cn - 1]);
    }
    if (rt && _.sent.length === _e.length && _e.every((it, Ce) => it === _.sent[Ce])) return;
    _.sent = _e.slice(), (u.width < nt || u.height < I) && (u.width = Math.max(u.width, nt), u.height = Math.max(u.height, I)), o.viewport(0, 0, nt, I), o.activeTexture(o.TEXTURE0), Mt && Nt ? Mt.held = v(Mt.back, Nt.back.canvas, !0, Be) : o.bindTexture(o.TEXTURE_2D, Mt?.back.tex ?? pt.back), o.activeTexture(o.TEXTURE1), Mt && Nt?.front && Se ? v(Mt.front, Nt.front.canvas, !1) : o.bindTexture(o.TEXTURE_2D, Se && Mt?.front.tex || pt.front), o.activeTexture(o.TEXTURE2), jt ? v(jt.pic, ut.canvas, !0) : o.bindTexture(o.TEXTURE_2D, Ue && ft.get(m)?.pic.tex || pt.back), _t();
    const Le = bt && !qt?.material ? Math.max(0, bt.blur ?? 0) * Math.min(1, Math.max(0.05, le.frostEdge ?? 1)) * Q : 0, ae = Le >= F.sigma && 4 * M.hx * M.hy * Q * Q >= F.area ? Math.min(F.most, Math.floor(Le / F.texel)) : 0, Na = ae >= 2 ? Math.ceil(nt / ae) + 1 : 0, Ra = ae >= 2 ? Math.ceil(I / ae) + 1 : 0;
    if (ae >= 2 && Vt(Na, Ra)) {
      const it = 1 / (ae * xt.w), Ce = 1 / (ae * xt.h);
      o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, pt.front), o.bindFramebuffer(o.FRAMEBUFFER, xt.fbo), o.invalidateFramebuffer(o.FRAMEBUFFER, [o.COLOR_ATTACHMENT0]), o.viewport(0, 0, Na, Ra), o.uniform4f(W, 1, ae, it, Ce), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, nt, I), o.bindTexture(o.TEXTURE_2D, xt.tex), o.uniform4f(W, 2, ae, it, Ce), et = 2;
    } else et && (o.uniform4f(W, 0, 1, 0, 0), et = 0);
    const qe = tn(M, Q, nt, I, cl, !!Dn?.halo);
    qe && (o.enable(o.SCISSOR_TEST), o.scissor(qe.x, I - qe.y - qe.h, qe.w, qe.h)), o.drawArrays(o.TRIANGLES, 0, 3), m.ctx.clearRect(0, 0, nt, I), qe ? (o.disable(o.SCISSOR_TEST), m.ctx.drawImage(u, qe.x, u.height - I + qe.y, qe.w, qe.h, qe.x, qe.y, qe.w, qe.h)) : m.ctx.drawImage(u, 0, u.height - I, nt, I, 0, 0, nt, I), m.drawn?.();
  }, fn = /* @__PURE__ */ new Set(), Ln = (m) => {
    let y = !1;
    for (const B of [...fn])
      B(m) ? y = !0 : fn.delete(B);
    return y;
  };
  let We = !1, ma = 0;
  const qn = (m) => {
    const y = ma ? Math.min((m - ma) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    ma = m, We = Ln(y), We ? requestAnimationFrame(qn) : ma = 0;
  }, qa = () => {
    We || !fn.size || (We = !0, requestAnimationFrame(qn));
  };
  let en = 0, Ve = 0;
  const ul = (m) => {
    if (en = 0, wt) return;
    const y = Ve ? Math.min((m - Ve) / 1e3, 1 / 30) : 1 / 60;
    Ve = m;
    const B = ht.matches, U = At.active && !B ? 1 : 0, M = At.mix;
    At.mix += (U - At.mix) * Math.min(1, y * 6), Math.abs(At.mix - U) < 2e-3 && (At.mix = U);
    const _ = At.moved || At.mix !== M;
    At.moved = !1;
    let q = At.mix !== U;
    $ = V || q, Ln(y) && (q = $ = !0);
    const Q = [];
    let nt = In;
    In = !1;
    for (const I of Bt) {
      const lt = I.step(y, B), bt = uu(I, y, B), rt = lt || bt, Mt = ra(I, y, B), Nt = Hn(I, y, B), Se = Mt || Nt;
      (rt || Se) && (q = $ = !0);
      const St = I.button === !0;
      if (St && I.visible !== El.has(I) && (nt = !0), !I.visible) continue;
      const Be = I.repaint === !0;
      if (rt || Se || I.dirty || Be || _) {
        const se = I.dirty;
        I.dirty = !1, I.repaint = !1, St ? Q.push({ v: I, refresh: se, repaint: rt || se || Be }) : pn(I, se, rt || se || Be);
      }
    }
    if (Q.length || nt) {
      const I = /* @__PURE__ */ new Map();
      for (const rt of Q) I.set(rt.v, rt.v.lens(rt.refresh));
      const { changed: lt, regrouped: bt } = Ct(I);
      for (const rt of Q) pn(rt.v, rt.refresh, rt.repaint || bt.has(rt.v), I.get(rt.v));
      for (const rt of lt) rt.visible && !Q.some((Mt) => Mt.v === rt) && pn(rt, !1, bt.has(rt), I.get(rt));
    }
    if (Nn && (q = !0), Nn = !1, q) for (const I of ct) I.busy = !0;
    if (ct.length = 0, V = q, q) Wt();
    else {
      en || (Ve = 0);
      let I = !1;
      for (const [lt, bt] of ft)
        bt.busy && (bt.busy = !1, bt.due = !0, bt.at = 0, lt.repaint = !0, I = !0);
      I && Wt();
    }
  }, Wt = () => {
    !en && !wt && (en = requestAnimationFrame(ul));
  }, je = () => {
    for (const m of Bt) m.dirty = !0;
    Wt();
  };
  window.addEventListener(
    "pointermove",
    (m) => {
      m.pointerType === "mouse" && (At.x = m.clientX, At.y = m.clientY, At.active = !0, At.moved = !0, Wt());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    At.active = !1, At.moved = !0, Wt();
  }), window.addEventListener(
    "pointerdown",
    (m) => {
      if (m.button !== 0 || ht.matches || !(m.target instanceof Node) || Uf.has(m)) return;
      let y = null, B = null;
      for (const _ of Bt) {
        const q = Pe(_);
        if (!(_.pull !== !0 || !q || !q.contains(m.target) || q.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (Rn.get(_)?.by) return;
          (!B || B.contains(q)) && (y = _, B = q);
        }
      }
      if (!y || !B) return;
      const U = nl(y);
      if (!U.moved) {
        const _ = getComputedStyle(B).translate;
        U.own = !_ || _ === "none" ? null : _.split(" ");
      }
      const M = al(B, U);
      U.by = { id: m.pointerId, x: m.clientX, y: m.clientY, nowX: m.clientX, nowY: m.clientY, cx: M.x, cy: M.y, lastX: M.x, lastY: M.y, size: Math.max(B.offsetWidth, B.offsetHeight) }, U.driftX = U.driftY = 0, y.held = !0, Wt();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (m) => {
      for (const y of Rn.values())
        y.by?.id === m.pointerId && (y.by.nowX = m.clientX, y.by.nowY = m.clientY, Wt());
    },
    { passive: !0, capture: !0 }
  );
  const Tl = (m) => {
    for (const [y, B] of Rn)
      B.by?.id === m.pointerId && (ll(y, B), Wt());
  };
  window.addEventListener("pointerup", Tl, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Tl, { passive: !0, capture: !0 });
  const Ya = () => {
    At.moved = !0, Wt();
  };
  window.addEventListener(
    "pointermove",
    (m) => {
      m.pointerId === Gt.id && (Gt.x = m.clientX, Gt.y = m.clientY, Gt.over = m.target, Ya());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (m) => {
      m.button !== 0 || Uf.has(m) || (Gt.x = m.clientX, Gt.y = m.clientY, Gt.over = m.target, Gt.id = m.pointerId, Ya());
    },
    { passive: !0, capture: !0 }
  );
  const Ol = (m) => {
    if (m.pointerId === Gt.id) {
      Gt.id = -1;
      for (const y of te.values()) y.press = !1;
      Ya();
    }
  };
  window.addEventListener("pointerup", Ol, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ol, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (m) => {
      if (m.button !== 0 || Uf.has(m) || !(m.target instanceof Node)) return;
      const y = m.target instanceof Element ? m.target.closest(fa) : null, B = y && !y.matches('[data-disabled], [aria-disabled="true"]') ? y : null;
      let U = null, M = null;
      for (const q of Bt) {
        const Q = Pe(q);
        !Q || Q.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (q.button === !0 ? !(q.pressArea ?? Q).contains(m.target) : !B || q.choices === !1 || !q.visible || !Q.contains(B)) || (!M || M.contains(Q)) && (U = q, M = Q);
      }
      const _ = U && da(U, m.clientX, m.clientY, U.button === !0 ? void 0 : B ?? void 0);
      _ && (_.by = m.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const il = (m) => {
    for (const y of mn.values())
      y.by === m.pointerId && (y.by = -1, Wt());
  };
  window.addEventListener("pointerup", il, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", il, { passive: !0, capture: !0 });
  const ol = (m) => {
    if (m.key !== " " && m.key !== "Enter") return;
    const y = m.type === "keydown";
    if (y && m.repeat) return;
    if (!y) {
      for (const Q of mn.values()) Q.key = !1;
      return Wt();
    }
    const B = document.activeElement;
    if (!B) return;
    const U = B.closest(fa), M = U && !U.matches('[data-disabled], [aria-disabled="true"]') ? U : null;
    let _ = null, q = null;
    for (const Q of Bt) {
      const nt = Pe(Q);
      if (!(!nt || nt.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (Q.button === !0) {
          if (!B.contains(Q.canvas)) continue;
          const I = da(Q);
          I && (I.key = !0);
        } else M && Q.choices !== !1 && Q.visible && nt.contains(M) && (!q || q.contains(nt)) && (_ = Q, q = nt);
    }
    if (_ && M) {
      const Q = M.getBoundingClientRect(), nt = da(_, Q.left + Q.width / 2, Q.top + Q.height / 2, M);
      nt && (nt.key = !0);
    }
    Wt();
  };
  window.addEventListener("keydown", ol, !0), window.addEventListener("keyup", ol, !0), window.addEventListener(
    "focusout",
    () => {
      for (const m of mn.values()) m.key = !1;
      Wt();
    },
    !0
  );
  const wn = (m) => {
    if (m.key !== " " && m.key !== "Enter") return;
    const y = m.type === "keydown";
    if (y && m.repeat) return;
    const B = document.activeElement;
    for (const [U, M] of te) {
      const _ = y && !M.free && !!B && B.contains(U.canvas);
      _ && !M.key && !M.press && (M.x = M.bodyX, M.y = 0), M.key = _;
    }
    Wt();
  };
  return window.addEventListener("keydown", wn, !0), window.addEventListener("keyup", wn, !0), window.addEventListener(
    "focusout",
    () => {
      for (const m of te.values()) m.key = !1;
      Wt();
    },
    !0
  ), new MutationObserver(je).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(je).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", je), window.addEventListener("resize", je, { passive: !0 }), u.addEventListener("webglcontextlost", () => {
    wt = !0;
    for (const m of Bt)
      m.lost(), m.ctx.clearRect(0, 0, m.canvas.width, m.canvas.height);
    for (const [m, y] of Rn) {
      const B = Pe(m);
      m.held = !1, B && y.moved && (B.style.translate = ""), B && y.scaled && (B.style.scale = "");
    }
    Rn.clear(), qa(), Ks = void 0;
  }), {
    add: (m) => {
      Bt.add(m), In = !0, Wt();
    },
    remove: (m) => {
      Bt.delete(m), te.delete(m), mn.delete(m), m.button === !0 && (In = !0, Wt()), Ge.delete(m), El.delete(m), m.near = void 0;
      const y = Rn.get(m);
      if (y) {
        Rn.delete(m), m.held = !1;
        const M = Pe(m);
        M && y.moved && (M.style.translate = ""), M && y.scaled && (M.style.scale = "");
      }
      const B = ft.get(m);
      B && (ft.delete(m), clearTimeout(B.timer), o.deleteTexture(B.pic.tex));
      const U = Z.get(m);
      U && (Z.delete(m), o.deleteTexture(U.back.tex), o.deleteTexture(U.front.tex));
    },
    wake: Wt,
    light: (m, y) => {
      m.button === !0 || y?.press ? da(m, void 0, void 0, void 0, y?.on, y?.press === !0 && m.button !== !0) : da(m, void 0, void 0, y?.on ?? Pe(m) ?? void 0);
    },
    lit: (m) => (mn.get(m)?.glow.x ?? 0) > 4e-3 || (te.get(m)?.glow.x ?? 0) > 4e-3,
    drive: (m) => (fn.add(m), wt ? qa() : Wt(), () => {
      fn.delete(m);
    }),
    resolveColor: me
  };
}
let Ks;
function TS() {
  return typeof window > "u" ? null : (Ks === void 0 && (Ks = ES()), Ks);
}
const Pg = 1.08, OS = 1.04, tv = 0.08, zS = 6, AS = 0.25, ev = /* @__PURE__ */ new WeakMap(), nv = 0.16, av = 0.15, Gs = { x: 24, y: 20 }, oo = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, Js = { after: 120, apart: 50 };
let lv = 0, Wv = 0;
function NS(u, o) {
  const r = () => {
    const s = Math.max(lv, Wv + Js.after) - performance.now();
    if (s > 0) return u(window.setTimeout(r, s));
    lv = performance.now() + Js.apart, u(0), o();
  };
  u(window.setTimeout(r, Js.after));
}
const Hf = 24, Lf = 128, RS = `
${pS}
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
function Ff(u, o) {
  if (Object.is(u, o)) return !0;
  if (Array.isArray(u) && Array.isArray(o)) return u.length === o.length && u.every((f, h) => Ff(f, o[h]));
  if (!vt.isValidElement(u) || !vt.isValidElement(o) || u.type !== o.type || u.key !== o.key) return !1;
  const r = u.props, s = o.props;
  for (const f of /* @__PURE__ */ new Set([...Object.keys(r), ...Object.keys(s)])) {
    const h = r[f], g = s[f];
    if (f === "children") {
      if (!Ff(h, g)) return !1;
    } else if ((f === "icon" || (h === null || typeof h != "object") && typeof h != "function" || (g === null || typeof g != "object") && typeof g != "function") && !Object.is(h, g) && !(typeof h == "function" && typeof g == "function"))
      return !1;
  }
  return !0;
}
function Fs({ children: u }) {
  const [o, r] = vt.useState({ look: u, turn: 0 }), s = Array.isArray(u);
  if (!s && !Ff(o.look, u) && r({ look: u, turn: o.turn + 1 }), s) return /* @__PURE__ */ kt.jsx(kt.Fragment, { children: u.map((f, h) => /* @__PURE__ */ kt.jsx(Fs, { children: f }, h)) });
  if (o.turn === 0 || u === null || u === void 0 || typeof u == "boolean") return /* @__PURE__ */ kt.jsx(kt.Fragment, { children: u });
  if (typeof u == "string" || typeof u == "number") {
    const f = String(u);
    return /* @__PURE__ */ kt.jsxs(kt.Fragment, { children: [
      /* @__PURE__ */ kt.jsx("span", { "aria-hidden": !0, children: Array.from(f, (h, g) => /* @__PURE__ */ kt.jsx("span", { "data-glass-letter": "", style: { "--glass-c": g }, children: h }, g)) }, o.turn),
      /* @__PURE__ */ kt.jsx("span", { className: "sr-only", children: f })
    ] });
  }
  return /* @__PURE__ */ kt.jsx("span", { "data-glass-in": "", style: { display: "inline-flex" }, children: u }, o.turn);
}
function CS() {
  return /* @__PURE__ */ kt.jsx("style", { href: "liquid-glass", precedence: "default", children: RS });
}
function _S({
  material: u = "clear",
  droplet: o = "none",
  tint: r = 0.6,
  blur: s = 0,
  backdrop: f,
  live: h = !1,
  slack: g = 0,
  except: b,
  trigger: T,
  disabled: w = !1,
  swell: S = !0,
  pulse: v,
  pulseHold: x,
  pull: H = !0,
  restHeight: X,
  optics: Y
}) {
  const K = vt.useRef(null), P = vt.useRef(o);
  P.current = o;
  const G = Math.max(0, typeof g == "number" ? g : g.x ?? 0), at = Math.max(0, typeof g == "number" ? g : g.y ?? 0), st = typeof g == "object" && !!g.fixedWidth, Z = vt.useRef({ tint: r, blur: s, optics: Y, restHeight: X });
  Z.current = { tint: r, blur: s, optics: Y, restHeight: X };
  const ut = vt.useRef(null);
  vt.useEffect(() => ut.current?.(), [o, r, s, Y, X]);
  const ct = vt.useRef(null), ft = vt.useRef(x);
  ft.current = x;
  const Lt = vt.useRef(null), Pt = vt.useRef(o);
  vt.useEffect(() => {
    const $ = Pt.current;
    Pt.current = o, $ !== o && $ !== "none" && o !== "none" && Lt.current?.();
  }, [o]);
  const Zt = vt.useRef(v);
  return vt.useEffect(() => {
    Object.is(Zt.current, v) || (Zt.current = v, ct.current?.());
  }, [v]), vt.useEffect(() => {
    const $ = K.current, V = $?.parentElement, pt = $?.getContext("2d"), dt = w ? null : TS();
    if (!$ || !V || !pt || !dt) return;
    const F = u === "clear";
    let W = 0, et = 0, xt = !1, Vt = null, on = null, sn = [1, 1, 1], _e = [
      [1, 1, 1],
      [1, 1, 1]
    ], E = null, J = 1, L = null, yt = !1, _t = 1, Kt = !1, Bt = !1, ht = !1, wt = !1, hn = !1;
    const tt = {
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
    }, Vn = { x: 0, v: 0 }, Me = { x: 0, v: 0 }, me = { x: 0, v: 0 }, At = { x: 1, v: 0 }, Gt = { x: 0, v: 0 };
    let te = [];
    const Nn = [], Pe = (Ct, yn, Je, Fe) => {
      const De = `${yn.toFixed(1)}|${Je.toFixed(3)}|${Fe.toFixed(3)}`;
      if (Nn[Ct] === De) return;
      Nn[Ct] = De;
      const tn = te[Ct].el.style;
      tn.setProperty("--glass-drop-x", `${yn.toFixed(1)}px`), tn.setProperty("--glass-drop-size", Je.toFixed(3)), tn.setProperty("--glass-drop-out", Fe.toFixed(3));
    };
    let Oa = 0, $n = 0;
    const el = [];
    let ra = 0, fa = 0, mn = 0, gn = !1;
    const da = () => {
      gn = !1, wt ? (Me.v += Gs.x, me.v += Gs.y) : mn = nv;
    };
    let Hn = 0, ha = 0, Rn = "", nl = "", al = "";
    const ll = (Ct) => {
      Rn !== Ct && (Rn = Ct, Ct ? V.style.setProperty("--glass-bend", Ct) : V.style.removeProperty("--glass-bend"));
    }, uu = () => 1 + 2 * zS / Math.max(W, 1), be = {
      canvas: $,
      ctx: pt,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: S,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: H && S,
      grow: 1,
      step: (Ct, yn) => {
        if (yn) {
          Vn.x = Me.x = me.x = Vn.v = Me.v = me.v = 0, Gt.x = xt && P.current === "apart" ? 1 : 0, Gt.v = 0;
          for (const Wt of el)
            Wt.x = Gt.x, Wt.v = 0;
          return ra = Gt.x ? 0 : 1, ha = wt ? 1 : 0, fa = mn = Hn = 0, gn = !1, ll(""), At.x = 1, be.grow = 1, _t !== 1 && (be.dirty = !0), _t = 1, !1;
        }
        const Je = fa > 0;
        fa = Math.max(0, fa - Ct);
        const Fe = mn > 0;
        mn = Math.max(0, mn - Ct);
        const De = wt || Je || Fe ? 1 : 0, tn = ht || S && be.held === !0 || Je, pn = tn ? Math.min(Pg, uu()) : De ? Math.min(OS, uu()) : 1, fn = La(Vn, tn ? 1 : 0, Ia.press, Ct), Ln = La(Me, De, Ia.hoverX, Ct), We = La(me, De, Ia.hoverY, Ct), ma = La(At, pn, Ia.press, Ct), qn = P.current === "apart" && be.visible && !ht, qa = te.length > 0;
        let en = xt ? La(Gt, qn ? 1 : 0, qa ? qn ? Ia.budBody : Ia.budIn : qn ? Ia.dropletOut : Ia.dropletIn, Ct) : !1;
        $n = qa && qn ? $n + Ct : 0;
        for (let Wt = 0; Wt < te.length; Wt++) {
          const je = qn && $n >= Pa.wait + (Wt ? Pa.lead + (Wt - 1) * Pa.stagger : 0);
          (La(el[Wt] ??= { x: 0, v: 0 }, je ? 1 : 0, je ? Ia.budOut : Ia.budIn, Ct) || qn && !je) && (en = !0);
        }
        ra = Dt(ra + (qn ? -1 : 1) * Ct * 12), gn && (qn || Gt.x < av) && da(), Hn = Dt(Hn + ((Je ? 1 : 0) - Hn) * Math.min(1, Ct * (Je ? oo.in : oo.out))), !Je && Hn < 4e-3 && (Hn = 0), ha = Dt(ha + (De - ha) * Math.min(1, Ct * (De > ha ? oo.even : oo.back)));
        const Ve = Hn * oo.amount * 2 * tv;
        ll(Hn ? `${(1 + Ve * (Me.x - ha) * et / Math.max(W, 1)).toFixed(4)} ${(1 + Ve * (me.x - ha)).toFixed(4)}` : ""), be.grow = At.x;
        const ul = 1 - _t > 4e-3;
        return _t = ul ? _t + (1 - _t) * Math.min(1, Ct * 14) : 1, fn || Ln || We || ma || en || Je || Fe || gn || Hn > 0 || ul || F && h && be.visible;
      },
      lens: (Ct) => {
        if (Ct) {
          W = V.offsetWidth, et = V.offsetHeight;
          const jt = getComputedStyle(V), Ee = (zt) => zt.endsWith("%") ? Math.min(W, et) * parseFloat(zt) / 100 : parseFloat(zt) || 0, Tt = Ee(jt.borderTopLeftRadius);
          Vt = Tt >= Math.min(W, et) / 2 - 0.5 ? null : Tt;
          const Ot = [Tt, Ee(jt.borderTopRightRadius), Ee(jt.borderBottomRightRadius), Ee(jt.borderBottomLeftRadius)];
          on = Vt !== null && Ot.some((zt) => Math.abs(zt - Tt) > 0.01) ? Ot : null;
          const $e = xt, xe = P.current === "none" ? [] : [...V.children].filter((zt) => zt.hasAttribute("data-glass-drop"));
          xt = xe.length > 0, te = xe.length > 1 ? xe.map((zt) => ({ x: zt.offsetLeft + V.clientLeft + zt.offsetWidth / 2 - W / 2, y: zt.offsetTop + V.clientTop + zt.offsetHeight / 2 - et / 2, r: zt.offsetWidth / 2, el: zt })).sort((zt, re) => zt.x - re.x).slice(0, 4) : [], Nn.length = 0, Oa = te.length ? Math.max(0, W / 2 - (te[0].x - te[0].r - Math.max(0, te[1].x - te[1].r - te[0].x - te[0].r))) : 0, xt !== $e && dt.wake();
          const Qe = dt.resolveColor(xS(V.parentElement));
          if (sn = [Qe[0], Qe[1], Qe[2]], F) {
            const zt = Z.current.optics, re = 0.2126 * sn[0] + 0.7152 * sn[1] + 0.0722 * sn[2], He = zt?.tintColor || getComputedStyle(V).getPropertyValue("--glass-tint").trim() || (re > 0.5 ? "" : zt?.dark?.tintColor ?? ""), Ut = He ? dt.resolveColor(He) : null, Ne = Ut ? [Ut[0], Ut[1], Ut[2]] : re > 0.5 ? [1, 1, 1] : [0, 0, 0], qt = 0.2126 * Ne[0] + 0.7152 * Ne[1] + 0.0722 * Ne[2] > 0.5 ? "light" : "dark";
            V.dataset.glassTone !== qt && (V.dataset.glassTone = qt), yt = qt === "dark", _e = [Ne, Ne];
            const ge = yt ? { ...zt, ...zt?.dark } : zt, ee = ge?.borderColor && (ge.borderAlpha ?? 0) > 0 ? dt.resolveColor(ge.borderColor) : null;
            E = ee ? [[ee[0], ee[1], ee[2]], [ee[0], ee[1], ee[2]]] : null, J = ee ? Dt((ge?.borderAlpha ?? 0) * ee[3]) : 1;
            const le = (ge?.outlineAlpha ?? 0) > 0 ? dt.resolveColor(ge?.outlineColor || "#000000") : null;
            L = le ? { color: [le[0], le[1], le[2]], alpha: Dt((ge?.outlineAlpha ?? 0) * le[3]) } : null, _t = 1, Bt = !0;
          } else {
            const zt = "glassReady" in V.dataset, re = V.style.transition;
            V.style.transition = "none", zt && delete V.dataset.glassReady;
            const He = getComputedStyle(V), Ut = dt.resolveColor(He.backgroundColor), Ne = He.borderTopStyle === "solid" && parseFloat(He.borderTopWidth) || 0, qt = dt.resolveColor(He.borderTopColor), ge = He.backgroundImage !== "none" || He.borderTopStyle !== "solid" && He.borderTopStyle !== "none";
            zt && (V.dataset.glassReady = "", getComputedStyle(V).backgroundColor), V.style.transition = re;
            const ee = hi(sn, [Ut[0], Ut[1], Ut[2]], Ut[3]), le = Ne > 0 && qt[3] > 0.02 ? hi(ee, [qt[0], qt[1], qt[2]], qt[3]) : null;
            Kt = ge || Ut[3] < 0.02 && !le;
            const Re = Bt ? hi(_e[0], _e[1], _t) : ee, sl = Bt && E ? hi(E[0], E[1], _t) : le ?? ee, _n = Bt && (Re.some((za, Xa) => Math.abs(za - ee[Xa]) > 4e-3) || !!E != !!le);
            _e = [Re, ee], E = le ? [sl, le] : null, _t = _n ? 0 : 1, Bt = !0, _n && dt.wake();
          }
        }
        if (W < 2 || et < 2) return null;
        if (Kt)
          return hn && (hn = !1, delete V.dataset.glassReady), null;
        const yn = Dt(Vn.x, -0.12, 1.15), Je = Math.max(0.5, At.x), Fe = Un(1, Math.min(Pg, uu()), yn) / Je, De = et * tv / Je, tn = te.length > 0, pn = xt ? Dt(Gt.x, 0, tn ? 1.2 : 1.06) : 0, fn = tn ? Oa * pn : et * (1 + AS) * pn, Ln = Math.max(1, Z.current.restHeight ?? et), We = et / 2 * Fe + De * me.x, ma = (W / 2 - et / 2) * Fe + De * Un(Me.x - me.x, Me.x * 0.5, tl(0, 0.15, pn)), qn = tn ? Math.ceil((te[te.length - 1].x - (W / 2 - Oa)) * Pa.overshoot) + 2 : 0, qa = Math.max(W / 2 * Fe + De * Me.x, !tn && pn > 1e-3 ? ma + We : 0), en = be.pulled?.sx ?? 1, Ve = be.pulled?.sy ?? 1, ul = en === 1 && Ve === 1 ? 0 : Math.max(W, et) <= Xe.smallUntil ? Xe.smallStretchMax : Xe.stretchMax, Wt = S ? Math.ceil(Fv(et) / 4) + 3 : 0, je = Z.current.optics, Tl = (je?.shadow ?? 1) > 0, Ya = (S ? 34 : 34 * 0.6) * Math.max(0.05, je?.shadowSoftness ?? 1) * 1.5, Ol = ((S ? 22 : 22 * 0.5) * Math.max(0, je?.shadowOffset ?? 1) * 1.6 + Ya) / co, il = Tl && (je?.shadowSoftness ?? 1) > 1 ? Math.ceil(Ln * Ya / co) + 8 : 0, ol = je?.bendMode !== "bezel" ? 0 : je.bendDepth === void 0 ? Math.min(0.3 * Math.min(W, et), 36) : Dt(je.bendDepth) * Math.min(W, et) / 2, wn = ol > 0 ? { depth: ol, bend: (je?.refraction ?? 2) * 0.5 * ol, zoom: je?.zoom, split: 0.2 * Math.max(0, je?.dispersion ?? 0.6), shine: je?.rimShine } : void 0, m = wn && wn.bend < 0 ? Math.ceil(-wn.bend) + 2 : 0, y = Math.max(8, Math.ceil(qa * (1 + ul) - W / 2 + 2), Wt, qn, il, m), B = Math.max(10, Math.ceil(We * (1 + ul) - et / 2 + 2), Wt, Math.ceil(il / 3), m), U = Math.max(Tl ? Math.round(Ln * Math.max(0.8, Ol + 0.08) + 4) + (il ? 8 : 0) : B, m), M = B + (G > 0 || at > 0 ? (Hf - (Math.ceil(et) + B + U) % Hf) % Hf : 0), _ = G > 0 && !st ? (Lf - (Math.ceil(W) + 2 * y) % Lf) % Lf : 0, q = `${y + W / 2}px ${M + et / 2}px`, Q = en === 1 && Ve === 1 ? "" : `${(1 / en).toFixed(6)} ${(1 / Ve).toFixed(6)}`;
        (Q !== nl || Q && q !== al) && ($.style.transformOrigin = al = q, $.style.scale = nl = Q);
        const nt = V.getBoundingClientRect(), I = Dt(Vn.x), lt = Ln / co, bt = Un(co * 0.42, 62, I), rt = Vt === null ? 999 : Vt * (We / (et / 2)), Mt = on ? on.map((jt) => jt * (We / (et / 2))) : void 0, { tint: Nt, blur: Se, optics: St } = Z.current, Be = Math.max(Dt(St?.light ?? 1, 0, 3), 1e-4), se = et * 0.34 * Ve * tl(0, 0.15, pn) * (1 - tl(0.8, 1, pn)), Ae = Math.hypot(We * Ve, fn * Fe * en / 2) - We * Ve, Ue = tn ? te.flatMap((jt, Ee) => {
          const Tt = Math.min(el[Ee]?.x ?? 0, 1 + Pa.overshoot), Ot = Un(Pa.seed, 1, tl(0, Math.min(1, Pa.grown + Ee * Pa.grownStep), Tt)), $e = Un(Un(te[0].x, jt.x, Dt(Pa.from)), jt.x, Tt);
          if (Pe(Ee, $e - jt.x, Ot, Dt(Tt)), Tt <= 1e-3) return [];
          const xe = Ln * Pa.softness * tl(0, 0.15, Tt) * (1 - tl(0.8, 1, Tt));
          return [{ x: $e, y: jt.y, r: jt.r * Ot, k: xe * (1 - 0.6 * ra) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -y - V.clientLeft,
          top: -M - V.clientTop,
          width: W + 2 * y + _,
          height: et + M + U,
          unit: lt,
          cx: y + W / 2,
          cy: M + et / 2,
          hx: ((W / 2 - fn / 2) * Fe + De * Me.x) * en,
          hy: We * Ve,
          radius: rt,
          corners: Mt,
          bodyX: -fn / 2 * Fe * en,
          droplets: Ue,
          droplet: !tn && pn > 1e-3 ? {
            x: ma * en,
            r: We * Ve,
            k: Un(se, Math.min(se, 4 * Ae), ra)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (Vt === null ? bt : Math.min(bt, rt / lt * 1.2)) * Math.max(0.05, St?.bevel ?? 1),
          band: Vt === null || xt ? void 0 : bt * 0.35 * Math.max(0.05, St?.bendDepth ?? 1),
          shadow: 0.12 * Un(0.55, 1, I) * Math.max(0, St?.shadow ?? 1) / Be,
          shadowSoftness: 34 * Un(0.6, 1, I) * Math.max(0.05, St?.shadowSoftness ?? 1),
          shadowOffset: 22 * Un(0.5, 1, I) * Math.max(0, St?.shadowOffset ?? 1),
          shadowFlush: St?.shadowFlush,
          strength: Be,
          tune: St && {
            rim: St.rim,
            rimWidth: St.rimWidth,
            fresnel: St.fresnel,
            inner: St.inner,
            reflection: St.reflection,
            caustic: St.caustic,
            mirror: St.mirror,
            bendCurve: St.bendCurve,
            bendDepth: St.bendDepth,
            saturation: St.saturation,
            frostEdge: St.frostEdge
          },
          color: hi(_e[0], _e[1], _t),
          border: E ? hi(E[0], E[1], _t) : void 0,
          borderAlpha: F ? J : void 0,
          borderWidth: F ? St?.borderWidth : void 0,
          outline: F && L ? { ...L, width: Math.max(0, St?.outlineWidth ?? 1) } : void 0,
          surface: sn,
          edgeClear: 0.2,
          cursorLight: St?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: F ? {
            height: Ln,
            live: h,
            paint: (jt, Ee) => {
              const Tt = V.getBoundingClientRect(), Ot = { left: Tt.left + (Tt.width - W) / 2 - y, top: Tt.top + (Tt.height - et) / 2 - M, width: W + 2 * y + _, height: et + M + U };
              yS(jt, (f ? V.closest(f) : null) ?? document.body, Ot, Ee, {
                skip: ($e) => $e === V || $e.hasAttribute("data-glass-skip") || !!b && $e.matches(b),
                onStale: rn
              });
            }
          } : void 0,
          refraction: F ? {
            paint: (jt) => {
              jt.translate(y, M);
              const Ee = bS(sn), Tt = Ee !== tt.fill;
              tt.fill = Ee, jt.fillStyle = Ee, jt.fillRect(-y, -M, W + 2 * y + _, et + M + U);
              const Ot = (f ? V.closest(f) : null) ?? document.body, $e = V.getBoundingClientRect(), xe = $e.left + ($e.width - W) / 2, Qe = $e.top + ($e.height - et) / 2, zt = jt.canvas, re = `${zt.width}:${zt.height}:${Math.round(xe * 2)}:${Math.round(Qe * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, He = performance.now();
              tt.ctx || (tt.ctx = tt.canvas.getContext("2d"));
              const Ut = { left: xe - y, top: Qe - M, right: xe + W + y, bottom: Qe + et + U }, Ne = xe - tt.lx + scrollX - tt.sx, qt = Qe - tt.ly + scrollY - tt.sy, ge = tt.pinned.filter((Le) => {
                const ae = Le.getBoundingClientRect();
                return ae.width > 0 && ae.height > 0 && ae.right > Ut.left && ae.left < Ut.right && ae.bottom > Ut.top && ae.top < Ut.bottom;
              }), ee = scrollX === tt.sx && scrollY === tt.sy ? ge.every((Le) => tt.painted.includes(Le)) : tt.rigid && !ge.length && !tt.pins.some((Le) => Le.right > Ne - y && Le.left < Ne + W + y && Le.bottom > qt - M && Le.top < qt + et + U), le = !h && ee && tt.size === `${zt.width}:${zt.height}` && Math.abs(Ne) < 0.05 && Math.abs(qt) < 0.05, Re = jt.getTransform(), sl = re !== tt.key, _n = !h && tt.ex + tt.ey > 0 && ee && Re.a === tt.a && Re.d === tt.d && Ne - y > tt.box.left - 0.05 && qt - M > tt.box.top - 0.05 && Ne + W + y < tt.box.right + 0.05 && qt + et + U < tt.box.bottom + 0.05, za = tt.scrolled;
              tt.scrolled = !1, tt.near !== be.near && (tt.near = be.near, tt.stale = !0);
              const Xa = He - tt.at > (h ? 12 : 120), Aa = le && za, Dn = !!tt.ctx && (tt.stale || (_n ? Tt : sl && !le || Xa && !Aa));
              if (clearTimeout(tt.timer), tt.timer = 0, tt.ctx && Dn) {
                tt.stale = !1, tt.key = re, tt.at = He, tt.size = `${zt.width}:${zt.height}`, tt.lx = xe, tt.ly = Qe, tt.sx = scrollX, tt.sy = scrollY;
                const Le = h ? 0 : G, ae = h ? 0 : at, Na = Math.round(Le * Re.a), Ra = Math.round(ae * Re.d);
                tt.ex = Na, tt.ey = Ra, tt.a = Re.a, tt.d = Re.d, tt.e = Re.e, tt.f = Re.f, tt.box = { left: -y - Le, top: -M - ae, right: W + y + Le, bottom: et + U + ae };
                const qe = { left: Ut.left - Le, top: Ut.top - ae, right: Ut.right + Le, bottom: Ut.bottom + ae };
                (tt.canvas.width !== zt.width + 2 * Na || tt.canvas.height !== zt.height + 2 * Ra) && (tt.canvas.width = zt.width + 2 * Na, tt.canvas.height = zt.height + 2 * Ra);
                const it = tt.ctx;
                it.setTransform(1, 0, 0, 1, 0, 0), it.clearRect(0, 0, tt.canvas.width, tt.canvas.height), it.setTransform(Re.a, Re.b, Re.c, Re.d, Re.e + Na, Re.f + Ra);
                const Ce = { pinned: [], touched: !1, loose: !1 };
                Jv(it, Ot, {
                  origin: { left: xe, top: Qe },
                  region: qe,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Ut,
                  skip: (ve) => ve === V || ve.hasAttribute("data-glass-skip") || !!be.near?.includes(ve) || !!b && ve.matches(b),
                  onStale: () => {
                    tt.stale = !0, be.dirty = !0, dt.wake();
                  },
                  found: Ce
                }), tt.pinned = Ce.pinned, tt.rigid = !Ce.loose, tt.painted = [], tt.pins = [];
                for (const ve of Ce.touched ? Ce.pinned : []) {
                  const ye = ve.getBoundingClientRect();
                  ye.width > 0 && ye.height > 0 && ye.right > Ut.left && ye.left < Ut.right && ye.bottom > Ut.top && ye.top < Ut.bottom && (tt.painted.push(ve), tt.pins.push({ left: ye.left - xe, top: ye.top - Qe, right: ye.right - xe, bottom: ye.bottom - Qe }));
                }
              }
              jt.save(), jt.setTransform(1, 0, 0, 1, 0, 0);
              const ue = _n && !Dn, ta = ue ? -Math.round(tt.ex + tt.a * Ne + tt.e - Re.e) : -tt.ex, ga = ue ? -Math.round(tt.ey + tt.d * qt + tt.f - Re.f) : -tt.ey;
              jt.drawImage(tt.canvas, ta, ga), jt.restore(), (ue ? !le || !za && He - tt.at > Js.after : Aa && Xa && !Dn) && NS(
                (Le) => tt.timer = Le,
                () => {
                  tt.stale = !0, be.repaint = !0, dt.wake();
                }
              );
              const ea = `${zt.width}:${zt.height}:${ta}:${ga}`, cl = ea !== tt.read;
              return tt.read = ea, ue && cl && (Wv = He), Dn || Tt || cl;
            },
            refract: Un(44, 37, I) * Math.max(0, St?.refraction ?? 1),
            magnify: Math.max(0, St?.magnify ?? 0),
            dispersion: Math.max(0, St?.dispersion ?? 0.12),
            blurCenter: Math.max(0, St?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, St?.clearBlurEdge ?? 2.2),
            frost: Dt(yt ? St?.dark?.tint ?? Nt : Nt),
            blur: Se,
            blurMix: St?.frostMix,
            radial: St?.bendMode === "radial" ? 0.065 * Math.max(0, St?.refraction ?? 1) : void 0,
            bezel: wn
          } : void 0,
          screenX: nt.left + nt.width / 2,
          screenY: nt.top + nt.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: nt.width / Math.max(W * en, 1e-3)
        };
      },
      drawn: () => {
        hn || (hn = !0, V.dataset.glassReady = "");
      },
      lost: () => {
        delete V.dataset.glassReady, be.grow = 1;
      }
    }, cn = () => V.matches(":disabled, [aria-disabled='true']"), rn = () => {
      be.dirty = !0, dt.wake();
    };
    ut.current = rn, Lt.current = () => {
      !S || V.matches(":disabled") || (xt && P.current === "merged" && Gt.x >= av ? gn = !0 : da(), rn());
    }, ct.current = () => {
      !S || V.matches(":disabled") || (wt && (Me.v += Gs.x, me.v += Gs.y), fa = Math.max(0, ft.current ?? nv), dt.light(be), rn());
    }, ev.set(V, () => {
      dt.light(be), rn();
    });
    const iu = () => ev.delete(V), ou = () => {
      !S || cn() || (ht = !0, dt.wake());
    }, Cn = () => {
      ht = !1, dt.wake();
    }, Ml = (Ct) => {
      !S || Ct.pointerType !== "mouse" || cn() || (wt = !0, rn());
    }, su = () => {
      ht = !1, wt = !1, rn();
    }, Ge = (T ? V.closest(T) : null) ?? V;
    Ge !== V && (be.pressArea = Ge), Ge.addEventListener("pointerdown", ou), Ge.addEventListener("pointerup", Cn), Ge.addEventListener("pointercancel", Cn), Ge.addEventListener("pointerenter", Ml), Ge.addEventListener("pointerleave", su);
    const El = new IntersectionObserver(([Ct]) => {
      be.visible = Ct.isIntersecting, rn();
    });
    El.observe(V);
    const In = new ResizeObserver(rn);
    In.observe(V), V.addEventListener("glass-measure", rn);
    const vn = new MutationObserver(rn);
    vn.observe(V, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const Pn = (Ct) => {
      const yn = Ct.target instanceof Element ? Ct.target : null;
      if (!yn) tt.scrolled = !0;
      else if (yn.contains(V)) tt.stale = !0;
      else {
        const Je = yn.getBoundingClientRect(), Fe = $.getBoundingClientRect();
        if (!(Je.right > Fe.left && Je.left < Fe.right && Je.bottom > Fe.top && Je.top < Fe.bottom)) return;
      }
      be.repaint = !0, dt.wake();
    };
    return F && addEventListener("scroll", Pn, { passive: !0, capture: !0 }), dt.add(be), () => {
      dt.remove(be), clearTimeout(tt.timer), pt.clearRect(0, 0, $.width, $.height), El.disconnect(), In.disconnect(), V.removeEventListener("glass-measure", rn), vn.disconnect(), removeEventListener("scroll", Pn, { capture: !0 }), Ge.removeEventListener("pointerdown", ou), Ge.removeEventListener("pointerup", Cn), Ge.removeEventListener("pointercancel", Cn), Ge.removeEventListener("pointerenter", Ml), Ge.removeEventListener("pointerleave", su), delete V.dataset.glassReady, delete V.dataset.glassTone, V.style.removeProperty("--glass-bend");
      for (const Ct of te) for (const yn of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) Ct.el.style.removeProperty(yn);
      $.style.scale = "", ut.current = null, ct.current = null, Lt.current = null, iu();
    };
  }, [u, f, h, G, at, st, b, T, w, S, H]), /* @__PURE__ */ kt.jsxs(kt.Fragment, { children: [
    /* @__PURE__ */ kt.jsx(CS, {}),
    /* @__PURE__ */ kt.jsx(
      "canvas",
      {
        ref: K,
        "aria-hidden": !0,
        style: { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 }
      }
    )
  ] });
}
const DS = {
  sm: "h-8 gap-1.5 px-4 text-[13px] [&_svg]:size-3.5",
  md: "h-10 gap-2 px-5 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-6 text-[15px] [&_svg]:size-[18px]",
  xl: "h-16 gap-2.5 px-8 text-lg [&_svg]:size-5"
}, BS = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
};
function uv({
  children: u,
  material: o = "clear",
  size: r = "md",
  icon: s,
  iconPosition: f = "end",
  tint: h,
  pull: g = !0,
  asChild: b = !1,
  tempo: T,
  className: w = "",
  type: S = "button",
  ...v
}) {
  const x = b ? `${vt.Children.only(u).props.className ?? ""} ${w}` : w, X = `inline-flex shrink-0 cursor-pointer items-center justify-center ${/(^|\s)!?rounded-/.test(x) ? "" : "rounded-full"} font-semibold whitespace-nowrap select-none outline-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:opacity-40 [&_svg]:shrink-0 ${DS[r]} ${BS[o]}`, Y = (K) => /* @__PURE__ */ kt.jsxs(kt.Fragment, { children: [
    /* @__PURE__ */ kt.jsx(_S, { material: o, tint: h, pull: g }),
    s && f === "start" && /* @__PURE__ */ kt.jsx(Fs, { children: s }),
    /* @__PURE__ */ kt.jsx(Fs, { children: K }),
    s && f === "end" && /* @__PURE__ */ kt.jsx(Fs, { children: s })
  ] });
  if (b) {
    const K = vt.Children.only(u);
    return vt.cloneElement(
      K,
      { ...v, "data-glass-host": "", "data-glass-tempo": T, className: `${X} ${K.props.className ?? ""} ${w}` },
      Y(K.props.children)
    );
  }
  return /* @__PURE__ */ kt.jsx(uS, { "data-glass-host": "", "data-glass-tempo": T, type: S, className: `${X} ${w}`, ...v, children: Y(u) });
}
function iv(u) {
  if (u !== null)
    return u === "indeterminate" ? "indeterminate" : u !== "false";
}
function US(u) {
  const o = u.checked ?? u.defaultChecked ?? !1;
  return {
    checked: o,
    initial: o,
    disabled: !!u.disabled,
    readOnly: !!u.readOnly,
    required: !!u.required,
    name: u.name,
    value: u.value ?? "on",
    form: u.form,
    formDisabled: !1
  };
}
function HS(u) {
  return {
    disabled: !!u.disabled,
    readOnly: !!u.readOnly,
    required: !!u.required,
    name: u.name,
    value: u.value ?? "on",
    form: u.form,
    // Like the native `defaultChecked`, changing it changes what a reset returns to.
    ...u.defaultChecked === void 0 ? {} : { initial: u.defaultChecked },
    ...u.checked === void 0 ? {} : { checked: u.checked }
  };
}
function LS({
  store: u,
  element: o,
  options: r
}, s, f) {
  const h = () => {
    const w = o("root");
    return vg(w) ? w : o("input");
  }, g = () => {
    const w = o("root");
    return vg(w)?.form ?? o("input")?.form ?? f?.owner()?.formOwner();
  };
  function b(w, S) {
    const v = f?.owner();
    return f && v ? f.write(v, w, S) : s("checked", w, S);
  }
  function T(w, { reason: S = "imperative", event: v } = {}) {
    const x = u.get();
    if (Wn(x) || x.readOnly)
      return !1;
    const H = b(w, { reason: S, event: v });
    return H && S !== "restore" && Pp(h()), H;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => u.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (w, S) => T(w, S),
    // An indeterminate checkbox becomes checked.
    toggle(w = {}) {
      return T(u.get().checked !== !0, w);
    },
    focus: () => o("root")?.focus(),
    form: g,
    internal: {
      // The state a form restores after a reload, as `String(checked)` saved
      // it. The browser restores a disabled or read-only control too, as a native one.
      restore(w) {
        b(w === "indeterminate" ? "indeterminate" : w === "true", {
          reason: "restore"
        });
      },
      reset() {
        f?.owner() || Zp(r().checked, r().defaultChecked) || s("checked", u.get().initial, { reason: "reset" });
      },
      setFormDisabled(w) {
        u.set({ formDisabled: w });
      },
      root: () => o("root")
    }
  };
}
var ov = (u) => u instanceof HTMLButtonElement, qS = (u) => ({
  checked: u.checked === !0,
  disabled: Wn(u),
  readOnly: u.readOnly,
  required: u.required
}), $v = (u) => ({
  ...z2(u.checked),
  "data-disabled": Wn(u) ? "" : void 0,
  "data-readonly": u.readOnly ? "" : void 0,
  "data-required": u.required ? "" : void 0
});
function YS(u, o, r) {
  return {
    // The control itself: a button in React and Vue, the custom element on the web.
    root: o({
      role: "checkbox",
      focus: "tab-stop",
      state: r,
      attrs: (s) => ({
        type: "button",
        "aria-checked": s.checked === "indeterminate" ? "mixed" : String(s.checked),
        "aria-readonly": s.readOnly ? "true" : void 0,
        "aria-required": s.required ? "true" : void 0,
        // Custom elements and fieldsets disable without the native attribute.
        "aria-disabled": Wn(s) ? "true" : void 0,
        disabled: s.disabled ? "" : void 0,
        tabindex: Wn(s) ? void 0 : "0",
        ...$v(s)
      }),
      press: ({ api: s }, f) => {
        f?.preventDefault(), s.toggle({ reason: "press", event: f });
      },
      on: {
        keydown: (s, { api: f, el: h }) => {
          s.key === "Enter" ? (s.preventDefault(), s.repeat || Ip(f.form())) : s.key === " " && !ov(h) && s.preventDefault();
        },
        keyup: (s, { api: f, el: h }) => {
          s.key === " " && !ov(h) && f.toggle({ reason: "press", event: s });
        }
      },
      bind: (s, { api: f, store: h }) => ub(s, {
        value: () => h.get().checked === !0 && h.get().name !== void 0 ? h.get().value : null,
        state: () => String(h.get().checked),
        restore: f.internal.restore,
        valueMissing: () => h.get().required && h.get().checked !== !0,
        message: () => Kp("checkbox"),
        reset: f.internal.reset,
        disabled: f.internal.setFormDisabled,
        subscribe: h.subscribe
      })
    }),
    // React and Vue: the native input that takes part in the form.
    input: o({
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
        style: eb
      }),
      bind: (s, { api: f, store: h }) => lb(s, {
        checked: () => h.get().checked === !0,
        indeterminate: () => h.get().checked === "indeterminate",
        subscribe: h.subscribe,
        focus: f.focus,
        control: f.internal.root,
        activate: (g) => f.toggle({ reason: "press", event: g }),
        reset: f.internal.reset,
        disabled: f.internal.setFormDisabled
      })
    })
  };
}
function rd(u) {
  const o = u.group?.();
  if (!o)
    return;
  const r = !!u.parent;
  return {
    checked: r ? o.parentChecked() : o.checked(u.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: r ? void 0 : u.name ?? o.name(),
    disabled: !!u.disabled || o.disabled(),
    readOnly: !!u.readOnly || o.readOnly(),
    form: u.form ?? o.form()
  };
}
function XS(u) {
  const o = rd(u);
  return o ? {
    ...o,
    required: !!u.required,
    value: u.value ?? "on"
  } : HS(u);
}
function GS(u) {
  const { store: o, element: r, options: s } = u, f = w2(u), h = () => s().group?.(), g = () => !!s().parent, b = LS(
    u,
    f,
    {
      owner: h,
      write(v, x, H) {
        const { reason: X, event: Y } = H, K = {
          reason: X === "press" ? "item-press" : X,
          event: Y
        };
        return (g() ? v.setAll(
          x === !0 && !v.allEnabledChecked(),
          K
        ) : v.setChild(o.get().value, x === !0, K)) ? (f(
          "checked",
          g() ? v.parentChecked() : v.checked(o.get().value),
          H
        ), !0) : !1;
      }
    }
  );
  let T = !1;
  const w = (v, x) => x === !1 && v !== !1 && !!r("indicator");
  _b(
    u,
    ["exiting"],
    (v, x) => "checked" in v && v.checked !== x.checked ? { exiting: w(x.checked, v.checked) } : void 0
  );
  let S = o.get().checked;
  return o.subscribe(() => {
    const { checked: v } = o.get();
    if (v === S)
      return;
    const x = S;
    S = v, T = !0, o.set({ exiting: w(x, v) });
  }), {
    ...b,
    isChanged: () => T,
    internal: {
      ...b.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(v) {
        const x = h();
        if (!x)
          return () => {
          };
        const H = () => {
          const { name: st, disabled: Z, readOnly: ut, form: ct } = rd(s());
          o.set({
            checked: g() ? x.parentChecked() : x.checked(o.get().value),
            controls: g() && x.childIds() || void 0,
            name: st,
            disabled: Z,
            readOnly: ut,
            form: ct
          });
        }, X = x.subscribe(H);
        if (H(), g())
          return X;
        const Y = () => x.register(o.get().value, v, () => Wn(o.get()));
        let K = Y(), { value: P } = o.get(), G = Wn(o.get());
        const at = o.subscribe(() => {
          const st = o.get();
          st.value !== P ? (P = st.value, K(), K = Y()) : Wn(st) !== G && x.internal.refreshChildren(), G = Wn(st);
        });
        return () => {
          X(), at(), K();
        };
      },
      finishExit() {
        o.set({ exiting: !1 });
      }
    }
  };
}
var jS = GS, sv = (u) => ({
  ...qS(u),
  indeterminate: u.checked === "indeterminate"
}), kS = /* @__PURE__ */ Dv({
  name: "checkbox",
  options: {
    checked: iv,
    defaultChecked: iv,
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
  state: (u) => {
    const o = rd(u);
    return {
      ...US(o ? { ...u, ...o } : u),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: XS,
  api: jS,
  slots: (u) => {
    const { root: o, input: r } = YS("checkbox", u, sv);
    return {
      root: u({
        ...o,
        // A parent checkbox points at the checkboxes it controls.
        live: D2((s) => ({ "aria-controls": s.controls })),
        bind: (s, f) => {
          const h = f.api.internal.joinGroup(s), g = o.bind?.(s, f);
          return () => {
            g?.(), h();
          };
        }
      }),
      input: r,
      indicator: u({
        props: { keepMounted: "boolean" },
        present: (s, { props: f }) => !!f.keepMounted || s.checked !== !1 || s.exiting,
        state: sv,
        attrs: (s) => $v(s),
        bind(s, { api: f, store: h, props: g }) {
          let b, T = h.get().checked !== !1;
          T && f.isChanged() && (b = Cg(s));
          const w = h.subscribe(() => {
            const { checked: S, exiting: v } = h.get();
            s.toggleAttribute("data-checked", S === !0), s.toggleAttribute("data-unchecked", S === !1), s.toggleAttribute(
              "data-indeterminate",
              S === "indeterminate"
            ), S !== !1 !== T && (T = S !== !1, b?.(), b = void 0, T ? b = Cg(s) : (v || g.keepMounted) && (b = _2(s, () => {
              b = void 0, f.internal.finishExit();
            })));
          });
          return () => {
            w(), b?.();
          };
        }
      })
    };
  },
  agent: { actions: ["setChecked"] }
}), Iv = kS, VS = vt.createContext(null), QS = () => () => {
}, ZS = () => 0;
function KS(u) {
  return JS(vt.useContext(VS));
}
function JS(u, o) {
  const r = u ? () => Vs(u.instance) : ZS;
  return vt.useSyncExternalStore(
    u ? u.instance.subscribe : QS,
    r,
    r
  ), u ? {
    name: u.name,
    disabled: u.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (s) => {
      const f = s["aria-labelledby"], h = W2(
        u,
        "control",
        { id: s.id, describedBy: s["aria-describedby"] },
        {
          ...s,
          id: void 0,
          "aria-labelledby": Tv(f) ? void 0 : f
        }
      );
      return {
        ...h,
        "aria-labelledby": h["aria-labelledby"] ?? f,
        "data-slot": s["data-slot"]
      };
    }
  } : null;
}
function FS(u, o) {
  const r = ed(o), s = vt.isValidElement(r) ? r.props["aria-describedby"] : void 0;
  if (s === void 0 || !vt.isValidElement(r))
    return [u, r];
  const f = vt.cloneElement(r, {
    "aria-describedby": void 0
  });
  return [{ ...u, "aria-describedby": s }, f];
}
function WS(u, o, r, s) {
  return !u && !s ? r : (f, h) => {
    const [g, b] = u ? FS(f, r) : [f, r];
    return vt.createElement(
      vt.Fragment,
      null,
      nd(o, u ? u.props(g) : g, b, h),
      s
    );
  };
}
var Pv = lS(Iv, { root: "button", indicator: "span" }), $S = vt.createContext(null);
function IS() {
  return Ps(Iv, "input", {}, {}, "input");
}
function PS({
  disabled: u,
  name: o,
  render: r,
  ...s
}) {
  const f = vt.useContext($S), h = KS(), g = f ? null : h;
  return /* @__PURE__ */ kt.jsx(
    Pv.Root,
    {
      ...s,
      disabled: u || g?.disabled,
      name: o ?? g?.name,
      group: f ? K2(f, () => f.api) : void 0,
      render: WS(g, "button", r, /* @__PURE__ */ kt.jsx(IS, {}))
    }
  );
}
Pv.Indicator;
function cv(u, o, r, s, f, h) {
  const g = Math.max(0, Math.min(h, s / 2, f / 2));
  u.beginPath(), u.roundRect(o, r, Math.max(s, 0), Math.max(f, 0), g);
}
function tx(u, o) {
  return {
    ...u,
    refraction: u.refraction * o,
    restRefraction: u.restRefraction * o,
    bevelWidth: u.bevelWidth * o,
    shadowSoftness: u.shadowSoftness * o,
    shadowOffset: u.shadowOffset * o
  };
}
function rv(u, o, r, s, f) {
  const h = u.x - o;
  if (s > 0.9995) {
    const b = u.v + r * h, T = Math.exp(-r * f);
    u.x = o + (h + b * f) * T, u.v = (u.v - r * b * f) * T;
  } else {
    const b = r * Math.sqrt(1 - s * s), T = (u.v + s * r * h) / b, w = Math.exp(-s * r * f), S = Math.cos(b * f), v = Math.sin(b * f), x = (h * S + T * v) * w;
    u.x = o + x, u.v = w * b * (T * S - h * v) - s * r * x;
  }
  const g = Math.abs(u.x - o) < 5e-4 * Math.max(1, Math.abs(o)) && Math.abs(u.v) < 5e-3;
  return g && (u.x = o, u.v = 0), !g;
}
const fv = { omega: 16, zeta: 0.6 }, Ea = (u, o, r) => u + (o - u) * r, ty = (u) => Math.max(0, Math.min(1, u)), ey = {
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
function ex(u, o, r, s, f = ey) {
  const h = Math.max(-0.12, Math.min(1.15, u)), g = ty(u), b = Ea(o.w / 2, r.w / 2, h), T = Ea(o.h / 2, r.h / 2, h), w = s * (1 - g), S = 1 - w;
  return {
    hx: b,
    hy: T,
    radius: Math.min(Ea(o.h / 2, f.cornerRadius, g), Math.min(b, T) - 1),
    bevel: Math.max(Ea(o.h * 0.42, f.bevelWidth, g), 2),
    refract: Ea(f.restRefraction, f.refraction, g) * Ea(0.06, 1, S),
    mag: f.magnification * g,
    disp: f.dispersion * S,
    blurCenter: Ea(f.blurCenter, f.frostBlur, w),
    blurEdge: Ea(f.blurEdge, f.frostBlur, w),
    frost: w,
    rim: f.rimIntensity * Ea(0.04, 1, S),
    caustic: f.causticStrength * S,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: f.innerShading * S,
    topRefl: f.topReflection * S,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: f.shadowOpacity * Ea(0.55, 1, g) * S,
    shadowSoftness: f.shadowSoftness * Ea(0.6, 1, g),
    shadowOffset: f.shadowOffset * Ea(0.5, 1, g)
  };
}
function nx(u) {
  const o = vt.useRef(null), r = vt.useRef(u);
  r.current = u;
  const s = vt.useRef(null);
  vt.useEffect(() => {
    const g = o.current;
    if (!g) return;
    let b = !1;
    return import("./runtime-Qq9KgW8r.mjs").then(({ getGlassRuntime: T }) => T()).then((T) => T.createView(g, () => r.current)).then((T) => {
      b ? T.dispose() : s.current = T;
    }).catch((T) => console.warn("Liquid glass renderer unavailable", T)), () => {
      b = !0, s.current?.dispose(), s.current = null;
    };
  }, []), vt.useEffect(() => {
    s.current?.invalidate();
  });
  const f = vt.useCallback(() => s.current?.invalidate(), []), h = vt.useCallback(() => s.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: o, invalidate: f, stats: h };
}
function ax(u, o) {
  const [r, s] = vt.useState(u);
  return vt.useEffect(() => s(u), [u]), [r, (h) => {
    s(h), o?.(h);
  }];
}
const lx = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", ux = { sm: 18, md: 22, lg: 28 }, ca = 100, Nu = { x: 40, top: 40, bottom: 120 }, mi = 1.2, ix = 0.55;
function ox({
  box: u,
  radius: o,
  on: r,
  pressed: s,
  swell: f,
  color: h,
  drawMark: g
}) {
  const b = u / ca, T = vt.useRef({ fill: { x: r ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), w = { width: (ca + Nu.x * 2) * b, height: (ca + Nu.top + Nu.bottom) * b }, { canvasRef: S } = nx({
    ...w,
    unit: b,
    cursorLight: !0,
    step(x, H) {
      const X = T.current;
      if (H)
        return X.fill = { x: r ? 1 : 0, v: 0 }, X.press = { x: s() ? 1 : 0, v: 0 }, !1;
      const Y = rv(X.fill, r ? 1 : 0, 18, 1, x), K = rv(X.press, s() ? 1 : 0, fv.omega, fv.zeta, x);
      return Y || K;
    },
    draw(x, H, X) {
      const Y = T.current, K = Nu.x * b, P = Nu.top * b, G = o / ca * u;
      cv(x, K, P, u, u, G), x.fillStyle = X.well, x.fill();
      const at = ty(Y.fill.x);
      at > 0 && (x.save(), x.globalAlpha = at, cv(x, K, P, u, u, G), x.fillStyle = h ?? X.accent, x.fill(), g(x, at, K + u / 2, P + u / 2, u, X), x.restore());
      const st = tx(ey, ca * mi * f / 120), Z = { ...st, restRefraction: st.refraction * ix, cornerRadius: o * mi * f }, ut = ex(Y.press.x, { w: ca * mi, h: ca * mi }, { w: ca * mi * f, h: ca * mi * f }, 0, Z);
      return ut.radius = o * (ut.hy / (ca / 2)), { ...ut, x: Nu.x + ca / 2, y: Nu.top + ca / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ kt.jsx(
    "canvas",
    {
      ref: S,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * b, top: -40 * b, ...w }
    }
  );
}
function sx({
  checked: u = !0,
  onChange: o,
  label: r = "Remember this device",
  description: s,
  theme: f,
  color: h,
  shape: g = "rounded",
  size: b = "md",
  disabled: T = !1,
  name: w,
  swell: S = 1.18
}) {
  const v = vt.useId(), [x, H] = ax(u, o), X = ux[b], Y = vt.useRef(!1), K = ox({
    box: X,
    radius: g === "circle" ? ca / 2 : 30,
    on: x,
    pressed: () => Y.current,
    swell: S,
    color: h,
    drawMark(P, G, at, st, Z) {
      if (G <= 0.02) return;
      const ut = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([Lt, Pt]) => [at + Lt * Z, st + Pt * Z]), ct = Math.hypot(ut[1][0] - ut[0][0], ut[1][1] - ut[0][1]), ft = Math.hypot(ut[2][0] - ut[1][0], ut[2][1] - ut[1][1]);
      P.save(), P.strokeStyle = "#ffffff", P.lineWidth = Z * 0.13, P.lineCap = "round", P.lineJoin = "round", P.setLineDash([ct + ft, ct + ft]), P.lineDashOffset = (ct + ft) * (1 - G), P.beginPath(), P.moveTo(ut[0][0], ut[0][1]), P.lineTo(ut[1][0], ut[1][1]), P.lineTo(ut[2][0], ut[2][1]), P.stroke(), P.restore();
    }
  });
  return /* @__PURE__ */ kt.jsxs("div", { "data-theme": f, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ kt.jsx(
      PS,
      {
        id: v,
        checked: x,
        onCheckedChange: (P) => H(P === !0),
        disabled: T,
        name: w,
        onPointerDown: () => Y.current = !0,
        onPointerUp: () => Y.current = !1,
        onPointerLeave: () => Y.current = !1,
        onPointerCancel: () => Y.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${lx}`,
        style: { width: X, height: X, borderRadius: g === "circle" ? X / 2 : X * 0.3 },
        children: K
      }
    ),
    r && /* @__PURE__ */ kt.jsxs("label", { htmlFor: v, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: X }, children: [
      /* @__PURE__ */ kt.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: r }),
      s && /* @__PURE__ */ kt.jsx("span", { className: "text-[12px] text-neutral-500", children: s })
    ] })
  ] });
}
const dv = document.getElementById("glass-hero-actions");
dv && mv.createRoot(dv).render(
  /* @__PURE__ */ kt.jsxs("div", { className: "glass-actions", children: [
    /* @__PURE__ */ kt.jsx(uv, { asChild: !0, size: "xl", children: /* @__PURE__ */ kt.jsx("a", { href: "#about", children: "Get to know me" }) }),
    /* @__PURE__ */ kt.jsx(uv, { asChild: !0, size: "xl", children: /* @__PURE__ */ kt.jsx("a", { href: "#contact", children: "Let's talk" }) })
  ] })
);
const hv = document.getElementById("glass-contact-topic");
hv && mv.createRoot(hv).render(
  /* @__PURE__ */ kt.jsx(sx, { checked: !1, name: "hiring_opportunity", label: "This is about a hiring opportunity" })
);
export {
  Uf as H,
  $a as L,
  La as s
};
