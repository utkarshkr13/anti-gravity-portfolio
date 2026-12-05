var Yf = { exports: {} }, xu = {};
var Xg;
function Nb() {
  if (Xg) return xu;
  Xg = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.fragment");
  function r(s, c, d) {
    var h = null;
    if (d !== void 0 && (h = "" + d), c.key !== void 0 && (h = "" + c.key), "key" in c) {
      d = {};
      for (var m in c)
        m !== "key" && (d[m] = c[m]);
    } else d = c;
    return c = d.ref, {
      $$typeof: l,
      type: s,
      key: h,
      ref: c !== void 0 ? c : null,
      props: d
    };
  }
  return xu.Fragment = o, xu.jsx = r, xu.jsxs = r, xu;
}
var Gg;
function Db() {
  return Gg || (Gg = 1, Yf.exports = Nb()), Yf.exports;
}
var Ct = Db(), Ff = { exports: {} }, se = {};
var jg;
function Bb() {
  if (jg) return se;
  jg = 1;
  var l = /* @__PURE__ */ Symbol.for("react.transitional.element"), o = /* @__PURE__ */ Symbol.for("react.portal"), r = /* @__PURE__ */ Symbol.for("react.fragment"), s = /* @__PURE__ */ Symbol.for("react.strict_mode"), c = /* @__PURE__ */ Symbol.for("react.profiler"), d = /* @__PURE__ */ Symbol.for("react.consumer"), h = /* @__PURE__ */ Symbol.for("react.context"), m = /* @__PURE__ */ Symbol.for("react.forward_ref"), v = /* @__PURE__ */ Symbol.for("react.suspense"), y = /* @__PURE__ */ Symbol.for("react.memo"), x = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), w = /* @__PURE__ */ Symbol.for("react.view_transition"), C = Symbol.iterator;
  function B(E) {
    return E === null || typeof E != "object" ? null : (E = C && E[C] || E["@@iterator"], typeof E == "function" ? E : null);
  }
  var D = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, K = Object.assign, Y = {};
  function _(E, Z, A) {
    this.props = E, this.context = Z, this.refs = Y, this.updater = A || D;
  }
  _.prototype.isReactComponent = {}, _.prototype.setState = function(E, Z) {
    if (typeof E != "object" && typeof E != "function" && E != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, E, Z, "setState");
  }, _.prototype.forceUpdate = function(E) {
    this.updater.enqueueForceUpdate(this, E, "forceUpdate");
  };
  function U() {
  }
  U.prototype = _.prototype;
  function H(E, Z, A) {
    this.props = E, this.context = Z, this.refs = Y, this.updater = A || D;
  }
  var L = H.prototype = new U();
  L.constructor = H, K(L, _.prototype), L.isPureReactComponent = !0;
  var tt = Array.isArray;
  function lt() {
  }
  var ct = { H: null, A: null, T: null, S: null }, _t = Object.prototype.hasOwnProperty;
  function Ut(E, Z, A) {
    var dt = A.ref;
    return {
      $$typeof: l,
      type: E,
      key: Z,
      ref: dt !== void 0 ? dt : null,
      props: A
    };
  }
  function Yt(E, Z) {
    return Ut(E.type, Z, E.props);
  }
  function I(E) {
    return typeof E == "object" && E !== null && E.$$typeof === l;
  }
  function $(E) {
    var Z = { "=": "=0", ":": "=2" };
    return "$" + E.replace(/[=:]/g, function(A) {
      return Z[A];
    });
  }
  var wt = /\/+/g;
  function ft(E, Z) {
    return typeof E == "object" && E !== null && E.key != null ? $("" + E.key) : Z.toString(36);
  }
  function V(E) {
    switch (E.status) {
      case "fulfilled":
        return E.value;
      case "rejected":
        throw E.reason;
      default:
        switch (typeof E.status == "string" ? E.then(lt, lt) : (E.status = "pending", E.then(
          function(Z) {
            E.status === "pending" && (E.status = "fulfilled", E.value = Z);
          },
          function(Z) {
            E.status === "pending" && (E.status = "rejected", E.reason = Z);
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
  function J(E, Z, A, dt, Et) {
    var Tt = typeof E;
    (Tt === "undefined" || Tt === "boolean") && (E = null);
    var Ht = !1;
    if (E === null) Ht = !0;
    else
      switch (Tt) {
        case "bigint":
        case "string":
        case "number":
          Ht = !0;
          break;
        case "object":
          switch (E.$$typeof) {
            case l:
            case o:
              Ht = !0;
              break;
            case x:
              return Ht = E._init, J(
                Ht(E._payload),
                Z,
                A,
                dt,
                Et
              );
          }
      }
    if (Ht)
      return Et = Et(E), Ht = dt === "" ? "." + ft(E, 0) : dt, tt(Et) ? (A = "", Ht != null && (A = Ht.replace(wt, "$&/") + "/"), J(Et, Z, A, "", function(Ue) {
        return Ue;
      })) : Et != null && (I(Et) && (Et = Yt(
        Et,
        A + (Et.key == null || E && E.key === Et.key ? "" : ("" + Et.key).replace(
          wt,
          "$&/"
        ) + "/") + Ht
      )), Z.push(Et)), 1;
    Ht = 0;
    var ut = dt === "" ? "." : dt + ":";
    if (tt(E))
      for (var Rt = 0; Rt < E.length; Rt++)
        dt = E[Rt], Tt = ut + ft(dt, Rt), Ht += J(
          dt,
          Z,
          A,
          Tt,
          Et
        );
    else if (Rt = B(E), typeof Rt == "function")
      for (E = Rt.call(E), Rt = 0; !(dt = E.next()).done; )
        dt = dt.value, Tt = ut + ft(dt, Rt++), Ht += J(
          dt,
          Z,
          A,
          Tt,
          Et
        );
    else if (Tt === "object") {
      if (typeof E.then == "function")
        return J(
          V(E),
          Z,
          A,
          dt,
          Et
        );
      throw Z = String(E), Error(
        "Objects are not valid as a React child (found: " + (Z === "[object Object]" ? "object with keys {" + Object.keys(E).join(", ") + "}" : Z) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return Ht;
  }
  function at(E, Z, A) {
    if (E == null) return E;
    var dt = [], Et = 0;
    return J(E, dt, "", "", function(Tt) {
      return Z.call(A, Tt, Et++);
    }), dt;
  }
  function vt(E) {
    if (E._status === -1) {
      var Z = E._result, A = Z();
      A.then(
        function(dt) {
          (E._status === 0 || E._status === -1) && (E._status = 1, E._result = dt, A.status === void 0 && (A.status = "fulfilled", A.value = dt));
        },
        function(dt) {
          (E._status === 0 || E._status === -1) && (E._status = 2, E._result = dt, A.status === void 0 && (A.status = "rejected", A.reason = dt));
        }
      ), E._status === -1 && (E._status = 0, E._result = A);
    }
    if (E._status === 1) return E._result.default;
    throw E._result;
  }
  var Zt = typeof reportError == "function" ? reportError : function(E) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var Z = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof E == "object" && E !== null && typeof E.message == "string" ? String(E.message) : String(E),
        error: E
      });
      if (!window.dispatchEvent(Z)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", E);
      return;
    }
    console.error(E);
  };
  function re(E) {
    var Z = ct.T, A = {};
    A.types = Z !== null ? Z.types : null, ct.T = A;
    try {
      var dt = E(), Et = ct.S;
      Et !== null && Et(A, dt), typeof dt == "object" && dt !== null && typeof dt.then == "function" && dt.then(lt, Zt);
    } catch (Tt) {
      Zt(Tt);
    } finally {
      Z !== null && A.types !== null && (Z.types = A.types), ct.T = Z;
    }
  }
  function gt(E) {
    var Z = ct.T;
    if (Z !== null) {
      var A = Z.types;
      A === null ? Z.types = [E] : A.indexOf(E) === -1 && A.push(E);
    } else re(gt.bind(null, E));
  }
  var pt = {
    map: at,
    forEach: function(E, Z, A) {
      at(
        E,
        function() {
          Z.apply(this, arguments);
        },
        A
      );
    },
    count: function(E) {
      var Z = 0;
      return at(E, function() {
        Z++;
      }), Z;
    },
    toArray: function(E) {
      return at(E, function(Z) {
        return Z;
      }) || [];
    },
    only: function(E) {
      if (!I(E))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return E;
    }
  };
  return se.Activity = p, se.Children = pt, se.Component = _, se.Fragment = r, se.Profiler = c, se.PureComponent = H, se.StrictMode = s, se.Suspense = v, se.ViewTransition = w, se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ct, se.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(E) {
      return ct.H.useMemoCache(E);
    }
  }, se.addTransitionType = gt, se.cache = function(E) {
    return function() {
      return E.apply(null, arguments);
    };
  }, se.cacheSignal = function() {
    return null;
  }, se.cloneElement = function(E, Z, A) {
    if (E == null)
      throw Error(
        "The argument must be a React element, but you passed " + E + "."
      );
    var dt = K({}, E.props), Et = E.key;
    if (Z != null)
      for (Tt in Z.key !== void 0 && (Et = "" + Z.key), Z)
        !_t.call(Z, Tt) || Tt === "key" || Tt === "__self" || Tt === "__source" || Tt === "ref" && Z.ref === void 0 || (dt[Tt] = Z[Tt]);
    var Tt = arguments.length - 2;
    if (Tt === 1) dt.children = A;
    else if (1 < Tt) {
      for (var Ht = Array(Tt), ut = 0; ut < Tt; ut++)
        Ht[ut] = arguments[ut + 2];
      dt.children = Ht;
    }
    return Ut(E.type, Et, dt);
  }, se.createContext = function(E) {
    return E = {
      $$typeof: h,
      _currentValue: E,
      _currentValue2: E,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, E.Provider = E, E.Consumer = {
      $$typeof: d,
      _context: E
    }, E;
  }, se.createElement = function(E, Z, A) {
    var dt, Et = {}, Tt = null;
    if (Z != null)
      for (dt in Z.key !== void 0 && (Tt = "" + Z.key), Z)
        _t.call(Z, dt) && dt !== "key" && dt !== "__self" && dt !== "__source" && (Et[dt] = Z[dt]);
    var Ht = arguments.length - 2;
    if (Ht === 1) Et.children = A;
    else if (1 < Ht) {
      for (var ut = Array(Ht), Rt = 0; Rt < Ht; Rt++)
        ut[Rt] = arguments[Rt + 2];
      Et.children = ut;
    }
    if (E && E.defaultProps)
      for (dt in Ht = E.defaultProps, Ht)
        Et[dt] === void 0 && (Et[dt] = Ht[dt]);
    return Ut(E, Tt, Et);
  }, se.createRef = function() {
    return { current: null };
  }, se.forwardRef = function(E) {
    return { $$typeof: m, render: E };
  }, se.isValidElement = I, se.lazy = function(E) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: E },
      _init: vt
    };
  }, se.memo = function(E, Z) {
    return {
      $$typeof: y,
      type: E,
      compare: Z === void 0 ? null : Z
    };
  }, se.startTransition = re, se.unstable_useCacheRefresh = function() {
    return ct.H.useCacheRefresh();
  }, se.use = function(E) {
    return ct.H.use(E);
  }, se.useActionState = function(E, Z, A) {
    return ct.H.useActionState(E, Z, A);
  }, se.useCallback = function(E, Z) {
    return ct.H.useCallback(E, Z);
  }, se.useContext = function(E) {
    return ct.H.useContext(E);
  }, se.useDebugValue = function() {
  }, se.useDeferredValue = function(E, Z) {
    return ct.H.useDeferredValue(E, Z);
  }, se.useEffect = function(E, Z) {
    return ct.H.useEffect(E, Z);
  }, se.useEffectEvent = function(E) {
    return ct.H.useEffectEvent(E);
  }, se.useId = function() {
    return ct.H.useId();
  }, se.useImperativeHandle = function(E, Z, A) {
    return ct.H.useImperativeHandle(E, Z, A);
  }, se.useInsertionEffect = function(E, Z) {
    return ct.H.useInsertionEffect(E, Z);
  }, se.useLayoutEffect = function(E, Z) {
    return ct.H.useLayoutEffect(E, Z);
  }, se.useMemo = function(E, Z) {
    return ct.H.useMemo(E, Z);
  }, se.useOptimistic = function(E, Z) {
    return ct.H.useOptimistic(E, Z);
  }, se.useReducer = function(E, Z, A) {
    return ct.H.useReducer(E, Z, A);
  }, se.useRef = function(E) {
    return ct.H.useRef(E);
  }, se.useState = function(E) {
    return ct.H.useState(E);
  }, se.useSyncExternalStore = function(E, Z, A) {
    return ct.H.useSyncExternalStore(
      E,
      Z,
      A
    );
  }, se.useTransition = function() {
    return ct.H.useTransition();
  }, se.version = "19.3.1", se;
}
var Yg;
function Od() {
  return Yg || (Yg = 1, Ff.exports = Bb()), Ff.exports;
}
var St = Od(), Vf = { exports: {} }, wu = {}, Qf = { exports: {} }, Zf = {};
var Fg;
function Ub() {
  return Fg || (Fg = 1, (function(l) {
    function o(V, J) {
      var at = V.length;
      V.push(J);
      t: for (; 0 < at; ) {
        var vt = at - 1 >>> 1, Zt = V[vt];
        if (0 < c(Zt, J))
          V[vt] = J, V[at] = Zt, at = vt;
        else break t;
      }
    }
    function r(V) {
      return V.length === 0 ? null : V[0];
    }
    function s(V) {
      if (V.length === 0) return null;
      var J = V[0], at = V.pop();
      if (at !== J) {
        V[0] = at;
        t: for (var vt = 0, Zt = V.length, re = Zt >>> 1; vt < re; ) {
          var gt = 2 * (vt + 1) - 1, pt = V[gt], E = gt + 1, Z = V[E];
          if (0 > c(pt, at))
            E < Zt && 0 > c(Z, pt) ? (V[vt] = Z, V[E] = at, vt = E) : (V[vt] = pt, V[gt] = at, vt = gt);
          else if (E < Zt && 0 > c(Z, at))
            V[vt] = Z, V[E] = at, vt = E;
          else break t;
        }
      }
      return J;
    }
    function c(V, J) {
      var at = V.sortIndex - J.sortIndex;
      return at !== 0 ? at : V.id - J.id;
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
    var v = [], y = [], x = 1, p = null, w = 3, C = !1, B = !1, D = !1, K = !1, Y = typeof setTimeout == "function" ? setTimeout : null, _ = typeof clearTimeout == "function" ? clearTimeout : null, U = typeof setImmediate < "u" ? setImmediate : null;
    function H(V) {
      for (var J = r(y); J !== null; ) {
        if (J.callback === null) s(y);
        else if (J.startTime <= V)
          s(y), J.sortIndex = J.expirationTime, o(v, J);
        else break;
        J = r(y);
      }
    }
    function L(V) {
      if (D = !1, H(V), !B)
        if (r(v) !== null)
          B = !0, tt || (tt = !0, I());
        else {
          var J = r(y);
          J !== null && ft(L, J.startTime - V);
        }
    }
    var tt = !1, lt = -1, ct = 5, _t = -1;
    function Ut() {
      return K ? !0 : !(l.unstable_now() - _t < ct);
    }
    function Yt() {
      if (K = !1, tt) {
        var V = l.unstable_now();
        _t = V;
        var J = !0;
        try {
          t: {
            B = !1, D && (D = !1, _(lt), lt = -1), C = !0;
            var at = w;
            try {
              e: {
                for (H(V), p = r(v); p !== null && !(p.expirationTime > V && Ut()); ) {
                  var vt = p.callback;
                  if (typeof vt == "function") {
                    p.callback = null, w = p.priorityLevel;
                    var Zt = vt(
                      p.expirationTime <= V
                    );
                    if (V = l.unstable_now(), typeof Zt == "function") {
                      p.callback = Zt, H(V), J = !0;
                      break e;
                    }
                    p === r(v) && s(v), H(V);
                  } else s(v);
                  p = r(v);
                }
                if (p !== null) J = !0;
                else {
                  var re = r(y);
                  re !== null && ft(
                    L,
                    re.startTime - V
                  ), J = !1;
                }
              }
              break t;
            } finally {
              p = null, w = at, C = !1;
            }
            J = void 0;
          }
        } finally {
          J ? I() : tt = !1;
        }
      }
    }
    var I;
    if (typeof U == "function")
      I = function() {
        U(Yt);
      };
    else if (typeof MessageChannel < "u") {
      var $ = new MessageChannel(), wt = $.port2;
      $.port1.onmessage = Yt, I = function() {
        wt.postMessage(null);
      };
    } else
      I = function() {
        Y(Yt, 0);
      };
    function ft(V, J) {
      lt = Y(function() {
        V(l.unstable_now());
      }, J);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(V) {
      V.callback = null;
    }, l.unstable_forceFrameRate = function(V) {
      0 > V || 125 < V ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : ct = 0 < V ? Math.floor(1e3 / V) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return w;
    }, l.unstable_next = function(V) {
      switch (w) {
        case 1:
        case 2:
        case 3:
          var J = 3;
          break;
        default:
          J = w;
      }
      var at = w;
      w = J;
      try {
        return V();
      } finally {
        w = at;
      }
    }, l.unstable_requestPaint = function() {
      K = !0;
    }, l.unstable_runWithPriority = function(V, J) {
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
      var at = w;
      w = V;
      try {
        return J();
      } finally {
        w = at;
      }
    }, l.unstable_scheduleCallback = function(V, J, at) {
      var vt = l.unstable_now();
      switch (typeof at == "object" && at !== null ? (at = at.delay, at = typeof at == "number" && 0 < at ? vt + at : vt) : at = vt, V) {
        case 1:
          var Zt = -1;
          break;
        case 2:
          Zt = 250;
          break;
        case 5:
          Zt = 1073741823;
          break;
        case 4:
          Zt = 1e4;
          break;
        default:
          Zt = 5e3;
      }
      return Zt = at + Zt, V = {
        id: x++,
        callback: J,
        priorityLevel: V,
        startTime: at,
        expirationTime: Zt,
        sortIndex: -1
      }, at > vt ? (V.sortIndex = at, o(y, V), r(v) === null && V === r(y) && (D ? (_(lt), lt = -1) : D = !0, ft(L, at - vt))) : (V.sortIndex = Zt, o(v, V), B || C || (B = !0, tt || (tt = !0, I()))), V;
    }, l.unstable_shouldYield = Ut, l.unstable_wrapCallback = function(V) {
      var J = w;
      return function() {
        var at = w;
        w = J;
        try {
          return V.apply(this, arguments);
        } finally {
          w = at;
        }
      };
    };
  })(Zf)), Zf;
}
var Vg;
function Lb() {
  return Vg || (Vg = 1, Qf.exports = Ub()), Qf.exports;
}
var Kf = { exports: {} }, ga = {};
var Qg;
function kb() {
  if (Qg) return ga;
  Qg = 1;
  var l = Od();
  function o(x) {
    var p = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var w = 2; w < arguments.length; w++)
        p += "&args[]=" + encodeURIComponent(arguments[w]);
    }
    return "Minified React error #" + x + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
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
  }, c = /* @__PURE__ */ Symbol.for("react.portal"), d = /* @__PURE__ */ Symbol.for("react.recoverable"), h = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function m(x, p, w) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: C == null ? null : C === h ? h : "" + C,
      children: x,
      containerInfo: p,
      implementation: w
    };
  }
  var v = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(x, p) {
    if (x === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return ga.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = s, ga.browser = function(x) {
    return { $$typeof: d, _reason: x };
  }, ga.createPortal = function(x, p) {
    var w = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(o(299));
    return m(x, p, null, w);
  }, ga.flushSync = function(x) {
    var p = v.T, w = s.p;
    try {
      if (v.T = null, s.p = 2, x) return x();
    } finally {
      v.T = p, s.p = w, s.d.f();
    }
  }, ga.preconnect = function(x, p) {
    typeof x == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, s.d.C(x, p));
  }, ga.prefetchDNS = function(x) {
    typeof x == "string" && s.d.D(x);
  }, ga.preinit = function(x, p) {
    if (typeof x == "string" && p && typeof p.as == "string") {
      var w = p.as, C = y(w, p.crossOrigin), B = typeof p.integrity == "string" ? p.integrity : void 0, D = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      w === "style" ? s.d.S(
        x,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: C,
          integrity: B,
          fetchPriority: D
        }
      ) : w === "script" && s.d.X(x, {
        crossOrigin: C,
        integrity: B,
        fetchPriority: D,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, ga.preinitModule = function(x, p) {
    if (typeof x == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var w = y(
            p.as,
            p.crossOrigin
          );
          s.d.M(x, {
            crossOrigin: w,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && s.d.M(x);
  }, ga.preload = function(x, p) {
    if (typeof x == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var w = p.as, C = y(w, p.crossOrigin);
      s.d.L(x, w, {
        crossOrigin: C,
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
  }, ga.preloadModule = function(x, p) {
    if (typeof x == "string")
      if (p) {
        var w = y(p.as, p.crossOrigin);
        s.d.m(x, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: w,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else s.d.m(x);
  }, ga.requestFormReset = function(x) {
    s.d.r(x);
  }, ga.unstable_batchedUpdates = function(x, p) {
    return x(p);
  }, ga.useFormState = function(x, p, w) {
    return v.H.useFormState(x, p, w);
  }, ga.useFormStatus = function() {
    return v.H.useHostTransitionStatus();
  }, ga.version = "19.3.1", ga;
}
var Zg;
function ip() {
  if (Zg) return Kf.exports;
  Zg = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (o) {
        console.error(o);
      }
  }
  return l(), Kf.exports = kb(), Kf.exports;
}
var Kg;
function Hb() {
  if (Kg) return wu;
  Kg = 1;
  var l = Lb(), o = Od(), r = ip();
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
  function v(t) {
    if (d(t) !== t)
      throw Error(s(188));
  }
  function y(t) {
    var e = t.alternate;
    if (!e) {
      if (e = d(t), e === null) throw Error(s(188));
      return e !== t ? null : t;
    }
    for (var n = t, a = e; ; ) {
      var i = n.return;
      if (i === null) break;
      var u = i.alternate;
      if (u === null) {
        if (a = i.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (i.child === u.child) {
        for (u = i.child; u; ) {
          if (u === n) return v(i), t;
          if (u === a) return v(i), e;
          u = u.sibling;
        }
        throw Error(s(188));
      }
      if (n.return !== a.return) n = i, a = u;
      else {
        for (var f = !1, g = i.child; g; ) {
          if (g === n) {
            f = !0, n = i, a = u;
            break;
          }
          if (g === a) {
            f = !0, a = i, n = u;
            break;
          }
          g = g.sibling;
        }
        if (!f) {
          for (g = u.child; g; ) {
            if (g === n) {
              f = !0, n = u, a = i;
              break;
            }
            if (g === a) {
              f = !0, a = u, n = i;
              break;
            }
            g = g.sibling;
          }
          if (!f) throw Error(s(189));
        }
      }
      if (n.alternate !== a) throw Error(s(190));
    }
    if (n.tag !== 3) throw Error(s(188));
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
  function p(t, e, n, a, i, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && n(t, a, i, u) || (t.tag !== 22 || t.memoizedState === null) && (e || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        e,
        n,
        a,
        i,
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
  function C(t) {
    var e = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (e = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return e;
  }
  function B(t) {
    var e = [null, null], n = w(t);
    return n === null || D(
      e,
      t,
      n.child,
      { foundSelf: !1 }
    ), e;
  }
  function D(t, e, n, a) {
    for (; n !== null; ) {
      if (n === e) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return t[1] = n, !0;
        t[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && D(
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
  var Y = null, _ = null;
  function U(t, e, n) {
    return t === n ? !0 : t === e ? (Y = t, !0) : !1;
  }
  function H(t, e, n) {
    return t === n ? (_ = t, !1) : t === e ? (_ !== null && (Y = t), !0) : !1;
  }
  function L(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function tt(t, e, n) {
    for (var a = 0, i = t; i; i = n(i)) a++;
    i = 0;
    for (var u = e; u; u = n(u)) i++;
    for (; 0 < a - i; ) t = n(t), a--;
    for (; 0 < i - a; ) e = n(e), i--;
    for (; a--; ) {
      if (t === e || e !== null && t === e.alternate)
        return t;
      t = n(t), e = n(e);
    }
    return null;
  }
  var lt = Object.assign, ct = /* @__PURE__ */ Symbol.for("react.element"), _t = /* @__PURE__ */ Symbol.for("react.transitional.element"), Ut = /* @__PURE__ */ Symbol.for("react.portal"), Yt = /* @__PURE__ */ Symbol.for("react.fragment"), I = /* @__PURE__ */ Symbol.for("react.strict_mode"), $ = /* @__PURE__ */ Symbol.for("react.profiler"), wt = /* @__PURE__ */ Symbol.for("react.consumer"), ft = /* @__PURE__ */ Symbol.for("react.context"), V = /* @__PURE__ */ Symbol.for("react.forward_ref"), J = /* @__PURE__ */ Symbol.for("react.suspense"), at = /* @__PURE__ */ Symbol.for("react.suspense_list"), vt = /* @__PURE__ */ Symbol.for("react.memo"), Zt = /* @__PURE__ */ Symbol.for("react.lazy"), re = /* @__PURE__ */ Symbol.for("react.activity"), gt = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), pt = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), E = /* @__PURE__ */ Symbol.for("react.view_transition"), Z = /* @__PURE__ */ Symbol.for("react.recoverable"), A = Symbol.iterator;
  function dt(t) {
    return t === null || typeof t != "object" ? null : (t = A && t[A] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var Et = /* @__PURE__ */ Symbol.for("react.client.reference");
  function Tt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === Et ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Yt:
        return "Fragment";
      case $:
        return "Profiler";
      case I:
        return "StrictMode";
      case J:
        return "Suspense";
      case at:
        return "SuspenseList";
      case re:
        return "Activity";
      case E:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Ut:
          return "Portal";
        case ft:
          return t.displayName || "Context";
        case wt:
          return (t._context.displayName || "Context") + ".Consumer";
        case V:
          var e = t.render;
          return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case vt:
          return e = t.displayName || null, e !== null ? e : Tt(t.type) || "Memo";
        case Zt:
          e = t._payload, t = t._init;
          try {
            return Tt(t(e));
          } catch {
          }
      }
    return null;
  }
  var Ht = Array.isArray, ut = o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Rt = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Ue = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, st = [], Mn = -1;
  function Re(t) {
    return { current: t };
  }
  function Ae(t) {
    0 > Mn || (t.current = st[Mn], st[Mn] = null, Mn--);
  }
  function Ot(t, e) {
    Mn++, st[Mn] = t.current, t.current = e;
  }
  var It = Re(null), de = Re(null), ie = Re(null), Ke = Re(null);
  function Tn(t, e) {
    switch (Ot(ie, e), Ot(de, t), Ot(It, null), e.nodeType) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? $m(t) : 0;
        break;
      default:
        if (t = e.tagName, e = e.namespaceURI)
          e = $m(e), t = Jm(e, t);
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
    Ae(It), Ot(It, t);
  }
  function be() {
    Ae(It), Ae(de), Ae(ie);
  }
  function ce(t) {
    var e = t.memoizedState;
    e !== null && (wo._currentValue = e.memoizedState, Ot(Ke, t)), e = It.current;
    var n = Jm(e, t.type);
    e !== n && (Ot(de, t), Ot(It, n));
  }
  function Ge(t) {
    de.current === t && (Ae(It), Ae(de)), Ke.current === t && (Ae(Ke), wo._currentValue = Ue);
  }
  var Me, Fe;
  function $e(t) {
    if (Me === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        Me = e && e[1] || "", Fe = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Me + t + Fe;
  }
  var mn = !1;
  function Pt(t, e) {
    if (!t || mn) return "";
    mn = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (e) {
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
                } catch (Mt) {
                  var z = Mt;
                }
                Reflect.construct(t, [], P);
              } else {
                try {
                  P.call();
                } catch (Mt) {
                  z = Mt;
                }
                P = !1;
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
                  }), P = !0, new t();
                } finally {
                  P && (q !== void 0 ? Object.defineProperty(t.prototype, "props", q) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Mt) {
                z = Mt;
              }
              (P = t()) && typeof P.catch == "function" && P.catch(function() {
              });
            }
          } catch (Mt) {
            if (Mt && z && typeof Mt.stack == "string")
              return [Mt.stack, z.stack];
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
      var u = a.DetermineComponentFrameRoot(), f = u[0], g = u[1];
      if (f && g) {
        var M = f.split(`
`), N = g.split(`
`);
        for (i = a = 0; a < M.length && !M[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; i < N.length && !N[i].includes(
          "DetermineComponentFrameRoot"
        ); )
          i++;
        if (a === M.length || i === N.length)
          for (a = M.length - 1, i = N.length - 1; 1 <= a && 0 <= i && M[a] !== N[i]; )
            i--;
        for (; 1 <= a && 0 <= i; a--, i--)
          if (M[a] !== N[i]) {
            if (a !== 1 || i !== 1)
              do
                if (a--, i--, 0 > i || M[a] !== N[i]) {
                  var F = `
` + M[a].replace(" at new ", " at ");
                  return t.displayName && F.includes("<anonymous>") && (F = F.replace("<anonymous>", t.displayName)), F;
                }
              while (1 <= a && 0 <= i);
            break;
          }
      }
    } finally {
      mn = !1, Error.prepareStackTrace = n;
    }
    return (n = t ? t.displayName || t.name : "") ? $e(n) : "";
  }
  function Je(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return $e(t.type);
      case 16:
        return $e("Lazy");
      case 13:
        return t.child !== e && e !== null ? $e("Suspense Fallback") : $e("Suspense");
      case 19:
        return $e("SuspenseList");
      case 0:
      case 15:
        return Pt(t.type, !1);
      case 11:
        return Pt(t.type.render, !1);
      case 1:
        return Pt(t.type, !0);
      case 31:
        return $e("Activity");
      case 30:
        return $e("ViewTransition");
      default:
        return "";
    }
  }
  function on(t) {
    try {
      var e = "", n = null;
      do
        e += Je(t, n), n = t, t = t.return;
      while (t);
      return e;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var Kn = Object.prototype.hasOwnProperty, bn = l.unstable_scheduleCallback, In = l.unstable_cancelCallback, oa = l.unstable_shouldYield, nt = l.unstable_requestPaint, Nt = l.unstable_now, Bt = l.unstable_getCurrentPriorityLevel, oe = l.unstable_ImmediatePriority, ae = l.unstable_UserBlockingPriority, xe = l.unstable_NormalPriority, Gt = l.unstable_LowPriority, Vt = l.unstable_IdlePriority, Kt = l.log, qe = l.unstable_setDisableYieldValue, Ve = null, tn = null;
  function xn(t) {
    if (typeof Kt == "function" && qe(t), tn && typeof tn.setStrictMode == "function")
      try {
        tn.setStrictMode(Ve, t);
      } catch {
      }
  }
  var qt = Math.clz32 ? Math.clz32 : en, An = Math.log, un = Math.LN2;
  function en(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (An(t) / un | 0) | 0;
  }
  var sn = 256, We = 262144, gn = 4194304;
  function Cn(t) {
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
  function Bn(t, e, n) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var i = 0, u = t.suspendedLanes, f = t.pingedLanes;
    t = t.warmLanes;
    var g = a & 134217727;
    return g !== 0 ? (a = g & ~u, a !== 0 ? i = Cn(a) : (f &= g, f !== 0 ? i = Cn(f) : n || (n = g & ~t, n !== 0 && (i = Cn(n))))) : (g = a & ~u, g !== 0 ? i = Cn(g) : f !== 0 ? i = Cn(f) : n || (n = a & ~t, n !== 0 && (i = Cn(n)))), i === 0 ? 0 : e !== 0 && e !== i && (e & u) === 0 && (u = i & -i, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : i;
  }
  function wn(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function ua(t, e) {
    (e & 8) !== 0 && (e |= e & 32);
    var n = t.entangledLanes;
    if (n !== 0)
      for (t = t.entanglements, n &= e; 0 < n; ) {
        var a = 31 - qt(n), i = 1 << a;
        e |= t[a], n &= ~i;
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
  function va() {
    var t = gn;
    return gn <<= 1, (gn & 62914560) === 0 && (gn = 4194304), t;
  }
  function On(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function Rn(t, e) {
    t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function Qa(t, e, n, a, i, u) {
    var f = t.pendingLanes;
    t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
    var g = t.entanglements, M = t.expirationTimes, N = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var F = 31 - qt(n), P = 1 << F;
      g[F] = 0, M[F] = -1;
      var z = N[F];
      if (z !== null)
        for (N[F] = null, F = 0; F < z.length; F++) {
          var q = z[F];
          q !== null && (q.lane &= -536870913);
        }
      n &= ~P;
    }
    a !== 0 && we(t, a, 0), u !== 0 && i === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(f & ~e));
  }
  function we(t, e, n) {
    t.pendingLanes |= e, t.suspendedLanes &= ~e;
    var a = 31 - qt(e);
    t.entangledLanes |= e, t.entanglements[a] = t.entanglements[a] | 1073741824 | n & 261930;
  }
  function rn(t, e) {
    var n = t.entangledLanes |= e;
    for (t = t.entanglements; n; ) {
      var a = 31 - qt(n), i = 1 << a;
      i & e | t[a] & e && (t[a] |= e), n &= ~i;
    }
  }
  function Za(t, e) {
    var n = e & -e;
    return n = (n & 42) !== 0 ? 1 : sa(n), (n & (t.suspendedLanes | e)) !== 0 ? 0 : n;
  }
  function sa(t) {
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
  function Ba(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Ua() {
    var t = Rt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Dg(t.type));
  }
  function La(t, e) {
    var n = Rt.p;
    try {
      return Rt.p = t, e();
    } finally {
      Rt.p = n;
    }
  }
  var $n = Math.random().toString(36).slice(2), b = "__reactFiber$" + $n, S = "__reactProps$" + $n, G = "__reactContainer$" + $n, j = "__reactEvents$" + $n, T = "__reactListeners$" + $n, X = "__reactHandles$" + $n, Q = "__reactResources$" + $n, et = "__reactMarker$" + $n, yt = "__reactLoad$" + $n;
  function it(t) {
    delete t[b], delete t[S], delete t[T], delete t[X];
  }
  function ht(t) {
    var e;
    if (e = t[b]) return e;
    for (var n = t.parentNode; n; ) {
      if (e = n[G] || n[b]) {
        if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
          for (t = hg(t); t !== null; ) {
            if (n = t[b]) return n;
            t = hg(t);
          }
        return e;
      }
      t = n, n = t.parentNode;
    }
    return null;
  }
  function Lt(t) {
    if (t = t[b] || t[G]) {
      var e = t.tag;
      if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
        return t;
    }
    return null;
  }
  function zt(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(s(33));
  }
  function Ft(t) {
    var e = t[Q];
    return e || (e = t[Q] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), e;
  }
  function Wt(t) {
    t[et] = !0;
  }
  function Pe(t) {
    t[yt] = void 0;
  }
  var jt = /* @__PURE__ */ new Set(), cn = {};
  function Xe(t, e) {
    fn(t, e), fn(t + "Capture", e);
  }
  function fn(t, e) {
    for (cn[t] = e, t = 0; t < e.length; t++)
      jt.add(e[t]);
  }
  var vn = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), ve = {}, mt = {};
  function ot(t) {
    return Kn.call(mt, t) ? !0 : Kn.call(ve, t) ? !1 : vn.test(t) ? mt[t] = !0 : (ve[t] = !0, !1);
  }
  var rt = !1;
  function $t() {
    var t = rt;
    return rt = !1, t;
  }
  function ue(t, e, n) {
    if (ot(e))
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
  function ge(t, e, n) {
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
  function At(t, e, n, a) {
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
  function le(t) {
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
  function ee(t) {
    var e = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio");
  }
  function Xt(t, e, n) {
    var a = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      e
    );
    if (!t.hasOwnProperty(e) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var i = a.get, u = a.set;
      return Object.defineProperty(t, e, {
        configurable: !0,
        get: function() {
          return i.call(this);
        },
        set: function(f) {
          n = "" + f, u.call(this, f);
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
  function fe(t) {
    if (!t._valueTracker) {
      var e = ee(t) ? "checked" : "value";
      t._valueTracker = Xt(
        t,
        e,
        "" + t[e]
      );
    }
  }
  function Qt(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(), a = "";
    return t && (a = ee(t) ? t.checked ? "true" : "false" : t.value), t = a, t !== n ? (e.setValue(t), !0) : !1;
  }
  var he = /[\n"\\]/g;
  function ne(t) {
    return t.replace(
      he,
      function(e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function me(t, e, n, a, i, u, f, g) {
    t.name = "", f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"), e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + le(e)) : t.value !== "" + le(e) && (t.value = "" + le(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"), e != null ? f === "number" && t.value == e ? jn(t, le(t.value)) : jn(t, le(e)) : n != null ? jn(t, le(n)) : a != null && t.removeAttribute("value"), i == null && u != null && (t.defaultChecked = !!u), i != null && (t.checked = i && typeof i != "function" && typeof i != "symbol"), g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.name = "" + le(g) : t.removeAttribute("name");
  }
  function Se(t, e, n, a, i, u, f, g) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
      if (!(u !== "submit" && u !== "reset" || e != null)) {
        fe(t);
        return;
      }
      n = n != null ? "" + le(n) : "", e = e != null ? "" + le(e) : n, g || e === t.value || (t.value = e), t.defaultValue = e;
    }
    a = a ?? i, a = typeof a != "function" && typeof a != "symbol" && !!a, t.checked = g ? t.checked : !!a, t.defaultChecked = !!a, f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f), fe(t);
  }
  function jn(t, e) {
    t.defaultValue !== "" + e && (t.defaultValue = "" + e);
  }
  function Nn(t, e, n, a) {
    if (t = t.options, e) {
      e = {};
      for (var i = 0; i < n.length; i++)
        e["$" + n[i]] = !0;
      for (n = 0; n < t.length; n++)
        i = e.hasOwnProperty("$" + t[n].value), t[n].selected !== i && (t[n].selected = i), i && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + le(n), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === n) {
          t[i].selected = !0, a && (t[i].defaultSelected = !0);
          return;
        }
        e !== null || t[i].disabled || (e = t[i]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function ta(t, e, n) {
    if (e != null && (e = "" + le(e), e !== t.value && (t.value = e), n == null)) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + le(n) : "";
  }
  function pa(t, e, n, a) {
    if (e == null) {
      if (a != null) {
        if (n != null) throw Error(s(92));
        if (Ht(a)) {
          if (1 < a.length) throw Error(s(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), e = n;
    }
    n = le(e), t.defaultValue = n, a = t.textContent, a === n && a !== "" && a !== null && (t.value = a), fe(t);
  }
  function ra(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Un = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Te(t, e, n) {
    var a = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : a ? t.setProperty(e, n) : typeof n != "number" || n === 0 || Un.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px";
  }
  function ea(t, e, n) {
    if (e != null && typeof e != "object")
      throw Error(s(62));
    if (t = t.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || e != null && e.hasOwnProperty(a) || (a.indexOf("--") === 0 ? t.setProperty(a, "") : a === "float" ? t.cssFloat = "" : t[a] = "", rt = !0);
      for (var i in e)
        a = e[i], e.hasOwnProperty(i) && n[i] !== a && (Te(t, i, a), rt = !0);
    } else
      for (var u in e)
        e.hasOwnProperty(u) && Te(t, u, e[u]);
  }
  function Jn(t) {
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
  var ya = /* @__PURE__ */ new Map([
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
  ]), Wn = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function pn(t) {
    return Wn.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function _e() {
  }
  var Le = null;
  function na(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var ke = null, bt = null;
  function Qe(t) {
    var e = Lt(t);
    if (e && (t = e.stateNode)) {
      var n = t[S] || null;
      t: switch (t = e.stateNode, e.type) {
        case "input":
          if (me(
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
              'input[name="' + ne(
                "" + e
              ) + '"][type="radio"]'
            ), e = 0; e < n.length; e++) {
              var a = n[e];
              if (a !== t && a.form === t.form) {
                var i = a[S] || null;
                if (!i) throw Error(s(90));
                me(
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
              a = n[e], a.form === t.form && Qt(a);
          }
          break t;
        case "textarea":
          ta(t, n.value, n.defaultValue);
          break t;
        case "select":
          e = n.value, e != null && Nn(t, !!n.multiple, e, !1);
      }
    }
  }
  var Oe = !1;
  function Ne(t, e, n) {
    if (Oe) return t(e, n);
    Oe = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (Oe = !1, (ke !== null || bt !== null) && (Bs(), ke && (e = ke, t = bt, bt = ke = null, Qe(e), t)))
        for (e = 0; e < t.length; e++) Qe(t[e]);
    }
  }
  function Xn(t, e) {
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
  var je = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Yn = !1;
  if (je)
    try {
      var Ka = {};
      Object.defineProperty(Ka, "passive", {
        get: function() {
          Yn = !0;
        }
      }), window.addEventListener("test", Ka, Ka), window.removeEventListener("test", Ka, Ka);
    } catch {
      Yn = !1;
    }
  var Aa = null, Ca = null, ka = null;
  function ql() {
    if (ka) return ka;
    var t, e = Ca, n = e.length, a, i = "value" in Aa ? Aa.value : Aa.textContent, u = i.length;
    for (t = 0; t < n && e[t] === i[t]; t++) ;
    var f = n - t;
    for (a = 1; a <= f && e[n - a] === i[u - a]; a++) ;
    return ka = i.slice(t, 1 < a ? 1 - a : void 0);
  }
  function gi(t) {
    var e = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function ku() {
    return !0;
  }
  function Qd() {
    return !1;
  }
  function Sa(t) {
    function e(n, a, i, u, f) {
      this._reactName = n, this._targetInst = i, this.type = a, this.nativeEvent = u, this.target = f, this.currentTarget = null;
      for (var g in t)
        t.hasOwnProperty(g) && (n = t[g], this[g] = n ? n(u) : u[g]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? ku : Qd, this.isPropagationStopped = Qd, this;
    }
    return lt(e.prototype, {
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
  var Xl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Hu = Sa(Xl), Bo = lt({}, Xl, { view: 0, detail: 0 }), a1 = Sa(Bo), Ar, Cr, Uo, qu = lt({}, Bo, {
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
    getModifierState: _r,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== Uo && (Uo && t.type === "mousemove" ? (Ar = t.screenX - Uo.screenX, Cr = t.screenY - Uo.screenY) : Cr = Ar = 0, Uo = t), Ar);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Cr;
    }
  }), Zd = Sa(qu), l1 = lt({}, qu, { dataTransfer: 0 }), i1 = Sa(l1), o1 = lt({}, Bo, { relatedTarget: 0 }), zr = Sa(o1), u1 = lt({}, Xl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), s1 = Sa(u1), r1 = lt({}, Xl, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), c1 = Sa(r1), f1 = lt({}, Xl, { data: 0 }), Kd = Sa(f1), d1 = {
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
  }, h1 = {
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
  }, m1 = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function g1(t) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(t) : (t = m1[t]) ? !!e[t] : !1;
  }
  function _r() {
    return g1;
  }
  var v1 = lt({}, Bo, {
    key: function(t) {
      if (t.key) {
        var e = d1[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress" ? (t = gi(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? h1[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: _r,
    charCode: function(t) {
      return t.type === "keypress" ? gi(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? gi(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), p1 = Sa(v1), y1 = lt({}, qu, {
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
  }), $d = Sa(y1), b1 = lt({}, Xl, { submitter: 0 }), x1 = Sa(b1), w1 = lt({}, Bo, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: _r
  }), S1 = Sa(w1), E1 = lt({}, Xl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), M1 = Sa(E1), T1 = lt({}, qu, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), R1 = Sa(T1), A1 = lt({}, Xl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), C1 = Sa(A1), z1 = [9, 13, 27, 32], Or = je && "CompositionEvent" in window, Lo = null;
  je && "documentMode" in document && (Lo = document.documentMode);
  var _1 = je && "TextEvent" in window && !Lo, Jd = je && (!Or || Lo && 8 < Lo && 11 >= Lo), Wd = " ", Pd = !1;
  function Id(t, e) {
    switch (t) {
      case "keyup":
        return z1.indexOf(e.keyCode) !== -1;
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
  function th(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var ji = !1;
  function O1(t, e) {
    switch (t) {
      case "compositionend":
        return th(e);
      case "keypress":
        return e.which !== 32 ? null : (Pd = !0, Wd);
      case "textInput":
        return t = e.data, t === Wd && Pd ? null : t;
      default:
        return null;
    }
  }
  function N1(t, e) {
    if (ji)
      return t === "compositionend" || !Or && Id(t, e) ? (t = ql(), ka = Ca = Aa = null, ji = !1, t) : null;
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
        return Jd && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var D1 = {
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
  function eh(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!D1[t.type] : e === "textarea";
  }
  function nh(t, e, n, a) {
    ke ? bt ? bt.push(a) : bt = [a] : ke = a, e = Xs(e, "onChange"), 0 < e.length && (n = new Hu(
      "onChange",
      "change",
      null,
      n,
      a
    ), t.push({ event: n, listeners: e }));
  }
  var ko = null, Ho = null;
  function B1(t) {
    Ym(t, 0);
  }
  function Xu(t) {
    var e = zt(t);
    if (Qt(e)) return t;
  }
  function ah(t, e) {
    if (t === "change") return e;
  }
  var lh = !1;
  if (je) {
    var Nr;
    if (je) {
      var Dr = "oninput" in document;
      if (!Dr) {
        var ih = document.createElement("div");
        ih.setAttribute("oninput", "return;"), Dr = typeof ih.oninput == "function";
      }
      Nr = Dr;
    } else Nr = !1;
    lh = Nr && (!document.documentMode || 9 < document.documentMode);
  }
  function oh() {
    ko && (ko.detachEvent("onpropertychange", uh), Ho = ko = null);
  }
  function uh(t) {
    if (t.propertyName === "value" && Xu(Ho)) {
      var e = [];
      nh(
        e,
        Ho,
        t,
        na(t)
      ), Ne(B1, e);
    }
  }
  function U1(t, e, n) {
    t === "focusin" ? (oh(), ko = e, Ho = n, ko.attachEvent("onpropertychange", uh)) : t === "focusout" && oh();
  }
  function L1(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Xu(Ho);
  }
  function k1(t, e) {
    if (t === "click") return Xu(e);
  }
  function H1(t, e) {
    if (t === "input" || t === "change")
      return Xu(e);
  }
  function q1(t, e) {
    return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e;
  }
  var Ha = typeof Object.is == "function" ? Object.is : q1;
  function qo(t, e) {
    if (Ha(t, e)) return !0;
    if (typeof t != "object" || t === null || typeof e != "object" || e === null)
      return !1;
    var n = Object.keys(t), a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var i = n[a];
      if (!Kn.call(e, i) || !Ha(t[i], e[i]))
        return !1;
    }
    return !0;
  }
  function Br(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function sh(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function rh(t, e) {
    var n = sh(t);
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
      n = sh(n);
    }
  }
  function ch(t, e) {
    return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? ch(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1;
  }
  function fh(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var e = Br(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Br(t.document);
    }
    return e;
  }
  function Ur(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true");
  }
  var X1 = je && "documentMode" in document && 11 >= document.documentMode, Yi = null, Lr = null, Xo = null, kr = !1;
  function dh(t, e, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    kr || Yi == null || Yi !== Br(a) || (a = Yi, "selectionStart" in a && Ur(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Xo && qo(Xo, a) || (Xo = a, a = Xs(Lr, "onSelect"), 0 < a.length && (e = new Hu(
      "onSelect",
      "select",
      null,
      e,
      n
    ), t.push({ event: e, listeners: a }), e.target = Yi)));
  }
  function vi(t, e) {
    var n = {};
    return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n;
  }
  var Fi = {
    animationend: vi("Animation", "AnimationEnd"),
    animationiteration: vi("Animation", "AnimationIteration"),
    animationstart: vi("Animation", "AnimationStart"),
    transitionrun: vi("Transition", "TransitionRun"),
    transitionstart: vi("Transition", "TransitionStart"),
    transitioncancel: vi("Transition", "TransitionCancel"),
    transitionend: vi("Transition", "TransitionEnd")
  }, Hr = {}, hh = {};
  je && (hh = document.createElement("div").style, "AnimationEvent" in window || (delete Fi.animationend.animation, delete Fi.animationiteration.animation, delete Fi.animationstart.animation), "TransitionEvent" in window || delete Fi.transitionend.transition);
  function pi(t) {
    if (Hr[t]) return Hr[t];
    if (!Fi[t]) return t;
    var e = Fi[t], n;
    for (n in e)
      if (e.hasOwnProperty(n) && n in hh)
        return Hr[t] = e[n];
    return t;
  }
  var mh = pi("animationend"), gh = pi("animationiteration"), vh = pi("animationstart"), G1 = pi("transitionrun"), j1 = pi("transitionstart"), Y1 = pi("transitioncancel"), ph = pi("transitionend"), yh = /* @__PURE__ */ new Map(), qr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  qr.push("scrollEnd");
  function ul(t, e) {
    yh.set(t, e), Xe(e, [t]);
  }
  var F1 = 0;
  function Tl(t, e) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (e.autoName !== null) return e.autoName;
    t = fl.identifierPrefix;
    var n = F1++;
    return t = "_" + t + "t_" + n.toString(32) + "_", e.autoName = t;
  }
  function bh(t) {
    if (t == null || typeof t == "string")
      return t;
    var e = null, n = co;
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
  function Rl(t, e) {
    return t = bh(t), e = bh(e), e == null ? t === "auto" ? null : t : e === "auto" ? null : e;
  }
  var Gu = typeof reportError == "function" ? reportError : function(t) {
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
  }, $a = [], Vi = 0, Xr = 0;
  function ju() {
    for (var t = Vi, e = Xr = Vi = 0; e < t; ) {
      var n = $a[e];
      $a[e++] = null;
      var a = $a[e];
      $a[e++] = null;
      var i = $a[e];
      $a[e++] = null;
      var u = $a[e];
      if ($a[e++] = null, a !== null && i !== null) {
        var f = a.pending;
        f === null ? i.next = i : (i.next = f.next, f.next = i), a.pending = i;
      }
      u !== 0 && xh(n, i, u);
    }
  }
  function Yu(t, e, n, a) {
    $a[Vi++] = t, $a[Vi++] = e, $a[Vi++] = n, $a[Vi++] = a, Xr |= a, t.lanes |= a, t = t.alternate, t !== null && (t.lanes |= a);
  }
  function Gr(t, e, n, a) {
    return Yu(t, e, n, a), Fu(t);
  }
  function yi(t, e) {
    return Yu(t, null, null, e), Fu(t);
  }
  function xh(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var i = !1, u = t.return; u !== null; )
      u.childLanes |= n, a = u.alternate, a !== null && (a.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (i = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, i && e !== null && (i = 31 - qt(n), t = u.hiddenUpdates, a = t[i], a === null ? t[i] = [e] : a.push(e), e.lane = n | 536870912), u) : null;
  }
  function Fu(t) {
    if (50 < su)
      throw su = 0, Ds = null, Error(s(185));
    for (var e = t.return; e !== null; )
      t = e, e = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var Qi = {};
  function V1(t, e, n, a) {
    this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function za(t, e, n, a) {
    return new V1(t, e, n, a);
  }
  function jr(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function Al(t, e) {
    var n = t.alternate;
    return n === null ? (n = za(
      t.tag,
      e,
      t.key,
      t.mode
    ), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 1206910976, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n;
  }
  function wh(t, e) {
    t.flags &= 1206910978;
    var n = t.alternate;
    return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
      lanes: e.lanes,
      firstContext: e.firstContext
    }), t;
  }
  function Vu(t, e, n, a, i, u) {
    var f = 0;
    if (a = t, typeof a == "function") jr(a) && (f = 1);
    else if (typeof a == "string")
      f = bb(
        t,
        n,
        It.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (a) {
        case re:
          return t = za(31, n, e, i), t.elementType = re, t.lanes = u, t;
        case Yt:
          return bi(n.children, i, u, e);
        case I:
          f = 8, i |= 24;
          break;
        case $:
          return t = za(12, n, e, i | 2), t.elementType = $, t.lanes = u, t;
        case J:
          return t = za(13, n, e, i), t.elementType = J, t.lanes = u, t;
        case at:
          return t = za(19, n, e, i), t.elementType = at, t.lanes = u, t;
        case gt:
        case E:
          return t = i | 32, t = za(30, n, e, t), t.elementType = E, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ft:
                f = 10;
                break t;
              case wt:
                f = 9;
                break t;
              case V:
                f = 11;
                break t;
              case vt:
                f = 14;
                break t;
              case Zt:
                f = 16, a = null;
                break t;
            }
          f = 29, n = Error(
            s(130, t === null ? "null" : typeof t, "")
          ), a = null;
      }
    return e = za(f, n, e, i), e.elementType = t, e.type = a, e.lanes = u, e;
  }
  function bi(t, e, n, a) {
    return t = za(7, t, a, e), t.lanes = n, t;
  }
  function Yr(t, e, n) {
    return t = za(6, t, null, e), t.lanes = n, t;
  }
  function Sh(t) {
    var e = za(18, null, null, 0);
    return e.stateNode = t, e;
  }
  function Fr(t, e, n) {
    return e = za(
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
  var Eh = /* @__PURE__ */ new WeakMap();
  function Ja(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = Eh.get(t);
      return n !== void 0 ? n : (e = {
        value: t,
        source: e,
        stack: on(e)
      }, Eh.set(t, e), e);
    }
    return {
      value: t,
      source: e,
      stack: on(e)
    };
  }
  var Zi = [], Ki = 0, Qu = null, Go = 0, Wa = [], Pa = 0, Gl = null, hl = 1, ml = "";
  function Cl(t, e) {
    Zi[Ki++] = Go, Zi[Ki++] = Qu, Qu = t, Go = e;
  }
  function Mh(t, e, n) {
    Wa[Pa++] = hl, Wa[Pa++] = ml, Wa[Pa++] = Gl, Gl = t;
    var a = hl;
    t = ml;
    var i = 32 - qt(a) - 1;
    a &= ~(1 << i), n += 1;
    var u = 32 - qt(e) + i;
    if (30 < u) {
      var f = i - i % 5;
      u = (a & (1 << f) - 1).toString(32), a >>= f, i -= f, hl = 1 << 32 - qt(e) + i | n << i | a, ml = u + t;
    } else
      hl = 1 << u | n << i | a, ml = t;
  }
  function Zu(t) {
    t.return !== null && (Cl(t, 1), Mh(t, 1, 0));
  }
  function Vr(t) {
    for (; t === Qu; )
      Qu = Zi[--Ki], Zi[Ki] = null, Go = Zi[--Ki], Zi[Ki] = null;
    for (; t === Gl; )
      Gl = Wa[--Pa], Wa[Pa] = null, ml = Wa[--Pa], Wa[Pa] = null, hl = Wa[--Pa], Wa[Pa] = null;
  }
  function Th(t, e) {
    Wa[Pa++] = hl, Wa[Pa++] = ml, Wa[Pa++] = Gl, hl = e.id, ml = e.overflow, Gl = t;
  }
  var aa = null, Sn = null, Ee = !1, jl = null, Ia = !1, Qr = Error(s(519));
  function Yl(t) {
    var e = Error(
      s(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw jo(Ja(e, t)), Qr;
  }
  function Rh(t) {
    var e = t.stateNode, n = t.type, a = t.memoizedProps;
    switch (e[b] = t, e[S] = a, n) {
      case "dialog":
        ze("cancel", e), ze("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ze("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < cu.length; n++)
          ze(cu[n], e);
        break;
      case "source":
        ze("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ze("error", e), ze("load", e);
        break;
      case "details":
        ze("toggle", e);
        break;
      case "input":
        ze("invalid", e), Se(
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
        ze("invalid", e);
        break;
      case "textarea":
        ze("invalid", e), pa(e, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || a.suppressHydrationWarning === !0 || Zm(e.textContent, n) ? (a.popover != null && (ze("beforetoggle", e), ze("toggle", e)), a.onScroll != null && ze("scroll", e), a.onScrollEnd != null && ze("scrollend", e), a.onClick != null && (e.onclick = _e), e = !0) : e = !1, e || Yl(t, !0);
  }
  function Ku(t) {
    for (aa = t.return; aa; )
      switch (aa.tag) {
        case 5:
        case 31:
        case 13:
          Ia = !1;
          return;
        case 27:
        case 3:
          Ia = !0;
          return;
        default:
          aa = aa.return;
      }
  }
  function $i(t) {
    if (t !== aa) return !1;
    if (!Ee) return Ku(t), Ee = !0, !1;
    var e = t.tag, n;
    if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Ef(t.type, t.memoizedProps)), n = !n), n && Sn && Yl(t), Ku(t), e === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Sn = dg(t);
    } else if (e === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(317));
      Sn = dg(t);
    } else
      e === 27 ? (e = Sn, ii(t.type) ? (t = Nf, Nf = null, Sn = t) : Sn = e) : Sn = aa ? el(t.stateNode.nextSibling) : null;
    return !0;
  }
  function xi() {
    Sn = aa = null, Ee = !1;
  }
  function Zr() {
    var t = jl;
    return t !== null && (Na === null ? Na = t : Na.push.apply(
      Na,
      t
    ), jl = null), t;
  }
  function jo(t) {
    jl === null ? jl = [t] : jl.push(t);
  }
  var Kr = Re(null), wi = null, zl = null;
  function Fl(t, e, n) {
    Ot(Kr, e._currentValue), e._currentValue = n;
  }
  function _l(t) {
    t._currentValue = Kr.current, Ae(Kr);
  }
  function $u(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if ((t.childLanes & e) !== e ? (t.childLanes |= e, a !== null && (a.childLanes |= e)) : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e), t === n) break;
      t = t.return;
    }
  }
  function $r(t, e, n, a) {
    var i = t.child;
    for (i !== null && (i.return = t); i !== null; ) {
      var u = i.dependencies;
      if (u !== null) {
        var f = i.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var g = u;
          u = i;
          for (var M = 0; M < e.length; M++)
            if (g.context === e[M]) {
              u.lanes |= n, g = u.alternate, g !== null && (g.lanes |= n), $u(
                u.return,
                n,
                t
              ), a || (f = null);
              break t;
            }
          u = g.next;
        }
      } else if (i.tag === 18) {
        if (f = i.return, f === null) throw Error(s(341));
        f.lanes |= n, u = f.alternate, u !== null && (u.lanes |= n), $u(f, n, t), f = null;
      } else
        i.tag === 13 && i.memoizedState !== null && i.memoizedState.dehydrated === null ? (i.lanes |= n, f = i.alternate, f !== null && (f.lanes |= n), $u(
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
  function Si(t, e, n, a) {
    t = null;
    for (var i = e, u = !1; i !== null; ) {
      if (!u) {
        if ((i.flags & 524288) !== 0) u = !0;
        else if ((i.flags & 262144) !== 0) break;
      }
      if (i.tag === 10) {
        var f = i.alternate;
        if (f === null) throw Error(s(387));
        if (f = f.memoizedProps, f !== null) {
          var g = i.type;
          Ha(i.pendingProps.value, f.value) || (t !== null ? t.push(g) : t = [g]);
        }
      } else if (i === Ke.current) {
        if (f = i.alternate, f === null) throw Error(s(387));
        f.memoizedState.memoizedState !== i.memoizedState.memoizedState && (t !== null ? t.push(wo) : t = [wo]);
      }
      i = i.return;
    }
    return t !== null && $r(
      e,
      t,
      n,
      a
    ), e.flags |= 262144, t !== null;
  }
  function Ju(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Ha(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function Ei(t) {
    wi = t, zl = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function ca(t) {
    return Ah(wi, t);
  }
  function Wu(t, e) {
    return wi === null && Ei(t), Ah(t, e);
  }
  function Ah(t, e) {
    var n = e._currentValue;
    if (e = { context: e, memoizedValue: n, next: null }, zl === null) {
      if (t === null) throw Error(s(308));
      zl = e, t.dependencies = { lanes: 0, firstContext: e }, t.flags |= 524288;
    } else zl = zl.next = e;
    return n;
  }
  var Q1 = typeof AbortController < "u" ? AbortController : function() {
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
  }, Z1 = l.unstable_scheduleCallback, K1 = l.unstable_NormalPriority, Fn = {
    $$typeof: ft,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Jr() {
    return {
      controller: new Q1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Yo(t) {
    t.refCount--, t.refCount === 0 && Z1(K1, function() {
      t.controller.abort();
    });
  }
  function Ch(t, e) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var n = t.transitionTypes;
      for (n === null && (n = t.transitionTypes = []), t = 0; t < e.length; t++) {
        var a = e[t];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Fo = null;
  function $1(t) {
    var e = t.transitionTypes;
    return t.transitionTypes = null, e;
  }
  var Vo = null, Wr = 0, Mi = 0, Ji = null;
  function J1(t, e) {
    if (Vo === null) {
      var n = Vo = [];
      Wr = 0, Mi = mf(), Ji = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return Wr++, e.then(zh, zh), e;
  }
  function zh() {
    if (--Wr === 0 && (Fo = null, Vo !== null)) {
      Ji !== null && (Ji.status = "fulfilled");
      var t = Vo;
      Vo = null, Mi = 0, Ji = null;
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function W1(t, e) {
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
  var _h = ut.S;
  ut.S = function(t, e) {
    if (Sm = Nt(), typeof e == "object" && e !== null && typeof e.then == "function" && J1(t, e), Fo !== null)
      for (var n = go; n !== null; )
        Ch(n, Fo), n = n.next;
    if (n = t.types, n !== null) {
      for (var a = go; a !== null; )
        Ch(a, n), a = a.next;
      if (Mi !== 0) {
        a = Fo, a === null && (a = Fo = []);
        for (var i = 0; i < n.length; i++) {
          var u = n[i];
          a.indexOf(u) === -1 && a.push(u);
        }
      }
    }
    _h !== null && _h(t, e);
  };
  var Ti = Re(null);
  function Pr() {
    var t = Ti.current;
    return t !== null ? t : yn.pooledCache;
  }
  function Pu(t, e) {
    e === null ? Ot(Ti, Ti.current) : Ot(Ti, e.pool);
  }
  function Oh() {
    var t = Pr();
    return t === null ? null : { parent: Fn._currentValue, pool: t };
  }
  var Wi = Error(s(460)), Ir = Error(s(474)), Iu = Error(s(542)), ts = { then: function() {
  } };
  function Nh(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Dh(t, e, n) {
    switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(_e, _e), e = n), e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw t = e.reason, Uh(t), t === void 0 && !("reason" in e) ? Error(s(600)) : t;
      default:
        if (typeof e.status == "string") e.then(_e, _e);
        else {
          if (t = yn, t !== null && 100 < t.shellSuspendCounter)
            throw Error(s(482));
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
            throw t = e.reason, Uh(t), t;
        }
        throw Ai = e, Wi;
    }
  }
  function Ri(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Ai = n, Wi) : n;
    }
  }
  var Ai = null;
  function Bh() {
    if (Ai === null) throw Error(s(459));
    var t = Ai;
    return Ai = null, t;
  }
  function Uh(t) {
    if (t === Wi || t === Iu)
      throw Error(s(483));
  }
  var Pi = null, Qo = 0;
  function es(t) {
    var e = Qo;
    return Qo += 1, Pi === null && (Pi = []), Dh(Pi, t, e);
  }
  function Vl(t, e) {
    e = e.props.ref, t.ref = e !== void 0 ? e : null;
  }
  function ns(t, e) {
    throw e.$$typeof === ct ? Error(s(525)) : (t = Object.prototype.toString.call(e), Error(
      s(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t
      )
    ));
  }
  function Lh(t) {
    function e(O, R) {
      if (t) {
        var k = O.deletions;
        k === null ? (O.deletions = [R], O.flags |= 16) : k.push(R);
      }
    }
    function n(O, R) {
      if (!t) return null;
      for (; R !== null; )
        e(O, R), R = R.sibling;
      return null;
    }
    function a(O) {
      for (var R = /* @__PURE__ */ new Map(); O !== null; )
        O.key === null ? R.set(O.index, O) : R.set(O.key, O), O = O.sibling;
      return R;
    }
    function i(O, R) {
      return O = Al(O, R), O.index = 0, O.sibling = null, O;
    }
    function u(O, R, k) {
      return O.index = k, t ? (k = O.alternate, k !== null ? (k = k.index, k < R ? (O.flags |= 2, R) : k) : (O.flags |= 134217730, R)) : (O.flags |= 1048576, R);
    }
    function f(O) {
      return t && O.alternate === null && (O.flags |= 134217730), O;
    }
    function g(O, R, k, W) {
      return R === null || R.tag !== 6 ? (R = Yr(k, O.mode, W), R.return = O, R) : (R = i(R, k), R.return = O, R);
    }
    function M(O, R, k, W) {
      var Dt = k.type;
      return Dt === Yt ? (O = F(
        O,
        R,
        k.props.children,
        W,
        k.key
      ), Vl(O, k), O) : R !== null && (R.elementType === Dt || typeof Dt == "object" && Dt !== null && Dt.$$typeof === Zt && Ri(Dt) === R.type) ? (R = i(R, k.props), Vl(R, k), R.return = O, R) : (R = Vu(
        k.type,
        k.key,
        k.props,
        null,
        O.mode,
        W
      ), Vl(R, k), R.return = O, R);
    }
    function N(O, R, k, W) {
      return R === null || R.tag !== 4 || R.stateNode.containerInfo !== k.containerInfo || R.stateNode.implementation !== k.implementation ? (R = Fr(k, O.mode, W), R.return = O, R) : (R = i(R, k.children || []), R.return = O, R);
    }
    function F(O, R, k, W, Dt) {
      return R === null || R.tag !== 7 ? (R = bi(
        k,
        O.mode,
        W,
        Dt
      ), R.return = O, R) : (R = i(R, k), R.return = O, R);
    }
    function P(O, R, k) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return R = Yr(
          "" + R,
          O.mode,
          k
        ), R.return = O, R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case _t:
            return k = Vu(
              R.type,
              R.key,
              R.props,
              null,
              O.mode,
              k
            ), Vl(k, R), k.return = O, k;
          case Ut:
            return R = Fr(
              R,
              O.mode,
              k
            ), R.return = O, R;
          case Zt:
            return R = Ri(R), P(O, R, k);
        }
        if (Ht(R) || dt(R))
          return R = bi(
            R,
            O.mode,
            k,
            null
          ), R.return = O, R;
        if (typeof R.then == "function")
          return P(O, es(R), k);
        if (R.$$typeof === ft)
          return P(
            O,
            Wu(O, R),
            k
          );
        ns(O, R);
      }
      return null;
    }
    function z(O, R, k, W) {
      var Dt = R !== null ? R.key : null;
      if (typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint")
        return Dt !== null ? null : g(O, R, "" + k, W);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case _t:
            return k.key === Dt ? M(O, R, k, W) : null;
          case Ut:
            return k.key === Dt ? N(O, R, k, W) : null;
          case Zt:
            return k = Ri(k), z(O, R, k, W);
        }
        if (Ht(k) || dt(k))
          return Dt !== null ? null : F(O, R, k, W, null);
        if (typeof k.then == "function")
          return z(
            O,
            R,
            es(k),
            W
          );
        if (k.$$typeof === ft)
          return z(
            O,
            R,
            Wu(O, k),
            W
          );
        ns(O, k);
      }
      return null;
    }
    function q(O, R, k, W, Dt) {
      if (typeof W == "string" && W !== "" || typeof W == "number" || typeof W == "bigint")
        return O = O.get(k) || null, g(R, O, "" + W, Dt);
      if (typeof W == "object" && W !== null) {
        switch (W.$$typeof) {
          case _t:
            return O = O.get(
              W.key === null ? k : W.key
            ) || null, M(R, O, W, Dt);
          case Ut:
            return O = O.get(
              W.key === null ? k : W.key
            ) || null, N(R, O, W, Dt);
          case Zt:
            return W = Ri(W), q(
              O,
              R,
              k,
              W,
              Dt
            );
        }
        if (Ht(W) || dt(W))
          return O = O.get(k) || null, F(R, O, W, Dt, null);
        if (typeof W.then == "function")
          return q(
            O,
            R,
            k,
            es(W),
            Dt
          );
        if (W.$$typeof === ft)
          return q(
            O,
            R,
            k,
            Wu(R, W),
            Dt
          );
        ns(R, W);
      }
      return null;
    }
    function Mt(O, R, k, W) {
      for (var Dt = null, Be = null, Jt = R, te = R = 0, Zn = null; Jt !== null && te < k.length; te++) {
        Jt.index > te ? (Zn = Jt, Jt = null) : Zn = Jt.sibling;
        var He = z(
          O,
          Jt,
          k[te],
          W
        );
        if (He === null) {
          Jt === null && (Jt = Zn);
          break;
        }
        t && Jt && He.alternate === null && e(O, Jt), R = u(He, R, te), Be === null ? Dt = He : Be.sibling = He, Be = He, Jt = Zn;
      }
      if (te === k.length)
        return n(O, Jt), Ee && Cl(O, te), Dt;
      if (Jt === null) {
        for (; te < k.length; te++)
          Jt = P(O, k[te], W), Jt !== null && (R = u(
            Jt,
            R,
            te
          ), Be === null ? Dt = Jt : Be.sibling = Jt, Be = Jt);
        return Ee && Cl(O, te), Dt;
      }
      for (Jt = a(Jt); te < k.length; te++)
        Zn = q(
          Jt,
          O,
          te,
          k[te],
          W
        ), Zn !== null && (t && (He = Zn.alternate, He !== null && Jt.delete(He.key === null ? te : He.key)), R = u(
          Zn,
          R,
          te
        ), Be === null ? Dt = Zn : Be.sibling = Zn, Be = Zn);
      return t && Jt.forEach(function(ci) {
        return e(O, ci);
      }), Ee && Cl(O, te), Dt;
    }
    function kt(O, R, k, W) {
      if (k == null) throw Error(s(151));
      for (var Dt = null, Be = null, Jt = R, te = R = 0, Zn = null, He = k.next(); Jt !== null && !He.done; te++, He = k.next()) {
        Jt.index > te ? (Zn = Jt, Jt = null) : Zn = Jt.sibling;
        var ci = z(O, Jt, He.value, W);
        if (ci === null) {
          Jt === null && (Jt = Zn);
          break;
        }
        t && Jt && ci.alternate === null && e(O, Jt), R = u(ci, R, te), Be === null ? Dt = ci : Be.sibling = ci, Be = ci, Jt = Zn;
      }
      if (He.done)
        return n(O, Jt), Ee && Cl(O, te), Dt;
      if (Jt === null) {
        for (; !He.done; te++, He = k.next())
          He = P(O, He.value, W), He !== null && (R = u(He, R, te), Be === null ? Dt = He : Be.sibling = He, Be = He);
        return Ee && Cl(O, te), Dt;
      }
      for (Jt = a(Jt); !He.done; te++, He = k.next())
        He = q(Jt, O, te, He.value, W), He !== null && (t && (Zn = He.alternate, Zn !== null && Jt.delete(
          Zn.key === null ? te : Zn.key
        )), R = u(He, R, te), Be === null ? Dt = He : Be.sibling = He, Be = He);
      return t && Jt.forEach(function(Ob) {
        return e(O, Ob);
      }), Ee && Cl(O, te), Dt;
    }
    function ye(O, R, k, W) {
      if (typeof k == "object" && k !== null && k.type === Yt && k.key === null && k.props.ref === void 0 && (k = k.props.children), typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case _t:
            t: {
              for (var Dt = k.key; R !== null; ) {
                if (R.key === Dt) {
                  if (Dt = k.type, Dt === Yt) {
                    if (R.tag === 7) {
                      n(
                        O,
                        R.sibling
                      ), W = i(
                        R,
                        k.props.children
                      ), Vl(W, k), W.return = O, O = W;
                      break t;
                    }
                  } else if (R.elementType === Dt || typeof Dt == "object" && Dt !== null && Dt.$$typeof === Zt && Ri(Dt) === R.type) {
                    n(
                      O,
                      R.sibling
                    ), W = i(R, k.props), Vl(W, k), W.return = O, O = W;
                    break t;
                  }
                  n(O, R);
                  break;
                } else e(O, R);
                R = R.sibling;
              }
              k.type === Yt ? (W = bi(
                k.props.children,
                O.mode,
                W,
                k.key
              ), Vl(W, k), W.return = O, O = W) : (W = Vu(
                k.type,
                k.key,
                k.props,
                null,
                O.mode,
                W
              ), Vl(W, k), W.return = O, O = W);
            }
            return f(O);
          case Ut:
            t: {
              for (Dt = k.key; R !== null; ) {
                if (R.key === Dt)
                  if (R.tag === 4 && R.stateNode.containerInfo === k.containerInfo && R.stateNode.implementation === k.implementation) {
                    n(
                      O,
                      R.sibling
                    ), W = i(R, k.children || []), W.return = O, O = W;
                    break t;
                  } else {
                    n(O, R);
                    break;
                  }
                else e(O, R);
                R = R.sibling;
              }
              W = Fr(k, O.mode, W), W.return = O, O = W;
            }
            return f(O);
          case Zt:
            return k = Ri(k), ye(
              O,
              R,
              k,
              W
            );
        }
        if (Ht(k))
          return Mt(
            O,
            R,
            k,
            W
          );
        if (dt(k)) {
          if (Dt = dt(k), typeof Dt != "function") throw Error(s(150));
          return k = Dt.call(k), kt(
            O,
            R,
            k,
            W
          );
        }
        if (typeof k.then == "function")
          return ye(
            O,
            R,
            es(k),
            W
          );
        if (k.$$typeof === ft)
          return ye(
            O,
            R,
            Wu(O, k),
            W
          );
        ns(O, k);
      }
      return typeof k == "string" && k !== "" || typeof k == "number" || typeof k == "bigint" ? (k = "" + k, R !== null && R.tag === 6 ? (n(O, R.sibling), W = i(R, k), W.return = O, O = W) : (n(O, R), W = Yr(k, O.mode, W), W.return = O, O = W), f(O)) : n(O, R);
    }
    return function(O, R, k, W) {
      try {
        Qo = 0;
        var Dt = ye(
          O,
          R,
          k,
          W
        );
        return Pi = null, Dt;
      } catch (Jt) {
        if (Jt === Wi || Jt === Iu) throw Jt;
        var Be = za(29, Jt, null, O.mode);
        return Be.lanes = W, Be.return = O, Be;
      }
    };
  }
  var Ci = Lh(!0), kh = Lh(!1), Ql = !1;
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
  function Zl(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Kl(t, e, n) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ze & 2) !== 0) {
      var i = a.pending;
      return i === null ? e.next = e : (e.next = i.next, i.next = e), a.pending = e, e = Fu(t), xh(t, null, n), e;
    }
    return Yu(t, a, e, n), Fu(t);
  }
  function Zo(t, e, n) {
    if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, rn(t, n);
    }
  }
  function nc(t, e) {
    var n = t.updateQueue, a = t.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var i = null, u = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          u === null ? i = u = f : u = u.next = f, n = n.next;
        } while (n !== null);
        u === null ? i = u = e : u = u.next = e;
      } else i = u = e;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: u,
        shared: a.shared,
        callbacks: a.callbacks
      }, t.updateQueue = n;
      return;
    }
    t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e;
  }
  var ac = !1;
  function Ko() {
    if (ac) {
      var t = Ji;
      if (t !== null) throw t;
    }
  }
  function $o(t, e, n, a) {
    ac = !1;
    var i = t.updateQueue;
    Ql = !1;
    var u = i.firstBaseUpdate, f = i.lastBaseUpdate, g = i.shared.pending;
    if (g !== null) {
      i.shared.pending = null;
      var M = g, N = M.next;
      M.next = null, f === null ? u = N : f.next = N, f = M;
      var F = t.alternate;
      F !== null && (F = F.updateQueue, g = F.lastBaseUpdate, g !== f && (g === null ? F.firstBaseUpdate = N : g.next = N, F.lastBaseUpdate = M));
    }
    if (u !== null) {
      var P = i.baseState;
      f = 0, F = N = M = null, g = u;
      do {
        var z = g.lane & -536870913, q = z !== g.lane;
        if (q ? (De & z) === z : (a & z) === z) {
          z !== 0 && z === Mi && (ac = !0), F !== null && (F = F.next = {
            lane: 0,
            tag: g.tag,
            payload: g.payload,
            callback: null,
            next: null
          });
          t: {
            var Mt = t, kt = g;
            z = e;
            var ye = n;
            switch (kt.tag) {
              case 1:
                if (Mt = kt.payload, typeof Mt == "function") {
                  P = Mt.call(ye, P, z);
                  break t;
                }
                P = Mt;
                break t;
              case 3:
                Mt.flags = Mt.flags & -65537 | 128;
              case 0:
                if (Mt = kt.payload, z = typeof Mt == "function" ? Mt.call(ye, P, z) : Mt, z == null) break t;
                P = lt({}, P, z);
                break t;
              case 2:
                Ql = !0;
            }
          }
          z = g.callback, z !== null && (t.flags |= 64, q && (t.flags |= 8192), q = i.callbacks, q === null ? i.callbacks = [z] : q.push(z));
        } else
          q = {
            lane: z,
            tag: g.tag,
            payload: g.payload,
            callback: g.callback,
            next: null
          }, F === null ? (N = F = q, M = P) : F = F.next = q, f |= z;
        if (g = g.next, g === null) {
          if (g = i.shared.pending, g === null)
            break;
          q = g, g = q.next, q.next = null, i.lastBaseUpdate = q, i.shared.pending = null;
        }
      } while (!0);
      F === null && (M = P), i.baseState = M, i.firstBaseUpdate = N, i.lastBaseUpdate = F, u === null && (i.shared.lanes = 0), ei |= f, t.lanes = f, t.memoizedState = P;
    }
  }
  function Hh(t, e) {
    if (typeof t != "function")
      throw Error(s(191, t));
    t.call(e);
  }
  function qh(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++)
        Hh(n[t], e);
  }
  var $l = Re(null), as = Re(0);
  function Xh(t, e) {
    t = Ul, Ot(as, t), Ot($l, e), Ul = t | e.baseLanes;
  }
  function lc() {
    Ot(as, Ul), Ot($l, $l.current);
  }
  function ic() {
    Ul = as.current, Ae($l), Ae(as);
  }
  var fa = Re(null), ba = null;
  function Jl(t) {
    var e = t.alternate;
    Ot(da, da.current & 1), Ot(fa, t), ba === null && (e === null || $l.current !== null || e.memoizedState !== null) && (ba = t);
  }
  function oc(t) {
    Ot(da, da.current), Ot(fa, t), ba === null && (ba = t);
  }
  function Gh(t) {
    t.tag === 22 ? (Ot(da, da.current), Ot(fa, t), ba === null && (ba = t)) : Wl();
  }
  function Wl() {
    Ot(da, da.current), Ot(fa, fa.current);
  }
  function qa(t) {
    Ae(fa), ba === t && (ba = null), Ae(da);
  }
  var da = Re(0);
  function Jo(t, e) {
    Ot(fa, fa.current), Ot(da, e);
  }
  function uc(t) {
    Ae(da), Ae(fa), ba === t && (ba = null);
  }
  function ls(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || _f(n) || Of(n)))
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
  var Ol = 0, pe = null, dn = null, Vn = null, is = !1, Ii = !1, zi = !1, os = 0, Wo = 0, to = null, P1 = 0;
  function Ln() {
    throw Error(s(321));
  }
  function sc(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Ha(t[n], e[n])) return !1;
    return !0;
  }
  function rc(t, e, n, a, i, u) {
    return Ol = u, pe = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, ut.H = t === null || t.memoizedState === null ? M0 : T0, zi = !1, u = n(a, i), zi = !1, Ii && (u = Yh(
      e,
      n,
      a,
      i
    )), jh(t), u;
  }
  function jh(t) {
    ut.H = hs;
    var e = dn !== null && dn.next !== null;
    if (Ol = 0, Vn = dn = pe = null, is = !1, Wo = 0, to = null, e) throw Error(s(300));
    t === null || Qn || (t = t.dependencies, t !== null && Ju(t) && (Qn = !0));
  }
  function Yh(t, e, n, a) {
    pe = t;
    var i = 0;
    do {
      if (Ii && (to = null), Wo = 0, Ii = !1, 25 <= i) throw Error(s(301));
      if (i += 1, Vn = dn = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      ut.H = oy, u = e(n, a);
    } while (Ii);
    return u;
  }
  function I1() {
    var t = ut.H, e = t.useState()[0];
    return e = typeof e.then == "function" ? Po(e) : e, t = t.useState()[0], (dn !== null ? dn.memoizedState : null) !== t && (pe.flags |= 1024), e;
  }
  function cc() {
    var t = os !== 0;
    return os = 0, t;
  }
  function fc(t, e, n) {
    e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n;
  }
  function dc(t) {
    if (is) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), t = t.next;
      }
      is = !1;
    }
    Ol = 0, Vn = dn = pe = null, Ii = !1, Wo = os = 0, to = null;
  }
  function Ea() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Vn === null ? pe.memoizedState = Vn = t : Vn = Vn.next = t, Vn;
  }
  function Gn() {
    if (dn === null) {
      var t = pe.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = dn.next;
    var e = Vn === null ? pe.memoizedState : Vn.next;
    if (e !== null)
      Vn = e, dn = t;
    else {
      if (t === null)
        throw pe.alternate === null ? Error(s(467)) : Error(s(310));
      dn = t, t = {
        memoizedState: dn.memoizedState,
        baseState: dn.baseState,
        baseQueue: dn.baseQueue,
        queue: dn.queue,
        next: null
      }, Vn === null ? pe.memoizedState = Vn = t : Vn = Vn.next = t;
    }
    return Vn;
  }
  function us() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Po(t) {
    var e = Wo;
    return Wo += 1, to === null && (to = []), t = Dh(to, t, e), e = pe, (Vn === null ? e.memoizedState : Vn.next) === null && (e = e.alternate, ut.H = e === null || e.memoizedState === null ? M0 : T0), t;
  }
  function ss(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Po(t);
      if (t.$$typeof === Z) return;
      if (t.$$typeof === ft) return ca(t);
    }
    throw Error(s(438, String(t)));
  }
  function hc(t) {
    var e = null, n = pe.updateQueue;
    if (n !== null && (e = n.memoCache), e == null) {
      var a = pe.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (e = {
        data: a.data.map(function(i) {
          return i.slice();
        }),
        index: 0
      })));
    }
    if (e == null && (e = { data: [], index: 0 }), n === null && (n = us(), pe.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++)
        n[a] = pt;
    return e.index++, n;
  }
  function Nl(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function rs(t) {
    var e = Gn();
    return mc(e, dn, t);
  }
  function mc(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(s(311));
    a.lastRenderedReducer = n;
    var i = t.baseQueue, u = a.pending;
    if (u !== null) {
      if (i !== null) {
        var f = i.next;
        i.next = u.next, u.next = f;
      }
      e.baseQueue = i = u, a.pending = null;
    }
    if (u = t.baseState, i === null) t.memoizedState = u;
    else {
      e = i.next;
      var g = f = null, M = null, N = e, F = !1;
      do {
        var P = N.lane & -536870913;
        if (P !== N.lane ? (De & P) === P : (Ol & P) === P) {
          var z = N.revertLane;
          if (z === 0)
            M !== null && (M = M.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }), P === Mi && (F = !0);
          else if ((Ol & z) === z) {
            N = N.next, z === Mi && (F = !0);
            continue;
          } else
            P = {
              lane: 0,
              revertLane: N.revertLane,
              gesture: null,
              action: N.action,
              hasEagerState: N.hasEagerState,
              eagerState: N.eagerState,
              next: null
            }, M === null ? (g = M = P, f = u) : M = M.next = P, pe.lanes |= z, ei |= z;
          P = N.action, zi && n(u, P), u = N.hasEagerState ? N.eagerState : n(u, P);
        } else
          z = {
            lane: P,
            revertLane: N.revertLane,
            gesture: N.gesture,
            action: N.action,
            hasEagerState: N.hasEagerState,
            eagerState: N.eagerState,
            next: null
          }, M === null ? (g = M = z, f = u) : M = M.next = z, pe.lanes |= P, ei |= P;
        N = N.next;
      } while (N !== null && N !== e);
      if (M === null ? f = u : M.next = g, !Ha(u, t.memoizedState) && (Qn = !0, F && (n = Ji, n !== null)))
        throw n;
      t.memoizedState = u, t.baseState = f, t.baseQueue = M, a.lastRenderedState = u;
    }
    return i === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function gc(t) {
    var e = Gn(), n = e.queue;
    if (n === null) throw Error(s(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch, i = n.pending, u = e.memoizedState;
    if (i !== null) {
      n.pending = null;
      var f = i = i.next;
      do
        u = t(u, f.action), f = f.next;
      while (f !== i);
      Ha(u, e.memoizedState) || (Qn = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u;
    }
    return [u, a];
  }
  function Fh(t, e, n) {
    var a = pe, i = Gn(), u = Ee;
    if (u) {
      if (n === void 0) throw Error(s(407));
      n = n();
    } else n = e();
    var f = !Ha(
      (dn || i).memoizedState,
      n
    );
    if (f && (i.memoizedState = n, Qn = !0), i = i.queue, yc(Zh.bind(null, a, i, t), [
      t
    ]), t = i.getSnapshot !== e || f || Vn !== null && (Vn.memoizedState.tag & 1) !== 0, eo(
      t ? 9 : 8,
      { destroy: void 0 },
      Qh.bind(null, a, i, n, e),
      null
    ), t) {
      if (a.flags |= 2048, yn === null) throw Error(s(349));
      u || (Ol & 127) !== 0 || Vh(a, e, n);
    }
    return n;
  }
  function Vh(t, e, n) {
    t.flags |= 16384, t = { getSnapshot: e, value: n }, e = pe.updateQueue, e === null ? (e = us(), pe.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t));
  }
  function Qh(t, e, n, a) {
    e.value = n, e.getSnapshot = a, Kh(e) && $h(t);
  }
  function Zh(t, e, n) {
    return n(function() {
      Kh(e) && $h(t);
    });
  }
  function Kh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Ha(t, n);
    } catch {
      return !0;
    }
  }
  function $h(t) {
    var e = yi(t, 2);
    e !== null && Da(e, t, 2);
  }
  function vc(t) {
    var e = Ea();
    if (typeof t == "function") {
      var n = t;
      if (t = n(), zi) {
        xn(!0);
        try {
          n();
        } finally {
          xn(!1);
        }
      }
    }
    return e.memoizedState = e.baseState = t, e.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Nl,
      lastRenderedState: t
    }, e;
  }
  function Jh(t, e, n, a) {
    return t.baseState = n, mc(
      t,
      dn,
      typeof a == "function" ? a : Nl
    );
  }
  function ty(t, e, n, a, i) {
    if (ds(t)) throw Error(s(485));
    if (t = e.action, t !== null) {
      var u = {
        payload: i,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(f) {
          u.listeners.push(f);
        }
      };
      ut.T !== null ? n(!0) : u.isTransition = !1, a(u), n = e.pending, n === null ? (u.next = e.pending = u, Wh(e, u)) : (u.next = n.next, e.pending = n.next = u);
    }
  }
  function Wh(t, e) {
    var n = e.action, a = e.payload, i = t.state;
    if (e.isTransition) {
      var u = ut.T, f = {};
      f.types = u !== null ? u.types : null, ut.T = f;
      try {
        var g = n(i, a), M = ut.S;
        M !== null && M(f, g), Ph(t, e, g);
      } catch (N) {
        pc(t, e, N);
      } finally {
        u !== null && f.types !== null && (u.types = f.types), ut.T = u;
      }
    } else
      try {
        u = n(i, a), Ph(t, e, u);
      } catch (N) {
        pc(t, e, N);
      }
  }
  function Ph(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        Ih(t, e, a);
      },
      function(a) {
        return pc(t, e, a);
      }
    ) : Ih(t, e, n);
  }
  function Ih(t, e, n) {
    e.status = "fulfilled", e.value = n, t0(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Wh(t, n)));
  }
  function pc(t, e, n) {
    var a = t.pending;
    if (t.pending = null, a !== null) {
      a = a.next;
      do
        e.status = "rejected", e.reason = n, t0(e), e = e.next;
      while (e !== a);
    }
    t.action = null;
  }
  function t0(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function e0(t, e) {
    return e;
  }
  function n0(t, e) {
    if (Ee) {
      var n = yn.formState;
      if (n !== null) {
        t: {
          var a = pe;
          if (Ee) {
            if (Sn) {
              e: {
                for (var i = Sn, u = Ia; i.nodeType !== 8; ) {
                  if (!u) {
                    i = null;
                    break e;
                  }
                  if (i = el(
                    i.nextSibling
                  ), i === null) {
                    i = null;
                    break e;
                  }
                }
                u = i.data, i = u === "F!" || u === "F" ? i : null;
              }
              if (i) {
                Sn = el(
                  i.nextSibling
                ), a = i.data === "F!";
                break t;
              }
            }
            Yl(a);
          }
          a = !1;
        }
        a && (e = n[0]);
      }
    }
    return n = Ea(), n.memoizedState = n.baseState = e, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: e0,
      lastRenderedState: e
    }, n.queue = a, n = w0.bind(
      null,
      pe,
      a
    ), a.dispatch = n, a = vc(!1), u = Ec.bind(
      null,
      pe,
      !1,
      a.queue
    ), a = Ea(), i = {
      state: e,
      dispatch: null,
      action: t,
      pending: null
    }, a.queue = i, n = ty.bind(
      null,
      pe,
      i,
      u,
      n
    ), i.dispatch = n, a.memoizedState = t, [e, n, !1];
  }
  function a0(t) {
    var e = Gn();
    return l0(e, dn, t);
  }
  function l0(t, e, n) {
    if (e = mc(
      t,
      e,
      e0
    )[0], t = rs(Nl)[0], typeof e == "object" && e !== null && typeof e.then == "function")
      try {
        var a = Po(e);
      } catch (f) {
        throw f === Wi ? Iu : f;
      }
    else a = e;
    e = Gn();
    var i = e.queue, u = i.dispatch;
    return n !== e.memoizedState && (pe.flags |= 2048, eo(
      9,
      { destroy: void 0 },
      ey.bind(null, i, n),
      null
    )), [a, u, t];
  }
  function ey(t, e) {
    t.action = e;
  }
  function i0(t) {
    var e = Gn(), n = dn;
    if (n !== null)
      return l0(e, n, t);
    Gn(), e = e.memoizedState, n = Gn();
    var a = n.queue.dispatch;
    return n.memoizedState = t, [e, a, !1];
  }
  function eo(t, e, n, a) {
    return t = { tag: t, create: n, deps: a, inst: e, next: null }, e = pe.updateQueue, e === null && (e = us(), pe.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (a = n.next, n.next = t, t.next = a, e.lastEffect = t), t;
  }
  function o0() {
    return Gn().memoizedState;
  }
  function cs(t, e, n, a) {
    var i = Ea();
    pe.flags |= t, i.memoizedState = eo(
      1 | e,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function fs(t, e, n, a) {
    var i = Gn();
    a = a === void 0 ? null : a;
    var u = i.memoizedState.inst;
    dn !== null && a !== null && sc(a, dn.memoizedState.deps) ? i.memoizedState = eo(e, u, n, a) : (pe.flags |= t, i.memoizedState = eo(
      1 | e,
      u,
      n,
      a
    ));
  }
  function u0(t, e) {
    cs(8390656, 8, t, e);
  }
  function yc(t, e) {
    fs(2048, 8, t, e);
  }
  function ny(t) {
    pe.flags |= 4;
    var e = pe.updateQueue;
    if (e === null)
      e = us(), pe.updateQueue = e, e.events = [t];
    else {
      var n = e.events;
      n === null ? e.events = [t] : n.push(t);
    }
  }
  function s0(t) {
    var e = Gn().memoizedState;
    return ny({ ref: e, nextImpl: t }), function() {
      if ((Ze & 2) !== 0) throw Error(s(440));
      return e.impl.apply(void 0, arguments);
    };
  }
  function r0(t, e) {
    return fs(4, 2, t, e);
  }
  function c0(t, e) {
    return fs(4, 4, t, e);
  }
  function f0(t, e) {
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
  function d0(t, e, n) {
    n = n != null ? n.concat([t]) : null, fs(4, 4, f0.bind(null, e, t), n);
  }
  function bc() {
  }
  function h0(t, e) {
    var n = Gn();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && sc(e, a[1]) ? a[0] : (n.memoizedState = [t, e], t);
  }
  function m0(t, e) {
    var n = Gn();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && sc(e, a[1]))
      return a[0];
    if (a = t(), zi) {
      xn(!0);
      try {
        t();
      } finally {
        xn(!1);
      }
    }
    return n.memoizedState = [a, e], a;
  }
  function xc(t, e, n) {
    return n === void 0 || (Ol & 1073741824) !== 0 && (De & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n, t = Mm(), pe.lanes |= t, ei |= t, n);
  }
  function g0(t, e, n, a) {
    return Ha(n, e) ? n : $l.current !== null ? (t = xc(t, n, a), Ha(t, e) || (Qn = !0), t) : (Ol & 106) === 0 || (Ol & 1073741824) !== 0 && (De & 261930) === 0 ? (Qn = !0, t.memoizedState = n) : (t = Mm(), pe.lanes |= t, ei |= t, e);
  }
  function v0(t, e, n, a, i) {
    var u = Rt.p;
    Rt.p = u !== 0 && 8 > u ? u : 8;
    var f = ut.T, g = {};
    g.types = f !== null ? f.types : null, ut.T = g, Ec(t, !1, e, n);
    try {
      var M = i(), N = ut.S;
      if (N !== null && N(g, M), M !== null && typeof M == "object" && typeof M.then == "function") {
        var F = W1(
          M,
          a
        );
        Io(
          t,
          e,
          F,
          Ya(t)
        );
      } else
        Io(
          t,
          e,
          a,
          Ya(t)
        );
    } catch (P) {
      Io(
        t,
        e,
        { then: function() {
        }, status: "rejected", reason: P },
        Ya()
      );
    } finally {
      Rt.p = u, f !== null && g.types !== null && (f.types = g.types), ut.T = f;
    }
  }
  function ay() {
  }
  function wc(t, e, n, a) {
    if (t.tag !== 5) throw Error(s(476));
    var i = p0(t).queue;
    v0(
      t,
      i,
      e,
      Ue,
      n === null ? ay : function() {
        return y0(t), n(a);
      }
    );
  }
  function p0(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: Ue,
      baseState: Ue,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Nl,
        lastRenderedState: Ue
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
        lastRenderedReducer: Nl,
        lastRenderedState: n
      },
      next: null
    }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e;
  }
  function y0(t) {
    var e = p0(t);
    e.next === null && (e = t.alternate.memoizedState), Io(
      t,
      e.next.queue,
      {},
      Ya()
    );
  }
  function Sc() {
    return ca(wo);
  }
  function b0() {
    return Gn().memoizedState;
  }
  function x0() {
    return Gn().memoizedState;
  }
  function ly(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = Ya();
          t = Zl(n);
          var a = Kl(e, t, n);
          a !== null && (Da(a, e, n), Zo(a, e, n)), e = { cache: Jr() }, t.payload = e;
          return;
      }
      e = e.return;
    }
  }
  function iy(t, e, n) {
    var a = Ya();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, ds(t) ? S0(e, n) : (n = Gr(t, e, n, a), n !== null && (Da(n, t, a), E0(n, e, a)));
  }
  function w0(t, e, n) {
    var a = Ya();
    Io(t, e, n, a);
  }
  function Io(t, e, n, a) {
    var i = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (ds(t)) S0(e, i);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null))
        try {
          var f = e.lastRenderedState, g = u(f, n);
          if (i.hasEagerState = !0, i.eagerState = g, Ha(g, f))
            return Yu(t, e, i, 0), yn === null && ju(), !1;
        } catch {
        }
      if (n = Gr(t, e, i, a), n !== null)
        return Da(n, t, a), E0(n, e, a), !0;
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
    }, ds(t)) {
      if (e) throw Error(s(479));
    } else
      e = Gr(
        t,
        n,
        a,
        2
      ), e !== null && Da(e, t, 2);
  }
  function ds(t) {
    var e = t.alternate;
    return t === pe || e !== null && e === pe;
  }
  function S0(t, e) {
    Ii = is = !0;
    var n = t.pending;
    n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e;
  }
  function E0(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      a &= t.pendingLanes, n |= a, e.lanes = n, rn(t, n);
    }
  }
  var hs = {
    readContext: ca,
    use: ss,
    useCallback: Ln,
    useContext: Ln,
    useEffect: Ln,
    useImperativeHandle: Ln,
    useLayoutEffect: Ln,
    useInsertionEffect: Ln,
    useMemo: Ln,
    useReducer: Ln,
    useRef: Ln,
    useState: Ln,
    useDebugValue: Ln,
    useDeferredValue: Ln,
    useTransition: Ln,
    useSyncExternalStore: Ln,
    useId: Ln,
    useHostTransitionStatus: Ln,
    useFormState: Ln,
    useActionState: Ln,
    useOptimistic: Ln,
    useMemoCache: Ln,
    useCacheRefresh: Ln,
    useEffectEvent: Ln
  }, M0 = {
    readContext: ca,
    use: ss,
    useCallback: function(t, e) {
      return Ea().memoizedState = [
        t,
        e === void 0 ? null : e
      ], t;
    },
    useContext: ca,
    useEffect: u0,
    useImperativeHandle: function(t, e, n) {
      n = n != null ? n.concat([t]) : null, cs(
        4194308,
        4,
        f0.bind(null, e, t),
        n
      );
    },
    useLayoutEffect: function(t, e) {
      return cs(4194308, 4, t, e);
    },
    useInsertionEffect: function(t, e) {
      cs(4, 2, t, e);
    },
    useMemo: function(t, e) {
      var n = Ea();
      e = e === void 0 ? null : e;
      var a = t();
      if (zi) {
        xn(!0);
        try {
          t();
        } finally {
          xn(!1);
        }
      }
      return n.memoizedState = [a, e], a;
    },
    useReducer: function(t, e, n) {
      var a = Ea();
      if (n !== void 0) {
        var i = n(e);
        if (zi) {
          xn(!0);
          try {
            n(e);
          } finally {
            xn(!1);
          }
        }
      } else i = e;
      return a.memoizedState = a.baseState = i, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: i
      }, a.queue = t, t = t.dispatch = iy.bind(
        null,
        pe,
        t
      ), [a.memoizedState, t];
    },
    useRef: function(t) {
      var e = Ea();
      return t = { current: t }, e.memoizedState = t;
    },
    useState: function(t) {
      t = vc(t);
      var e = t.queue, n = w0.bind(null, pe, e);
      return e.dispatch = n, [t.memoizedState, n];
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var n = Ea();
      return xc(n, t, e);
    },
    useTransition: function() {
      var t = vc(!1);
      return t = v0.bind(
        null,
        pe,
        t.queue,
        !0,
        !1
      ), Ea().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, e, n) {
      var a = pe, i = Ea();
      if (Ee) {
        if (n === void 0)
          throw Error(s(407));
        n = n();
      } else {
        if (n = e(), yn === null)
          throw Error(s(349));
        (De & 127) !== 0 || Vh(a, e, n);
      }
      i.memoizedState = n;
      var u = { value: n, getSnapshot: e };
      return i.queue = u, u0(Zh.bind(null, a, u, t), [
        t
      ]), a.flags |= 2048, eo(
        9,
        { destroy: void 0 },
        Qh.bind(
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
      var t = Ea(), e = yn.identifierPrefix;
      if (Ee) {
        var n = ml, a = hl;
        n = (a & ~(1 << 32 - qt(a) - 1)).toString(32) + n, e = "_" + e + "R_" + n, n = os++, 0 < n && (e += "H" + n.toString(32)), e += "_";
      } else
        n = P1++, e = "_" + e + "r_" + n.toString(32) + "_";
      return t.memoizedState = e;
    },
    useHostTransitionStatus: Sc,
    useFormState: n0,
    useActionState: n0,
    useOptimistic: function(t) {
      var e = Ea();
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
        pe,
        !0,
        n
      ), n.dispatch = e, [t, e];
    },
    useMemoCache: hc,
    useCacheRefresh: function() {
      return Ea().memoizedState = ly.bind(
        null,
        pe
      );
    },
    useEffectEvent: function(t) {
      var e = Ea(), n = { impl: t };
      return e.memoizedState = n, function() {
        if ((Ze & 2) !== 0)
          throw Error(s(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, T0 = {
    readContext: ca,
    use: ss,
    useCallback: h0,
    useContext: ca,
    useEffect: yc,
    useImperativeHandle: d0,
    useInsertionEffect: r0,
    useLayoutEffect: c0,
    useMemo: m0,
    useReducer: rs,
    useRef: o0,
    useState: function() {
      return rs(Nl);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var n = Gn();
      return g0(
        n,
        dn.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = rs(Nl)[0], e = Gn().memoizedState;
      return [
        typeof t == "boolean" ? t : Po(t),
        e
      ];
    },
    useSyncExternalStore: Fh,
    useId: b0,
    useHostTransitionStatus: Sc,
    useFormState: a0,
    useActionState: a0,
    useOptimistic: function(t, e) {
      var n = Gn();
      return Jh(n, dn, t, e);
    },
    useMemoCache: hc,
    useCacheRefresh: x0,
    useEffectEvent: s0
  }, oy = {
    readContext: ca,
    use: ss,
    useCallback: h0,
    useContext: ca,
    useEffect: yc,
    useImperativeHandle: d0,
    useInsertionEffect: r0,
    useLayoutEffect: c0,
    useMemo: m0,
    useReducer: gc,
    useRef: o0,
    useState: function() {
      return gc(Nl);
    },
    useDebugValue: bc,
    useDeferredValue: function(t, e) {
      var n = Gn();
      return dn === null ? xc(n, t, e) : g0(
        n,
        dn.memoizedState,
        t,
        e
      );
    },
    useTransition: function() {
      var t = gc(Nl)[0], e = Gn().memoizedState;
      return [
        typeof t == "boolean" ? t : Po(t),
        e
      ];
    },
    useSyncExternalStore: Fh,
    useId: b0,
    useHostTransitionStatus: Sc,
    useFormState: i0,
    useActionState: i0,
    useOptimistic: function(t, e) {
      var n = Gn();
      return dn !== null ? Jh(n, dn, t, e) : (n.baseState = t, [t, n.queue.dispatch]);
    },
    useMemoCache: hc,
    useCacheRefresh: x0,
    useEffectEvent: s0
  };
  function Mc(t, e, n, a) {
    e = t.memoizedState, n = n(a, e), n = n == null ? e : lt({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Tc = {
    enqueueSetState: function(t, e, n) {
      t = t._reactInternals;
      var a = Ya(), i = Zl(a);
      i.payload = e, n != null && (i.callback = n), e = Kl(t, i, a), e !== null && (Da(e, t, a), Zo(e, t, a));
    },
    enqueueReplaceState: function(t, e, n) {
      t = t._reactInternals;
      var a = Ya(), i = Zl(a);
      i.tag = 1, i.payload = e, n != null && (i.callback = n), e = Kl(t, i, a), e !== null && (Da(e, t, a), Zo(e, t, a));
    },
    enqueueForceUpdate: function(t, e) {
      t = t._reactInternals;
      var n = Ya(), a = Zl(n);
      a.tag = 2, e != null && (a.callback = e), e = Kl(t, a, n), e !== null && (Da(e, t, n), Zo(e, t, n));
    }
  };
  function R0(t, e, n, a, i, u, f) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(a, u, f) : e.prototype && e.prototype.isPureReactComponent ? !qo(n, a) || !qo(i, u) : !0;
  }
  function A0(t, e, n, a) {
    t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, a), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, a), e.state !== t && Tc.enqueueReplaceState(e, e.state, null);
  }
  function _i(t, e) {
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
  function C0(t) {
    Gu(t);
  }
  function z0(t) {
    console.error(t);
  }
  function _0(t) {
    Gu(t);
  }
  function ms(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function O0(t, e, n) {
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
  function Rc(t, e, n) {
    return n = Zl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      ms(t, e);
    }, n;
  }
  function N0(t) {
    return t = Zl(t), t.tag = 3, t;
  }
  function D0(t, e, n, a) {
    var i = n.type.getDerivedStateFromError;
    if (typeof i == "function") {
      var u = a.value;
      t.payload = function() {
        return i(u);
      }, t.callback = function() {
        O0(e, n, a);
      };
    }
    var f = n.stateNode;
    f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
      O0(e, n, a), typeof i != "function" && (ni === null ? ni = /* @__PURE__ */ new Set([this]) : ni.add(this));
      var g = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: g !== null ? g : ""
      });
    });
  }
  function uy(t, e, n, a, i) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (e = n.alternate, e !== null && Si(
        e,
        n,
        i,
        !0
      ), n = fa.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return ba === null ? Us() : n.alternate === null && kn === 0 && (kn = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, a === ts ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : e.add(a), ff(t, a, i)), !1;
          case 22:
            return n.flags |= 65536, a === ts ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), ff(t, a, i)), !1;
        }
        throw Error(s(435, n.tag));
      }
      return ff(t, a, i), Us(), !1;
    }
    if (Ee)
      return e = fa.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = i, a !== Qr && (t = Error(s(422), { cause: a }), jo(Ja(t, n)))) : (a !== Qr && (e = Error(s(423), {
        cause: a
      }), jo(
        Ja(e, n)
      )), t = t.current.alternate, t.flags |= 65536, i &= -i, t.lanes |= i, a = Ja(a, n), i = Rc(
        t.stateNode,
        a,
        i
      ), nc(t, i), kn !== 4 && (kn = 2)), !1;
    var u = Error(s(520), { cause: a });
    if (u = Ja(u, n), uu === null ? uu = [u] : uu.push(u), kn !== 4 && (kn = 2), e === null) return !0;
    a = Ja(a, n), n = e;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, t = i & -i, n.lanes |= t, t = Rc(n.stateNode, a, t), nc(n, t), !1;
        case 1:
          if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (ni === null || !ni.has(u))))
            return n.flags |= 65536, i &= -i, n.lanes |= i, i = N0(i), D0(
              i,
              t,
              n,
              a
            ), nc(n, i), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Ac = Error(s(461)), Qn = !1;
  function Pn(t, e, n, a) {
    e.child = t === null ? kh(e, null, n, a) : Ci(
      e,
      t.child,
      n,
      a
    );
  }
  function B0(t, e, n, a, i) {
    n = n.render;
    var u = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var g in a)
        g !== "ref" && (f[g] = a[g]);
    } else f = a;
    return Ei(e), a = rc(
      t,
      e,
      n,
      f,
      u,
      i
    ), g = cc(), t !== null && !Qn ? (fc(t, e, i), Dl(t, e, i)) : (Ee && g && Zu(e), e.flags |= 1, Pn(t, e, a, i), e.child);
  }
  function U0(t, e, n, a, i) {
    if (t === null) {
      var u = n.type;
      return typeof u == "function" && !jr(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, L0(
        t,
        e,
        u,
        a,
        i
      )) : (t = Vu(
        n.type,
        null,
        a,
        e,
        e.mode,
        i
      ), t.ref = e.ref, t.return = e, e.child = t);
    }
    if (u = t.child, !Uc(t, i)) {
      var f = u.memoizedProps;
      if (n = n.compare, n = n !== null ? n : qo, n(f, a) && t.ref === e.ref)
        return Dl(t, e, i);
    }
    return e.flags |= 1, t = Al(u, a), t.ref = e.ref, t.return = e, e.child = t;
  }
  function L0(t, e, n, a, i) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (qo(u, a) && t.ref === e.ref)
        if (Qn = !1, e.pendingProps = a = u, Uc(t, i))
          (t.flags & 131072) !== 0 && (Qn = !0);
        else
          return e.lanes = t.lanes, Dl(t, e, i);
    }
    return Cc(
      t,
      e,
      n,
      a,
      i
    );
  }
  function k0(t, e, n, a) {
    var i = a.children, u = t !== null ? t.memoizedState : null;
    if (t === null && e.stateNode === null && (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((e.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | n : n, t !== null) {
          for (a = e.child = t.child, i = 0; a !== null; )
            i = i | a.lanes | a.childLanes, a = a.sibling;
          a = i & ~u;
        } else a = 0, e.child = null;
        return H0(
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
        ), u !== null ? Xh(e, u) : lc(), Gh(e);
      else
        return a = e.lanes = 536870912, H0(
          t,
          e,
          u !== null ? u.baseLanes | n : n,
          n,
          a
        );
    } else
      u !== null ? (Pu(e, u.cachePool), Xh(e, u), Wl(), e.memoizedState = null) : (t !== null && Pu(e, null), lc(), Wl());
    return Pn(t, e, i, n), e.child;
  }
  function tu(t, e) {
    return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), e.sibling;
  }
  function H0(t, e, n, a, i) {
    var u = Pr();
    return u = u === null ? null : { parent: Fn._currentValue, pool: u }, e.memoizedState = {
      baseLanes: n,
      cachePool: u
    }, t !== null && Pu(e, null), lc(), Gh(e), t !== null && Si(t, e, a, !0), e.childLanes = i, null;
  }
  function gs(t, e) {
    return e = vs(
      { mode: e.mode, children: e.children },
      t.mode
    ), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function q0(t, e, n) {
    return Ci(e, t.child, null, n), t = gs(e, e.pendingProps), t.flags |= 2, qa(e), e.memoizedState = null, t;
  }
  function sy(t, e, n) {
    var a = e.pendingProps, i = (e.flags & 128) !== 0;
    if (e.flags &= -129, t === null) {
      if (Ee) {
        if (a.mode === "hidden")
          return t = gs(e, a), e.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, tu(null, t);
        if (oc(e), (t = Sn) ? (t = fg(
          t,
          Ia
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Gl !== null ? { id: hl, overflow: ml } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Sh(t), n.return = e, e.child = n, aa = e, Sn = null)) : t = null, t === null) throw Yl(e);
        return e.lanes = 536870912, null;
      }
      return gs(e, a);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var f = u.dehydrated;
      if (oc(e), i)
        if (e.flags & 256)
          e.flags &= -257, e = q0(
            t,
            e,
            n
          );
        else if (e.memoizedState !== null)
          e.child = t.child, e.flags |= 128, e = null;
        else throw Error(s(558));
      else if (Qn || Si(t, e, n, !1), i = (n & t.childLanes) !== 0, Qn || i) {
        if ($l.current === null) {
          if (a = yn, a !== null && (f = Za(a, n), f !== 0 && f !== u.retryLane))
            throw u.retryLane = f, yi(t, f), Da(a, t, f), Ac;
          Us();
        }
        e = q0(
          t,
          e,
          n
        );
      } else
        t = u.treeContext, Sn = el(f.nextSibling), aa = e, Ee = !0, jl = null, Ia = !1, t !== null && Th(e, t), e = gs(e, a), e.flags |= 134221824;
      return e;
    }
    return t = Al(t.child, {
      mode: a.mode,
      children: a.children
    }), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function no(t, e) {
    var n = e.ref;
    if (n === null)
      t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(s(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function Cc(t, e, n, a, i) {
    return Ei(e), n = rc(
      t,
      e,
      n,
      a,
      void 0,
      i
    ), a = cc(), t !== null && !Qn ? (fc(t, e, i), Dl(t, e, i)) : (Ee && a && Zu(e), e.flags |= 1, Pn(t, e, n, i), e.child);
  }
  function X0(t, e, n, a, i, u) {
    return Ei(e), e.updateQueue = null, n = Yh(
      e,
      a,
      n,
      i
    ), jh(t), a = cc(), t !== null && !Qn ? (fc(t, e, u), Dl(t, e, u)) : (Ee && a && Zu(e), e.flags |= 1, Pn(t, e, n, u), e.child);
  }
  function G0(t, e, n, a, i) {
    if (Ei(e), e.stateNode === null) {
      var u = Qi, f = n.contextType;
      typeof f == "object" && f !== null && (u = ca(f)), u = new n(a, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Tc, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = a, u.state = e.memoizedState, u.refs = {}, tc(e), f = n.contextType, u.context = typeof f == "object" && f !== null ? ca(f) : Qi, u.state = e.memoizedState, f = n.getDerivedStateFromProps, typeof f == "function" && (Mc(
        e,
        n,
        f,
        a
      ), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (f = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), f !== u.state && Tc.enqueueReplaceState(u, u.state, null), $o(e, a, u, i), Ko(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !0;
    } else if (t === null) {
      u = e.stateNode;
      var g = e.memoizedProps, M = _i(n, g);
      u.props = M;
      var N = u.context, F = n.contextType;
      f = Qi, typeof F == "object" && F !== null && (f = ca(F));
      var P = n.getDerivedStateFromProps;
      F = typeof P == "function" || typeof u.getSnapshotBeforeUpdate == "function", g = e.pendingProps !== g, F || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g || N !== f) && A0(
        e,
        u,
        a,
        f
      ), Ql = !1;
      var z = e.memoizedState;
      u.state = z, $o(e, a, u, i), Ko(), N = e.memoizedState, g || z !== N || Ql ? (typeof P == "function" && (Mc(
        e,
        n,
        P,
        a
      ), N = e.memoizedState), (M = Ql || R0(
        e,
        n,
        M,
        a,
        z,
        N,
        f
      )) ? (F || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = a, e.memoizedState = N), u.props = a, u.state = N, u.context = f, a = M) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), a = !1);
    } else {
      u = e.stateNode, ec(t, e), f = e.memoizedProps, F = _i(n, f), u.props = F, P = e.pendingProps, z = u.context, N = n.contextType, M = Qi, typeof N == "object" && N !== null && (M = ca(N)), g = n.getDerivedStateFromProps, (N = typeof g == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (f !== P || z !== M) && A0(
        e,
        u,
        a,
        M
      ), Ql = !1, z = e.memoizedState, u.state = z, $o(e, a, u, i), Ko();
      var q = e.memoizedState;
      f !== P || z !== q || Ql || t !== null && t.dependencies !== null && Ju(t.dependencies) ? (typeof g == "function" && (Mc(
        e,
        n,
        g,
        a
      ), q = e.memoizedState), (F = Ql || R0(
        e,
        n,
        F,
        a,
        z,
        q,
        M
      ) || t !== null && t.dependencies !== null && Ju(t.dependencies)) ? (N || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(a, q, M), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        a,
        q,
        M
      )), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), e.memoizedProps = a, e.memoizedState = q), u.props = a, u.state = q, u.context = M, a = F) : (typeof u.componentDidUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && z === t.memoizedState || (e.flags |= 1024), a = !1);
    }
    return u = a, no(t, e), a = (e.flags & 128) !== 0, u || a ? (u = e.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && a ? (e.child = Ci(
      e,
      t.child,
      null,
      i
    ), e.child = Ci(
      e,
      null,
      n,
      i
    )) : Pn(t, e, n, i), e.memoizedState = u.state, t = e.child) : t = Dl(
      t,
      e,
      i
    ), t;
  }
  function j0(t, e, n, a) {
    return xi(), e.flags |= 256, Pn(t, e, n, a), e.child;
  }
  var zc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _c(t) {
    return { baseLanes: t, cachePool: Oh() };
  }
  function Oc(t, e, n) {
    return t = t !== null ? t.childLanes & ~n : 0, e && (t |= ja), t;
  }
  function Y0(t, e, n) {
    var a = e.pendingProps, i = !1, u = (e.flags & 128) !== 0, f;
    if ((f = u) || (f = t !== null && t.memoizedState === null ? !1 : (da.current & 2) !== 0), f && (i = !0, e.flags &= -129), f = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
      if (Ee) {
        if (i ? Jl(e) : Wl(), (t = Sn) ? (t = fg(
          t,
          Ia
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
          dehydrated: t,
          treeContext: Gl !== null ? { id: hl, overflow: ml } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Sh(t), n.return = e, e.child = n, aa = e, Sn = null)) : t = null, t === null) throw Yl(e);
        return Of(t) ? e.lanes = 32 : e.lanes = 536870912, null;
      }
      return u = a.children, a = a.fallback, i ? (Wl(), i = e.mode, u = vs(
        { mode: "hidden", children: u },
        i
      ), a = bi(
        a,
        i,
        n,
        null
      ), u.return = e, a.return = e, u.sibling = a, e.child = u, a = e.child, a.memoizedState = _c(n), a.childLanes = Oc(
        t,
        f,
        n
      ), e.memoizedState = zc, tu(null, a)) : (Jl(e), Nc(e, u));
    }
    var g = t.memoizedState;
    if (g !== null) {
      var M = g.dehydrated;
      if (M !== null)
        return ry(
          t,
          e,
          u,
          f,
          a,
          M,
          g,
          n
        );
    }
    return i ? (Wl(), i = a.fallback, u = e.mode, g = t.child, M = g.sibling, a = Al(g, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = g.subtreeFlags & 1206910976, M !== null ? i = Al(M, i) : (i = bi(
      i,
      u,
      n,
      null
    ), i.flags |= 2), i.return = e, a.return = e, a.sibling = i, e.child = a, tu(null, a), a = e.child, i = t.child.memoizedState, i === null ? i = _c(n) : (u = i.cachePool, u !== null ? (g = Fn._currentValue, u = u.parent !== g ? { parent: g, pool: g } : u) : u = Oh(), i = {
      baseLanes: i.baseLanes | n,
      cachePool: u
    }), a.memoizedState = i, a.childLanes = Oc(
      t,
      f,
      n
    ), e.memoizedState = zc, tu(t.child, a)) : (Jl(e), n = t.child, t = n.sibling, n = Al(n, {
      mode: "visible",
      children: a.children
    }), n.return = e, n.sibling = null, t !== null && (f = e.deletions, f === null ? (e.deletions = [t], e.flags |= 16) : f.push(t)), e.child = n, e.memoizedState = null, n);
  }
  function Nc(t, e) {
    return e = vs(
      { mode: "visible", children: e },
      t.mode
    ), e.return = t, t.child = e;
  }
  function vs(t, e) {
    return t = za(22, t, null, e), t.lanes = 0, t;
  }
  function ps(t, e, n) {
    return Ci(e, t.child, null, n), t = Nc(
      e,
      e.pendingProps.children
    ), t.flags |= 2, e.memoizedState = null, t;
  }
  function ry(t, e, n, a, i, u, f, g) {
    if (n)
      return e.flags & 256 ? (Jl(e), e.flags &= -257, ps(
        t,
        e,
        g
      )) : e.memoizedState !== null ? (Wl(), e.child = t.child, e.flags |= 128, null) : (Wl(), u = i.fallback, f = e.mode, i = vs(
        { mode: "visible", children: i.children },
        f
      ), u = bi(
        u,
        f,
        g,
        null
      ), u.flags |= 2, i.return = e, u.return = e, i.sibling = u, e.child = i, Ci(e, t.child, null, g), i = e.child, i.memoizedState = _c(g), i.childLanes = Oc(
        t,
        a,
        g
      ), e.memoizedState = zc, tu(null, i));
    if (Jl(e), Of(u)) {
      if (a = u.nextSibling && u.nextSibling.dataset, a) var M = a.dgst;
      return a = M, a !== "" && (i = Error(s(419)), i.stack = "", i.digest = a, jo({ value: i, source: null, stack: null })), ps(
        t,
        e,
        g
      );
    }
    if (Qn || Si(t, e, g, !1), a = (g & t.childLanes) !== 0, Qn || a) {
      if ($l.current !== null)
        return ps(
          t,
          e,
          g
        );
      if (a = yn, a !== null && (i = Za(
        a,
        g
      ), i !== 0 && i !== f.retryLane))
        throw f.retryLane = i, yi(t, i), Da(a, t, i), Ac;
      return _f(u) || Us(), ps(
        t,
        e,
        g
      );
    }
    return _f(u) ? (e.flags |= 192, e.child = t.child, null) : (t = f.treeContext, Sn = el(u.nextSibling), aa = e, Ee = !0, jl = null, Ia = !1, t !== null && Th(e, t), e = Nc(
      e,
      i.children
    ), e.flags |= 134221824, e);
  }
  function F0(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), $u(t.return, e, n);
  }
  function V0(t) {
    for (var e = null; t !== null; ) {
      var n = t.alternate;
      n !== null && ls(n) === null && (e = t), t = t.sibling;
    }
    return e;
  }
  function ys(t, e, n, a, i, u) {
    var f = t.memoizedState;
    f === null ? t.memoizedState = {
      isBackwards: e,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: i,
      treeForkCount: u
    } : (f.isBackwards = e, f.rendering = null, f.renderingStartTime = 0, f.last = a, f.tail = n, f.tailMode = i, f.treeForkCount = u);
  }
  function Dc(t) {
    var e = t.child;
    for (t.child = null; e !== null; ) {
      var n = e.sibling;
      e.sibling = t.child, t.child = e, e = n;
    }
  }
  function Bc(t, e, n) {
    var a = e.pendingProps, i = a.revealOrder, u = a.tail;
    a = a.children;
    var f = da.current;
    if (e.flags & 128)
      return Jo(e, f), null;
    var g = (f & 2) !== 0;
    if (g ? (f = f & 1 | 2, e.flags |= 128) : f &= 1, Jo(e, f), i === "backwards" && t !== null ? (Dc(t), Pn(t, e, a, n), Dc(t)) : Pn(t, e, a, n), a = Ee ? Go : 0, !g && t !== null && (t.flags & 128) !== 0)
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && F0(t, n, e);
        else if (t.tag === 19)
          F0(t, n, e);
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
        n = V0(e.child), n === null ? (i = e.child, e.child = null) : (i = n.sibling, n.sibling = null, Dc(e)), ys(
          e,
          !0,
          i,
          null,
          u,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, i = e.child, e.child = null; i !== null; ) {
          if (t = i.alternate, t !== null && ls(t) === null) {
            e.child = i;
            break;
          }
          t = i.sibling, i.sibling = n, n = i, i = t;
        }
        ys(
          e,
          !0,
          n,
          null,
          u,
          a
        );
        break;
      case "together":
        ys(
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
        n = V0(e.child), n === null ? (i = e.child, e.child = null) : (i = n.sibling, n.sibling = null), ys(
          e,
          !1,
          i,
          n,
          u,
          a
        );
    }
    return e.child;
  }
  function Q0(t, e, n) {
    var a = e.pendingProps;
    return Fl(e, e.type, a.value), Pn(t, e, a.children, n), e.child;
  }
  function Dl(t, e, n) {
    if (t !== null && (e.dependencies = t.dependencies), ei |= e.lanes, (n & e.childLanes) === 0)
      if (t !== null) {
        if (Si(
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
      for (t = e.child, n = Al(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null; )
        t = t.sibling, n = n.sibling = Al(t, t.pendingProps), n.return = e;
      n.sibling = null;
    }
    return e.child;
  }
  function Uc(t, e) {
    return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && Ju(t)));
  }
  function cy(t, e, n) {
    switch (e.tag) {
      case 3:
        Tn(e, e.stateNode.containerInfo), Fl(e, Fn, t.memoizedState.cache), xi();
        break;
      case 27:
      case 5:
        ce(e);
        break;
      case 4:
        Tn(e, e.stateNode.containerInfo);
        break;
      case 10:
        Fl(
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
            return Jl(e), e.flags |= 128, null;
          a = Si(
            t,
            e,
            n,
            !1
          );
          var i = e.child.childLanes;
          return a || (n & i) !== 0 ? Y0(t, e, n) : (Jl(e), t = Dl(
            t,
            e,
            n
          ), t !== null ? t.sibling : null);
        }
        Jl(e);
        break;
      case 19:
        if (e.flags & 128)
          return Bc(
            t,
            e,
            n
          );
        if (i = (t.flags & 128) !== 0, a = (n & e.childLanes) !== 0, a || (Si(
          t,
          e,
          n,
          !1
        ), a = (n & e.childLanes) !== 0), i) {
          if (a)
            return Bc(
              t,
              e,
              n
            );
          e.flags |= 128;
        }
        if (i = e.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), Jo(e, da.current), a) break;
        return null;
      case 22:
        return e.lanes = 0, k0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        Fl(e, Fn, t.memoizedState.cache);
    }
    return Dl(t, e, n);
  }
  function Z0(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps)
        Qn = !0;
      else {
        if (!Uc(t, n) && (e.flags & 128) === 0)
          return Qn = !1, cy(
            t,
            e,
            n
          );
        Qn = (t.flags & 131072) !== 0;
      }
    else
      Qn = !1, Ee && (e.flags & 1048576) !== 0 && Mh(e, Go, e.index);
    switch (e.lanes = 0, e.tag) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (t = Ri(e.elementType), e.type = t, typeof t == "function")
            jr(t) ? (a = _i(t, a), e.tag = 1, e = G0(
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
              var i = t.$$typeof;
              if (i === V) {
                e.tag = 11, e = B0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (i === vt) {
                e.tag = 14, e = U0(
                  null,
                  e,
                  t,
                  a,
                  n
                );
                break t;
              } else if (i === ft) {
                e.tag = 10, e.type = t, e = Q0(
                  null,
                  e,
                  n
                );
                break t;
              }
            }
            throw e = Tt(t) || t, Error(s(306, e, ""));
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
        return a = e.type, i = _i(
          a,
          e.pendingProps
        ), G0(
          t,
          e,
          a,
          i,
          n
        );
      case 3:
        t: {
          if (Tn(
            e,
            e.stateNode.containerInfo
          ), t === null) throw Error(s(387));
          a = e.pendingProps;
          var u = e.memoizedState;
          i = u.element, ec(t, e), $o(e, a, null, n);
          var f = e.memoizedState;
          if (a = f.cache, Fl(e, Fn, a), a !== u.cache && $r(
            e,
            [Fn],
            n,
            !0
          ), Ko(), a = f.element, u.isDehydrated)
            if (u = {
              element: a,
              isDehydrated: !1,
              cache: f.cache
            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
              e = j0(
                t,
                e,
                a,
                n
              );
              break t;
            } else if (a !== i) {
              i = Ja(
                Error(s(424)),
                e
              ), jo(i), e = j0(
                t,
                e,
                a,
                n
              );
              break t;
            } else
              for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Sn = el(t.firstChild), aa = e, Ee = !0, jl = null, Ia = !0, n = kh(
                e,
                null,
                a,
                n
              ), e.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
          else {
            if (xi(), a === i) {
              e = Dl(
                t,
                e,
                n
              );
              break t;
            }
            Pn(t, e, a, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return no(t, e), t === null ? (n = yg(
          e.type,
          null,
          e.pendingProps,
          null
        )) ? e.memoizedState = n : Ee || (e.stateNode = Wm(
          e.type,
          e.pendingProps,
          ie.current,
          e
        )) : e.memoizedState = yg(
          e.type,
          t.memoizedProps,
          e.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return ce(e), t === null && Ee && (a = e.stateNode = mg(
          e.type,
          e.pendingProps,
          ie.current
        ), aa = e, Ia = !0, i = Sn, ii(e.type) ? (Nf = i, Sn = el(a.firstChild)) : Sn = i), Pn(
          t,
          e,
          e.pendingProps.children,
          n
        ), no(t, e), t === null && (e.flags |= 4194304), e.child;
      case 5:
        return t === null && Ee && ((i = a = Sn) && (a = lb(
          a,
          e.type,
          e.pendingProps,
          Ia
        ), a !== null ? (e.stateNode = a, aa = e, Sn = el(a.firstChild), Ia = !1, i = !0) : i = !1), i || Yl(e)), ce(e), i = e.type, u = e.pendingProps, f = t !== null ? t.memoizedProps : null, a = u.children, Ef(i, u) ? a = null : f !== null && Ef(i, f) && (e.flags |= 32), e.memoizedState !== null && (i = rc(
          t,
          e,
          I1,
          null,
          null,
          n
        ), wo._currentValue = i), no(t, e), Pn(t, e, a, n), e.child;
      case 6:
        return t === null && Ee && ((t = n = Sn) && (n = ib(
          n,
          e.pendingProps,
          Ia
        ), n !== null ? (e.stateNode = n, aa = e, Sn = null, t = !0) : t = !1), t || Yl(e)), null;
      case 13:
        return Y0(t, e, n);
      case 4:
        return Tn(
          e,
          e.stateNode.containerInfo
        ), a = e.pendingProps, t === null ? e.child = Ci(
          e,
          null,
          a,
          n
        ) : Pn(t, e, a, n), e.child;
      case 11:
        return B0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 7:
        return a = e.pendingProps, no(t, e), Pn(t, e, a, n), e.child;
      case 8:
        return Pn(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 12:
        return Pn(
          t,
          e,
          e.pendingProps.children,
          n
        ), e.child;
      case 10:
        return Q0(t, e, n);
      case 9:
        return i = e.type._context, a = e.pendingProps.children, Ei(e), i = ca(i), a = a(i), e.flags |= 1, Pn(t, e, a, n), e.child;
      case 14:
        return U0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 15:
        return L0(
          t,
          e,
          e.type,
          e.pendingProps,
          n
        );
      case 19:
        return Bc(t, e, n);
      case 31:
        return sy(t, e, n);
      case 22:
        return k0(
          t,
          e,
          n,
          e.pendingProps
        );
      case 24:
        return Ei(e), a = ca(Fn), t === null ? (i = Pr(), i === null && (i = yn, u = Jr(), i.pooledCache = u, u.refCount++, u !== null && (i.pooledCacheLanes |= n), i = u), e.memoizedState = { parent: a, cache: i }, tc(e), Fl(e, Fn, i)) : ((t.lanes & n) !== 0 && (ec(t, e), $o(e, null, null, n), Ko()), i = t.memoizedState, u = e.memoizedState, i.parent !== a ? (i = { parent: a, cache: a }, e.memoizedState = i, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = i), Fl(e, Fn, a)) : (a = u.cache, Fl(e, Fn, a), a !== i.cache && $r(
          e,
          [Fn],
          n,
          !0
        ))), Pn(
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
        }), a = e.pendingProps, a.name != null && a.name !== "auto" ? e.flags |= t === null ? 18882560 : 18874368 : Ee && Zu(e), t !== null && t.memoizedProps.name !== a.name ? e.flags |= 4194816 : no(t, e), Pn(t, e, a.children, n), e.child;
      case 29:
        throw e.pendingProps;
    }
    throw Error(s(156, e.tag));
  }
  function Bl(t) {
    t.flags |= 4;
  }
  function Lc(t, e, n, a, i) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = n === null ? Sg(e, a) : Sg(e, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), u) {
      if (t.flags |= 16777216, (i & 335544128) === i)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Cm()) t.flags |= 8192;
        else
          throw Ai = ts, Ir;
    } else t.flags &= -16777217;
  }
  function K0(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !Eg(e))
      if (Cm()) t.flags |= 8192;
      else
        throw Ai = ts, Ir;
  }
  function bs(t, e) {
    e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? va() : 536870912, t.lanes |= e, uo |= e);
  }
  function eu(t, e) {
    if (!Ee)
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
  function En(t) {
    var e = t.alternate !== null && t.alternate.child === t.child, n = 0, a = 0;
    if (e)
      for (var i = t.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags & 1206910976, a |= i.flags & 1206910976, i.return = t, i = i.sibling;
    else
      for (i = t.child; i !== null; )
        n |= i.lanes | i.childLanes, a |= i.subtreeFlags, a |= i.flags, i.return = t, i = i.sibling;
    return t.subtreeFlags |= a, t.childLanes = n, e;
  }
  function fy(t, e, n) {
    var a = e.pendingProps;
    switch (Vr(e), e.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return En(e), null;
      case 1:
        return En(e), null;
      case 3:
        return n = e.stateNode, a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), _l(Fn), be(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && ($i(e) ? Bl(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Zr())), En(e), null;
      case 26:
        var i = e.type, u = e.memoizedState;
        return t === null ? (Bl(e), u !== null ? (En(e), K0(e, u)) : (En(e), Lc(
          e,
          i,
          null,
          a,
          n
        ))) : u ? u !== t.memoizedState ? (Bl(e), En(e), K0(e, u)) : (En(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== a && Bl(e), En(e), Lc(
          e,
          i,
          t,
          a,
          n
        )), null;
      case 27:
        if (Ge(e), n = ie.current, i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Bl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return En(e), e.subtreeFlags &= -33554433, null;
          }
          t = It.current, $i(e) ? Rh(e) : (t = mg(i, a, n), e.stateNode = t, Bl(e));
        }
        return En(e), e.subtreeFlags &= -33554433, null;
      case 5:
        if (Ge(e), i = e.type, t !== null && e.stateNode != null)
          t.memoizedProps !== a && Bl(e);
        else {
          if (!a) {
            if (e.stateNode === null)
              throw Error(s(166));
            return En(e), e.subtreeFlags &= -33554433, null;
          }
          if (u = It.current, $i(e))
            Rh(e);
          else {
            var f = du(
              ie.current
            );
            switch (u) {
              case 1:
                u = f.createElementNS(
                  "http://www.w3.org/2000/svg",
                  i
                );
                break;
              case 2:
                u = f.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  i
                );
                break;
              default:
                switch (i) {
                  case "svg":
                    u = f.createElementNS(
                      "http://www.w3.org/2000/svg",
                      i
                    );
                    break;
                  case "math":
                    u = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      i
                    );
                    break;
                  case "script":
                    u = f.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof a.is == "string" ? f.createElement("select", {
                      is: a.is
                    }) : f.createElement("select"), a.multiple ? u.multiple = !0 : a.size && (u.size = a.size);
                    break;
                  default:
                    u = typeof a.is == "string" ? f.createElement(i, { is: a.is }) : f.createElement(i);
                }
            }
            u[b] = e, u[S] = a;
            t: for (f = e.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6)
                u.appendChild(f.stateNode);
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
            e.stateNode = u;
            t: switch (ma(u, i, a), i) {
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
            a && Bl(e);
          }
        }
        return En(e), e.subtreeFlags &= -33554433, Lc(
          e,
          e.type,
          t === null ? null : t.memoizedProps,
          e.pendingProps,
          n
        ), null;
      case 6:
        if (t && e.stateNode != null)
          t.memoizedProps !== a && Bl(e);
        else {
          if (typeof a != "string" && e.stateNode === null)
            throw Error(s(166));
          if (t = ie.current, $i(e)) {
            if (t = e.stateNode, n = e.memoizedProps, a = null, i = aa, i !== null)
              switch (i.tag) {
                case 27:
                case 5:
                  a = i.memoizedProps;
              }
            t[b] = e, t = !!(t.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || Zm(t.nodeValue, n)), t || Yl(e, !0);
          } else
            t = du(t).createTextNode(
              a
            ), t[b] = e, e.stateNode = t;
        }
        return En(e), null;
      case 31:
        if (n = e.memoizedState, t === null || t.memoizedState !== null) {
          if (a = $i(e), n !== null) {
            if (t === null) {
              if (!a) throw Error(s(318));
              if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(s(557));
              t[b] = e;
            } else
              xi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            En(e), t = !1;
          } else
            n = Zr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n), t = !0;
          if (!t)
            return e.flags & 256 ? (qa(e), e) : (qa(e), null);
          if ((e.flags & 128) !== 0)
            throw Error(s(558));
        }
        return En(e), null;
      case 13:
        if (a = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (i = $i(e), a !== null && a.dehydrated !== null) {
            if (t === null) {
              if (!i) throw Error(s(318));
              if (i = e.memoizedState, i = i !== null ? i.dehydrated : null, !i) throw Error(s(317));
              i[b] = e;
            } else
              xi(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
            En(e), i = !1;
          } else
            i = Zr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = i), i = !0;
          if (!i)
            return e.flags & 256 ? (qa(e), e) : (qa(e), null);
        }
        return qa(e), (e.flags & 128) !== 0 ? (e.lanes = n, e) : (n = a !== null, t = t !== null && t.memoizedState !== null, n && (a = e.child, i = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (i = a.alternate.memoizedState.cachePool.pool), u = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (u = a.memoizedState.cachePool.pool), u !== i && (a.flags |= 2048)), n !== t && n && (e.child.flags |= 8192), bs(e, e.updateQueue), En(e), null);
      case 4:
        return be(), t === null && yf(e.stateNode.containerInfo), e.flags |= 67108864, En(e), null;
      case 10:
        return _l(e.type), En(e), null;
      case 19:
        if (uc(e), a = e.memoizedState, a === null) return En(e), null;
        if (i = (e.flags & 128) !== 0, u = a.rendering, u === null)
          if (i) eu(a, !1);
          else {
            if (kn !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = e.child; t !== null; ) {
                if (u = ls(t), u !== null) {
                  for (e.flags |= 128, eu(a, !1), t = u.updateQueue, e.updateQueue = t, bs(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null; )
                    wh(n, t), n = n.sibling;
                  return Jo(
                    e,
                    da.current & 1 | 2
                  ), Ee && Cl(e, a.treeForkCount), e.child;
                }
                t = t.sibling;
              }
            a.tail !== null && Nt() > Os && (e.flags |= 128, i = !0, eu(a, !1), e.lanes = 4194304);
          }
        else {
          if (!i)
            if (t = ls(u), t !== null) {
              if (e.flags |= 128, i = !0, t = t.updateQueue, e.updateQueue = t, bs(e, t), eu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !u.alternate && !Ee)
                return En(e), null;
            } else
              2 * Nt() - a.renderingStartTime > Os && n !== 536870912 && (e.flags |= 128, i = !0, eu(a, !1), e.lanes = 4194304);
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
          return a.rendering = t, a.tail = t.sibling, a.renderingStartTime = Nt(), t.sibling = null, u = da.current, u = i ? u & 1 | 2 : u & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || Ee ? Jo(e, u) : (n = u, Ot(fa, e), Ot(da, n), ba === null && (ba = e)), Ee && Cl(e, a.treeForkCount), t;
        }
        return En(e), null;
      case 22:
      case 23:
        return qa(e), ic(), a = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== a && (e.flags |= 8192) : a && (e.flags |= 8192), a ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (En(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : En(e), n = e.updateQueue, n !== null && bs(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), a = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool), a !== n && (e.flags |= 2048), t !== null && Ae(Ti), null;
      case 24:
        return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), _l(Fn), En(e), null;
      case 25:
        return null;
      case 30:
        return e.flags |= 33554432, En(e), null;
    }
    throw Error(s(156, e.tag));
  }
  function dy(t, e) {
    switch (Vr(e), e.tag) {
      case 1:
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 3:
        return _l(Fn), be(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
      case 26:
      case 27:
      case 5:
        return Ge(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if (qa(e), e.alternate === null)
            throw Error(s(340));
          xi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 13:
        if (qa(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
          if (e.alternate === null)
            throw Error(s(340));
          xi();
        }
        return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 19:
        return uc(e), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, t = e.memoizedState, t !== null && (t.rendering = null, t.tail = null), e.flags |= 4, e) : null;
      case 4:
        return be(), null;
      case 10:
        return _l(e.type), null;
      case 22:
      case 23:
        return qa(e), ic(), t !== null && Ae(Ti), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
      case 24:
        return _l(Fn), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function $0(t, e) {
    switch (Vr(e), e.tag) {
      case 3:
        _l(Fn), be();
        break;
      case 26:
      case 27:
      case 5:
        Ge(e);
        break;
      case 4:
        be();
        break;
      case 31:
        e.memoizedState !== null && qa(e);
        break;
      case 13:
        qa(e);
        break;
      case 19:
        uc(e);
        break;
      case 10:
        _l(e.type);
        break;
      case 22:
      case 23:
        qa(e), ic(), t !== null && Ae(Ti);
        break;
      case 24:
        _l(Fn);
    }
  }
  function nu(t, e) {
    try {
      var n = e.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var i = a.next;
        n = i;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var u = n.create, f = n.inst;
            a = u(), f.destroy = a;
          }
          n = n.next;
        } while (n !== i);
      }
    } catch (g) {
      an(e, e.return, g);
    }
  }
  function Pl(t, e, n) {
    try {
      var a = e.updateQueue, i = a !== null ? a.lastEffect : null;
      if (i !== null) {
        var u = i.next;
        a = u;
        do {
          if ((a.tag & t) === t) {
            var f = a.inst, g = f.destroy;
            if (g !== void 0) {
              f.destroy = void 0, i = e;
              var M = n, N = g;
              try {
                N();
              } catch (F) {
                an(
                  i,
                  M,
                  F
                );
              }
            }
          }
          a = a.next;
        } while (a !== u);
      }
    } catch (F) {
      an(e, e.return, F);
    }
  }
  function J0(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        qh(e, n);
      } catch (a) {
        an(t, t.return, a);
      }
    }
  }
  function W0(t, e, n) {
    n.props = _i(
      t.type,
      t.memoizedProps
    ), n.state = t.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      an(t, e, a);
    }
  }
  function gl(t, e) {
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
            var i = t.stateNode, u = Tl(t.memoizedProps, i);
            (i.ref === null || i.ref.name !== u) && (i.ref = lg(u)), a = i.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var f = new Fa(t);
              p(
                t.child,
                !1,
                nb,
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
      an(t, e, g);
    }
  }
  function ha(t, e) {
    var n = t.ref, a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (i) {
          an(t, e, i);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (i) {
          an(t, e, i);
        }
      else n.current = null;
  }
  function xs(t, e) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && e !== null)
      for (var n = 0; n < e.length; n++)
        cg(
          t.stateNode,
          e[n]
        );
  }
  function P0(t) {
    for (var e = t.return; e !== null && (Hc(e) && cg(t.stateNode, e.stateNode), !kc(e)); )
      e = e.return;
  }
  function au(t) {
    for (var e = t.return; e !== null && (Hc(e) && ab(t.stateNode, e.stateNode), !kc(e)); )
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
    } catch (i) {
      an(t, t.return, i);
    }
  }
  function Xc(t, e, n) {
    try {
      var a = t.stateNode;
      Hy(a, t.type, n, e), a[S] = e;
    } catch (i) {
      an(t, t.return, i);
    }
  }
  function I0(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && ii(t.type) || t.tag === 4;
  }
  function Gc(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || I0(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && ii(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function jc(t, e, n, a) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(i, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(i), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = _e)), xs(t, a), rt = !0;
    else if (i !== 4 && (i === 27 && (xs(t, a), a = null, ii(t.type) && (n = t.stateNode, e = null)), t = t.child, t !== null))
      for (jc(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        jc(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function ws(t, e, n, a) {
    var i = t.tag;
    if (i === 5 || i === 6)
      i = t.stateNode, e ? n.insertBefore(i, e) : n.appendChild(i), xs(t, a), rt = !0;
    else if (i !== 4 && (i === 27 && (xs(t, a), a = null, ii(t.type) && (n = t.stateNode)), t = t.child, t !== null))
      for (ws(
        t,
        e,
        n,
        a
      ), t = t.sibling; t !== null; )
        ws(
          t,
          e,
          n,
          a
        ), t = t.sibling;
  }
  function tm(t) {
    var e = t.stateNode, n = t.memoizedProps;
    try {
      for (var a = t.type, i = e.attributes; i.length; )
        e.removeAttributeNode(i[0]);
      ma(e, a, n), e[b] = t, e[S] = n;
    } catch (u) {
      an(t, t.return, u);
    }
  }
  var Ss = !1, Xa = null;
  function em(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Ss = !0);
  }
  var vl = null;
  function nm() {
    var t = vl;
    return vl = null, t;
  }
  var _a = 0;
  function ao(t, e, n, a, i) {
    return _a = 0, am(
      t.child,
      e,
      n,
      a,
      i
    );
  }
  function am(t, e, n, a, i) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var f = t.stateNode;
        if (a !== null) {
          var g = Rf(f);
          a.push(g), g.view && (u = !0);
        } else
          u || Rf(f).view && (u = !0);
        Ss = !0, ng(
          f,
          _a === 0 ? e : e + "_" + _a,
          n
        ), _a++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && i || am(
        t.child,
        e,
        n,
        a,
        i
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function pl(t, e) {
    for (; t !== null; )
      t.tag === 5 ? ag(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && e || pl(
        t.child,
        e
      )), t = t.sibling;
  }
  function Es(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Es(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var e = t.memoizedProps;
          if (e.name == null || e.name === "auto")
            throw Error(s(544));
          var n = e.name;
          e = Rl(e.default, e.share), e !== "none" && (ao(
            t,
            n,
            e,
            null,
            !1
          ) || pl(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function Yc(t, e) {
    if (t.tag === 30) {
      var n = t.stateNode, a = t.memoizedProps, i = Tl(a, n), u = Rl(
        a.default,
        n.paired ? a.share : a.enter
      );
      u !== "none" ? ao(t, i, u, null, !1) ? (Es(t), n.paired || e || fo(t, a.onEnter)) : pl(t.child, !1) : Es(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Yc(t, e), t = t.sibling;
    else Es(t);
  }
  function Fc(t) {
    if (Xa !== null && Xa.size !== 0) {
      var e = Xa;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var n = t.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var i = e.get(a);
                if (i !== void 0) {
                  var u = Rl(
                    n.default,
                    n.share
                  );
                  if (u !== "none" && (ao(
                    t,
                    a,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, i.paired = u, u.paired = i, fo(t, n.onShare)) : pl(t.child, !1)), e.delete(a), e.size === 0) break;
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
      var e = t.memoizedProps, n = Tl(e, t.stateNode), a = Xa !== null ? Xa.get(n) : void 0, i = Rl(
        e.default,
        a !== void 0 ? e.share : e.exit
      );
      i !== "none" && (ao(t, n, i, null, !1) ? a !== void 0 ? (i = t.stateNode, a.paired = i, i.paired = a, Xa.delete(n), fo(t, e.onShare)) : fo(t, e.onExit) : pl(t.child, !1)), Xa !== null && Fc(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Vc(t), t = t.sibling;
    else
      Xa !== null && Fc(t);
  }
  function lm(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = Tl(e, t.stateNode);
        e = Rl(e.default, e.update), t.flags &= -5, e !== "none" && ao(
          t,
          n,
          e,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && lm(t);
      t = t.sibling;
    }
  }
  function Qc(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var e = t.stateNode;
            e.paired !== null && (e.paired = null, pl(t.child, !1));
          }
          Qc(t);
        }
        t = t.sibling;
      }
  }
  function Ms(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, pl(t.child, !1), Qc(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ms(t), t = t.sibling;
    else Qc(t);
  }
  function im(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? pl(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && im(t), t = t.sibling;
  }
  function Zc(t, e, n, a, i, u, f) {
    for (var g = !1; e !== null; ) {
      if (e.tag === 5) {
        var M = e.stateNode;
        if (u !== null && _a < u.length) {
          var N = u[_a], F = Rf(M);
          (N.view || F.view) && (g = !0);
          var P;
          if (P = (t.flags & 4) === 0)
            if (F.clip) P = !0;
            else {
              P = N.rect;
              var z = F.rect;
              P = P.y !== z.y || P.x !== z.x || P.height !== z.height || P.width !== z.width;
            }
          P && (t.flags |= 4), F.abs ? F = !N.abs : (N = N.rect, F = F.rect, F = N.height !== F.height || N.width !== F.width), F && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && ng(
          M,
          _a === 0 ? n : n + "_" + _a,
          i
        ), g && (t.flags & 4) !== 0 || (vl === null && (vl = []), vl.push(
          M,
          _a === 0 ? a : a + "_" + _a,
          e.memoizedProps
        )), _a++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && f ? t.flags |= e.flags & 32 : Zc(
        t,
        e.child,
        n,
        a,
        i,
        u,
        f
      ) && (g = !0));
      e = e.sibling;
    }
    return g;
  }
  function om(t, e) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var n = t.memoizedProps, a = t.stateNode, i = Tl(n, a), u = Rl(n.default, n.update), f;
        f = t.memoizedState, t.memoizedState = null, a = t;
        var g = t.child;
        _a = 0, i = Zc(
          a,
          g,
          i,
          i,
          u,
          f,
          !1
        ), (t.flags & 4) !== 0 && i && fo(t, n.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && om(t);
      t = t.sibling;
    }
  }
  var la = !1, Ie = !1, yl = !1, Kc = !1, um = typeof WeakSet == "function" ? WeakSet : Set, ia = null, bl = !1, lu = !1, Ts = !1, $c = !1;
  function hy(t, e, n) {
    if (t = t.containerInfo, wf = So, t = fh(t), Ur(t)) {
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
            var u = i.anchorOffset, f = i.focusNode;
            i = i.focusOffset;
            try {
              a.nodeType, f.nodeType;
            } catch {
              a = null;
              break t;
            }
            var g = 0, M = -1, N = -1, F = 0, P = 0, z = t, q = null;
            e: for (; ; ) {
              for (var Mt; z !== a || u !== 0 && z.nodeType !== 3 || (M = g + u), z !== f || i !== 0 && z.nodeType !== 3 || (N = g + i), z.nodeType === 3 && (g += z.nodeValue.length), (Mt = z.firstChild) !== null; )
                q = z, z = Mt;
              for (; ; ) {
                if (z === t) break e;
                if (q === a && ++F === u && (M = g), q === f && ++P === i && (N = g), (Mt = z.nextSibling) !== null) break;
                z = q, q = z.parentNode;
              }
              z = Mt;
            }
            a = M === -1 || N === -1 ? null : { start: M, end: N };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Sf = { focusedElem: t, selectionRange: a }, So = !1, n = (n & 335544064) === n, ia = e, e = n ? 9270 : 1024; ia !== null; ) {
      if (t = ia, n && (a = t.deletions, a !== null))
        for (u = 0; u < a.length; u++)
          n && Vc(a[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        n && em(t), Rs(n);
      else {
        if (t.tag === 22) {
          if (a = t.alternate, t.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && Vc(a), Rs(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && em(t), Rs(n);
            continue;
          }
        }
        a = t.child, (t.subtreeFlags & e) !== 0 && a !== null ? (a.return = t, ia = a) : (n && lm(t), Rs(n));
      }
    }
    Xa = null;
  }
  function Rs(t) {
    for (; ia !== null; ) {
      var e = ia, n = t, a = e.alternate, i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((i & 1024) !== 0 && a !== null) {
            n = void 0, i = a.memoizedProps, a = a.memoizedState;
            var u = e.stateNode;
            try {
              var f = _i(
                e.type,
                i
              );
              n = u.getSnapshotBeforeUpdate(
                f,
                a
              ), u.__reactInternalSnapshotBeforeUpdate = n;
            } catch (g) {
              an(e, e.return, g);
            }
          }
          break;
        case 3:
          if ((i & 1024) !== 0) {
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
          n && a !== null && (n = Tl(
            a.memoizedProps,
            a.stateNode
          ), i = e.memoizedProps, i = Rl(i.default, i.update), i !== "none" && ao(
            a,
            n,
            i,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((i & 1024) !== 0) throw Error(s(163));
      }
      if (a = e.sibling, a !== null) {
        a.return = e.return, ia = a;
        break;
      }
      ia = e.return;
    }
  }
  function sm(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        xl(t, n), a & 4 && nu(5, n);
        break;
      case 1:
        if (xl(t, n), a & 4)
          if (t = n.stateNode, e === null)
            try {
              t.componentDidMount();
            } catch (f) {
              an(n, n.return, f);
            }
          else {
            var i = _i(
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
              an(
                n,
                n.return,
                f
              );
            }
          }
        a & 64 && J0(n), a & 512 && gl(n, n.return);
        break;
      case 3:
        if (xl(t, n), a & 64 && (t = n.updateQueue, t !== null)) {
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
            qh(t, e);
          } catch (f) {
            an(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && tm(n);
      case 26:
      case 5:
        xl(t, n), e === null && a & 4 && qc(n), a & 512 && gl(n, n.return);
        break;
      case 12:
        xl(t, n);
        break;
      case 31:
        xl(t, n), a & 4 && dm(t, n);
        break;
      case 13:
        xl(t, n), a & 4 && hm(t, n), a & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = Ty.bind(
          null,
          n
        ), ob(t, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || la, !a) {
          var u = e !== null && e.memoizedState !== null || Ie;
          e = la, i = Ie, la = a, (Ie = u) && !i ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), cl(
            t,
            n,
            a
          )) : xl(t, n), la = e, Ie = i;
        }
        break;
      case 30:
        xl(t, n), a & 512 && gl(n, n.return);
        break;
      case 7:
        a & 512 && gl(n, n.return);
      default:
        xl(t, n);
    }
  }
  function Jc(t, e) {
    for (t = t.child; t !== null; )
      rm(t, e), t = t.sibling;
  }
  function rm(t, e) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var n = t.stateNode;
          if (e) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var i = t.stateNode, u = t.memoizedProps.style, f = u != null && u.hasOwnProperty("display") ? u.display : null;
            i.style.display = f == null || typeof f == "boolean" ? "" : ("" + f).trim();
          }
        } catch (M) {
          an(t, t.return, M);
        }
        Wc(t, e);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = e ? "" : t.memoizedProps, rt = !0;
        } catch (M) {
          an(t, t.return, M);
        }
        break;
      case 18:
        try {
          var g = t.stateNode;
          e ? eg(g, !0) : eg(t.stateNode, !1);
        } catch (M) {
          an(t, t.return, M);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && Jc(t, e);
        break;
      default:
        Jc(t, e);
    }
  }
  function Wc(t, e) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var n = t, a = e;
          switch (n.tag) {
            case 4:
              rm(n, a);
              break t;
            case 22:
              n.memoizedState === null && Wc(n, a);
              break t;
            default:
              Wc(n, a);
          }
        }
        t = t.sibling;
      }
  }
  function cm(t) {
    var e = t.alternate;
    e !== null && (t.alternate = null, cm(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && it(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var zn = null, Oa = !1;
  function sl(t, e, n) {
    for (n = n.child; n !== null; )
      fm(t, e, n), n = n.sibling;
  }
  function fm(t, e, n) {
    if (tn && typeof tn.onCommitFiberUnmount == "function")
      try {
        tn.onCommitFiberUnmount(Ve, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        Ie || ha(n, e), sl(
          t,
          e,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !Ie && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        Ie || ha(n, e), au(n);
        var a = zn, i = Oa;
        ii(n.type) && (zn = n.stateNode, Oa = !1), sl(
          t,
          e,
          n
        ), gg(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), zn = a, Oa = i;
        break;
      case 5:
        Ie || ha(n, e), au(n);
      case 6:
        if (n.tag === 6 && au(n), a = zn, i = Oa, zn = null, sl(
          t,
          e,
          n
        ), zn = a, Oa = i, zn !== null)
          if (Oa)
            try {
              (zn.nodeType === 9 ? zn.body : zn.nodeName === "HTML" ? zn.ownerDocument.body : zn).removeChild(n.stateNode), rt = !0;
            } catch (u) {
              an(
                n,
                e,
                u
              );
            }
          else
            try {
              zn.removeChild(n.stateNode), rt = !0;
            } catch (u) {
              an(
                n,
                e,
                u
              );
            }
        break;
      case 18:
        zn !== null && (Oa ? (t = zn, tg(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          n.stateNode
        ), Eo(t)) : tg(zn, n.stateNode));
        break;
      case 4:
        a = zn, i = Oa, zn = n.stateNode.containerInfo, Oa = !0, sl(
          t,
          e,
          n
        ), zn = a, Oa = i;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Pl(2, n, e), Ie || Pl(4, n, e), sl(
          t,
          e,
          n
        );
        break;
      case 1:
        Ie || (ha(n, e), a = n.stateNode, typeof a.componentWillUnmount == "function" && W0(
          n,
          e,
          a
        )), sl(
          t,
          e,
          n
        );
        break;
      case 21:
        sl(
          t,
          e,
          n
        );
        break;
      case 22:
        Ie = (a = Ie) || n.memoizedState !== null, sl(
          t,
          e,
          n
        ), Ie = a;
        break;
      case 30:
        ha(n, e), sl(
          t,
          e,
          n
        );
        break;
      case 7:
        Ie || ha(n, e), sl(
          t,
          e,
          n
        );
        break;
      default:
        sl(
          t,
          e,
          n
        );
    }
  }
  function dm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Eo(t);
      } catch (n) {
        an(e, e.return, n);
      }
    }
  }
  function hm(t, e) {
    if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Eo(t);
      } catch (n) {
        an(e, e.return, n);
      }
  }
  function my(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new um()), e;
      case 22:
        return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new um()), e;
      default:
        throw Error(s(435, t.tag));
    }
  }
  function As(t, e) {
    var n = my(t);
    e.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var i = Ry.bind(null, t, a);
        a.then(i, i);
      }
    });
  }
  function Ma(t, e, n) {
    var a = e.deletions;
    if (a !== null)
      for (var i = 0; i < a.length; i++) {
        var u = a[i], f = t, g = e, M = g;
        t: for (; M !== null; ) {
          switch (M.tag) {
            case 27:
              if (ii(M.type)) {
                zn = M.stateNode, Oa = !1;
                break t;
              }
              break;
            case 5:
              zn = M.stateNode, Oa = !1;
              break t;
            case 3:
            case 4:
              zn = M.stateNode.containerInfo, Oa = !0;
              break t;
          }
          M = M.return;
        }
        if (zn === null) throw Error(s(160));
        fm(f, g, u), zn = null, Oa = !1, f = u.alternate, f !== null && (f.return = null), u.return = null;
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; )
        mm(e, t, n), e = e.sibling;
  }
  var rl = null;
  function mm(t, e, n) {
    var a = t.alternate, i = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i & 4 && (a = t.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var u = 0; u < a.length; u++) {
            var f = a[u];
            f.ref.impl = f.nextImpl;
          }
        Ma(e, t, n), Ta(t), i & 4 && (Pl(3, t, t.return), nu(3, t), Pl(5, t, t.return));
        break;
      case 1:
        Ma(e, t, n), Ta(t), i & 512 && (Ie || a === null || ha(a, a.return)), i & 64 && la && (t = t.updateQueue, t !== null && (e = t.callbacks, e !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? e : n.concat(e))));
        break;
      case 26:
        if (u = rl, Ma(e, t, n), Ta(t), i & 512 && (Ie || a === null || ha(a, a.return)), i & 4)
          if (i = a !== null ? a.memoizedState : null, n = t.memoizedState, a === null)
            if (n === null)
              if (t.stateNode === null)
                if (la)
                  t.stateNode = Wm(
                    t.type,
                    t.memoizedProps,
                    e.containerInfo,
                    t
                  );
                else {
                  t: {
                    e = t.type, n = t.memoizedProps, i = u.ownerDocument || u;
                    e: switch (e) {
                      case "title":
                        a = i.getElementsByTagName("title")[0], (!a || a[et] || a[b] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = i.createElement(e), i.head.insertBefore(
                          a,
                          i.querySelector("head > title")
                        )), ma(a, e, n), a[b] = t, Wt(a), e = a;
                        break t;
                      case "link":
                        if (u = wg(
                          "link",
                          "href",
                          i
                        ).get(e + (n.href || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (a = u[f], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              u.splice(f, 1);
                              break e;
                            }
                        }
                        a = i.createElement(e), ma(a, e, n), i.head.appendChild(a);
                        break;
                      case "meta":
                        if (u = wg(
                          "meta",
                          "content",
                          i
                        ).get(e + (n.content || ""))) {
                          for (f = 0; f < u.length; f++)
                            if (a = u[f], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              u.splice(f, 1);
                              break e;
                            }
                        }
                        a = i.createElement(e), ma(a, e, n), i.head.appendChild(a);
                        break;
                      default:
                        throw Error(s(468, e));
                    }
                    a[b] = t, Wt(a), e = a;
                  }
                  t.stateNode = e;
                }
              else
                la || Lf(u, t.type, t.stateNode);
            else
              t.stateNode = xg(
                u,
                n,
                t.memoizedProps
              );
          else
            i !== n ? (i === null ? (e = a.stateNode, e === null || Ie || e.parentNode.removeChild(e)) : i.count--, n === null ? la || Lf(u, t.type, t.stateNode) : xg(u, n, t.memoizedProps)) : n === null && t.stateNode !== null && Xc(
              t,
              t.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Ma(e, t, n), Ta(t), i & 512 && (Ie || a === null || ha(a, a.return)), a !== null && i & 4 && Xc(
          t,
          t.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (u = yl, yl = !1, Ma(e, t, n), yl = u, Ta(t), i & 512 && (Ie || a === null || ha(a, a.return)), t.flags & 32) {
          e = t.stateNode;
          try {
            ra(e, ""), rt = !0;
          } catch (F) {
            an(t, t.return, F);
          }
        }
        i & 4 && t.stateNode != null && (e = t.memoizedProps, Xc(
          t,
          e,
          a !== null ? a.memoizedProps : e
        )), i & 1024 && (Kc = !0);
        break;
      case 6:
        if (Ma(e, t, n), Ta(t), i & 4) {
          if (t.stateNode === null)
            throw Error(s(162));
          e = t.memoizedProps, n = t.stateNode;
          try {
            n.nodeValue = e, rt = !0;
          } catch (F) {
            an(t, t.return, F);
          }
        }
        break;
      case 3:
        if (rt = !1, js = null, u = rl, rl = hu(e.containerInfo), Ma(e, t, n), rl = u, Ta(t), i & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Eo(e.containerInfo);
          } catch (F) {
            an(t, t.return, F);
          }
        Kc && (Kc = !1, gm(t)), rt = !1;
        break;
      case 4:
        i = yl, yl = la, a = $t(), u = rl, rl = hu(
          t.stateNode.containerInfo
        ), Ma(e, t, n), Ta(t), rl = u, rt && lu && (Ts = !0), rt = a, yl = i;
        break;
      case 12:
        Ma(e, t, n), Ta(t);
        break;
      case 31:
        Ma(e, t, n), Ta(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, As(t, e)));
        break;
      case 13:
        Ma(e, t, n), Ta(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (_s = Nt()), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, As(t, e)));
        break;
      case 22:
        u = t.memoizedState !== null, f = a !== null && a.memoizedState !== null;
        var g = la, M = Ie, N = yl;
        la = g || u, yl = N || u, Ie = M || f, Ma(e, t, n), Ie = M, yl = N, la = g, Ta(t), i & 8192 && (e = t.stateNode, e._visibility = u ? e._visibility & -2 : e._visibility | 1, !u || a === null || f || la || Ie || (e = f || Ie, n = la, a = Ie, la = u || la, Ie = e, Il(t, 2), la = n, Ie = a), !u && yl || Jc(t, u)), i & 4 && (e = t.updateQueue, e !== null && (n = e.retryQueue, n !== null && (e.retryQueue = null, As(t, n))));
        break;
      case 19:
        Ma(e, t, n), Ta(t), i & 4 && (e = t.updateQueue, e !== null && (t.updateQueue = null, As(t, e)));
        break;
      case 30:
        i & 512 && (Ie || a === null || ha(a, a.return)), i = $t(), u = lu, f = (n & 335544064) === n, g = t.memoizedProps, lu = f && Rl(
          g.default,
          g.update
        ) !== "none", Ma(e, t, n), Ta(t), f && a !== null && rt && (t.flags |= 4), lu = u, rt = i;
        break;
      case 21:
        break;
      case 7:
        i & 512 && (Ie || a === null || ha(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = t);
      default:
        Ma(e, t, n), Ta(t);
    }
  }
  function Ta(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if (I0(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var i = t.return; i !== null; ) {
          if (Hc(i)) {
            var u = i.stateNode;
            a === null ? a = [u] : a.push(u);
          }
          if (kc(i)) break;
          i = i.return;
        }
        var f = a;
        if (n == null) throw Error(s(160));
        switch (n.tag) {
          case 27:
            var g = n.stateNode, M = Gc(t);
            ws(
              t,
              M,
              g,
              f
            );
            break;
          case 5:
            var N = n.stateNode;
            n.flags & 32 && (ra(N, ""), n.flags &= -33);
            var F = Gc(t);
            ws(
              t,
              F,
              N,
              f
            );
            break;
          case 3:
          case 4:
            var P = n.stateNode.containerInfo, z = Gc(t);
            jc(
              t,
              z,
              P,
              f
            );
            break;
          default:
            throw Error(s(161));
        }
      } catch (q) {
        an(t, t.return, q);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function gm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        gm(e), e.tag === 5 && e.flags & 1024 && (e = e.stateNode, So = !0, e.reset(), So = !1), t = t.sibling;
      }
  }
  function lo(t, e) {
    if (e.subtreeFlags & 9270)
      for (e = e.child; e !== null; )
        vm(e, t), e = e.sibling;
    else om(e);
  }
  function vm(t, e) {
    var n = t.alternate;
    if (n === null) Yc(t, !1);
    else
      switch (t.tag) {
        case 3:
          if ($c = bl = !1, nm(), lo(e, t), !bl && !Ts) {
            if (t = vl, t !== null)
              for (var a = 0; a < t.length; a += 3) {
                n = t[a];
                var i = t[a + 1];
                ag(n, t[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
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
            )), $c = !0;
          }
          vl = null;
          break;
        case 5:
          lo(e, t);
          break;
        case 4:
          a = bl, bl = !1, lo(e, t), bl && (Ts = !0), bl = a;
          break;
        case 22:
          t.memoizedState === null && (n.memoizedState !== null ? Yc(t, !1) : lo(e, t));
          break;
        case 30:
          a = bl, i = nm(), bl = !1, lo(e, t), bl && (t.flags |= 4);
          var u = t.memoizedProps, f = t.stateNode;
          e = Tl(u, f), f = Tl(n.memoizedProps, f);
          var g = Rl(u.default, u.update);
          g === "none" ? e = !1 : (u = n.memoizedState, n.memoizedState = null, n = t.child, _a = 0, e = Zc(
            t,
            n,
            e,
            f,
            g,
            u,
            !0
          ), _a !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && e ? (fo(
            t,
            t.memoizedProps.onUpdate
          ), vl = i) : i !== null && (i.push.apply(i, vl), vl = i), bl = (t.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          lo(e, t);
      }
  }
  function xl(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; )
        sm(t, e.alternate, e), e = e.sibling;
  }
  function Il(t, e) {
    for (t = t.child; t !== null; ) {
      var n = t, a = e;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Pl(4, n, n.return), Il(
            n,
            a
          );
          break;
        case 1:
          ha(n, n.return);
          var i = n.stateNode;
          typeof i.componentWillUnmount == "function" && W0(
            n,
            n.return,
            i
          ), Il(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && gg(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          ha(n, n.return), n.tag !== 5 && n.tag !== 27 || au(n), Il(
            n,
            a
          );
          break;
        case 6:
          au(n);
          break;
        case 26:
          ha(n, n.return), i = n.stateNode, n.memoizedState !== null || i === null || Ie || i.parentNode.removeChild(i), Il(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && Il(
            n,
            a
          );
          break;
        case 30:
          ha(n, n.return), Il(
            n,
            a
          );
          break;
        case 7:
          ha(n, n.return);
        default:
          Il(
            n,
            a
          );
      }
      t = t.sibling;
    }
  }
  function cl(t, e, n) {
    for (n = (e.subtreeFlags & 8772) !== 0 ? n : n & -2, e = e.child; e !== null; ) {
      var a = e.alternate, i = t, u = e, f = u.flags, g = (n & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          cl(
            i,
            u,
            n
          ), nu(4, u);
          break;
        case 1:
          if (cl(
            i,
            u,
            n
          ), a = u, i = a.stateNode, typeof i.componentDidMount == "function")
            try {
              i.componentDidMount();
            } catch (F) {
              an(a, a.return, F);
            }
          if (a = u, i = a.updateQueue, i !== null) {
            var M = a.stateNode;
            try {
              var N = i.shared.hiddenCallbacks;
              if (N !== null)
                for (i.shared.hiddenCallbacks = null, i = 0; i < N.length; i++)
                  Hh(N[i], M);
            } catch (F) {
              an(a, a.return, F);
            }
          }
          g && f & 64 && J0(u), gl(u, u.return);
          break;
        case 27:
          (n & 2) !== 0 && tm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || P0(u), cl(
            i,
            u,
            n
          ), g && a === null && f & 4 && qc(u), gl(u, u.return);
          break;
        case 6:
          P0(u);
          break;
        case 26:
          M = u.stateNode, u.memoizedState !== null || M === null || la || Lf(
            hu(M.ownerDocument),
            u.type,
            M
          ), cl(
            i,
            u,
            n
          ), g && a === null && f & 4 && qc(u), gl(u, u.return);
          break;
        case 12:
          cl(
            i,
            u,
            n
          );
          break;
        case 31:
          cl(
            i,
            u,
            n
          ), g && f & 4 && dm(i, u);
          break;
        case 13:
          cl(
            i,
            u,
            n
          ), g && f & 4 && hm(i, u);
          break;
        case 22:
          u.memoizedState === null && cl(
            i,
            u,
            n
          ), gl(u, u.return);
          break;
        case 30:
          cl(
            i,
            u,
            n
          ), gl(u, u.return);
          break;
        case 7:
          gl(u, u.return);
        default:
          cl(
            i,
            u,
            n
          );
      }
      e = e.sibling;
    }
  }
  function Pc(t, e) {
    var n = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && Yo(n));
  }
  function Ic(t, e) {
    t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Yo(t));
  }
  function tl(t, e, n, a) {
    var i = (n & 335544064) === n;
    if (e.subtreeFlags & (i ? 10262 : 10256))
      for (e = e.child; e !== null; )
        pm(
          t,
          e,
          n,
          a
        ), e = e.sibling;
    else i && im(e);
  }
  function pm(t, e, n, a) {
    var i = (n & 335544064) === n;
    i && e.alternate === null && e.return !== null && e.return.alternate !== null && Ms(e);
    var u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        tl(
          t,
          e,
          n,
          a
        ), u & 2048 && nu(9, e);
        break;
      case 1:
        tl(
          t,
          e,
          n,
          a
        );
        break;
      case 3:
        tl(
          t,
          e,
          n,
          a
        ), i && $c && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, e.alternate !== null && (u = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== u && (e.refCount++, u != null && Yo(u)));
        break;
      case 12:
        if (u & 2048) {
          tl(
            t,
            e,
            n,
            a
          ), u = e.stateNode;
          try {
            var f = e.memoizedProps, g = f.id, M = f.onPostCommit;
            typeof M == "function" && M(
              g,
              e.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (N) {
            an(e, e.return, N);
          }
        } else
          tl(
            t,
            e,
            n,
            a
          );
        break;
      case 31:
        tl(
          t,
          e,
          n,
          a
        );
        break;
      case 13:
        tl(
          t,
          e,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        f = e.stateNode, g = e.alternate, e.memoizedState !== null ? (i && g !== null && g.memoizedState === null && Ms(g), f._visibility & 2 ? tl(
          t,
          e,
          n,
          a
        ) : iu(
          t,
          e
        )) : (i && g !== null && g.memoizedState !== null && Ms(e), f._visibility & 2 ? tl(
          t,
          e,
          n,
          a
        ) : (f._visibility |= 2, io(
          t,
          e,
          n,
          a,
          (e.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && Pc(g, e);
        break;
      case 24:
        tl(
          t,
          e,
          n,
          a
        ), u & 2048 && Ic(e.alternate, e);
        break;
      case 30:
        i && (u = e.alternate, u !== null && (pl(u.child, !0), pl(e.child, !0))), tl(
          t,
          e,
          n,
          a
        );
        break;
      default:
        tl(
          t,
          e,
          n,
          a
        );
    }
  }
  function io(t, e, n, a, i) {
    for (i = i && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null; ) {
      var u = t, f = e, g = n, M = a, N = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          io(
            u,
            f,
            g,
            M,
            i
          ), nu(8, f);
          break;
        case 23:
          break;
        case 22:
          var F = f.stateNode;
          f.memoizedState !== null ? F._visibility & 2 ? io(
            u,
            f,
            g,
            M,
            i
          ) : iu(
            u,
            f
          ) : (F._visibility |= 2, io(
            u,
            f,
            g,
            M,
            i
          )), i && N & 2048 && Pc(
            f.alternate,
            f
          );
          break;
        case 24:
          io(
            u,
            f,
            g,
            M,
            i
          ), i && N & 2048 && Ic(f.alternate, f);
          break;
        default:
          io(
            u,
            f,
            g,
            M,
            i
          );
      }
      e = e.sibling;
    }
  }
  function iu(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t, a = e, i = a.flags;
        switch (a.tag) {
          case 22:
            iu(n, a), i & 2048 && Pc(
              a.alternate,
              a
            );
            break;
          case 24:
            iu(n, a), i & 2048 && Ic(a.alternate, a);
            break;
          default:
            iu(n, a);
        }
        e = e.sibling;
      }
  }
  var Oi = 8192;
  function Ni(t, e, n) {
    if (t.subtreeFlags & Oi)
      for (t = t.child; t !== null; )
        ym(
          t,
          e,
          n
        ), t = t.sibling;
  }
  function ym(t, e, n) {
    switch (t.tag) {
      case 26:
        Ni(
          t,
          e,
          n
        ), t.flags & Oi && (t.memoizedState !== null ? xb(
          n,
          rl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (e & 335544128) === e && Tg(n, t)));
        break;
      case 5:
        Ni(
          t,
          e,
          n
        ), t.flags & Oi && (t = t.stateNode, (e & 335544128) === e && Tg(n, t));
        break;
      case 3:
      case 4:
        var a = rl;
        rl = hu(t.stateNode.containerInfo), Ni(
          t,
          e,
          n
        ), rl = a;
        break;
      case 22:
        t.memoizedState === null && (a = t.alternate, a !== null && a.memoizedState !== null ? (a = Oi, Oi = 16777216, Ni(
          t,
          e,
          n
        ), Oi = a) : Ni(
          t,
          e,
          n
        ));
        break;
      case 30:
        if ((t.flags & Oi) !== 0 && (a = t.memoizedProps.name, a != null && a !== "auto")) {
          var i = t.stateNode;
          i.paired = null, Xa === null && (Xa = /* @__PURE__ */ new Map()), Xa.set(a, i);
        }
        Ni(
          t,
          e,
          n
        );
        break;
      default:
        Ni(
          t,
          e,
          n
        );
    }
  }
  function bm(t) {
    var e = t.alternate;
    if (e !== null && (t = e.child, t !== null)) {
      e.child = null;
      do
        e = t.sibling, t.sibling = null, t = e;
      while (t !== null);
    }
  }
  function ou(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          ia = a, wm(
            a,
            t
          );
        }
      bm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        xm(t), t = t.sibling;
  }
  function xm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ou(t), t.flags & 2048 && Pl(9, t, t.return);
        break;
      case 3:
        ou(t);
        break;
      case 12:
        ou(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Cs(t)) : ou(t);
        break;
      default:
        ou(t);
    }
  }
  function Cs(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          ia = a, wm(
            a,
            t
          );
        }
      bm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (e = t, e.tag) {
        case 0:
        case 11:
        case 15:
          Pl(8, e, e.return), Cs(e);
          break;
        case 22:
          n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, Cs(e));
          break;
        default:
          Cs(e);
      }
      t = t.sibling;
    }
  }
  function wm(t, e) {
    for (; ia !== null; ) {
      var n = ia;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Pl(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Yo(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, ia = a;
      else
        t: for (n = t; ia !== null; ) {
          a = ia;
          var i = a.sibling, u = a.return;
          if (cm(a), a === n) {
            ia = null;
            break t;
          }
          if (i !== null) {
            i.return = u, ia = i;
            break t;
          }
          ia = u;
        }
    }
  }
  var gy = {
    getCacheForType: function(t) {
      var e = ca(Fn), n = e.data.get(t);
      return n === void 0 && (n = t(), e.data.set(t, n)), n;
    },
    cacheSignal: function() {
      return ca(Fn).controller.signal;
    }
  }, vy = typeof WeakMap == "function" ? WeakMap : Map, Ze = 0, yn = null, Ce = null, De = 0, nn = 0, Ga = null, ti = !1, oo = !1, tf = !1, Ul = 0, kn = 0, ei = 0, Di = 0, zs = 0, ja = 0, uo = 0, uu = null, Na = null, ef = !1, _s = 0, Sm = 0, Os = 1 / 0, Ns = null, ni = null, Dn = 0, fl = null, Bi = null, wl = 0, nf = 0, af = null, Em = null, so = null, ro = null, co = null, su = 0, Ds = null;
  function Ya() {
    return (Ze & 2) !== 0 && De !== 0 ? De & -De : ut.T !== null ? mf() : Ua();
  }
  function Mm() {
    if (ja === 0)
      if ((De & 536870912) === 0 || Ee) {
        var t = We;
        We <<= 1, (We & 3932160) === 0 && (We = 262144), ja = t;
      } else ja = 536870912;
    return t = fa.current, t !== null && (t.flags |= 32), ja;
  }
  function fo(t, e) {
    if (e != null) {
      var n = t.stateNode, a = n.ref;
      a === null && (a = n.ref = lg(
        Tl(t.memoizedProps, n)
      )), ro === null && (ro = []), ro.push(e.bind(null, a));
    }
  }
  function Da(t, e, n) {
    (t === yn && (nn === 2 || nn === 9) || t.cancelPendingCommit !== null) && (ho(t, 0), ai(
      t,
      De,
      ja,
      !1
    )), Rn(t, n), ((Ze & 2) === 0 || t !== yn) && (t === yn && ((Ze & 2) === 0 && (Di |= n), kn === 4 && ai(
      t,
      De,
      ja,
      !1
    )), Sl(t));
  }
  function Tm(t, e, n) {
    if ((Ze & 6) !== 0) throw Error(s(327));
    var a = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || wn(t, e), i = a ? by(t, e) : of(t, e, !0), u = a;
    do {
      if (i === 0) {
        oo && !a && ai(t, e, 0, !1);
        break;
      } else {
        if (n = t.current.alternate, u && !py(n)) {
          i = of(t, e, !1), u = !1;
          continue;
        }
        if (i === 2) {
          if (u = e, t.errorRecoveryDisabledLanes & u)
            var f = 0;
          else
            f = t.pendingLanes & -536870913, f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
          if (f !== 0) {
            e = f;
            t: {
              var g = t;
              i = uu;
              var M = g.current.memoizedState.isDehydrated;
              if (M && (ho(g, f).flags |= 256), f = of(
                g,
                f,
                !1
              ), f !== 2 && f !== 6) {
                if (tf && !M) {
                  g.errorRecoveryDisabledLanes |= u, Di |= u, i = 4;
                  break t;
                }
                u = Na, Na = i, u !== null && (Na === null ? Na = u : Na.push.apply(
                  Na,
                  u
                ));
              }
              i = f;
            }
            if (u = !1, i !== 2) continue;
          }
        }
        if (i === 1) {
          ho(t, 0), ai(t, e, 0, !0);
          break;
        }
        t: {
          switch (a = t, u = i, u) {
            case 0:
            case 1:
              throw Error(s(345));
            case 4:
              if ((e & 4194048) !== e && (e & 62914560) !== e)
                break;
            case 6:
              ai(
                a,
                e,
                ja,
                !ti
              );
              break t;
            case 2:
              Na = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s(329));
          }
          if ((e & 62914560) === e && (i = _s + 300 - Nt(), 10 < i)) {
            if (ai(
              a,
              e,
              ja,
              !ti
            ), Bn(a, 0, !0) !== 0) break t;
            wl = e, a.timeoutHandle = Tf(
              Rm.bind(
                null,
                a,
                n,
                Na,
                Ns,
                ef,
                e,
                ja,
                Di,
                uo,
                ti,
                u,
                "Throttled",
                -0,
                0
              ),
              i
            );
            break t;
          }
          Rm(
            a,
            n,
            Na,
            Ns,
            ef,
            e,
            ja,
            Di,
            uo,
            ti,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Sl(t);
  }
  function Rm(t, e, n, a, i, u, f, g, M, N, F, P, z, q) {
    t.timeoutHandle = -1;
    var Mt = e.subtreeFlags, kt = (u & 335544064) === u;
    if (P = null, (kt || Mt & 8192 || (Mt & 16785408) === 16785408) && (P = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: _e
    }, Xa = null, ym(
      e,
      u,
      P
    ), kt && (Mt = P, kt = t.containerInfo, kt = (kt.nodeType === 9 ? kt : kt.ownerDocument).__reactViewTransition, kt != null && (Mt.count++, Mt.waitingForViewTransition = !0, Mt = vu.bind(Mt), kt.finished.then(Mt, Mt))), Mt = (u & 62914560) === u ? _s - Nt() : (u & 4194048) === u ? Sm - Nt() : 0, Mt = wb(
      P,
      Mt
    ), Mt !== null)) {
      wl = u, t.cancelPendingCommit = Mt(
        Bm.bind(
          null,
          t,
          e,
          u,
          n,
          a,
          i,
          f,
          g,
          M,
          N,
          F,
          P,
          null,
          z,
          q
        )
      ), ai(t, u, f, !N);
      return;
    }
    Bm(
      t,
      e,
      u,
      n,
      a,
      i,
      f,
      g,
      M,
      N,
      F,
      P
    );
  }
  function py(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var i = n[a], u = i.getSnapshot;
          i = i.value;
          try {
            if (!Ha(u(), i)) return !1;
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
  function ai(t, e, n, a) {
    e = ua(t, e), e &= ~zs, e &= ~Di, t.suspendedLanes |= e, t.pingedLanes &= ~e, a && (t.warmLanes |= e), a = t.expirationTimes;
    for (var i = e; 0 < i; ) {
      var u = 31 - qt(i), f = 1 << u;
      a[u] = -1, i &= ~f;
    }
    n !== 0 && we(t, n, e);
  }
  function Bs() {
    return (Ze & 6) === 0 ? (ru(0), !1) : !0;
  }
  function lf() {
    if (Ce !== null) {
      if (nn === 0)
        var t = Ce.return;
      else
        t = Ce, zl = wi = null, dc(t), Pi = null, Qo = 0, t = Ce;
      for (; t !== null; )
        $0(t.alternate, t), t = t.return;
      Ce = null;
    }
  }
  function ho(t, e) {
    var n = t.timeoutHandle;
    return n !== -1 && (t.timeoutHandle = -1, Gy(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), wl = 0, lf(), yn = t, Ce = n = Al(t.current, null), De = e, nn = 0, Ga = null, ti = !1, oo = wn(t, e), tf = !1, uo = ja = zs = Di = ei = kn = 0, Na = uu = null, ef = !1, Ul = ua(t, e), ju(), n;
  }
  function Am(t, e) {
    pe = null, ut.H = hs, e === Wi || e === Iu ? (e = Bh(), nn = 3) : e === Ir ? (e = Bh(), nn = 4) : nn = e === Ac ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Ga = e, Ce === null && (kn = 1, ms(
      t,
      Ja(e, t.current)
    ));
  }
  function Cm() {
    var t = fa.current;
    return t === null ? !0 : (De & 4194048) === De ? ba === null : (De & 62914560) === De || (De & 536870912) !== 0 ? t === ba : !1;
  }
  function zm() {
    var t = ut.H;
    return ut.H = hs, t === null ? hs : t;
  }
  function _m() {
    var t = ut.A;
    return ut.A = gy, t;
  }
  function Us() {
    kn = 4, ti || (De & 4194048) !== De && fa.current !== null || (oo = !0), (ei & 134217727) === 0 && (Di & 134217727) === 0 || yn === null || ai(
      yn,
      De,
      ja,
      !1
    );
  }
  function of(t, e, n) {
    var a = Ze;
    Ze |= 2;
    var i = zm(), u = _m();
    (yn !== t || De !== e) && (Ns = null, ho(t, e)), e = !1;
    var f = kn;
    t: do
      try {
        if (nn !== 0 && Ce !== null) {
          var g = Ce, M = Ga;
          switch (nn) {
            case 8:
              lf(), f = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              fa.current === null && (e = !0);
              var N = nn;
              if (nn = 0, Ga = null, mo(t, g, M, N), n && oo) {
                f = 0;
                break t;
              }
              break;
            default:
              N = nn, nn = 0, Ga = null, mo(t, g, M, N);
          }
        }
        yy(), f = kn;
        break;
      } catch (F) {
        Am(t, F);
      }
    while (!0);
    return e && t.shellSuspendCounter++, zl = wi = null, Ze = a, ut.H = i, ut.A = u, Ce === null && (yn = null, De = 0, ju()), f;
  }
  function yy() {
    for (; Ce !== null; ) Om(Ce);
  }
  function by(t, e) {
    var n = Ze;
    Ze |= 2;
    var a = zm(), i = _m();
    yn !== t || De !== e ? (Ns = null, Os = Nt() + 500, ho(t, e)) : oo = wn(
      t,
      e
    );
    t: do
      try {
        if (nn !== 0 && Ce !== null) {
          e = Ce;
          var u = Ga;
          e: switch (nn) {
            case 1:
              nn = 0, Ga = null, mo(t, e, u, 1);
              break;
            case 2:
            case 9:
              if (Nh(u)) {
                nn = 0, Ga = null, Nm(e);
                break;
              }
              e = function() {
                nn !== 2 && nn !== 9 || yn !== t || (nn = 7), Sl(t);
              }, u.then(e, e);
              break t;
            case 3:
              nn = 7;
              break t;
            case 4:
              nn = 5;
              break t;
            case 7:
              Nh(u) ? (nn = 0, Ga = null, Nm(e)) : (nn = 0, Ga = null, mo(t, e, u, 7));
              break;
            case 5:
              var f = null;
              switch (Ce.tag) {
                case 26:
                  f = Ce.memoizedState;
                case 5:
                case 27:
                  var g = Ce;
                  if (f ? Eg(f) : g.stateNode.complete) {
                    nn = 0, Ga = null;
                    var M = g.sibling;
                    if (M !== null) Ce = M;
                    else {
                      var N = g.return;
                      N !== null ? (Ce = N, Ls(N)) : Ce = null;
                    }
                    break e;
                  }
              }
              nn = 0, Ga = null, mo(t, e, u, 5);
              break;
            case 6:
              nn = 0, Ga = null, mo(t, e, u, 6);
              break;
            case 8:
              lf(), kn = 6;
              break t;
            default:
              throw Error(s(462));
          }
        }
        xy();
        break;
      } catch (F) {
        Am(t, F);
      }
    while (!0);
    return zl = wi = null, ut.H = a, ut.A = i, Ze = n, Ce !== null ? 0 : (yn = null, De = 0, ju(), kn);
  }
  function xy() {
    for (; Ce !== null && !oa(); )
      Om(Ce);
  }
  function Om(t) {
    var e = Z0(t.alternate, t, Ul);
    t.memoizedProps = t.pendingProps, e === null ? Ls(t) : Ce = e;
  }
  function Nm(t) {
    var e = t, n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = X0(
          n,
          e,
          e.pendingProps,
          e.type,
          void 0,
          De
        );
        break;
      case 11:
        e = X0(
          n,
          e,
          e.pendingProps,
          e.type.render,
          e.ref,
          De
        );
        break;
      case 5:
        dc(e);
        var a = e;
        a === aa && (Ee ? (Ku(a), a.tag === 5 && a.stateNode != null && (Sn = a.stateNode)) : (Ku(a), Ee = !0));
      default:
        $0(n, e), e = Ce = wh(e, Ul), e = Z0(n, e, Ul);
    }
    t.memoizedProps = t.pendingProps, e === null ? Ls(t) : Ce = e;
  }
  function mo(t, e, n, a) {
    zl = wi = null, dc(e), Pi = null, Qo = 0;
    var i = e.return;
    try {
      if (uy(
        t,
        i,
        e,
        n,
        De
      )) {
        kn = 1, ms(
          t,
          Ja(n, t.current)
        ), Ce = null;
        return;
      }
    } catch (u) {
      if (i !== null) throw Ce = i, u;
      kn = 1, ms(
        t,
        Ja(n, t.current)
      ), Ce = null;
      return;
    }
    e.flags & 32768 ? (Ee || a === 1 ? t = !0 : oo || (De & 536870912) !== 0 ? t = !1 : (ti = t = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = fa.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Dm(e, t)) : Ls(e);
  }
  function Ls(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        Dm(
          e,
          ti
        );
        return;
      }
      t = e.return;
      var n = fy(
        e.alternate,
        e,
        Ul
      );
      if (n !== null) {
        Ce = n;
        return;
      }
      if (e = e.sibling, e !== null) {
        Ce = e;
        return;
      }
      Ce = e = t;
    } while (e !== null);
    kn === 0 && (kn = 5);
  }
  function Dm(t, e) {
    do {
      var n = dy(t.alternate, t);
      if (n !== null) {
        n.flags &= 32767, Ce = n;
        return;
      }
      if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
        Ce = t;
        return;
      }
      Ce = t = n;
    } while (t !== null);
    kn = 6, Ce = null;
  }
  function Bm(t, e, n, a, i, u, f, g, M, N, F, P) {
    t.cancelPendingCommit = null;
    do
      ks();
    while (Dn !== 0);
    if ((Ze & 6) !== 0) throw Error(s(327));
    if (e !== null) {
      if (e === t.current) throw Error(s(177));
      t === yn && (Ce = yn = null, De = 0), Bi = e, fl = t, wl = n, af = i, Em = a, wy(
        t,
        e,
        n,
        f,
        g,
        M,
        P
      );
    }
  }
  function wy(t, e, n, a, i, u, f) {
    var g = e.lanes | e.childLanes;
    if (nf = g, g |= Xr, Qa(
      t,
      n,
      g,
      a,
      i,
      u
    ), ro = null, (n & 335544064) === n ? (co = $1(t), a = 10262) : (co = null, a = 10256), (e.subtreeFlags & a) !== 0 || (e.flags & a) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Ay(xe, function() {
      return cf(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Ss = !1, a = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || a) {
      a = ut.T, ut.T = null, i = Rt.p, Rt.p = 2, u = Ze, Ze |= 4;
      try {
        hy(t, e, n);
      } finally {
        Ze = u, Rt.p = i, ut.T = a;
      }
    }
    Dn = 1, Ss ? so = Zy(
      f,
      t.containerInfo,
      co,
      uf,
      sf,
      Ey,
      rf,
      cf,
      Sy
    ) : (uf(), sf(), rf());
  }
  function Sy(t) {
    if (Dn !== 0) {
      var e = fl.onRecoverableError;
      e(t, { componentStack: null });
    }
  }
  function Ey() {
    Dn === 3 && (Dn = 0, vm(Bi, fl), Dn = 4);
  }
  function uf() {
    if (Dn === 1) {
      Dn = 0;
      var t = fl, e = Bi, n = wl, a = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || a) {
        a = ut.T, ut.T = null;
        var i = Rt.p;
        Rt.p = 2;
        var u = Ze;
        Ze |= 4;
        try {
          lu = Ts = !1, mm(e, t, n), n = Sf;
          var f = fh(t.containerInfo), g = n.focusedElem, M = n.selectionRange;
          if (f !== g && g && g.ownerDocument && ch(
            g.ownerDocument.documentElement,
            g
          )) {
            if (M !== null && Ur(g)) {
              var N = M.start, F = M.end;
              if (F === void 0 && (F = N), "selectionStart" in g)
                g.selectionStart = N, g.selectionEnd = Math.min(
                  F,
                  g.value.length
                );
              else {
                var P = g.ownerDocument || document, z = P && P.defaultView || window;
                if (z.getSelection) {
                  var q = z.getSelection(), Mt = g.textContent.length, kt = Math.min(M.start, Mt), ye = M.end === void 0 ? kt : Math.min(M.end, Mt);
                  !q.extend && kt > ye && (f = ye, ye = kt, kt = f);
                  var O = rh(
                    g,
                    kt
                  ), R = rh(
                    g,
                    ye
                  );
                  if (O && R && (q.rangeCount !== 1 || q.anchorNode !== O.node || q.anchorOffset !== O.offset || q.focusNode !== R.node || q.focusOffset !== R.offset)) {
                    var k = P.createRange();
                    k.setStart(O.node, O.offset), q.removeAllRanges(), kt > ye ? (q.addRange(k), q.extend(R.node, R.offset)) : (k.setEnd(R.node, R.offset), q.addRange(k));
                  }
                }
              }
            }
            for (P = [], q = g; q = q.parentNode; )
              q.nodeType === 1 && P.push({
                element: q,
                left: q.scrollLeft,
                top: q.scrollTop
              });
            for (typeof g.focus == "function" && g.focus(), g = 0; g < P.length; g++) {
              var W = P[g];
              W.element.scrollLeft = W.left, W.element.scrollTop = W.top;
            }
          }
          So = !!wf, Sf = wf = null;
        } finally {
          Ze = u, Rt.p = i, ut.T = a;
        }
      }
      t.current = e, Dn = 2;
    }
  }
  function sf() {
    if (Dn === 2) {
      Dn = 0;
      var t = fl, e = Bi, n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        n = ut.T, ut.T = null;
        var a = Rt.p;
        Rt.p = 2;
        var i = Ze;
        Ze |= 4;
        try {
          sm(t, e.alternate, e);
        } finally {
          Ze = i, Rt.p = a, ut.T = n;
        }
      }
      Dn = 3;
    }
  }
  function rf() {
    if (Dn === 4 || Dn === 3) {
      Dn = 0;
      var t = so;
      so = null, nt();
      var e = fl, n = Bi, a = wl, i = Em, u = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & u) !== 0 || (n.flags & u) !== 0 ? Dn = 5 : (Dn = 0, Bi = fl = null, Um(e, e.pendingLanes)), u = e.pendingLanes, u === 0 && (ni = null), Ba(a), n = n.stateNode, tn && typeof tn.onCommitFiberRoot == "function")
        try {
          tn.onCommitFiberRoot(
            Ve,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (i !== null) {
        n = ut.T, u = Rt.p, Rt.p = 2, ut.T = null;
        try {
          for (var f = e.onRecoverableError, g = 0; g < i.length; g++) {
            var M = i[g];
            f(M.value, {
              componentStack: M.stack
            });
          }
        } finally {
          ut.T = n, Rt.p = u;
        }
      }
      if (i = ro, f = co, co = null, i !== null && (ro = null, f === null && (f = []), t !== null))
        for (M = 0; M < i.length; M++)
          n = (0, i[M])(
            f
          ), n !== void 0 && t.finished.finally(n);
      (wl & 3) !== 0 && ks(), Sl(e), u = e.pendingLanes, (a & 261930) !== 0 && (u & 42) !== 0 ? e === Ds ? su++ : (su = 0, Ds = e) : (su = 0, Ds = null), ru(0);
    }
  }
  function Um(t, e) {
    (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Yo(e)));
  }
  function ks() {
    return so !== null && (so.skipTransition(), so = null), uf(), sf(), rf(), cf();
  }
  function cf() {
    if (Dn !== 5) return !1;
    var t = fl, e = nf;
    nf = 0;
    var n = Ba(wl), a = ut.T, i = Rt.p;
    try {
      Rt.p = 32 > n ? 32 : n, ut.T = null, n = af, af = null;
      var u = fl, f = wl;
      if (Dn = 0, Bi = fl = null, wl = 0, (Ze & 6) !== 0) throw Error(s(331));
      var g = Ze;
      if (Ze |= 4, xm(u.current), pm(
        u,
        u.current,
        f,
        n
      ), Ze = g, ru(0, !1), tn && typeof tn.onPostCommitFiberRoot == "function")
        try {
          tn.onPostCommitFiberRoot(Ve, u);
        } catch {
        }
      return !0;
    } finally {
      Rt.p = i, ut.T = a, Um(t, e);
    }
  }
  function Lm(t, e, n) {
    e = Ja(n, e), e = Rc(t.stateNode, e, 2), t = Kl(t, e, 2), t !== null && (Rn(t, 2), Sl(t));
  }
  function an(t, e, n) {
    if (t.tag === 3)
      Lm(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Lm(
            e,
            t,
            n
          );
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (typeof e.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (ni === null || !ni.has(a))) {
            t = Ja(n, t), n = N0(2), a = Kl(e, n, 2), a !== null && (D0(
              n,
              a,
              e,
              t
            ), Rn(a, 2), Sl(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ff(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new vy();
      var i = /* @__PURE__ */ new Set();
      a.set(e, i);
    } else
      i = a.get(e), i === void 0 && (i = /* @__PURE__ */ new Set(), a.set(e, i));
    i.has(n) || (tf = !0, i.add(n), t = My.bind(null, t, e, n), e.then(t, t));
  }
  function My(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, yn === t && (De & n) === n && ((kn === 4 || kn === 3 && (De & 62914560) === De && 300 > Nt() - _s) && (Ze & 2) === 0 ? ho(t, 0) : zs |= n, uo === De && (uo = 0)), Sl(t);
  }
  function km(t, e) {
    e === 0 && (e = va()), t = yi(t, e), t !== null && (Rn(t, e), Sl(t));
  }
  function Ty(t) {
    var e = t.memoizedState, n = 0;
    e !== null && (n = e.retryLane), km(t, n);
  }
  function Ry(t, e) {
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
        throw Error(s(314));
    }
    a !== null && a.delete(e), km(t, n);
  }
  function Ay(t, e) {
    return bn(t, e);
  }
  var go = null, vo = null, df = !1, Hs = !1, hf = !1, li = 0;
  function Sl(t) {
    t !== vo && t.next === null && (vo === null ? go = vo = t : vo = vo.next = t), Hs = !0, df || (df = !0, zy());
  }
  function ru(t, e) {
    if (!hf && Hs) {
      hf = !0;
      do
        for (var n = !1, a = go; a !== null; ) {
          if (t !== 0) {
            var i = a.pendingLanes;
            if (i === 0) var u = 0;
            else {
              var f = a.suspendedLanes, g = a.pingedLanes;
              u = (1 << 31 - qt(42 | t) + 1) - 1, u &= i & ~(f & ~g), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (n = !0, Gm(a, u));
          } else
            u = De, u = Bn(
              a,
              a === yn ? u : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (u & 3) === 0 || wn(a, u) || (n = !0, Gm(a, u));
          a = a.next;
        }
      while (n);
      hf = !1;
    }
  }
  function Cy() {
    Hm();
  }
  function Hm() {
    Hs = df = !1;
    var t = 0;
    li !== 0 && Xy() && (t = li);
    for (var e = Nt(), n = null, a = go; a !== null; ) {
      var i = a.next, u = qm(a, e);
      u === 0 ? (a.next = null, n === null ? go = i : n.next = i, i === null && (vo = n)) : (n = a, (t !== 0 || (u & 3) !== 0) && (Hs = !0)), a = i;
    }
    Dn !== 0 && Dn !== 5 || ru(t), li !== 0 && (li = 0);
  }
  function qm(t, e) {
    for (var n = t.suspendedLanes, a = t.pingedLanes, i = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var f = 31 - qt(u), g = 1 << f, M = i[f];
      M === -1 ? ((g & n) === 0 || (g & a) !== 0) && (i[f] = qn(g, e)) : M <= e && (t.expiredLanes |= g), u &= ~g;
    }
    if (e = yn, n = De, n = Bn(
      t,
      t === e ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a = t.callbackNode, n === 0 || t === e && (nn === 2 || nn === 9) || t.cancelPendingCommit !== null)
      return a !== null && a !== null && In(a), t.callbackNode = null, t.callbackPriority = 0;
    if ((n & 3) === 0 || wn(t, n)) {
      if (e = n & -n, e === t.callbackPriority) return e;
      switch (a !== null && In(a), Ba(n)) {
        case 2:
        case 8:
          n = ae;
          break;
        case 32:
          n = xe;
          break;
        case 268435456:
          n = Vt;
          break;
        default:
          n = xe;
      }
      return a = Xm.bind(null, t), n = bn(n, a), t.callbackPriority = e, t.callbackNode = n, e;
    }
    return a !== null && a !== null && In(a), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Xm(t, e) {
    if (Dn !== 0 && Dn !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var n = t.callbackNode;
    if (ks() && t.callbackNode !== n)
      return null;
    var a = De;
    return a = Bn(
      t,
      t === yn ? a : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), a === 0 ? null : (Tm(t, a, e), qm(t, Nt()), t.callbackNode != null && t.callbackNode === n ? Xm.bind(null, t) : null);
  }
  function Gm(t, e) {
    if (ks()) return null;
    Tm(t, e, !0);
  }
  function zy() {
    jy(function() {
      (Ze & 6) !== 0 ? bn(
        oe,
        Cy
      ) : Hm();
    });
  }
  function mf() {
    if (li === 0) {
      var t = Mi;
      t === 0 && (t = sn, sn <<= 1, (sn & 261888) === 0 && (sn = 256)), li = t;
    }
    return li;
  }
  function jm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : pn(t);
  }
  function _y(t, e, n, a, i) {
    if (e === "submit" && n && n.stateNode === i) {
      var u = jm(
        (i[S] || null).action
      ), f = a.submitter;
      f && (e = (e = f[S] || null) ? jm(e.formAction) : f.getAttribute("formAction"), e !== null && (u = e, f = null));
      var g = new Hu(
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
                if (li !== 0) {
                  var M = new FormData(i, f);
                  wc(
                    n,
                    {
                      pending: !0,
                      data: M,
                      method: i.method,
                      action: u
                    },
                    null,
                    M
                  );
                }
              } else
                typeof u == "function" && (g.preventDefault(), M = new FormData(i, f), wc(
                  n,
                  {
                    pending: !0,
                    data: M,
                    method: i.method,
                    action: u
                  },
                  u,
                  M
                ));
            },
            currentTarget: i
          }
        ]
      });
    }
  }
  for (var gf = 0; gf < qr.length; gf++) {
    var vf = qr[gf], Oy = vf.toLowerCase(), Ny = vf[0].toUpperCase() + vf.slice(1);
    ul(
      Oy,
      "on" + Ny
    );
  }
  ul(mh, "onAnimationEnd"), ul(gh, "onAnimationIteration"), ul(vh, "onAnimationStart"), ul("dblclick", "onDoubleClick"), ul("focusin", "onFocus"), ul("focusout", "onBlur"), ul(G1, "onTransitionRun"), ul(j1, "onTransitionStart"), ul(Y1, "onTransitionCancel"), ul(ph, "onTransitionEnd"), fn("onMouseEnter", ["mouseout", "mouseover"]), fn("onMouseLeave", ["mouseout", "mouseover"]), fn("onPointerEnter", ["pointerout", "pointerover"]), fn("onPointerLeave", ["pointerout", "pointerover"]), Xe(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Xe(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Xe("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Xe(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Xe(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Xe(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var cu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), Dy = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cu)
  );
  function Ym(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n], i = a.event;
      a = a.listeners;
      t: {
        var u = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var g = a[f], M = g.instance, N = g.currentTarget;
            if (g = g.listener, M !== u && i.isPropagationStopped())
              break t;
            u = g, i.currentTarget = N;
            try {
              u(i);
            } catch (F) {
              Gu(F);
            }
            i.currentTarget = null, u = M;
          }
        else
          for (f = 0; f < a.length; f++) {
            if (g = a[f], M = g.instance, N = g.currentTarget, g = g.listener, M !== u && i.isPropagationStopped())
              break t;
            u = g, i.currentTarget = N;
            try {
              u(i);
            } catch (F) {
              Gu(F);
            }
            i.currentTarget = null, u = M;
          }
      }
    }
  }
  function ze(t, e) {
    var n = e[j];
    n === void 0 && (n = e[j] = /* @__PURE__ */ new Set());
    var a = t + "__bubble";
    n.has(a) || (Fm(e, t, 2, !1), n.add(a));
  }
  function pf(t, e, n) {
    var a = 0;
    e && (a |= 4), Fm(
      n,
      t,
      a,
      e
    );
  }
  var qs = "_reactListening" + Math.random().toString(36).slice(2);
  function yf(t) {
    if (!t[qs]) {
      t[qs] = !0, jt.forEach(function(n) {
        n !== "selectionchange" && (Dy.has(n) || pf(n, !1, t), pf(n, !0, t));
      });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[qs] || (e[qs] = !0, pf("selectionchange", !1, e));
    }
  }
  function Fm(t, e, n, a) {
    switch (Dg(e)) {
      case 2:
        var i = Tb;
        break;
      case 8:
        i = Rb;
        break;
      default:
        i = Hf;
    }
    n = i.bind(
      null,
      e,
      n,
      t
    ), i = void 0, !Yn || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (i = !0), a ? i !== void 0 ? t.addEventListener(e, n, {
      capture: !0,
      passive: i
    }) : t.addEventListener(e, n, !0) : i !== void 0 ? t.addEventListener(e, n, {
      passive: i
    }) : t.addEventListener(e, n, !1);
  }
  function bf(t, e, n, a, i) {
    var u = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (; ; ) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var g = a.stateNode.containerInfo;
          if (g === i) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var M = f.tag;
              if ((M === 3 || M === 4) && f.stateNode.containerInfo === i)
                return;
              f = f.return;
            }
          for (; g !== null; ) {
            if (f = ht(g), f === null) return;
            if (M = f.tag, M === 5 || M === 6 || M === 26 || M === 27) {
              a = u = f;
              continue t;
            }
            g = g.parentNode;
          }
        }
        a = a.return;
      }
    Ne(function() {
      var N = u, F = na(n), P = [];
      t: {
        var z = yh.get(t);
        if (z !== void 0) {
          var q = Hu, Mt = t;
          switch (t) {
            case "keypress":
              if (gi(n) === 0) break t;
            case "keydown":
            case "keyup":
              q = p1;
              break;
            case "focusin":
              Mt = "focus", q = zr;
              break;
            case "focusout":
              Mt = "blur", q = zr;
              break;
            case "beforeblur":
            case "afterblur":
              q = zr;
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
              q = Zd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              q = i1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              q = S1;
              break;
            case mh:
            case gh:
            case vh:
              q = s1;
              break;
            case ph:
              q = M1;
              break;
            case "scroll":
            case "scrollend":
              q = a1;
              break;
            case "wheel":
              q = R1;
              break;
            case "copy":
            case "cut":
            case "paste":
              q = c1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              q = $d;
              break;
            case "submit":
              q = x1;
              break;
            case "toggle":
            case "beforetoggle":
              q = C1;
          }
          var kt = (e & 4) !== 0, ye = !kt && (t === "scroll" || t === "scrollend"), O = kt ? z !== null ? z + "Capture" : null : z;
          kt = [];
          for (var R = N, k; R !== null; ) {
            var W = R;
            if (k = W.stateNode, W = W.tag, W !== 5 && W !== 26 && W !== 27 || k === null || O === null || (W = Xn(R, O), W != null && kt.push(
              fu(R, W, k)
            )), ye) break;
            R = R.return;
          }
          0 < kt.length && (z = new q(
            z,
            Mt,
            null,
            n,
            F
          ), P.push({ event: z, listeners: kt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (q = t === "mouseover" || t === "pointerover", z = t === "mouseout" || t === "pointerout", q && n !== Le && (Mt = n.relatedTarget || n.fromElement) && (ht(Mt) || Mt[G]))
            break t;
          (z || q) && (Mt = F.window === F ? F : (q = F.ownerDocument) ? q.defaultView || q.parentWindow : window, z ? (q = n.relatedTarget || n.toElement, z = N, q = q ? ht(q) : null, q !== null && (ye = d(q), kt = q.tag, q !== ye || kt !== 5 && kt !== 27 && kt !== 6) && (q = null)) : (z = null, q = N), z !== q && (kt = Zd, W = "onMouseLeave", O = "onMouseEnter", R = "mouse", (t === "pointerout" || t === "pointerover") && (kt = $d, W = "onPointerLeave", O = "onPointerEnter", R = "pointer"), ye = z == null ? Mt : zt(z), k = q == null ? Mt : zt(q), Mt = new kt(
            W,
            R + "leave",
            z,
            n,
            F
          ), Mt.target = ye, Mt.relatedTarget = k, W = null, ht(F) === N && (kt = new kt(
            O,
            R + "enter",
            q,
            n,
            F
          ), kt.target = k, kt.relatedTarget = ye, W = kt), ye = W, kt = z && q ? tt(
            z,
            q,
            By
          ) : null, z !== null && Vm(
            P,
            Mt,
            z,
            kt,
            !1
          ), q !== null && ye !== null && Vm(
            P,
            ye,
            q,
            kt,
            !0
          )));
        }
        t: {
          if (z = N ? zt(N) : window, q = z.nodeName && z.nodeName.toLowerCase(), q === "select" || q === "input" && z.type === "file")
            var Dt = ah;
          else if (eh(z))
            if (lh)
              Dt = H1;
            else {
              Dt = L1;
              var Be = U1;
            }
          else
            q = z.nodeName, !q || q.toLowerCase() !== "input" || z.type !== "checkbox" && z.type !== "radio" ? N && Jn(N.elementType) && (Dt = ah) : Dt = k1;
          if (Dt && (Dt = Dt(t, N))) {
            nh(
              P,
              Dt,
              n,
              F
            );
            break t;
          }
          Be && Be(t, z, N);
        }
        switch (Be = N ? zt(N) : window, t) {
          case "focusin":
            (eh(Be) || Be.contentEditable === "true") && (Yi = Be, Lr = N, Xo = null);
            break;
          case "focusout":
            Xo = Lr = Yi = null;
            break;
          case "mousedown":
            kr = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            kr = !1, dh(P, n, F);
            break;
          case "selectionchange":
            if (X1) break;
          case "keydown":
          case "keyup":
            dh(P, n, F);
        }
        var Jt;
        if (Or)
          t: {
            switch (t) {
              case "compositionstart":
                var te = "onCompositionStart";
                break t;
              case "compositionend":
                te = "onCompositionEnd";
                break t;
              case "compositionupdate":
                te = "onCompositionUpdate";
                break t;
            }
            te = void 0;
          }
        else
          ji ? Id(t, n) && (te = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (te = "onCompositionStart");
        te && (Jd && n.locale !== "ko" && (ji || te !== "onCompositionStart" ? te === "onCompositionEnd" && ji && (Jt = ql()) : (Aa = F, Ca = "value" in Aa ? Aa.value : Aa.textContent, ji = !0)), Be = Xs(N, te), 0 < Be.length && (te = new Kd(
          te,
          t,
          null,
          n,
          F
        ), P.push({ event: te, listeners: Be }), Jt ? te.data = Jt : (Jt = th(n), Jt !== null && (te.data = Jt)))), (Jt = _1 ? O1(t, n) : N1(t, n)) && (te = Xs(N, "onBeforeInput"), 0 < te.length && (Be = new Kd(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          F
        ), P.push({
          event: Be,
          listeners: te
        }), Be.data = Jt)), _y(
          P,
          t,
          N,
          n,
          F
        );
      }
      Ym(P, e);
    });
  }
  function fu(t, e, n) {
    return {
      instance: t,
      listener: e,
      currentTarget: n
    };
  }
  function Xs(t, e) {
    for (var n = e + "Capture", a = []; t !== null; ) {
      var i = t, u = i.stateNode;
      if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || u === null || (i = Xn(t, n), i != null && a.unshift(
        fu(t, i, u)
      ), i = Xn(t, e), i != null && a.push(
        fu(t, i, u)
      )), t.tag === 3) return a;
      t = t.return;
    }
    return [];
  }
  function By(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function Vm(t, e, n, a, i) {
    for (var u = e._reactName, f = []; n !== null && n !== a; ) {
      var g = n, M = g.alternate, N = g.stateNode;
      if (g = g.tag, M !== null && M === a) break;
      g !== 5 && g !== 26 && g !== 27 || N === null || (M = N, i ? (N = Xn(n, u), N != null && f.unshift(
        fu(n, N, M)
      )) : i || (N = Xn(n, u), N != null && f.push(
        fu(n, N, M)
      ))), n = n.return;
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var Uy = /\r\n?/g, Ly = /\u0000|\uFFFD/g;
  function Qm(t) {
    return (typeof t == "string" ? t : "" + t).replace(Uy, `
`).replace(Ly, "");
  }
  function Zm(t, e) {
    return e = Qm(e), Qm(t) === e;
  }
  function ln(t, e, n, a, i, u) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          e === "body" || e === "textarea" && a === "" || ra(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          e !== "body" && ra(t, "" + a);
        else return;
        break;
      case "className":
        ge(t, "class", a);
        break;
      case "tabIndex":
        ge(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ge(t, n, a);
        break;
      case "style":
        ea(t, a, u);
        return;
      case "data":
        if (e !== "object") {
          ge(t, "data", a);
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
        a = pn(a), t.setAttribute(n, a);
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
          typeof u == "function" && (n === "formAction" ? (e !== "input" && ln(t, e, "name", i.name, i, null), ln(
            t,
            e,
            "formEncType",
            i.formEncType,
            i,
            null
          ), ln(
            t,
            e,
            "formMethod",
            i.formMethod,
            i,
            null
          ), ln(
            t,
            e,
            "formTarget",
            i.formTarget,
            i,
            null
          )) : (ln(t, e, "encType", i.encType, i, null), ln(t, e, "method", i.method, i, null), ln(t, e, "target", i.target, i, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        a = pn(a), t.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (t.onclick = _e);
        return;
      case "onScroll":
        a != null && ze("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ze("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(s(60));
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
        n = pn(a), t.setAttributeNS(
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
        ze("beforetoggle", t), ze("toggle", t), ue(t, "popover", a);
        break;
      case "xlinkActuate":
        At(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        At(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        At(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        At(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        At(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        At(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        At(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        At(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        At(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        ue(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = ya.get(n) || n, ue(t, n, a);
        else return;
    }
    rt = !0;
  }
  function xf(t, e, n, a, i, u) {
    switch (n) {
      case "style":
        ea(t, a, u);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(s(61));
          if (n = a.__html, n != null) {
            if (i.children != null) throw Error(s(60));
            u?.__html !== n && (t.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") ra(t, a);
        else if (typeof a == "number" || typeof a == "bigint")
          ra(t, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && ze("scroll", t);
        return;
      case "onScrollEnd":
        a != null && ze("scrollend", t);
        return;
      case "onClick":
        a != null && (t.onclick = _e);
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
        if (!cn.hasOwnProperty(n))
          t: {
            if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), u = n.slice(2, i ? n.length - 7 : void 0), e = t[S] || null, e = e != null ? e[n] : null, typeof e == "function" && t.removeEventListener(u, e, i), typeof a == "function")) {
              typeof e != "function" && e !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(u, a, i);
              break t;
            }
            rt = !0, n in t ? t[n] = a : a === !0 ? t.setAttribute(n, "") : ue(t, n, a);
          }
        return;
    }
    rt = !0;
  }
  function ma(t, e, n) {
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
        ze("error", t), ze("load", t);
        var a = !1, i = !1, u;
        for (u in n)
          if (n.hasOwnProperty(u)) {
            var f = n[u];
            if (f != null)
              switch (u) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  i = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(s(137, e));
                default:
                  ln(t, e, u, f, n, null);
              }
          }
        i && ln(t, e, "srcSet", n.srcSet, n, null), a && ln(t, e, "src", n.src, n, null);
        return;
      case "input":
        ze("invalid", t);
        var g = u = f = i = null, M = null, N = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var F = n[a];
            if (F != null)
              switch (a) {
                case "name":
                  i = F;
                  break;
                case "type":
                  f = F;
                  break;
                case "checked":
                  M = F;
                  break;
                case "defaultChecked":
                  N = F;
                  break;
                case "value":
                  u = F;
                  break;
                case "defaultValue":
                  g = F;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (F != null)
                    throw Error(s(137, e));
                  break;
                default:
                  ln(t, e, a, F, n, null);
              }
          }
        Se(
          t,
          u,
          g,
          M,
          N,
          f,
          i,
          !1
        );
        return;
      case "select":
        ze("invalid", t), a = f = u = null;
        for (i in n)
          if (n.hasOwnProperty(i) && (g = n[i], g != null))
            switch (i) {
              case "value":
                u = g;
                break;
              case "defaultValue":
                f = g;
                break;
              case "multiple":
                a = g;
              default:
                ln(t, e, i, g, n, null);
            }
        e = u, n = f, t.multiple = !!a, e != null ? Nn(t, !!a, e, !1) : n != null && Nn(t, !!a, n, !0);
        return;
      case "textarea":
        ze("invalid", t), u = i = a = null;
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
                u = g;
                break;
              case "dangerouslySetInnerHTML":
                if (g != null) throw Error(s(91));
                break;
              default:
                ln(t, e, f, g, n, null);
            }
        pa(t, a, i, u);
        return;
      case "option":
        for (M in n)
          n.hasOwnProperty(M) && (a = n[M], a != null) && (M === "selected" ? t.selected = a && typeof a != "function" && typeof a != "symbol" : ln(t, e, M, a, n, null));
        return;
      case "dialog":
        ze("beforetoggle", t), ze("toggle", t), ze("cancel", t), ze("close", t);
        break;
      case "iframe":
      case "object":
        ze("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < cu.length; a++)
          ze(cu[a], t);
        break;
      case "image":
        ze("error", t), ze("load", t);
        break;
      case "details":
        ze("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ze("error", t), ze("load", t);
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
                ln(t, e, N, a, n, null);
            }
        return;
      default:
        if (Jn(e)) {
          for (F in n)
            n.hasOwnProperty(F) && (a = n[F], a !== void 0 && xf(
              t,
              e,
              F,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (g in n)
      n.hasOwnProperty(g) && (a = n[g], a != null && ln(t, e, g, a, n, null));
  }
  var ky = {};
  function Hy(t, e, n, a) {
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
        var i = null, u = null, f = null, g = null, M = null, N = null, F = null;
        for (q in n) {
          var P = n[q];
          if (n.hasOwnProperty(q) && P != null)
            switch (q) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                M = P;
              default:
                a.hasOwnProperty(q) || ln(t, e, q, null, a, P);
            }
        }
        for (var z in a) {
          var q = a[z];
          if (P = n[z], a.hasOwnProperty(z) && (q != null || P != null))
            switch (z) {
              case "type":
                q !== P && (rt = !0), u = q;
                break;
              case "name":
                q !== P && (rt = !0), i = q;
                break;
              case "checked":
                q !== P && (rt = !0), N = q;
                break;
              case "defaultChecked":
                q !== P && (rt = !0), F = q;
                break;
              case "value":
                q !== P && (rt = !0), f = q;
                break;
              case "defaultValue":
                q !== P && (rt = !0), g = q;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (q != null)
                  throw Error(s(137, e));
                break;
              default:
                q !== P && ln(
                  t,
                  e,
                  z,
                  q,
                  a,
                  P
                );
            }
        }
        me(
          t,
          f,
          g,
          M,
          N,
          F,
          u,
          i
        );
        return;
      case "select":
        q = f = g = z = null;
        for (u in n)
          if (M = n[u], n.hasOwnProperty(u) && M != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                q = M;
              default:
                a.hasOwnProperty(u) || ln(
                  t,
                  e,
                  u,
                  null,
                  a,
                  M
                );
            }
        for (i in a)
          if (u = a[i], M = n[i], a.hasOwnProperty(i) && (u != null || M != null))
            switch (i) {
              case "value":
                u !== M && (rt = !0), z = u;
                break;
              case "defaultValue":
                u !== M && (rt = !0), g = u;
                break;
              case "multiple":
                u !== M && (rt = !0), f = u;
              default:
                u !== M && ln(
                  t,
                  e,
                  i,
                  u,
                  a,
                  M
                );
            }
        e = g, n = f, a = q, z != null ? Nn(t, !!n, z, !1) : !!a != !!n && (e != null ? Nn(t, !!n, e, !0) : Nn(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        q = z = null;
        for (g in n)
          if (i = n[g], n.hasOwnProperty(g) && i != null && !a.hasOwnProperty(g))
            switch (g) {
              case "value":
                break;
              case "children":
                break;
              default:
                ln(t, e, g, null, a, i);
            }
        for (f in a)
          if (i = a[f], u = n[f], a.hasOwnProperty(f) && (i != null || u != null))
            switch (f) {
              case "value":
                i !== u && (rt = !0), z = i;
                break;
              case "defaultValue":
                i !== u && (rt = !0), q = i;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (i != null) throw Error(s(91));
                break;
              default:
                i !== u && ln(t, e, f, i, a, u);
            }
        ta(t, z, q);
        return;
      case "option":
        for (var Mt in n)
          z = n[Mt], n.hasOwnProperty(Mt) && z != null && !a.hasOwnProperty(Mt) && (Mt === "selected" ? t.selected = !1 : ln(
            t,
            e,
            Mt,
            null,
            a,
            z
          ));
        for (M in a)
          z = a[M], q = n[M], a.hasOwnProperty(M) && z !== q && (z != null || q != null) && (M === "selected" ? (z !== q && (rt = !0), t.selected = z && typeof z != "function" && typeof z != "symbol") : ln(
            t,
            e,
            M,
            z,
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
        for (var kt in n)
          z = n[kt], n.hasOwnProperty(kt) && z != null && !a.hasOwnProperty(kt) && ln(t, e, kt, null, a, z);
        for (N in a)
          if (z = a[N], q = n[N], a.hasOwnProperty(N) && z !== q && (z != null || q != null))
            switch (N) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(s(137, e));
                break;
              default:
                ln(
                  t,
                  e,
                  N,
                  z,
                  a,
                  q
                );
            }
        return;
      default:
        if (Jn(e)) {
          for (var ye in n)
            z = n[ye], n.hasOwnProperty(ye) && z !== void 0 && !a.hasOwnProperty(ye) && xf(
              t,
              e,
              ye,
              void 0,
              a,
              z
            );
          for (F in a)
            z = a[F], q = n[F], !a.hasOwnProperty(F) || z === q || z === void 0 && q === void 0 || xf(
              t,
              e,
              F,
              z,
              a,
              q
            );
          return;
        }
    }
    for (var O in n)
      z = n[O], n.hasOwnProperty(O) && z != null && !a.hasOwnProperty(O) && ln(t, e, O, null, a, z);
    for (P in a)
      z = a[P], q = n[P], !a.hasOwnProperty(P) || z === q || z == null && q == null || ln(t, e, P, z, a, q);
  }
  function Km(t) {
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
  function qy() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var i = n[a], u = i.transferSize, f = i.initiatorType, g = i.duration;
        if (u && g && Km(f)) {
          for (f = 0, g = i.responseEnd, a += 1; a < n.length; a++) {
            var M = n[a], N = M.startTime;
            if (N > g) break;
            var F = M.transferSize, P = M.initiatorType;
            F && Km(P) && (M = M.responseEnd, f += F * (M < g ? 1 : (g - N) / (M - N)));
          }
          if (--a, e += 8 * (u + f) / (i.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var wf = null, Sf = null;
  function du(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function $m(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Jm(t, e) {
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
  function Wm(t, e, n, a) {
    return n = du(
      n
    ).createElement(t), n[b] = a, n[S] = e, ma(n, t, e), Wt(n), n;
  }
  function Ef(t, e) {
    return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null;
  }
  var Mf = null;
  function Xy() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Mf ? !1 : (Mf = t, !0) : (Mf = null, !1);
  }
  var Tf = typeof setTimeout == "function" ? setTimeout : void 0, Gy = typeof clearTimeout == "function" ? clearTimeout : void 0, Pm = typeof Promise == "function" ? Promise : void 0, Im = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Tf, jy = typeof queueMicrotask == "function" ? queueMicrotask : typeof Pm < "u" ? function(t) {
    return Pm.resolve(null).then(t).catch(Yy);
  } : Tf;
  function Yy(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function ii(t) {
    return t === "head";
  }
  function tg(t, e) {
    var n = e, a = 0;
    do {
      var i = n.nextSibling;
      if (t.removeChild(n), i && i.nodeType === 8)
        if (n = i.data, n === "/$" || n === "/&") {
          if (a === 0) {
            t.removeChild(i), Eo(e);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          Df(
            t.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = t.ownerDocument.head, Df(n);
          for (var u = n.firstChild; u; ) {
            var f = u.nextSibling, g = u.nodeName;
            u[et] || g === "SCRIPT" || g === "STYLE" || g === "LINK" && u.rel.toLowerCase() === "stylesheet" || n.removeChild(u), u = f;
          }
        } else
          n === "body" && Df(t.ownerDocument.body);
      n = i;
    } while (n);
    Eo(e);
  }
  function eg(t, e) {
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
  function ng(t, e, n) {
    if (e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e, t.style.viewTransitionName = e, n != null && (t.style.viewTransitionClass = n), n = getComputedStyle(t), n.display === "inline") {
      if (e = t.getClientRects(), e.length === 1) var a = 1;
      else
        for (var i = a = 0; i < e.length; i++) {
          var u = e[i];
          0 < u.width && 0 < u.height && a++;
        }
      a === 1 && (t = t.style, t.display = e.length === 1 ? "inline-block" : "block", t.marginTop = "-" + n.paddingTop, t.marginBottom = "-" + n.paddingBottom);
    }
  }
  function ag(t, e) {
    t = t.style, e = e.style;
    var n = e != null ? e.hasOwnProperty("viewTransitionName") ? e.viewTransitionName : e.hasOwnProperty("view-transition-name") ? e["view-transition-name"] : null : null;
    t.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = e != null ? e.hasOwnProperty("viewTransitionClass") ? e.viewTransitionClass : e.hasOwnProperty("view-transition-class") ? e["view-transition-class"] : null : null, t.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), t.display === "inline-block" && (e == null ? t.display = t.margin = "" : (n = e.display, t.display = n == null || typeof n == "boolean" ? "" : n, n = e.margin, n != null ? t.margin = n : (n = e.hasOwnProperty("marginTop") ? e.marginTop : e["margin-top"], t.marginTop = n == null || typeof n == "boolean" ? "" : n, e = e.hasOwnProperty("marginBottom") ? e.marginBottom : e["margin-bottom"], t.marginBottom = e == null || typeof e == "boolean" ? "" : e)));
  }
  function Fy(t, e, n) {
    return n = n.ownerDocument.defaultView, {
      rect: t,
      abs: e.position === "absolute" || e.position === "fixed",
      clip: e.clipPath !== "none" || e.overflow !== "visible" || e.filter !== "none" || e.mask !== "none" || e.mask !== "none" || e.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= n.innerHeight && t.left <= n.innerWidth
    };
  }
  function Rf(t) {
    var e = t.getBoundingClientRect(), n = getComputedStyle(t);
    return Fy(e, n, t);
  }
  function Vy(t) {
    return t.documentElement.clientHeight;
  }
  function Qy(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function Zy(t, e, n, a, i, u, f, g, M) {
    var N = e.nodeType === 9 ? e : e.ownerDocument;
    try {
      var F = N.startViewTransition({
        update: function() {
          var z = N.defaultView, q = z.navigation && z.navigation.transition, Mt = N.fonts.status;
          a();
          var kt = [];
          if (Mt === "loaded" && (Vy(N), N.fonts.status === "loading" && kt.push(N.fonts.ready)), Mt = kt.length, t !== null)
            for (var ye = t.suspenseyImages, O = 0, R = 0; R < ye.length; R++) {
              var k = ye[R];
              if (!k.complete) {
                var W = k.getBoundingClientRect();
                if (0 < W.bottom && 0 < W.right && W.top < z.innerHeight && W.left < z.innerWidth) {
                  if (O += Mg(k), O > Ys) {
                    kt.length = Mt;
                    break;
                  }
                  k = new Promise(
                    Qy.bind(k)
                  ), kt.push(k);
                }
              }
            }
          if (0 < kt.length)
            return z = Promise.race([
              Promise.all(kt),
              new Promise(function(Dt) {
                return setTimeout(Dt, 500);
              })
            ]).then(i, i), (q ? Promise.allSettled([q.finished, z]) : z).then(u, u);
          if (i(), q)
            return q.finished.then(
              u,
              u
            );
          u();
        },
        types: n
      });
      N.__reactViewTransition = F;
      var P = [];
      return F.ready.then(
        function() {
          for (var z = N.documentElement.getAnimations({
            subtree: !0
          }), q = 0; q < z.length; q++) {
            var Mt = z[q], kt = Mt.effect, ye = kt.pseudoElement;
            if (ye != null && ye.startsWith("::view-transition")) {
              P.push(Mt), Mt = kt.getKeyframes();
              for (var O = ye = void 0, R = !0, k = 0; k < Mt.length; k++) {
                var W = Mt[k], Dt = W.width;
                if (ye === void 0) ye = Dt;
                else if (ye !== Dt) {
                  R = !1;
                  break;
                }
                if (Dt = W.height, O === void 0) O = Dt;
                else if (O !== Dt) {
                  R = !1;
                  break;
                }
                delete W.width, delete W.height, W.transform === "none" && delete W.transform;
              }
              R && ye !== void 0 && O !== void 0 && (kt.setKeyframes(Mt), R = getComputedStyle(
                kt.target,
                kt.pseudoElement
              ), R.width !== ye || R.height !== O) && (R = Mt[0], R.width = ye, R.height = O, R = Mt[Mt.length - 1], R.width = ye, R.height = O, kt.setKeyframes(Mt));
            }
          }
          f();
        },
        function(z) {
          N.__reactViewTransition === F && (N.__reactViewTransition = null);
          try {
            typeof z == "object" && z !== null && z.name === "InvalidStateError" && (z.message === "View transition was skipped because document visibility state is hidden." || z.message === "Skipping view transition because document visibility state has become hidden." || z.message === "Skipping view transition because viewport size changed." || z.message === "Transition was aborted because of invalid state") && (z = null), z !== null && M(z);
          } finally {
            a(), i(), f();
          }
        }
      ), F.finished.finally(function() {
        for (var z = 0; z < P.length; z++)
          P[z].cancel();
        N.__reactViewTransition === F && (N.__reactViewTransition = null), g();
      }), F;
    } catch {
      return a(), i(), f(), null;
    }
  }
  function Ui(t, e) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + e + ")";
  }
  Ui.prototype.animate = function(t, e) {
    return e = typeof e == "number" ? { duration: e } : lt({}, e), e.pseudoElement = this._selector, this._scope.animate(t, e);
  }, Ui.prototype.getAnimations = function() {
    for (var t = this._scope, e = this._selector, n = t.getAnimations({ subtree: !0 }), a = [], i = 0; i < n.length; i++) {
      var u = n[i].effect;
      u !== null && u.target === t && u.pseudoElement === e && a.push(n[i]);
    }
    return a;
  }, Ui.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function lg(t) {
    return {
      name: t,
      group: new Ui("group", t),
      imagePair: new Ui("image-pair", t),
      old: new Ui("old", t),
      new: new Ui("new", t)
    };
  }
  function Fa(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  Fa.prototype.addEventListener = function(t, e, n) {
    var a = null, i = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (og(u, t, e, n) === -1) {
        var f = this, g = e;
        n != null && typeof n != "boolean" && n.once === !0 && (g = function(M) {
          f.removeEventListener(
            t,
            e,
            n
          ), typeof e == "function" ? e.call(this, M) : e.handleEvent(M);
        }), a !== null && (i = f.removeEventListener.bind(
          f,
          t,
          e,
          n
        ), a.addEventListener("abort", i, { once: !0 }), i = a.removeEventListener.bind(a, "abort", i)), a = po(n), u.push({
          type: t,
          listener: e,
          optionsOrUseCapture: n,
          attachedListener: g,
          cleanup: i
        }), p(
          this._fragmentFiber.child,
          !1,
          Ky,
          t,
          g,
          a
        );
      }
      this._eventListeners = u;
    }
  };
  function Ky(t, e, n, a) {
    return K(t).addEventListener(
      e,
      n,
      a
    ), !1;
  }
  Fa.prototype.removeEventListener = function(t, e, n) {
    var a = this._eventListeners;
    if (a !== null && (e = og(
      a,
      t,
      e,
      n
    ), e !== -1)) {
      var i = a[e];
      n = i.attachedListener;
      var u = i.cleanup;
      i = po(i.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        $y,
        t,
        n,
        i
      ), a.splice(e, 1), u !== null && u();
    }
  };
  function $y(t, e, n, a) {
    return K(t).removeEventListener(
      e,
      n,
      a
    ), !1;
  }
  function po(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function ig(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function og(t, e, n, a) {
    if (t.length === 0) return -1;
    a = ig(a);
    for (var i = 0; i < t.length; i++) {
      var u = t[i];
      if (u.type === e && u.listener === n && ig(u.optionsOrUseCapture) === a)
        return i;
    }
    return -1;
  }
  Fa.prototype.dispatchEvent = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return !0;
    e = K(e);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !t.bubbles) {
      var a = e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
      if (n)
        for (var i = 0; i < n.length; i++) {
          var u = n[i];
          a.addEventListener(
            u.type,
            u.attachedListener,
            po(u.optionsOrUseCapture)
          );
        }
      if (e.appendChild(a), t = a.dispatchEvent(t), n)
        for (i = 0; i < n.length; i++)
          u = n[i], a.removeEventListener(
            u.type,
            u.attachedListener,
            po(u.optionsOrUseCapture)
          );
      return e.removeChild(a), t;
    }
    return e.dispatchEvent(t);
  }, Fa.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      ug,
      t,
      void 0,
      void 0
    );
  };
  function ug(t, e) {
    return t.tag === 6 ? !1 : (t = K(t), ub(t, e));
  }
  Fa.prototype.focusLast = function(t) {
    var e = [];
    p(
      this._fragmentFiber.child,
      !0,
      Af,
      e,
      void 0,
      void 0
    );
    for (var n = e.length - 1; 0 <= n && !ug(e[n], t); n--) ;
  };
  function Af(t, e) {
    return e.push(t), !1;
  }
  Fa.prototype.blur = function() {
    var t = w(
      this._fragmentFiber
    );
    t !== null && (t = K(t), t = du(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      Jy,
      t,
      void 0,
      void 0
    ));
  };
  function Jy(t, e) {
    return t.tag === 6 ? !1 : (t = K(t), t === e || t.contains(e) ? (e.blur(), !0) : !1);
  }
  Fa.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      Wy,
      t,
      void 0,
      void 0
    );
  };
  function Wy(t, e) {
    return t.tag === 6 || (t = K(t), e.observe(t)), !1;
  }
  Fa.prototype.unobserveUsing = function(t) {
    var e = this._observers;
    if (e !== null && e.has(t)) {
      e.delete(t), p(
        this._fragmentFiber.child,
        !1,
        Py,
        t,
        void 0,
        void 0
      );
      for (var n = e = 0; n < dl.length; n++) {
        var a = dl[n];
        a.fragmentInstance === this && a.observer === t ? t.unobserve(a.instance) : dl[e++] = a;
      }
      dl.length = e;
    }
  };
  function Py(t, e) {
    return t.tag === 6 || (t = K(t), e.unobserve(t)), !1;
  }
  var dl = [], Cf = !1;
  function Iy(t, e, n) {
    dl.push({
      fragmentInstance: t,
      observer: e,
      instance: n
    }), Cf || (Cf = !0, sb(function() {
      Cf = !1;
      var a = dl;
      dl = [];
      for (var i = 0; i < a.length; i++) {
        var u = a[i];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  Fa.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      tb,
      t,
      void 0,
      void 0
    ), t;
  };
  function tb(t, e) {
    if (t.tag === 6) {
      t = t.stateNode;
      var n = t.ownerDocument.createRange();
      n.selectNodeContents(t), e.push.apply(e, n.getClientRects());
    } else
      t = K(t), e.push.apply(e, t.getClientRects());
    return !1;
  }
  Fa.prototype.getRootNode = function(t) {
    var e = w(
      this._fragmentFiber
    );
    return e === null ? this : K(e).getRootNode(t);
  }, Fa.prototype.compareDocumentPosition = function(t) {
    var e = w(
      this._fragmentFiber
    );
    if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    p(
      this._fragmentFiber.child,
      !1,
      Af,
      n,
      void 0,
      void 0
    );
    var a = K(e);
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
      var i = a = n.compareDocumentPosition(t);
      return n === t ? i = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = B(e)[1], n === null ? i = Node.DOCUMENT_POSITION_PRECEDING : (t = K(n).compareDocumentPosition(
        t
      ), i = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    e = K(n[0]), i = K(n[n.length - 1]);
    var u = C(this._fragmentFiber) ? e.parentElement : a;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = u.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var f = e.compareDocumentPosition(t), g = i.compareDocumentPosition(t), M = f & Node.DOCUMENT_POSITION_CONTAINED_BY || g & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return g = a && u && f & Node.DOCUMENT_POSITION_FOLLOWING && g & Node.DOCUMENT_POSITION_PRECEDING, e = a && e === t || u && i === t || M || g ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && e === t || !u && i === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : f, e & Node.DOCUMENT_POSITION_DISCONNECTED || e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || eb(
      e,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      t
    ) ? e : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function eb(t, e, n, a, i) {
    var u = ht(i);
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
        return u = i.ownerDocument, i === u || i === u.documentElement || i === u.body;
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
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((e = !!u) && !(e = u === n) && (e = tt(
      n,
      u,
      L
    ), e === null ? e = !1 : (p(
      e,
      !0,
      U,
      u,
      n
    ), u = Y, Y = null, e = u !== null)), e) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((e = !!u) && !(e = u === a) && (e = tt(
      a,
      u,
      L
    ), e === null ? e = !1 : (p(
      e,
      !0,
      H,
      u,
      a
    ), u = Y, _ = Y = null, e = u !== null)), e) : !1;
  }
  function sg(t, e) {
    var n = t.ownerDocument.createRange();
    n.selectNodeContents(t), t = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      e ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  Fa.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(s(566));
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Af,
      e,
      void 0,
      void 0
    );
    var n = t !== !1;
    if (e.length === 0) {
      var a = B(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || w(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        t = K(a), sg(t, n);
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
      var i = e[a];
      i.tag === 6 ? (i = K(i), sg(i, n)) : K(i).scrollIntoView(t), a += n ? -1 : 1;
    }
  };
  function nb(t, e) {
    return t = K(t), rg(t, e), !1;
  }
  function rg(t, e) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(e);
  }
  function cg(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        t.addEventListener(
          i.type,
          i.attachedListener,
          po(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      for (var f = 0, g = 0; g < dl.length; g++) {
        var M = dl[g];
        (M.fragmentInstance !== e || M.observer !== u || M.instance !== t) && (dl[f++] = M);
      }
      dl.length = f, u.observe(t);
    }), rg(t, e));
  }
  function ab(t, e) {
    var n = e._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var i = n[a];
        t.removeEventListener(
          i.type,
          i.attachedListener,
          po(i.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (n = e._observers, n !== null && n.forEach(function(u) {
      typeof u.rootMargin == "string" ? Iy(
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
          zf(n), it(n);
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
  function lb(t, e, n, a) {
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
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== i.rel || t.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || t.getAttribute("title") !== (i.title == null ? null : i.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (i.src == null ? null : i.src) || t.getAttribute("type") !== (i.type == null ? null : i.type) || t.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var u = i.name == null ? null : "" + i.name;
        if (i.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = el(t.nextSibling), t === null) break;
    }
    return null;
  }
  function ib(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = el(t.nextSibling), t === null)) return null;
    return t;
  }
  function fg(t, e) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = el(t.nextSibling), t === null)) return null;
    return t;
  }
  function _f(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Of(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function ob(t, e) {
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
  function el(t) {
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
  var Nf = null;
  function dg(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0)
            return el(t.nextSibling);
          e--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function hg(t) {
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
  function ub(t, e) {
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
  function sb(t) {
    Im(function() {
      Im(function(e) {
        return t(e);
      });
    });
  }
  function mg(t, e, n) {
    switch (e = du(n), t) {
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
  function gg(t, e, n) {
    for (var a in n) {
      var i = n[a];
      n.hasOwnProperty(a) && i != null && ln(t, e, a, null, ky, i);
    }
    n.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === _e && (t.onclick = null), it(t);
  }
  function Df(t) {
    for (var e = t.attributes; e.length; )
      t.removeAttributeNode(e[0]);
    it(t);
  }
  var nl = /* @__PURE__ */ new Map(), vg = /* @__PURE__ */ new Set();
  function hu(t) {
    if (typeof t.getRootNode == "function") {
      var e = t.getRootNode();
      if (e.nodeType === 9 || e.nodeType === 11) return e;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Ll = Rt.d;
  Rt.d = {
    f: rb,
    r: cb,
    D: fb,
    C: db,
    L: hb,
    m: mb,
    X: vb,
    S: gb,
    M: pb
  };
  function rb() {
    var t = Ll.f(), e = Bs();
    return t || e;
  }
  function cb(t) {
    var e = Lt(t);
    e !== null && e.tag === 5 && e.type === "form" ? y0(e) : Ll.r(t);
  }
  var yo = typeof document > "u" ? null : document;
  function pg(t, e, n) {
    var a = yo;
    if (a && typeof e == "string" && e) {
      var i = ne(e);
      i = 'link[rel="' + t + '"][href="' + i + '"]', typeof n == "string" && (i += '[crossorigin="' + n + '"]'), vg.has(i) || (vg.add(i), t = { rel: t, crossOrigin: n, href: e }, a.querySelector(i) === null && (e = a.createElement("link"), ma(e, "link", t), Wt(e), a.head.appendChild(e)));
    }
  }
  function fb(t) {
    Ll.D(t), pg("dns-prefetch", t, null);
  }
  function db(t, e) {
    Ll.C(t, e), pg("preconnect", t, e);
  }
  function hb(t, e, n) {
    Ll.L(t, e, n);
    var a = yo;
    if (a && t && e) {
      var i = 'link[rel="preload"][as="' + ne(e) + '"]';
      e === "image" && n && n.imageSrcSet ? (i += '[imagesrcset="' + ne(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (i += '[imagesizes="' + ne(
        n.imageSizes
      ) + '"]')) : i += '[href="' + ne(t) + '"]';
      var u = i;
      switch (e) {
        case "style":
          u = bo(t);
          break;
        case "script":
          u = xo(t);
      }
      if (!(nl.has(u) || (t = lt(
        {
          rel: "preload",
          href: e === "image" && n && n.imageSrcSet ? void 0 : t,
          as: e
        },
        n
      ), nl.set(u, t), a.querySelector(i) !== null || e === "style" && a.querySelector(mu(u)) || e === "script" && a.querySelector(gu(u))))) {
        var f = a.createElement("link");
        ma(f, "link", t), e === "style" && (f[yt] = !0, f.onload = f.onerror = function() {
          Pe(f);
        }), Wt(f), a.head.appendChild(f);
      }
    }
  }
  function mb(t, e) {
    Ll.m(t, e);
    var n = yo;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script", i = 'link[rel="modulepreload"][as="' + ne(a) + '"][href="' + ne(t) + '"]', u = i;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = xo(t);
      }
      if (!nl.has(u) && (t = lt({ rel: "modulepreload", href: t }, e), nl.set(u, t), n.querySelector(i) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(gu(u)))
              return;
        }
        a = n.createElement("link"), ma(a, "link", t), Wt(a), n.head.appendChild(a);
      }
    }
  }
  function gb(t, e, n) {
    Ll.S(t, e, n);
    var a = yo;
    if (a && t) {
      var i = Ft(a).hoistableStyles, u = bo(t);
      e = e || "default";
      var f = i.get(u);
      if (!f) {
        var g = { loading: 0, preload: null };
        if (f = a.querySelector(
          mu(u)
        ))
          g.loading = 5;
        else {
          t = lt(
            { rel: "stylesheet", href: t, "data-precedence": e },
            n
          ), (n = nl.get(u)) && Bf(t, n);
          var M = f = a.createElement("link");
          Wt(M), ma(M, "link", t), M._p = new Promise(function(N, F) {
            M.onload = N, M.onerror = F;
          }), M.addEventListener("load", function() {
            g.loading |= 1;
          }), M.addEventListener("error", function() {
            g.loading |= 2;
          }), g.loading |= 4, Gs(f, e, a);
        }
        f = {
          type: "stylesheet",
          instance: f,
          count: 1,
          state: g
        }, i.set(u, f);
      }
    }
  }
  function vb(t, e) {
    Ll.X(t, e);
    var n = yo;
    if (n && t) {
      var a = Ft(n).hoistableScripts, i = xo(t), u = a.get(i);
      u || (u = n.querySelector(gu(i)), u || (t = lt({ src: t, async: !0 }, e), (e = nl.get(i)) && Uf(t, e), u = n.createElement("script"), Wt(u), ma(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(i, u));
    }
  }
  function pb(t, e) {
    Ll.M(t, e);
    var n = yo;
    if (n && t) {
      var a = Ft(n).hoistableScripts, i = xo(t), u = a.get(i);
      u || (u = n.querySelector(gu(i)), u || (t = lt({ src: t, async: !0, type: "module" }, e), (e = nl.get(i)) && Uf(t, e), u = n.createElement("script"), Wt(u), ma(u, "link", t), n.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, a.set(i, u));
    }
  }
  function yg(t, e, n, a) {
    var i = (i = ie.current) ? hu(i) : null;
    if (!i) throw Error(s(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = bo(n.href), e = Ft(
          i
        ).hoistableStyles, a = e.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, e.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          t = bo(n.href);
          var u = Ft(
            i
          ).hoistableStyles, f = u.get(t);
          if (f || (i = i.ownerDocument || i, f = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, f), (u = i.querySelector(
            mu(t)
          )) ? u._p || (f.instance = u, f.state.loading = 5) : (u = nl.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, nl.set(t, u)), yb(
            i,
            t,
            u,
            f.state
          ))), e && a === null)
            throw Error(s(528, ""));
          return f;
        }
        if (e && a !== null)
          throw Error(s(529, ""));
        return null;
      case "script":
        return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (n = xo(n), e = Ft(
          i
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
  function bo(t) {
    return 'href="' + ne(t) + '"';
  }
  function mu(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function bg(t) {
    return lt({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function yb(t, e, n, a) {
    if (e = t.querySelector(
      'link[rel="preload"][as="style"][' + e + "]"
    )) {
      if (e[yt] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      e = t.createElement("link"), e[yt] = !0, e.onload = e.onerror = Pe.bind(null, e), ma(e, "link", n), Wt(e), t.head.appendChild(e);
    a.preload = e, e.addEventListener("load", function() {
      return a.loading |= 1;
    }), e.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function xo(t) {
    return '[src="' + ne(t) + '"]';
  }
  function gu(t) {
    return "script[async]" + t;
  }
  function xg(t, e, n) {
    if (e.count++, e.instance === null)
      switch (e.type) {
        case "style":
          var a = t.querySelector(
            'style[data-href~="' + ne(n.href) + '"]'
          );
          if (a)
            return e.instance = a, Wt(a), a;
          var i = lt({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (t.ownerDocument || t).createElement(
            "style"
          ), Wt(a), ma(a, "style", i), Gs(a, n.precedence, t), e.instance = a;
        case "stylesheet":
          i = bo(n.href);
          var u = t.querySelector(
            mu(i)
          );
          if (u)
            return e.state.loading |= 4, e.instance = u, Wt(u), u;
          a = bg(n), (i = nl.get(i)) && Bf(a, i), u = (t.ownerDocument || t).createElement("link"), Wt(u);
          var f = u;
          return f._p = new Promise(function(g, M) {
            f.onload = g, f.onerror = M;
          }), ma(u, "link", a), e.state.loading |= 4, Gs(u, n.precedence, t), e.instance = u;
        case "script":
          return u = xo(n.src), (i = t.querySelector(
            gu(u)
          )) ? (e.instance = i, Wt(i), i) : (a = n, (i = nl.get(u)) && (a = lt({}, n), Uf(a, i)), t = t.ownerDocument || t, i = t.createElement("script"), Wt(i), ma(i, "link", a), t.head.appendChild(i), e.instance = i);
        case "void":
          return null;
        default:
          throw Error(s(443, e.type));
      }
    else
      e.type === "stylesheet" && (e.state.loading & 4) === 0 && (a = e.instance, e.state.loading |= 4, Gs(a, n.precedence, t));
    return e.instance;
  }
  function Gs(t, e, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), i = a.length ? a[a.length - 1] : null, u = i, f = 0; f < a.length; f++) {
      var g = a[f];
      if (g.dataset.precedence === e) u = g;
      else if (u !== i) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild));
  }
  function Bf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title);
  }
  function Uf(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity);
  }
  var js = null;
  function wg(t, e, n) {
    if (js === null) {
      var a = /* @__PURE__ */ new Map(), i = js = /* @__PURE__ */ new Map();
      i.set(n, a);
    } else
      i = js, a = i.get(n), a || (a = /* @__PURE__ */ new Map(), i.set(n, a));
    if (a.has(t)) return a;
    for (a.set(t, null), n = n.getElementsByTagName(t), i = 0; i < n.length; i++) {
      var u = n[i];
      if (!(u[et] || u[b] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var f = u.getAttribute(e) || "";
        f = t + f;
        var g = a.get(f);
        g ? g.push(u) : a.set(f, [u]);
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
  function bb(t, e, n) {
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
  function Sg(t, e) {
    return t === "img" && e.src != null && e.src !== "" && e.onLoad == null && e.loading !== "lazy";
  }
  function Eg(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function Mg(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Tg(t, e) {
    typeof e.decode == "function" && (t.imgCount++, e.complete || (t.imgBytes += Mg(e), t.suspenseyImages.push(e)), t = Sb.bind(t), e.decode().then(t, t));
  }
  function xb(t, e, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var i = bo(a.href), u = e.querySelector(
          mu(i)
        );
        if (u) {
          e = u._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = vu.bind(t), e.then(t, t)), n.state.loading |= 4, n.instance = u, Wt(u);
          return;
        }
        u = e.ownerDocument || e, a = bg(a), (i = nl.get(i)) && Bf(a, i), u = u.createElement("link"), Wt(u);
        var f = u;
        f._p = new Promise(function(g, M) {
          f.onload = g, f.onerror = M;
        }), ma(u, "link", a), n.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(n, e), (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++, n = vu.bind(t), e.addEventListener("load", n), e.addEventListener("error", n));
    }
  }
  var Ys = 0;
  function wb(t, e) {
    return t.stylesheets && t.count === 0 && Vs(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (t.stylesheets && Vs(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + e);
      0 < t.imgBytes && Ys === 0 && (Ys = 62500 * qy());
      var i = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Vs(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Ys ? 50 : 800) + e
      );
      return t.unsuspend = n, function() {
        t.unsuspend = null, clearTimeout(a), clearTimeout(i);
      };
    } : null;
  }
  function Rg(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) Vs(t, t.stylesheets);
      else if (t.unsuspend) {
        var e = t.unsuspend;
        t.unsuspend = null, e();
      }
    }
  }
  function vu() {
    this.count--, Rg(this);
  }
  function Sb() {
    this.imgCount--, Rg(this);
  }
  var Fs = null;
  function Vs(t, e) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Fs = /* @__PURE__ */ new Map(), e.forEach(Eb, t), Fs = null, vu.call(t));
  }
  function Eb(t, e) {
    if (!(e.state.loading & 4)) {
      var n = Fs.get(t);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Fs.set(t, n);
        for (var i = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < i.length; u++) {
          var f = i[u];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f), a = f);
        }
        a && n.set(null, a);
      }
      i = e.instance, f = i.getAttribute("data-precedence"), u = n.get(f) || a, u === a && n.set(null, i), n.set(f, i), this.count++, a = vu.bind(this), i.addEventListener("load", a), i.addEventListener("error", a), u ? u.parentNode.insertBefore(i, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(i, t.firstChild)), e.state.loading |= 4;
    }
  }
  var wo = {
    $$typeof: ft,
    Provider: null,
    Consumer: null,
    _currentValue: Ue,
    _currentValue2: Ue,
    _threadCount: 0
  };
  function Mb(t, e, n, a, i, u, f, g, M) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = On(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = On(0), this.hiddenUpdates = On(null), this.identifierPrefix = a, this.onUncaughtError = i, this.onCaughtError = u, this.onRecoverableError = f, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = M, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ag(t, e, n, a, i, u, f, g, M, N, F, P) {
    return t = new Mb(
      t,
      e,
      n,
      f,
      M,
      N,
      F,
      P,
      g
    ), e = 1, u === !0 && (e |= 24), u = za(3, null, null, e), t.current = u, u.stateNode = t, e = Jr(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: e
    }, tc(u), t;
  }
  function Cg(t) {
    return t ? (t = Qi, t) : Qi;
  }
  function zg(t, e, n, a, i, u) {
    i = Cg(i), a.context === null ? a.context = i : a.pendingContext = i, a = Zl(e), a.payload = { element: n }, u = u === void 0 ? null : u, u !== null && (a.callback = u), n = Kl(t, a, e), n !== null && (Da(n, t, e), Zo(n, t, e));
  }
  function _g(t, e) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function kf(t, e) {
    _g(t, e), (t = t.alternate) && _g(t, e);
  }
  function Og(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = yi(t, 67108864);
      e !== null && Da(e, t, 67108864), kf(t, 67108864);
    }
  }
  function Ng(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = Ya();
      e = sa(e);
      var n = yi(t, e);
      n !== null && Da(n, t, e), kf(t, e);
    }
  }
  var So = !0;
  function Tb(t, e, n, a) {
    var i = ut.T;
    ut.T = null;
    var u = Rt.p;
    try {
      Rt.p = 2, Hf(t, e, n, a);
    } finally {
      Rt.p = u, ut.T = i;
    }
  }
  function Rb(t, e, n, a) {
    var i = ut.T;
    ut.T = null;
    var u = Rt.p;
    try {
      Rt.p = 8, Hf(t, e, n, a);
    } finally {
      Rt.p = u, ut.T = i;
    }
  }
  function Hf(t, e, n, a) {
    if (So) {
      var i = qf(a);
      if (i === null)
        bf(
          t,
          e,
          a,
          Qs,
          n
        ), Bg(t, a);
      else if (Cb(
        i,
        t,
        e,
        n,
        a
      ))
        a.stopPropagation();
      else if (Bg(t, a), e & 4 && -1 < Ab.indexOf(t)) {
        for (; i !== null; ) {
          var u = Lt(i);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var f = Cn(u.pendingLanes);
                  if (f !== 0) {
                    var g = u;
                    for (g.pendingLanes |= 2, g.entangledLanes |= 2; f; ) {
                      var M = 1 << 31 - qt(f);
                      g.entanglements[1] |= M, f &= ~M;
                    }
                    Sl(u), (Ze & 6) === 0 && (Os = Nt() + 500, ru(0));
                  }
                }
                break;
              case 31:
              case 13:
                g = yi(u, 2), g !== null && Da(g, u, 2), Bs(), kf(u, 2);
            }
          if (u = qf(a), u === null && bf(
            t,
            e,
            a,
            Qs,
            n
          ), u === i) break;
          i = u;
        }
        i !== null && a.stopPropagation();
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
    return t = na(t), Xf(t);
  }
  var Qs = null;
  function Xf(t) {
    if (Qs = null, t = ht(t), t !== null) {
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
    return Qs = t, null;
  }
  function Dg(t) {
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
        switch (Bt()) {
          case oe:
            return 2;
          case ae:
            return 8;
          case xe:
          case Gt:
            return 32;
          case Vt:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Gf = !1, oi = null, ui = null, si = null, pu = /* @__PURE__ */ new Map(), yu = /* @__PURE__ */ new Map(), ri = [], Ab = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Bg(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        oi = null;
        break;
      case "dragenter":
      case "dragleave":
        ui = null;
        break;
      case "mouseover":
      case "mouseout":
        si = null;
        break;
      case "pointerover":
      case "pointerout":
        pu.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        yu.delete(e.pointerId);
    }
  }
  function bu(t, e, n, a, i, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: e,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: u,
      targetContainers: [i]
    }, e !== null && (e = Lt(e), e !== null && Og(e)), t) : (t.eventSystemFlags |= a, e = t.targetContainers, i !== null && e.indexOf(i) === -1 && e.push(i), t);
  }
  function Cb(t, e, n, a, i) {
    switch (e) {
      case "focusin":
        return oi = bu(
          oi,
          t,
          e,
          n,
          a,
          i
        ), !0;
      case "dragenter":
        return ui = bu(
          ui,
          t,
          e,
          n,
          a,
          i
        ), !0;
      case "mouseover":
        return si = bu(
          si,
          t,
          e,
          n,
          a,
          i
        ), !0;
      case "pointerover":
        var u = i.pointerId;
        return pu.set(
          u,
          bu(
            pu.get(u) || null,
            t,
            e,
            n,
            a,
            i
          )
        ), !0;
      case "gotpointercapture":
        return u = i.pointerId, yu.set(
          u,
          bu(
            yu.get(u) || null,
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
  function Ug(t) {
    var e = ht(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (e = n.tag, e === 13) {
          if (e = h(n), e !== null) {
            t.blockedOn = e, La(t.priority, function() {
              Ng(n);
            });
            return;
          }
        } else if (e === 31) {
          if (e = m(n), e !== null) {
            t.blockedOn = e, La(t.priority, function() {
              Ng(n);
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
  function Zs(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = qf(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Le = a, n.target.dispatchEvent(a), Le = null;
      } else
        return e = Lt(n), e !== null && Og(e), t.blockedOn = n, !1;
      e.shift();
    }
    return !0;
  }
  function Lg(t, e, n) {
    Zs(t) && n.delete(e);
  }
  function zb() {
    Gf = !1, oi !== null && Zs(oi) && (oi = null), ui !== null && Zs(ui) && (ui = null), si !== null && Zs(si) && (si = null), pu.forEach(Lg), yu.forEach(Lg);
  }
  function Ks(t, e) {
    t.blockedOn === e && (t.blockedOn = null, Gf || (Gf = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      zb
    )));
  }
  var $s = null;
  function kg(t) {
    $s !== t && ($s = t, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        $s === t && ($s = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e], a = t[e + 1], i = t[e + 2];
          if (typeof a != "function") {
            if (Xf(a || n) === null)
              continue;
            break;
          }
          var u = Lt(n);
          u !== null && (t.splice(e, 3), e -= 3, wc(
            u,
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
  function Eo(t) {
    function e(M) {
      return Ks(M, t);
    }
    oi !== null && Ks(oi, t), ui !== null && Ks(ui, t), si !== null && Ks(si, t), pu.forEach(e), yu.forEach(e);
    for (var n = 0; n < ri.length; n++) {
      var a = ri[n];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < ri.length && (n = ri[0], n.blockedOn === null); )
      Ug(n), n.blockedOn === null && ri.shift();
    if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var i = n[a], u = n[a + 1], f = i[S] || null;
        if (typeof u == "function")
          f || kg(n);
        else if (f) {
          var g = null;
          if (u && u.hasAttribute("formAction")) {
            if (i = u, f = u[S] || null)
              g = f.formAction;
            else if (Xf(i) !== null) continue;
          } else g = f.action;
          typeof g == "function" ? n[a + 1] = g : (n.splice(a, 3), a -= 3), kg(n);
        }
      }
  }
  function Hg() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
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
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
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
  function jf(t) {
    this._internalRoot = t;
  }
  Js.prototype.render = jf.prototype.render = function(t) {
    var e = this._internalRoot;
    if (e === null) throw Error(s(409));
    var n = e.current, a = Ya();
    zg(n, a, t, e, null, null);
  }, Js.prototype.unmount = jf.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      zg(t.current, 2, null, t, null, null), Bs(), e[G] = null;
    }
  };
  function Js(t) {
    this._internalRoot = t;
  }
  Js.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var e = Ua();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < ri.length && e !== 0 && e < ri[n].priority; n++) ;
      ri.splice(n, 0, t), n === 0 && Ug(t);
    }
  };
  var qg = o.version;
  if (qg !== "19.3.1")
    throw Error(
      s(
        527,
        qg,
        "19.3.1"
      )
    );
  Rt.findDOMNode = function(t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function" ? Error(s(188)) : (t = Object.keys(t).join(","), Error(s(268, t)));
    return t = y(e), t = t !== null ? x(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var _b = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ut,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ws = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ws.isDisabled && Ws.supportsFiber)
      try {
        Ve = Ws.inject(
          _b
        ), tn = Ws;
      } catch {
      }
  }
  return wu.createRoot = function(t, e) {
    if (!c(t)) throw Error(s(299));
    var n = !1, a = "", i = C0, u = z0, f = _0;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (i = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (f = e.onRecoverableError)), e = Ag(
      t,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      i,
      u,
      f,
      Hg
    ), t[G] = e.current, yf(t), new jf(e);
  }, wu.hydrateRoot = function(t, e, n) {
    if (!c(t)) throw Error(s(299));
    var a = !1, i = "", u = C0, f = z0, g = _0, M = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (i = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (f = n.onCaughtError), n.onRecoverableError !== void 0 && (g = n.onRecoverableError), n.formState !== void 0 && (M = n.formState)), e = Ag(
      t,
      1,
      !0,
      e,
      n ?? null,
      a,
      i,
      M,
      u,
      f,
      g,
      Hg
    ), e.context = Cg(null), n = e.current, a = Ya(), a = sa(a), i = Zl(a), i.callback = null, Kl(n, i, a), n = a, e.current.lanes = n, Rn(e, n), Sl(e), t[G] = e.current, yf(t), new Js(e);
  }, wu.version = "19.3.1", wu;
}
var $g;
function qb() {
  if ($g) return Vf.exports;
  $g = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (o) {
        console.error(o);
      }
  }
  return l(), Vf.exports = Hb(), Vf.exports;
}
var op = qb();
const Cu = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function di(l, o) {
  const r = [];
  let s = 0, c = 0;
  for (let d = 0; d < l.length; d++) {
    const h = l[d];
    h === "(" ? s++ : h === ")" ? s-- : h === o && s === 0 && (r.push(l.slice(c, d)), c = d + 1);
  }
  return r.push(l.slice(c)), r.map((d) => d.trim()).filter(Boolean);
}
const _u = (l, o) => l.endsWith("%") ? o * parseFloat(l) / 100 : parseFloat(l) || 0;
function Mo(l, o) {
  if (!l) return o / 2;
  const r = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(l);
  return r ? o * Number(r[1]) / 100 + (r[2] === "-" ? -1 : 1) * Number(r[3]) : /^-?[\d.]/.test(l) ? _u(l, o) : l === "left" || l === "top" ? 0 : l === "right" || l === "bottom" ? o : o / 2;
}
function Nd(l, o, r) {
  let [s, c, d, h] = di(l, " ");
  return h ? [s === "right" ? o - Mo(c, o) : Mo(c, o), d === "bottom" ? r - Mo(h, r) : Mo(h, r)] : ((s === "top" || s === "bottom" || c === "left" || c === "right") && ([s, c] = [c, s]), [Mo(s, o), Mo(c, r)]);
}
const Jg = /* @__PURE__ */ new WeakMap();
function zo(l, o = "") {
  const r = Jg.get(l);
  if (r && r.key === o) return r.ok;
  let s = !1;
  try {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const d = c.getContext("2d", { willReadFrequently: !0 });
    d && (d.drawImage(l, 0, 0, 1, 1), d.getImageData(0, 0, 1, 1), s = !0);
  } catch {
  }
  return Jg.set(l, { key: o, ok: s }), s;
}
const $f = /* @__PURE__ */ new WeakMap();
function Dd(l, o) {
  if (l.complete) return l.naturalWidth > 0;
  if (!o) return !1;
  let r = $f.get(l);
  if (!r) {
    const s = r = /* @__PURE__ */ new Set();
    $f.set(l, s), l.addEventListener(
      "load",
      () => {
        $f.delete(l), s.forEach((c) => c());
      },
      { once: !0 }
    );
  }
  return r.add(o), !1;
}
const Xb = (l) => {
  try {
    const o = new URL(l, location.href);
    return o.protocol === "data:" || o.protocol === "blob:" || o.origin === location.origin;
  } catch {
    return !1;
  }
}, Ps = /* @__PURE__ */ new Map();
function up(l) {
  let o = Ps.get(l);
  return o || (Ps.size > 200 && Ps.clear(), o = new Image(), Xb(l) || (o.crossOrigin = "anonymous"), o.decoding = "async", o.src = l, Ps.set(l, o)), o;
}
function Wg(l, o, r, s, c, d, h) {
  const m = h.objectFit;
  let v = c.w, y = c.h;
  if (m !== "fill") {
    const C = Math.min(c.w / r, c.h / s), B = m === "cover" ? Math.max(c.w / r, c.h / s) : m === "none" ? 1 : m === "scale-down" ? Math.min(1, C) : C;
    v = r * B, y = s * B;
  }
  const [x, p] = Nd(h.objectPosition, c.w - v, c.h - y), w = d > 0 || v > c.w + 0.5 || y > c.h + 0.5;
  w && (l.save(), l.beginPath(), l.roundRect(c.x, c.y, c.w, c.h, d), l.clip()), l.drawImage(o, c.x + x, c.y + p, v, y), w && l.restore();
}
const Pg = /* @__PURE__ */ new WeakMap();
let Ig = !1;
function Gb(l, o, r, s, c, d) {
  if (Ig) return;
  const h = `${r}|${d}|${Math.round(s.w)}x${Math.round(s.h)}`;
  let m = Pg.get(o);
  if (!m || m.key !== h) {
    const v = o.cloneNode(!0), y = [o, ...o.querySelectorAll("*")], x = [v, ...v.querySelectorAll("*")];
    y.forEach((w, C) => {
      const B = getComputedStyle(w), D = x[C];
      D.removeAttribute("class"), D.style.fill = B.fill, D.style.stroke = B.stroke, D.style.animation = "none";
    }), v.setAttribute("xmlns", "http://www.w3.org/2000/svg"), v.setAttribute("width", String(s.w)), v.setAttribute("height", String(s.h)), v.style.color = r;
    const p = new Image();
    p.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(v))}`, m = { key: h, image: p }, Pg.set(o, m);
  }
  Dd(m.image, c) && (zo(m.image) ? l.drawImage(m.image, s.x, s.y, s.w, s.h) : Ig = !0);
}
function tv(l, o) {
  const r = [];
  for (const s of l) {
    const c = di(s, " "), d = [];
    for (; c.length && /^-?[\d.]+(%|px)$/.test(c[c.length - 1]); ) d.unshift(c.pop());
    if (!c.length) continue;
    const h = c.join(" ").replace(/currentcolor/gi, o);
    d.length || r.push({ color: h, at: null, px: !1 });
    for (const m of d) r.push({ color: h, at: parseFloat(m), px: m.endsWith("px") });
  }
  return r.length > 1 ? r : null;
}
function jb(l, o) {
  const r = /^url\((['"]?)(.*)\1\)$/.exec(l);
  if (r) return { kind: "url", src: r[2] };
  const s = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(l);
  if (!s) return null;
  const c = !!s[1], d = di(s[3], ","), h = d[0] ?? "", m = h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim(), v = m === "" && h !== "";
  if (s[2] === "linear") {
    let B = Math.PI, D = "", K = v;
    if (/^to\s/.test(m)) {
      const _ = /top/.test(m) ? "t" : /bottom/.test(m) ? "b" : "", U = /left/.test(m) ? "l" : /right/.test(m) ? "r" : "";
      _ && U ? D = _ + U : B = { t: 0, r: Math.PI / 2, b: Math.PI, l: Math.PI * 1.5 }[_ || U] ?? Math.PI, K = !0;
    } else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(m)) {
      const _ = parseFloat(m);
      B = m.endsWith("turn") ? _ * Math.PI * 2 : m.endsWith("grad") ? _ * Math.PI / 200 : m.endsWith("rad") ? _ : _ * Math.PI / 180, K = !0;
    }
    const Y = tv(K ? d.slice(1) : d, o);
    return Y && { kind: "linear", repeating: c, stops: Y, angle: B, corner: D };
  }
  const y = v || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(m), [x = "", p = "center"] = y ? m.split(/\s*\bat\s+/) : [], w = x.match(/-?[\d.]+(px|%)/g) ?? [], C = tv(y ? d.slice(1) : d, o);
  return C && {
    kind: "radial",
    repeating: c,
    stops: C,
    circle: /circle/.test(x) || w.length === 1,
    extent: /(closest|farthest)-(side|corner)/.exec(x)?.[0] ?? "farthest-corner",
    size: w,
    at: p
  };
}
const Is = /* @__PURE__ */ new Map();
function Yb(l) {
  const o = l.backgroundImage, r = /currentcolor/i.test(o) ? `${o}|${l.color}` : o;
  let s = Is.get(r);
  return s || (Is.size > 300 && Is.clear(), s = di(o, ",").map((c) => jb(c, l.color)), Is.set(r, s)), s;
}
function ev(l) {
  const o = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(l);
  if (o) return `rgba(${o[1]}, ${o[2]}, ${o[3]}, 0)`;
  const r = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(l);
  return r ? `${r[1]} / 0)` : l;
}
function nv(l, o, r, s = 1) {
  const c = l.map((x) => x.at === null ? null : x.px ? x.at / Math.max(o, 1e-6) : x.at / 100);
  c[0] === null && (c[0] = 0), c[c.length - 1] === null && (c[c.length - 1] = 1);
  for (let x = 1; x < c.length; x++) {
    if (c[x] === null) {
      let p = x;
      for (; c[p] === null; ) p++;
      const w = c[x - 1], C = Math.max(c[p], w);
      for (let B = x; B < p; B++) c[B] = w + (C - w) * (B - x + 1) / (p - x + 1);
    }
    c[x] = Math.max(c[x], c[x - 1]);
  }
  let d = [];
  l.forEach((x, p) => {
    const w = c[p], C = l[p - 1], B = l[p + 1], D = !Cu(x.color), K = D && !!C && Cu(C.color), Y = D && !!B && Cu(B.color);
    K && d.push([w, ev(C.color)]), Y && d.push([w, ev(B.color)]), !K && !Y && d.push([w, x.color]);
  });
  let h = d[0][0], m = d[d.length - 1][0];
  const v = m - h;
  if (r && v > 1e-4) {
    const x = Math.floor(-h / v), p = Math.ceil((s - h) / v) - x;
    if (p > 200) return null;
    const w = d;
    d = [];
    for (let C = x; C < x + p; C++) for (const [B, D] of w) d.push([B + C * v, D]);
    h += x * v, m = h + p * v;
  }
  const y = Math.max(m - h, 0.02 / Math.max(o, 1e-6));
  return { from: h, to: h + y, stops: d.map(([x, p]) => [Math.min(1, Math.max(0, (x - h) / y)), p]) };
}
function Fb(l, o, r, s) {
  if (o.kind === "linear") {
    let B = o.angle;
    if (o.corner) {
      const tt = Math.atan2(s, r);
      B = { tr: tt, br: Math.PI - tt, bl: Math.PI + tt, tl: -tt }[o.corner] ?? tt;
    }
    const D = Math.sin(B), K = Math.cos(B), Y = Math.abs(r * D) + Math.abs(s * K), _ = nv(o.stops, Y, o.repeating);
    if (!_) return;
    const U = (tt) => r / 2 + D * Y * (tt - 0.5), H = (tt) => s / 2 - K * Y * (tt - 0.5), L = l.createLinearGradient(U(_.from), H(_.from), U(_.to), H(_.to));
    for (const [tt, lt] of _.stops) L.addColorStop(tt, lt);
    l.fillStyle = L, l.fillRect(0, 0, r, s);
    return;
  }
  const [c, d] = Nd(o.at, r, s), h = [Math.abs(c), Math.abs(r - c)], m = [Math.abs(d), Math.abs(s - d)], v = o.extent.startsWith("closest") ? Math.min : Math.max;
  let y = v(...h), x = v(...m);
  if (o.size.length ? (y = _u(o.size[0], r), x = o.size[1] ? _u(o.size[1], s) : y) : o.circle ? y = x = o.extent.endsWith("corner") ? Math.hypot(y, x) : v(y, x) : o.extent.endsWith("corner") && (y *= Math.SQRT2, x *= Math.SQRT2), y < 0.01 || x < 0.01) return;
  const p = nv(o.stops, y, o.repeating, Math.hypot(Math.max(...h) / y, Math.max(...m) / x));
  if (!p) return;
  const w = Math.max(0, y * p.from), C = l.createRadialGradient(0, 0, w, 0, 0, Math.max(y * p.to, w + 1e-3));
  for (const [B, D] of p.stops) C.addColorStop(B, D);
  l.save(), l.translate(c, d), l.scale(1, x / y), l.fillStyle = C, l.fillRect(-c, -d * y / x, r, s * y / x), l.restore();
}
function Vb(l, o, r, s, c) {
  const d = Yb(o), h = di(o.backgroundSize, ","), m = di(o.backgroundPosition, ","), v = di(o.backgroundRepeat, ",");
  for (let y = d.length - 1; y >= 0; y--) {
    const x = d[y];
    if (!x) continue;
    let p = null, w = r.w, C = r.h;
    if (x.kind === "url") {
      if (p = up(x.src), !Dd(p, c) || !zo(p)) continue;
      w = p.naturalWidth, C = p.naturalHeight;
    }
    const B = h[y % h.length] ?? "auto";
    if (B === "cover" || B === "contain") {
      const I = (B === "cover" ? Math.max : Math.min)(r.w / w, r.h / C);
      w *= I, C *= I;
    } else {
      const [I = "auto", $ = "auto"] = di(B, " "), wt = w / C;
      I !== "auto" && (w = _u(I, r.w)), $ !== "auto" && (C = _u($, r.h)), p && I !== "auto" && $ === "auto" && (C = w / wt), p && I === "auto" && $ !== "auto" && (w = C * wt);
    }
    if (!(w >= 0.5 && C >= 0.5)) continue;
    const [D, K] = Nd(m[y % m.length] ?? "0% 0%", r.w - w, r.h - C), Y = v[y % v.length] ?? "repeat", [_, U = _] = Y.split(" "), H = Y !== "repeat-y" && _ !== "no-repeat", L = Y !== "repeat-x" && U !== "no-repeat", tt = r.x + D, lt = r.y + K, ct = H ? Math.floor((s.x - tt) / w) : 0, _t = H ? Math.floor((s.x + s.w - tt - 0.01) / w) : 0, Ut = L ? Math.floor((s.y - lt) / C) : 0, Yt = L ? Math.floor((s.y + s.h - lt - 0.01) / C) : 0;
    if (!((_t - ct + 1) * (Yt - Ut + 1) > 400))
      try {
        for (let I = Ut; I <= Yt; I++)
          for (let $ = ct; $ <= _t; $++)
            l.save(), l.translate(tt + $ * w, lt + I * C), p ? l.drawImage(p, 0, 0, w, C) : Fb(l, x, w, C), l.restore();
      } catch {
        l.restore();
      }
  }
}
function Qb(l, o, r, s, c, d, h, m) {
  const v = o.textContent ?? "";
  let y = v.replace(/\s+/g, " ").trim();
  if (!y) return;
  m.selectNodeContents(o);
  const x = [...m.getClientRects()].filter((U) => U.width > 0.5);
  if (!x.some(h)) return;
  const p = r.textTransform;
  p === "uppercase" ? y = y.toLocaleUpperCase(d) : p === "lowercase" ? y = y.toLocaleLowerCase(d) : p === "capitalize" && (y = y.replace(/(^|\s)(\S)/g, (U, H, L) => H + L.toUpperCase()));
  const w = r.direction === "rtl";
  l.font = `${r.fontStyle} ${r.fontWeight} ${r.fontSize} ${r.fontFamily}`, "letterSpacing" in l && (l.letterSpacing = r.letterSpacing === "normal" ? "0px" : r.letterSpacing), l.direction = w ? "rtl" : "ltr", l.textAlign = "left", l.fillStyle = r.color, l.textBaseline = "alphabetic";
  const C = l.measureText("Hgİş"), B = C.fontBoundingBoxAscent, D = C.fontBoundingBoxDescent, K = l.measureText(" ").width, Y = y.split(" ");
  let _ = 0;
  x.forEach((U, H) => {
    let L = "";
    if (H === x.length - 1) L = Y.slice(_).join(" ");
    else
      for (; _ < Y.length; ) {
        const ct = L ? `${L} ${Y[_]}` : Y[_];
        if (L && l.measureText(ct).width > U.width + 1) break;
        L = ct, _++;
      }
    if (!L || !h(U)) return;
    const tt = H === 0 && !w && /^\s/.test(v) && U.width - l.measureText(L).width > K * 0.5 ? K : 0, lt = U.top - c + (U.height - (B + D)) / 2 + B;
    l.fillText(L, U.left - s + tt, lt);
  });
}
let kl;
function Zb(l, o, r, s) {
  const c = l.getTransform(), d = c.a, h = c.d, m = Math.max(0, Math.floor(o.x * d + c.e)), v = Math.max(0, Math.floor(o.y * h + c.f)), y = Math.min(l.canvas.width, Math.ceil((o.x + o.w) * d + c.e)) - m, x = Math.min(l.canvas.height, Math.ceil((o.y + o.h) * h + c.f)) - v;
  if (y < 1 || x < 1) return;
  const p = Math.ceil(s * d * 3);
  kl ??= document.createElement("canvas"), kl.width = y + 2 * p, kl.height = x + 2 * p;
  const w = kl.getContext("2d");
  w && (w.imageSmoothingEnabled = !1, w.drawImage(l.canvas, m, v, y, x, p, p, y, x), w.drawImage(kl, p, p, 1, x, 0, p, p, x), w.drawImage(kl, p + y - 1, p, 1, x, p + y, p, p, x), w.drawImage(kl, 0, p, y + 2 * p, 1, 0, 0, y + 2 * p, p), w.drawImage(kl, 0, p + x - 1, y + 2 * p, 1, 0, p + x, y + 2 * p, p), l.save(), l.beginPath(), l.roundRect(o.x, o.y, o.w, o.h, r), l.clip(), l.setTransform(1, 0, 0, 1, 0, 0), l.globalAlpha = 1, l.clearRect(m, v, y, x), l.filter = `blur(${s * d}px)`, l.drawImage(kl, m - p, v - p), l.restore());
}
function Kb(l, o) {
  const r = l.position !== "static", s = (r || o) && l.zIndex !== "auto" && parseInt(l.zIndex, 10) || 0;
  return s ? [s < 0 ? 0 : 3, s] : [r || l.opacity !== "1" || l.transform !== "none" || l.filter !== "none" || l.isolation === "isolate" || (l.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
function $b(l, o) {
  if (!l || l === "none") return null;
  const r = /^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(l);
  if (r) {
    const D = new Path2D();
    return D.addPath(new Path2D(r[1]), new DOMMatrix().translate(o.x, o.y)), D;
  }
  const s = /^inset\((.*)\)$/s.exec(l);
  if (!s) return null;
  const [c, d = ""] = s[1].split(/\s+round\s+/), h = (D, K) => D.endsWith("%") ? parseFloat(D) / 100 * K : parseFloat(D) || 0, m = c.trim().split(/\s+/), v = h(m[0], o.h), y = h(m[1] ?? m[0], o.w), x = h(m[2] ?? m[0], o.h), p = h(m[3] ?? m[1] ?? m[0], o.w), w = Math.max(0, o.w - p - y), C = Math.max(0, o.h - v - x), B = new Path2D();
  return B.roundRect(o.x + p, o.y + v, w, C, Math.min(d ? h(d.trim().split(/\s+/)[0], Math.min(w, C)) : 0, w / 2, C / 2)), B;
}
const av = (l) => l.width <= 0 || l.height <= 0 || l.width <= 1 && l.height <= 1;
let Jf;
function Jb(l) {
  if (Jf?.of === l) return Jf.is;
  let o;
  try {
    o = Intl.getCanonicalLocales(l)[0];
  } catch {
  }
  return Jf = { of: l, is: o }, o;
}
function No(l, o, r) {
  const { origin: s, region: c, pinnedIn: d, skip: h, onStale: m, cacheKey: v = document.documentElement.className, found: y } = r, x = s.left, p = s.top, w = [], C = (_) => !c || _.right > c.left && _.left < c.right && _.bottom > c.top && _.top < c.bottom, B = Jb(document.documentElement.lang), D = document.createRange(), K = (_, U, H = !1, L = getComputedStyle(_), tt) => {
    if (h?.(_) || L.display === "none" || L.visibility === "hidden") return;
    const lt = U * Number(L.opacity);
    if (lt < 0.01) return;
    if (!H && _ !== o && (L.position === "fixed" || L.position === "sticky")) {
      w.push({ element: _, opacity: U }), y?.pinned.push(_);
      return;
    }
    const ct = () => {
      const I = /flex|grid/.test(L.display), $ = [];
      for (const wt of _.childNodes) {
        if (!(wt instanceof Element)) {
          $.push({ node: wt, childStyle: null, layer: 1, z: 0 });
          continue;
        }
        const ft = getComputedStyle(wt);
        let V;
        if (ft.position !== "fixed" && ft.position !== "sticky" && ft.display !== "contents" && (V = wt.getBoundingClientRect(), av(V) || !C(V)))
          continue;
        const [J, at] = Kb(ft, I);
        $.push({ node: wt, childStyle: ft, layer: J, z: at, rect: V });
      }
      $.sort((wt, ft) => wt.layer - ft.layer || wt.z - ft.z);
      for (const { node: wt, childStyle: ft, rect: V } of $)
        ft ? K(wt, lt, !1, ft, V) : wt.nodeType === Node.TEXT_NODE && (l.globalAlpha = lt, Qb(l, wt, L, x, p, B, C, D));
    };
    if (L.display === "contents") {
      ct();
      return;
    }
    const _t = tt ?? _.getBoundingClientRect();
    if (av(_t) || !C(_t)) return;
    if (y) {
      if (H) y.touched = !0;
      else if (!y.loose) {
        const I = _.style;
        y.loose = L.animationName !== "none" || L.backgroundImage !== "none" && L.backgroundAttachment.includes("fixed") || !!I && !!(I.transform || I.translate || I.rotate || I.scale);
      }
    }
    const Ut = { x: _t.left - x, y: _t.top - p, w: _t.width, h: _t.height }, Yt = $b(L.clipPath, Ut);
    Yt && (l.save(), l.clip(Yt));
    try {
      Y(_, L, _t, Ut, lt, ct);
    } finally {
      Yt && l.restore();
    }
  }, Y = (_, U, H, L, tt, lt) => {
    const ct = Math.min(parseFloat(U.borderTopLeftRadius) || 0, H.width / 2, H.height / 2), _t = /blur\(([\d.]+)px\)/.exec(U.backdropFilter);
    _t && Zb(l, L, ct, Number(_t[1])), l.globalAlpha = tt;
    const Ut = U.backgroundClip !== "text";
    if (Ut && Cu(U.backgroundColor) && (l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, ct), l.fillStyle = U.backgroundColor, l.fill()), Ut && U.backgroundImage !== "none") {
      const $ = { ...L };
      c && ($.x = Math.max(L.x, c.left - x), $.y = Math.max(L.y, c.top - p), $.w = Math.min(L.x + L.w, c.right - x) - $.x, $.h = Math.min(L.y + L.h, c.bottom - p) - $.y);
      const wt = U.backgroundAttachment.includes("fixed") ? { x: -x, y: -p, w: innerWidth, h: innerHeight } : L;
      l.save(), l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, ct), l.clip(), Vb(l, U, wt, $, m), l.restore();
    }
    const Yt = parseFloat(U.borderTopWidth) || 0;
    if (Yt > 0 && U.borderTopStyle !== "none" && Cu(U.borderTopColor) && (l.beginPath(), l.roundRect(L.x + Yt / 2, L.y + Yt / 2, L.w - Yt, L.h - Yt, Math.max(0, ct - Yt / 2)), l.lineWidth = Yt, l.strokeStyle = U.borderTopColor, l.setLineDash(U.borderTopStyle === "dashed" ? [4, 3] : []), l.stroke(), l.setLineDash([])), _ instanceof SVGSVGElement) {
      Gb(l, _, U.color, L, m, v);
      return;
    }
    if (_ instanceof HTMLCanvasElement) {
      _.width && _.height && zo(_) && l.drawImage(_, L.x, L.y, L.w, L.h);
      return;
    }
    if (_ instanceof HTMLImageElement) {
      const $ = _.currentSrc || _.src;
      if (!$) return;
      const wt = _.complete && _.naturalWidth && zo(_, $) ? _ : up($);
      Dd(wt, m) && zo(wt, $) && Wg(l, wt, wt.naturalWidth, wt.naturalHeight, L, ct, U);
      return;
    }
    if (_ instanceof HTMLVideoElement) {
      _.readyState >= 2 && _.videoWidth && zo(_, _.currentSrc) && Wg(l, _, _.videoWidth, _.videoHeight, L, ct, U);
      return;
    }
    const I = _ !== o && U.overflow !== "visible" && _ !== document.body && _ !== document.documentElement;
    I && (l.save(), l.beginPath(), l.roundRect(L.x, L.y, L.w, L.h, ct), l.clip()), lt(), I && l.restore();
  };
  K(o, 1);
  for (let _ = 0; _ < w.length; _++) {
    if (d) {
      const U = w[_].element.getBoundingClientRect();
      if (!(U.right > d.left && U.left < d.right && U.bottom > d.top && U.top < d.bottom)) continue;
    }
    K(w[_].element, w[_].opacity, !0);
  }
  l.globalAlpha = 1;
}
function sp(l, o, r, s, c) {
  No(l, o, {
    ...c,
    origin: r,
    region: { left: r.left - s, top: r.top - s, right: r.left + r.width + s, bottom: r.top + r.height + s }
  });
}
function Hn(l, o, { omega: r, zeta: s }, c) {
  const d = l.x - o;
  if (s > 0.9995) {
    const v = l.v + r * d, y = Math.exp(-r * c);
    l.x = o + (d + v * c) * y, l.v = (l.v - r * v * c) * y;
  } else {
    const v = r * Math.sqrt(1 - s * s), y = (l.v + s * r * d) / v, x = Math.exp(-s * r * c), p = Math.cos(v * c), w = Math.sin(v * c), C = (d * p + y * w) * x;
    l.x = o + C, l.v = x * v * (y * p - d * w) - s * r * C;
  }
  const h = Math.max(1, Math.abs(o)), m = Math.abs(l.x - o) < 5e-4 * h && Math.abs(l.v) < 5e-3 * h;
  return m && (l.x = o, l.v = 0), !m;
}
const zu = {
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
}, Ye = {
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
}, vd = { ...zu, reach: 0.7, spread: 0.7, riseSpeed: 24, coverUntil: 0.5 };
({ ...zu });
({ ...vd });
const El = {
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
}, Ra = {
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
  budIn: { omega: 31.46, zeta: 1 },
  /** A lens sliding to the newly selected option. */
  slide: { omega: 14, zeta: 0.75 },
  /** A dragged lens following the finger. */
  drag: { omega: 40, zeta: 0.999 }
}, _n = {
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
}, hi = {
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
function rp(l) {
  return Math.min(Math.max(hi.reach * l, hi.reachMin), Math.max(hi.reachMin, hi.reachMax));
}
const Ml = {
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
}, Wf = /* @__PURE__ */ new WeakSet(), Wb = `[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;
function lv(l, o, r = 0.55) {
  return o > 0 ? Math.sign(l) * o * (1 - 1 / (Math.abs(l) * r / o + 1)) : 0;
}
const hn = (l, o, r) => l + (o - l) * r, xt = (l, o = 0, r = 1) => Math.max(o, Math.min(r, l)), il = (l, o, r) => {
  const s = xt((r - l) / (o - l));
  return s * s * (3 - 2 * s);
}, Hi = (l, o, r) => [hn(l[0], o[0], r), hn(l[1], o[1], r), hn(l[2], o[2], r)], Pb = (l) => `rgb(${Math.round(l[0] * 255)} ${Math.round(l[1] * 255)} ${Math.round(l[2] * 255)})`, Ib = (l) => !!l && l !== "transparent" && !/rgba\(.*,\s*0\)$/.test(l) && !/\/\s*0\)$/.test(l);
function Rr(l) {
  for (let o = l; o; o = o.parentElement) {
    const r = getComputedStyle(o).backgroundColor;
    if (Ib(r)) return r;
  }
  return getComputedStyle(document.documentElement).colorScheme.includes("dark") ? "black" : "white";
}
const Ru = 120, iv = ["uDrops[0]", "uDrops[1]", "uDrops[2]", "uDrops[3]"], t2 = `#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`, e2 = `#version 300 es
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
function n2() {
  const l = document.createElement("canvas"), o = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 });
  if (!o) return null;
  const r = (b, S) => {
    const G = o.createShader(b);
    return G ? (o.shaderSource(G, S), o.compileShader(G), G) : null;
  }, s = r(o.VERTEX_SHADER, t2), c = r(o.FRAGMENT_SHADER, e2), d = o.createProgram();
  if (!s || !c || !d) return null;
  if (o.attachShader(d, s), o.attachShader(d, c), o.linkProgram(d), !o.getProgramParameter(d, o.LINK_STATUS)) {
    for (const b of [s, c]) o.getShaderParameter(b, o.COMPILE_STATUS) || console.warn("[liquid-glass] shader failed to compile", o.getShaderInfoLog(b));
    return null;
  }
  o.useProgram(d), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), o.STATIC_DRAW);
  const h = o.getAttribLocation(d, "a");
  o.enableVertexAttribArray(h), o.vertexAttribPointer(h, 2, o.FLOAT, !1, 0, 0);
  const m = () => {
    const b = document.createElement("canvas");
    return { canvas: b, ctx: b.getContext("2d") };
  }, v = (b) => {
    o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_S, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_WRAP_T, o.CLAMP_TO_EDGE), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.LINEAR), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, b ? o.LINEAR_MIPMAP_LINEAR : o.LINEAR);
  }, y = (b) => {
    const S = o.createTexture();
    return o.bindTexture(o.TEXTURE_2D, S), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, 1, 1, 0, o.RGBA, o.UNSIGNED_BYTE, new Uint8Array(4)), v(b), b && o.generateMipmap(o.TEXTURE_2D), S;
  }, x = m(), p = (b, S, G, j) => {
    const T = S.width, X = S.height;
    if (!b.tex || b.w !== T || b.h !== X ? (b.tex && o.deleteTexture(b.tex), b.tex = o.createTexture(), o.bindTexture(o.TEXTURE_2D, b.tex), v(G), o.texStorage2D(o.TEXTURE_2D, G ? Math.floor(Math.log2(Math.max(T, X))) + 1 : 1, o.RGBA8, T, X), b.w = T, b.h = X, j = null) : o.bindTexture(o.TEXTURE_2D, b.tex), j && x.ctx) {
      const Q = Math.min(T, Math.max(x.canvas.width, j.w)), et = Math.min(X, Math.max(x.canvas.height, j.h));
      (x.canvas.width !== Q || x.canvas.height !== et) && (x.canvas.width = Q, x.canvas.height = et), j = { x: Math.min(j.x, T - Q), y: Math.min(j.y, X - et), w: Q, h: et };
      const yt = x.ctx;
      yt.globalCompositeOperation = "copy", yt.imageSmoothingEnabled = !1, yt.drawImage(S, j.x, j.y, j.w, j.h, 0, 0, j.w, j.h), o.texSubImage2D(o.TEXTURE_2D, 0, j.x, X - j.y - j.h, o.RGBA, o.UNSIGNED_BYTE, x.canvas);
    } else
      j = null, o.texSubImage2D(o.TEXTURE_2D, 0, 0, 0, o.RGBA, o.UNSIGNED_BYTE, S);
    return G && o.generateMipmap(o.TEXTURE_2D), j ?? null;
  }, w = m(), C = m();
  if (!w.ctx || !C.ctx) return null;
  const B = 12, D = /* @__PURE__ */ new Map();
  let K = 0;
  const Y = (b, S) => {
    const G = m();
    return G.canvas.width = b, G.canvas.height = S, G;
  }, _ = (b, S, G, j) => {
    const T = `${b}x${S}|${G}x${j}`;
    let X = D.get(T);
    if (!X) {
      if (D.size >= B) {
        let Q = "", et = 1 / 0;
        for (const [it, ht] of D) ht.used < et && ([Q, et] = [it, ht.used]);
        const yt = D.get(Q);
        for (const it of yt ? [yt.back, yt.front] : []) it && (it.canvas.width = it.canvas.height = 0);
        D.delete(Q);
      }
      D.set(T, X = { back: Y(b, S), front: null, used: 0 });
    }
    return G && !X.front && (X.front = Y(G, j)), X.used = ++K, X;
  }, U = { most: 2 }, H = (b, S) => {
    const G = b.refraction;
    if (!G || b.blob?.material || xt(G.blurMix ?? 1) < 1) return 0;
    const j = Math.max(0, G.blur ?? 0) * Math.min(1, Math.max(0.05, b.tune?.frostEdge ?? 1)) * S;
    return j > 0 ? xt(Math.floor(Math.log2(j * 0.8) - 0.5), 0, U.most) : 0;
  }, L = /* @__PURE__ */ new Map(), tt = m();
  if (!tt.ctx) return null;
  const lt = [], ct = /* @__PURE__ */ new Map(), _t = 0.5, Ut = 400, Yt = 2e3;
  let I = !1, $ = !1;
  const wt = { back: y(!0), front: y(!1) };
  o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, wt.front), o.activeTexture(o.TEXTURE0);
  const ft = 120;
  o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL, !0), o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), o.uniform1i(o.getUniformLocation(d, "uBack"), 0), o.uniform1i(o.getUniformLocation(d, "uFront"), 1), o.uniform1i(o.getUniformLocation(d, "uAround"), 2);
  const V = { area: 15e4, sigma: 5, texel: 2.5, most: 3 };
  o.uniform1i(o.getUniformLocation(d, "uFrostPic"), 3);
  const J = o.getUniformLocation(d, "uFrostPass");
  let at = 0;
  const vt = { tex: null, fbo: null, w: 0, h: 0, broken: !1 }, Zt = (b, S) => {
    if (vt.broken) return !1;
    if (vt.tex && vt.w >= b && vt.h >= S) return !0;
    const G = Math.max(vt.w, b), j = Math.max(vt.h, S);
    return vt.tex && o.deleteTexture(vt.tex), vt.tex = o.createTexture(), o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, vt.tex), v(!1), o.texStorage2D(o.TEXTURE_2D, 1, o.RGBA8, G, j), vt.fbo ??= o.createFramebuffer(), o.bindFramebuffer(o.FRAMEBUFFER, vt.fbo), o.framebufferTexture2D(o.FRAMEBUFFER, o.COLOR_ATTACHMENT0, o.TEXTURE_2D, vt.tex, 0), vt.broken = o.checkFramebufferStatus(o.FRAMEBUFFER) !== o.FRAMEBUFFER_COMPLETE, o.bindFramebuffer(o.FRAMEBUFFER, null), vt.w = G, vt.h = j, !vt.broken;
  }, re = /* @__PURE__ */ new Map(), gt = (b) => (re.has(b) || re.set(b, o.getUniformLocation(d, b)), re.get(b) ?? null), pt = [], E = [], Z = [], A = (b, S, G, j, T) => {
    E.push(b), Z.push(G === void 0 ? 1 : j === void 0 ? 2 : T === void 0 ? 3 : 4), pt.push(S, G ?? 0, j ?? 0, T ?? 0);
  }, dt = /* @__PURE__ */ new Map(), Et = () => {
    for (let b = 0; b < E.length; b++) {
      const S = b * 4, G = pt[S], j = pt[S + 1], T = pt[S + 2], X = pt[S + 3];
      let Q = dt.get(E[b]);
      if (Q && Q[0] === G && Q[1] === j && Q[2] === T && Q[3] === X) continue;
      Q ? [Q[0], Q[1], Q[2], Q[3]] = [G, j, T, X] : dt.set(E[b], Q = [G, j, T, X]);
      const et = gt(E[b]);
      Z[b] === 1 ? o.uniform1f(et, G) : Z[b] === 2 ? o.uniform2f(et, G, j) : Z[b] === 3 ? o.uniform3f(et, G, j, T) : o.uniform4f(et, G, j, T, X);
    }
  }, Tt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new Set(), ut = window.matchMedia("(prefers-reduced-motion: reduce)");
  let Rt = !1;
  const Ue = document.createElement("canvas");
  Ue.width = Ue.height = 1;
  const st = Ue.getContext("2d", { willReadFrequently: !0 }), Mn = /^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i, Re = /* @__PURE__ */ new Map(), Ae = (b) => {
    if (!st) return [1, 1, 1, 1];
    const S = Mn.test(b) && !/currentcolor/i.test(b), G = S ? Re.get(b) : void 0;
    if (G) return [G[0], G[1], G[2], G[3]];
    const j = document.createElement("span");
    j.style.color = b, document.body.appendChild(j);
    const T = getComputedStyle(j).color;
    j.remove(), st.clearRect(0, 0, 1, 1), st.fillStyle = T, st.fillRect(0, 0, 1, 1);
    const [X, Q, et, yt] = st.getImageData(0, 0, 1, 1).data;
    return S && (Re.size > 400 && Re.clear(), Re.set(b, [X / 255, Q / 255, et / 255, yt / 255])), [X / 255, Q / 255, et / 255, yt / 255];
  }, Ot = { x: 0, y: 0, active: !1, moved: !1, mix: 0 }, It = { x: 0, y: 0, over: null, id: -1 }, de = /* @__PURE__ */ new Map();
  let ie = !1;
  const Ke = (b) => b.canvas.parentElement, Tn = (b) => !!b.blob && Math.abs(It.x - (b.sx - b.bodyX + b.blob.x)) <= b.blob.hx && Math.abs(It.y - (b.sy + b.blob.y)) <= b.blob.hy, be = (b, S) => {
    if ((Math.abs(It.x - S.sx) > S.hx || Math.abs(It.y - S.sy) > S.hy) && !Tn(S)) return !1;
    if (S.free) return !0;
    const G = Ke(b);
    return !!G && It.over instanceof Node && G.contains(It.over) && !G.matches(':disabled, [data-disabled], [aria-disabled="true"]');
  }, ce = (b) => {
    const S = Ke(b);
    for (const [G, j] of de) {
      const T = Ke(G);
      if (G !== b && !j.free && G.visible && S && T && T !== S && S.contains(T) && be(G, j)) return !1;
    }
    return !0;
  }, Ge = (b, S, G) => {
    const j = de.get(b);
    if (!j) return !1;
    const T = j.press || j.key, X = T ? El.press : 0;
    if (G) {
      const Q = j.glow.x !== X;
      return j.glow.x = X, j.glow.v = 0, Q;
    }
    return Hn(j.glow, X, T ? { omega: 2 * Math.PI / Math.max(El.rise, 0.01), zeta: xt(1 - El.riseBounce, 0.05, 1) } : { omega: 2 * Math.PI / Math.max(El.fade, 0.01), zeta: 1 }, S);
  }, Me = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])", Fe = /* @__PURE__ */ new Map(), $e = (b) => {
    if (b <= 0) return zu;
    if (b >= 1) return vd;
    const S = { ...zu };
    for (const G of Object.keys(S)) S[G] = hn(zu[G], vd[G], b);
    return S;
  }, mn = (b, S, G, j, T, X = !1) => {
    const Q = Ke(b);
    if (!Q) return null;
    let et = Fe.get(b);
    et || Fe.set(b, et = { glow: { x: 0, v: 0 }, spread: { x: 0, v: 0 }, x: 0, y: 0, hold: 0, level: 0, small: 0, height: 0, by: -1, key: !1, choice: !1, halo: !1 });
    const yt = Q.getBoundingClientRect();
    et.glow.x < 0.08 && (et.spread.x = et.spread.v = 0), et.x = S === void 0 ? 0 : xt(S - (yt.left + yt.width / 2), -yt.width / 2, yt.width / 2), et.y = G === void 0 ? 0 : xt(G - (yt.top + yt.height / 2), -yt.height / 2, yt.height / 2), et.choice = !!j, et.halo = X, et.height = (j ?? T ?? Q).offsetHeight, et.small = j ? 0 : 1 - il(2, 2.4, (T ?? Q).offsetWidth / Math.max(et.height, 1));
    const it = $e(et.small);
    return et.level = Math.min(Math.max(et.glow.x, 0) + (j ? it.select : 1), it.stack), et.hold = it.hold, we(), et;
  }, Pt = (b, S, G) => {
    const j = Fe.get(b);
    if (!j) return !1;
    if (G) {
      const it = j.glow.x !== 0;
      return j.glow.x = j.glow.v = j.spread.x = j.spread.v = j.hold = 0, it;
    }
    const T = j.by !== -1 || j.key || j.hold > 0, X = j.hold > 0;
    j.hold = Math.max(0, j.hold - S);
    const Q = $e(j.small), et = Hn(j.glow, T ? j.level : 0, { omega: T ? Q.riseSpeed : Q.fadeSpeed, zeta: 1 }, S), yt = Hn(j.spread, T || j.glow.x > 4e-3 ? 1 : 0, { omega: Q.spreadSpeed, zeta: 1 }, S);
    return X || et || yt && j.glow.x > 4e-3;
  }, Je = (b) => {
    const S = Fe.get(b);
    if (!S || S.glow.x <= 4e-3) return;
    const G = $e(S.small), j = Math.max(0.5, b.grow ?? 1), T = xt(S.spread.x), X = S.choice ? G.selectReach + G.selectSpread * T : G.reach + G.spread * T;
    return { x: S.x / j, y: S.y / j, r: S.height * X, amount: Math.max(0, S.glow.x) * G.amount, blob: 1, halo: S.halo ? { around: "body", amount: G.halo } : void 0 };
  }, on = /* @__PURE__ */ new Map(), Kn = (b) => {
    let S = on.get(b);
    return S || on.set(b, S = { x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, by: null, driftX: 0, driftY: 0, own: null, moved: "", scaled: "" }), S;
  }, bn = (b, S) => {
    const G = b.getBoundingClientRect();
    return { x: G.left + G.width / 2 - S.x.x, y: G.top + G.height / 2 - S.y.x };
  }, In = (b, S) => {
    S.by = null, b.held = !1;
  }, oa = (b, S, G) => {
    const j = on.get(b);
    if (!j && b.grow === void 0) return !1;
    const T = Ke(b);
    if (!T) return !1;
    const X = j ?? Kn(b);
    X.by && b.pull !== !0 && In(b, X);
    let Q = 1, et = 1, yt = !1;
    if (G)
      X.x.x = X.x.v = X.y.x = X.y.v = X.driftX = X.driftY = 0;
    else if (X.by || X.x.x !== 0 || X.y.x !== 0 || X.x.v !== 0 || X.y.v !== 0 || X.driftX !== 0 || X.driftY !== 0) {
      const cn = Math.max(T.offsetWidth, 1), Xe = Math.max(T.offsetHeight, 1), fn = Math.max(cn, Xe), vn = fn <= _n.smallUntil;
      let ve = 0, mt = 0;
      const ot = X.by;
      if (ot) {
        const Xt = bn(T, X), fe = vn ? ot.nowX - ot.x - (Xt.x - ot.cx) : ot.nowX - xt(ot.nowX, Xt.x - cn / 2, Xt.x + cn / 2), Qt = vn ? ot.nowY - ot.y - (Xt.y - ot.cy) : ot.nowY - xt(ot.nowY, Xt.y - Xe / 2, Xt.y + Xe / 2), he = vn ? _n.smallReach + _n.smallReachPerPx * fn : Math.min(_n.reachMax, _n.reach + _n.reachPerPx * fn);
        ve = lv(fe, he, _n.resistance), mt = lv(Qt, he, _n.resistance), S > 0 && (X.driftX += ((Xt.x - ot.lastX) / S - X.driftX) * Math.min(1, S * _n.driftIn), X.driftY += ((Xt.y - ot.lastY) / S - X.driftY) * Math.min(1, S * _n.driftIn)), ot.lastX = Xt.x, ot.lastY = Xt.y;
      } else
        X.driftX = Math.abs(X.driftX) < 1 ? 0 : X.driftX * Math.exp(-S * _n.driftOut), X.driftY = Math.abs(X.driftY) < 1 ? 0 : X.driftY * Math.exp(-S * _n.driftOut);
      const rt = ot ? { omega: 2 * Math.PI / (_n.follow + _n.followPerPx * ot.size), zeta: 1 } : { omega: 2 * Math.PI / _n.release, zeta: 1 - _n.releaseBounce }, $t = Hn(X.x, ve, rt, S), ue = Hn(X.y, mt, rt, S), ge = vn ? _n.smallStretchMax : _n.stretchMax, At = (Xt, fe, Qt) => Math.min(ge, _n.stretch * Math.abs(Xt.x) / fe + _n.stretchPerSpeed * Math.abs(Xt.v) + _n.stretchPerDrift * Math.abs(Qt)), le = At(X.x, cn, X.driftX), ee = At(X.y, Xe, X.driftY);
      Q = (1 + le) / Math.sqrt(1 + ee), et = (1 + ee) / Math.sqrt(1 + le), yt = !!ot || $t || ue || X.driftX !== 0 || X.driftY !== 0;
    }
    const it = Math.abs(X.x.x) > 0.01 || Math.abs(X.y.x) > 0.01, ht = `${X.x.x.toFixed(3)}px`, Lt = `${X.y.x.toFixed(3)}px`, zt = it ? X.own ? `calc(${X.own[0]} + ${ht}) calc(${X.own[1] ?? "0px"} + ${Lt})` : `${ht} ${Lt}` : "", Ft = b.grow ?? 1, Wt = Math.abs(Q - 1) < 1e-4 && Math.abs(et - 1) < 1e-4, Pe = Wt ? Ft === 1 ? "" : Ft.toFixed(4) : `${(Ft * Q).toFixed(5)} ${(Ft * et).toFixed(5)}`;
    (zt !== X.moved || Pe !== X.scaled) && (yt = !0), zt !== X.moved && (T.style.translate = X.moved = zt), Pe !== X.scaled && (T.style.scale = X.scaled = Pe);
    const jt = b.pulled ?? (b.pulled = { x: 0, y: 0, sx: 1, sy: 1 });
    return jt.x = it ? X.x.x : 0, jt.y = it ? X.y.x : 0, jt.sx = Wt ? 1 : Q, jt.sy = Wt ? 1 : et, yt;
  }, nt = (b) => {
    const S = Ot.x - b.screenX, G = Ot.y - b.screenY, j = Math.hypot(S, G), T = b.cursorLight ? Ot.mix : 0;
    return { aim: T > 0 && j > 0.5 ? Math.round(Math.atan2(G, S) * (360 / Math.PI)) * Math.PI / 360 : -Math.PI / 2, mix: T };
  }, Nt = (b, S) => {
    const G = S.pointerLight !== !1 ? xt(b.glow.x) : 0;
    if (G <= 0) return null;
    const j = 0.2126 * S.surface[0] + 0.7152 * S.surface[1] + 0.0722 * S.surface[2], T = b.onBlob && b.blob ? Math.max(b.blob.hx, b.blob.hy) : Math.max(S.hx, S.hy), X = xt(El.size * 2 * T, El.sizeMin, Math.max(El.sizeMin, El.sizeMax));
    return [b.x, b.y, X, G * xt(hn(El.strengthDark, El.strength, il(0.25, 0.6, j)))];
  }, Bt = 4, oe = Array.from(
    { length: Bt },
    (b, S) => ["uNear", "uNearShape", "uNearTint", "uNearLine", "uNearLook", "uNearShade", "uNearMirror", "uNearGlow", "uNearLight"].map((G) => `${G}[${S}]`)
  ), ae = Array.from({ length: Bt }, (b, S) => `uNearPair[${S}]`), xe = oe[0].length * 4 + 2, Gt = (b) => b.refraction ? b.strength * Math.max(0, b.tune?.mirror ?? 1) * xt((1 - b.refraction.frost) / 0.4) : 0, Vt = (b) => {
    const S = b.reflection ? xt(b.reflection.height * Ye.reach, Ye.reachMin, Math.max(Ye.reachMin, Ye.reachMax)) : 0;
    return { deep: Math.max(0.01, Ye.depth) * Math.max(1, Math.min(b.hx, b.hy, S || 1 / 0)), reach: Gt(b) > 0 && b.reflection ? S : 0, soft: Math.max(0, Ye.soft) * S };
  }, Kt = /* @__PURE__ */ new Map();
  let qe = /* @__PURE__ */ new Set(), Ve = !1;
  const tn = (b, S) => {
    const G = Ke(b);
    if (!G || !S || S.width < 2 || S.height < 2) return null;
    const j = S.scale && S.scale > 0 ? S.scale : 1, T = Math.max(0, Math.min(S.radius, S.hx - 0.5, S.hy - 0.5)), X = S.refraction ? (S.band ?? 0) * S.unit : 0;
    return {
      v: b,
      m: S,
      host: G,
      g: j,
      sx: S.screenX,
      sy: S.screenY,
      x: S.screenX + S.bodyX * j,
      y: S.screenY,
      hx: Math.max(S.hx, 0.5 * S.unit) * j,
      hy: Math.max(S.hy, 0.5 * S.unit) * j,
      r: T * j,
      fr: Math.min(Math.max(T, X), Math.max(0, Math.min(S.hx, S.hy) - 0.5)) * j,
      rest: Ru * S.unit * j,
      du: S.unit * j
    };
  }, xn = (b, S, G, j, T) => {
    const X = 1 / b.du, Q = S.m, et = Q.refraction, yt = Q.border ? Math.max(0, Q.borderWidth ?? 1) : 0, it = Q.border ?? Q.color;
    T.push((S.x - b.sx) * X, (S.y - b.sy) * X, S.hx * X, S.hy * X), T.push(S.r * X, S.fr * X, Math.max(G * X, 1e-3), Math.max(Q.bevel, 2) * S.du * X), T.push(Q.color[0], Q.color[1], Q.color[2], et ? xt(et.frost) : 0), T.push(it[0], it[1], it[2], yt > 0 ? xt(Q.borderAlpha ?? 1) : 0), T.push((et?.refract ?? 0) * S.du * X, et ? 1 : 0, yt * S.g * X, nt(Q).aim), T.push(Q.shadow * Q.strength, Q.shadowSoftness * S.du * X, Q.shadowOffset * S.du * X, S.du * X);
    const ht = Vt(Q), Lt = Gt(b.m);
    T.push(ht.deep * S.g * X, ht.reach * S.g * X, ht.soft * S.g * X, Lt > 0 ? Gt(Q) / Lt : 0);
    const zt = Q.glow ?? Je(S.v);
    zt ? T.push((S.sx + zt.x * S.g - b.sx) * X, (S.sy + zt.y * S.g - b.sy) * X, zt.r * S.g * X, Math.max(0, zt.amount)) : T.push(0, 0, 1, 0);
    const Ft = de.get(S.v), Wt = Ft ? Nt(Ft, Q) : null;
    Wt ? T.push((S.sx + Wt[0] * S.g - b.sx) * X, (S.sy + Wt[1] * S.g - b.sy) * X, Wt[2] * S.g * X, Wt[3]) : T.push(0, 0, 1, 0), T.push(b.host.compareDocumentPosition(S.host) & Node.DOCUMENT_POSITION_FOLLOWING ? 1 : 0, j);
  }, qt = (b) => {
    const S = [], G = /* @__PURE__ */ new Set();
    for (const Q of Ht) {
      if (Q.button !== !0 || !Q.visible) continue;
      G.add(Q);
      let et = b.get(Q);
      et === void 0 && b.set(Q, et = Q.lens(!1));
      const yt = tn(Q, et);
      yt && S.push(yt);
    }
    qe = G;
    const j = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set(), X = /* @__PURE__ */ new Set();
    for (const Q of S) {
      const et = [];
      for (const zt of S) {
        if (zt === Q || Q.host.contains(zt.host) || zt.host.contains(Q.host)) continue;
        const Ft = rp(Math.min(Q.rest, zt.rest));
        if (Ft <= 0) continue;
        const Wt = Math.max(Math.abs(zt.x - Q.x) - Q.hx - zt.hx, Math.abs(zt.y - Q.y) - Q.hy - zt.hy), Pe = Ft * (1 - il(0.5, 1, Wt / Ft));
        Pe > 0.05 && et.push({ b: zt, gap: Wt, k: Pe, join: (1 - il(Ft / 4, Ft / 2, Wt)) * xt(hi.light) });
      }
      et.sort((zt, Ft) => zt.gap - Ft.gap);
      const yt = [], it = [];
      for (const { b: zt, k: Ft, join: Wt } of et.slice(0, Bt))
        xn(Q, zt, Ft, Wt, yt), it.push(zt.host);
      const ht = Kt.get(Q.v);
      ((ht?.length ?? 0) !== yt.length || yt.some((zt, Ft) => zt !== ht[Ft])) && j.add(Q.v), yt.length ? (Kt.set(Q.v, yt), X.add(Q.v)) : Kt.delete(Q.v);
      const Lt = Q.v.near ?? [];
      (Lt.length !== it.length || it.some((zt) => !Lt.includes(zt))) && (Q.v.near = it.length ? it : void 0, T.add(Q.v));
    }
    for (const Q of [...Kt.keys()])
      X.has(Q) || (Kt.delete(Q), j.add(Q));
    return { changed: j, regrouped: T };
  }, An = { grain: 32, most: 0.85 }, un = (b, S, G, j, T, X) => {
    const Q = S.refraction;
    if (!Q?.part || X || (Q.blur ?? 0) > 0 || (Q.radial ?? 0) > 0 || Q.bezel && Q.bezel.depth > 0 || Q.magnify <= -1 || S.blob || S.droplet && S.droplet.r > 0 || S.droplets?.length || b.button === !0 && hi.on && Kt.get(b)?.length) return null;
    const et = S.unit, yt = Q.magnify >= 0 ? 1 : 1 / (1 + Q.magnify), it = Math.max(S.hx, et / 2) + 2, ht = Math.max(S.hy, et / 2) + 2, Lt = Math.abs(Q.refract) * (1 + 0.35 * Math.abs(Q.dispersion)) * et, zt = Math.max(Q.blurCenter, Q.blurEdge) + Math.log2(Math.max(et * G / 2.27, 1e-3)), Ft = 2 ** (Math.ceil(Math.max(zt, 0)) + 2) + 4, Wt = (fn, vn, ve) => {
      const mt = Math.max(0, Math.floor(xt(fn * G, 0, ve) - Ft)), ot = Math.min(ve, Math.ceil(xt(vn * G, 0, ve) + Ft)), rt = Math.min(ve, Math.ceil((ot - mt) / An.grain) * An.grain);
      return [Math.max(0, Math.min(mt, ve - rt)), rt];
    }, [Pe, jt] = Wt(S.cx + Math.min(0, yt * (S.bodyX - it)) - Lt, S.cx + Math.max(0, yt * (S.bodyX + it)) + Lt, j), [cn, Xe] = Wt(S.cy - yt * ht - Lt, S.cy + yt * ht + Lt, T);
    return jt * Xe < An.most * j * T ? { x: Pe, y: cn, w: jt, h: Xe } : null;
  }, en = (b, S) => !b || !!S && b.x <= S.x && b.y <= S.y && b.x + b.w >= S.x + S.w && b.y + b.h >= S.y + S.h, sn = { pad: 3, most: 0.85 }, We = (b, S, G, j, T, X) => {
    if (T || X || b.blob || b.droplet && b.droplet.r > 0 || b.droplets?.length) return null;
    const Q = b.unit, et = Math.max(b.hx / Q, 0.5), yt = Math.max(b.hy / Q, 0.5);
    let it = et, ht = yt, Lt = yt;
    if (b.shadow * b.strength > 0) {
      const fn = b.shadowSoftness, vn = b.shadowOffset;
      if (!(fn > 0) || !Number.isFinite(vn)) return null;
      it = et + 1.5 * fn, ht = yt + Math.max(0, fn - vn, 1.5 * fn - 1.6 * vn), Lt = yt + Math.max(0, fn + vn, 1.5 * fn + 1.6 * vn);
    }
    const zt = Q * S, Ft = (b.cx + b.bodyX) / Q, Wt = b.cy / Q, Pe = Math.max(0, Math.floor((Ft - it) * zt) - sn.pad), jt = Math.min(G, Math.ceil((Ft + it) * zt) + sn.pad), cn = Math.max(0, Math.floor((Wt - ht) * zt) - sn.pad), Xe = Math.min(j, Math.ceil((Wt + Lt) * zt) + sn.pad);
    return jt > Pe && Xe > cn && (jt - Pe) * (Xe - cn) < sn.most * G * j ? { x: Pe, y: cn, w: jt - Pe, h: Xe - cn } : null;
  }, gn = (b, S, G, j) => {
    const T = j !== void 0 ? j : b.lens(S);
    let X = Tt.get(b);
    if (X || Tt.set(b, X = { sent: [], box: "" }), !T || T.width < 2 || T.height < 2) {
      b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height), X.sent.length = 0;
      return;
    }
    const Q = `${T.left}|${T.top}|${T.width}|${T.height}`;
    if (Q !== X.box) {
      X.box = Q;
      const bt = b.canvas.style;
      bt.left = `${T.left}px`, bt.top = `${T.top}px`, bt.width = `${T.width}px`, bt.height = `${T.height}px`;
    }
    const et = Math.min(window.devicePixelRatio || 1, 2), yt = Math.max(2, Math.round(T.width * et)), it = Math.max(2, Math.round(T.height * et));
    (b.canvas.width !== yt || b.canvas.height !== it) && (b.canvas.width = yt, b.canvas.height = it, X.sent.length = 0);
    const ht = T.unit, Lt = T.refraction;
    let zt = !0, Ft, Wt;
    const Pe = !!Lt && Lt.paint.length > 1, jt = H(T, et), cn = Lt?.part ? un(b, T, et, yt, it, jt) : null;
    if (Lt) {
      Ft = L.get(b), Ft || L.set(b, Ft = { back: { tex: null, w: 0, h: 0 }, front: { tex: null, w: 0, h: 0 }, w: 0, h: 0, skip: 0, at: 0, held: null });
      const bt = performance.now(), Qe = Ft.w === yt && Ft.h === it && Ft.skip === jt, Oe = en(Ft.held, cn);
      if (zt = !G && Qe && Oe && bt - Ft.at < ft, !zt) {
        const Ne = jt ? Math.max(2, Math.ceil(yt / 2 ** jt)) : yt, Xn = jt ? Math.max(2, Math.ceil(it / 2 ** jt)) : it, je = _(Ne, Xn, Pe ? yt : 0, Pe ? it : 0);
        je.back.ctx.setTransform(1, 0, 0, 1, 0, 0), je.back.ctx.clearRect(0, 0, Ne, Xn), jt ? je.back.ctx.setTransform(Ne / T.width, 0, 0, Xn / T.height, 0, 0) : je.back.ctx.setTransform(et, 0, 0, et, 0, 0), Pe && je.front && (je.front.ctx.setTransform(1, 0, 0, 1, 0, 0), je.front.ctx.clearRect(0, 0, yt, it), je.front.ctx.setTransform(et, 0, 0, et, 0, 0)), zt = Lt.paint(je.back.ctx, (je.front ?? C).ctx) === !1 && Qe && Oe, zt || (Wt = je, Ft.w = yt, Ft.h = it, Ft.skip = jt, Ft.at = bt);
      }
    }
    pt.length = E.length = Z.length = 0;
    const Xe = Lt ? xt((1 - Lt.frost) / 0.4) : 0, fn = T.strength * Math.max(0, T.tune?.mirror ?? 1) * Xe, vn = fn > 1e-3 ? T.reflection : void 0;
    if (S && T.reflection && !vn) {
      const bt = ct.get(b);
      bt && (bt.due = !0);
    }
    let ve;
    if (vn) {
      let bt = ct.get(b);
      bt || ct.set(b, bt = { pic: { tex: null, w: 0, h: 0 }, w: 0, h: 0, at: 0, left: 0, top: 0, reach: 0, due: !0, timer: 0, busy: !1 });
      const Qe = bt, Oe = xt(vn.height * Ye.reach, Ye.reachMin, Math.max(Ye.reachMin, Ye.reachMax)), Ne = Math.max(2, Math.ceil((T.width + 2 * Oe) * _t)), Xn = Math.max(2, Math.ceil((T.height + 2 * Oe) * _t)), je = performance.now();
      if ((S || vn.live && G || bt.w !== Ne || bt.h !== Xn || bt.reach !== Oe) && (bt.due = !0), bt.due && bt.w && I && !vn.live && je - bt.at < Yt)
        bt.busy = !0;
      else if (bt.due && bt.w && je - bt.at < Ut)
        bt.timer || (bt.timer = window.setTimeout(
          () => {
            Qe.timer = 0, ct.get(b) === Qe && (b.repaint = !0, we());
          },
          Ut - (je - bt.at)
        ));
      else if (bt.due) {
        bt.due = !1, (tt.canvas.width !== Ne || tt.canvas.height !== Xn) && (tt.canvas.width = Ne, tt.canvas.height = Xn);
        const Yn = tt.ctx;
        Yn.setTransform(1, 0, 0, 1, 0, 0), Yn.clearRect(0, 0, Ne, Xn), Yn.setTransform(_t, 0, 0, _t, Oe * _t, Oe * _t), vn.paint(Yn, Oe), ve = bt, bt.w = Ne, bt.h = Xn, bt.at = je, bt.left = T.left, bt.top = T.top, bt.reach = Oe, lt.push(bt), zt = !1;
      }
      A("uAroundBox", (bt.left - T.left - bt.reach) / ht, (bt.top - T.top - bt.reach) / ht, bt.w / _t / ht, bt.h / _t / ht), A("uAroundScale", _t * ht), A("uReach", Oe / ht);
    } else
      A("uAroundBox", 0, 0, 1, 1), A("uAroundScale", 1), A("uReach", 0);
    A("uTextured", Lt ? 1 : 0), A("uRefract", Lt?.refract ?? 0), A("uMag", Lt?.magnify ?? 0), A("uDisp", Lt?.dispersion ?? 0), A("uBlurCenter", Lt?.blurCenter ?? 0), A("uBlurEdge", Lt?.blurEdge ?? 0), A("uBlurShift", Math.log2(Math.max(ht * et / 2.27, 1e-3))), A("uFrost", Lt?.frost ?? 0), A("uBackSkip", jt), A("uFrostBlur", Math.max(0, Lt?.blur ?? 0) / ht), A("uFrostMix", xt(Lt?.blurMix ?? 1));
    const mt = Math.max(0, Lt?.radial ?? 0);
    A("uRadial", mt * window.innerWidth / ht, mt * window.innerHeight / ht);
    const ot = Lt?.bezel && Lt.bezel.depth > 0 ? Lt.bezel : void 0;
    A("uBezel", ot ? ot.depth / ht : 0, ot ? ot.bend / ht : 0, ot ? xt(ot.zoom ?? 1, 0.25, 8) : 1, ot ? Math.max(0, ot.split ?? 0) : 0), A("uBezelShine", ot ? xt(ot.shine ?? 0) : 0), A("uCssPx", 1 / ht), A("uSize", yt, it), A("uUnit", ht * et), A("uDevicePx", 1 / (ht * et)), A("uCenter", T.cx / ht, T.cy / ht), A("uHalf", Math.max(T.hx / ht, 0.5), Math.max(T.hy / ht, 0.5));
    const rt = Math.max(0, Math.min(T.radius, T.hx - 0.5, T.hy - 0.5) / ht);
    A("uRadius", rt);
    const $t = Lt ? ot ? ot.depth / ht : T.band ?? 0 : 0;
    A("uBand", $t);
    const ue = (bt) => Math.min(Math.max(bt, $t), Math.max(0, (Math.min(T.hx, T.hy) - 0.5) / ht));
    A("uFieldRadius", ue(rt));
    const [ge, At, le, ee] = T.corners ? T.corners.map((bt) => Math.max(0, Math.min(bt, T.hx - 0.5, T.hy - 0.5) / ht)) : [rt, rt, rt, rt];
    A("uCorners", ge, At, le, ee), A("uFieldCorners", ue(ge), ue(At), ue(le), ue(ee)), A("uBodyX", T.bodyX / ht), A("uDrop", (T.droplet?.x ?? 0) / ht, (T.droplet?.r ?? 0) / ht, (T.droplet?.k ?? 0) / ht);
    const Xt = T.droplets, fe = Xt ? Math.min(iv.length, Xt.length) : 0;
    A("uDropCount", fe);
    for (let bt = 0; bt < fe; bt++) A(iv[bt], Xt[bt].x / ht, Xt[bt].y / ht, Xt[bt].r / ht, Xt[bt].k / ht);
    const Qt = T.blob;
    A("uBlob", (Qt?.x ?? 0) / ht, (Qt?.y ?? 0) / ht, (Qt?.hx ?? 0) / ht, (Qt?.hy ?? 0) / ht), A("uBlobShape", (Qt?.r ?? 0) / ht, (Qt?.k ?? 0) / ht), A("uBlobNeck", (Qt?.neck?.x ?? 0) / ht, (Qt?.neck?.w ?? 0) / ht), A("uBlobFade", Qt?.fade?.amount ?? 0, Qt?.fade?.reach ?? 0.5);
    const he = Qt?.material;
    A("uBlobMat", xt(he?.frost ?? 0), Math.max(0, he?.blur ?? 0) / ht, Math.max(0.05, he?.bendCurve ?? 1.6), 0.35 * Math.max(0.05, he?.bendDepth ?? 1)), A("uBlobLine", Math.max(0, he?.borderWidth ?? 0) / ht, xt(he?.borderAlpha ?? 0), he ? 1 : 0, xt(he?.borderShade ?? 1));
    const ne = he?.color ?? T.color;
    A("uBlobLook", ne[0], ne[1], ne[2], Math.max(0, he?.saturation ?? T.tune?.saturation ?? 1)), A("uBevel", Math.max(T.bevel, 2));
    const me = T.tune ?? {};
    A("uRim", 0.55 * T.strength * (me.rim ?? 1)), A("uCaustic", 0.08 * T.strength * (me.caustic ?? 1)), A("uInner", 0.1 * T.strength * (me.inner ?? 1)), A("uTopRefl", 0.3 * T.strength * (me.reflection ?? 1)), A("uTopBase", 0.02 * T.strength * (me.reflection ?? 1)), A("uRimWidth", Math.max(0.05, me.rimWidth ?? 1)), A("uFresnel", 0.02 * (me.fresnel ?? 1));
    const Se = T.reflection ? xt(T.reflection.height * Ye.reach, Ye.reachMin, Math.max(Ye.reachMin, Ye.reachMax)) : 0, jn = Math.max(0.01, Ye.depth) * Math.max(1, Math.min(T.hx, T.hy, Se || 1 / 0)) / ht;
    A("uMirror", xt(Ye.line) * fn, Ye.band * fn, jn, xt(Ye.dim)), A("uSoft", Math.max(0, Ye.soft) * Se / ht);
    const Nn = Math.max(Ye.near + Ye.mid + Ye.far, 1e-3);
    A("uSeen", Ye.near / Nn, Ye.mid / Nn, Ye.far / Nn, Math.max(0, Ye.gain)), A("uBounce", Math.max(0, Ye.bounce), xt(Ye.tint) * Xe), A("uFall", Math.max(0.05, Ye.fall)), A("uUnder", Math.max(0, Ye.under), Math.max(Ye.under + 1e-3, Ye.underFull)), A("uBendCurve", Math.max(0.05, me.bendCurve ?? 1.6)), A("uEdgeBand", 0.35 * Math.max(0.05, me.bendDepth ?? 1)), A("uSaturation", Math.max(0, me.saturation ?? 1)), A("uFrostEdge", Math.max(0.05, me.frostEdge ?? 1)), A("uShadow", T.shadow * T.strength), A("uShadowSoft", T.shadowSoftness), A("uShadowOffset", T.shadowOffset), A("uShadowFlush", T.shadowFlush ? 1 : 0), A("uSurface", ...T.surface), A("uColor", ...T.color), A("uEdgeClear", T.edgeClear), A("uBorder", ...T.border ?? T.color);
    const ta = T.outline && T.outline.alpha > 0 ? Math.max(0, T.outline.width) : 0;
    A("uBorderWidth", T.border ? (Math.max(0, T.borderWidth ?? 1) + ta) / ht : 0), A("uOutline", ...T.outline?.color ?? T.color, ta ? xt(T.outline.alpha) : 0), A("uOutlineWidth", ta / ht), A("uBorderAlpha", xt(T.borderAlpha ?? 1));
    const { aim: pa, mix: ra } = nt(T);
    A("uLightDir", Math.cos(pa), Math.sin(pa)), A("uLightMix", ra);
    const Un = T.glow ?? Je(b);
    A("uGlow", (Un?.x ?? 0) / ht, (Un?.y ?? 0) / ht, (Un?.r ?? 0) / ht, Math.max(0, Un?.amount ?? 0)), A("uGlowHalo", Un?.halo ? Un.halo.around === "blob" && Qt ? 2 : 1 : 0, xt(Un?.halo?.amount ?? 0)), A("uGlowBlob", xt(Un?.blob ?? 1));
    let Te = de.get(b);
    const ea = T.lightOf && T.lightOf !== b ? de.get(T.lightOf) : void 0;
    if (ea)
      Te = { ...ea, x: ea.x + ea.sx - ea.bodyX - T.screenX, y: ea.y + ea.sy - T.screenY };
    else if (T.pointerLight !== !1) {
      if (!Te) {
        const Qe = Ke(b);
        Te = { glow: { x: 0, v: 0 }, x: 0, y: 0, press: !1, key: !1, free: !!Qe && getComputedStyle(Qe).pointerEvents === "none", sx: 0, sy: 0, hx: 0, hy: 0, bodyX: 0, blob: null, onBlob: !1 }, de.set(b, Te);
      }
      Te.sx = T.screenX + T.bodyX, Te.sy = T.screenY, Te.hx = T.hx, Te.hy = T.hy, Te.bodyX = T.bodyX, Te.blob = Qt ? { x: Qt.x, y: Qt.y, hx: Qt.hx, hy: Qt.hy } : null;
      const bt = Te.press || It.id !== -1 && be(b, Te) && ce(b);
      bt !== Te.press && (ie = !0, bt && (Te.x = It.x - T.screenX, Te.y = It.y - T.screenY, Te.onBlob = Tn(Te) && (Math.abs(It.x - Te.sx) > Te.hx || Math.abs(It.y - Te.sy) > Te.hy))), Te.press = bt;
    }
    const Jn = Te ? Nt(Te, T) : null;
    Jn ? A("uLight", Jn[0] / ht, Jn[1] / ht, Jn[2] / ht, Jn[3]) : A("uLight", 0, 0, 1, 0);
    const ya = b.button === !0 && hi.on ? Kt.get(b) : void 0, Wn = ya ? Math.min(Bt, ya.length / xe) : 0;
    A("uNearCount", Wn), Wn && A("uNearFade", Math.max(0.01, hi.lightFade));
    for (let bt = 0; bt < Wn; bt++) {
      const Qe = oe[bt];
      for (let Oe = 0; Oe < Qe.length; Oe++) {
        const Ne = bt * xe + Oe * 4;
        A(Qe[Oe], ya[Ne], ya[Ne + 1], ya[Ne + 2], ya[Ne + 3]);
      }
      A(ae[bt], ya[bt * xe + xe - 2], ya[bt * xe + xe - 1]);
    }
    if (zt && X.sent.length === pt.length && pt.every((bt, Qe) => bt === X.sent[Qe])) return;
    X.sent = pt.slice(), (l.width < yt || l.height < it) && (l.width = Math.max(l.width, yt), l.height = Math.max(l.height, it)), o.viewport(0, 0, yt, it), o.activeTexture(o.TEXTURE0), Ft && Wt ? Ft.held = p(Ft.back, Wt.back.canvas, !0, cn) : o.bindTexture(o.TEXTURE_2D, Ft?.back.tex ?? wt.back), o.activeTexture(o.TEXTURE1), Ft && Wt?.front && Pe ? p(Ft.front, Wt.front.canvas, !1) : o.bindTexture(o.TEXTURE_2D, Pe && Ft?.front.tex || wt.front), o.activeTexture(o.TEXTURE2), ve ? p(ve.pic, tt.canvas, !0) : o.bindTexture(o.TEXTURE_2D, vn && ct.get(b)?.pic.tex || wt.back), Et();
    const pn = Lt && !Qt?.material ? Math.max(0, Lt.blur ?? 0) * Math.min(1, Math.max(0.05, me.frostEdge ?? 1)) * et : 0, _e = pn >= V.sigma && 4 * T.hx * T.hy * et * et >= V.area ? Math.min(V.most, Math.floor(pn / V.texel)) : 0, Le = _e >= 2 ? Math.ceil(yt / _e) + 1 : 0, na = _e >= 2 ? Math.ceil(it / _e) + 1 : 0;
    if (_e >= 2 && Zt(Le, na)) {
      const bt = 1 / (_e * vt.w), Qe = 1 / (_e * vt.h);
      o.activeTexture(o.TEXTURE3), o.bindTexture(o.TEXTURE_2D, wt.front), o.bindFramebuffer(o.FRAMEBUFFER, vt.fbo), o.invalidateFramebuffer(o.FRAMEBUFFER, [o.COLOR_ATTACHMENT0]), o.viewport(0, 0, Le, na), o.uniform4f(J, 1, _e, bt, Qe), o.drawArrays(o.TRIANGLES, 0, 3), o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, yt, it), o.bindTexture(o.TEXTURE_2D, vt.tex), o.uniform4f(J, 2, _e, bt, Qe), at = 2;
    } else at && (o.uniform4f(J, 0, 1, 0, 0), at = 0);
    const ke = We(T, et, yt, it, Wn, !!Un?.halo);
    ke && (o.enable(o.SCISSOR_TEST), o.scissor(ke.x, it - ke.y - ke.h, ke.w, ke.h)), o.drawArrays(o.TRIANGLES, 0, 3), b.ctx.clearRect(0, 0, yt, it), ke ? (o.disable(o.SCISSOR_TEST), b.ctx.drawImage(l, ke.x, l.height - it + ke.y, ke.w, ke.h, ke.x, ke.y, ke.w, ke.h)) : b.ctx.drawImage(l, 0, l.height - it, yt, it, 0, 0, yt, it), b.drawn?.();
  }, Cn = /* @__PURE__ */ new Set(), Bn = (b) => {
    let S = !1;
    for (const G of [...Cn])
      G(b) ? S = !0 : Cn.delete(G);
    return S;
  };
  let wn = !1, ua = 0;
  const qn = (b) => {
    const S = ua ? Math.min((b - ua) / 1e3, 0.03333333333333333) : 0.016666666666666666;
    ua = b, wn = Bn(S), wn ? requestAnimationFrame(qn) : ua = 0;
  }, va = () => {
    wn || !Cn.size || (wn = !0, requestAnimationFrame(qn));
  };
  let On = 0, Rn = 0;
  const Qa = (b) => {
    if (On = 0, Rt) return;
    const S = Rn ? Math.min((b - Rn) / 1e3, 1 / 30) : 1 / 60;
    Rn = b;
    const G = ut.matches, j = Ot.active && !G ? 1 : 0, T = Ot.mix;
    Ot.mix += (j - Ot.mix) * Math.min(1, S * 6), Math.abs(Ot.mix - j) < 2e-3 && (Ot.mix = j);
    const X = Ot.moved || Ot.mix !== T;
    Ot.moved = !1;
    let Q = Ot.mix !== j;
    I = $ || Q, Bn(S) && (Q = I = !0);
    const et = [];
    let yt = Ve;
    Ve = !1;
    for (const it of Ht) {
      const ht = it.step(S, G), Lt = oa(it, S, G), zt = ht || Lt, Ft = Ge(it, S, G), Wt = Pt(it, S, G), Pe = Ft || Wt;
      (zt || Pe) && (Q = I = !0);
      const jt = it.button === !0;
      if (jt && it.visible !== qe.has(it) && (yt = !0), !it.visible) continue;
      const cn = it.repaint === !0;
      if (zt || Pe || it.dirty || cn || X) {
        const Xe = it.dirty;
        it.dirty = !1, it.repaint = !1, jt ? et.push({ v: it, refresh: Xe, repaint: zt || Xe || cn }) : gn(it, Xe, zt || Xe || cn);
      }
    }
    if (et.length || yt) {
      const it = /* @__PURE__ */ new Map();
      for (const zt of et) it.set(zt.v, zt.v.lens(zt.refresh));
      const { changed: ht, regrouped: Lt } = qt(it);
      for (const zt of et) gn(zt.v, zt.refresh, zt.repaint || Lt.has(zt.v), it.get(zt.v));
      for (const zt of ht) zt.visible && !et.some((Ft) => Ft.v === zt) && gn(zt, !1, Lt.has(zt), it.get(zt));
    }
    if (ie && (Q = !0), ie = !1, Q) for (const it of lt) it.busy = !0;
    if (lt.length = 0, $ = Q, Q) we();
    else {
      On || (Rn = 0);
      let it = !1;
      for (const [ht, Lt] of ct)
        Lt.busy && (Lt.busy = !1, Lt.due = !0, Lt.at = 0, ht.repaint = !0, it = !0);
      it && we();
    }
  }, we = () => {
    !On && !Rt && (On = requestAnimationFrame(Qa));
  }, rn = () => {
    for (const b of Ht) b.dirty = !0;
    we();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerType === "mouse" && (Ot.x = b.clientX, Ot.y = b.clientY, Ot.active = !0, Ot.moved = !0, we());
    },
    { passive: !0 }
  ), document.documentElement.addEventListener("pointerleave", () => {
    Ot.active = !1, Ot.moved = !0, we();
  }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || ut.matches || !(b.target instanceof Node) || Wf.has(b)) return;
      let S = null, G = null;
      for (const X of Ht) {
        const Q = Ke(X);
        if (!(X.pull !== !0 || !Q || !Q.contains(b.target) || Q.matches(':disabled, [data-disabled], [aria-disabled="true"]'))) {
          if (on.get(X)?.by) return;
          (!G || G.contains(Q)) && (S = X, G = Q);
        }
      }
      if (!S || !G) return;
      const j = Kn(S);
      if (!j.moved) {
        const X = getComputedStyle(G).translate;
        j.own = !X || X === "none" ? null : X.split(" ");
      }
      const T = bn(G, j);
      j.by = { id: b.pointerId, x: b.clientX, y: b.clientY, nowX: b.clientX, nowY: b.clientY, cx: T.x, cy: T.y, lastX: T.x, lastY: T.y, size: Math.max(G.offsetWidth, G.offsetHeight) }, j.driftX = j.driftY = 0, S.held = !0, we();
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointermove",
    (b) => {
      for (const S of on.values())
        S.by?.id === b.pointerId && (S.by.nowX = b.clientX, S.by.nowY = b.clientY, we());
    },
    { passive: !0, capture: !0 }
  );
  const Za = (b) => {
    for (const [S, G] of on)
      G.by?.id === b.pointerId && (In(S, G), we());
  };
  window.addEventListener("pointerup", Za, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Za, { passive: !0, capture: !0 });
  const sa = () => {
    Ot.moved = !0, we();
  };
  window.addEventListener(
    "pointermove",
    (b) => {
      b.pointerId === It.id && (It.x = b.clientX, It.y = b.clientY, It.over = b.target, sa());
    },
    { passive: !0, capture: !0 }
  ), window.addEventListener(
    "pointerdown",
    (b) => {
      b.button !== 0 || Wf.has(b) || (It.x = b.clientX, It.y = b.clientY, It.over = b.target, It.id = b.pointerId, sa());
    },
    { passive: !0, capture: !0 }
  );
  const Ba = (b) => {
    if (b.pointerId === It.id) {
      It.id = -1;
      for (const S of de.values()) S.press = !1;
      sa();
    }
  };
  window.addEventListener("pointerup", Ba, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ba, { passive: !0, capture: !0 }), window.addEventListener(
    "pointerdown",
    (b) => {
      if (b.button !== 0 || Wf.has(b) || !(b.target instanceof Node)) return;
      const S = b.target instanceof Element ? b.target.closest(Me) : null, G = S && !S.matches('[data-disabled], [aria-disabled="true"]') ? S : null;
      let j = null, T = null;
      for (const Q of Ht) {
        const et = Ke(Q);
        !et || et.matches(':disabled, [data-disabled], [aria-disabled="true"]') || (Q.button === !0 ? !(Q.pressArea ?? et).contains(b.target) : !G || Q.choices === !1 || !Q.visible || !et.contains(G)) || (!T || T.contains(et)) && (j = Q, T = et);
      }
      const X = j && mn(j, b.clientX, b.clientY, j.button === !0 ? void 0 : G ?? void 0);
      X && (X.by = b.pointerId);
    },
    { passive: !0, capture: !0 }
  );
  const Ua = (b) => {
    for (const S of Fe.values())
      S.by === b.pointerId && (S.by = -1, we());
  };
  window.addEventListener("pointerup", Ua, { passive: !0, capture: !0 }), window.addEventListener("pointercancel", Ua, { passive: !0, capture: !0 });
  const La = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    if (!S) {
      for (const et of Fe.values()) et.key = !1;
      return we();
    }
    const G = document.activeElement;
    if (!G) return;
    const j = G.closest(Me), T = j && !j.matches('[data-disabled], [aria-disabled="true"]') ? j : null;
    let X = null, Q = null;
    for (const et of Ht) {
      const yt = Ke(et);
      if (!(!yt || yt.matches(':disabled, [data-disabled], [aria-disabled="true"]')))
        if (et.button === !0) {
          if (!G.contains(et.canvas)) continue;
          const it = mn(et);
          it && (it.key = !0);
        } else T && et.choices !== !1 && et.visible && yt.contains(T) && (!Q || Q.contains(yt)) && (X = et, Q = yt);
    }
    if (X && T) {
      const et = T.getBoundingClientRect(), yt = mn(X, et.left + et.width / 2, et.top + et.height / 2, T);
      yt && (yt.key = !0);
    }
    we();
  };
  window.addEventListener("keydown", La, !0), window.addEventListener("keyup", La, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of Fe.values()) b.key = !1;
      we();
    },
    !0
  );
  const $n = (b) => {
    if (b.key !== " " && b.key !== "Enter") return;
    const S = b.type === "keydown";
    if (S && b.repeat) return;
    const G = document.activeElement;
    for (const [j, T] of de) {
      const X = S && !T.free && !!G && G.contains(j.canvas);
      X && !T.key && !T.press && (T.x = T.bodyX, T.y = 0), T.key = X;
    }
    we();
  };
  return window.addEventListener("keydown", $n, !0), window.addEventListener("keyup", $n, !0), window.addEventListener(
    "focusout",
    () => {
      for (const b of de.values()) b.key = !1;
      we();
    },
    !0
  ), new MutationObserver(rn).observe(document.documentElement, {
    attributes: !0,
    attributeFilter: ["class", "data-theme", "style"]
  }), new MutationObserver(rn).observe(document.body, { attributes: !0, attributeFilter: ["data-theme"], subtree: !0 }), window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", rn), window.addEventListener("resize", rn, { passive: !0 }), l.addEventListener("webglcontextlost", () => {
    Rt = !0;
    for (const b of Ht)
      b.lost(), b.ctx.clearRect(0, 0, b.canvas.width, b.canvas.height);
    for (const [b, S] of on) {
      const G = Ke(b);
      b.held = !1, G && S.moved && (G.style.translate = ""), G && S.scaled && (G.style.scale = "");
    }
    on.clear(), va(), dr = void 0;
  }), {
    add: (b) => {
      Ht.add(b), Ve = !0, we();
    },
    remove: (b) => {
      Ht.delete(b), de.delete(b), Fe.delete(b), b.button === !0 && (Ve = !0, we()), Kt.delete(b), qe.delete(b), b.near = void 0;
      const S = on.get(b);
      if (S) {
        on.delete(b), b.held = !1;
        const T = Ke(b);
        T && S.moved && (T.style.translate = ""), T && S.scaled && (T.style.scale = "");
      }
      const G = ct.get(b);
      G && (ct.delete(b), clearTimeout(G.timer), o.deleteTexture(G.pic.tex));
      const j = L.get(b);
      j && (L.delete(b), o.deleteTexture(j.back.tex), o.deleteTexture(j.front.tex));
    },
    wake: we,
    light: (b, S) => {
      b.button === !0 || S?.press ? mn(b, void 0, void 0, void 0, S?.on, S?.press === !0 && b.button !== !0) : mn(b, void 0, void 0, S?.on ?? Ke(b) ?? void 0);
    },
    lit: (b) => (Fe.get(b)?.glow.x ?? 0) > 4e-3 || (de.get(b)?.glow.x ?? 0) > 4e-3,
    drive: (b) => (Cn.add(b), Rt ? va() : we(), () => {
      Cn.delete(b);
    }),
    resolveColor: Ae
  };
}
let dr;
function Uu() {
  return typeof window > "u" ? null : (dr === void 0 && (dr = n2()), dr);
}
const ov = 1.08, a2 = 1.04, uv = 0.08, l2 = 6, i2 = 0.25, sv = /* @__PURE__ */ new WeakMap(), rv = 0.16, cv = 0.15, tr = { x: 24, y: 20 }, Su = { amount: 0.5, in: 30, out: 5, even: 4, back: 12 }, hr = { after: 120, apart: 50 };
let fv = 0, cp = 0;
function o2(l, o) {
  const r = () => {
    const s = Math.max(fv, cp + hr.after) - performance.now();
    if (s > 0) return l(window.setTimeout(r, s));
    fv = performance.now() + hr.apart, l(0), o();
  };
  l(window.setTimeout(r, hr.after));
}
const Pf = 24, If = 128, u2 = `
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
function fp() {
  return /* @__PURE__ */ Ct.jsx("style", { href: "liquid-glass", precedence: "default", children: u2 });
}
function s2({
  material: l = "clear",
  droplet: o = "none",
  tint: r = 0.6,
  blur: s = 0,
  backdrop: c,
  live: d = !1,
  slack: h = 0,
  except: m,
  trigger: v,
  disabled: y = !1,
  swell: x = !0,
  pulse: p,
  pulseHold: w,
  pull: C = !0,
  restHeight: B,
  optics: D
}) {
  const K = St.useRef(null), Y = St.useRef(o);
  Y.current = o;
  const _ = Math.max(0, typeof h == "number" ? h : h.x ?? 0), U = Math.max(0, typeof h == "number" ? h : h.y ?? 0), H = typeof h == "object" && !!h.fixedWidth, L = St.useRef({ tint: r, blur: s, optics: D, restHeight: B });
  L.current = { tint: r, blur: s, optics: D, restHeight: B };
  const tt = St.useRef(null);
  St.useEffect(() => tt.current?.(), [o, r, s, D, B]);
  const lt = St.useRef(null), ct = St.useRef(w);
  ct.current = w;
  const _t = St.useRef(null), Ut = St.useRef(o);
  St.useEffect(() => {
    const I = Ut.current;
    Ut.current = o, I !== o && I !== "none" && o !== "none" && _t.current?.();
  }, [o]);
  const Yt = St.useRef(p);
  return St.useEffect(() => {
    Object.is(Yt.current, p) || (Yt.current = p, lt.current?.());
  }, [p]), St.useEffect(() => {
    const I = K.current, $ = I?.parentElement, wt = I?.getContext("2d"), ft = y ? null : Uu();
    if (!I || !$ || !wt || !ft) return;
    const V = l === "clear";
    let J = 0, at = 0, vt = !1, Zt = null, re = null, gt = [1, 1, 1], pt = [
      [1, 1, 1],
      [1, 1, 1]
    ], E = null, Z = 1, A = null, dt = !1, Et = 1, Tt = !1, Ht = !1, ut = !1, Rt = !1, Ue = !1;
    const st = {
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
    }, Mn = { x: 0, v: 0 }, Re = { x: 0, v: 0 }, Ae = { x: 0, v: 0 }, Ot = { x: 1, v: 0 }, It = { x: 0, v: 0 };
    let de = [];
    const ie = [], Ke = (qt, An, un, en) => {
      const sn = `${An.toFixed(1)}|${un.toFixed(3)}|${en.toFixed(3)}`;
      if (ie[qt] === sn) return;
      ie[qt] = sn;
      const We = de[qt].el.style;
      We.setProperty("--glass-drop-x", `${An.toFixed(1)}px`), We.setProperty("--glass-drop-size", un.toFixed(3)), We.setProperty("--glass-drop-out", en.toFixed(3));
    };
    let Tn = 0, be = 0;
    const ce = [];
    let Ge = 0, Me = 0, Fe = 0, $e = !1;
    const mn = () => {
      $e = !1, Rt ? (Re.v += tr.x, Ae.v += tr.y) : Fe = rv;
    };
    let Pt = 0, Je = 0, on = "", Kn = "", bn = "";
    const In = (qt) => {
      on !== qt && (on = qt, qt ? $.style.setProperty("--glass-bend", qt) : $.style.removeProperty("--glass-bend"));
    }, oa = () => 1 + 2 * l2 / Math.max(J, 1), nt = {
      canvas: I,
      ctx: wt,
      dirty: !0,
      visible: !1,
      // What this glass is, for the light of a press (see GLOW in engine.ts): one that swells is a
      // button and takes the flash of a press; one that holds still (a card) is a surface.
      button: x,
      // A button is pulled after the pointer that holds it (PULL); glass that holds still (a card) is not.
      pull: C && x,
      grow: 1,
      step: (qt, An) => {
        if (An) {
          Mn.x = Re.x = Ae.x = Mn.v = Re.v = Ae.v = 0, It.x = vt && Y.current === "apart" ? 1 : 0, It.v = 0;
          for (const we of ce)
            we.x = It.x, we.v = 0;
          return Ge = It.x ? 0 : 1, Je = Rt ? 1 : 0, Me = Fe = Pt = 0, $e = !1, In(""), Ot.x = 1, nt.grow = 1, Et !== 1 && (nt.dirty = !0), Et = 1, !1;
        }
        const un = Me > 0;
        Me = Math.max(0, Me - qt);
        const en = Fe > 0;
        Fe = Math.max(0, Fe - qt);
        const sn = Rt || un || en ? 1 : 0, We = ut || x && nt.held === !0 || un, gn = We ? Math.min(ov, oa()) : sn ? Math.min(a2, oa()) : 1, Cn = Hn(Mn, We ? 1 : 0, Ra.press, qt), Bn = Hn(Re, sn, Ra.hoverX, qt), wn = Hn(Ae, sn, Ra.hoverY, qt), ua = Hn(Ot, gn, Ra.press, qt), qn = Y.current === "apart" && nt.visible && !ut, va = de.length > 0;
        let On = vt ? Hn(It, qn ? 1 : 0, va ? qn ? Ra.budBody : Ra.budIn : qn ? Ra.dropletOut : Ra.dropletIn, qt) : !1;
        be = va && qn ? be + qt : 0;
        for (let we = 0; we < de.length; we++) {
          const rn = qn && be >= Ml.wait + (we ? Ml.lead + (we - 1) * Ml.stagger : 0);
          (Hn(ce[we] ??= { x: 0, v: 0 }, rn ? 1 : 0, rn ? Ra.budOut : Ra.budIn, qt) || qn && !rn) && (On = !0);
        }
        Ge = xt(Ge + (qn ? -1 : 1) * qt * 12), $e && (qn || It.x < cv) && mn(), Pt = xt(Pt + ((un ? 1 : 0) - Pt) * Math.min(1, qt * (un ? Su.in : Su.out))), !un && Pt < 4e-3 && (Pt = 0), Je = xt(Je + (sn - Je) * Math.min(1, qt * (sn > Je ? Su.even : Su.back)));
        const Rn = Pt * Su.amount * 2 * uv;
        In(Pt ? `${(1 + Rn * (Re.x - Je) * at / Math.max(J, 1)).toFixed(4)} ${(1 + Rn * (Ae.x - Je)).toFixed(4)}` : ""), nt.grow = Ot.x;
        const Qa = 1 - Et > 4e-3;
        return Et = Qa ? Et + (1 - Et) * Math.min(1, qt * 14) : 1, Cn || Bn || wn || ua || On || un || en || $e || Pt > 0 || Qa || V && d && nt.visible;
      },
      lens: (qt) => {
        if (qt) {
          J = $.offsetWidth, at = $.offsetHeight;
          const ve = getComputedStyle($), mt = (At) => At.endsWith("%") ? Math.min(J, at) * parseFloat(At) / 100 : parseFloat(At) || 0, ot = mt(ve.borderTopLeftRadius);
          Zt = ot >= Math.min(J, at) / 2 - 0.5 ? null : ot;
          const rt = [ot, mt(ve.borderTopRightRadius), mt(ve.borderBottomRightRadius), mt(ve.borderBottomLeftRadius)];
          re = Zt !== null && rt.some((At) => Math.abs(At - ot) > 0.01) ? rt : null;
          const $t = vt, ue = Y.current === "none" ? [] : [...$.children].filter((At) => At.hasAttribute("data-glass-drop"));
          vt = ue.length > 0, de = ue.length > 1 ? ue.map((At) => ({ x: At.offsetLeft + $.clientLeft + At.offsetWidth / 2 - J / 2, y: At.offsetTop + $.clientTop + At.offsetHeight / 2 - at / 2, r: At.offsetWidth / 2, el: At })).sort((At, le) => At.x - le.x).slice(0, 4) : [], ie.length = 0, Tn = de.length ? Math.max(0, J / 2 - (de[0].x - de[0].r - Math.max(0, de[1].x - de[1].r - de[0].x - de[0].r))) : 0, vt !== $t && ft.wake();
          const ge = ft.resolveColor(Rr($.parentElement));
          if (gt = [ge[0], ge[1], ge[2]], V) {
            const At = L.current.optics, le = 0.2126 * gt[0] + 0.7152 * gt[1] + 0.0722 * gt[2], ee = At?.tintColor || getComputedStyle($).getPropertyValue("--glass-tint").trim() || (le > 0.5 ? "" : At?.dark?.tintColor ?? ""), Xt = ee ? ft.resolveColor(ee) : null, fe = Xt ? [Xt[0], Xt[1], Xt[2]] : le > 0.5 ? [1, 1, 1] : [0, 0, 0], Qt = 0.2126 * fe[0] + 0.7152 * fe[1] + 0.0722 * fe[2] > 0.5 ? "light" : "dark";
            $.dataset.glassTone !== Qt && ($.dataset.glassTone = Qt), dt = Qt === "dark", pt = [fe, fe];
            const he = dt ? { ...At, ...At?.dark } : At, ne = he?.borderColor && (he.borderAlpha ?? 0) > 0 ? ft.resolveColor(he.borderColor) : null;
            E = ne ? [[ne[0], ne[1], ne[2]], [ne[0], ne[1], ne[2]]] : null, Z = ne ? xt((he?.borderAlpha ?? 0) * ne[3]) : 1;
            const me = (he?.outlineAlpha ?? 0) > 0 ? ft.resolveColor(he?.outlineColor || "#000000") : null;
            A = me ? { color: [me[0], me[1], me[2]], alpha: xt((he?.outlineAlpha ?? 0) * me[3]) } : null, Et = 1, Ht = !0;
          } else {
            const At = "glassReady" in $.dataset, le = $.style.transition;
            $.style.transition = "none", At && delete $.dataset.glassReady;
            const ee = getComputedStyle($), Xt = ft.resolveColor(ee.backgroundColor), fe = ee.borderTopStyle === "solid" && parseFloat(ee.borderTopWidth) || 0, Qt = ft.resolveColor(ee.borderTopColor), he = ee.backgroundImage !== "none" || ee.borderTopStyle !== "solid" && ee.borderTopStyle !== "none";
            At && ($.dataset.glassReady = "", getComputedStyle($).backgroundColor), $.style.transition = le;
            const ne = Hi(gt, [Xt[0], Xt[1], Xt[2]], Xt[3]), me = fe > 0 && Qt[3] > 0.02 ? Hi(ne, [Qt[0], Qt[1], Qt[2]], Qt[3]) : null;
            Tt = he || Xt[3] < 0.02 && !me;
            const Se = Ht ? Hi(pt[0], pt[1], Et) : ne, jn = Ht && E ? Hi(E[0], E[1], Et) : me ?? ne, Nn = Ht && (Se.some((ta, pa) => Math.abs(ta - ne[pa]) > 4e-3) || !!E != !!me);
            pt = [Se, ne], E = me ? [jn, me] : null, Et = Nn ? 0 : 1, Ht = !0, Nn && ft.wake();
          }
        }
        if (J < 2 || at < 2) return null;
        if (Tt)
          return Ue && (Ue = !1, delete $.dataset.glassReady), null;
        const An = xt(Mn.x, -0.12, 1.15), un = Math.max(0.5, Ot.x), en = hn(1, Math.min(ov, oa()), An) / un, sn = at * uv / un, We = de.length > 0, gn = vt ? xt(It.x, 0, We ? 1.2 : 1.06) : 0, Cn = We ? Tn * gn : at * (1 + i2) * gn, Bn = Math.max(1, L.current.restHeight ?? at), wn = at / 2 * en + sn * Ae.x, ua = (J / 2 - at / 2) * en + sn * hn(Re.x - Ae.x, Re.x * 0.5, il(0, 0.15, gn)), qn = We ? Math.ceil((de[de.length - 1].x - (J / 2 - Tn)) * Ml.overshoot) + 2 : 0, va = Math.max(J / 2 * en + sn * Re.x, !We && gn > 1e-3 ? ua + wn : 0), On = nt.pulled?.sx ?? 1, Rn = nt.pulled?.sy ?? 1, Qa = On === 1 && Rn === 1 ? 0 : Math.max(J, at) <= _n.smallUntil ? _n.smallStretchMax : _n.stretchMax, we = x ? Math.ceil(rp(at) / 4) + 3 : 0, rn = L.current.optics, Za = (rn?.shadow ?? 1) > 0, sa = (x ? 34 : 34 * 0.6) * Math.max(0.05, rn?.shadowSoftness ?? 1) * 1.5, Ba = ((x ? 22 : 22 * 0.5) * Math.max(0, rn?.shadowOffset ?? 1) * 1.6 + sa) / Ru, Ua = Za && (rn?.shadowSoftness ?? 1) > 1 ? Math.ceil(Bn * sa / Ru) + 8 : 0, La = rn?.bendMode !== "bezel" ? 0 : rn.bendDepth === void 0 ? Math.min(0.3 * Math.min(J, at), 36) : xt(rn.bendDepth) * Math.min(J, at) / 2, $n = La > 0 ? { depth: La, bend: (rn?.refraction ?? 2) * 0.5 * La, zoom: rn?.zoom, split: 0.2 * Math.max(0, rn?.dispersion ?? 0.6), shine: rn?.rimShine } : void 0, b = $n && $n.bend < 0 ? Math.ceil(-$n.bend) + 2 : 0, S = Math.max(8, Math.ceil(va * (1 + Qa) - J / 2 + 2), we, qn, Ua, b), G = Math.max(10, Math.ceil(wn * (1 + Qa) - at / 2 + 2), we, Math.ceil(Ua / 3), b), j = Math.max(Za ? Math.round(Bn * Math.max(0.8, Ba + 0.08) + 4) + (Ua ? 8 : 0) : G, b), T = G + (_ > 0 || U > 0 ? (Pf - (Math.ceil(at) + G + j) % Pf) % Pf : 0), X = _ > 0 && !H ? (If - (Math.ceil(J) + 2 * S) % If) % If : 0, Q = `${S + J / 2}px ${T + at / 2}px`, et = On === 1 && Rn === 1 ? "" : `${(1 / On).toFixed(6)} ${(1 / Rn).toFixed(6)}`;
        (et !== Kn || et && Q !== bn) && (I.style.transformOrigin = bn = Q, I.style.scale = Kn = et);
        const yt = $.getBoundingClientRect(), it = xt(Mn.x), ht = Bn / Ru, Lt = hn(Ru * 0.42, 62, it), zt = Zt === null ? 999 : Zt * (wn / (at / 2)), Ft = re ? re.map((ve) => ve * (wn / (at / 2))) : void 0, { tint: Wt, blur: Pe, optics: jt } = L.current, cn = Math.max(xt(jt?.light ?? 1, 0, 3), 1e-4), Xe = at * 0.34 * Rn * il(0, 0.15, gn) * (1 - il(0.8, 1, gn)), fn = Math.hypot(wn * Rn, Cn * en * On / 2) - wn * Rn, vn = We ? de.flatMap((ve, mt) => {
          const ot = Math.min(ce[mt]?.x ?? 0, 1 + Ml.overshoot), rt = hn(Ml.seed, 1, il(0, Math.min(1, Ml.grown + mt * Ml.grownStep), ot)), $t = hn(hn(de[0].x, ve.x, xt(Ml.from)), ve.x, ot);
          if (Ke(mt, $t - ve.x, rt, xt(ot)), ot <= 1e-3) return [];
          const ue = Bn * Ml.softness * il(0, 0.15, ot) * (1 - il(0.8, 1, ot));
          return [{ x: $t, y: ve.y, r: ve.r * rt, k: ue * (1 - 0.6 * Ge) }];
        }) : void 0;
        return {
          // The canvas is placed against the padding box; the glass is measured on the border box.
          left: -S - $.clientLeft,
          top: -T - $.clientTop,
          width: J + 2 * S + X,
          height: at + T + j,
          unit: ht,
          cx: S + J / 2,
          cy: T + at / 2,
          hx: ((J / 2 - Cn / 2) * en + sn * Re.x) * On,
          hy: wn * Rn,
          radius: zt,
          corners: Ft,
          bodyX: -Cn / 2 * en * On,
          droplets: vn,
          droplet: !We && gn > 1e-3 ? {
            x: ua * On,
            r: wn * Rn,
            k: hn(Xe, Math.min(Xe, 4 * fn), Ge)
          } : void 0,
          // Shading bands deeper than a square corner would meet in diagonal seams: the bevel
          // stays within the corner, and the bend keeps the depth it has on a pill.
          bevel: (Zt === null ? Lt : Math.min(Lt, zt / ht * 1.2)) * Math.max(0.05, jt?.bevel ?? 1),
          band: Zt === null || vt ? void 0 : Lt * 0.35 * Math.max(0.05, jt?.bendDepth ?? 1),
          shadow: 0.12 * hn(0.55, 1, it) * Math.max(0, jt?.shadow ?? 1) / cn,
          shadowSoftness: 34 * hn(0.6, 1, it) * Math.max(0.05, jt?.shadowSoftness ?? 1),
          shadowOffset: 22 * hn(0.5, 1, it) * Math.max(0, jt?.shadowOffset ?? 1),
          shadowFlush: jt?.shadowFlush,
          strength: cn,
          tune: jt && {
            rim: jt.rim,
            rimWidth: jt.rimWidth,
            fresnel: jt.fresnel,
            inner: jt.inner,
            reflection: jt.reflection,
            caustic: jt.caustic,
            mirror: jt.mirror,
            bendCurve: jt.bendCurve,
            bendDepth: jt.bendDepth,
            saturation: jt.saturation,
            frostEdge: jt.frostEdge
          },
          color: Hi(pt[0], pt[1], Et),
          border: E ? Hi(E[0], E[1], Et) : void 0,
          borderAlpha: V ? Z : void 0,
          borderWidth: V ? jt?.borderWidth : void 0,
          outline: V && A ? { ...A, width: Math.max(0, jt?.outlineWidth ?? 1) } : void 0,
          surface: gt,
          edgeClear: 0.2,
          cursorLight: jt?.cursorLight ?? !0,
          pointerLight: !0,
          // What the rim of clear glass mirrors: the page around it. Tinted glass mirrors nothing.
          reflection: V ? {
            height: Bn,
            live: d,
            paint: (ve, mt) => {
              const ot = $.getBoundingClientRect(), rt = { left: ot.left + (ot.width - J) / 2 - S, top: ot.top + (ot.height - at) / 2 - T, width: J + 2 * S + X, height: at + T + j };
              sp(ve, (c ? $.closest(c) : null) ?? document.body, rt, mt, {
                skip: ($t) => $t === $ || $t.hasAttribute("data-glass-skip") || !!m && $t.matches(m),
                onStale: Bt
              });
            }
          } : void 0,
          refraction: V ? {
            paint: (ve) => {
              ve.translate(S, T);
              const mt = Pb(gt), ot = mt !== st.fill;
              st.fill = mt, ve.fillStyle = mt, ve.fillRect(-S, -T, J + 2 * S + X, at + T + j);
              const rt = (c ? $.closest(c) : null) ?? document.body, $t = $.getBoundingClientRect(), ue = $t.left + ($t.width - J) / 2, ge = $t.top + ($t.height - at) / 2, At = ve.canvas, le = `${At.width}:${At.height}:${Math.round(ue * 2)}:${Math.round(ge * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`, ee = performance.now();
              st.ctx || (st.ctx = st.canvas.getContext("2d"));
              const Xt = { left: ue - S, top: ge - T, right: ue + J + S, bottom: ge + at + j }, fe = ue - st.lx + scrollX - st.sx, Qt = ge - st.ly + scrollY - st.sy, he = st.pinned.filter((pn) => {
                const _e = pn.getBoundingClientRect();
                return _e.width > 0 && _e.height > 0 && _e.right > Xt.left && _e.left < Xt.right && _e.bottom > Xt.top && _e.top < Xt.bottom;
              }), ne = scrollX === st.sx && scrollY === st.sy ? he.every((pn) => st.painted.includes(pn)) : st.rigid && !he.length && !st.pins.some((pn) => pn.right > fe - S && pn.left < fe + J + S && pn.bottom > Qt - T && pn.top < Qt + at + j), me = !d && ne && st.size === `${At.width}:${At.height}` && Math.abs(fe) < 0.05 && Math.abs(Qt) < 0.05, Se = ve.getTransform(), jn = le !== st.key, Nn = !d && st.ex + st.ey > 0 && ne && Se.a === st.a && Se.d === st.d && fe - S > st.box.left - 0.05 && Qt - T > st.box.top - 0.05 && fe + J + S < st.box.right + 0.05 && Qt + at + j < st.box.bottom + 0.05, ta = st.scrolled;
              st.scrolled = !1, st.near !== nt.near && (st.near = nt.near, st.stale = !0);
              const pa = ee - st.at > (d ? 12 : 120), ra = me && ta, Un = !!st.ctx && (st.stale || (Nn ? ot : jn && !me || pa && !ra));
              if (clearTimeout(st.timer), st.timer = 0, st.ctx && Un) {
                st.stale = !1, st.key = le, st.at = ee, st.size = `${At.width}:${At.height}`, st.lx = ue, st.ly = ge, st.sx = scrollX, st.sy = scrollY;
                const pn = d ? 0 : _, _e = d ? 0 : U, Le = Math.round(pn * Se.a), na = Math.round(_e * Se.d);
                st.ex = Le, st.ey = na, st.a = Se.a, st.d = Se.d, st.e = Se.e, st.f = Se.f, st.box = { left: -S - pn, top: -T - _e, right: J + S + pn, bottom: at + j + _e };
                const ke = { left: Xt.left - pn, top: Xt.top - _e, right: Xt.right + pn, bottom: Xt.bottom + _e };
                (st.canvas.width !== At.width + 2 * Le || st.canvas.height !== At.height + 2 * na) && (st.canvas.width = At.width + 2 * Le, st.canvas.height = At.height + 2 * na);
                const bt = st.ctx;
                bt.setTransform(1, 0, 0, 1, 0, 0), bt.clearRect(0, 0, st.canvas.width, st.canvas.height), bt.setTransform(Se.a, Se.b, Se.c, Se.d, Se.e + Le, Se.f + na);
                const Qe = { pinned: [], touched: !1, loose: !1 };
                No(bt, rt, {
                  origin: { left: ue, top: ge },
                  region: ke,
                  // (What is pinned to the viewport is pictured where the glass itself is, not in the room around it.)
                  pinnedIn: Xt,
                  skip: (Oe) => Oe === $ || Oe.hasAttribute("data-glass-skip") || !!nt.near?.includes(Oe) || !!m && Oe.matches(m),
                  onStale: () => {
                    st.stale = !0, nt.dirty = !0, ft.wake();
                  },
                  found: Qe
                }), st.pinned = Qe.pinned, st.rigid = !Qe.loose, st.painted = [], st.pins = [];
                for (const Oe of Qe.touched ? Qe.pinned : []) {
                  const Ne = Oe.getBoundingClientRect();
                  Ne.width > 0 && Ne.height > 0 && Ne.right > Xt.left && Ne.left < Xt.right && Ne.bottom > Xt.top && Ne.top < Xt.bottom && (st.painted.push(Oe), st.pins.push({ left: Ne.left - ue, top: Ne.top - ge, right: Ne.right - ue, bottom: Ne.bottom - ge }));
                }
              }
              ve.save(), ve.setTransform(1, 0, 0, 1, 0, 0);
              const Te = Nn && !Un, ea = Te ? -Math.round(st.ex + st.a * fe + st.e - Se.e) : -st.ex, Jn = Te ? -Math.round(st.ey + st.d * Qt + st.f - Se.f) : -st.ey;
              ve.drawImage(st.canvas, ea, Jn), ve.restore(), (Te ? !me || !ta && ee - st.at > hr.after : ra && pa && !Un) && o2(
                (pn) => st.timer = pn,
                () => {
                  st.stale = !0, nt.repaint = !0, ft.wake();
                }
              );
              const ya = `${At.width}:${At.height}:${ea}:${Jn}`, Wn = ya !== st.read;
              return st.read = ya, Te && Wn && (cp = ee), Un || ot || Wn;
            },
            refract: hn(44, 37, it) * Math.max(0, jt?.refraction ?? 1),
            magnify: Math.max(0, jt?.magnify ?? 0),
            dispersion: Math.max(0, jt?.dispersion ?? 0.12),
            blurCenter: Math.max(0, jt?.clearBlur ?? 0.35),
            blurEdge: Math.max(0, jt?.clearBlurEdge ?? 2.2),
            frost: xt(dt ? jt?.dark?.tint ?? Wt : Wt),
            blur: Pe,
            blurMix: jt?.frostMix,
            radial: jt?.bendMode === "radial" ? 0.065 * Math.max(0, jt?.refraction ?? 1) : void 0,
            bezel: $n
          } : void 0,
          screenX: yt.left + yt.width / 2,
          screenY: yt.top + yt.height / 2,
          // The host's scale on screen (its own and its ancestors'), without a pull's stretch, which the canvas undoes.
          scale: yt.width / Math.max(J * On, 1e-3)
        };
      },
      drawn: () => {
        Ue || (Ue = !0, $.dataset.glassReady = "");
      },
      lost: () => {
        delete $.dataset.glassReady, nt.grow = 1;
      }
    }, Nt = () => $.matches(":disabled, [aria-disabled='true']"), Bt = () => {
      nt.dirty = !0, ft.wake();
    };
    tt.current = Bt, _t.current = () => {
      !x || $.matches(":disabled") || (vt && Y.current === "merged" && It.x >= cv ? $e = !0 : mn(), Bt());
    }, lt.current = () => {
      !x || $.matches(":disabled") || (Rt && (Re.v += tr.x, Ae.v += tr.y), Me = Math.max(0, ct.current ?? rv), ft.light(nt), Bt());
    }, sv.set($, () => {
      ft.light(nt), Bt();
    });
    const oe = () => sv.delete($), ae = () => {
      !x || Nt() || (ut = !0, ft.wake());
    }, xe = () => {
      ut = !1, ft.wake();
    }, Gt = (qt) => {
      !x || qt.pointerType !== "mouse" || Nt() || (Rt = !0, Bt());
    }, Vt = () => {
      ut = !1, Rt = !1, Bt();
    }, Kt = (v ? $.closest(v) : null) ?? $;
    Kt !== $ && (nt.pressArea = Kt), Kt.addEventListener("pointerdown", ae), Kt.addEventListener("pointerup", xe), Kt.addEventListener("pointercancel", xe), Kt.addEventListener("pointerenter", Gt), Kt.addEventListener("pointerleave", Vt);
    const qe = new IntersectionObserver(([qt]) => {
      nt.visible = qt.isIntersecting, Bt();
    });
    qe.observe($);
    const Ve = new ResizeObserver(Bt);
    Ve.observe($), $.addEventListener("glass-measure", Bt);
    const tn = new MutationObserver(Bt);
    tn.observe($, {
      childList: !0,
      attributes: !0,
      attributeFilter: ["class", "disabled", "aria-pressed", "aria-checked", "aria-selected", "aria-expanded", "data-state"]
    });
    const xn = (qt) => {
      const An = qt.target instanceof Element ? qt.target : null;
      if (!An) st.scrolled = !0;
      else if (An.contains($)) st.stale = !0;
      else {
        const un = An.getBoundingClientRect(), en = I.getBoundingClientRect();
        if (!(un.right > en.left && un.left < en.right && un.bottom > en.top && un.top < en.bottom)) return;
      }
      nt.repaint = !0, ft.wake();
    };
    return V && addEventListener("scroll", xn, { passive: !0, capture: !0 }), ft.add(nt), () => {
      ft.remove(nt), clearTimeout(st.timer), wt.clearRect(0, 0, I.width, I.height), qe.disconnect(), Ve.disconnect(), $.removeEventListener("glass-measure", Bt), tn.disconnect(), removeEventListener("scroll", xn, { capture: !0 }), Kt.removeEventListener("pointerdown", ae), Kt.removeEventListener("pointerup", xe), Kt.removeEventListener("pointercancel", xe), Kt.removeEventListener("pointerenter", Gt), Kt.removeEventListener("pointerleave", Vt), delete $.dataset.glassReady, delete $.dataset.glassTone, $.style.removeProperty("--glass-bend");
      for (const qt of de) for (const An of ["--glass-drop-x", "--glass-drop-size", "--glass-drop-out"]) qt.el.style.removeProperty(An);
      I.style.scale = "", tt.current = null, lt.current = null, _t.current = null, oe();
    };
  }, [l, c, d, _, U, H, m, v, y, x, C]), /* @__PURE__ */ Ct.jsxs(Ct.Fragment, { children: [
    /* @__PURE__ */ Ct.jsx(fp, {}),
    /* @__PURE__ */ Ct.jsx(
      "canvas",
      {
        ref: K,
        "aria-hidden": !0,
        style: { position: "absolute", zIndex: -1, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 }
      }
    )
  ] });
}
const pd = 80, er = { speed: 0.6, from: 0.5, window: 80 }, nr = pd * 1.35 / 120, dv = 0.12, r2 = 0.2, c2 = 0.12, f2 = { omega: 17, zeta: 0.8 }, d2 = 0.2, h2 = 0.74, m2 = 0.043, g2 = 1.35, v2 = 0.8, p2 = { omega: 24, zeta: 0.32 }, y2 = 0.78, td = 16, b2 = 0.75, x2 = 1.15, w2 = 0.2, S2 = 0.6, E2 = "transition-[filter] duration-200 [[data-glass-traveling]_&]:[filter:drop-shadow(0_0_5px_rgb(255_255_255/0.35))]", M2 = 0.8, T2 = 6, ar = "inset(8px 0 round 999px)", R2 = 0.9, A2 = 4200, mr = { seconds: 2, spread: 2, reach: 75 }, C2 = (l) => {
  const o = `linear-gradient(90deg,#0000,#000,#0000) center / ${2 * mr.spread * l}px 100% no-repeat`;
  return { mask: o, WebkitMask: o };
}, z2 = 0.6, _2 = { omega: 18, zeta: 1 }, ed = { omega: 40, zeta: 1 }, O2 = { omega: 20, zeta: 1 }, N2 = { omega: 30, zeta: 1 }, hv = 0.25, mv = 4, D2 = 0.75, B2 = 0.09, gv = 0.12, U2 = 29, L2 = 18.7, k2 = 0.99, H2 = { omega: 13.4, zeta: 1 }, q2 = { omega: 22, zeta: 0.75 }, X2 = {
  sm: { host: "h-10 text-[13px] [&_svg]:size-4", thumb: "size-8", fill: "h-12 w-8", label: "left-10", copy: "left-9 h-10" },
  md: { host: "h-12 text-sm [&_svg]:size-[18px]", thumb: "size-10", fill: "h-14 w-10", label: "left-12", copy: "left-11 h-12" },
  lg: { host: "h-14 text-[15px] [&_svg]:size-5", thumb: "size-12", fill: "h-16 w-12", label: "left-14", copy: "left-[52px] h-14" },
  xl: { host: "h-24 text-[20px] [&_svg]:size-8", thumb: "size-[88px]", fill: "h-[104px] w-[88px]", label: "left-24", copy: "left-[92px] h-24" }
}, yd = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" }, G2 = [9.5, 5.5, 16, 12, 9.5, 18.5], j2 = [4.5, 12.75, 10.5, 18.75, 19.5, 5.25], nd = (l) => {
  const o = G2.map((r, s) => +hn(r, j2[s], l).toFixed(2));
  return `M${o[0]} ${o[1]}L${o[2]} ${o[3]}L${o[4]} ${o[5]}`;
}, Y2 = () => /* @__PURE__ */ Ct.jsx("svg", { ...yd, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ Ct.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) });
function F2({
  children: l,
  onConfirm: o,
  onConfirmError: r,
  pendingLabel: s,
  successLabel: c,
  errorLabel: d,
  threshold: h = 0.9,
  resetAfter: m = 0,
  hint: v = !0,
  shimmer: y = !0,
  icon: x,
  size: p = "md",
  fillClassName: w = "bg-[#3291FF] text-white",
  fill: C = !0,
  mirror: B = !1,
  disabled: D = !1,
  className: K = ""
}) {
  const Y = X2[p], [_, U] = St.useState("idle"), [H, L] = St.useState(!1), [tt, lt] = St.useState(!1), ct = St.useRef(null), _t = St.useRef(null), Ut = St.useRef(null), Yt = St.useRef(!0), I = St.useRef(""), $ = (gt) => {
    U("idle"), L(gt), Ut.current?.unlock();
  }, wt = async () => {
    lt(!0), L(!1), U("pending");
    try {
      await o(), Yt.current && U("success");
    } catch (gt) {
      Yt.current && $(!0), r?.(gt);
    }
  }, ft = H ? d ?? l : l, V = y && !H && !D, J = St.useRef({ run: wt, threshold: h, hint: v, disabled: D, state: _, fill: C, mirror: B, shimmers: V });
  J.current = { run: wt, threshold: h, hint: v, disabled: D, state: _, fill: C, mirror: B, shimmers: V }, St.useEffect(() => (Yt.current = !0, () => {
    Yt.current = !1;
  }), []), St.useEffect(() => Ut.current?.wake(), [_, V]), St.useEffect(() => {
    if (_ !== "success" || !m) return;
    const gt = setTimeout(() => $(!1), m);
    return () => clearTimeout(gt);
  }, [_, m]), St.useEffect(() => {
    const gt = ct.current, pt = _t.current, E = pt?.getContext("2d");
    if (!gt || !pt || !E) return;
    const Z = (mt) => gt.querySelector(`[data-glass-slide="${mt}"]`), A = Z("track"), dt = Z("bed"), Et = Z("label"), Tt = Z("fill"), Ht = Z("copy"), ut = Z("status"), Rt = Z("thumb"), Ue = Z("disc"), st = Z("done"), Mn = Z("mark"), Re = Z("glyph"), Ae = Z("spinner"), Ot = Z("check");
    if (!A || !dt || !Et || !Tt || !Ht || !ut || !Rt || !Ue || !st || !Mn || !Ae || !Ot) return;
    const It = Mn.querySelector('[data-glass-slide="ink"]'), de = Ot.querySelector("path");
    let ie = Uu();
    const Ke = window.matchMedia("(prefers-reduced-motion: reduce)");
    let Tn = 0, be = 0, ce = 0, Ge = 0, Me = 1, Fe = [1, 1, 1], $e = [0.2, 0.57, 1], mn = [1, 1, 1], Pt = "none", Je = J.current.state !== "idle", on = Je, Kn = !1, bn = 0, In = 0, oa = -1, nt = [], Nt = 0, Bt = 0, oe = !1, ae = !1, xe = "";
    const Gt = { x: 0, v: 0 }, Vt = { x: 0, v: 0 };
    let Kt = 1, qe = 1, Ve = 0;
    const tn = { x: 0, v: 0 };
    let xn = 8, qt = 8, An = !1, un = "", en = !1, sn = !1;
    const We = { x: 0, v: 0 }, gn = { x: Je ? 1 : 0, v: 0 }, Cn = { x: 0, v: 0 }, Bn = { x: 0, v: 0 }, wn = { x: 0, v: 0 }, ua = { x: 0, v: 0 }, qn = { x: 0, v: 0 }, va = { x: 0, v: 0 };
    let On = J.current.state === "success", Rn = "", Qa = !1, we = !1, rn = [];
    const Za = () => {
      const mt = Z("band"), ot = mt?.firstElementChild, rt = !!mt && !!ot && J.current.shimmers && ht.visible && !Qa && !Ke.matches;
      if (rt === we || (we = rt, rn.forEach((At) => At.cancel()), rn = [], !rt || !mt || !ot)) return;
      const $t = `translateX(${mr.reach}%)`, ue = "translateX(-75%)", ge = { duration: mr.seconds * 1e3, iterations: 1 / 0 };
      rn = [mt.animate({ transform: [ue, $t] }, ge), ot.animate({ transform: [$t, ue] }, ge)];
    };
    let sa = null, Ba = null, Ua = "";
    const La = () => {
      Ua = "";
    }, $n = (mt, ot) => {
      const rt = we ? Z("band") : null, $t = rt?.firstElementChild;
      if (!rt || !$t) return;
      const ue = $t.getBoundingClientRect(), ge = rt.getBoundingClientRect(), At = Math.ceil(ue.width), le = Math.ceil(ue.height), ee = (sa ??= document.createElement("canvas")).getContext("2d"), Xt = (Ba ??= document.createElement("canvas")).getContext("2d");
      if (!ee || !Xt || !At || !le) return;
      const fe = Math.min(2, window.devicePixelRatio || 1);
      sa.width = Math.ceil(At * fe), sa.height = Math.ceil(le * fe);
      const Qt = getComputedStyle($t), he = `${At}|${le}|${fe}|${$t.textContent}|${Qt.color}|${Qt.font}|${Qt.letterSpacing}|${Qt.textTransform}|${Qt.direction}|${document.documentElement.lang}`;
      he !== Ua && (Ua = he, Ba.width = sa.width, Ba.height = sa.height, Xt.setTransform(fe, 0, 0, fe, 0, 0), No(Xt, $t, { origin: ue })), ee.drawImage(Ba, 0, 0), ee.setTransform(fe, 0, 0, fe, 0, 0);
      const ne = ge.left + ge.width / 2 - ue.left, me = mr.spread * ($t.textContent ?? "").length, Se = ee.createLinearGradient(ne - me, 0, ne + me, 0);
      if (Se.addColorStop(0, "rgba(0,0,0,0)"), Se.addColorStop(0.5, "#000"), Se.addColorStop(1, "rgba(0,0,0,0)"), ee.globalCompositeOperation = "destination-in", ee.fillStyle = Se, ee.fillRect(0, 0, At, le), mt.save(), un !== "hidden") {
        const jn = Tt.getBoundingClientRect().right - ot.left;
        mt.beginPath(), mt.rect(jn, -1e4, 2e4, 2e4), mt.clip();
      }
      mt.globalAlpha = Number(Et.style.opacity || 1), mt.drawImage(sa, ue.left - ot.left, ue.top - ot.top, At, le), mt.restore();
    }, b = () => {
      if (Tn = gt.offsetWidth, be = gt.offsetHeight, ce = Rt.offsetWidth, Ge = (be - ce) / 2, Me = Math.max(1, Tn - be), xn = Math.max(0, -dt.offsetTop), qt = Math.max(0, Ge - Tt.offsetTop), gt.style.setProperty("--glass-slide-ink", getComputedStyle(Tt).color), Ht.style.width = `${Tn - be}px`, on && Pt === "none" && (Gt.x = Vt.x = Me), ie) {
        const mt = ie.resolveColor(getComputedStyle(Ue).backgroundColor);
        Fe = [mt[0], mt[1], mt[2]];
        const ot = ie.resolveColor(getComputedStyle(st).backgroundColor);
        $e = [ot[0], ot[1], ot[2]];
        const rt = ie.resolveColor(Rr(gt.parentElement));
        mn = [rt[0], rt[1], rt[2]];
      }
    }, S = () => {
      const mt = xt(Gt.x / Me), ot = xt(gn.x), rt = ot * Me, $t = ce / 2, ue = Pt === "drag" ? 0 : Math.max(0, -Gt.x), ge = Math.min(w2, x2 * ue / ce), At = Math.max(Gt.x, -(Ge + $t * ge));
      Ve = At;
      const le = Math.min(0, Ve + $t * ge), ee = Math.max(0, Vt.x - rt - le), Xt = Math.max(0, Ve - rt - le), fe = Xt - ee, Qt = 12 * mt, he = xt(Math.abs(Gt.v) / (22 * ce)), ne = Math.min(td, b2 * Math.min(Ge, Math.max(0, -At))), me = Math.min(td, y2 * Math.max(0, At - Me));
      Kt = (1 + r2 * he) * (1 - ge) * (1 + gv * qn.x), qe = (1 - c2 * he) * (1 + S2 * ge) * (1 + gv * va.x), Ue.style.scale = Math.abs(Kt - 1) > 4e-3 || Math.abs(qe - 1) > 4e-3 ? `${Kt.toFixed(3)} ${qe.toFixed(3)}` : "";
      const Se = String(+((1 - 0.7 * mt) * (1 - il(0, 1 / 3, ot))).toFixed(3)), jn = Math.max(0, tn.x) * m2 * be * (1 + v2 * he), Nn = g2 * ce / 2;
      Rt.style.translate = `${Ve.toFixed(2)}px`, A.style.left = `${(rt - ne).toFixed(2)}px`, A.style.right = `${(-me).toFixed(2)}px`, Tt.style.translate = `${(rt + le).toFixed(2)}px`, Tt.style.width = `${(Math.max(ee, Xt) + ce).toFixed(2)}px`;
      const ta = jn * M2;
      if (fe > 0.5 || ta > 0.02) {
        const Le = ee + $t, na = Xt + $t, ke = (Ca) => ta * Math.exp(-(((Ca - na) / Nn) ** 2)), bt = Math.max(1, Math.round((Le - $t) / 6));
        let Qe = "", Oe = "";
        for (let Ca = 0; Ca <= bt; Ca++) {
          const ka = $t + (Le - $t) * Ca / bt, ql = ke(ka);
          Qe += `L${ka.toFixed(1)} ${(qt - ql).toFixed(2)}`, Oe = `L${ka.toFixed(1)} ${(qt + ce + ql).toFixed(2)}${Oe}`;
        }
        let Ne = Le, Xn = "", je = "";
        if (fe > 0.5) {
          const Ca = Math.min(d2 * fe, h2 * $t), ka = (Le + fe / 2).toFixed(1), ql = (qt + Ca).toFixed(2), gi = (qt + ce - Ca).toFixed(2);
          Xn = `C${ka} ${ql} ${ka} ${ql} ${na.toFixed(1)} ${(qt - ke(na)).toFixed(2)}`, je = `C${ka} ${gi} ${ka} ${gi} ${Le.toFixed(1)} ${(qt + ce + ke(Le)).toFixed(2)}`, Ne = na;
        }
        const Yn = ke($t), Ka = ke(Ne), Aa = (Ca) => `A${$t} ${($t + Ca).toFixed(2)} 0 0 1 `;
        Tt.style.clipPath = `path('M${$t} ${(qt - Yn).toFixed(2)}${Qe}${Xn}${Aa(Ka)}${Ne.toFixed(1)} ${(qt + ce + Ka).toFixed(2)}${je}${Oe}${Aa(Yn)}${$t} ${(qt - Yn).toFixed(2)}Z')`, An = !0;
      } else An && (Tt.style.clipPath = ar, An = !1);
      const pa = Math.max(ee, Xt) - 0.5, ra = J.current.fill ? hn(ae ? xt(We.x) : 0, 1, xt(pa / T2)) : 0, Un = ra < 0.01 ? "hidden" : ra > 0.99 ? "" : String(+ra.toFixed(3));
      Un !== un && (un = Un, Tt.style.visibility = Un === "hidden" ? "hidden" : "", Tt.style.opacity = Un === "hidden" ? "" : Un);
      const Te = Tn - rt + ne + me;
      if (jn > 0.02 && Te - be > 1) {
        const Le = be / 2, na = Ge + Ve + ce / 2 - rt + ne, ke = (Yn) => jn * Math.exp(-(((Yn - na) / Nn) ** 2)), bt = Math.max(2, Math.round((Te - be) / 6));
        let Qe = "", Oe = "";
        for (let Yn = 0; Yn <= bt; Yn++) {
          const Ka = Le + (Te - be) * Yn / bt, Aa = ke(Ka);
          Qe += `L${Ka.toFixed(1)} ${(xn - Aa).toFixed(2)}`, Oe = `L${Ka.toFixed(1)} ${(xn + be + Aa).toFixed(2)}${Oe}`;
        }
        const Ne = ke(Le), Xn = ke(Te - Le), je = (Yn) => `A${Le} ${(Le + Yn).toFixed(2)} 0 0 1 `;
        dt.style.clipPath = `path('M${Le} ${(xn - Ne).toFixed(2)}${Qe}${je(Xn)}${(Te - Le).toFixed(1)} ${(xn + be + Xn).toFixed(2)}${Oe}${je(Ne)}${Le} ${(xn - Ne).toFixed(2)}Z')`, sn = !0;
      } else sn && (dt.style.clipPath = ar, sn = !1);
      Et.style.translate = `${Qt.toFixed(2)}px`, Et.style.opacity = Se, Qa = +Se < 0.01, Ht.style.translate = `${(Qt - rt - le).toFixed(2)}px`, Ht.style.opacity = Se, ut.style.opacity = String(+il(0.5, 1, ot).toFixed(3));
      const ea = +xt(Cn.x).toFixed(3), Jn = +xt(Bn.x).toFixed(3), ya = +xt(wn.x).toFixed(3), Wn = +xt(ua.x).toFixed(3), pn = `${ea} ${Jn} ${ya} ${Wn} ${ae}`;
      if (pn !== Rn) {
        if (Rn = pn, st.style.opacity = ae ? "0" : String(+Math.sqrt(Jn).toFixed(3)), dt.style.opacity = Jn > 0 ? String(+(1 - Jn).toFixed(3)) : "", Ue.style.opacity = Jn > 0 && !ae ? String(+(1 - Jn).toFixed(3)) : "", Mn.style.opacity = String(+((1 - ea) * (1 - Wn)).toFixed(3)), Ae.style.opacity = String(ea), Ot.style.opacity = String(+((1 - ea) * Wn).toFixed(3)), It && de) {
          const Le = nd(ya);
          It.setAttribute("d", Le), de.setAttribute("d", Le);
        } else if (Re) {
          const Le = Wn > 0 && Wn < 1;
          Re.style.scale = Le ? String(+hn(1, hv, Wn).toFixed(3)) : "", Re.style.filter = Le ? `blur(${+(mv * Wn).toFixed(2)}px)` : "", Ot.style.scale = Le ? String(+hn(hv, 1, Wn).toFixed(3)) : "", Ot.style.filter = Le ? `blur(${+(mv * (1 - Wn)).toFixed(2)}px)` : "";
        }
      }
      const _e = String(Math.round(mt * 100));
      _e !== xe && gt.setAttribute("aria-valuenow", xe = _e);
    }, G = () => {
      ae && (ae = !1, We.x = We.v = 0, delete gt.dataset.glassMoving, delete gt.dataset.glassTraveling, ht.dirty = !0);
    }, j = () => {
      ae || !ie || !ht.visible || Ke.matches || (b(), ae = !0);
    }, T = () => {
      Je = !0, Pt = "none", gt.style.cursor = "";
    }, X = (mt, ot) => {
      let rt = Je ? Me : 0;
      Pt === "drag" ? rt = bn < 0 ? Ge * bn / (ce / 2 - bn) : Math.min(bn, Me) : Pt === "keys" ? rt = Bt * Me : Pt === "hold" && (Nt = ot ? 1 : Math.min(1, Nt + mt / R2), rt = Nt * Me, Nt >= 1 && T());
      let $t = !1;
      if (ot)
        Gt.x = Vt.x = rt, Gt.v = Vt.v = tn.x = tn.v = 0, G();
      else {
        const me = Pt === "drag" || Pt === "hold";
        Pt !== "none" && (en = !1);
        const Se = Hn(Gt, rt, me ? Ra.drag : en ? q2 : Ra.slide, mt);
        Se || (en = !1);
        const jn = ae && (me || Math.abs(Gt.x - rt) > ce * 0.06), Nn = ae && Hn(We, jn ? 1 : 0, Ra.press, mt);
        if (ae) {
          const ra = Je && Pt === "none" && !J.current.fill && We.x > 0.5;
          !jn && !ra ? delete gt.dataset.glassTraveling : "glassMoving" in gt.dataset && (gt.dataset.glassTraveling = "");
        }
        const ta = Hn(Vt, Gt.x, f2, mt), pa = Hn(tn, me ? 1 : 0, p2, mt);
        $t = Se || Nn || ta || pa;
      }
      Je && !on && !Kn && Math.abs(Gt.x - Me) <= ce * 0.06 && (on = !0, oe = !0, J.current.run());
      const ue = on ? 1 : 0;
      let ge = !1;
      ot ? (gn.x = ue, gn.v = 0) : ge = Hn(gn, ue, H2, mt);
      let At = !1;
      Kn && gn.x <= B2 && (Kn = Je = !1, At = en = !0);
      const le = J.current.state, ee = le === "success" && Pt === "none" && gn.x > k2;
      ee && !On && !ot && (qn.v += U2, va.v += L2, ie?.light(ht, { on: Ue, press: !0 })), On = ee;
      const Xt = le === "pending" && gn.x > z2 ? 1 : 0, fe = ee || le !== "success" && Bn.x > 0.5 && gn.x > D2 ? 1 : 0, Qt = ee ? 1 : 0;
      let he = !1;
      if (ot)
        Cn.x = Xt, Bn.x = ua.x = fe, wn.x = Qt, qn.x = va.x = 0, Cn.v = Bn.v = wn.v = ua.v = qn.v = va.v = 0;
      else {
        const me = Hn(Cn, Xt, Xt ? _2 : ed, mt), Se = Hn(Bn, fe, ed, mt), jn = Hn(wn, Qt, O2, mt), Nn = Hn(ua, fe, It ? ed : N2, mt), ta = Hn(qn, 0, Ra.hoverX, mt), pa = Hn(va, 0, Ra.hoverY, mt);
        he = me || Se || jn || Nn || ta || pa;
      }
      S(), Za();
      const ne = we && ae && We.x > 0.05;
      return $t || ge || he || At || ne || Pt === "hold" && !ot;
    };
    let Q = 0, et = 0;
    const yt = (mt) => {
      Q = 0;
      const ot = et ? Math.min((mt - et) / 1e3, 1 / 30) : 1 / 60;
      et = mt, X(ot, Ke.matches) ? Q = requestAnimationFrame(yt) : et = 0;
    }, it = () => {
      ie ? ie.wake() : Q || (Q = requestAnimationFrame(yt));
    }, ht = {
      canvas: pt,
      ctx: E,
      dirty: !1,
      visible: !1,
      step: X,
      lens: (mt) => {
        if (!ae || !ie) return null;
        mt && (b(), La());
        const ot = xt(We.x, -0.12, 1.15), rt = xt(We.x), $t = 1 - rt, ue = J.current.state !== "idle" ? 72 : 0, ge = Math.round(ce * 0.75 + 12) + td + ue, At = Math.round(ce * 0.3 + 6) + ue, le = Math.round(ce * 1.1 + 8) + ue, ee = gt.getBoundingClientRect(), Xt = Ge + Ve + ce / 2, fe = ie;
        return {
          left: -ge,
          top: -At,
          width: Tn + 2 * ge,
          height: be + At + le,
          unit: ce / pd,
          cx: ge + Xt,
          cy: At + be / 2,
          hx: ce / 2 * (1 + dv * ot) * Kt,
          hy: ce / 2 * (1 + dv * ot) * qe,
          radius: 999,
          bodyX: 0,
          bevel: hn(pd * 0.42, 62 * nr, rt),
          shadow: 0.12 * hn(0.55, 1, rt),
          shadowSoftness: 34 * nr * hn(0.6, 1, rt),
          shadowOffset: 22 * nr * hn(0.5, 1, rt),
          strength: 1,
          color: Hi(Fe, $e, xt(Bn.x)),
          surface: mn,
          edgeClear: 0,
          refraction: {
            // What lies beneath the thumb: the track, the label and the fill.
            paint: (Qt) => {
              Qt.translate(ge, At), No(Qt, gt, {
                origin: ee,
                skip: (he) => he === pt || he === Rt || he.dataset.glassSlide === "band",
                onStale: () => {
                  ht.dirty = !0, fe.wake();
                }
              }), $n(Qt, ee);
            },
            refract: hn(6, 37, rt) * nr * hn(0.06, 1, rt),
            magnify: 0.12 * rt,
            dispersion: 0.12 * rt,
            blurCenter: hn(0.35, 4, $t),
            blurEdge: hn(2.2, 4, $t),
            frost: $t,
            // The track is painted whole on every frame the thumb moves, and the thumb reads only
            // what lies around it: only that part is uploaded.
            part: !0
          },
          cursorLight: !0,
          pointerLight: !0,
          // With `mirror`, what the thumb's rim mirrors while it is held (clear): the page around the track.
          reflection: J.current.mirror ? {
            height: ce,
            paint: (Qt, he) => {
              sp(Qt, document.body, { left: ee.left - ge, top: ee.top - At, width: Tn + 2 * ge, height: be + At + le }, he, {
                skip: (ne) => ne === pt || ne === Rt || ne.hasAttribute("data-glass-skip"),
                onStale: () => {
                  ht.dirty = !0, fe.wake();
                }
              });
            }
          } : void 0,
          screenX: ee.left + Xt,
          screenY: ee.top + be / 2
        };
      },
      // The flat disc hides only once the lens has drawn its first frame. The icon takes the
      // fill's text colour only while the glass is clear, never on the frosted glass at rest.
      drawn: () => {
        !ae || "glassMoving" in gt.dataset || (gt.dataset.glassMoving = "", (Pt !== "none" || We.x > 0.05) && (gt.dataset.glassTraveling = ""));
      },
      // The GPU context is gone: the plain disc takes over, on our own loop.
      lost: () => {
        ie = null, G(), it();
      }
    }, Lt = () => !Je && !J.current.disabled && J.current.state === "idle", zt = (mt) => mt.clientX - gt.getBoundingClientRect().left, Ft = (mt) => {
      if (Pt !== "drag" || mt.pointerId !== oa) return;
      bn = zt(mt) - In;
      const ot = mt.timeStamp;
      for (nt.push({ x: bn, t: ot }); nt.length > 2 && ot - nt[0].t > er.window; ) nt.shift();
      bn >= Me && T(), it();
    }, Wt = (mt) => {
      if (Pt !== "drag" || mt.pointerId !== oa) return;
      oa = -1, gt.style.cursor = "";
      const ot = xt(bn, 0, Me) / Me, rt = nt[0], $t = rt && mt.timeStamp - rt.t > 0 && mt.timeStamp - rt.t <= er.window * 2 ? (bn - rt.x) / (mt.timeStamp - rt.t) : 0;
      nt = [], mt.type === "pointerup" && (ot >= J.current.threshold || ot >= er.from && $t >= er.speed) ? T() : Pt = "none", it();
    }, Pe = (mt) => {
      if (mt.button !== 0 || Pt === "drag" || !Lt()) return;
      const ot = zt(mt), rt = Ge + Gt.x;
      if (!(ot < rt - 10 || ot > rt + ce + 10)) {
        oe = !0, Pt = "drag", oa = mt.pointerId, In = ot - Gt.x, bn = Gt.x, nt = [{ x: Gt.x, t: mt.timeStamp }];
        try {
          gt.setPointerCapture(mt.pointerId);
        } catch {
        }
        gt.style.cursor = "grabbing", j(), it();
      }
    }, jt = (mt) => {
      if (!Lt()) return;
      const ot = mt.key, rt = ot === "ArrowRight" || ot === "ArrowUp" ? 0.1 : ot === "ArrowLeft" || ot === "ArrowDown" ? -0.1 : ot === "PageUp" ? 0.25 : ot === "PageDown" ? -0.25 : 0, $t = ot === " " || ot === "Enter";
      !rt && !$t && ot !== "Home" && ot !== "End" || (mt.preventDefault(), !(Pt === "drag" || $t && mt.repeat) && (oe = !0, $t ? (Pt = "hold", Nt = xt(Gt.x / Me)) : (Bt = ot === "Home" ? 0 : ot === "End" ? 1 : xt((Pt === "keys" ? Bt : 0) + rt), Pt = "keys", Bt >= 0.999 ? T() : Bt <= 1e-3 && (Pt = "none")), j(), it()));
    }, cn = () => {
      Pt !== "hold" && Pt !== "keys" || (Pt = "none", it());
    }, Xe = (mt) => {
      Pt === "hold" && (mt.key === " " || mt.key === "Enter") && cn();
    };
    Ut.current = {
      unlock: () => {
        Je && (on = !1, Kn = !0, Pt = "none", it());
      },
      wake: () => {
        Za(), it();
      }
    }, gt.addEventListener("pointerdown", Pe), gt.addEventListener("pointermove", Ft), gt.addEventListener("pointerup", Wt), gt.addEventListener("pointercancel", Wt), gt.addEventListener("keydown", jt), gt.addEventListener("keyup", Xe), gt.addEventListener("blur", cn);
    const fn = new IntersectionObserver(([mt]) => {
      ht.visible = mt.isIntersecting, ht.visible && (j(), ht.dirty = !0, it()), Za();
    });
    fn.observe(gt);
    const vn = new ResizeObserver(() => {
      b(), S(), ae && (ht.dirty = !0), it();
    });
    vn.observe(gt), document.fonts?.addEventListener("loadingdone", La);
    const ve = setInterval(() => {
      oe || !J.current.hint || !Lt() || Pt !== "none" || !ht.visible || Ke.matches || document.hidden || (Gt.v = 8 * ce, it());
    }, A2);
    return b(), S(), ie?.add(ht), () => {
      ie?.remove(ht), cancelAnimationFrame(Q), clearInterval(ve), rn.forEach((mt) => mt.cancel()), E.clearRect(0, 0, pt.width, pt.height), fn.disconnect(), vn.disconnect(), document.fonts?.removeEventListener("loadingdone", La), gt.removeEventListener("pointerdown", Pe), gt.removeEventListener("pointermove", Ft), gt.removeEventListener("pointerup", Wt), gt.removeEventListener("pointercancel", Wt), gt.removeEventListener("keydown", jt), gt.removeEventListener("keyup", Xe), gt.removeEventListener("blur", cn), gt.style.cursor = "", delete gt.dataset.glassMoving, delete gt.dataset.glassTraveling, gt.style.removeProperty("--glass-slide-ink"), Ut.current = null;
    };
  }, []);
  const at = tt ? { "data-glass-in": "" } : {}, vt = _ === "pending" ? s ?? "" : _ === "success" ? c ?? "" : "";
  vt && (I.current = vt);
  const Zt = "absolute flex items-center justify-center overflow-hidden px-2", re = "absolute inset-0 flex items-center justify-center opacity-0";
  return /* @__PURE__ */ Ct.jsxs(
    "div",
    {
      ref: ct,
      role: "slider",
      tabIndex: D ? -1 : 0,
      "aria-label": l,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-valuenow": _ === "idle" ? 0 : 100,
      "aria-valuetext": vt || void 0,
      "aria-busy": _ === "pending",
      "aria-disabled": D || _ !== "idle" || void 0,
      "data-glass-host": "",
      "data-state": _,
      "data-disabled": D ? "" : void 0,
      className: `relative isolate block w-full cursor-grab touch-pan-y [-webkit-tap-highlight-color:transparent] rounded-full font-medium whitespace-nowrap text-neutral-600 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 aria-disabled:cursor-default data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 dark:text-neutral-300 ${Y.host} ${K}`,
      children: [
        /* @__PURE__ */ Ct.jsx(fp, {}),
        /* @__PURE__ */ Ct.jsx("canvas", { ref: _t, "aria-hidden": !0, style: { position: "absolute", zIndex: 30, maxWidth: "none", pointerEvents: "none", width: 0, height: 0 } }),
        /* @__PURE__ */ Ct.jsxs("span", { "aria-hidden": !0, "data-glass-slide": "track", className: "absolute inset-y-0 right-0 left-0", children: [
          /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "bed", className: "absolute inset-x-0 -inset-y-2 rounded-full bg-black/[0.06] dark:bg-white/[0.1]", style: { clipPath: ar } }),
          /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "done", className: `absolute inset-0 rounded-full opacity-0 ${w}` }),
          /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "status", className: "absolute top-0 right-full flex h-full items-center pr-3 text-neutral-900 opacity-0 dark:text-white", children: /* @__PURE__ */ Ct.jsx("span", { ...at, children: I.current }, I.current) })
        ] }),
        /* @__PURE__ */ Ct.jsx("span", { "aria-hidden": !0, "data-glass-slide": "label", className: `${Zt} inset-y-0 right-0 ${Y.label} ${H ? "text-red-600 dark:text-red-400" : ""}`, children: V ? (
          // The label dim, and over it the same label lit, under a mask shaped like the band of light.
          // Both wait a band's way off to the left until the shimmer runs (and stay there with reduced motion, where the label is plain).
          /* @__PURE__ */ Ct.jsxs("span", { className: "relative", children: [
            /* @__PURE__ */ Ct.jsx("span", { className: "motion-safe:text-neutral-400 dark:motion-safe:text-neutral-500", children: ft }),
            /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "band", className: "absolute inset-0 [transform:translateX(-75%)] text-black motion-reduce:hidden dark:text-white", style: C2(ft.length), children: /* @__PURE__ */ Ct.jsx("span", { className: "absolute inset-0 [transform:translateX(75%)]", children: ft }) })
          ] })
        ) : ft }),
        /* @__PURE__ */ Ct.jsx("span", { "aria-hidden": !0, "data-glass-slide": "fill", className: `absolute -top-1 left-1 overflow-hidden rounded-full ${Y.fill} ${w}`, style: { clipPath: ar }, children: /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "copy", className: `${Zt} top-1 ${Y.copy}`, children: ft }) }),
        /* @__PURE__ */ Ct.jsxs(
          "span",
          {
            "aria-hidden": !0,
            "data-glass-slide": "thumb",
            className: `absolute top-1 left-1 z-40 flex items-center justify-center text-neutral-900 transition-colors duration-150 ${C ? "[[data-glass-traveling]_&]:text-[color:var(--glass-slide-ink)]" : "dark:[[data-glass-traveling]_&]:text-white"} [&_svg]:shrink-0 ${Y.thumb}`,
            children: [
              /* @__PURE__ */ Ct.jsx(
                "span",
                {
                  "data-glass-slide": "disc",
                  className: "absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgb(0_0_0/0.14),0_3px_8px_rgb(0_0_0/0.12)] [[data-glass-moving]_&]:opacity-0"
                }
              ),
              /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "mark", className: `relative flex ${B ? E2 : ""}`, children: /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "glyph", className: "flex", children: x ?? /* @__PURE__ */ Ct.jsx("svg", { ...yd, strokeWidth: "2.25", children: /* @__PURE__ */ Ct.jsx("path", { "data-glass-slide": "ink", d: nd(0) }) }) }) }),
              /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "spinner", className: re, children: /* @__PURE__ */ Ct.jsx(Y2, {}) }),
              /* @__PURE__ */ Ct.jsx("span", { "data-glass-slide": "check", className: `${re} text-[color:var(--glass-slide-ink)]`, children: /* @__PURE__ */ Ct.jsx("svg", { ...yd, strokeWidth: x ? 2.5 : 2.25, children: /* @__PURE__ */ Ct.jsx("path", { d: nd(1) }) }) })
            ]
          }
        ),
        /* @__PURE__ */ Ct.jsx("span", { role: "status", className: "sr-only", children: vt || (H ? d ?? "" : "") })
      ]
    }
  );
}
var V2 = ip();
const xa = {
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
}, Q2 = 120, Z2 = `#version 300 es
in vec2 aPos;
out vec2 vUV;
void main() {
  vUV = aPos * 0.5 + 0.5;
  vUV.y = 1.0 - vUV.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, K2 = `#version 300 es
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
}`, lr = 0.19;
function $2(l, o, r, s) {
  const c = (m) => m * l * Math.exp(-m / r) + o * Math.exp(-2 * m / r);
  if (l * r / Math.E + o * Math.exp(-96 / r) < lr) return 0;
  if (c(s) >= lr) return s;
  let d = Math.min(r, s);
  if (c(d) < lr) return d;
  let h = s;
  for (let m = 0; m < 24; m++) {
    const v = (d + h) / 2;
    c(v) >= lr ? d = v : h = v;
  }
  return h;
}
let To;
function dp() {
  if (To !== void 0) return To;
  To = null;
  const l = document.createElement("canvas"), o = l.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !1 }), r = document.createElement("canvas"), s = r.getContext("2d");
  if (!o || !s) return null;
  const c = (x, p) => {
    const w = o.createShader(x);
    return w ? (o.shaderSource(w, p), o.compileShader(w), w) : null;
  }, d = c(o.VERTEX_SHADER, Z2), h = c(o.FRAGMENT_SHADER, K2), m = o.createProgram();
  if (!d || !h || !m) return null;
  if (o.attachShader(m, d), o.attachShader(m, h), o.linkProgram(m), !o.getProgramParameter(m, o.LINK_STATUS)) {
    for (const x of [d, h]) o.getShaderParameter(x, o.COMPILE_STATUS) || console.warn("[liquid-glass] gather shader failed to compile", o.getShaderInfoLog(x));
    return null;
  }
  o.useProgram(m), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), o.STATIC_DRAW);
  const v = o.getAttribLocation(m, "aPos");
  o.enableVertexAttribArray(v), o.vertexAttribPointer(v, 2, o.FLOAT, !1, 0, 0), o.uniform1i(o.getUniformLocation(m, "uPage"), 0);
  const y = {};
  for (const x of ["uRes", "uDpr", "uO", "uSpan", "uReach", "uScale", "uGather", "uHaze", "uFront", "uWidth", "uRing", "uLean", "uWave", "uSplit", "uKeep", "uKeepR"]) y[x] = o.getUniformLocation(m, x);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-glass-gather", ""), l.style.cssText = "position:fixed;z-index:2147482999;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    Co?.end(), To = null;
  }), To = { canvas: l, gl: o, at: y, tex: null, tw: 0, th: 0, picture: r, ctx: s }, To;
}
let Co = null;
function J2(l, o, r, s) {
  if (!W2()) return null;
  const c = Uu(), d = dp();
  if (!c || !d) return null;
  const { canvas: h, gl: m, at: v, picture: y, ctx: x } = d, p = Math.max(120, o.span ?? xa.span), w = p * xa.reach, C = Math.max(0, Math.floor(l.x - w)), B = Math.max(0, Math.ceil(o.above ?? 0), Math.floor(l.y - w)), D = Math.min(innerWidth, Math.ceil(l.x + w)), K = Math.min(innerHeight, Math.ceil(l.y + w)), Y = D - C, _ = K - B;
  if (Y < 8 || _ < 8) return null;
  const U = Math.min(2, devicePixelRatio || 1), H = Co?.gather ?? 0;
  Co?.end();
  const L = (A) => A.hasAttribute("data-glass-skip") || !!o.skip?.(A);
  let tt = !1;
  const lt = () => {
    tt = !1, x.setTransform(U, 0, 0, U, 0, 0), x.fillStyle = Rr(document.body), x.fillRect(0, 0, Y, _), No(x, document.body, { origin: { left: C, top: B }, region: { left: C, top: B, right: D, bottom: K }, skip: L, onStale: () => {
      tt = !0;
    } }), m.texSubImage2D(m.TEXTURE_2D, 0, 0, 0, m.RGBA, m.UNSIGNED_BYTE, y), m.generateMipmap(m.TEXTURE_2D);
  }, ct = () => document.getAnimations().some((A) => {
    if (A.playState !== "running") return !1;
    const dt = A.effect?.target;
    if (!dt) return !1;
    for (let Tt = dt; Tt; Tt = Tt.parentElement) if (L(Tt)) return !1;
    const Et = dt.getBoundingClientRect();
    return Et.width > 0 && Et.height > 0 && Et.right > C && Et.left < D && Et.bottom > B && Et.top < K;
  });
  y.width = Math.round(Y * U), y.height = Math.round(_ * U), h.width = y.width, h.height = y.height, h.style.left = `${C}px`, h.style.top = `${B}px`, h.style.width = `${Y}px`, h.style.height = `${_}px`, m.viewport(0, 0, h.width, h.height), m.activeTexture(m.TEXTURE0), !d.tex || d.tw !== y.width || d.th !== y.height ? (d.tex && m.deleteTexture(d.tex), d.tex = m.createTexture(), m.bindTexture(m.TEXTURE_2D, d.tex), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_S, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_WRAP_T, m.CLAMP_TO_EDGE), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MAG_FILTER, m.LINEAR), m.texParameteri(m.TEXTURE_2D, m.TEXTURE_MIN_FILTER, m.LINEAR_MIPMAP_LINEAR), m.texStorage2D(m.TEXTURE_2D, Math.floor(Math.log2(Math.max(y.width, y.height))) + 1, m.RGBA8, y.width, y.height), d.tw = y.width, d.th = y.height) : m.bindTexture(m.TEXTURE_2D, d.tex), lt();
  let _t = performance.now();
  const Ut = xt(p / 600, 0.25, 1), Yt = 0.5 * w / Math.sqrt(xa.tight);
  m.uniform2f(v.uRes, Y, _), m.uniform1f(v.uDpr, U), m.uniform2f(v.uO, l.x - C, l.y - B), m.uniform1f(v.uSpan, p), m.uniform1f(v.uReach, w), m.uniform1f(v.uScale, Ut), m.uniform1f(v.uWidth, Yt);
  const I = xa.pull, $ = xa.falloff * p, wt = (o.haze ?? xa.haze) * Ut;
  m.uniform2f(v.uLean, I, xa.falloff), m.uniform4f(v.uWave, o.haze ?? xa.haze, xa.crest, xa.trough, xa.wake), m.uniform1f(v.uSplit, xa.split);
  const ft = o.keep && parseFloat(getComputedStyle(o.keep).borderTopLeftRadius) || 0;
  let V = "";
  const J = () => {
    const A = o.keep?.getBoundingClientRect(), dt = A ? `${A.left},${A.top},${A.width},${A.height}` : "";
    !A || dt === V || (V = dt, m.uniform4f(v.uKeep, A.left + A.width / 2 - C, A.top + A.height / 2 - B, A.width / 2, A.height / 2), m.uniform1f(v.uKeepR, Math.min(A.width / 2, A.height / 2, ft)));
  };
  m.uniform4f(v.uKeep, 0, 0, 0, 0), m.uniform1f(v.uKeepR, 0), J();
  const at = performance.now();
  let vt = !1, Zt = () => {
  };
  const re = () => {
    vt || (vt = !0, Zt(), removeEventListener("scroll", gt, { capture: !0 }), removeEventListener("resize", re), h.remove(), Co === pt && (Co = null));
  }, gt = () => {
    s?.() || re();
  }, pt = { end: re, gather: H };
  Co = pt;
  let E = !0;
  const Z = () => {
    if (vt) return !1;
    const A = performance.now();
    s?.() || (tt ? lt() : A - _t >= Q2 && (_t = A, ct() && lt())), o.keep?.isConnected && !s?.() && J();
    const dt = r(A - at, H, w);
    if (!dt)
      return re(), !1;
    pt.gather = dt.gather;
    const Et = dt.ring > 0 ? w : $2(Math.abs(dt.gather) * I, Math.abs(dt.haze) * wt, $, w);
    if (Et <= 0)
      return E || (E = !0, m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT)), !0;
    E = !1, m.uniform1f(v.uGather, dt.gather), m.uniform1f(v.uHaze, dt.haze), m.uniform1f(v.uFront, dt.front), m.uniform1f(v.uRing, dt.ring), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT);
    const Tt = Math.max(0, Math.floor((l.x - C - Et - 1) * U)), Ht = Math.min(h.width, Math.ceil((l.x - C + Et + 1) * U)), ut = Math.max(0, Math.floor((l.y - B - Et - 1) * U)), Rt = Math.min(h.height, Math.ceil((l.y - B + Et + 1) * U)), Ue = Ht - Tt < h.width || Rt - ut < h.height;
    return Ue && (m.enable(m.SCISSOR_TEST), m.scissor(Tt, h.height - Rt, Math.max(0, Ht - Tt), Math.max(0, Rt - ut))), m.drawArrays(m.TRIANGLES, 0, 3), Ue && m.disable(m.SCISSOR_TEST), !0;
  };
  return addEventListener("scroll", gt, { capture: !0, passive: !0 }), addEventListener("resize", re), m.clearColor(0, 0, 0, 0), m.clear(m.COLOR_BUFFER_BIT), document.body.appendChild(h), Zt = c.drive(Z), { end: re, canvas: h };
}
function W2() {
  return typeof window > "u" || document.hidden || matchMedia("(prefers-reduced-motion: reduce)").matches ? !1 : !!Uu() && !!dp();
}
const vv = 2;
function P2(l, o = {}) {
  let r = 0, s = 0, c = 0, d = 0, h = !1;
  const m = J2(
    l,
    o,
    (v, y, x) => ({ gather: r, haze: s, front: c * x, ring: d }),
    () => h
  );
  return m && {
    lean: (v, y = v) => {
      r = xt(v, 0, vv), s = xt(y);
    },
    ripple: (v, y) => {
      c = xt(v), d = xt(y, 0, vv);
    },
    still: () => {
      h = !0;
    },
    end: m.end,
    canvas: m.canvas
  };
}
const pv = {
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
function I2(l) {
  const o = {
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
    palette: pv.colorful
  };
  return l !== "center" ? o : {
    ...o,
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
    palette: pv.green,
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
function hp(l) {
  return l.anticipation + Math.max(l.travel * 0.6, l.linger + l.rimFade, l.linger + l.hairlineLinger + l.hairlineFade, l.particleLife);
}
function Bd(l, o, r, s) {
  const c = (d, h, m) => {
    const v = 1 - d;
    return 3 * v * v * d * h + 3 * v * d * d * m + d * d * d;
  };
  return (d) => {
    if (d <= 0) return 0;
    if (d >= 1) return 1;
    let h = 0, m = 1;
    for (let v = 0; v < 24; v++) {
      const y = (h + m) / 2;
      c(y, l, r) < d ? h = y : m = y;
    }
    return c((h + m) / 2, o, s);
  };
}
const mp = Bd(0.22, 1, 0.36, 1);
let Eu = [0.22, 1, 0.36, 1], yv = mp;
function tx(l) {
  const o = l.easeX1 ?? 0.22, r = l.easeY1 ?? 1, s = l.easeX2 ?? 0.36, c = l.easeY2 ?? 1;
  return o === 0.22 && r === 1 && s === 0.36 && c === 1 ? mp : ((o !== Eu[0] || r !== Eu[1] || s !== Eu[2] || c !== Eu[3]) && (Eu = [o, r, s, c], yv = Bd(Math.min(Math.max(o, 0), 1), r, Math.min(Math.max(s, 0), 1), c)), yv);
}
const bv = Bd(0.42, 0, 0.58, 1), wa = (l, o, r) => {
  const s = Math.min(Math.max((r - l) / (o - l), 0), 1);
  return s * s * (3 - 2 * s);
};
function gp() {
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
const xr = 60, ex = 1.4, nx = 0.22, ax = 0.5, lx = 100, ix = 0.45, ox = 0.2, ux = 0.55;
function sx(l, o, r, s, c, d, h) {
  const m = hp(c), v = Math.min(Math.max(l, 0), 1) * m, y = v - c.anticipation, x = wa(0, Math.max(c.anticipation, 1e-3), v), p = Math.min(Math.max(y / c.travel, 0), 1), w = tx(c)(p), C = c.type === "center", B = c.type === "horizontal", D = C ? 1 : ex, K = o.x + o.w / 2, Y = o.y + o.h / 2, _ = Math.min(o.w, o.h) / 2, U = B ? o.h : o.w, H = C ? 0 : Math.max(0, U / 2 - _), L = B ? Math.PI / 2 : 0, tt = Math.cos(L), lt = Math.sin(L);
  let ct = 0;
  const _t = ct * U / 2 * c.orientation, Ut = ct * c.orientation * ix, Yt = L + Ut, I = wa(0, 0.45, w), $ = Math.cos(Yt), wt = Math.sin(Yt);
  let ft = 0;
  for (let Z = 0; Z < 4; Z++) {
    const A = (Z & 1 ? r : 0) - K - _t * tt, dt = (Z & 2 ? s : 0) - Y - _t * lt;
    ft = Math.max(ft, Math.hypot(($ * A + wt * dt) * D, -wt * A + $ * dt));
  }
  const V = ft + (c.swell + xr) * D, J = 1 - wa(ox, ux, p), at = _ + Math.max(c.launchGap, 0), vt = y < 0 ? at + c.inhale * (1 - x) : at + (V + lx - at) * w, Zt = Math.min(ax * Math.max(c.gatherGlow, 0), 1), re = _ - c.rimSoftness, gt = ft + (c.rimSoftness + c.swell) * D, pt = h ?? gp(), E = wa(0, 0.1, w);
  return pt.ox = K + _t * E * tt, pt.oy = Y + _t * E * lt, pt.tilt = L + Ut * E, pt.spine = H * (1 - I), pt.radius = vt, pt.moved = w, pt.squash = 1 + (D - 1) * wa(0, 0.5, w), pt.time = v, pt.energy = wa(0, 0.05, p) * J, pt.swell = c.swell * wa(0, 0.3, w), pt.width = r, pt.height = s, pt.gravity = c.pull * x * (1 - wa(0, nx, y)), pt.glow = y < 0 ? Zt * x : (Zt + (1 - Zt) * wa(0, 0.07, p)) * J, pt.clearRadius = re + (gt - re) * bv((y - c.linger) / Math.max(c.rimFade, 0.01)), pt.hairClearRadius = re + (gt - re) * bv((y - c.linger - c.hairlineLinger) / Math.max(c.hairlineFade, 0.01)), pt.rim = c.rimStrength * wa(0, 0.1, p) * (1 - wa(0.9, 1, v / m)), pt.sparkle = wa(0, Math.max(c.anticipation, 1e-3) * 0.35, v), pt.flying = Math.max(y, 0), pt.launched = y > 0, pt.hasCleared = vt > V, pt.ring = C, pt.sideways = B, pt.hold = C ? _ : 0, pt;
}
const _o = 7, rx = new Float32Array(_o * 3), ad = (l, o, r) => {
  const s = Math.sin(l * o + r) * 43758.5453;
  return s - Math.floor(s);
};
function cx(l, o, r, s, c) {
  const d = Math.max(o / 2 - s, 0), h = Math.max(r / 2 - s, 0), m = 4 * (d + h + 0.5 * Math.PI * s), v = rx;
  for (let y = 0; y < _o; y++) {
    const x = ad(y, 12.9898, 1.3), p = ad(y, 78.233, 4.1), w = ad(y, 39.425, 2.7), C = m * (y + 0.35 * x) / _o + l * (-22 + 44 * p) * (1 + 2 * c), B = m / _o * (0.2 + 0.25 * w), D = (0.25 + 0.3 * c) * Math.sin(l * (1.1 + 1.2 * x) * (1 + c) + y * 2.4);
    v[y * 3] = C, v[y * 3 + 1] = B, v[y * 3 + 2] = (0.2 + 2.6 * p) * (1 + D);
  }
  return v;
}
const fx = 0.22, dx = 0.3, ir = (l, o, r) => {
  const s = Math.sin(l * 12.9898 + o * 78.233 + r * 37.719) * 43758.5453;
  return s - Math.floor(s);
};
function hx(l) {
  const o = [];
  for (let r = 0; r < Math.round(l.particleCount); r++) {
    const s = r + 1, c = (h) => s * h % 1, d = c(0.5497004779);
    o.push({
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
      size: l.particleSize * (0.55 + 0.45 * d * d),
      brightness: 0.3 + 0.7 * c(0.6055512755),
      hop: 0.16 + 0.14 * c(0.1231056256),
      hopOffset: c(0.472135955)
    });
  }
  return o;
}
function mx(l, o, r, s, c = { x: 0, y: 0, a: 0 }) {
  const d = 0.5 + 0.5 * Math.sin(o.time * l.twinkleRate + l.phase), h = l.brightness * (0.7 + 0.3 * d), m = Math.min(Math.max(s.particleSpread, 0), 1), v = r.x + r.w / 2, y = r.y + r.h / 2;
  if (!o.launched) {
    const U = o.time / l.hop + l.hopOffset, H = Math.floor(U), L = U - H, tt = wa(0, 0.25, L) * (1 - wa(0.55, 1, L)), lt = 1 - wa(s.anticipation * 0.75, s.anticipation, o.time), ct = o.sparkle * tt * lt * h * s.gatherDots;
    if (o.ring) {
      const pt = ir(l.index, H, 1) * 2 * Math.PI, E = Math.min(r.w, r.h) / 2 + s.particleGap + s.particleFlight, A = E + Math.max(s.particleReach - E, 0) * ir(l.index, H, 2) - s.particleFlight * L * L;
      return c.x = v + Math.cos(pt) * A, c.y = y + Math.sin(pt) * A, c.a = ct, c;
    }
    const _t = (o.sideways ? r.h : r.w) / 2, Ut = (o.sideways ? r.w : r.h) / 2, Yt = (ir(l.index, H, 1) * 2 - 1) * (_t + 24), I = s.particleGap + s.particleFlight, $ = I + Math.max(s.particleReach - I, 0) * ir(l.index, H, 2), wt = Math.min(r.w, r.h) / 2, ft = Ut + $, V = Math.min(Math.max(Yt, -_t + wt), _t - wt), J = o.sideways ? v + ft : v + Yt, at = o.sideways ? y + Yt : y - ft, vt = (o.sideways ? v + Ut : v + V) - J, Zt = (o.sideways ? y + V : y - Ut) - at, re = Math.max(Math.hypot(vt, Zt), 1), gt = s.particleFlight * L * L;
    return c.x = J + vt / re * gt, c.y = at + Zt / re * gt, c.a = ct, c;
  }
  const p = (1 - wa(l.life * 0.55, l.life, o.flying)) * h, w = l.sway * Math.sin(l.swayRate * o.flying + l.phase) * Math.min(o.flying / 0.25, 1);
  if (o.ring) {
    const U = Math.min(r.w, r.h) / 2, H = U + ((o.radius - U) * l.pace + l.drift * o.flying) * m, L = Math.cos(l.heading), tt = Math.sin(l.heading);
    return c.x = o.ox + L * H - tt * w, c.y = o.oy + tt * H + L * w, c.a = p, c;
  }
  const C = Math.min(r.w, r.h) / 2, B = 1 + fx * o.moved * l.pace * m, D = l.column * (o.sideways ? r.h : r.w) / 2 * B + w, K = (C + (o.radius - C) * l.pace * m) * (1 - dx * l.column * l.column) + l.drift * o.flying * m, Y = Math.cos(o.tilt), _ = Math.sin(o.tilt);
  return c.x = o.ox + Y * D + _ * K, c.y = o.oy + _ * D - Y * K, c.a = p, c;
}
function ld(l) {
  const o = (v) => {
    const y = v / 255;
    return y <= 0.04045 ? y / 12.92 : Math.pow((y + 0.055) / 1.055, 2.4);
  }, [r, s, c] = [o(l[0]), o(l[1]), o(l[2])], d = Math.cbrt(0.4122214708 * r + 0.5363325363 * s + 0.0514459929 * c), h = Math.cbrt(0.2119034982 * r + 0.6806995451 * s + 0.1073969566 * c), m = Math.cbrt(0.0883024619 * r + 0.2817188376 * s + 0.6299787005 * c);
  return [0.2104542553 * d + 0.793617785 * h - 0.0040720468 * m, 1.9779984951 * d - 2.428592205 * h + 0.4505937099 * m, 0.0259040371 * d + 0.7827717662 * h - 0.808675766 * m];
}
const id = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`, gx = `#version 300 es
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
}`, vx = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform float uLod;
out vec4 outColor;
void main() { outColor = textureLod(uTex, vUv, uLod); }`, px = `#version 300 es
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
uniform vec3 uLumps[${_o}];
out vec4 outColor;

const float coverZone = ${xr.toFixed(1)};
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
  for (int i = 0; i < ${_o}; i++) {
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
}`, yx = `#version 300 es
in vec3 aDot;
uniform vec2 uSize;
uniform float uPoint;
out float vA;
void main() {
  vec2 clip = vec2(aDot.x / uSize.x * 2.0 - 1.0, 1.0 - aDot.y / uSize.y * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  gl_PointSize = uPoint;
  vA = aDot.z;
}`, bx = `#version 300 es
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
function xv(l, o, r) {
  const s = l.createShader(o);
  if (l.shaderSource(s, r), l.compileShader(s), !l.getShaderParameter(s, l.COMPILE_STATUS))
    throw new Error(`${o === l.VERTEX_SHADER ? "vertex" : "fragment"} shader: ${l.isContextLost() ? "context lost" : l.getShaderInfoLog(s)}`);
  return s;
}
function or(l, o, r) {
  const s = l.createProgram();
  if (l.attachShader(s, xv(l, l.VERTEX_SHADER, o)), l.attachShader(s, xv(l, l.FRAGMENT_SHADER, r)), l.bindAttribLocation(s, 0, "aPos"), l.bindAttribLocation(s, 0, "aDot"), l.linkProgram(s), !l.getProgramParameter(s, l.LINK_STATUS)) throw new Error(l.getProgramInfoLog(s) || "link");
  const c = /* @__PURE__ */ new Map();
  return { p: s, loc: (h) => (c.has(h) || c.set(h, l.getUniformLocation(s, h)), c.get(h)) };
}
const xx = ["uC0", "uC1", "uC2", "uR0", "uR1", "uR2"], Li = 7;
function wv(l) {
  const o = l;
  return {
    w: o.naturalWidth || o.videoWidth || o.displayWidth || o.width || 1,
    h: o.naturalHeight || o.videoHeight || o.displayHeight || o.height || 1
  };
}
class wx {
  constructor(o, r = {}) {
    this.canvas = o, this.screens = { content: null, revealed: null }, this.blank = null, this.sizePt = { w: 1, h: 1 }, this.farBlur = -1, this.field = new Float32Array(19), this.dotsSize = 0, this.pal = new Float32Array(27), this.palKey = null, this.ahead = new Float32Array(3), this.behind = new Float32Array(3), this.scratches = /* @__PURE__ */ new Map(), this.alpha = !!r.alpha;
    const s = o.getContext("webgl2", {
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
    this.main = or(s, id, px), this.blur = or(s, id, gx), this.copy = or(s, id, vx), this.dot = or(s, yx, bx), this.quad = s.createBuffer(), s.bindBuffer(s.ARRAY_BUFFER, this.quad), s.bufferData(s.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), s.STATIC_DRAW), this.dots = s.createBuffer();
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
  has(o) {
    return !!this.screens[o];
  }
  texture(o, r, s, c = !1) {
    const d = this.gl, h = d.createTexture();
    return d.bindTexture(d.TEXTURE_2D, h), d.pixelStorei(d.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), s ? d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, d.RGBA, d.UNSIGNED_BYTE, s) : d.texImage2D(d.TEXTURE_2D, 0, d.RGBA, o, r, 0, d.RGBA, d.UNSIGNED_BYTE, null), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_MIN_FILTER, c ? d.LINEAR_MIPMAP_LINEAR : d.LINEAR), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_MAG_FILTER, d.LINEAR), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_WRAP_S, d.CLAMP_TO_EDGE), d.texParameteri(d.TEXTURE_2D, d.TEXTURE_WRAP_T, d.CLAMP_TO_EDGE), c && d.generateMipmap(d.TEXTURE_2D), h;
  }
  target(o, r) {
    const s = this.gl, c = this.texture(o, r), d = s.createFramebuffer();
    return s.bindFramebuffer(s.FRAMEBUFFER, d), s.framebufferTexture2D(s.FRAMEBUFFER, s.COLOR_ATTACHMENT0, s.TEXTURE_2D, c, 0), { tex: c, fb: d, w: o, h: r };
  }
  drop(o) {
    o && (this.gl.deleteTexture(o.tex), this.gl.deleteFramebuffer(o.fb));
  }
  quadDraw(o) {
    const r = this.gl;
    r.useProgram(o.p), r.bindBuffer(r.ARRAY_BUFFER, this.quad), r.enableVertexAttribArray(0), r.vertexAttribPointer(0, 2, r.FLOAT, !1, 0, 0), r.drawArrays(r.TRIANGLE_STRIP, 0, 4);
  }
  /** A blurred copy of `sharp` into `into` (made, or remade at a new size):
      downsampled so the kernel stays short, then blurred along x and y.
      `sigmaPt` is the blur radius in points. */
  blurred(o, r, s, c, d) {
    const h = this.gl, m = r / this.sizePt.w, v = c * m, y = Math.max(1, Math.round(v / 5)), x = Math.max(1, Math.round(r / y)), p = Math.max(1, Math.round(s / y));
    let w = d;
    (!w || w.w !== x || w.h !== p) && (this.drop(w), w = this.target(x, p));
    const C = this.scratch(x, p);
    h.viewport(0, 0, x, p), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.activeTexture(h.TEXTURE0), h.bindTexture(h.TEXTURE_2D, o), h.useProgram(this.copy.p), h.uniform1i(this.copy.loc("uTex"), 0), h.uniform1f(this.copy.loc("uLod"), Math.log2(y)), this.quadDraw(this.copy);
    const B = v / y;
    return h.useProgram(this.blur.p), h.uniform1i(this.blur.loc("uTex"), 0), h.uniform1f(this.blur.loc("uSigma"), Math.max(B, 0.01)), h.bindFramebuffer(h.FRAMEBUFFER, C.fb), h.bindTexture(h.TEXTURE_2D, w.tex), h.uniform2f(this.blur.loc("uStep"), 1 / x, 0), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, w.fb), h.bindTexture(h.TEXTURE_2D, C.tex), h.uniform2f(this.blur.loc("uStep"), 0, 1 / p), this.quadDraw(this.blur), h.bindFramebuffer(h.FRAMEBUFFER, null), w;
  }
  scratch(o, r) {
    const s = `${o}x${r}`;
    let c = this.scratches.get(s);
    return c || (c = this.target(o, r), this.scratches.set(s, c)), c;
  }
  /** A screen — any picture WebGL can read, drawn at the backing resolution —
        with its blurred copies. `widthPt` × `heightPt` is the wave's area.
  
        With only the content given, both sides of the wave show it, as both
        sides of the app's wave show the same morphing view; give the revealed
        screen too and the wave carries one into the other. Called again while
        a screen changes: the textures are refilled in place. */
  setScreen(o, r, s, c, d = "content") {
    if (!this.ok) return;
    const h = this.gl, { w: m, h: v } = wv(o);
    this.sizePt.w = r, this.sizePt.h = s;
    let y = this.screens[d];
    y && (y.w !== m || y.h !== v) && (this.dropScreen(y), y = null), y ? (h.bindTexture(h.TEXTURE_2D, y.sharp), h.pixelStorei(h.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), h.texImage2D(h.TEXTURE_2D, 0, h.RGBA, h.RGBA, h.UNSIGNED_BYTE, o), h.generateMipmap(h.TEXTURE_2D)) : y = { sharp: this.texture(m, v, o, !0), near: null, far: null, w: m, h: v }, y.near = this.blurred(y.sharp, y.w, y.h, Li, y.near), y.far = this.blurred(y.sharp, y.w, y.h, Math.max(c, Li), y.far), this.screens[d] = y, this.farBlur = c;
  }
  /** The wave's area in points, where no screen has said it: a renderer
      over a page can draw the colour alone. */
  setSize(o, r) {
    this.sizePt.w = Math.max(o, 1), this.sizePt.h = Math.max(r, 1);
  }
  /** Lets a screen go: the revealed one, to go back to one screen on both
      sides, or the content, to draw the colour alone. */
  clearScreen(o) {
    this.ok && (this.dropScreen(this.screens[o]), this.screens[o] = null);
  }
  dropScreen(o) {
    o && (this.gl.deleteTexture(o.sharp), this.drop(o.near), this.drop(o.far));
  }
  /** Writes `source` over part of a screen, its top left corner at pixel
      (x, y): a part of the element that changes while the wave is out, such
      as a canvas animating under it. Call `reblur` once the frame's patches
      are in, so the blurred copies carry them too. */
  patchScreen(o, r, s, c) {
    if (!this.ok) return;
    const d = this.screens[o];
    if (!d) return;
    const { w: h, h: m } = wv(r);
    if (s < 0 || c < 0 || s + h > d.w || c + m > d.h) return;
    const v = this.gl;
    v.bindTexture(v.TEXTURE_2D, d.sharp), v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), v.texSubImage2D(v.TEXTURE_2D, 0, s, c, v.RGBA, v.UNSIGNED_BYTE, r), v.generateMipmap(v.TEXTURE_2D);
  }
  /** Remakes a screen's blurred copies from its sharp one, after patches. */
  reblur(o) {
    if (!this.ok) return;
    const r = this.screens[o];
    r && (r.near = this.blurred(r.sharp, r.w, r.h, Li, r.near), r.far = this.blurred(r.sharp, r.w, r.h, Math.max(this.farBlur, Li), r.far));
  }
  /** Remake the far copies when the style's blur radius moves. */
  setBlur(o) {
    if (!(!this.ok || o === this.farBlur)) {
      this.farBlur = o;
      for (const r of [this.screens.content, this.screens.revealed])
        r && (r.far = this.blurred(r.sharp, r.w, r.h, Math.max(o, Li), r.far));
    }
  }
  /** Empties the canvas: over a page, the page alone shows. */
  clear() {
    if (!this.ok) return;
    const o = this.gl;
    o.bindFramebuffer(o.FRAMEBUFFER, null), o.viewport(0, 0, this.canvas.width, this.canvas.height), o.clearColor(0, 0, 0, 0), o.clear(o.COLOR_BUFFER_BIT);
  }
  /** A single clear texel, bound where a screen is missing. */
  blankTexture() {
    if (!this.blank) {
      const o = this.gl;
      this.blank = o.createTexture(), o.bindTexture(o.TEXTURE_2D, this.blank), o.texImage2D(o.TEXTURE_2D, 0, o.RGBA, 1, 1, 0, o.RGBA, o.UNSIGNED_BYTE, new Uint8Array(4)), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MIN_FILTER, o.NEAREST), o.texParameteri(o.TEXTURE_2D, o.TEXTURE_MAG_FILTER, o.NEAREST);
    }
    return this.blank;
  }
  /** One frame. `front` null draws the content at rest — or, over a page,
        nothing: the page is the picture.
  
        Without a content screen an opaque renderer has nothing to draw; one
        over a page draws the colour, the rim and the dots alone. */
  render(o, r, s, c, d = {}) {
    if (!this.ok) return;
    const h = this.screens.content;
    if (!h && !this.alpha) return;
    if (!o && this.alpha) {
      this.clear();
      return;
    }
    const m = d.same ? h : this.screens.revealed ?? h, v = this.gl, y = this.canvas.width, x = this.canvas.height;
    v.bindFramebuffer(v.FRAMEBUFFER, null), v.viewport(0, 0, y, x), v.disable(v.BLEND);
    const p = this.main;
    v.useProgram(p.p);
    const w = h ? null : this.blankTexture();
    for (let H = 0; H < 6; H++) {
      const L = H < 3 ? h : m, tt = L ? H % 3 === 0 ? L.sharp : H % 3 === 1 ? L.near.tex : L.far.tex : w;
      v.activeTexture(v.TEXTURE0 + H), v.bindTexture(v.TEXTURE_2D, tt), v.uniform1i(p.loc(xx[H]), H);
    }
    v.uniform2f(p.loc("uSize"), this.sizePt.w, this.sizePt.h), v.uniform2f(p.loc("uPx"), y, x);
    const C = !!o;
    if (v.uniform1i(p.loc("uLive"), C ? 1 : 0), !o) {
      v.uniform1i(p.loc("uRevealed"), 0), this.quadDraw(p);
      return;
    }
    const B = h ? Math.min(Math.max(d.gain ?? 1, 0), 1) : 0, D = o.energy * B, K = o.gravity * B, Y = this.field;
    Y[0] = o.ox, Y[1] = o.oy, Y[2] = o.spine, Y[3] = o.radius, Y[4] = o.squash, Y[5] = o.time, Y[6] = D, Y[7] = o.swell, Y[8] = o.width, Y[9] = o.height, Y[10] = K, Y[11] = o.glow, Y[12] = o.clearRadius, Y[13] = o.rim, Y[14] = o.tilt, Y[15] = o.ring ? 1 : 0, Y[16] = o.hold, Y[17] = o.launched ? 1 : 0, Y[18] = o.hairClearRadius, v.uniform1fv(p.loc("uF"), Y);
    const _ = D > 0;
    v.uniform1i(p.loc("uContent"), o.hasCleared ? 0 : 1), v.uniform1i(p.loc("uRevealed"), o.launched ? 1 : 0), v.uniform1i(p.loc("uLens"), _ || K > 0 ? 1 : 0), v.uniform1i(p.loc("uSame"), d.same || m === h ? 1 : 0), v.uniform1i(p.loc("uRound"), d.round ? 1 : 0), v.uniform1f(p.loc("uFloor"), Math.min(Math.max(d.floor ?? (this.alpha ? 0 : 1), 0), 1)), v.uniform1f(p.loc("uRelease"), Math.max(d.release ?? 0, 0)), v.uniform1f(p.loc("uAmplitude"), r.amplitude), v.uniform1f(p.loc("uLensWidth"), r.lensWidth), v.uniform1f(p.loc("uAberration"), r.aberration), v.uniform1f(p.loc("uBlur"), _ ? Math.max(r.blur, Li) : 0), v.uniform1f(p.loc("uBlurAhead"), r.blurAhead), v.uniform1f(p.loc("uBlurBehind"), r.blurBehind), v.uniform1f(p.loc("uNear"), Li);
    const U = Math.min(r.palette.colors.length, 9);
    if (this.palKey !== r.palette) {
      this.palKey = r.palette;
      for (let H = 0; H < U; H++) this.pal.set(ld(r.palette.colors[H]), H * 3);
      this.ahead.set(ld(r.palette.ahead)), this.behind.set(ld(r.palette.behind));
    }
    if (v.uniform3fv(p.loc("uPal"), this.pal), v.uniform1i(p.loc("uPalCount"), Math.max(U, 1)), v.uniform3fv(p.loc("uAhead"), this.ahead), v.uniform3fv(p.loc("uBehind"), this.behind), v.uniform1f(p.loc("uLead"), r.lead), v.uniform1f(p.loc("uTail"), r.tail), v.uniform1f(p.loc("uStrength"), r.strength), v.uniform1f(p.loc("uRimWidth"), r.rimWidth), v.uniform1f(p.loc("uRimSoftness"), r.rimSoftness), v.uniform1f(p.loc("uCorner"), r.cornerRadius), v.uniform1f(p.loc("uUneven"), r.rimUnevenness), v.uniform1f(p.loc("uPulse"), r.rimPulse), v.uniform1f(p.loc("uHairW"), r.hairlineWidth), v.uniform1f(p.loc("uHairO"), r.hairlineOpacity), v.uniform1f(p.loc("uHairWhite"), r.hairlineWhite), v.uniform3fv(p.loc("uLumps"), s), this.quadDraw(p), c && c.count > 0) {
      const H = this.dot;
      v.enable(v.BLEND), v.blendFunc(v.ONE, v.ONE_MINUS_SRC_ALPHA), v.useProgram(H.p), v.uniform2f(H.loc("uSize"), this.sizePt.w, this.sizePt.h);
      const L = y / this.sizePt.w;
      v.uniform1f(H.loc("uScale"), L), v.uniform1f(H.loc("uPoint"), Math.ceil((r.particleSize + 1) * L) + 2), v.bindBuffer(v.ARRAY_BUFFER, this.dots), this.dotsSize < c.data.length && (v.bufferData(v.ARRAY_BUFFER, c.data.byteLength, v.DYNAMIC_DRAW), this.dotsSize = c.data.length), v.bufferSubData(v.ARRAY_BUFFER, 0, c.data, 0, c.count * 3), v.enableVertexAttribArray(0), v.vertexAttribPointer(0, 3, v.FLOAT, !1, 0, 0), v.drawArrays(v.POINTS, 0, c.count), v.disable(v.BLEND);
    }
  }
  /** Draws a frame nobody sees. A driver puts off the last of the work on a
      program until it first draws with it, and that would otherwise land in
      the first frame of the first wave. Call it with the screens in, at
      rest: the canvas is left clear. */
  prime(o, r, s, c, d = {}) {
    if (!this.ok) return;
    const h = this.gl;
    h.enable(h.SCISSOR_TEST), h.scissor(0, 0, 1, 1), this.render(o, r, s, c, d), h.disable(h.SCISSOR_TEST), this.clear();
  }
  /* Frees the textures and programs, but keeps the context: React's strict
     mode mounts the same canvas again straight after, and a lost context
     would not come back. The canvas going away frees it. */
  dispose() {
    if (!this.ok) return;
    const o = this.gl;
    this.dropScreen(this.screens.content), this.dropScreen(this.screens.revealed), this.screens = { content: null, revealed: null }, this.blank && o.deleteTexture(this.blank), this.blank = null;
    for (const r of this.scratches.values()) this.drop(r);
    this.scratches.clear();
    for (const r of [this.main, this.blur, this.copy, this.dot]) o.deleteProgram(r.p);
    o.deleteBuffer(this.quad), o.deleteBuffer(this.dots);
  }
}
const Sx = ["top", "bottom", "left", "right", "center"], vp = {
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
}, Ex = `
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
`, pp = 200, wr = ["pointerdown", "wheel", "keydown"], Mx = `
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
let Ro;
function Rx() {
  if (Ro !== void 0) return Ro;
  Ro = null;
  const l = document.createElement("canvas"), o = l.getContext("webgl", { alpha: !0, antialias: !1, premultipliedAlpha: !0 });
  if (!o) return null;
  const r = (v, y) => {
    const x = o.createShader(v);
    return x ? (o.shaderSource(x, y), o.compileShader(x), x) : null;
  }, s = r(o.VERTEX_SHADER, Mx), c = r(o.FRAGMENT_SHADER, Tx), d = o.createProgram();
  if (!s || !c || !d) return null;
  if (o.attachShader(d, s), o.attachShader(d, c), o.linkProgram(d), !o.getProgramParameter(d, o.LINK_STATUS))
    return console.warn("[sweep] the band shader failed to compile", o.getShaderInfoLog(c)), null;
  o.useProgram(d), o.bindBuffer(o.ARRAY_BUFFER, o.createBuffer()), o.bufferData(o.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), o.STATIC_DRAW);
  const h = o.getAttribLocation(d, "a");
  o.enableVertexAttribArray(h), o.vertexAttribPointer(h, 2, o.FLOAT, !1, 0, 0);
  const m = {};
  for (const v of ["uRes", "uTime", "uProgress", "uAlpha", "uTight", "uTravel", "uHue", "uBrightness", "uSwell", "uCurve", "uCenter", "uFrom", "uOrigin", "uEdge", "uWake", "uLine", "uDots", "uDpr", "uLinger", "uUnder", "uUnderR", "uUnderA", "uDusk", "uTones", "uStops", "uC0", "uC1", "uC2", "uC3", "uPalA", "uPalB", "uPalC", "uPalD"]) m[v] = o.getUniformLocation(d, v);
  return l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0", l.addEventListener("webglcontextlost", () => {
    l.remove(), Ro = void 0;
  }), yp(), Ro = { canvas: l, gl: o, at: m, hue: Math.random() * 0.4, born: performance.now() }, Ro;
}
function yp() {
  if (document.querySelector("style[data-sweep-css]")) return;
  const l = document.createElement("style");
  l.setAttribute("data-sweep-css", ""), l.textContent = Ex, document.head.appendChild(l);
}
function Sr(l) {
  const o = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_ELEMENT);
  let r = o.nextNode();
  for (; r; ) {
    let s = !0;
    if (!l.has(r) && !r.hasAttribute("data-glass-gather") && !r.hasAttribute("data-sweep-band")) {
      const c = getComputedStyle(r), d = c.getPropertyValue("view-transition-name");
      d && d !== "none" && (r.setAttribute("data-sweep-unnamed", ""), l.add(r)), s = c.display !== "none";
    }
    r = s ? o.nextNode() : Ax(o);
  }
}
function Ax(l) {
  do
    if (l.nextSibling()) return l.currentNode;
  while (l.parentNode());
  return null;
}
function bp(l) {
  for (const o of l) o.removeAttribute("data-sweep-unnamed");
  l.clear();
}
let Mu;
const Cx = 393 * 852, zx = 9e6, _x = { anticipation: 0, pull: 0, inhale: 0, gatherGlow: 0, gatherDots: 0 };
function Ox() {
  if (Mu !== void 0) return Mu;
  Mu = null;
  const l = document.createElement("canvas"), o = new wx(l, { alpha: !0 });
  if (!o.ok) return null;
  l.setAttribute("aria-hidden", "true"), l.setAttribute("data-glass-skip", ""), l.setAttribute("data-sweep-band", ""), l.style.cssText = "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;margin:0";
  const r = () => {
    const c = document.createElement("canvas");
    return c.setAttribute("aria-hidden", "true"), c.setAttribute("data-glass-skip", ""), c.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none", c;
  }, s = { canvas: l, renderer: o, pictures: [r(), r()], cut: null };
  l.addEventListener("webglcontextlost", () => {
    l.remove();
    for (const c of s.pictures) c.remove();
    Mu = void 0;
  }), yp();
  try {
    const c = document.createElement("style");
    c.setAttribute("data-sweep-cut", ""), document.head.appendChild(c);
    const d = c.sheet;
    d && (d.insertRule("html[data-sweep]::view-transition-old(root) {}", 0), d.insertRule("html[data-sweep]::view-transition-new(sweep-lean) {}", 1), s.cut = [d.cssRules[0], d.cssRules[1]]);
  } catch {
  }
  return Mu = s, s;
}
const Nx = (l) => {
  const [o, r, s] = wp(l);
  return [o * 255, r * 255, s * 255];
}, ur = (l, o, r) => [l[0] + (o[0] - l[0]) * r, l[1] + (o[1] - l[1]) * r, l[2] + (o[2] - l[2]) * r];
function Dx(l, o) {
  if (l) {
    const [s, c, d, h] = [0, 1, 2, 3].map((m) => Nx(l[m % l.length]));
    return { colors: [c, d, s, h, c, ur(d, h, 0.5), ur(c, s, 0.5)], ahead: h, behind: s };
  }
  const r = (s) => [0, 1, 2].map((c) => xt(o.a[c] + o.b[c] * Math.cos(2 * Math.PI * (o.c[c] * s + o.d[c]))) * 255);
  return { colors: [0, 1, 2, 3, 4, 5, 6].map((s) => r(s / 7)), ahead: ur(r(0.2), [255, 255, 255], 0.45), behind: ur(r(0.7), [0, 0, 0], 0.3) };
}
function Bx({ point: l, keep: o, under: r, span: s, above: c, work: d, change: h, S: m, from: v, colors: y, taken: x, engine: p, w }) {
  qi = !0;
  const C = o instanceof HTMLElement ? o : null, B = C?.contains(document.activeElement) ? document.activeElement : null;
  C && (C.inert = !0);
  const D = () => {
    !C || !C.inert || (C.inert = !1, B?.isConnected && document.activeElement === document.body && B.focus({ preventScroll: !0 }));
  }, { canvas: K, renderer: Y, pictures: _ } = w, U = document.documentElement, H = innerWidth, L = innerHeight, tt = x?.lean.canvas.isConnected ? x : null;
  let lt = tt ? tt.lean : Ep(l, s, o, c);
  const ct = tt?.gather ?? 0, _t = tt?.haze ?? 0, Ut = Mp(o, l, m.sink, ct), Yt = () => m.beat > 0 ? Oo(m.beat) : void 0, I = v === "center", $ = I ? "center" : v === "left" || v === "right" ? "horizontal" : "vertical", wt = v === "right", ft = v === "top", V = xt(Math.sqrt(H * L / Cx), 0.6, 2.2), J = H / V, at = L / V, vt = I2($), Zt = vt;
  for (const [nt, Nt] of Object.entries({ ..._x, ...m.wave })) typeof Nt == "number" && Number.isFinite(Nt) && (Zt[nt] = Nt);
  vt.palette = Dx(y, m.palette), vt.cornerRadius = 0, vt.hairlineWidth /= Math.sqrt(V), vt.particleSize /= Math.sqrt(V);
  const re = hp(vt), gt = hx(vt), pt = { data: new Float32Array(gt.length * 3), count: 0 }, E = gp(), Z = { x: 0, y: 0, a: 0 }, A = I && r?.isConnected ? r.getBoundingClientRect() : null, dt = wt ? H - l.x : l.x, Et = ft ? L - l.y : l.y;
  let Tt;
  if (I) Tt = A && A.width > 0 ? { x: A.left, y: A.top, w: A.width, h: A.height } : { x: dt - 29 * V, y: Et - 29 * V, w: 58 * V, h: 58 * V };
  else if ($ === "horizontal") {
    const nt = Math.min(L * 0.5, 240 * V);
    Tt = { x: -20 * V, y: Et - nt / 2, w: 40 * V, h: nt };
  } else {
    const nt = Math.min(H - 48 * V, 345 * V);
    Tt = { x: dt - nt / 2, y: L - 20 * V, w: nt, h: 40 * V };
  }
  const Ht = { x: Tt.x / V, y: Tt.y / V, w: Tt.w / V, h: Tt.h / V }, ut = Math.min(2, devicePixelRatio || 1, Math.sqrt(zx / (H * L))), Rt = Math.max(1, Math.round(H * ut)), Ue = Math.max(1, Math.round(L * ut)), st = (nt) => nt.hasAttribute("data-glass-skip") || nt === o, Mn = (nt, Nt) => {
    const Bt = _[nt];
    Bt.isConnected || document.body.appendChild(Bt), (Bt.width !== Rt || Bt.height !== Ue) && (Bt.width = Rt, Bt.height = Ue);
    const oe = Bt.getContext("2d");
    return oe ? (oe.setTransform(wt ? -ut : ut, 0, 0, ft ? -ut : ut, wt ? Rt : 0, ft ? Ue : 0), oe.globalAlpha = 1, oe.fillStyle = Rr(document.body), oe.fillRect(0, 0, H, L), No(oe, document.body, { origin: { left: 0, top: 0 }, region: { left: 0, top: 0, right: H, bottom: L }, skip: st }), Y.setScreen(Bt, J, at, vt.blur, Nt), !0) : !1;
  };
  K.width = Rt, K.height = Ue, K.style.width = `${H}px`, K.style.height = `${L}px`, K.style.transform = wt || ft ? `scale(${wt ? -1 : 1}, ${ft ? -1 : 1})` : "", Y.clear();
  const Re = (nt = 0, Nt = 0) => {
    const Bt = E.radius - xr;
    if (Bt <= 0) return "none";
    const oe = [], ae = (Vt, Kt) => oe.push(`${(Vt - nt).toFixed(1)}px ${(Kt - Nt).toFixed(1)}px`);
    for (const [Vt, Kt] of [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]]) ae(Vt * H, Kt * L);
    const xe = Math.cos(E.tilt), Gt = Math.sin(E.tilt);
    for (let Vt = 0; Vt <= 56; Vt++) {
      const Kt = Vt / 56 * Math.PI * 2, qe = ((Math.cos(Kt) >= 0 ? E.spine : -E.spine) + Bt * Math.cos(Kt)) / E.squash, Ve = Bt * Math.sin(Kt), tn = (E.ox + xe * qe - Gt * Ve) * V, xn = (E.oy + Gt * qe + xe * Ve) * V;
      ae(wt ? H - tn : tn, ft ? L - xn : xn);
    }
    return `polygon(evenodd, ${oe.join(", ")})`;
  }, Ae = xr + vt.swell + 12;
  let Ot = "waiting";
  const It = performance.now();
  let de = 0, ie = 0, Ke = 0, Tn = 1, be = { gather: ct, haze: _t }, ce = !1, Ge = null, Me = null;
  const Fe = /* @__PURE__ */ new Set(), $e = () => {
    for (const nt of w.cut ?? []) nt.style.clipPath = "";
  }, mn = () => {
    const nt = !!Ge && !E.hasCleared;
    Ge?.skipTransition(), lt?.end(), lt = null, D(), nt && ce && (ce = !1, Mn(1, "content"));
  }, Pt = (nt) => {
    mn(), nt instanceof PointerEvent && nt.isPrimary && nt.button === 0 && Sp(nt);
  }, Je = () => {
    Ge = null, Me?.cancel(), Me = null, $e();
    for (const nt of wr) removeEventListener(nt, Pt, !0);
    U.removeAttribute("data-sweep"), bp(Fe), o?.removeAttribute("data-sweep-kept"), Ot === "run" && mn();
  }, on = () => {
    Ke = performance.now(), Tn = be.gather, Ot = "run";
  }, Kn = (nt) => nt.catch(() => {
  }).then(() => {
    mn(), ce = !1, Mn(0, "content"), requestAnimationFrame(on);
  }), bn = () => {
    Ot = "turn", lt?.still(), Mn(0, "content"), document.body.appendChild(K), Sr(Fe), U.setAttribute("data-sweep", ""), A && o?.setAttribute("data-sweep-kept", "");
    let nt = Promise.resolve(), Nt = !1;
    const Bt = document.startViewTransition(async () => {
      nt = Promise.resolve().then(h), Nt = !await Promise.race([nt.then(() => !0, () => !0), Oo(pp).then(() => !1)]), Nt || (ce = Mn(1, "revealed"), Sr(Fe));
    });
    Ge = Bt, Bt.finished.catch(() => {
    }).then(Je), Bt.ready.then(
      () => {
        if (Nt) {
          Bt.skipTransition(), Kn(nt);
          return;
        }
        if (A)
          try {
            Me = U.animate({ opacity: [1, 0] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" }), Me.pause();
          } catch {
          }
        for (const oe of wr) addEventListener(oe, Pt, { capture: !0, passive: !0 });
        on();
      },
      () => {
        Kn(nt);
      }
    );
  }, In = () => {
    lt?.end(), lt = null, Ut.end(), Ge?.skipTransition(), $e(), Y.lost || Y.clear(), K.remove(), qi = !1, D();
  };
  Promise.all([d, Oo(m.gather)]).then(Yt).then(
    () => {
      de = performance.now(), ie = be.gather, Ot = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    In
  );
  const oa = A ? Math.max(...[A.left, A.right].flatMap((nt) => [A.top, A.bottom].map((Nt) => Math.hypot(nt - (A.left + A.width / 2), Nt - (A.top + A.height / 2))))) : 0;
  return p.drive(() => {
    if (!qi) return !1;
    const nt = performance.now();
    let { gather: Nt, haze: Bt } = be;
    if (Ot === "waiting" || Ot === "snap") {
      const oe = xt((nt - It) / (m.gather + m.beat));
      if (Nt = ct + Math.max(0, m.hold - ct) * ll(oe) * oe, Bt = _t, Ot === "snap") {
        const ae = Math.max(m.strike, ie), xe = ae > 0 ? m.snap * (1 - ie / ae) : 0, Gt = xe > 0 ? xt((nt - de) / xe) : 1;
        if (Nt = ie + (ae - ie) * xp(Gt), Bt = _t + (1 - _t) * ll(Gt), Gt >= 1)
          return be = { gather: Nt, haze: Bt }, lt?.lean(Nt, Bt), Ut.to(Nt), bn(), !0;
      }
    } else if (Ot === "run") {
      if (Y.lost)
        return In(), !1;
      const oe = nt - Ke, ae = xt(oe / (re * 1e3)), xe = Math.max(0, 1 - oe / Math.max(1, m.letGo)) ** 2;
      if (Nt = Tn * xe, Bt = Math.min(1, Tn) * xe, ae >= 1)
        return In(), !1;
      if (sx(ae, Ht, J, at, vt, null, E), Ge) {
        if (E.hasCleared) mn();
        else if (w.cut) {
          w.cut[0].style.clipPath = Re();
          const Vt = lt?.canvas.getBoundingClientRect();
          w.cut[1].style.clipPath = Vt ? Re(Vt.left, Vt.top) : "";
        }
        Me && (Me.currentTime = ll(xt((E.radius * V - oa - 24) / (0.3 * L))) * 1e3);
      }
      let Gt = 0;
      for (const Vt of gt)
        mx(Vt, E, Ht, vt, Z), !(Z.a <= 2e-3) && (pt.data[Gt * 3] = Z.x, pt.data[Gt * 3 + 1] = Z.y, pt.data[Gt * 3 + 2] = Math.floor(Vt.size * 10) + Math.min(Z.a, 0.999), Gt++);
      pt.count = Gt, Y.setSize(J, at), Y.setBlur(vt.blur), Y.render(E, vt, cx(ae * re, J, at, 0, vt.rimPulse), pt, { floor: 0, gain: 1, round: !0, same: !ce, release: ce ? Ae : 0 });
    }
    return be = { gather: Nt, haze: Bt }, lt?.lean(Nt, Bt), Ut.to(Nt), !0;
  }), !0;
}
const ll = (l) => l * l * (3 - 2 * l), xp = (l) => 1 - (1 - l) ** 3, wp = (l) => {
  const o = l.replace("#", ""), r = parseInt(o.length === 3 ? o.replace(/./g, "$&$&") : o, 16) || 0;
  return [(r >> 16) / 255, (r >> 8 & 255) / 255, (r & 255) / 255];
}, Oo = (l) => new Promise((o) => setTimeout(o, l));
function Sp(l) {
  const o = (c) => {
    if (s(), c.target !== document.documentElement) return;
    const d = document.elementFromPoint(l.clientX, l.clientY);
    !(d instanceof HTMLElement) || d === document.documentElement || (c.stopImmediatePropagation(), d.closest("a[href], button, input, select, textarea, summary, [tabindex]")?.focus({ preventScroll: !0 }), d.click());
  }, r = setTimeout(() => s(), 1500), s = () => {
    clearTimeout(r), removeEventListener("click", o, !0);
  };
  addEventListener("click", o, !0);
}
function Ux({ zone: l, along: o, lag: r, center: s, sideways: c, far: d }) {
  const v = r + l, y = Math.ceil((v + l + 1.5 * o) / 4), x = y * 4, p = document.createElement("canvas");
  p.width = c ? y : 96, p.height = c ? 96 : y;
  const w = p.getContext("2d");
  if (!w) return null;
  const C = w.createImageData(p.width, p.height);
  for (let K = 0; K < 96; K++) {
    const Y = xt(((K + 0.5) / 96 - s) / 0.5, -1, 1), _ = v - r * Y * Y;
    for (let U = 0; U < y; U++) {
      const H = xt(((U + 0.5) * 4 - _ + l) / (2 * l)), L = d ? y - 1 - U : U;
      C.data[(c ? K * p.width + L : L * p.width + K) * 4 + 3] = Math.round(255 * H * H * (3 - 2 * H));
    }
  }
  w.putImageData(C, 0, 0);
  const B = p.toDataURL("image/png"), D = new Image();
  return D.src = B, D.decode?.().catch(() => {
  }), { url: B, length: x, crest: v, read: D };
}
let qi = !1;
const Lx = () => typeof document < "u" && !document.hidden && typeof document.startViewTransition == "function" && !matchMedia("(prefers-reduced-motion: reduce)").matches, Ep = (l, o, r, s) => P2(l, { span: o ?? Math.min(innerWidth, innerHeight), keep: r, above: s, skip: r && ((c) => c === r) });
function Mp(l, o, r, s) {
  const c = r > 0 && l instanceof HTMLElement ? l : null;
  if (!c) return { to: (m) => {
  }, end: () => {
  } };
  const d = c.getBoundingClientRect(), h = { origin: c.style.transformOrigin, transform: c.style.transform };
  return c.style.transformOrigin = `${o.x - d.left}px ${o.y - d.top}px`, {
    to: (m) => {
      c.style.transform = `scale(${(1 / (1 + r * xa.pull * Math.max(0, m - s))).toFixed(4)})`;
    },
    end: () => {
      c.style.transformOrigin = h.origin, c.style.transform = h.transform;
    }
  };
}
let Sv = null;
function kx({ at: l, keep: o, under: r = o, span: s, above: c, tune: d, work: h, change: m, ...v }) {
  const y = { ...vp, ...d }, x = v.from ?? y.from, p = v.colors !== void 0 ? v.colors : y.colors, w = Sv;
  Sv = null;
  const C = Lx() && !qi ? Uu() : null, B = C && (v.look ?? y.look) === "wave" ? Ox() : null;
  if (C && B) return Bx({ point: l, keep: o, under: r, span: s, above: c, work: h, change: m, S: y, from: x, colors: p?.length ? p : null, taken: w, engine: C, w: B });
  const D = C && Rx();
  if (!C || !D)
    return w?.lean.end(), !1;
  qi = !0;
  const K = o instanceof HTMLElement ? o : null, Y = K?.contains(document.activeElement) ? document.activeElement : null;
  K && (K.inert = !0);
  const { canvas: _, gl: U, at: H } = D, L = document.documentElement, tt = innerWidth, lt = innerHeight, ct = Math.min(2, devicePixelRatio || 1), _t = w?.lean.canvas.isConnected ? w : null;
  let Ut = _t ? _t.lean : Ep(l, s, o, c);
  const Yt = _t?.gather ?? 0, I = _t?.haze ?? 0, $ = Mp(o, l, y.sink, Yt), wt = () => y.beat > 0 ? Oo(y.beat) : void 0, ft = p?.length ? p : null, V = x === "center", J = x === "left" || x === "right", at = x === "bottom" || x === "right", vt = y.wake > 0 && !!ft, Zt = Math.max(0.2, y.linger), re = vt ? Zt : Math.max(0.2, Math.sqrt(4.6 / y.tight)), gt = Math.hypot(Math.max(l.x, tt - l.x), Math.max(l.y, lt - l.y)) / lt, pt = V ? { start: 0, end: gt + re } : { start: -0.2, end: 1 + re + y.curve }, E = xt(J ? l.y / lt : l.x / tt), Z = (nt, Nt) => {
    const Bt = at ? 1 - Nt : Nt;
    return J ? [Bt * tt, nt * lt] : [nt * tt, Bt * lt];
  }, A = (nt, Nt = 0, Bt = 0) => {
    const oe = pt.start + (pt.end - pt.start) * nt, ae = [], xe = (Gt, Vt) => ae.push(`${(Gt - Nt).toFixed(1)}px ${(Vt - Bt).toFixed(1)}px`);
    if (V) {
      const Gt = [[-0.02, -0.02], [1.02, -0.02], [1.02, 1.02], [-0.02, 1.02], [-0.02, -0.02]];
      for (const [Vt, Kt] of Gt) xe(Vt * tt, Kt * lt);
      for (let Vt = 0; Vt <= 48; Vt++) {
        const Kt = Vt / 48 * Math.PI * 2;
        xe(l.x + Math.cos(Kt) * oe * lt, l.y + Math.sin(Kt) * oe * lt);
      }
      return `polygon(evenodd, ${ae.join(", ")})`;
    }
    for (let Gt = 0; Gt <= 32; Gt++) {
      const Vt = -0.02 + 1.04 * Gt / 32, Kt = xt((Vt - E) / 0.5, -1, 1);
      xe(...Z(Vt, oe - y.curve * Kt * Kt));
    }
    return xe(...Z(1.02, oe + 3)), xe(...Z(-0.02, oe + 3)), `polygon(${ae.join(", ")})`;
  }, dt = J ? tt : lt, Et = V ? 0 : Math.max(0, y.soft) * 0.5 * dt / Math.sqrt(y.tight), Tt = Et > 0 ? Ux({ zone: Et, along: dt, lag: y.curve * dt, center: E, sideways: J, far: at }) : null, Ht = ((V ? gt : 1 + y.curve + Et / dt) - pt.start) / (pt.end - pt.start);
  _.width = Math.round(tt * ct), _.height = Math.round(lt * ct), _.style.width = `${tt}px`, _.style.height = `${lt}px`, U.viewport(0, 0, _.width, _.height), U.uniform2f(H.uRes, _.width, _.height), U.uniform1f(H.uTight, y.tight), U.uniform2f(H.uTravel, pt.start, pt.end), U.uniform1f(H.uHue, D.hue), U.uniform1f(H.uBrightness, L.getAttribute("data-theme") === "dark" ? y.dim : y.brightness), U.uniform1f(H.uSwell, y.swell), U.uniform1f(H.uCurve, y.curve), U.uniform1f(H.uCenter, E), U.uniform1f(H.uFrom, Sx.indexOf(x)), U.uniform2f(H.uOrigin, l.x * ct, l.y * ct), U.uniform1f(H.uEdge, y.edge * ct), U.uniform1f(H.uTones, y.tones), U.uniform1f(H.uWake, y.wake * ct), U.uniform1f(H.uLine, Math.max(0.5, y.line) * ct), U.uniform1f(H.uDots, y.dots), U.uniform1f(H.uDpr, ct), U.uniform1f(H.uLinger, Zt);
  const ut = V && r ? r.getBoundingClientRect() : null, Rt = () => {
    const nt = r?.isConnected ? r.getBoundingClientRect() : null;
    if (!r || !nt || nt.width <= 0) return;
    const Nt = Math.min(nt.width / 2, nt.height / 2, parseFloat(getComputedStyle(r).borderTopLeftRadius) || 0);
    U.uniform4f(H.uUnder, (nt.left + nt.width / 2) * ct, (nt.top + nt.height / 2) * ct, nt.width / 2 * ct, nt.height / 2 * ct), U.uniform1f(H.uUnderR, Nt * ct);
  };
  U.uniform4f(H.uUnder, 0, 0, 0, 0), ut && Rt();
  const Ue = ut ? Math.max(Math.hypot(ut.left - l.x, ut.top - l.y), Math.hypot(ut.right - l.x, ut.top - l.y), Math.hypot(ut.left - l.x, ut.bottom - l.y), Math.hypot(ut.right - l.x, ut.bottom - l.y)) : 0, st = [(Ue + 24) / (pt.end * lt), (Ue + 24) / (pt.end * lt) + 0.3 / pt.end].map((nt) => xt(nt, 0, 0.98)), Mn = (nt) => 1 - ll(xt((nt - st[0]) / Math.max(1e-3, st[1] - st[0])));
  if (U.uniform1f(H.uStops, ft ? 1 : 0), ft) for (let nt = 0; nt < 4; nt++) U.uniform3f(H[`uC${nt}`], ...wp(ft[nt % ft.length]));
  const { a: Re, b: Ae, c: Ot, d: It } = y.palette;
  U.uniform3f(H.uPalA, Re[0], Re[1], Re[2]), U.uniform3f(H.uPalB, Ae[0], Ae[1], Ae[2]), U.uniform3f(H.uPalC, Ot[0], Ot[1], Ot[2]), U.uniform3f(H.uPalD, It[0], It[1], It[2]), U.clearColor(0, 0, 0, 0), U.clear(U.COLOR_BUFFER_BIT), document.body.appendChild(_);
  const de = y.hold >= y.strike;
  let ie = "waiting";
  const Ke = performance.now();
  let Tn = 0, be = 0, ce = 0, Ge = 1, Me = 1, Fe = { gather: Yt, haze: I, progress: 0, strength: 0 }, $e = null, mn = [];
  const Pt = /* @__PURE__ */ new Set(), Je = () => {
    $e?.skipTransition(), Ut?.end(), Ut = null;
  }, on = (nt) => {
    Je(), nt instanceof PointerEvent && nt.isPrimary && nt.button === 0 && Sp(nt);
  }, Kn = () => {
    $e = null;
    for (const nt of mn) nt.cancel();
    mn = [];
    for (const nt of wr) removeEventListener(nt, on, !0);
    L.removeAttribute("data-sweep"), bp(Pt), o?.removeAttribute("data-sweep-kept"), ie === "run" && Je();
  }, bn = () => {
    ce = performance.now(), Ge = Fe.strength, Me = Fe.gather, ie = "run";
  }, In = () => {
    ie = "turn", Ut?.still(), Sr(Pt), L.setAttribute("data-sweep", ""), ut && o?.setAttribute("data-sweep-kept", "");
    let nt = Promise.resolve(), Nt = !1;
    const Bt = document.startViewTransition(async () => {
      nt = Promise.resolve().then(m), Nt = !await Promise.race([nt.then(() => !0, () => !0), Oo(pp).then(() => !1)]), Nt || Sr(Pt);
    });
    $e = Bt, Bt.finished.catch(() => {
    }).then(Kn), Bt.ready.then(
      () => {
        if (Nt) {
          Bt.skipTransition(), nt.catch(() => {
          }).then(() => {
            Je(), requestAnimationFrame(bn);
          });
          return;
        }
        const oe = (Vt, Kt = 0, qe = 0) => {
          try {
            const Ve = L.animate({ clipPath: [A(0, Kt, qe), A(1, Kt, qe)] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Vt });
            Ve.pause(), mn.push(Ve);
          } catch {
          }
        }, ae = (Vt, Kt = 0, qe = 0) => {
          if (!Tt) return !1;
          try {
            const Ve = (An) => {
              const un = (pt.start + (pt.end - pt.start) * An) * dt - Tt.crest, en = at ? dt - un - Tt.length : un;
              return J ? `${(en - Kt).toFixed(1)}px ${-qe}px` : `${-Kt}px ${(en - qe).toFixed(1)}px`;
            }, tn = J ? `${Tt.length}px ${lt}px` : `${tt}px ${Tt.length}px`, xn = `url("${Tt.url}")`, qt = L.animate(
              { maskImage: [xn, xn], maskSize: [tn, tn], maskRepeat: ["no-repeat", "no-repeat"], maskPosition: [Ve(0), Ve(1)] },
              { duration: 1e3, fill: "both", easing: "linear", pseudoElement: Vt }
            );
            return qt.pause(), mn.push(qt), !0;
          } catch {
            return !1;
          }
        }, xe = (Vt, Kt = 0, qe = 0) => {
          ae(Vt, Kt, qe) || oe(Vt, Kt, qe);
        };
        xe("::view-transition-old(root)");
        const Gt = Ut?.canvas.getBoundingClientRect();
        if (Gt && xe("::view-transition-new(sweep-lean)", Gt.left, Gt.top), ut)
          try {
            const Vt = L.animate({ opacity: [1, 1, 0, 0], offset: [0, st[0], st[1], 1] }, { duration: 1e3, fill: "both", easing: "linear", pseudoElement: "::view-transition-old(sweep-keep)" });
            Vt.pause(), mn.push(Vt);
          } catch {
          }
        for (const Vt of wr) addEventListener(Vt, on, { capture: !0, passive: !0 });
        bn();
      },
      // No transition after all (the browser skipped it): the band still runs, over the new page.
      () => nt.catch(() => {
      }).then(() => {
        Je(), bn();
      })
    );
  }, oa = () => {
    Ut?.end(), Ut = null, $.end(), $e?.skipTransition(), _.remove(), qi = !1, K && (K.inert = !1, Y?.isConnected && document.activeElement === document.body && Y.focus({ preventScroll: !0 }));
  };
  return Promise.all([h, Oo(y.gather)]).then(wt).then(
    () => {
      Tn = performance.now(), be = Fe.gather, ie = "snap";
    },
    // The work failed: the page is let go and nothing turns.
    oa
  ), C.drive(() => {
    if (!qi) return !1;
    const nt = performance.now();
    let { gather: Nt, haze: Bt, progress: oe, strength: ae } = Fe, xe = { along: 0, ring: 0 };
    if (ie === "waiting" || ie === "snap") {
      const Gt = xt((nt - Ke) / (y.gather + y.beat));
      if (Nt = Yt + Math.max(0, y.hold - Yt) * ll(Gt) * Gt, Bt = de ? Math.max(I, Math.min(1, Nt)) : I, ae = (de ? 1 : 0.55) * ll(Gt), oe = y.peek * ll(Gt), ie === "snap") {
        const Vt = Math.max(y.strike, be), Kt = Vt > 0 ? y.snap * (1 - be / Vt) : 0, qe = Kt > 0 ? xt((nt - Tn) / Kt) : 1;
        Nt = be + (Vt - be) * xp(qe), Bt = I + (1 - I) * ll(qe), ae = Math.max(ae, ll(qe)), qe >= 1 && In();
      }
    } else if (ie === "run") {
      const Gt = nt - ce, Vt = xt(Gt / y.run), Kt = Math.max(0, 1 - Gt / y.release) ** 2;
      Nt = Me * Kt, Bt = Math.min(1, Me) * Kt;
      const qe = y.rippleRun > 0 ? xt(Gt / y.rippleRun) : 1;
      xe = { along: xa.peek + (1 - xa.peek) * (1 - (1 - qe) ** 2.4), ring: y.ripple * (1 - qe) ** 1.2 * ll(xt(Gt / y.ramp)) }, oe = y.peek + (1 - y.peek) * (1 - (1 - Vt) ** 2.4), ae = (vt ? 1 - ll(xt((Vt - 0.7) / 0.3)) : (1 - Vt) ** 1.2) * (Ge + (1 - Ge) * ll(xt(Gt / y.ramp)));
      for (const Ve of mn) Ve.currentTime = xt(oe) * 1e3;
      if ($e && oe >= Ht && Je(), Vt >= 1)
        return oa(), !1;
    }
    return Fe = { gather: Nt, haze: Bt, progress: oe, strength: ae }, Ut?.lean(Nt, Bt), $.to(Nt), Ut?.ripple(xe.along, xe.ring), U.uniform1f(H.uTime, (nt - D.born) / 1e3), U.uniform1f(H.uProgress, oe), U.uniform1f(H.uAlpha, xt(ae * y.alpha, 0, 1.5)), U.uniform1f(H.uUnderA, ie === "run" ? Mn(oe) : 1), U.uniform1f(H.uDusk, xt(y.dusk) * xt(Nt)), ut && Rt(), U.clear(U.COLOR_BUFFER_BIT), U.drawArrays(U.TRIANGLE_STRIP, 0, 4), !0;
  }), !0;
}
function Hx(l, o = vp.from) {
  const r = l.getBoundingClientRect(), s = o === "center" && l.matches('[role="slider"]'), c = { x: s ? r.right - r.height / 2 : r.left + r.width / 2, y: r.top + r.height / 2 };
  let d = 0;
  for (const x of document.querySelectorAll("[data-sweep-above]")) d = Math.max(d, x.getBoundingClientRect().bottom);
  const h = d < c.y ? d : 0, m = o === "top" ? { x: c.x, y: h } : o === "bottom" ? { x: c.x, y: innerHeight } : o === "left" ? { x: 0, y: c.y } : o === "right" ? { x: innerWidth, y: c.y } : c, v = o === "center" && d < c.y ? (c.y - d) / xa.reach : 1 / 0, y = s && l.querySelector('[data-glass-slide="disc"]') || l;
  return { at: m, keep: l.closest("[data-sweep-keep]") ?? l, under: y, span: Math.min(innerWidth, innerHeight, v), above: h, from: o };
}
const qx = {
  sm: { host: "h-8 pl-4 text-[13px]", drop: "size-8 [&_svg]:size-3.5", apart: 52, merged: 30, cap: 32 },
  md: { host: "h-10 pl-5 text-sm", drop: "size-10 [&_svg]:size-4", apart: 65, merged: 36, cap: 40 },
  lg: { host: "h-12 pl-6 text-[15px]", drop: "size-12 [&_svg]:size-[18px]", apart: 78, merged: 42, cap: 48 }
}, Xx = {
  // Text follows the glass's own tone once it draws, so it reads on any backdrop.
  clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
  tinted: ""
}, Ev = { duration: 0.25, gap: 0.01 }, Gx = 0.25, jx = 0.54, Yx = 0.6, Fx = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`, sr = (l) => `linear-gradient(${l},transparent,#000 8px,#000 calc(100% - 8px),transparent)`, Vx = {
  maskImage: `${sr("to right")},${sr("to bottom")}`,
  maskComposite: "intersect",
  WebkitMaskImage: `${sr("to right")},${sr("to bottom")}`,
  WebkitMaskComposite: "source-in"
}, Mv = { scale: "var(--glass-bend, 1)" }, od = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none", Ud = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": !0 }, Qx = () => /* @__PURE__ */ Ct.jsxs("svg", { ...Ud, strokeWidth: "2", children: [
  /* @__PURE__ */ Ct.jsx("path", { d: "M4 12h14" }),
  /* @__PURE__ */ Ct.jsx("path", { d: "m11 5 7 7-7 7" })
] }), Zx = () => /* @__PURE__ */ Ct.jsx("svg", { ...Ud, strokeWidth: "2.5", "data-glass-spin": "", children: /* @__PURE__ */ Ct.jsx("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }) }), Kx = () => /* @__PURE__ */ Ct.jsx("svg", { ...Ud, strokeWidth: "2.5", children: /* @__PURE__ */ Ct.jsx("path", { "data-glass-draw": "", d: "M4.5 12.75l6 6 9-13.5" }) });
function $x({
  children: l,
  onAction: o,
  onActionError: r,
  pendingLabel: s,
  successLabel: c,
  errorLabel: d,
  resetAfter: h = 0,
  resetKey: m,
  icon: v,
  sweep: y = !1,
  material: x = "clear",
  size: p = "md",
  tint: w,
  disabled: C = !1,
  className: B = "",
  type: D = "button",
  ...K
}) {
  const Y = qx[p], [_, U] = St.useState("idle"), [H, L] = St.useState(!1), [tt, lt] = St.useState(!1), [ct, _t] = St.useState(), [Ut, Yt] = St.useState(0), I = St.useRef(null), $ = St.useRef(!0), wt = _ === "pending" ? s ?? l : _ === "success" ? c ?? l : H ? d ?? l : l;
  St.useEffect(() => {
    const gt = I.current;
    if (!gt) return;
    const pt = new ResizeObserver(() => _t(gt.offsetWidth));
    return pt.observe(gt), () => pt.disconnect();
  }, []), St.useEffect(() => ($.current = !0, () => {
    $.current = !1;
  }), []), St.useEffect(() => {
    if (_ !== "success" || !h) return;
    const gt = setTimeout(() => U("idle"), h);
    return () => clearTimeout(gt);
  }, [_, h]);
  const ft = St.useRef(0), V = St.useRef(m);
  St.useEffect(() => {
    Object.is(V.current, m) || (V.current = m, ft.current++, U("idle"), L(!1));
  }, [m]);
  const J = (gt) => {
    if (_ !== "idle" || C) return;
    const pt = ++ft.current, E = () => $.current && pt === ft.current;
    lt(!0), L(!1), U("pending");
    const Z = new Promise((ut) => ut(o())), A = () => {
      E() && (U("success"), Yt((ut) => ut + 1));
    }, dt = (ut) => {
      E() && (U("idle"), L(!0)), r?.(ut);
    }, Et = y === !0 ? {} : y || null;
    if (!Et) return void Z.then(A, dt);
    const Tt = () => {
      let ut;
      return V2.flushSync(() => {
        A(), ut = Et.change?.();
      }), ut;
    }, Ht = Hx(gt, Et.from);
    x === "clear" && (Ht.under = null), kx({ ...Ht, colors: Et.colors, look: Et.look, tune: Et.tune, work: Z, change: Tt }) ? Z.catch(dt) : Z.then(Tt, dt);
  }, at = tt ? { "data-glass-in": "" } : {}, vt = typeof wt == "string", Zt = tt ? vt ? Ev.duration + Ev.gap * Math.max(0, Array.from(wt).length - 1) : Gx : 0, re = Math.max(Zt, tt ? jx : 0) + Yx;
  return /* @__PURE__ */ Ct.jsxs(
    "button",
    {
      type: D,
      "data-glass-host": "",
      "data-glass-tempo": "quick",
      "data-state": _,
      "aria-busy": _ === "pending",
      "aria-disabled": _ !== "idle" || void 0,
      disabled: C,
      onClick: (gt) => J(gt.currentTarget),
      style: { paddingRight: Y.merged },
      className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default ${Y.host} ${Xx[x]} ${B}`,
      ...K,
      children: [
        /* @__PURE__ */ Ct.jsx(s2, { material: x, tint: w, droplet: _ === "idle" ? "apart" : "merged", pulse: Ut, pulseHold: re }),
        /* @__PURE__ */ Ct.jsx("style", { href: "liquid-glass-letters", precedence: "default", children: Fx }),
        /* @__PURE__ */ Ct.jsxs("span", { "aria-hidden": !0, className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${od}`, style: { width: ct, ...Vx, ...Mv }, children: [
          /* @__PURE__ */ Ct.jsx("span", { ref: I, className: "invisible absolute", children: wt }),
          vt ? /* @__PURE__ */ Ct.jsx("span", { children: Array.from(wt, (gt, pt) => /* @__PURE__ */ Ct.jsx("span", { ...tt ? { "data-glass-letter": "" } : {}, style: { "--glass-c": pt }, children: gt }, pt)) }, _) : /* @__PURE__ */ Ct.jsx("span", { ...at, children: wt }, _)
        ] }),
        /* @__PURE__ */ Ct.jsx("span", { "aria-hidden": !0, className: `shrink-0 transition-[width] ${od}`, style: { width: _ === "idle" ? Y.apart - Y.merged : 0 } }),
        _ === "idle" && /* @__PURE__ */ Ct.jsx("span", { "aria-hidden": !0, "data-glass-fallback": "", className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20", style: { right: Y.cap } }),
        /* @__PURE__ */ Ct.jsx("span", { "aria-hidden": !0, "data-glass-drop": "", className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${od} ${Y.drop}`, style: { ...Mv, translate: _ === "idle" ? void 0 : "-3px" }, children: /* @__PURE__ */ Ct.jsx("span", { className: "flex", ...at, children: _ === "pending" ? /* @__PURE__ */ Ct.jsx(Zx, {}) : _ === "success" ? /* @__PURE__ */ Ct.jsx(Kx, {}) : v ?? /* @__PURE__ */ Ct.jsx(Qx, {}) }, _) }),
        /* @__PURE__ */ Ct.jsx("span", { className: "sr-only", children: l }),
        /* @__PURE__ */ Ct.jsx("span", { role: "status", className: "sr-only", children: _ === "pending" ? s ?? "" : _ === "success" ? c ?? "" : H ? d ?? "" : "" })
      ]
    }
  );
}
var Tv = !1;
function Jx(l) {
  l();
}
var gr = /* @__PURE__ */ new WeakMap();
function Rv(l, o) {
  gr.get(l)?.();
  const r = l.getAnimations?.({ subtree: !0 }).filter(Av), s = r?.every((h) => bd(h) !== l);
  if (l.setAttribute("data-starting-style", ""), r && s)
    for (const h of l.getAnimations({ subtree: !0 }))
      Av(h) && !r.some((m) => Wx(h, m)) && h.finish();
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
var Av = (l) => "transitionProperty" in l, bd = (l) => l.effect?.target, Wx = (l, o) => bd(l) === bd(o) && l.transitionProperty === o.transitionProperty;
function Cv(l) {
  return l.split(",").map((o) => {
    const r = parseFloat(o) || 0;
    return o.trim().endsWith("ms") ? r / 1e3 : r;
  });
}
function Px(l) {
  return Math.max(
    zv(getComputedStyle(l)),
    zv(getComputedStyle(l, "::backdrop"))
  );
}
function zv(l) {
  const o = (r, s, c = "1") => {
    const d = Cv(r), h = Cv(s), m = c.split(",").map((v) => v.trim() === "infinite" ? 1 : parseFloat(v) || 1);
    return d.map(
      (v, y) => (v * (m[y % m.length] ?? 1) + (h[y % h.length] ?? 0)) * 1e3
    );
  };
  return Math.max(
    0,
    ...o(l.transitionDuration, l.transitionDelay),
    ...o(
      l.animationDuration,
      l.animationDelay,
      l.animationIterationCount
    )
  );
}
function Ix(l) {
  let o = 0;
  for (const r of l) {
    const s = r.effect?.getComputedTiming(), c = Number(s?.endTime);
    !s || !Number.isFinite(c) || (o = Math.max(o, c - (Number(s.localTime) || 0)));
  }
  return o;
}
function tw(l, o) {
  let r = !1;
  const s = l.getAnimations({ subtree: !0 }), c = () => {
    r || (r = !0, clearTimeout(d), o());
  }, d = s.length ? setTimeout(c, Math.max(Px(l), Ix(s)) + 50) : void 0;
  return s.length ? Promise.allSettled(s.map((h) => h.finished)).then(
    c
  ) : Jx(c), () => {
    r = !0, clearTimeout(d);
  };
}
function ew(l, o) {
  gr.get(l)?.(), l.removeAttribute("data-starting-style"), l.setAttribute("data-ending-style", "");
  const r = l.hasAttribute("inert");
  l.setAttribute("inert", "");
  const s = l.ownerDocument?.defaultView?.MutationObserver;
  let c = !1;
  const d = s && new s(() => c = !0);
  d?.observe(l, { attributeFilter: ["inert"] });
  let h = 0;
  const m = () => {
    cancelAnimationFrame(h), gr.delete(l), l.removeAttribute("data-ending-style"), c ||= !!d?.takeRecords().length, d?.disconnect(), c || l.toggleAttribute("inert", r);
  };
  let v = !1;
  const y = tw(l, () => {
    if (!v)
      return m(), o();
    gr.set(l, m), h = requestAnimationFrame(() => {
      h = requestAnimationFrame(m);
    }), o();
  });
  return v = !0, () => {
    y(), m();
  };
}
var Lu = /* @__PURE__ */ new WeakMap(), mi, vr = !1;
function nw(l) {
  l();
}
function aw(l) {
  const o = mi, r = { starts: [] };
  mi = r;
  let s;
  try {
    s = l();
  } finally {
    mi = o;
  }
  return Lu.set(s, r), o ? o.starts.push(() => (xd(s), () => Ld(s))) : !vr && typeof document < "u" && xd(s), s;
}
function lw(l) {
  const o = vr;
  vr = !0;
  try {
    return l();
  } finally {
    vr = o;
  }
}
function Tp(l) {
  mi && mi.starts.push(l);
}
function iw(l, o) {
  const r = mi, s = { starts: [] };
  mi = s;
  try {
    o();
  } finally {
    mi = r;
  }
  const c = Lu.get(l);
  if (c) {
    c.starts.push(...s.starts);
    for (const d of c.stops ? s.starts : []) {
      const h = d();
      h && c.stops.push(h);
    }
  }
}
function xd(l) {
  const o = Lu.get(l);
  if (!o || o.stops)
    return;
  const r = o.stops = [];
  for (const s of o.starts) {
    const c = s();
    c && r.push(c);
  }
}
function Ld(l) {
  const o = Lu.get(l), r = o?.stops;
  r && (o.stops = void 0, r.forEach((s) => s()));
}
function ow(l) {
  Ld(l), Lu.delete(l);
}
var uw = /* @__PURE__ */ Symbol.for("ui-sdk.controller.attach"), sw = /* @__PURE__ */ Symbol.for("ui-sdk.controller.detach");
function _v(l, o) {
  l?.[uw]?.(o);
}
function Ov(l, o) {
  l?.[sw]?.(o);
}
function rw(l, o) {
  let r = l.options().controller, s = !1;
  Tp(() => (s = !0, _v(r, o), () => {
    s = !1, Ov(r, o);
  })), l.onOptions(({ controller: c }) => {
    c !== r && (Ov(r, o), r = c, s && _v(c, o));
  });
}
var wd = /* @__PURE__ */ new WeakMap();
function cw(l, o) {
  let r = wd.get(l);
  r || wd.set(l, r = []), r.push(o);
}
function fw(l, o, r) {
  cw(l.store, {
    from: "options",
    keys: o,
    derive: r
  });
}
function dw(l, o, r, s) {
  const c = wd.get(l);
  if (!c)
    return r;
  let d = r ?? {};
  for (const h of c) {
    if (!r && h.from === "state")
      continue;
    const m = { ...s, ...d }, v = h.from === "state" ? l.view(m, () => h.derive(m)) : h.derive(d, s, o);
    d = { ...d };
    for (const y of h.keys)
      v && y in v ? d[y] = v[y] : h.from === "state" && (d[y] = m[y]);
  }
  return r || Object.keys(d).length ? d : void 0;
}
var hw = /* @__PURE__ */ new Set([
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
]), fi;
function mw(l, o) {
  if (fi === "agent")
    return fi;
  if (hw.has(l))
    return "programmatic";
  if (o) {
    const r = o();
    return r === "programmatic" && fi ? fi : r;
  }
  return fi ?? "programmatic";
}
function Rp(l, o) {
  const r = fi;
  fi = l;
  try {
    return o();
  } finally {
    fi = r;
  }
}
function gw(l, o, r = !0) {
  if (!r)
    return { ...l, source: o };
  let s = !1;
  return {
    ...l,
    source: o,
    cancel: () => {
      s = !0;
    },
    get canceled() {
      return s;
    }
  };
}
var Er = /* @__PURE__ */ new Set();
function vw(l) {
  Er.add(l), queueMicrotask(() => {
    Er.delete(l) && l();
  });
}
function pw() {
  for (const l of Er)
    Er.delete(l), l();
}
var Nv = () => globalThis[/* @__PURE__ */ Symbol.for("ui-sdk.styles@1")] ??= /* @__PURE__ */ new WeakMap(), ud = /* @__PURE__ */ new WeakMap();
function Ap(l) {
  if (ud.has(l))
    return ud.get(l);
  let o;
  for (let s = l; s && !o; s = s.defaultView?.frameElement?.ownerDocument)
    o = s.head?.querySelector('meta[property="csp-nonce"]');
  const r = o ? o.nonce || o.getAttribute("nonce") || "" : null;
  return ud.set(l, r), r;
}
function yw(l, o, r) {
  if (!l.head)
    return;
  const s = l.defaultView;
  Ap(l) === "" && s && "adoptedStyleSheets" in l ? xw(l, s, o, r) : bw(l, o, r);
}
var sd = /* @__PURE__ */ new WeakMap();
function bw(l, o, r) {
  const s = l.getElementById(o);
  if (s) {
    if (sd.get(s) === r)
      return;
    s.textContent !== r && (s.textContent = r), sd.set(s, r);
    return;
  }
  const c = l.createElement("style");
  c.id = o;
  const d = Ap(l);
  d && (c.nonce = d), c.textContent = r, sd.set(c, r);
  const h = l.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');
  h.length ? h[h.length - 1].after(c) : l.head.prepend(c);
}
function xw(l, o, r, s) {
  let c = Nv().get(l);
  c || Nv().set(l, c = /* @__PURE__ */ new Map());
  let d = c.get(r);
  d || c.set(r, d = { sheet: new o.CSSStyleSheet(), css: "" }), d.css !== s && (d.sheet.replaceSync(s), d.css = s), l.adoptedStyleSheets.includes(d.sheet) || (l.adoptedStyleSheets = [...l.adoptedStyleSheets, d.sheet]);
}
function ww(l) {
  yw(
    l,
    "ui-sdk-hidden",
    '@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }'
  );
}
function Sw(l, o, r, s) {
  return l.addEventListener(o, r, s), () => l.removeEventListener(o, r, s);
}
function Ew(l) {
  const o = "nativeEvent" in l ? l.nativeEvent : l;
  return o.isComposing === !0 || o.keyCode === 229;
}
var Mr = /* @__PURE__ */ new WeakSet();
function Xi(l, o) {
  return Object.is(l, o) ? !0 : !Array.isArray(l) || !Array.isArray(o) || l.length !== o.length || Mr.has(l) || Mr.has(o) ? !1 : l.every((r, s) => Object.is(r, o[s]));
}
var Dv = (l) => {
  if (typeof l != "object" || l === null)
    return !1;
  const o = Object.getPrototypeOf(l);
  return o === Object.prototype || o === null;
};
function Mw(l, o) {
  return Sd(l, o, void 0);
}
function Sd(l, o, r) {
  if (Object.is(l, o))
    return !0;
  const s = Array.isArray(l) && Array.isArray(o);
  if (!s && !(Dv(l) && Dv(o)))
    return !1;
  if (r) {
    for (let d = 0; d < r.length; d += 2)
      if (r[d] === l && r[d + 1] === o)
        return !0;
  }
  const c = r ?? [];
  c.push(l, o);
  try {
    if (s) {
      const v = l, y = o;
      if (v.length !== y.length || Mr.has(v) || Mr.has(y))
        return !1;
      for (let x = 0; x < v.length; x++)
        if (!Sd(v[x], y[x], c))
          return !1;
      return !0;
    }
    const d = l, h = o, m = Object.keys(d);
    if (m.length !== Object.keys(h).length)
      return !1;
    for (const v of m)
      if (!(v in h) || !Sd(d[v], h[v], c))
        return !1;
    return !0;
  } finally {
    c.length -= 2;
  }
}
function Tw(l, o) {
  let r = l, s = 0, c = 0, d, h, m = !1, v;
  const y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Map();
  let p;
  const w = {
    get() {
      return v ?? C();
    },
    // `delivered` marks keys `follow` already delivers, which parts that read
    // them through the framework skip.
    set(D, K = !1) {
      if (d && !K && !m) {
        const H = C();
        if (H !== r) {
          const L = { ...H };
          for (const tt in D)
            delete L[tt];
          w.set(L, !0);
        }
      }
      const Y = [];
      for (const H in D)
        Xi(r[H], D[H]) || Y.push(H);
      if (!Y.length)
        return;
      const _ = r;
      r = { ...r, ...D };
      const U = Y.every((H) => o.includes(H));
      B(Y, _, U, K);
    },
    subscribe(D) {
      return y.add(D), () => {
        y.delete(D);
      };
    },
    // The listeners of parts that select values, which `kernel/selects.ts` installs once.
    setFanout(D) {
      p = D;
    },
    // Keys `get()` reads from `read` from now on, ahead of `set`, like a
    // framework's props it hands over from an effect. `read` gets the state
    // the store holds.
    follow(D) {
      d = D;
    },
    // Runs `read` with `get()` returning `next`, for state derived from state
    // the store doesn't hold yet, like what the framework is rendering.
    view(D, K) {
      const Y = v;
      v = D;
      try {
        return K();
      } finally {
        v = Y;
      }
    }
  };
  function C() {
    if (!d || m)
      return r;
    m = !0;
    let D;
    try {
      D = d(r);
    } finally {
      m = !1;
    }
    if (!D)
      return r;
    if (h?.state === r && h.over === D)
      return h.result;
    let K = r;
    for (const Y in D)
      if (!Xi(r[Y], D[Y])) {
        K = { ...r, ...D };
        break;
      }
    return h = { state: r, over: D, result: K }, K;
  }
  function B(D, K, Y, _) {
    Y || s++, _ || c++;
    const U = (H) => H(Y, _, D);
    y.forEach(U);
    for (const [H, L] of x)
      (!D.length || D.some((tt) => !Object.hasOwn(H, tt))) && L.forEach(U);
    p?.(D, K, U);
  }
  return Gi.set(w, {
    state: () => r,
    renders: () => s,
    writes: () => c,
    touch: () => B([], r, !1, !1),
    skipping: x
  }), w;
}
var Gi = /* @__PURE__ */ new WeakMap();
function Rw(l, o, r) {
  return Aw(Gi.get(l).skipping, o, r);
}
function Aw(l, o, r) {
  let s = l.get(o);
  return s || l.set(o, s = /* @__PURE__ */ new Set()), s.add(r), () => {
    s.delete(r), !s.size && l.get(o) === s && l.delete(o);
  };
}
var rr = (l) => Gi.get(l).state(), Cp = (l) => Gi.get(l).renders(), Cw = (l, o) => {
  Gi.set(l, Gi.get(o));
}, zw = (l) => Gi.get(l).touch(), Ou = (l) => l.owner, ol = (l) => Ou(l).slots[l.slot], Do = (l, o) => ({
  id: l.id,
  key: l.key,
  props: o,
  api: l.api
}), Bv = (l, o = l.props) => ({
  el: l.el,
  id: l.id,
  key: l.key,
  props: o,
  store: l.store,
  api: l.api
});
function zp(l) {
  const { parts: o } = l.owner, r = `${l.slot}:${l.key}`;
  o.has(r) || o.set(r, l), l.leases++;
  let s = !0;
  return () => {
    if (!s || (s = !1, --l.leases))
      return;
    const { owner: c } = l;
    c.released.length || queueMicrotask(() => _p(c)), c.released.push(l);
  };
}
function _w(l) {
  const { owner: o } = l;
  o.released.length || queueMicrotask(() => _p(o)), o.released.push(l);
}
function _p(l) {
  for (const o of l.released) {
    const r = `${o.slot}:${o.key}`;
    !o.leases && l.parts.get(r) === o && l.parts.delete(r);
  }
  l.released = [];
}
function Ed(l, o = l.props, r = l.store.get()) {
  const s = ol(l), c = Do(l, o), d = s.attrs?.(r, c), h = s.role, m = typeof h == "function" ? h(r, c) : h, { name: v } = Ou(l), y = {
    "data-slot": l.slot === "root" ? v : `${v}-${l.slot}`,
    ...h === void 0 ? void 0 : { role: m },
    ...d
  };
  return h !== void 0 && (y.role = m), Hp(l, y);
}
var Op = /* @__PURE__ */ new Set([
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
function Ow(l, o) {
  let r;
  for (const s in l)
    l[s] !== void 0 && Op.has(s) && o(s) && ((r ??= { ...l })[s] = void 0);
  return r ?? l;
}
var Np = (l) => typeof l == "string" && l.split(/\s+/).every((o) => o.startsWith("ui-sdk-"));
function Uv(l, o = l.props, r = l.store.get()) {
  return ol(l).state?.(r, Do(l, o)) ?? {};
}
function Md(l, o = l.props, r = l.store.get()) {
  return ol(l).present?.(r, Do(l, o)) ?? !0;
}
function Nw(l, o = l.props) {
  return Hp(
    l,
    ol(l).live?.read(l.store.get(), Do(l, o)) ?? {}
  );
}
var Dw = (l) => ol(l).direct?.names, Bw = (l, o = l.props) => ol(l).selects?.selection(l, o) ?? "", Uw = {};
function Dp(l, o, r = l.props) {
  const s = ol(l).selects, c = [
    zp(l),
    s ? s.subscribe(l, o, r) : Rw(l.store, Uw, o)
  ];
  return () => c.forEach((d) => d());
}
function Bp(l) {
  const { on: o, press: r } = ol(l), s = {};
  for (const c in o) {
    const d = o[c];
    s[c] = (h) => {
      h.defaultPrevented || Fw(h) || (Ou(l).sleeping?.wake(), d(h, Bv(l)));
    };
  }
  return typeof r == "function" && !s.click && (s.click = (c) => {
    c.defaultPrevented || (Ou(l).sleeping?.wake(), r(Bv(l), c));
  }), s;
}
function Lw(l, o) {
  l.props !== o && (l.props = o, Up(l));
}
function Up(l) {
  l.propsListeners?.forEach((o) => o());
}
var Lv = /* @__PURE__ */ new WeakMap();
function kw(l) {
  const o = ol(l);
  let r = Lv.get(o);
  return r === void 0 && (r = !!o.attrs && "hidden" in o.attrs(l.store.get(), Do(l, l.props)), Lv.set(o, r)), r;
}
function Hw(l, o, r = { by: "core" }) {
  const s = l, { parts: c } = s.owner, d = `${l.slot}:${l.key}`;
  !l.el && (c.get(d) ?? s) === s && (c.delete(d), c.set(d, s));
  const h = {};
  l.el = o, s.binding = h;
  const m = [zp(s)];
  kw(l) && ww(o.ownerDocument);
  for (const [w, C] of Object.entries(Bp(l)))
    (r.by === "core" || r.attaches !== "all" && !r.attaches.includes(w)) && m.push(Sw(o, w, C));
  const v = ol(l);
  v.live && m.push(v.live.attach(l, o)), r.by === "framework" && v.direct && m.push(v.direct.attach(l, o));
  const y = v.asleep?.(o, l);
  y && m.push(y);
  const x = () => {
    const w = v.bind?.(o, l);
    w && m.push(w);
  }, { sleeping: p } = s.owner;
  return p && v.bind ? (p.binds.add(x), m.push(() => p.binds.delete(x))) : x(), v.attrs && typeof MutationObserver < "u" && m.push(Xw(s, o)), () => {
    m.forEach((w) => w()), s.binding === h && (l.el = s.binding = void 0, s.own !== void 0 && Rd(s));
  };
}
function Lp(l, o) {
  const r = l;
  if (r.ref)
    return r.ref;
  let s = null, c = () => {
  };
  return r.ref = (d) => {
    d !== s && (c(), s = d, c = d ? Hw(l, d, o) : () => {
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
], kp = (l) => ol(l).attrs?.(
  l.store.get(),
  Do(l, { ...l.props, id: void 0 })
).id;
function Hp(l, o) {
  const { owner: r } = l;
  if (!r.named?.size || !Td.some((d) => o[d]))
    return o;
  const s = qw(r, l.store);
  if (!s.size)
    return o;
  const c = { ...o };
  for (const d of Td) {
    const h = c[d];
    h && (c[d] = h.split(" ").map((m) => s.get(m) ?? m).join(" "));
  }
  return c;
}
function qw(l, o) {
  const r = Cp(o);
  if (l.aliases?.version === r)
    return l.aliases.map;
  const s = /* @__PURE__ */ new Map();
  for (const c of l.named) {
    const d = kp(c);
    d !== void 0 && d !== c.own && s.set(d, c.own);
  }
  return l.aliases = { version: r, map: s }, s;
}
function Xw(l, o) {
  (o.hasAttribute("id") || l.own !== void 0) && Rd(l);
  const r = new MutationObserver(() => Rd(l));
  return r.observe(o, { attributeFilter: ["id"] }), () => r.disconnect();
}
function Rd(l) {
  const { owner: o } = l;
  o.unread || (o.unread = /* @__PURE__ */ new Set(), vw(() => Gw(o, l.store))), o.unread.add(l);
}
function Gw(l, o) {
  const r = l.unread;
  l.unread = void 0;
  let s = l.renamed === !0;
  l.renamed = void 0;
  for (const c of r)
    s = qp(c, c.el && jw(c.el)) || s;
  s && zw(o);
}
var jw = (l) => l.localName === "form" ? l.getAttribute("id") : l.id;
function Yw(l, o) {
  l.el || typeof o != "string" || !ol(l).attrs || qp(l, o) && (Ou(l).renamed = !0);
}
function qp(l, o) {
  const r = kp(l), s = o && o !== r ? o : void 0;
  if (s === l.own)
    return !1;
  const { owner: c } = l;
  return l.own = s, c.named ??= /* @__PURE__ */ new Set(), s === void 0 ? c.named.delete(l) : c.named.add(l), c.aliases = void 0, r !== void 0;
}
function Fw(l) {
  return (l.type === "keydown" || l.type === "keyup") && Ew(l);
}
var pr = {}, Tu = /* @__PURE__ */ new Set(), Vw = /* @__PURE__ */ new WeakMap();
function Qw(l, o, r) {
  let s, c;
  const d = () => {
    s?.(), s = void 0, c && Tu.delete(c), c = void 0;
  };
  Tp(() => {
    if (pr.add)
      s = pr.add(l, o, r);
    else if (typeof document < "u" && (Tu.add(c = new WeakRef(l)), Vw.set(
      l,
      () => s = pr.add?.(l, o, r)
    ), Tu.size % 1e3 === 0))
      for (const h of Tu)
        h.deref() || Tu.delete(h);
    return d;
  });
}
function Zw(l) {
  const o = l.slots((h) => h), r = l.name, s = l.label ?? r, c = (h) => {
    let m = h;
    const v = h.id, y = Tw(
      { ...l.state(m), ...l.sync?.(m) },
      l.live ?? []
    ), x = [], p = [], w = Object.create(
      o
    ), C = /* @__PURE__ */ new Set();
    function B(I) {
      C.has(I) || (C.add(I), Object.assign(w, I.slots), ct(), I.extend?.(tt));
    }
    const D = {
      name: r,
      label: s,
      slots: w,
      parts: /* @__PURE__ */ new Map(),
      released: []
    }, { parts: K } = D;
    function Y(I = {}) {
      return I.id ?? (I.value == null ? "" : String(I.value));
    }
    let _;
    function U(I, $ = {}, wt = !1) {
      const ft = Y($), V = `${I}:${ft}`;
      let J = K.get(V);
      if (!J)
        K.set(
          V,
          J = {
            slot: I,
            key: ft,
            id: v,
            // Read when used, since an asleep instance builds its api later.
            get api() {
              return tt;
            },
            store: y,
            props: $,
            el: void 0,
            owner: D,
            leases: 0
          }
        ), wt && _w(J);
      else if (wt)
        return J;
      return J.props = $, Up(J), J;
    }
    function H(I, $) {
      if ($ === void 0) {
        for (const ft of K.values())
          if (ft.slot === I && ft.el?.isConnected)
            return ft.el;
        return;
      }
      const wt = K.get(`${I}:${$}`)?.el;
      return wt?.isConnected ? wt : void 0;
    }
    const L = {
      id: v,
      label: s,
      store: y,
      options: () => m,
      onOptions: (I) => p.push(I),
      onDestroy: (I) => x.push(I),
      parts: () => K.values(),
      element: H,
      props: (I, $ = "") => {
        const wt = _?.[I];
        return wt && Y(wt) === $ ? wt : K.get(`${I}:${$}`)?.props;
      }
    };
    let tt;
    function lt() {
      tt = l.api(L), rw(L, tt);
    }
    function ct() {
      const { sleeping: I } = D;
      if (I) {
        D.sleeping = void 0, iw(Yt, lt);
        for (const $ of [...I.binds])
          $();
      }
    }
    l.asleep?.(m) ? D.sleeping = { wake: ct, binds: /* @__PURE__ */ new Set() } : lt();
    let _t = !1;
    const Ut = (I, $) => dw(y, I, l.sync?.(I), $), Yt = {
      // Type-only. Lets adapters read slot props, state and api types.
      types: void 0,
      name: r,
      id: v,
      get: y.get,
      subscribe: y.subscribe,
      get api() {
        return ct(), tt;
      },
      part: U,
      use: B,
      // The state `next` would make, or undefined when it makes none new, so
      // a framework can render a controlled value before it commits it.
      preview(I) {
        const $ = Ut({ ...I, id: v }, y.get()), wt = y.get();
        for (const ft in $)
          if (!Xi(wt[ft], $[ft]))
            return { ...wt, ...$ };
      },
      // Runs `read` with `get()` returning `state`, and the api reading the
      // parts in `around` with the props given there, so a framework that
      // renders a preview reads the api, like a list's items or a radio
      // group's value, from it too.
      view(I, $, wt) {
        const ft = _;
        _ = wt;
        try {
          return y.view(I, $);
        } finally {
          _ = ft;
        }
      },
      setOptions(I) {
        const $ = rr(y);
        m = I.id === v ? I : { ...I, id: v }, D.sleeping && !l.asleep(m) && ct();
        const ft = Ut(m, $);
        let V;
        {
          for (const at of p)
            V = at(m, ft) ?? V;
          const J = rr(y) === $ ? ft : Ut(m, rr(y));
          J && Rp(V, () => y.set(J, !0));
        }
      },
      // The state a new instance with `next` would start at. The web adapter
      // reads a form reset's defaults from it when properties set before
      // connecting started an element elsewhere.
      startState: (I) => l.state({ ...I, id: v }),
      // Reads the keys `sync` makes from `current`, a framework's props, from
      // now on: state has them the moment the props change, before
      // `setOptions` hands them over from an effect, and parts the framework
      // renders read them through it rather than hear the store. Pass the same
      // object while the props stay the same. Returns a read of what `sync`
      // makes of them. Given the options an earlier read had as `before`, it
      // reads what those make of the same state, so a framework tells what
      // the props changed from what state did.
      follow(I) {
        let $, wt;
        const ft = (V = rr(y), J) => {
          if (J)
            return Ut({ ...J, id: v }, V);
          if (_t)
            return wt;
          const at = I();
          return ($?.options !== at || $.state !== V) && ($ = { options: at, state: V }, wt = Ut({ ...at, id: v }, V)), wt;
        };
        return y.follow(ft), ft;
      },
      // The instance left the page. Stops what it started outside itself for
      // good, then runs its `onDestroy` callbacks, which settle what waits on
      // it, like a popup's pending `open()`. Adapters call it once the
      // component unmounts, and a second call does nothing.
      destroy() {
        _t || (_t = !0, ow(Yt), nw(() => x.forEach((I) => I())));
      }
    };
    return Cw(Yt, y), Qw(Yt, K, l), Yt;
  }, d = (h) => aw(() => c(h));
  return Object.defineProperty(d, "name", { value: r }), Object.assign(d, {
    options: l.options,
    slots: o
  });
}
var kv = /* @__PURE__ */ new WeakMap();
function Xp(l) {
  let o = kv.get(l);
  if (!o) {
    const { options: r, slots: s = {} } = l;
    o = {
      options: { debug: "boolean", ...r },
      slots: Object.fromEntries(
        Object.entries(s).map(([c, d]) => [
          c,
          d.props ?? {}
        ])
      )
    }, kv.set(l, o);
  }
  return o;
}
var yr = (l) => Cp(l), Kw = 4, $w = (l, o) => !!(l.compareDocumentPosition(o) & Kw), Jw = (l, o) => $w(l, o) ? -1 : 1, Ww = (l) => l.isTrusted;
function Pw(l, o) {
  setTimeout(() => {
    l.defaultPrevented || o();
  });
}
var Iw = /* @__PURE__ */ new Set();
function tS(l) {
  for (let o = l; o; o = o.parentElement)
    if (Iw.has(o))
      return !0;
  return !1;
}
function eS(l, o) {
  return l !== void 0 && o === void 0;
}
var kd = /* @__PURE__ */ new WeakMap();
function Hv(l) {
  return l ? kd.get(l)?.internals : void 0;
}
var rd = /* @__PURE__ */ new Map();
function nS(l) {
  if (typeof document > "u")
    return "";
  if (!rd.has(l)) {
    const o = Object.assign(document.createElement("input"), { type: l });
    o.name = "message", o.required = !0, rd.set(l, o.validationMessage);
  }
  return rd.get(l);
}
var aS = /* @__PURE__ */ new Set([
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
]), lS = /* @__PURE__ */ new WeakSet(), iS = (l) => Array.from(
  l.getRootNode().querySelectorAll("button, input[type=submit], input[type=image]")
).find(
  (o) => o.form === l && (o.type === "submit" || o.type === "image")
), oS = (l) => l.filter(
  (o) => o instanceof HTMLInputElement && aS.has(o.type)
);
function uS(l) {
  if (!l)
    return;
  const o = iS(l);
  if (o) {
    o.disabled || o.click();
    return;
  }
  oS(Array.from(l.elements)).filter((r) => !lS.has(r)).length <= 1 && l.requestSubmit();
}
function sS(l, o = ["input", "change"]) {
  !l || tS(l) || queueMicrotask(() => {
    l.isConnected && (o.includes("input") && l.dispatchEvent(new Event("input", { bubbles: !0, composed: !0 })), o.includes("change") && l.dispatchEvent(new Event("change", { bubbles: !0 })));
  });
}
function rS(l) {
  for (let o = l.parentElement; o; o = o.parentElement) {
    if (!(o instanceof HTMLFieldSetElement) || !o.disabled)
      continue;
    if (!o.querySelector(":scope > legend")?.contains(l))
      return !0;
  }
  return !1;
}
var cS = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;opacity:0;pointer-events:none";
function fS(l, o) {
  const r = [], s = (d) => {
    d.target === l.form && Pw(d, () => {
      o.reset(), o.write();
    });
  };
  l.ownerDocument.addEventListener("reset", s, !0), r.push(
    () => l.ownerDocument.removeEventListener("reset", s, !0)
  );
  const c = () => o.focus();
  return l.addEventListener("focus", c), r.push(() => l.removeEventListener("focus", c)), r.push(dS(l, o.disabled)), () => r.forEach((d) => d());
}
var qv = /* @__PURE__ */ new WeakMap();
function dS(l, o) {
  let r, s, c = !0;
  const d = () => {
    if (s) {
      s.disconnect();
      for (let v = l.parentElement; v?.closest("fieldset"); v = v.parentElement)
        s.observe(v, {
          childList: !0,
          attributeFilter: ["disabled"]
        });
    }
    const m = rS(l);
    m !== r && o(r = m);
  }, h = () => {
    c && (typeof MutationObserver < "u" && (s = new MutationObserver(d)), d(), qv.set(l, d));
  };
  return l.isConnected ? h() : queueMicrotask(h), () => {
    c = !1, s?.disconnect(), qv.delete(l);
  };
}
var Hl = (l) => l.disabled || l.formDisabled;
function hS(l, o) {
  const r = () => {
    const d = o.checked();
    l.checked !== d && (l.checked = d);
    const h = o.indeterminate?.() ?? !1;
    l.indeterminate !== h && (l.indeterminate = h);
  };
  r();
  const s = [
    o.subscribe(r),
    fS(l, { ...o, write: r })
  ], c = (d) => {
    const h = o.control?.();
    !h || Xv(h) || (d.preventDefault(), o.focus(), o.activate?.(d));
  };
  return l.addEventListener("click", c), s.push(() => l.removeEventListener("click", c)), queueMicrotask(() => {
    const d = o.control?.();
    d && !Xv(d) && s.push(pS(d, () => vS(l)));
  }), () => s.forEach((d) => d());
}
function mS(l, o) {
  const r = kd.get(l);
  return r ? r.bind(l, r.internals, o) : () => {
  };
}
var gS = 0;
function Xv(l) {
  return l instanceof HTMLButtonElement || l instanceof HTMLInputElement || l instanceof HTMLSelectElement || l instanceof HTMLTextAreaElement || l instanceof HTMLMeterElement || l instanceof HTMLOutputElement || l instanceof HTMLProgressElement || kd.has(l);
}
function vS(l) {
  const o = [], r = l.closest("label");
  return r?.control === l && o.push(r), l.id && l.getRootNode().querySelectorAll(`label[for="${CSS.escape(l.id)}"]`).forEach((c) => {
    c !== r && c.control === l && o.push(c);
  }), o.sort(Jw);
}
function pS(l, o, r = l) {
  let s;
  const c = () => {
    const d = l.getAttribute("aria-labelledby");
    if (l.hasAttribute("aria-label") || d !== null && d !== s)
      return;
    const h = o();
    for (const v of h)
      v.id || (v.id = `ui-sdk-label-${++gS}`);
    const m = h.map((v) => v.id).join(" ");
    if (!m) {
      s !== void 0 && l.removeAttribute("aria-labelledby"), s = void 0;
      return;
    }
    s = m, d !== m && l.setAttribute("aria-labelledby", m);
  };
  return queueMicrotask(c), r.addEventListener("focusin", c), () => r.removeEventListener("focusin", c);
}
function yS(l) {
  return {
    "data-checked": l === !0 ? "" : void 0,
    "data-unchecked": l === !1 ? "" : void 0,
    "data-indeterminate": l === "indeterminate" ? "" : void 0
  };
}
function Gv(l) {
  if (l !== null)
    return l === "indeterminate" ? "indeterminate" : l !== "false";
}
function bS(l) {
  const o = l.checked ?? l.defaultChecked ?? !1;
  return {
    checked: o,
    initial: o,
    disabled: !!l.disabled,
    readOnly: !!l.readOnly,
    required: !!l.required,
    name: l.name,
    value: l.value ?? "on",
    form: l.form,
    formDisabled: !1
  };
}
function xS(l) {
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
function wS({
  store: l,
  element: o,
  options: r
}, s, c) {
  const d = () => {
    const y = o("root");
    return Hv(y) ? y : o("input");
  }, h = () => {
    const y = o("root");
    return Hv(y)?.form ?? o("input")?.form ?? c?.owner()?.formOwner();
  };
  function m(y, x) {
    const p = c?.owner();
    return c && p ? c.write(p, y, x) : s("checked", y, x);
  }
  function v(y, { reason: x = "imperative", event: p } = {}) {
    const w = l.get();
    if (Hl(w) || w.readOnly)
      return !1;
    const C = m(y, { reason: x, event: p });
    return C && x !== "restore" && sS(d()), C;
  }
  return {
    // A switch's options take only booleans, so its state never holds anything else.
    getChecked: () => l.get().checked,
    // Sets the state, as a user would. Disabled and read-only controls ignore it.
    setChecked: (y, x) => v(y, x),
    // An indeterminate checkbox becomes checked.
    toggle(y = {}) {
      return v(l.get().checked !== !0, y);
    },
    focus: () => o("root")?.focus(),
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
        c?.owner() || eS(r().checked, r().defaultChecked) || s("checked", l.get().initial, { reason: "reset" });
      },
      setFormDisabled(y) {
        l.set({ formDisabled: y });
      },
      root: () => o("root")
    }
  };
}
var jv = (l) => l instanceof HTMLButtonElement, SS = (l) => ({
  checked: l.checked === !0,
  disabled: Hl(l),
  readOnly: l.readOnly,
  required: l.required
}), Gp = (l) => ({
  ...yS(l.checked),
  "data-disabled": Hl(l) ? "" : void 0,
  "data-readonly": l.readOnly ? "" : void 0,
  "data-required": l.required ? "" : void 0
});
function ES(l, o, r) {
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
        "aria-disabled": Hl(s) ? "true" : void 0,
        disabled: s.disabled ? "" : void 0,
        tabindex: Hl(s) ? void 0 : "0",
        ...Gp(s)
      }),
      press: ({ api: s }, c) => {
        c?.preventDefault(), s.toggle({ reason: "press", event: c });
      },
      on: {
        keydown: (s, { api: c, el: d }) => {
          s.key === "Enter" ? (s.preventDefault(), s.repeat || uS(c.form())) : s.key === " " && !jv(d) && s.preventDefault();
        },
        keyup: (s, { api: c, el: d }) => {
          s.key === " " && !jv(d) && c.toggle({ reason: "press", event: s });
        }
      },
      bind: (s, { api: c, store: d }) => mS(s, {
        value: () => d.get().checked === !0 && d.get().name !== void 0 ? d.get().value : null,
        state: () => String(d.get().checked),
        restore: c.internal.restore,
        valueMissing: () => d.get().required && d.get().checked !== !0,
        message: () => nS("checkbox"),
        reset: c.internal.reset,
        disabled: c.internal.setFormDisabled,
        subscribe: d.subscribe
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
        style: cS
      }),
      bind: (s, { api: c, store: d }) => hS(s, {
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
function MS(l) {
  return {
    read: l,
    /**
     * Writes the attributes to `el` now and on every change the part hears.
     * Returns the cleanup, which removes them again.
     */
    attach(o, r) {
      const s = `live:${o.id}`, c = () => Fv(r, Nw(o), s);
      c();
      const d = Dp(o, c);
      return () => {
        d(), Fv(r, {}, s);
      };
    }
  };
}
var Yv = /* @__PURE__ */ new WeakMap(), cd = /* @__PURE__ */ new WeakMap();
function Fv(l, o, r = "render") {
  TS(l, o, r, !1);
}
function TS(l, o, r, s) {
  RS(l, o, r, s);
}
function RS(l, o, r, s) {
  const c = Yv.get(l) ?? {}, d = c[r] ?? /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), m = o.style === void 0 ? [] : _S(o.style);
  for (const [w, C] of m)
    h.set(`style:${w}`, C);
  for (const [w, C] of Object.entries(o))
    C !== void 0 && w !== "style" && h.set(w, C);
  const v = h.has("id") || d.has("id") ? l.getAttribute("id") : null, y = CS(v, c, r);
  y && h.delete("id");
  const x = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map();
  for (const w of /* @__PURE__ */ new Set([...h.keys(), ...d.keys()])) {
    if (!Op.has(w))
      continue;
    const C = l.getAttribute(w);
    p.set(w, C), !(C === null || C === h.get(w) || w === "aria-labelledby" && Np(C)) && (Object.values(c).some((B) => B.get(w) === C) || x.add(w));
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
        l.removeAttribute(w), Vv(l, r, w, null);
        continue;
      }
    }
  for (const [w, C] of m)
    l.style.getPropertyValue(w) !== C && l.style.setProperty(w, C);
  for (const [w, C] of Object.entries(o)) {
    if (C === void 0 || !h.has(w))
      continue;
    const B = w === "id" ? v : p.has(w) ? p.get(w) : l.getAttribute(w);
    B !== (d.get(w) ?? null) && Vv(l, r, w, B), B !== C && (w === "value" && zS(l) && l.value !== C && (l.value = C), l.setAttribute(w, C));
  }
  c[r] = h, Yv.set(l, c);
}
function Vv(l, o, r, s) {
  const c = s == null || r === "id" ? void 0 : Td.includes(r) ? AS(s) : s;
  if (c === void 0)
    return void cd.get(l)?.[o]?.delete(r);
  let d = cd.get(l);
  d || cd.set(l, d = {}), (d[o] ??= /* @__PURE__ */ new Map()).set(r, c);
}
var AS = (l) => l.split(/\s+/).filter((o) => o && !o.startsWith("ui-sdk-")).join(" ") || void 0;
function CS(l, o, r) {
  return l === null || l === o[r]?.get("id") ? !1 : !l.startsWith("ui-sdk-") || Object.values(o).some((s) => s.get("id") === l);
}
var zS = (l) => l.localName === "textarea" || l.localName === "input" && l.type !== "file";
function _S(l) {
  const o = [];
  for (const r of l.split(";")) {
    const s = r.indexOf(":");
    s > 0 && o.push([
      r.slice(0, s).trim(),
      r.slice(s + 1).trim()
    ]);
  }
  return o;
}
var Hd = "pointer", Ad = !1, Qv = !1, Nu = "mouse", Cd = !1, OS = () => Cd = !1, Tr = null, NS = () => Tr = null;
function jp(l) {
  l.key !== "Enter" && l.key !== " " || (Tr = l.target, setTimeout(NS));
}
function DS(l) {
  jp(l);
  const o = l.metaKey || l.ctrlKey || l.altKey || /^(Meta|Control|Alt|Shift)$/.test(l.key);
  (l.key === "Tab" || !o) && (Hd = "keyboard");
}
function Zv(l) {
  if (Hd = "pointer", !("pointerType" in l)) {
    Cd || (Nu = "touch");
    return;
  }
  Cd = !0, setTimeout(OS);
  const o = l.pointerType;
  Nu = Fp(l) ? "virtual" : o === "touch" || o === "pen" ? o : "mouse";
}
function Yp() {
  Ad || typeof document > "u" || (Ad = !0, document.addEventListener("keydown", DS, !0), document.addEventListener("keyup", jp, !0), document.addEventListener("pointerdown", Zv, !0), document.addEventListener("touchstart", Zv, {
    capture: !0,
    passive: !0
  }), window.addEventListener("blur", (l) => {
    l.target;
  }));
}
function BS() {
  Ad || Qv || (Qv = !0, queueMicrotask(Yp));
}
function Fp(l) {
  return l.type === "pointermove" ? !1 : l.width === 0 && l.height === 0 && l.pressure === 0 ? !0 : l.pointerType === "mouse" && l.width === 1 && l.height === 1 && l.pressure === 0 && l.detail === 0;
}
function US(l) {
  return l.detail > 0 ? Nu : !!Tr && Tr.contains(l.target) ? "keyboard" : "virtual";
}
var Kv = () => Hd === "keyboard" ? "keyboard" : Nu;
function LS(l) {
  if (Yp(), !l)
    return Kv();
  if (!Ww(l))
    return "programmatic";
  if (l.type.startsWith("key"))
    return "keyboard";
  if (l.type.startsWith("touch"))
    return "touch";
  if (l.type === "click")
    return US(l);
  const o = l.pointerType;
  return o === "mouse" || o === "touch" || o === "pen" ? Fp(l) ? "virtual" : o : "button" in l ? Nu : Kv();
}
var kS = (l) => `${l[0].toUpperCase()}${l.slice(1)}`, HS = (l, o) => `on${kS(l)}${o}`;
function qS(l, o) {
  const { store: r, options: s } = l, c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  return l.onOptions((m, v) => {
    if (!v)
      return;
    let y;
    for (const [x, p] of c)
      x in v && (Xi(v[x], p.value) && (y = p.source), c.delete(x));
    return y;
  }), (m, v, y) => {
    if (h.has(m) && Xi(h.get(m), v))
      return !1;
    const x = (d.get(m) ?? 0) + 1;
    d.set(m, x);
    const p = r.get()[m];
    if (Xi(p, v))
      return !1;
    const { reason: w, event: C } = y, B = gw(
      y,
      y.source ?? o(w, C)
    );
    B.source;
    const D = s(), K = D[m] !== void 0, Y = h.has(m), _ = h.get(m);
    h.set(m, v);
    try {
      Rp(B.source, () => {
        const U = HS(m, "Change"), H = D[U];
        if (typeof H == "function") {
          const tt = Tv && !!C?.defaultPrevented;
          H(v, B);
        }
        const L = d.get(m) !== x;
        !B.canceled && !K && !L && r.set({ [m]: v });
      });
    } finally {
      Y ? h.set(m, _) : h.delete(m);
    }
    return B.canceled ? !1 : (pr.change?.(l.id, m, v, B, p), K && c.set(m, { value: v, source: B.source }), !0);
  };
}
var XS = (l, o) => mw(l, o && (() => LS(o)));
function GS() {
  return BS(), XS;
}
function jS(l, o = GS()) {
  return qS(l, o);
}
function qd(l) {
  const o = l.group?.();
  if (!o)
    return;
  const r = !!l.parent;
  return {
    checked: r ? o.parentChecked() : o.checked(l.value ?? "on"),
    // A parent stands for the others, so it submits nothing.
    name: r ? void 0 : l.name ?? o.name(),
    disabled: !!l.disabled || o.disabled(),
    readOnly: !!l.readOnly || o.readOnly(),
    form: l.form ?? o.form()
  };
}
function YS(l) {
  const o = qd(l);
  return o ? {
    ...o,
    required: !!l.required,
    value: l.value ?? "on"
  } : xS(l);
}
function FS(l) {
  const { store: o, element: r, options: s } = l, c = jS(l), d = () => s().group?.(), h = () => !!s().parent, m = wS(
    l,
    c,
    {
      owner: d,
      write(p, w, C) {
        const { reason: B, event: D } = C, K = {
          reason: B === "press" ? "item-press" : B,
          event: D
        };
        return (h() ? p.setAll(
          w === !0 && !p.allEnabledChecked(),
          K
        ) : p.setChild(o.get().value, w === !0, K)) ? (c(
          "checked",
          h() ? p.parentChecked() : p.checked(o.get().value),
          C
        ), !0) : !1;
      }
    }
  );
  let v = !1;
  const y = (p, w) => w === !1 && p !== !1 && !!r("indicator");
  fw(
    l,
    ["exiting"],
    (p, w) => "checked" in p && p.checked !== w.checked ? { exiting: y(w.checked, p.checked) } : void 0
  );
  let x = o.get().checked;
  return o.subscribe(() => {
    const { checked: p } = o.get();
    if (p === x)
      return;
    const w = x;
    x = p, v = !0, o.set({ exiting: y(w, p) });
  }), {
    ...m,
    isChanged: () => v,
    internal: {
      ...m.internal,
      // Joins the group, and follows its value from then on.
      joinGroup(p) {
        const w = d();
        if (!w)
          return () => {
          };
        const C = () => {
          const { name: H, disabled: L, readOnly: tt, form: lt } = qd(s());
          o.set({
            checked: h() ? w.parentChecked() : w.checked(o.get().value),
            controls: h() && w.childIds() || void 0,
            name: H,
            disabled: L,
            readOnly: tt,
            form: lt
          });
        }, B = w.subscribe(C);
        if (C(), h())
          return B;
        const D = () => w.register(o.get().value, p, () => Hl(o.get()));
        let K = D(), { value: Y } = o.get(), _ = Hl(o.get());
        const U = o.subscribe(() => {
          const H = o.get();
          H.value !== Y ? (Y = H.value, K(), K = D()) : Hl(H) !== _ && w.internal.refreshChildren(), _ = Hl(H);
        });
        return () => {
          B(), U(), K();
        };
      },
      finishExit() {
        o.set({ exiting: !1 });
      }
    }
  };
}
var VS = FS, $v = (l) => ({
  ...SS(l),
  indeterminate: l.checked === "indeterminate"
}), QS = /* @__PURE__ */ Zw({
  name: "checkbox",
  options: {
    checked: Gv,
    defaultChecked: Gv,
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
    const o = qd(l);
    return {
      ...bS(o ? { ...l, ...o } : l),
      exiting: !1,
      controls: void 0
    };
  },
  controlled: ["checked"],
  live: ["controls"],
  sync: YS,
  api: VS,
  slots: (l) => {
    const { root: o, input: r } = ES("checkbox", l, $v);
    return {
      root: l({
        ...o,
        // A parent checkbox points at the checkboxes it controls.
        live: MS((s) => ({ "aria-controls": s.controls })),
        bind: (s, c) => {
          const d = c.api.internal.joinGroup(s), h = o.bind?.(s, c);
          return () => {
            h?.(), d();
          };
        }
      }),
      input: r,
      indicator: l({
        props: { keepMounted: "boolean" },
        present: (s, { props: c }) => !!c.keepMounted || s.checked !== !1 || s.exiting,
        state: $v,
        attrs: (s) => Gp(s),
        bind(s, { api: c, store: d, props: h }) {
          let m, v = d.get().checked !== !1;
          v && c.isChanged() && (m = Rv(s));
          const y = d.subscribe(() => {
            const { checked: x, exiting: p } = d.get();
            s.toggleAttribute("data-checked", x === !0), s.toggleAttribute("data-unchecked", x === !1), s.toggleAttribute(
              "data-indeterminate",
              x === "indeterminate"
            ), x !== !1 !== v && (v = x !== !1, m?.(), m = void 0, v ? m = Rv(s) : (p || h.keepMounted) && (m = ew(s, () => {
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
}), Vp = QS;
function ZS(l) {
  const o = l;
  return !!(o?.isDefaultPrevented?.() ?? o?.defaultPrevented);
}
function Qp(...l) {
  const o = {};
  for (const r of l)
    for (const s in r) {
      const c = r[s];
      if (c === void 0)
        continue;
      const d = o[s];
      d === void 0 ? o[s] = c : s === "className" && d ? o.className = `${d} ${c}` : s === "style" && d ? o.style = KS(d, c) : s === "ref" && d ? o.ref = $S(d, c) : /^on[A-Z]/.test(s) && typeof d == "function" && typeof c == "function" ? o[s] = (...h) => {
        c(...h), ZS(h[0]) || d(...h);
      } : o[s] = c;
    }
  return o;
}
function KS(l, o) {
  if (typeof l != "function" && typeof o != "function")
    return { ...l, ...o };
  const r = (s, c) => typeof s == "function" ? s(c) : s;
  return (s) => ({
    ...r(l, s),
    ...r(o, s)
  });
}
var Jv = /* @__PURE__ */ new WeakMap();
function fd(l, o) {
  if (typeof l == "function")
    return l(o);
  l && (l.current = o);
}
function $S(l, o) {
  if (!l || !o)
    return l ?? o;
  let r = Jv.get(l);
  r || Jv.set(l, r = /* @__PURE__ */ new WeakMap());
  let s = r.get(o);
  return s || (s = (c) => {
    const d = [fd(l, c), fd(o, c)];
    return () => d.forEach(
      (h, m) => typeof h == "function" ? h() : fd(m ? o : l, null)
    );
  }, r.set(o, s)), s;
}
function Xd(l) {
  let o = l, r = o;
  for (; r?.$$typeof === /* @__PURE__ */ Symbol.for("react.lazy"); )
    o = r._init(r._payload), r = o;
  return o;
}
function Zp(l, o, r, s = {}) {
  if (typeof o.className == "function" && (o = { ...o, className: o.className(s) }), typeof o.style == "function" && (o = { ...o, style: o.style(s) }), typeof o.children == "function" && (o = { ...o, children: o.children(s) }), typeof r == "function")
    return r(o, s);
  const c = Xd(r);
  return c ? St.cloneElement(
    c,
    Qp(o, c.props)
  ) : St.createElement(l, o);
}
var Kp = (l, o = "") => Object.fromEntries(
  l.split(" ").map((r) => [r.toLowerCase(), o + r])
), $p = {
  class: "className",
  for: "htmlFor",
  checked: "defaultChecked",
  .../* @__PURE__ */ Kp(
    "tabIndex readOnly inputMode enterKeyHint autoComplete autoCapitalize autoCorrect spellCheck contentEditable maxLength minLength"
  )
}, JS = /* @__PURE__ */ new Set([
  "hidden",
  "disabled",
  "readonly",
  "required",
  "inert",
  "checked",
  "multiple"
]), cr = /* @__PURE__ */ new Map();
function WS(l) {
  let o = cr.get(l);
  if (o)
    return o;
  o = {};
  for (const r of l.split(";")) {
    const s = r.indexOf(":");
    if (s === -1)
      continue;
    const c = r.slice(0, s).trim();
    o[c.startsWith("--") ? c : c.replace(/-(\w)/g, (d, h) => h.toUpperCase())] = r.slice(s + 1).trim();
  }
  return cr.size >= 500 && cr.clear(), cr.set(l, o), o;
}
var Jp = /* @__PURE__ */ Object.assign(
  /* @__PURE__ */ Kp(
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
), Wp = {
  by: "framework",
  attaches: /* @__PURE__ */ Object.keys(Jp)
};
function PS(l) {
  const o = {};
  for (const r in l) {
    const s = l[r];
    s !== void 0 && (o[$p[r] ?? r] = JS.has(r) ? !0 : r === "style" ? WS(s) : s);
  }
  return o;
}
function IS(l, o) {
  const r = `ui-sdk-${St.useId()}`, s = (B = {}) => lw(
    () => l({
      ...o,
      ...B,
      controller: void 0,
      id: r
    })
  ), [c, d] = St.useState(() => s());
  St.useLayoutEffect(() => xd(c), [c]);
  const h = { ...o, id: r }, m = nE(o), v = c.get(), y = Gd(m, () => c.preview(h)), x = y && {
    options: h,
    outers: m,
    base: v,
    state: y,
    handed: !1,
    pending: /* @__PURE__ */ new Set()
  };
  St.useLayoutEffect(() => {
    tE(c, h, x, m);
  });
  const p = St.useRef({ mounted: 0, destroyed: !1 });
  St.useEffect(() => {
    const B = p.current;
    return B.mounted++, Au.delete(c), Wv?.unregister(B), B.destroyed && (B.destroyed = !1, d(s(oE(l, c, o)))), () => {
      B.mounted--, queueMicrotask(() => {
        if (B.mounted || B.destroyed)
          return;
        Ld(c);
        const D = () => {
          B.destroyed = !0, c.destroy();
        };
        Yd.has(c) ? Fd(c) ? iE(c, D) : D() : Wv?.register(B, c, B);
      });
    };
  }, [c]), St.useEffect(() => pw());
  const w = St.useMemo(() => ({
    primitive: l,
    instance: c,
    get state() {
      return jd(this);
    },
    // Read when used, since reading it wakes an asleep instance.
    get api() {
      return c.api;
    }
  }), [c]);
  if (!x)
    return w;
  const C = aE(w, {});
  return Du.set(C, x), C;
}
var Du = /* @__PURE__ */ new WeakMap(), br;
function tE(l, o, r, s) {
  r && (r.handed = !0);
  const c = br;
  br = r;
  try {
    Gd(s, () => l.setOptions(o));
  } finally {
    br = c;
  }
}
var Pp = /* @__PURE__ */ new WeakMap();
function eE(l, o) {
  return Pp.set(o, l), o;
}
function nE(l) {
  let o;
  for (const r in l) {
    const s = Pp.get(l[r]);
    s && (o ??= []).push(s);
  }
  return o;
}
function Gd(l, o) {
  if (!l)
    return o();
  let r = o;
  for (const s of l) {
    const c = r;
    r = () => Bu(s, c);
  }
  return r();
}
function aE(l, o) {
  const r = Object.defineProperties({}, {
    ...Object.getOwnPropertyDescriptors(l),
    ...Object.getOwnPropertyDescriptors(o),
    state: { get: () => jd(r), enumerable: !0 }
  }), s = Du.get(l);
  return s && Du.set(r, s), r;
}
function lE(l, o, r, s = {}) {
  const c = l.instance.part(o, r);
  return Bu(
    l,
    (d) => Ip(c, c.props, s, d)
  );
}
function jd(l) {
  const { instance: o } = l, r = o.get(), s = Du.get(l);
  return !s || s.handed ? r : (s.base !== r && (s.base = r, s.state = Gd(
    s.outers,
    () => o.preview(s.options)
  )), s.state ?? r);
}
function Bu(l, o, r) {
  const s = jd(l);
  return s === l.instance.get() && !r ? o(s) : l.instance.view(s, () => o(s), r);
}
var Yd = /* @__PURE__ */ new WeakMap(), Fd = (l) => !!Yd.get(l)?.isConnected, Wv = typeof FinalizationRegistry > "u" ? void 0 : new FinalizationRegistry(
  (l) => l.destroy()
), Au = /* @__PURE__ */ new Map(), dd;
function iE(l, o) {
  Au.set(l, o), dd ??= setInterval(() => {
    for (const [r, s] of Au)
      Fd(r) || (Au.delete(r), s());
    Au.size || (clearInterval(dd), dd = void 0);
  }, 1e3);
}
function oE(l, o, r) {
  const s = Xp(l).options, c = o.get(), d = {};
  for (const h in c) {
    const m = `default${h[0].toUpperCase()}${h.slice(1)}`;
    m in s && r[h] === void 0 && (d[m] = c[h]);
  }
  return d;
}
var Pv = /* @__PURE__ */ new WeakMap();
function uE(l) {
  let o = Pv.get(l);
  if (o)
    return o;
  const r = Lp(l, Wp);
  let s = !1;
  return o = (c) => {
    if (s = !c, c)
      return r(c);
    queueMicrotask(() => {
      s && r(null);
    });
  }, Pv.set(l, o), o;
}
function Ip(l, o, r, s) {
  Yw(l, r.id);
  const c = {};
  for (const [h, m] of Object.entries(Bp(l))) {
    const v = Jp[h];
    v && (c[v] = (y) => {
      m(y.nativeEvent), y.nativeEvent.defaultPrevented && !y.isDefaultPrevented() && y.preventDefault();
    });
  }
  const d = Ow(
    Ed(l, o, s),
    (h) => r[$p[h] ?? h] != null
  );
  return Qp(c, r, PS(d), {
    id: r.id,
    ref: uE(l)
  });
}
function sE(l, o, r = []) {
  const s = Object.keys(l);
  return s.length === Object.keys(o).length && s.every((c) => l[c] === o[c] || r.includes(c));
}
var hd = /* @__PURE__ */ new WeakMap();
function rE(l, o) {
  for (const r in { ...l, ...o })
    if (!(typeof l[r] == "function" && typeof o[r] == "function") && !Xi(l[r], o[r]))
      return !0;
  return !1;
}
function cE(l, o, r, s) {
  const { instance: c } = l, [, d] = St.useReducer((C) => C + 1, 0), h = c.part(o, r, !0), m = Bu(
    l,
    (C) => ({
      handle: l,
      around: s,
      props: r,
      snapshot: Uv(h, r, C),
      // The keys this render read, filled in as it reads them.
      read: /* @__PURE__ */ new Set(),
      attrs: Ed(h, r, C),
      present: Md(h, r, C),
      version: yr(c)
    }),
    s
  ), v = new Proxy(m.snapshot, {
    get(C, B) {
      return typeof B == "string" && m.read.add(B), C[B];
    }
  }), y = St.useRef(m), x = Du.get(l);
  x && !x.handed && x.pending.add(y);
  const p = St.useCallback(
    (C, B = !1) => {
      const D = y.current;
      Bu(
        D.handle,
        (Y) => {
          if (D.read.size) {
            const U = Uv(
              h,
              D.props,
              Y
            );
            for (const H of D.read)
              if (!Mw(U[H], D.snapshot[H]))
                return D.snapshot = U, !0;
          }
          const _ = Md(h, D.props, Y);
          return _ !== D.present ? !0 : yr(c) === D.version && !B ? !1 : (D.version = yr(c), _ && !sE(
            Ed(h, D.props, Y),
            D.attrs,
            C ? void 0 : Dw(h)
          ));
        },
        D.around
      ) && d();
    },
    [c, h]
  );
  St.useLayoutEffect(() => {
    const C = h.props !== r && rE(h.props, r);
    Lw(h, r), x?.pending.delete(y), h.el && !Fd(c) && Yd.set(c, h.el), y.current = m, p(!0), C && hd.get(c)?.forEach((B) => B());
  });
  const w = Bw(h, r);
  return St.useLayoutEffect(() => {
    const C = () => p(!0, !0);
    let B = hd.get(c);
    B || hd.set(c, B = /* @__PURE__ */ new Set()), B.add(C);
    const D = Dp(
      h,
      () => {
        br?.pending.has(y) || p(!1);
      },
      y.current.props
    );
    return () => {
      B.delete(C), D();
    };
  }, [h, w, p]), v;
}
var md = (l) => typeof l == "object" ? l.kind : l, Iv = (l, o) => {
  if (typeof l != "object")
    return;
  const [r, s = o] = l.from.split(".");
  return { slot: r, prop: s };
}, fr = (l) => l.replace(/(^|-)(\w)/g, (o, r, s) => s.toUpperCase());
function gd(l, o) {
  const r = {}, s = {};
  for (const c in l)
    (c in o ? r : s)[c] = l[c];
  return [r, s];
}
var tp = /* @__PURE__ */ new WeakMap();
function Vd(l) {
  let o = tp.get(l);
  return o || tp.set(
    l,
    o = {
      context: St.createContext(null),
      provides: /* @__PURE__ */ new Set(),
      keyed: /* @__PURE__ */ new Set()
    }
  ), o;
}
function fE({
  handle: l,
  children: o
}) {
  const { context: r } = Vd(l.primitive), s = St.useMemo(() => ({ handle: l, around: {} }), [l]);
  return /* @__PURE__ */ Ct.jsx(r.Provider, { value: s, children: o });
}
function zd(l, o, r, s = {}, c = "div") {
  const d = typeof l == "function" ? l : l.primitive, { context: h, provides: m, keyed: v } = Vd(d), y = St.useContext(h), x = typeof l == "function" ? y?.handle : l;
  if (!x)
    throw new Error(
      `The ${d.name} ${o} part must be used inside its root.`
    );
  const { render: p, ...w } = s, C = St.useMemo(
    () => ({ handle: x, around: {} }),
    [x]
  ), B = y?.handle === x ? y : C, D = v.has(o) ? { ...r, value: r.id } : r, K = m.has(o) ? {
    handle: x,
    around: { ...B.around, [o]: D },
    shown: { ...B.shown, [o]: r }
  } : B, Y = cE(
    x,
    o,
    r,
    K.shown
  ), _ = x.instance.part(o, r, !0);
  St.useLayoutEffect(() => () => Lp(_, Wp)(null), [_]);
  const U = Bu(
    x,
    (L) => {
      if (!Md(_, r, L))
        return;
      const tt = Xd(p), lt = St.isValidElement(tt) ? tt.props.id : void 0, ct = lt === void 0 ? w : { ...w, id: lt };
      return Ip(_, r, ct, L);
    },
    K.shown
  ), H = U ? Zp(c, U, p, Y) : null;
  return K === y ? H : /* @__PURE__ */ Ct.jsx(h.Provider, { value: K, children: H });
}
function dE(l, o) {
  const r = Xp(l), { context: s, provides: c, keyed: d } = Vd(l);
  for (const [y, x] of Object.entries(r.slots))
    for (const p in x) {
      const w = Iv(x[p], p);
      w && c.add(w.slot), md(x[p]) === "key" && d.add(y);
    }
  const h = fr(l.name ?? ""), m = {};
  function v(y) {
    const [x, p] = gd(y, r.options), w = IS(
      l,
      x
    );
    return o.root ? zd(
      w,
      "root",
      ...gd(p, r.slots.root ?? {}),
      o.root
    ) : /* @__PURE__ */ Ct.jsx(fE, { handle: w, children: y.children });
  }
  v.displayName = h, m.Root = v;
  for (const [y, x] of Object.entries(o)) {
    if (y === "root")
      continue;
    const p = r.slots[y] ?? {}, w = Object.keys(p).filter((D) => md(p[D]) === "id"), C = Object.keys(p).find((D) => md(p[D]) === "key"), B = (D) => {
      const [K, Y] = gd(D, p);
      D.id !== void 0 && (Y.id = D.id);
      for (const U of w) {
        const H = St.useId();
        K[U] ??= H;
      }
      const _ = St.useContext(s);
      C && (K.id ??= _?.handle.api?.internal.keyOf(K[C]));
      for (const U in p) {
        const H = p[U], L = Iv(H, U);
        if (!L || K[U] !== void 0)
          continue;
        const tt = _?.around[L.slot];
        if (!tt && H.required)
          throw new Error(
            `<${B.displayName}> must be used inside <${h}${fr(L.slot)}>.`
          );
        K[U] = tt?.[L.prop];
      }
      return zd(
        l,
        y,
        K,
        Y,
        x
      );
    };
    B.displayName = h + fr(y), m[fr(y)] = B;
  }
  return m;
}
var hE = St.createContext(null), mE = () => () => {
}, gE = () => 0;
function vE(l) {
  return pE(St.useContext(hE));
}
function pE(l, o) {
  const r = l ? () => yr(l.instance) : gE;
  return St.useSyncExternalStore(
    l ? l.instance.subscribe : mE,
    r,
    r
  ), l ? {
    name: l.name,
    disabled: l.disabled,
    // Merges the field's attributes for its control into the control's props,
    // keeping the control's own description ahead of the field's. The field
    // decides the id.
    props: (s) => {
      const c = s["aria-labelledby"], d = lE(
        l,
        "control",
        { id: s.id, describedBy: s["aria-describedby"] },
        {
          ...s,
          id: void 0,
          "aria-labelledby": Np(c) ? void 0 : c
        }
      );
      return {
        ...d,
        "aria-labelledby": d["aria-labelledby"] ?? c,
        "data-slot": s["data-slot"]
      };
    }
  } : null;
}
function yE(l, o) {
  const r = Xd(o), s = St.isValidElement(r) ? r.props["aria-describedby"] : void 0;
  if (s === void 0 || !St.isValidElement(r))
    return [l, r];
  const c = St.cloneElement(r, {
    "aria-describedby": void 0
  });
  return [{ ...l, "aria-describedby": s }, c];
}
function bE(l, o, r, s) {
  return !l && !s ? r : (c, d) => {
    const [h, m] = l ? yE(c, r) : [c, r];
    return St.createElement(
      St.Fragment,
      null,
      Zp(o, l ? l.props(h) : h, m, d),
      s
    );
  };
}
var t1 = dE(Vp, { root: "button", indicator: "span" }), xE = St.createContext(null);
function wE() {
  return zd(Vp, "input", {}, {}, "input");
}
function SE({
  disabled: l,
  name: o,
  render: r,
  ...s
}) {
  const c = St.useContext(xE), d = vE(), h = c ? null : d;
  return /* @__PURE__ */ Ct.jsx(
    t1.Root,
    {
      ...s,
      disabled: l || h?.disabled,
      name: o ?? h?.name,
      group: c ? eE(c, () => c.api) : void 0,
      render: bE(h, "button", r, /* @__PURE__ */ Ct.jsx(wE, {}))
    }
  );
}
t1.Indicator;
function ep(l, o, r, s, c, d) {
  const h = Math.max(0, Math.min(d, s / 2, c / 2));
  l.beginPath(), l.roundRect(o, r, Math.max(s, 0), Math.max(c, 0), h);
}
function EE(l, o) {
  return {
    ...l,
    refraction: l.refraction * o,
    restRefraction: l.restRefraction * o,
    bevelWidth: l.bevelWidth * o,
    shadowSoftness: l.shadowSoftness * o,
    shadowOffset: l.shadowOffset * o
  };
}
function np(l, o, r, s, c) {
  const d = l.x - o;
  if (s > 0.9995) {
    const m = l.v + r * d, v = Math.exp(-r * c);
    l.x = o + (d + m * c) * v, l.v = (l.v - r * m * c) * v;
  } else {
    const m = r * Math.sqrt(1 - s * s), v = (l.v + s * r * d) / m, y = Math.exp(-s * r * c), x = Math.cos(m * c), p = Math.sin(m * c), w = (d * x + v * p) * y;
    l.x = o + w, l.v = y * m * (v * x - d * p) - s * r * w;
  }
  const h = Math.abs(l.x - o) < 5e-4 * Math.max(1, Math.abs(o)) && Math.abs(l.v) < 5e-3;
  return h && (l.x = o, l.v = 0), !h;
}
const ap = { omega: 16, zeta: 0.6 }, al = (l, o, r) => l + (o - l) * r, e1 = (l) => Math.max(0, Math.min(1, l)), n1 = {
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
function ME(l, o, r, s, c = n1) {
  const d = Math.max(-0.12, Math.min(1.15, l)), h = e1(l), m = al(o.w / 2, r.w / 2, d), v = al(o.h / 2, r.h / 2, d), y = s * (1 - h), x = 1 - y;
  return {
    hx: m,
    hy: v,
    radius: Math.min(al(o.h / 2, c.cornerRadius, h), Math.min(m, v) - 1),
    bevel: Math.max(al(o.h * 0.42, c.bevelWidth, h), 2),
    refract: al(c.restRefraction, c.refraction, h) * al(0.06, 1, x),
    mag: c.magnification * h,
    disp: c.dispersion * x,
    blurCenter: al(c.blurCenter, c.frostBlur, y),
    blurEdge: al(c.blurEdge, c.frostBlur, y),
    frost: y,
    rim: c.rimIntensity * al(0.04, 1, x),
    caustic: c.causticStrength * x,
    // A fully frosted (white) pill is flat: no inner shading bands or top dimming.
    inner: c.innerShading * x,
    topRefl: c.topReflection * x,
    // Only clear glass casts a shadow; a frosted pill sits flat.
    shadowOpacity: c.shadowOpacity * al(0.55, 1, h) * x,
    shadowSoftness: c.shadowSoftness * al(0.6, 1, h),
    shadowOffset: c.shadowOffset * al(0.5, 1, h)
  };
}
function TE(l) {
  const o = St.useRef(null), r = St.useRef(l);
  r.current = l;
  const s = St.useRef(null);
  St.useEffect(() => {
    const h = o.current;
    if (!h) return;
    let m = !1;
    return import("./runtime-B7vqBBYr.mjs").then(({ getGlassRuntime: v }) => v()).then((v) => v.createView(h, () => r.current)).then((v) => {
      m ? v.dispose() : s.current = v;
    }).catch((v) => console.warn("Liquid glass renderer unavailable", v)), () => {
      m = !0, s.current?.dispose(), s.current = null;
    };
  }, []), St.useEffect(() => {
    s.current?.invalidate();
  });
  const c = St.useCallback(() => s.current?.invalidate(), []), d = St.useCallback(() => s.current?.stats() ?? { renders: 0, ms: 0 }, []);
  return { canvasRef: o, invalidate: c, stats: d };
}
function RE(l, o) {
  const [r, s] = St.useState(l);
  return St.useEffect(() => s(l), [l]), [r, (d) => {
    s(d), o?.(d);
  }];
}
const AE = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]", CE = { sm: 18, md: 22, lg: 28 }, Va = 100, ki = { x: 40, top: 40, bottom: 120 }, Ao = 1.2, zE = 0.55;
function _E({
  box: l,
  radius: o,
  on: r,
  pressed: s,
  swell: c,
  color: d,
  drawMark: h
}) {
  const m = l / Va, v = St.useRef({ fill: { x: r ? 1 : 0, v: 0 }, press: { x: 0, v: 0 } }), y = { width: (Va + ki.x * 2) * m, height: (Va + ki.top + ki.bottom) * m }, { canvasRef: x } = TE({
    ...y,
    unit: m,
    cursorLight: !0,
    step(w, C) {
      const B = v.current;
      if (C)
        return B.fill = { x: r ? 1 : 0, v: 0 }, B.press = { x: s() ? 1 : 0, v: 0 }, !1;
      const D = np(B.fill, r ? 1 : 0, 18, 1, w), K = np(B.press, s() ? 1 : 0, ap.omega, ap.zeta, w);
      return D || K;
    },
    draw(w, C, B) {
      const D = v.current, K = ki.x * m, Y = ki.top * m, _ = o / Va * l;
      ep(w, K, Y, l, l, _), w.fillStyle = B.well, w.fill();
      const U = e1(D.fill.x);
      U > 0 && (w.save(), w.globalAlpha = U, ep(w, K, Y, l, l, _), w.fillStyle = d ?? B.accent, w.fill(), h(w, U, K + l / 2, Y + l / 2, l, B), w.restore());
      const H = EE(n1, Va * Ao * c / 120), L = { ...H, restRefraction: H.refraction * zE, cornerRadius: o * Ao * c }, tt = ME(D.press.x, { w: Va * Ao, h: Va * Ao }, { w: Va * Ao * c, h: Va * Ao * c }, 0, L);
      return tt.radius = o * (tt.hy / (Va / 2)), { ...tt, x: ki.x + Va / 2, y: ki.top + Va / 2, stretchX: 1, stretchY: 1, shiftX: 0 };
    }
  });
  return /* @__PURE__ */ Ct.jsx(
    "canvas",
    {
      ref: x,
      "aria-hidden": "true",
      className: "pointer-events-none absolute",
      style: { left: -40 * m, top: -40 * m, ...y }
    }
  );
}
function OE({
  checked: l = !0,
  onChange: o,
  label: r = "Remember this device",
  description: s,
  theme: c,
  color: d,
  shape: h = "rounded",
  size: m = "md",
  disabled: v = !1,
  name: y,
  swell: x = 1.18
}) {
  const p = St.useId(), [w, C] = RE(l, o), B = CE[m], D = St.useRef(!1), K = _E({
    box: B,
    radius: h === "circle" ? Va / 2 : 30,
    on: w,
    pressed: () => D.current,
    swell: x,
    color: d,
    drawMark(Y, _, U, H, L) {
      if (_ <= 0.02) return;
      const tt = [
        [-0.27, 0.02],
        [-0.08, 0.2],
        [0.29, -0.2]
      ].map(([_t, Ut]) => [U + _t * L, H + Ut * L]), lt = Math.hypot(tt[1][0] - tt[0][0], tt[1][1] - tt[0][1]), ct = Math.hypot(tt[2][0] - tt[1][0], tt[2][1] - tt[1][1]);
      Y.save(), Y.strokeStyle = "#ffffff", Y.lineWidth = L * 0.13, Y.lineCap = "round", Y.lineJoin = "round", Y.setLineDash([lt + ct, lt + ct]), Y.lineDashOffset = (lt + ct) * (1 - _), Y.beginPath(), Y.moveTo(tt[0][0], tt[0][1]), Y.lineTo(tt[1][0], tt[1][1]), Y.lineTo(tt[2][0], tt[2][1]), Y.stroke(), Y.restore();
    }
  });
  return /* @__PURE__ */ Ct.jsxs("div", { "data-theme": c, className: "inline-flex items-start gap-3", children: [
    /* @__PURE__ */ Ct.jsx(
      SE,
      {
        id: p,
        checked: w,
        onCheckedChange: (Y) => C(Y === !0),
        disabled: v,
        name: y,
        onPointerDown: () => D.current = !0,
        onPointerUp: () => D.current = !1,
        onPointerLeave: () => D.current = !1,
        onPointerCancel: () => D.current = !1,
        className: `relative shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 ${AE}`,
        style: { width: B, height: B, borderRadius: h === "circle" ? B / 2 : B * 0.3 },
        children: K
      }
    ),
    r && /* @__PURE__ */ Ct.jsxs("label", { htmlFor: p, className: "relative flex cursor-pointer flex-col justify-center select-none", style: { minHeight: B }, children: [
      /* @__PURE__ */ Ct.jsx("span", { className: "text-[13px] leading-5 font-medium text-neutral-900 dark:text-white", children: r }),
      s && /* @__PURE__ */ Ct.jsx("span", { className: "text-[12px] text-neutral-500", children: s })
    ] })
  ] });
}
const lp = document.getElementById("glass-hero-actions");
function NE() {
  const l = document.getElementById("about"), o = l?.querySelector("h2");
  l?.scrollIntoView({ behavior: "instant", block: "start" }), o?.focus({ preventScroll: !0 });
}
function DE() {
  const [l, o] = St.useState(!1);
  return /* @__PURE__ */ Ct.jsxs("div", { className: "portal-entry", children: [
    l ? /* @__PURE__ */ Ct.jsx($x, { size: "lg", pendingLabel: "Opening", successLabel: "Welcome", onAction: () => {
    }, sweep: { from: "center", colors: ["#102536", "#28566f", "#8ac9e1", "#e8f8ff"], change: NE }, children: "Enter the portfolio" }) : /* @__PURE__ */ Ct.jsx(F2, { size: "lg", hint: !1, shimmer: !1, onConfirm: () => o(!0), children: "Slide to unlock" }),
    /* @__PURE__ */ Ct.jsx("a", { className: "portal-skip", href: "#about", children: "Skip intro" })
  ] });
}
lp && op.createRoot(lp).render(/* @__PURE__ */ Ct.jsx(DE, {}));
const _d = document.getElementById("glass-contact-topic");
function BE() {
  const [l, o] = St.useState(!1);
  return St.useEffect(() => {
    const r = _d?.closest("form"), s = () => o(!1);
    return r?.addEventListener("reset", s), () => r?.removeEventListener("reset", s);
  }, []), /* @__PURE__ */ Ct.jsx(OE, { checked: l, onChange: o, name: "hiring_opportunity", label: "This is about a hiring opportunity" });
}
_d && op.createRoot(_d).render(/* @__PURE__ */ Ct.jsx(BE, {}));
export {
  Wf as H,
  El as L,
  Hn as s
};
