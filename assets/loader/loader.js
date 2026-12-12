function ab(i, f) {
  for (var s = 0; s < f.length; s++) {
    const r = f[s];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const v in r)
        if (v !== "default" && !(v in i)) {
          const T = Object.getOwnPropertyDescriptor(r, v);
          T && Object.defineProperty(i, v, T.get ? T : {
            enumerable: !0,
            get: () => r[v]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }));
}
function ub(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var er = { exports: {} }, _u = {};
var I0;
function ib() {
  if (I0) return _u;
  I0 = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.fragment");
  function s(r, v, T) {
    var O = null;
    if (T !== void 0 && (O = "" + T), v.key !== void 0 && (O = "" + v.key), "key" in v) {
      T = {};
      for (var x in v)
        x !== "key" && (T[x] = v[x]);
    } else T = v;
    return v = T.ref, {
      $$typeof: i,
      type: r,
      key: O,
      ref: v !== void 0 ? v : null,
      props: T
    };
  }
  return _u.Fragment = f, _u.jsx = s, _u.jsxs = s, _u;
}
var P0;
function cb() {
  return P0 || (P0 = 1, er.exports = ib()), er.exports;
}
var X = cb(), nr = { exports: {} }, at = {};
var th;
function fb() {
  if (th) return at;
  th = 1;
  var i = /* @__PURE__ */ Symbol.for("react.transitional.element"), f = /* @__PURE__ */ Symbol.for("react.portal"), s = /* @__PURE__ */ Symbol.for("react.fragment"), r = /* @__PURE__ */ Symbol.for("react.strict_mode"), v = /* @__PURE__ */ Symbol.for("react.profiler"), T = /* @__PURE__ */ Symbol.for("react.consumer"), O = /* @__PURE__ */ Symbol.for("react.context"), x = /* @__PURE__ */ Symbol.for("react.forward_ref"), R = /* @__PURE__ */ Symbol.for("react.suspense"), D = /* @__PURE__ */ Symbol.for("react.memo"), C = /* @__PURE__ */ Symbol.for("react.lazy"), p = /* @__PURE__ */ Symbol.for("react.activity"), U = /* @__PURE__ */ Symbol.for("react.view_transition"), J = Symbol.iterator;
  function nt(h) {
    return h === null || typeof h != "object" ? null : (h = J && h[J] || h["@@iterator"], typeof h == "function" ? h : null);
  }
  var ut = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, W = Object.assign, it = {};
  function ot(h, N, B) {
    this.props = h, this.context = N, this.refs = it, this.updater = B || ut;
  }
  ot.prototype.isReactComponent = {}, ot.prototype.setState = function(h, N) {
    if (typeof h != "object" && typeof h != "function" && h != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, h, N, "setState");
  }, ot.prototype.forceUpdate = function(h) {
    this.updater.enqueueForceUpdate(this, h, "forceUpdate");
  };
  function Gt() {
  }
  Gt.prototype = ot.prototype;
  function L(h, N, B) {
    this.props = h, this.context = N, this.refs = it, this.updater = B || ut;
  }
  var gt = L.prototype = new Gt();
  gt.constructor = L, W(gt, ot.prototype), gt.isPureReactComponent = !0;
  var Et = Array.isArray;
  function k() {
  }
  var H = { H: null, A: null, T: null, S: null }, Tt = Object.prototype.hasOwnProperty;
  function wt(h, N, B) {
    var V = B.ref;
    return {
      $$typeof: i,
      type: h,
      key: N,
      ref: V !== void 0 ? V : null,
      props: B
    };
  }
  function Bt(h, N) {
    return wt(h.type, N, h.props);
  }
  function Mt(h) {
    return typeof h == "object" && h !== null && h.$$typeof === i;
  }
  function $t(h) {
    var N = { "=": "=0", ":": "=2" };
    return "$" + h.replace(/[=:]/g, function(B) {
      return N[B];
    });
  }
  var Rt = /\/+/g;
  function bt(h, N) {
    return typeof h == "object" && h !== null && h.key != null ? $t("" + h.key) : N.toString(36);
  }
  function j(h) {
    switch (h.status) {
      case "fulfilled":
        return h.value;
      case "rejected":
        throw h.reason;
      default:
        switch (typeof h.status == "string" ? h.then(k, k) : (h.status = "pending", h.then(
          function(N) {
            h.status === "pending" && (h.status = "fulfilled", h.value = N);
          },
          function(N) {
            h.status === "pending" && (h.status = "rejected", h.reason = N);
          }
        )), h.status) {
          case "fulfilled":
            return h.value;
          case "rejected":
            throw h.reason;
        }
    }
    throw h;
  }
  function Q(h, N, B, V, dt) {
    var tt = typeof h;
    (tt === "undefined" || tt === "boolean") && (h = null);
    var pt = !1;
    if (h === null) pt = !0;
    else
      switch (tt) {
        case "bigint":
        case "string":
        case "number":
          pt = !0;
          break;
        case "object":
          switch (h.$$typeof) {
            case i:
            case f:
              pt = !0;
              break;
            case C:
              return pt = h._init, Q(
                pt(h._payload),
                N,
                B,
                V,
                dt
              );
          }
      }
    if (pt)
      return dt = dt(h), pt = V === "" ? "." + bt(h, 0) : V, Et(dt) ? (B = "", pt != null && (B = pt.replace(Rt, "$&/") + "/"), Q(dt, N, B, "", function(Al) {
        return Al;
      })) : dt != null && (Mt(dt) && (dt = Bt(
        dt,
        B + (dt.key == null || h && h.key === dt.key ? "" : ("" + dt.key).replace(
          Rt,
          "$&/"
        ) + "/") + pt
      )), N.push(dt)), 1;
    pt = 0;
    var Z = V === "" ? "." : V + ":";
    if (Et(h))
      for (var lt = 0; lt < h.length; lt++)
        V = h[lt], tt = Z + bt(V, lt), pt += Q(
          V,
          N,
          B,
          tt,
          dt
        );
    else if (lt = nt(h), typeof lt == "function")
      for (h = lt.call(h), lt = 0; !(V = h.next()).done; )
        V = V.value, tt = Z + bt(V, lt++), pt += Q(
          V,
          N,
          B,
          tt,
          dt
        );
    else if (tt === "object") {
      if (typeof h.then == "function")
        return Q(
          j(h),
          N,
          B,
          V,
          dt
        );
      throw N = String(h), Error(
        "Objects are not valid as a React child (found: " + (N === "[object Object]" ? "object with keys {" + Object.keys(h).join(", ") + "}" : N) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return pt;
  }
  function P(h, N, B) {
    if (h == null) return h;
    var V = [], dt = 0;
    return Q(h, V, "", "", function(tt) {
      return N.call(B, tt, dt++);
    }), V;
  }
  function I(h) {
    if (h._status === -1) {
      var N = h._result, B = N();
      B.then(
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 1, h._result = V, B.status === void 0 && (B.status = "fulfilled", B.value = V));
        },
        function(V) {
          (h._status === 0 || h._status === -1) && (h._status = 2, h._result = V, B.status === void 0 && (B.status = "rejected", B.reason = V));
        }
      ), h._status === -1 && (h._status = 0, h._result = B);
    }
    if (h._status === 1) return h._result.default;
    throw h._result;
  }
  var M = typeof reportError == "function" ? reportError : function(h) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var N = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof h == "object" && h !== null && typeof h.message == "string" ? String(h.message) : String(h),
        error: h
      });
      if (!window.dispatchEvent(N)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", h);
      return;
    }
    console.error(h);
  };
  function qt(h) {
    var N = H.T, B = {};
    B.types = N !== null ? N.types : null, H.T = B;
    try {
      var V = h(), dt = H.S;
      dt !== null && dt(B, V), typeof V == "object" && V !== null && typeof V.then == "function" && V.then(k, M);
    } catch (tt) {
      M(tt);
    } finally {
      N !== null && B.types !== null && (N.types = B.types), H.T = N;
    }
  }
  function It(h) {
    var N = H.T;
    if (N !== null) {
      var B = N.types;
      B === null ? N.types = [h] : B.indexOf(h) === -1 && B.push(h);
    } else qt(It.bind(null, h));
  }
  var nl = {
    map: P,
    forEach: function(h, N, B) {
      P(
        h,
        function() {
          N.apply(this, arguments);
        },
        B
      );
    },
    count: function(h) {
      var N = 0;
      return P(h, function() {
        N++;
      }), N;
    },
    toArray: function(h) {
      return P(h, function(N) {
        return N;
      }) || [];
    },
    only: function(h) {
      if (!Mt(h))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return h;
    }
  };
  return at.Activity = p, at.Children = nl, at.Component = ot, at.Fragment = s, at.Profiler = v, at.PureComponent = L, at.StrictMode = r, at.Suspense = R, at.ViewTransition = U, at.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, at.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(h) {
      return H.H.useMemoCache(h);
    }
  }, at.addTransitionType = It, at.cache = function(h) {
    return function() {
      return h.apply(null, arguments);
    };
  }, at.cacheSignal = function() {
    return null;
  }, at.cloneElement = function(h, N, B) {
    if (h == null)
      throw Error(
        "The argument must be a React element, but you passed " + h + "."
      );
    var V = W({}, h.props), dt = h.key;
    if (N != null)
      for (tt in N.key !== void 0 && (dt = "" + N.key), N)
        !Tt.call(N, tt) || tt === "key" || tt === "__self" || tt === "__source" || tt === "ref" && N.ref === void 0 || (V[tt] = N[tt]);
    var tt = arguments.length - 2;
    if (tt === 1) V.children = B;
    else if (1 < tt) {
      for (var pt = Array(tt), Z = 0; Z < tt; Z++)
        pt[Z] = arguments[Z + 2];
      V.children = pt;
    }
    return wt(h.type, dt, V);
  }, at.createContext = function(h) {
    return h = {
      $$typeof: O,
      _currentValue: h,
      _currentValue2: h,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, h.Provider = h, h.Consumer = {
      $$typeof: T,
      _context: h
    }, h;
  }, at.createElement = function(h, N, B) {
    var V, dt = {}, tt = null;
    if (N != null)
      for (V in N.key !== void 0 && (tt = "" + N.key), N)
        Tt.call(N, V) && V !== "key" && V !== "__self" && V !== "__source" && (dt[V] = N[V]);
    var pt = arguments.length - 2;
    if (pt === 1) dt.children = B;
    else if (1 < pt) {
      for (var Z = Array(pt), lt = 0; lt < pt; lt++)
        Z[lt] = arguments[lt + 2];
      dt.children = Z;
    }
    if (h && h.defaultProps)
      for (V in pt = h.defaultProps, pt)
        dt[V] === void 0 && (dt[V] = pt[V]);
    return wt(h, tt, dt);
  }, at.createRef = function() {
    return { current: null };
  }, at.forwardRef = function(h) {
    return { $$typeof: x, render: h };
  }, at.isValidElement = Mt, at.lazy = function(h) {
    return {
      $$typeof: C,
      _payload: { _status: -1, _result: h },
      _init: I
    };
  }, at.memo = function(h, N) {
    return {
      $$typeof: D,
      type: h,
      compare: N === void 0 ? null : N
    };
  }, at.startTransition = qt, at.unstable_useCacheRefresh = function() {
    return H.H.useCacheRefresh();
  }, at.use = function(h) {
    return H.H.use(h);
  }, at.useActionState = function(h, N, B) {
    return H.H.useActionState(h, N, B);
  }, at.useCallback = function(h, N) {
    return H.H.useCallback(h, N);
  }, at.useContext = function(h) {
    return H.H.useContext(h);
  }, at.useDebugValue = function() {
  }, at.useDeferredValue = function(h, N) {
    return H.H.useDeferredValue(h, N);
  }, at.useEffect = function(h, N) {
    return H.H.useEffect(h, N);
  }, at.useEffectEvent = function(h) {
    return H.H.useEffectEvent(h);
  }, at.useId = function() {
    return H.H.useId();
  }, at.useImperativeHandle = function(h, N, B) {
    return H.H.useImperativeHandle(h, N, B);
  }, at.useInsertionEffect = function(h, N) {
    return H.H.useInsertionEffect(h, N);
  }, at.useLayoutEffect = function(h, N) {
    return H.H.useLayoutEffect(h, N);
  }, at.useMemo = function(h, N) {
    return H.H.useMemo(h, N);
  }, at.useOptimistic = function(h, N) {
    return H.H.useOptimistic(h, N);
  }, at.useReducer = function(h, N, B) {
    return H.H.useReducer(h, N, B);
  }, at.useRef = function(h) {
    return H.H.useRef(h);
  }, at.useState = function(h) {
    return H.H.useState(h);
  }, at.useSyncExternalStore = function(h, N, B) {
    return H.H.useSyncExternalStore(
      h,
      N,
      B
    );
  }, at.useTransition = function() {
    return H.H.useTransition();
  }, at.version = "19.3.1", at;
}
var lh;
function pr() {
  return lh || (lh = 1, nr.exports = fb()), nr.exports;
}
var F = pr();
const ob = /* @__PURE__ */ ub(F), rb = /* @__PURE__ */ ab({
  __proto__: null,
  default: ob
}, [F]);
var ar = { exports: {} }, Nu = {}, ur = { exports: {} }, ir = {};
var eh;
function sb() {
  return eh || (eh = 1, (function(i) {
    function f(j, Q) {
      var P = j.length;
      j.push(Q);
      t: for (; 0 < P; ) {
        var I = P - 1 >>> 1, M = j[I];
        if (0 < v(M, Q))
          j[I] = Q, j[P] = M, P = I;
        else break t;
      }
    }
    function s(j) {
      return j.length === 0 ? null : j[0];
    }
    function r(j) {
      if (j.length === 0) return null;
      var Q = j[0], P = j.pop();
      if (P !== Q) {
        j[0] = P;
        t: for (var I = 0, M = j.length, qt = M >>> 1; I < qt; ) {
          var It = 2 * (I + 1) - 1, nl = j[It], h = It + 1, N = j[h];
          if (0 > v(nl, P))
            h < M && 0 > v(N, nl) ? (j[I] = N, j[h] = P, I = h) : (j[I] = nl, j[It] = P, I = It);
          else if (h < M && 0 > v(N, P))
            j[I] = N, j[h] = P, I = h;
          else break t;
        }
      }
      return Q;
    }
    function v(j, Q) {
      var P = j.sortIndex - Q.sortIndex;
      return P !== 0 ? P : j.id - Q.id;
    }
    if (i.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var T = performance;
      i.unstable_now = function() {
        return T.now();
      };
    } else {
      var O = Date, x = O.now();
      i.unstable_now = function() {
        return O.now() - x;
      };
    }
    var R = [], D = [], C = 1, p = null, U = 3, J = !1, nt = !1, ut = !1, W = !1, it = typeof setTimeout == "function" ? setTimeout : null, ot = typeof clearTimeout == "function" ? clearTimeout : null, Gt = typeof setImmediate < "u" ? setImmediate : null;
    function L(j) {
      for (var Q = s(D); Q !== null; ) {
        if (Q.callback === null) r(D);
        else if (Q.startTime <= j)
          r(D), Q.sortIndex = Q.expirationTime, f(R, Q);
        else break;
        Q = s(D);
      }
    }
    function gt(j) {
      if (ut = !1, L(j), !nt)
        if (s(R) !== null)
          nt = !0, Et || (Et = !0, Mt());
        else {
          var Q = s(D);
          Q !== null && bt(gt, Q.startTime - j);
        }
    }
    var Et = !1, k = -1, H = 5, Tt = -1;
    function wt() {
      return W ? !0 : !(i.unstable_now() - Tt < H);
    }
    function Bt() {
      if (W = !1, Et) {
        var j = i.unstable_now();
        Tt = j;
        var Q = !0;
        try {
          t: {
            nt = !1, ut && (ut = !1, ot(k), k = -1), J = !0;
            var P = U;
            try {
              l: {
                for (L(j), p = s(R); p !== null && !(p.expirationTime > j && wt()); ) {
                  var I = p.callback;
                  if (typeof I == "function") {
                    p.callback = null, U = p.priorityLevel;
                    var M = I(
                      p.expirationTime <= j
                    );
                    if (j = i.unstable_now(), typeof M == "function") {
                      p.callback = M, L(j), Q = !0;
                      break l;
                    }
                    p === s(R) && r(R), L(j);
                  } else r(R);
                  p = s(R);
                }
                if (p !== null) Q = !0;
                else {
                  var qt = s(D);
                  qt !== null && bt(
                    gt,
                    qt.startTime - j
                  ), Q = !1;
                }
              }
              break t;
            } finally {
              p = null, U = P, J = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? Mt() : Et = !1;
        }
      }
    }
    var Mt;
    if (typeof Gt == "function")
      Mt = function() {
        Gt(Bt);
      };
    else if (typeof MessageChannel < "u") {
      var $t = new MessageChannel(), Rt = $t.port2;
      $t.port1.onmessage = Bt, Mt = function() {
        Rt.postMessage(null);
      };
    } else
      Mt = function() {
        it(Bt, 0);
      };
    function bt(j, Q) {
      k = it(function() {
        j(i.unstable_now());
      }, Q);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(j) {
      j.callback = null;
    }, i.unstable_forceFrameRate = function(j) {
      0 > j || 125 < j ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : H = 0 < j ? Math.floor(1e3 / j) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return U;
    }, i.unstable_next = function(j) {
      switch (U) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = U;
      }
      var P = U;
      U = Q;
      try {
        return j();
      } finally {
        U = P;
      }
    }, i.unstable_requestPaint = function() {
      W = !0;
    }, i.unstable_runWithPriority = function(j, Q) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var P = U;
      U = j;
      try {
        return Q();
      } finally {
        U = P;
      }
    }, i.unstable_scheduleCallback = function(j, Q, P) {
      var I = i.unstable_now();
      switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? I + P : I) : P = I, j) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return M = P + M, j = {
        id: C++,
        callback: Q,
        priorityLevel: j,
        startTime: P,
        expirationTime: M,
        sortIndex: -1
      }, P > I ? (j.sortIndex = P, f(D, j), s(R) === null && j === s(D) && (ut ? (ot(k), k = -1) : ut = !0, bt(gt, P - I))) : (j.sortIndex = M, f(R, j), nt || J || (nt = !0, Et || (Et = !0, Mt()))), j;
    }, i.unstable_shouldYield = wt, i.unstable_wrapCallback = function(j) {
      var Q = U;
      return function() {
        var P = U;
        U = Q;
        try {
          return j.apply(this, arguments);
        } finally {
          U = P;
        }
      };
    };
  })(ir)), ir;
}
var nh;
function db() {
  return nh || (nh = 1, ur.exports = sb()), ur.exports;
}
var cr = { exports: {} }, sl = {};
var ah;
function mb() {
  if (ah) return sl;
  ah = 1;
  var i = pr();
  function f(C) {
    var p = "https://react.dev/errors/" + C;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var U = 2; U < arguments.length; U++)
        p += "&args[]=" + encodeURIComponent(arguments[U]);
    }
    return "Minified React error #" + C + "; visit " + p + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s() {
  }
  var r = {
    d: {
      f: s,
      r: function() {
        throw Error(f(522));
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
  }, v = /* @__PURE__ */ Symbol.for("react.portal"), T = /* @__PURE__ */ Symbol.for("react.recoverable"), O = /* @__PURE__ */ Symbol.for("react.optimistic_key");
  function x(C, p, U) {
    var J = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: v,
      key: J == null ? null : J === O ? O : "" + J,
      children: C,
      containerInfo: p,
      implementation: U
    };
  }
  var R = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function D(C, p) {
    if (C === "font") return "";
    if (typeof p == "string")
      return p === "use-credentials" ? p : "";
  }
  return sl.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, sl.browser = function(C) {
    return { $$typeof: T, _reason: C };
  }, sl.createPortal = function(C, p) {
    var U = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!p || p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11)
      throw Error(f(299));
    return x(C, p, null, U);
  }, sl.flushSync = function(C) {
    var p = R.T, U = r.p;
    try {
      if (R.T = null, r.p = 2, C) return C();
    } finally {
      R.T = p, r.p = U, r.d.f();
    }
  }, sl.preconnect = function(C, p) {
    typeof C == "string" && (p ? (p = p.crossOrigin, p = typeof p == "string" ? p === "use-credentials" ? p : "" : void 0) : p = null, r.d.C(C, p));
  }, sl.prefetchDNS = function(C) {
    typeof C == "string" && r.d.D(C);
  }, sl.preinit = function(C, p) {
    if (typeof C == "string" && p && typeof p.as == "string") {
      var U = p.as, J = D(U, p.crossOrigin), nt = typeof p.integrity == "string" ? p.integrity : void 0, ut = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
      U === "style" ? r.d.S(
        C,
        typeof p.precedence == "string" ? p.precedence : void 0,
        {
          crossOrigin: J,
          integrity: nt,
          fetchPriority: ut
        }
      ) : U === "script" && r.d.X(C, {
        crossOrigin: J,
        integrity: nt,
        fetchPriority: ut,
        nonce: typeof p.nonce == "string" ? p.nonce : void 0
      });
    }
  }, sl.preinitModule = function(C, p) {
    if (typeof C == "string")
      if (typeof p == "object" && p !== null) {
        if (p.as == null || p.as === "script") {
          var U = D(
            p.as,
            p.crossOrigin
          );
          r.d.M(C, {
            crossOrigin: U,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
            nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
          });
        }
      } else p == null && r.d.M(C);
  }, sl.preload = function(C, p) {
    if (typeof C == "string" && typeof p == "object" && p !== null && typeof p.as == "string") {
      var U = p.as, J = D(U, p.crossOrigin);
      r.d.L(C, U, {
        crossOrigin: J,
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
  }, sl.preloadModule = function(C, p) {
    if (typeof C == "string")
      if (p) {
        var U = D(p.as, p.crossOrigin);
        r.d.m(C, {
          as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
          crossOrigin: U,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          fetchPriority: typeof p.fetchPriority == "string" ? p.fetchPriority : void 0
        });
      } else r.d.m(C);
  }, sl.requestFormReset = function(C) {
    r.d.r(C);
  }, sl.unstable_batchedUpdates = function(C, p) {
    return C(p);
  }, sl.useFormState = function(C, p, U) {
    return R.H.useFormState(C, p, U);
  }, sl.useFormStatus = function() {
    return R.H.useHostTransitionStatus();
  }, sl.version = "19.3.1", sl;
}
var uh;
function Sh() {
  if (uh) return cr.exports;
  uh = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (f) {
        console.error(f);
      }
  }
  return i(), cr.exports = mb(), cr.exports;
}
var ih;
function hb() {
  if (ih) return Nu;
  ih = 1;
  var i = db(), f = pr(), s = Sh();
  function r(t) {
    var l = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      l += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var e = 2; e < arguments.length; e++)
        l += "&args[]=" + encodeURIComponent(arguments[e]);
    }
    return "Minified React error #" + t + "; visit " + l + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function v(t) {
    return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11);
  }
  function T(t) {
    for (var l = t, e = l; e && !e.alternate; )
      l = e, (l.flags & 4098) !== 0 && (t = l.return), e = l.return;
    for (; l.return; ) l = l.return;
    return l.tag === 3 ? t : null;
  }
  function O(t) {
    if (t.tag === 13) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function x(t) {
    if (t.tag === 31) {
      var l = t.memoizedState;
      if (l === null && (t = t.alternate, t !== null && (l = t.memoizedState)), l !== null) return l.dehydrated;
    }
    return null;
  }
  function R(t) {
    if (T(t) !== t)
      throw Error(r(188));
  }
  function D(t) {
    var l = t.alternate;
    if (!l) {
      if (l = T(t), l === null) throw Error(r(188));
      return l !== t ? null : t;
    }
    for (var e = t, n = l; ; ) {
      var a = e.return;
      if (a === null) break;
      var u = a.alternate;
      if (u === null) {
        if (n = a.return, n !== null) {
          e = n;
          continue;
        }
        break;
      }
      if (a.child === u.child) {
        for (u = a.child; u; ) {
          if (u === e) return R(a), t;
          if (u === n) return R(a), l;
          u = u.sibling;
        }
        throw Error(r(188));
      }
      if (e.return !== n.return) e = a, n = u;
      else {
        for (var c = !1, o = a.child; o; ) {
          if (o === e) {
            c = !0, e = a, n = u;
            break;
          }
          if (o === n) {
            c = !0, n = a, e = u;
            break;
          }
          o = o.sibling;
        }
        if (!c) {
          for (o = u.child; o; ) {
            if (o === e) {
              c = !0, e = u, n = a;
              break;
            }
            if (o === n) {
              c = !0, n = u, e = a;
              break;
            }
            o = o.sibling;
          }
          if (!c) throw Error(r(189));
        }
      }
      if (e.alternate !== n) throw Error(r(190));
    }
    if (e.tag !== 3) throw Error(r(188));
    return e.stateNode.current === e ? t : l;
  }
  function C(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t;
    for (t = t.child; t !== null; ) {
      if (l = C(t), l !== null) return l;
      t = t.sibling;
    }
    return null;
  }
  function p(t, l, e, n, a, u) {
    for (; t !== null; ) {
      if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && e(t, n, a, u) || (t.tag !== 22 || t.memoizedState === null) && (l || t.tag !== 5 && t.tag !== 27) && p(
        t.child,
        l,
        e,
        n,
        a,
        u
      ))
        return !0;
      t = t.sibling;
    }
    return !1;
  }
  function U(t) {
    for (t = t.return; t !== null; ) {
      if (t.tag === 3 || t.tag === 5 || t.tag === 27) return t;
      t = t.return;
    }
    return null;
  }
  function J(t) {
    var l = !1;
    for (t = t.return; t !== null && (t.tag === 4 && (l = !0), !(t.tag === 3 || t.tag === 5 || t.tag === 27)); )
      t = t.return;
    return l;
  }
  function nt(t) {
    var l = [null, null], e = U(t);
    return e === null || ut(
      l,
      t,
      e.child,
      { foundSelf: !1 }
    ), l;
  }
  function ut(t, l, e, n) {
    for (; e !== null; ) {
      if (e === l) n.foundSelf = !0;
      else if (e.tag === 5 || e.tag === 27 || e.tag === 6) {
        if (n.foundSelf) return t[1] = e, !0;
        t[0] = e;
      } else if ((e.tag !== 22 || e.memoizedState === null) && ut(
        t,
        l,
        e.child,
        n
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function W(t) {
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
  var it = null, ot = null;
  function Gt(t, l, e) {
    return t === e ? !0 : t === l ? (it = t, !0) : !1;
  }
  function L(t, l, e) {
    return t === e ? (ot = t, !1) : t === l ? (ot !== null && (it = t), !0) : !1;
  }
  function gt(t) {
    if (t === null) return null;
    do
      t = t === null ? null : t.return;
    while (t && t.tag !== 5 && t.tag !== 27 && t.tag !== 3);
    return t || null;
  }
  function Et(t, l, e) {
    for (var n = 0, a = t; a; a = e(a)) n++;
    a = 0;
    for (var u = l; u; u = e(u)) a++;
    for (; 0 < n - a; ) t = e(t), n--;
    for (; 0 < a - n; ) l = e(l), a--;
    for (; n--; ) {
      if (t === l || l !== null && t === l.alternate)
        return t;
      t = e(t), l = e(l);
    }
    return null;
  }
  var k = Object.assign, H = /* @__PURE__ */ Symbol.for("react.element"), Tt = /* @__PURE__ */ Symbol.for("react.transitional.element"), wt = /* @__PURE__ */ Symbol.for("react.portal"), Bt = /* @__PURE__ */ Symbol.for("react.fragment"), Mt = /* @__PURE__ */ Symbol.for("react.strict_mode"), $t = /* @__PURE__ */ Symbol.for("react.profiler"), Rt = /* @__PURE__ */ Symbol.for("react.consumer"), bt = /* @__PURE__ */ Symbol.for("react.context"), j = /* @__PURE__ */ Symbol.for("react.forward_ref"), Q = /* @__PURE__ */ Symbol.for("react.suspense"), P = /* @__PURE__ */ Symbol.for("react.suspense_list"), I = /* @__PURE__ */ Symbol.for("react.memo"), M = /* @__PURE__ */ Symbol.for("react.lazy"), qt = /* @__PURE__ */ Symbol.for("react.activity"), It = /* @__PURE__ */ Symbol.for("react.legacy_hidden"), nl = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), h = /* @__PURE__ */ Symbol.for("react.view_transition"), N = /* @__PURE__ */ Symbol.for("react.recoverable"), B = Symbol.iterator;
  function V(t) {
    return t === null || typeof t != "object" ? null : (t = B && t[B] || t["@@iterator"], typeof t == "function" ? t : null);
  }
  var dt = /* @__PURE__ */ Symbol.for("react.client.reference");
  function tt(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === dt ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case Bt:
        return "Fragment";
      case $t:
        return "Profiler";
      case Mt:
        return "StrictMode";
      case Q:
        return "Suspense";
      case P:
        return "SuspenseList";
      case qt:
        return "Activity";
      case h:
        return "ViewTransition";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case wt:
          return "Portal";
        case bt:
          return t.displayName || "Context";
        case Rt:
          return (t._context.displayName || "Context") + ".Consumer";
        case j:
          var l = t.render;
          return t = t.displayName, t || (t = l.displayName || l.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
        case I:
          return l = t.displayName || null, l !== null ? l : tt(t.type) || "Memo";
        case M:
          l = t._payload, t = t._init;
          try {
            return tt(t(l));
          } catch {
          }
      }
    return null;
  }
  var pt = Array.isArray, Z = f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, lt = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Al = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Me = [], Hn = -1;
  function $l(t) {
    return { current: t };
  }
  function al(t) {
    0 > Hn || (t.current = Me[Hn], Me[Hn] = null, Hn--);
  }
  function Ut(t, l) {
    Hn++, Me[Hn] = t.current, t.current = l;
  }
  var Il = $l(null), Ra = $l(null), De = $l(null), Du = $l(null);
  function Ru(t, l) {
    switch (Ut(De, l), Ut(Ra, t), Ut(Il, null), l.nodeType) {
      case 9:
      case 11:
        t = (t = l.documentElement) && (t = t.namespaceURI) ? c0(t) : 0;
        break;
      default:
        if (t = l.tagName, l = l.namespaceURI)
          l = c0(l), t = f0(l, t);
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
    al(Il), Ut(Il, t);
  }
  function jn() {
    al(Il), al(Ra), al(De);
  }
  function Sc(t) {
    var l = t.memoizedState;
    l !== null && (Ea._currentValue = l.memoizedState, Ut(Du, t)), l = Il.current;
    var e = f0(l, t.type);
    l !== e && (Ut(Ra, t), Ut(Il, e));
  }
  function Uu(t) {
    Ra.current === t && (al(Il), al(Ra)), Du.current === t && (al(Du), Ea._currentValue = Al);
  }
  var Tc, Cr;
  function Re(t) {
    if (Tc === void 0)
      try {
        throw Error();
      } catch (e) {
        var l = e.stack.trim().match(/\n( *(at )?)/);
        Tc = l && l[1] || "", Cr = -1 < e.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + Tc + t + Cr;
  }
  var Ec = !1;
  function zc(t, l) {
    if (!t || Ec) return "";
    Ec = !0;
    var e = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var n = {
        DetermineComponentFrameRoot: function() {
          try {
            if (l) {
              var _ = function() {
                throw Error();
              };
              if (Object.defineProperty(_.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(_, []);
                } catch (w) {
                  var y = w;
                }
                Reflect.construct(t, [], _);
              } else {
                try {
                  _.call();
                } catch (w) {
                  y = w;
                }
                _ = !1;
                try {
                  var E = Object.getOwnPropertyDescriptor(
                    t.prototype,
                    "props"
                  );
                  Object.defineProperty(t.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), _ = !0, new t();
                } finally {
                  _ && (E !== void 0 ? Object.defineProperty(t.prototype, "props", E) : delete t.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (w) {
                y = w;
              }
              (_ = t()) && typeof _.catch == "function" && _.catch(function() {
              });
            }
          } catch (w) {
            if (w && y && typeof w.stack == "string")
              return [w.stack, y.stack];
          }
          return [null, null];
        }
      };
      n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var a = Object.getOwnPropertyDescriptor(
        n.DetermineComponentFrameRoot,
        "name"
      );
      a && a.configurable && Object.defineProperty(
        n.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var u = n.DetermineComponentFrameRoot(), c = u[0], o = u[1];
      if (c && o) {
        var d = c.split(`
`), b = o.split(`
`);
        for (a = n = 0; n < d.length && !d[n].includes("DetermineComponentFrameRoot"); )
          n++;
        for (; a < b.length && !b[a].includes(
          "DetermineComponentFrameRoot"
        ); )
          a++;
        if (n === d.length || a === b.length)
          for (n = d.length - 1, a = b.length - 1; 1 <= n && 0 <= a && d[n] !== b[a]; )
            a--;
        for (; 1 <= n && 0 <= a; n--, a--)
          if (d[n] !== b[a]) {
            if (n !== 1 || a !== 1)
              do
                if (n--, a--, 0 > a || d[n] !== b[a]) {
                  var z = `
` + d[n].replace(" at new ", " at ");
                  return t.displayName && z.includes("<anonymous>") && (z = z.replace("<anonymous>", t.displayName)), z;
                }
              while (1 <= n && 0 <= a);
            break;
          }
      }
    } finally {
      Ec = !1, Error.prepareStackTrace = e;
    }
    return (e = t ? t.displayName || t.name : "") ? Re(e) : "";
  }
  function fv(t, l) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Re(t.type);
      case 16:
        return Re("Lazy");
      case 13:
        return t.child !== l && l !== null ? Re("Suspense Fallback") : Re("Suspense");
      case 19:
        return Re("SuspenseList");
      case 0:
      case 15:
        return zc(t.type, !1);
      case 11:
        return zc(t.type.render, !1);
      case 1:
        return zc(t.type, !0);
      case 31:
        return Re("Activity");
      case 30:
        return Re("ViewTransition");
      default:
        return "";
    }
  }
  function xr(t) {
    try {
      var l = "", e = null;
      do
        l += fv(t, e), e = t, t = t.return;
      while (t);
      return l;
    } catch (n) {
      return `
Error generating stack: ` + n.message + `
` + n.stack;
    }
  }
  var Ac = Object.prototype.hasOwnProperty, Oc = i.unstable_scheduleCallback, _c = i.unstable_cancelCallback, ov = i.unstable_shouldYield, rv = i.unstable_requestPaint, Ol = i.unstable_now, sv = i.unstable_getCurrentPriorityLevel, Mr = i.unstable_ImmediatePriority, Dr = i.unstable_UserBlockingPriority, Hu = i.unstable_NormalPriority, dv = i.unstable_LowPriority, Rr = i.unstable_IdlePriority, mv = i.log, hv = i.unstable_setDisableYieldValue, Ua = null, _l = null;
  function Ue(t) {
    if (typeof mv == "function" && hv(t), _l && typeof _l.setStrictMode == "function")
      try {
        _l.setStrictMode(Ua, t);
      } catch {
      }
  }
  var Nl = Math.clz32 ? Math.clz32 : gv, vv = Math.log, yv = Math.LN2;
  function gv(t) {
    return t >>>= 0, t === 0 ? 32 : 31 - (vv(t) / yv | 0) | 0;
  }
  var ju = 256, wu = 262144, Bu = 4194304;
  function on(t) {
    var l = t & 42;
    if (l !== 0) return l;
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
  function qu(t, l, e) {
    var n = t.pendingLanes;
    if (n === 0) return 0;
    var a = 0, u = t.suspendedLanes, c = t.pingedLanes;
    t = t.warmLanes;
    var o = n & 134217727;
    return o !== 0 ? (n = o & ~u, n !== 0 ? a = on(n) : (c &= o, c !== 0 ? a = on(c) : e || (e = o & ~t, e !== 0 && (a = on(e))))) : (o = n & ~u, o !== 0 ? a = on(o) : c !== 0 ? a = on(c) : e || (e = n & ~t, e !== 0 && (a = on(e)))), a === 0 ? 0 : l !== 0 && l !== a && (l & u) === 0 && (u = a & -a, e = l & -l, u >= e || u === 32 && (e & 4194048) !== 0) ? l : a;
  }
  function Ha(t, l) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & l) === 0;
  }
  function Ur(t, l) {
    (l & 8) !== 0 && (l |= l & 32);
    var e = t.entangledLanes;
    if (e !== 0)
      for (t = t.entanglements, e &= l; 0 < e; ) {
        var n = 31 - Nl(e), a = 1 << n;
        l |= t[n], e &= ~a;
      }
    return l;
  }
  function bv(t, l) {
    switch (t) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return l + 250;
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
        return l + 5e3;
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
  function Hr() {
    var t = Bu;
    return Bu <<= 1, (Bu & 62914560) === 0 && (Bu = 4194304), t;
  }
  function Nc(t) {
    for (var l = [], e = 0; 31 > e; e++) l.push(t);
    return l;
  }
  function ja(t, l) {
    t.pendingLanes |= l, l !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0);
  }
  function pv(t, l, e, n, a, u) {
    var c = t.pendingLanes;
    t.pendingLanes = e, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= e, t.entangledLanes &= e, t.errorRecoveryDisabledLanes &= e, t.shellSuspendCounter = 0;
    var o = t.entanglements, d = t.expirationTimes, b = t.hiddenUpdates;
    for (e = c & ~e; 0 < e; ) {
      var z = 31 - Nl(e), _ = 1 << z;
      o[z] = 0, d[z] = -1;
      var y = b[z];
      if (y !== null)
        for (b[z] = null, z = 0; z < y.length; z++) {
          var E = y[z];
          E !== null && (E.lane &= -536870913);
        }
      e &= ~_;
    }
    n !== 0 && jr(t, n, 0), u !== 0 && a === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(c & ~l));
  }
  function jr(t, l, e) {
    t.pendingLanes |= l, t.suspendedLanes &= ~l;
    var n = 31 - Nl(l);
    t.entangledLanes |= l, t.entanglements[n] = t.entanglements[n] | 1073741824 | e & 261930;
  }
  function wr(t, l) {
    var e = t.entangledLanes |= l;
    for (t = t.entanglements; e; ) {
      var n = 31 - Nl(e), a = 1 << n;
      a & l | t[n] & l && (t[n] |= l), e &= ~a;
    }
  }
  function Br(t, l) {
    var e = l & -l;
    return e = (e & 42) !== 0 ? 1 : Cc(e), (e & (t.suspendedLanes | l)) !== 0 ? 0 : e;
  }
  function Cc(t) {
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
  function xc(t) {
    return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function qr() {
    var t = lt.p;
    return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Z0(t.type));
  }
  function Yr(t, l) {
    var e = lt.p;
    try {
      return lt.p = t, l();
    } finally {
      lt.p = e;
    }
  }
  var se = Math.random().toString(36).slice(2), ul = "__reactFiber$" + se, bl = "__reactProps$" + se, wn = "__reactContainer$" + se, Gr = "__reactEvents$" + se, Sv = "__reactListeners$" + se, Tv = "__reactHandles$" + se, Lr = "__reactResources$" + se, wa = "__reactMarker$" + se, Yu = "__reactLoad$" + se;
  function Gu(t) {
    delete t[ul], delete t[bl], delete t[Sv], delete t[Tv];
  }
  function rn(t) {
    var l;
    if (l = t[ul]) return l;
    for (var e = t.parentNode; e; ) {
      if (l = e[wn] || e[ul]) {
        if (e = l.alternate, l.child !== null || e !== null && e.child !== null)
          for (t = O0(t); t !== null; ) {
            if (e = t[ul]) return e;
            t = O0(t);
          }
        return l;
      }
      t = e, e = t.parentNode;
    }
    return null;
  }
  function Bn(t) {
    if (t = t[ul] || t[wn]) {
      var l = t.tag;
      if (l === 5 || l === 6 || l === 13 || l === 31 || l === 26 || l === 27 || l === 3)
        return t;
    }
    return null;
  }
  function Ba(t) {
    var l = t.tag;
    if (l === 5 || l === 26 || l === 27 || l === 6) return t.stateNode;
    throw Error(r(33));
  }
  function qn(t) {
    var l = t[Lr];
    return l || (l = t[Lr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), l;
  }
  function Pt(t) {
    t[wa] = !0;
  }
  function Vr(t) {
    t[Yu] = void 0;
  }
  var Xr = /* @__PURE__ */ new Set(), Qr = {};
  function sn(t, l) {
    Yn(t, l), Yn(t + "Capture", l);
  }
  function Yn(t, l) {
    for (Qr[t] = l, t = 0; t < l.length; t++)
      Xr.add(l[t]);
  }
  var Ev = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Zr = {}, Kr = {};
  function zv(t) {
    return Ac.call(Kr, t) ? !0 : Ac.call(Zr, t) ? !1 : Ev.test(t) ? Kr[t] = !0 : (Zr[t] = !0, !1);
  }
  var zt = !1;
  function Jr() {
    var t = zt;
    return zt = !1, t;
  }
  function Lu(t, l, e) {
    if (zv(l))
      if (e === null) t.removeAttribute(l);
      else {
        switch (typeof e) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(l);
            return;
          case "boolean":
            var n = l.toLowerCase().slice(0, 5);
            if (n !== "data-" && n !== "aria-") {
              t.removeAttribute(l);
              return;
            }
        }
        t.setAttribute(l, e);
      }
  }
  function Vu(t, l, e) {
    if (e === null) t.removeAttribute(l);
    else {
      switch (typeof e) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(l);
          return;
      }
      t.setAttribute(l, e);
    }
  }
  function de(t, l, e, n) {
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
      t.setAttributeNS(l, e, n);
    }
  }
  function Cl(t) {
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
  function kr(t) {
    var l = t.type;
    return (t = t.nodeName) && t.toLowerCase() === "input" && (l === "checkbox" || l === "radio");
  }
  function Av(t, l, e) {
    var n = Object.getOwnPropertyDescriptor(
      t.constructor.prototype,
      l
    );
    if (!t.hasOwnProperty(l) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var a = n.get, u = n.set;
      return Object.defineProperty(t, l, {
        configurable: !0,
        get: function() {
          return a.call(this);
        },
        set: function(c) {
          e = "" + c, u.call(this, c);
        }
      }), Object.defineProperty(t, l, {
        enumerable: n.enumerable
      }), {
        getValue: function() {
          return e;
        },
        setValue: function(c) {
          e = "" + c;
        },
        stopTracking: function() {
          t._valueTracker = null, delete t[l];
        }
      };
    }
  }
  function Mc(t) {
    if (!t._valueTracker) {
      var l = kr(t) ? "checked" : "value";
      t._valueTracker = Av(
        t,
        l,
        "" + t[l]
      );
    }
  }
  function Wr(t) {
    if (!t) return !1;
    var l = t._valueTracker;
    if (!l) return !0;
    var e = l.getValue(), n = "";
    return t && (n = kr(t) ? t.checked ? "true" : "false" : t.value), t = n, t !== e ? (l.setValue(t), !0) : !1;
  }
  var Ov = /[\n"\\]/g;
  function wl(t) {
    return t.replace(
      Ov,
      function(l) {
        return "\\" + l.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Dc(t, l, e, n, a, u, c, o) {
    t.name = "", c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" ? t.type = c : t.removeAttribute("type"), l != null ? c === "number" ? (l === 0 && t.value === "" || t.value != l) && (t.value = "" + Cl(l)) : t.value !== "" + Cl(l) && (t.value = "" + Cl(l)) : c !== "submit" && c !== "reset" || t.removeAttribute("value"), l != null ? c === "number" && t.value == l ? Rc(t, Cl(t.value)) : Rc(t, Cl(l)) : e != null ? Rc(t, Cl(e)) : n != null && t.removeAttribute("value"), a == null && u != null && (t.defaultChecked = !!u), a != null && (t.checked = a && typeof a != "function" && typeof a != "symbol"), o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? t.name = "" + Cl(o) : t.removeAttribute("name");
  }
  function Fr(t, l, e, n, a, u, c, o) {
    if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), l != null || e != null) {
      if (!(u !== "submit" && u !== "reset" || l != null)) {
        Mc(t);
        return;
      }
      e = e != null ? "" + Cl(e) : "", l = l != null ? "" + Cl(l) : e, o || l === t.value || (t.value = l), t.defaultValue = l;
    }
    n = n ?? a, n = typeof n != "function" && typeof n != "symbol" && !!n, t.checked = o ? t.checked : !!n, t.defaultChecked = !!n, c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.name = c), Mc(t);
  }
  function Rc(t, l) {
    t.defaultValue !== "" + l && (t.defaultValue = "" + l);
  }
  function Gn(t, l, e, n) {
    if (t = t.options, l) {
      l = {};
      for (var a = 0; a < e.length; a++)
        l["$" + e[a]] = !0;
      for (e = 0; e < t.length; e++)
        a = l.hasOwnProperty("$" + t[e].value), t[e].selected !== a && (t[e].selected = a), a && n && (t[e].defaultSelected = !0);
    } else {
      for (e = "" + Cl(e), l = null, a = 0; a < t.length; a++) {
        if (t[a].value === e) {
          t[a].selected = !0, n && (t[a].defaultSelected = !0);
          return;
        }
        l !== null || t[a].disabled || (l = t[a]);
      }
      l !== null && (l.selected = !0);
    }
  }
  function $r(t, l, e) {
    if (l != null && (l = "" + Cl(l), l !== t.value && (t.value = l), e == null)) {
      t.defaultValue !== l && (t.defaultValue = l);
      return;
    }
    t.defaultValue = e != null ? "" + Cl(e) : "";
  }
  function Ir(t, l, e, n) {
    if (l == null) {
      if (n != null) {
        if (e != null) throw Error(r(92));
        if (pt(n)) {
          if (1 < n.length) throw Error(r(93));
          n = n[0];
        }
        e = n;
      }
      e == null && (e = ""), l = e;
    }
    e = Cl(l), t.defaultValue = e, n = t.textContent, n === e && n !== "" && n !== null && (t.value = n), Mc(t);
  }
  function Ln(t, l) {
    if (l) {
      var e = t.firstChild;
      if (e && e === t.lastChild && e.nodeType === 3) {
        e.nodeValue = l;
        return;
      }
    }
    t.textContent = l;
  }
  var _v = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Pr(t, l, e) {
    var n = l.indexOf("--") === 0;
    e == null || typeof e == "boolean" || e === "" ? n ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "" : n ? t.setProperty(l, e) : typeof e != "number" || e === 0 || _v.has(l) ? l === "float" ? t.cssFloat = e : t[l] = ("" + e).trim() : t[l] = e + "px";
  }
  function ts(t, l, e) {
    if (l != null && typeof l != "object")
      throw Error(r(62));
    if (t = t.style, e != null) {
      for (var n in e)
        !e.hasOwnProperty(n) || l != null && l.hasOwnProperty(n) || (n.indexOf("--") === 0 ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "", zt = !0);
      for (var a in l)
        n = l[a], l.hasOwnProperty(a) && e[a] !== n && (Pr(t, a, n), zt = !0);
    } else
      for (var u in l)
        l.hasOwnProperty(u) && Pr(t, u, l[u]);
  }
  function Uc(t) {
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
  var Nv = /* @__PURE__ */ new Map([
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
  ]), Cv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Xu(t) {
    return Cv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t;
  }
  function Pl() {
  }
  var Hc = null;
  function jc(t) {
    return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t;
  }
  var Vn = null, Xn = null;
  function ls(t) {
    var l = Bn(t);
    if (l && (t = l.stateNode)) {
      var e = t[bl] || null;
      t: switch (t = l.stateNode, l.type) {
        case "input":
          if (Dc(
            t,
            e.value,
            e.defaultValue,
            e.defaultValue,
            e.checked,
            e.defaultChecked,
            e.type,
            e.name
          ), l = e.name, e.type === "radio" && l != null) {
            for (e = t; e.parentNode; ) e = e.parentNode;
            for (e = e.querySelectorAll(
              'input[name="' + wl(
                "" + l
              ) + '"][type="radio"]'
            ), l = 0; l < e.length; l++) {
              var n = e[l];
              if (n !== t && n.form === t.form) {
                var a = n[bl] || null;
                if (!a) throw Error(r(90));
                Dc(
                  n,
                  a.value,
                  a.defaultValue,
                  a.defaultValue,
                  a.checked,
                  a.defaultChecked,
                  a.type,
                  a.name
                );
              }
            }
            for (l = 0; l < e.length; l++)
              n = e[l], n.form === t.form && Wr(n);
          }
          break t;
        case "textarea":
          $r(t, e.value, e.defaultValue);
          break t;
        case "select":
          l = e.value, l != null && Gn(t, !!e.multiple, l, !1);
      }
    }
  }
  var wc = !1;
  function es(t, l, e) {
    if (wc) return t(l, e);
    wc = !0;
    try {
      var n = t(l);
      return n;
    } finally {
      if (wc = !1, (Vn !== null || Xn !== null) && (Xi(), Vn && (l = Vn, t = Xn, Xn = Vn = null, ls(l), t)))
        for (l = 0; l < t.length; l++) ls(t[l]);
    }
  }
  function qa(t, l) {
    var e = t.stateNode;
    if (e === null) return null;
    var n = e[bl] || null;
    if (n === null) return null;
    e = n[l];
    t: switch (l) {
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
        (n = !n.disabled) || (t = t.type, n = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !n;
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (e && typeof e != "function")
      throw Error(
        r(231, l, typeof e)
      );
    return e;
  }
  var me = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Bc = !1;
  if (me)
    try {
      var Ya = {};
      Object.defineProperty(Ya, "passive", {
        get: function() {
          Bc = !0;
        }
      }), window.addEventListener("test", Ya, Ya), window.removeEventListener("test", Ya, Ya);
    } catch {
      Bc = !1;
    }
  var He = null, qc = null, Qu = null;
  function ns() {
    if (Qu) return Qu;
    var t, l = qc, e = l.length, n, a = "value" in He ? He.value : He.textContent, u = a.length;
    for (t = 0; t < e && l[t] === a[t]; t++) ;
    var c = e - t;
    for (n = 1; n <= c && l[e - n] === a[u - n]; n++) ;
    return Qu = a.slice(t, 1 < n ? 1 - n : void 0);
  }
  function Zu(t) {
    var l = t.keyCode;
    return "charCode" in t ? (t = t.charCode, t === 0 && l === 13 && (t = 13)) : t = l, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0;
  }
  function Ku() {
    return !0;
  }
  function as() {
    return !1;
  }
  function ml(t) {
    function l(e, n, a, u, c) {
      this._reactName = e, this._targetInst = a, this.type = n, this.nativeEvent = u, this.target = c, this.currentTarget = null;
      for (var o in t)
        t.hasOwnProperty(o) && (e = t[o], this[o] = e ? e(u) : u[o]);
      return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Ku : as, this.isPropagationStopped = as, this;
    }
    return k(l.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = Ku);
      },
      stopPropagation: function() {
        var e = this.nativeEvent;
        e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = Ku);
      },
      persist: function() {
      },
      isPersistent: Ku
    }), l;
  }
  var je = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ju = ml(je), Ga = k({}, je, { view: 0, detail: 0 }), xv = ml(Ga), Yc, Gc, La, ku = k({}, Ga, {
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
    getModifierState: Vc,
    button: 0,
    buttons: 0,
    relatedTarget: function(t) {
      return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget;
    },
    movementX: function(t) {
      return "movementX" in t ? t.movementX : (t !== La && (La && t.type === "mousemove" ? (Yc = t.screenX - La.screenX, Gc = t.screenY - La.screenY) : Gc = Yc = 0, La = t), Yc);
    },
    movementY: function(t) {
      return "movementY" in t ? t.movementY : Gc;
    }
  }), us = ml(ku), Mv = k({}, ku, { dataTransfer: 0 }), Dv = ml(Mv), Rv = k({}, Ga, { relatedTarget: 0 }), Lc = ml(Rv), Uv = k({}, je, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Hv = ml(Uv), jv = k({}, je, {
    clipboardData: function(t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    }
  }), wv = ml(jv), Bv = k({}, je, { data: 0 }), is = ml(Bv), qv = {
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
  }, Yv = {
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
  }, Gv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Lv(t) {
    var l = this.nativeEvent;
    return l.getModifierState ? l.getModifierState(t) : (t = Gv[t]) ? !!l[t] : !1;
  }
  function Vc() {
    return Lv;
  }
  var Vv = k({}, Ga, {
    key: function(t) {
      if (t.key) {
        var l = qv[t.key] || t.key;
        if (l !== "Unidentified") return l;
      }
      return t.type === "keypress" ? (t = Zu(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Yv[t.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Vc,
    charCode: function(t) {
      return t.type === "keypress" ? Zu(t) : 0;
    },
    keyCode: function(t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function(t) {
      return t.type === "keypress" ? Zu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    }
  }), Xv = ml(Vv), Qv = k({}, ku, {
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
  }), cs = ml(Qv), Zv = k({}, je, { submitter: 0 }), Kv = ml(Zv), Jv = k({}, Ga, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Vc
  }), kv = ml(Jv), Wv = k({}, je, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Fv = ml(Wv), $v = k({}, ku, {
    deltaX: function(t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function(t) {
      return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Iv = ml($v), Pv = k({}, je, {
    newState: 0,
    oldState: 0,
    source: 0
  }), ty = ml(Pv), ly = [9, 13, 27, 32], Xc = me && "CompositionEvent" in window, Va = null;
  me && "documentMode" in document && (Va = document.documentMode);
  var ey = me && "TextEvent" in window && !Va, fs = me && (!Xc || Va && 8 < Va && 11 >= Va), os = " ", rs = !1;
  function ss(t, l) {
    switch (t) {
      case "keyup":
        return ly.indexOf(l.keyCode) !== -1;
      case "keydown":
        return l.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ds(t) {
    return t = t.detail, typeof t == "object" && "data" in t ? t.data : null;
  }
  var Qn = !1;
  function ny(t, l) {
    switch (t) {
      case "compositionend":
        return ds(l);
      case "keypress":
        return l.which !== 32 ? null : (rs = !0, os);
      case "textInput":
        return t = l.data, t === os && rs ? null : t;
      default:
        return null;
    }
  }
  function ay(t, l) {
    if (Qn)
      return t === "compositionend" || !Xc && ss(t, l) ? (t = ns(), Qu = qc = He = null, Qn = !1, t) : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(l.ctrlKey || l.altKey || l.metaKey) || l.ctrlKey && l.altKey) {
          if (l.char && 1 < l.char.length)
            return l.char;
          if (l.which) return String.fromCharCode(l.which);
        }
        return null;
      case "compositionend":
        return fs && l.locale !== "ko" ? null : l.data;
      default:
        return null;
    }
  }
  var uy = {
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
  function ms(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l === "input" ? !!uy[t.type] : l === "textarea";
  }
  function hs(t, l, e, n) {
    Vn ? Xn ? Xn.push(n) : Xn = [n] : Vn = n, l = Wi(l, "onChange"), 0 < l.length && (e = new Ju(
      "onChange",
      "change",
      null,
      e,
      n
    ), t.push({ event: e, listeners: l }));
  }
  var Xa = null, Qa = null;
  function iy(t) {
    l0(t, 0);
  }
  function Wu(t) {
    var l = Ba(t);
    if (Wr(l)) return t;
  }
  function vs(t, l) {
    if (t === "change") return l;
  }
  var ys = !1;
  if (me) {
    var Qc;
    if (me) {
      var Zc = "oninput" in document;
      if (!Zc) {
        var gs = document.createElement("div");
        gs.setAttribute("oninput", "return;"), Zc = typeof gs.oninput == "function";
      }
      Qc = Zc;
    } else Qc = !1;
    ys = Qc && (!document.documentMode || 9 < document.documentMode);
  }
  function bs() {
    Xa && (Xa.detachEvent("onpropertychange", ps), Qa = Xa = null);
  }
  function ps(t) {
    if (t.propertyName === "value" && Wu(Qa)) {
      var l = [];
      hs(
        l,
        Qa,
        t,
        jc(t)
      ), es(iy, l);
    }
  }
  function cy(t, l, e) {
    t === "focusin" ? (bs(), Xa = l, Qa = e, Xa.attachEvent("onpropertychange", ps)) : t === "focusout" && bs();
  }
  function fy(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Wu(Qa);
  }
  function oy(t, l) {
    if (t === "click") return Wu(l);
  }
  function ry(t, l) {
    if (t === "input" || t === "change")
      return Wu(l);
  }
  function sy(t, l) {
    return t === l && (t !== 0 || 1 / t === 1 / l) || t !== t && l !== l;
  }
  var xl = typeof Object.is == "function" ? Object.is : sy;
  function Za(t, l) {
    if (xl(t, l)) return !0;
    if (typeof t != "object" || t === null || typeof l != "object" || l === null)
      return !1;
    var e = Object.keys(t), n = Object.keys(l);
    if (e.length !== n.length) return !1;
    for (n = 0; n < e.length; n++) {
      var a = e[n];
      if (!Ac.call(l, a) || !xl(t[a], l[a]))
        return !1;
    }
    return !0;
  }
  function Kc(t) {
    if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function Ss(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Ts(t, l) {
    var e = Ss(t);
    t = 0;
    for (var n; e; ) {
      if (e.nodeType === 3) {
        if (n = t + e.textContent.length, t <= l && n >= l)
          return { node: e, offset: l - t };
        t = n;
      }
      t: {
        for (; e; ) {
          if (e.nextSibling) {
            e = e.nextSibling;
            break t;
          }
          e = e.parentNode;
        }
        e = void 0;
      }
      e = Ss(e);
    }
  }
  function Es(t, l) {
    return t && l ? t === l ? !0 : t && t.nodeType === 3 ? !1 : l && l.nodeType === 3 ? Es(t, l.parentNode) : "contains" in t ? t.contains(l) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(l) & 16) : !1 : !1;
  }
  function zs(t) {
    t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
    for (var l = Kc(t.document); l instanceof t.HTMLIFrameElement; ) {
      try {
        var e = typeof l.contentWindow.location.href == "string";
      } catch {
        e = !1;
      }
      if (e) t = l.contentWindow;
      else break;
      l = Kc(t.document);
    }
    return l;
  }
  function Jc(t) {
    var l = t && t.nodeName && t.nodeName.toLowerCase();
    return l && (l === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || l === "textarea" || t.contentEditable === "true");
  }
  var dy = me && "documentMode" in document && 11 >= document.documentMode, Zn = null, kc = null, Ka = null, Wc = !1;
  function As(t, l, e) {
    var n = e.window === e ? e.document : e.nodeType === 9 ? e : e.ownerDocument;
    Wc || Zn == null || Zn !== Kc(n) || (n = Zn, "selectionStart" in n && Jc(n) ? n = { start: n.selectionStart, end: n.selectionEnd } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(), n = {
      anchorNode: n.anchorNode,
      anchorOffset: n.anchorOffset,
      focusNode: n.focusNode,
      focusOffset: n.focusOffset
    }), Ka && Za(Ka, n) || (Ka = n, n = Wi(kc, "onSelect"), 0 < n.length && (l = new Ju(
      "onSelect",
      "select",
      null,
      l,
      e
    ), t.push({ event: l, listeners: n }), l.target = Zn)));
  }
  function dn(t, l) {
    var e = {};
    return e[t.toLowerCase()] = l.toLowerCase(), e["Webkit" + t] = "webkit" + l, e["Moz" + t] = "moz" + l, e;
  }
  var Kn = {
    animationend: dn("Animation", "AnimationEnd"),
    animationiteration: dn("Animation", "AnimationIteration"),
    animationstart: dn("Animation", "AnimationStart"),
    transitionrun: dn("Transition", "TransitionRun"),
    transitionstart: dn("Transition", "TransitionStart"),
    transitioncancel: dn("Transition", "TransitionCancel"),
    transitionend: dn("Transition", "TransitionEnd")
  }, Fc = {}, Os = {};
  me && (Os = document.createElement("div").style, "AnimationEvent" in window || (delete Kn.animationend.animation, delete Kn.animationiteration.animation, delete Kn.animationstart.animation), "TransitionEvent" in window || delete Kn.transitionend.transition);
  function mn(t) {
    if (Fc[t]) return Fc[t];
    if (!Kn[t]) return t;
    var l = Kn[t], e;
    for (e in l)
      if (l.hasOwnProperty(e) && e in Os)
        return Fc[t] = l[e];
    return t;
  }
  var _s = mn("animationend"), Ns = mn("animationiteration"), Cs = mn("animationstart"), my = mn("transitionrun"), hy = mn("transitionstart"), vy = mn("transitioncancel"), xs = mn("transitionend"), Ms = /* @__PURE__ */ new Map(), $c = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  $c.push("scrollEnd");
  function Zl(t, l) {
    Ms.set(t, l), sn(l, [t]);
  }
  var yy = 0;
  function he(t, l) {
    if (t.name != null && t.name !== "auto") return t.name;
    if (l.autoName !== null) return l.autoName;
    t = Wl.identifierPrefix;
    var e = yy++;
    return t = "_" + t + "t_" + e.toString(32) + "_", l.autoName = t;
  }
  function Ds(t) {
    if (t == null || typeof t == "string")
      return t;
    var l = null, e = da;
    if (e !== null)
      for (var n = 0; n < e.length; n++) {
        var a = t[e[n]];
        if (a != null) {
          if (a === "none") return "none";
          l = l == null ? a : l + (" " + a);
        }
      }
    return l ?? t.default;
  }
  function ve(t, l) {
    return t = Ds(t), l = Ds(l), l == null ? t === "auto" ? null : t : l === "auto" ? null : l;
  }
  var Fu = typeof reportError == "function" ? reportError : function(t) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var l = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
        error: t
      });
      if (!window.dispatchEvent(l)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", t);
      return;
    }
    console.error(t);
  }, Bl = [], Jn = 0, Ic = 0;
  function $u() {
    for (var t = Jn, l = Ic = Jn = 0; l < t; ) {
      var e = Bl[l];
      Bl[l++] = null;
      var n = Bl[l];
      Bl[l++] = null;
      var a = Bl[l];
      Bl[l++] = null;
      var u = Bl[l];
      if (Bl[l++] = null, n !== null && a !== null) {
        var c = n.pending;
        c === null ? a.next = a : (a.next = c.next, c.next = a), n.pending = a;
      }
      u !== 0 && Rs(e, a, u);
    }
  }
  function Iu(t, l, e, n) {
    Bl[Jn++] = t, Bl[Jn++] = l, Bl[Jn++] = e, Bl[Jn++] = n, Ic |= n, t.lanes |= n, t = t.alternate, t !== null && (t.lanes |= n);
  }
  function Pc(t, l, e, n) {
    return Iu(t, l, e, n), Pu(t);
  }
  function hn(t, l) {
    return Iu(t, null, null, l), Pu(t);
  }
  function Rs(t, l, e) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e);
    for (var a = !1, u = t.return; u !== null; )
      u.childLanes |= e, n = u.alternate, n !== null && (n.childLanes |= e), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (a = !0)), t = u, u = u.return;
    return t.tag === 3 ? (u = t.stateNode, a && l !== null && (a = 31 - Nl(e), t = u.hiddenUpdates, n = t[a], n === null ? t[a] = [l] : n.push(l), l.lane = e | 536870912), u) : null;
  }
  function Pu(t) {
    if (50 < hu)
      throw hu = 0, Vi = null, Error(r(185));
    for (var l = t.return; l !== null; )
      t = l, l = t.return;
    return t.tag === 3 ? t.stateNode : null;
  }
  var kn = {};
  function gy(t, l, e, n) {
    this.tag = t, this.key = e, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = l, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = n, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function pl(t, l, e, n) {
    return new gy(t, l, e, n);
  }
  function tf(t) {
    return t = t.prototype, !(!t || !t.isReactComponent);
  }
  function ye(t, l) {
    var e = t.alternate;
    return e === null ? (e = pl(
      t.tag,
      l,
      t.key,
      t.mode
    ), e.elementType = t.elementType, e.type = t.type, e.stateNode = t.stateNode, e.alternate = t, t.alternate = e) : (e.pendingProps = l, e.type = t.type, e.flags = 0, e.subtreeFlags = 0, e.deletions = null), e.flags = t.flags & 1206910976, e.childLanes = t.childLanes, e.lanes = t.lanes, e.child = t.child, e.memoizedProps = t.memoizedProps, e.memoizedState = t.memoizedState, e.updateQueue = t.updateQueue, l = t.dependencies, e.dependencies = l === null ? null : { lanes: l.lanes, firstContext: l.firstContext }, e.sibling = t.sibling, e.index = t.index, e.ref = t.ref, e.refCleanup = t.refCleanup, e;
  }
  function Us(t, l) {
    t.flags &= 1206910978;
    var e = t.alternate;
    return e === null ? (t.childLanes = 0, t.lanes = l, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = e.childLanes, t.lanes = e.lanes, t.child = e.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = e.memoizedProps, t.memoizedState = e.memoizedState, t.updateQueue = e.updateQueue, t.type = e.type, l = e.dependencies, t.dependencies = l === null ? null : {
      lanes: l.lanes,
      firstContext: l.firstContext
    }), t;
  }
  function ti(t, l, e, n, a, u) {
    var c = 0;
    if (n = t, typeof n == "function") tf(n) && (c = 1);
    else if (typeof n == "string")
      c = Zg(
        t,
        e,
        Il.current
      ) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
    else
      t: switch (n) {
        case qt:
          return t = pl(31, e, l, a), t.elementType = qt, t.lanes = u, t;
        case Bt:
          return vn(e.children, a, u, l);
        case Mt:
          c = 8, a |= 24;
          break;
        case $t:
          return t = pl(12, e, l, a | 2), t.elementType = $t, t.lanes = u, t;
        case Q:
          return t = pl(13, e, l, a), t.elementType = Q, t.lanes = u, t;
        case P:
          return t = pl(19, e, l, a), t.elementType = P, t.lanes = u, t;
        case It:
        case h:
          return t = a | 32, t = pl(30, e, l, t), t.elementType = h, t.lanes = u, t.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, t;
        default:
          if (typeof n == "object" && n !== null)
            switch (n.$$typeof) {
              case bt:
                c = 10;
                break t;
              case Rt:
                c = 9;
                break t;
              case j:
                c = 11;
                break t;
              case I:
                c = 14;
                break t;
              case M:
                c = 16, n = null;
                break t;
            }
          c = 29, e = Error(
            r(130, t === null ? "null" : typeof t, "")
          ), n = null;
      }
    return l = pl(c, e, l, a), l.elementType = t, l.type = n, l.lanes = u, l;
  }
  function vn(t, l, e, n) {
    return t = pl(7, t, n, l), t.lanes = e, t;
  }
  function lf(t, l, e) {
    return t = pl(6, t, null, l), t.lanes = e, t;
  }
  function Hs(t) {
    var l = pl(18, null, null, 0);
    return l.stateNode = t, l;
  }
  function ef(t, l, e) {
    return l = pl(
      4,
      t.children !== null ? t.children : [],
      t.key,
      l
    ), l.lanes = e, l.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation
    }, l;
  }
  var js = /* @__PURE__ */ new WeakMap();
  function ql(t, l) {
    if (typeof t == "object" && t !== null) {
      var e = js.get(t);
      return e !== void 0 ? e : (l = {
        value: t,
        source: l,
        stack: xr(l)
      }, js.set(t, l), l);
    }
    return {
      value: t,
      source: l,
      stack: xr(l)
    };
  }
  var Wn = [], Fn = 0, li = null, Ja = 0, Yl = [], Gl = 0, we = null, te = 1, le = "";
  function ge(t, l) {
    Wn[Fn++] = Ja, Wn[Fn++] = li, li = t, Ja = l;
  }
  function ws(t, l, e) {
    Yl[Gl++] = te, Yl[Gl++] = le, Yl[Gl++] = we, we = t;
    var n = te;
    t = le;
    var a = 32 - Nl(n) - 1;
    n &= ~(1 << a), e += 1;
    var u = 32 - Nl(l) + a;
    if (30 < u) {
      var c = a - a % 5;
      u = (n & (1 << c) - 1).toString(32), n >>= c, a -= c, te = 1 << 32 - Nl(l) + a | e << a | n, le = u + t;
    } else
      te = 1 << u | e << a | n, le = t;
  }
  function ei(t) {
    t.return !== null && (ge(t, 1), ws(t, 1, 0));
  }
  function nf(t) {
    for (; t === li; )
      li = Wn[--Fn], Wn[Fn] = null, Ja = Wn[--Fn], Wn[Fn] = null;
    for (; t === we; )
      we = Yl[--Gl], Yl[Gl] = null, le = Yl[--Gl], Yl[Gl] = null, te = Yl[--Gl], Yl[Gl] = null;
  }
  function Bs(t, l) {
    Yl[Gl++] = te, Yl[Gl++] = le, Yl[Gl++] = we, te = l.id, le = l.overflow, we = t;
  }
  var tl = null, Ht = null, st = !1, Be = null, Ll = !1, af = Error(r(519));
  function qe(t) {
    var l = Error(
      r(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw ka(ql(l, t)), af;
  }
  function qs(t) {
    var l = t.stateNode, e = t.type, n = t.memoizedProps;
    switch (l[ul] = t, l[bl] = n, e) {
      case "dialog":
        ht("cancel", l), ht("close", l);
        break;
      case "iframe":
      case "object":
      case "embed":
        ht("load", l);
        break;
      case "video":
      case "audio":
        for (e = 0; e < yu.length; e++)
          ht(yu[e], l);
        break;
      case "source":
        ht("error", l);
        break;
      case "img":
      case "image":
      case "link":
        ht("error", l), ht("load", l);
        break;
      case "details":
        ht("toggle", l);
        break;
      case "input":
        ht("invalid", l), Fr(
          l,
          n.value,
          n.defaultValue,
          n.checked,
          n.defaultChecked,
          n.type,
          n.name,
          !0
        );
        break;
      case "select":
        ht("invalid", l);
        break;
      case "textarea":
        ht("invalid", l), Ir(l, n.value, n.defaultValue, n.children);
    }
    e = n.children, typeof e != "string" && typeof e != "number" && typeof e != "bigint" || l.textContent === "" + e || n.suppressHydrationWarning === !0 || u0(l.textContent, e) ? (n.popover != null && (ht("beforetoggle", l), ht("toggle", l)), n.onScroll != null && ht("scroll", l), n.onScrollEnd != null && ht("scrollend", l), n.onClick != null && (l.onclick = Pl), l = !0) : l = !1, l || qe(t, !0);
  }
  function ni(t) {
    for (tl = t.return; tl; )
      switch (tl.tag) {
        case 5:
        case 31:
        case 13:
          Ll = !1;
          return;
        case 27:
        case 3:
          Ll = !0;
          return;
        default:
          tl = tl.return;
      }
  }
  function $n(t) {
    if (t !== tl) return !1;
    if (!st) return ni(t), st = !0, !1;
    var l = t.tag, e;
    if ((e = l !== 3 && l !== 27) && ((e = l === 5) && (e = t.type, e = !(e !== "form" && e !== "button") || wo(t.type, t.memoizedProps)), e = !e), e && Ht && qe(t), ni(t), l === 13) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Ht = A0(t);
    } else if (l === 31) {
      if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
      Ht = A0(t);
    } else
      l === 27 ? (l = Ht, tn(t.type) ? (t = Zo, Zo = null, Ht = t) : Ht = l) : Ht = tl ? Xl(t.stateNode.nextSibling) : null;
    return !0;
  }
  function yn() {
    Ht = tl = null, st = !1;
  }
  function uf() {
    var t = Be;
    return t !== null && (El === null ? El = t : El.push.apply(
      El,
      t
    ), Be = null), t;
  }
  function ka(t) {
    Be === null ? Be = [t] : Be.push(t);
  }
  var cf = $l(null), gn = null, be = null;
  function Ye(t, l, e) {
    Ut(cf, l._currentValue), l._currentValue = e;
  }
  function pe(t) {
    t._currentValue = cf.current, al(cf);
  }
  function ai(t, l, e) {
    for (; t !== null; ) {
      var n = t.alternate;
      if ((t.childLanes & l) !== l ? (t.childLanes |= l, n !== null && (n.childLanes |= l)) : n !== null && (n.childLanes & l) !== l && (n.childLanes |= l), t === e) break;
      t = t.return;
    }
  }
  function ff(t, l, e, n) {
    var a = t.child;
    for (a !== null && (a.return = t); a !== null; ) {
      var u = a.dependencies;
      if (u !== null) {
        var c = a.child;
        u = u.firstContext;
        t: for (; u !== null; ) {
          var o = u;
          u = a;
          for (var d = 0; d < l.length; d++)
            if (o.context === l[d]) {
              u.lanes |= e, o = u.alternate, o !== null && (o.lanes |= e), ai(
                u.return,
                e,
                t
              ), n || (c = null);
              break t;
            }
          u = o.next;
        }
      } else if (a.tag === 18) {
        if (c = a.return, c === null) throw Error(r(341));
        c.lanes |= e, u = c.alternate, u !== null && (u.lanes |= e), ai(c, e, t), c = null;
      } else
        a.tag === 13 && a.memoizedState !== null && a.memoizedState.dehydrated === null ? (a.lanes |= e, c = a.alternate, c !== null && (c.lanes |= e), ai(
          a.return,
          e,
          t
        ), c = a.child, c = c !== null ? c.sibling : null) : c = a.child;
      if (c !== null) c.return = a;
      else
        for (c = a; c !== null; ) {
          if (c === t) {
            c = null;
            break;
          }
          if (a = c.sibling, a !== null) {
            a.return = c.return, c = a;
            break;
          }
          c = c.return;
        }
      a = c;
    }
  }
  function bn(t, l, e, n) {
    t = null;
    for (var a = l, u = !1; a !== null; ) {
      if (!u) {
        if ((a.flags & 524288) !== 0) u = !0;
        else if ((a.flags & 262144) !== 0) break;
      }
      if (a.tag === 10) {
        var c = a.alternate;
        if (c === null) throw Error(r(387));
        if (c = c.memoizedProps, c !== null) {
          var o = a.type;
          xl(a.pendingProps.value, c.value) || (t !== null ? t.push(o) : t = [o]);
        }
      } else if (a === Du.current) {
        if (c = a.alternate, c === null) throw Error(r(387));
        c.memoizedState.memoizedState !== a.memoizedState.memoizedState && (t !== null ? t.push(Ea) : t = [Ea]);
      }
      a = a.return;
    }
    return t !== null && ff(
      l,
      t,
      e,
      n
    ), l.flags |= 262144, t !== null;
  }
  function ui(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!xl(
        t.context._currentValue,
        t.memoizedValue
      ))
        return !0;
      t = t.next;
    }
    return !1;
  }
  function pn(t) {
    gn = t, be = null, t = t.dependencies, t !== null && (t.firstContext = null);
  }
  function il(t) {
    return Ys(gn, t);
  }
  function ii(t, l) {
    return gn === null && pn(t), Ys(t, l);
  }
  function Ys(t, l) {
    var e = l._currentValue;
    if (l = { context: l, memoizedValue: e, next: null }, be === null) {
      if (t === null) throw Error(r(308));
      be = l, t.dependencies = { lanes: 0, firstContext: l }, t.flags |= 524288;
    } else be = be.next = l;
    return e;
  }
  var by = typeof AbortController < "u" ? AbortController : function() {
    var t = [], l = this.signal = {
      aborted: !1,
      addEventListener: function(e, n) {
        t.push(n);
      }
    };
    this.abort = function() {
      l.aborted = !0, t.forEach(function(e) {
        return e();
      });
    };
  }, py = i.unstable_scheduleCallback, Sy = i.unstable_NormalPriority, Zt = {
    $$typeof: bt,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function of() {
    return {
      controller: new by(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Wa(t) {
    t.refCount--, t.refCount === 0 && py(Sy, function() {
      t.controller.abort();
    });
  }
  function Gs(t, l) {
    if ((t.pendingLanes & 4194048) !== 0) {
      var e = t.transitionTypes;
      for (e === null && (e = t.transitionTypes = []), t = 0; t < l.length; t++) {
        var n = l[t];
        e.indexOf(n) === -1 && e.push(n);
      }
    }
  }
  var Fa = null;
  function Ty(t) {
    var l = t.transitionTypes;
    return t.transitionTypes = null, l;
  }
  var $a = null, rf = 0, Sn = 0, In = null;
  function Ey(t, l) {
    if ($a === null) {
      var e = $a = [];
      rf = 0, Sn = No(), In = {
        status: "pending",
        value: void 0,
        then: function(n) {
          e.push(n);
        }
      };
    }
    return rf++, l.then(Ls, Ls), l;
  }
  function Ls() {
    if (--rf === 0 && (Fa = null, $a !== null)) {
      In !== null && (In.status = "fulfilled");
      var t = $a;
      $a = null, Sn = 0, In = null;
      for (var l = 0; l < t.length; l++) (0, t[l])();
    }
  }
  function zy(t, l) {
    var e = [], n = {
      status: "pending",
      value: null,
      reason: null,
      then: function(a) {
        e.push(a);
      }
    };
    return t.then(
      function() {
        n.status = "fulfilled", n.value = l;
        for (var a = 0; a < e.length; a++) (0, e[a])(l);
      },
      function(a) {
        for (n.status = "rejected", n.reason = a, a = 0; a < e.length; a++)
          (0, e[a])(void 0);
      }
    ), n;
  }
  var Vs = Z.S;
  Z.S = function(t, l) {
    if (Hm = Ol(), typeof l == "object" && l !== null && typeof l.then == "function" && Ey(t, l), Fa !== null)
      for (var e = ya; e !== null; )
        Gs(e, Fa), e = e.next;
    if (e = t.types, e !== null) {
      for (var n = ya; n !== null; )
        Gs(n, e), n = n.next;
      if (Sn !== 0) {
        n = Fa, n === null && (n = Fa = []);
        for (var a = 0; a < e.length; a++) {
          var u = e[a];
          n.indexOf(u) === -1 && n.push(u);
        }
      }
    }
    Vs !== null && Vs(t, l);
  };
  var Tn = $l(null);
  function sf() {
    var t = Tn.current;
    return t !== null ? t : Dt.pooledCache;
  }
  function ci(t, l) {
    l === null ? Ut(Tn, Tn.current) : Ut(Tn, l.pool);
  }
  function Xs() {
    var t = sf();
    return t === null ? null : { parent: Zt._currentValue, pool: t };
  }
  var Pn = Error(r(460)), df = Error(r(474)), fi = Error(r(542)), oi = { then: function() {
  } };
  function Qs(t) {
    return t = t.status, t === "fulfilled" || t === "rejected";
  }
  function Zs(t, l, e) {
    switch (e = t[e], e === void 0 ? t.push(l) : e !== l && (l.then(Pl, Pl), l = e), l.status) {
      case "fulfilled":
        return l.value;
      case "rejected":
        throw t = l.reason, Js(t), t === void 0 && !("reason" in l) ? Error(r(600)) : t;
      default:
        if (typeof l.status == "string") l.then(Pl, Pl);
        else {
          if (t = Dt, t !== null && 100 < t.shellSuspendCounter)
            throw Error(r(482));
          t = l, t.status = "pending", t.then(
            function(n) {
              if (l.status === "pending") {
                var a = l;
                a.status = "fulfilled", a.value = n;
              }
            },
            function(n) {
              if (l.status === "pending") {
                var a = l;
                a.status = "rejected", a.reason = n;
              }
            }
          );
        }
        switch (l.status) {
          case "fulfilled":
            return l.value;
          case "rejected":
            throw t = l.reason, Js(t), t;
        }
        throw zn = l, Pn;
    }
  }
  function En(t) {
    try {
      var l = t._init;
      return l(t._payload);
    } catch (e) {
      throw e !== null && typeof e == "object" && typeof e.then == "function" ? (zn = e, Pn) : e;
    }
  }
  var zn = null;
  function Ks() {
    if (zn === null) throw Error(r(459));
    var t = zn;
    return zn = null, t;
  }
  function Js(t) {
    if (t === Pn || t === fi)
      throw Error(r(483));
  }
  var ta = null, Ia = 0;
  function ri(t) {
    var l = Ia;
    return Ia += 1, ta === null && (ta = []), Zs(ta, t, l);
  }
  function Ge(t, l) {
    l = l.props.ref, t.ref = l !== void 0 ? l : null;
  }
  function si(t, l) {
    throw l.$$typeof === H ? Error(r(525)) : (t = Object.prototype.toString.call(l), Error(
      r(
        31,
        t === "[object Object]" ? "object with keys {" + Object.keys(l).join(", ") + "}" : t
      )
    ));
  }
  function ks(t) {
    function l(g, m) {
      if (t) {
        var S = g.deletions;
        S === null ? (g.deletions = [m], g.flags |= 16) : S.push(m);
      }
    }
    function e(g, m) {
      if (!t) return null;
      for (; m !== null; )
        l(g, m), m = m.sibling;
      return null;
    }
    function n(g) {
      for (var m = /* @__PURE__ */ new Map(); g !== null; )
        g.key === null ? m.set(g.index, g) : m.set(g.key, g), g = g.sibling;
      return m;
    }
    function a(g, m) {
      return g = ye(g, m), g.index = 0, g.sibling = null, g;
    }
    function u(g, m, S) {
      return g.index = S, t ? (S = g.alternate, S !== null ? (S = S.index, S < m ? (g.flags |= 2, m) : S) : (g.flags |= 134217730, m)) : (g.flags |= 1048576, m);
    }
    function c(g) {
      return t && g.alternate === null && (g.flags |= 134217730), g;
    }
    function o(g, m, S, A) {
      return m === null || m.tag !== 6 ? (m = lf(S, g.mode, A), m.return = g, m) : (m = a(m, S), m.return = g, m);
    }
    function d(g, m, S, A) {
      var G = S.type;
      return G === Bt ? (g = z(
        g,
        m,
        S.props.children,
        A,
        S.key
      ), Ge(g, S), g) : m !== null && (m.elementType === G || typeof G == "object" && G !== null && G.$$typeof === M && En(G) === m.type) ? (m = a(m, S.props), Ge(m, S), m.return = g, m) : (m = ti(
        S.type,
        S.key,
        S.props,
        null,
        g.mode,
        A
      ), Ge(m, S), m.return = g, m);
    }
    function b(g, m, S, A) {
      return m === null || m.tag !== 4 || m.stateNode.containerInfo !== S.containerInfo || m.stateNode.implementation !== S.implementation ? (m = ef(S, g.mode, A), m.return = g, m) : (m = a(m, S.children || []), m.return = g, m);
    }
    function z(g, m, S, A, G) {
      return m === null || m.tag !== 7 ? (m = vn(
        S,
        g.mode,
        A,
        G
      ), m.return = g, m) : (m = a(m, S), m.return = g, m);
    }
    function _(g, m, S) {
      if (typeof m == "string" && m !== "" || typeof m == "number" || typeof m == "bigint")
        return m = lf(
          "" + m,
          g.mode,
          S
        ), m.return = g, m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case Tt:
            return S = ti(
              m.type,
              m.key,
              m.props,
              null,
              g.mode,
              S
            ), Ge(S, m), S.return = g, S;
          case wt:
            return m = ef(
              m,
              g.mode,
              S
            ), m.return = g, m;
          case M:
            return m = En(m), _(g, m, S);
        }
        if (pt(m) || V(m))
          return m = vn(
            m,
            g.mode,
            S,
            null
          ), m.return = g, m;
        if (typeof m.then == "function")
          return _(g, ri(m), S);
        if (m.$$typeof === bt)
          return _(
            g,
            ii(g, m),
            S
          );
        si(g, m);
      }
      return null;
    }
    function y(g, m, S, A) {
      var G = m !== null ? m.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint")
        return G !== null ? null : o(g, m, "" + S, A);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Tt:
            return S.key === G ? d(g, m, S, A) : null;
          case wt:
            return S.key === G ? b(g, m, S, A) : null;
          case M:
            return S = En(S), y(g, m, S, A);
        }
        if (pt(S) || V(S))
          return G !== null ? null : z(g, m, S, A, null);
        if (typeof S.then == "function")
          return y(
            g,
            m,
            ri(S),
            A
          );
        if (S.$$typeof === bt)
          return y(
            g,
            m,
            ii(g, S),
            A
          );
        si(g, S);
      }
      return null;
    }
    function E(g, m, S, A, G) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return g = g.get(S) || null, o(m, g, "" + A, G);
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case Tt:
            return g = g.get(
              A.key === null ? S : A.key
            ) || null, d(m, g, A, G);
          case wt:
            return g = g.get(
              A.key === null ? S : A.key
            ) || null, b(m, g, A, G);
          case M:
            return A = En(A), E(
              g,
              m,
              S,
              A,
              G
            );
        }
        if (pt(A) || V(A))
          return g = g.get(S) || null, z(m, g, A, G, null);
        if (typeof A.then == "function")
          return E(
            g,
            m,
            S,
            ri(A),
            G
          );
        if (A.$$typeof === bt)
          return E(
            g,
            m,
            S,
            ii(m, A),
            G
          );
        si(m, A);
      }
      return null;
    }
    function w(g, m, S, A) {
      for (var G = null, yt = null, $ = m, et = m = 0, kt = null; $ !== null && et < S.length; et++) {
        $.index > et ? (kt = $, $ = null) : kt = $.sibling;
        var St = y(
          g,
          $,
          S[et],
          A
        );
        if (St === null) {
          $ === null && ($ = kt);
          break;
        }
        t && $ && St.alternate === null && l(g, $), m = u(St, m, et), yt === null ? G = St : yt.sibling = St, yt = St, $ = kt;
      }
      if (et === S.length)
        return e(g, $), st && ge(g, et), G;
      if ($ === null) {
        for (; et < S.length; et++)
          $ = _(g, S[et], A), $ !== null && (m = u(
            $,
            m,
            et
          ), yt === null ? G = $ : yt.sibling = $, yt = $);
        return st && ge(g, et), G;
      }
      for ($ = n($); et < S.length; et++)
        kt = E(
          $,
          g,
          et,
          S[et],
          A
        ), kt !== null && (t && (St = kt.alternate, St !== null && $.delete(St.key === null ? et : St.key)), m = u(
          kt,
          m,
          et
        ), yt === null ? G = kt : yt.sibling = kt, yt = kt);
      return t && $.forEach(function(un) {
        return l(g, un);
      }), st && ge(g, et), G;
    }
    function K(g, m, S, A) {
      if (S == null) throw Error(r(151));
      for (var G = null, yt = null, $ = m, et = m = 0, kt = null, St = S.next(); $ !== null && !St.done; et++, St = S.next()) {
        $.index > et ? (kt = $, $ = null) : kt = $.sibling;
        var un = y(g, $, St.value, A);
        if (un === null) {
          $ === null && ($ = kt);
          break;
        }
        t && $ && un.alternate === null && l(g, $), m = u(un, m, et), yt === null ? G = un : yt.sibling = un, yt = un, $ = kt;
      }
      if (St.done)
        return e(g, $), st && ge(g, et), G;
      if ($ === null) {
        for (; !St.done; et++, St = S.next())
          St = _(g, St.value, A), St !== null && (m = u(St, m, et), yt === null ? G = St : yt.sibling = St, yt = St);
        return st && ge(g, et), G;
      }
      for ($ = n($); !St.done; et++, St = S.next())
        St = E($, g, et, St.value, A), St !== null && (t && (kt = St.alternate, kt !== null && $.delete(
          kt.key === null ? et : kt.key
        )), m = u(St, m, et), yt === null ? G = St : yt.sibling = St, yt = St);
      return t && $.forEach(function(nb) {
        return l(g, nb);
      }), st && ge(g, et), G;
    }
    function ft(g, m, S, A) {
      if (typeof S == "object" && S !== null && S.type === Bt && S.key === null && S.props.ref === void 0 && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case Tt:
            t: {
              for (var G = S.key; m !== null; ) {
                if (m.key === G) {
                  if (G = S.type, G === Bt) {
                    if (m.tag === 7) {
                      e(
                        g,
                        m.sibling
                      ), A = a(
                        m,
                        S.props.children
                      ), Ge(A, S), A.return = g, g = A;
                      break t;
                    }
                  } else if (m.elementType === G || typeof G == "object" && G !== null && G.$$typeof === M && En(G) === m.type) {
                    e(
                      g,
                      m.sibling
                    ), A = a(m, S.props), Ge(A, S), A.return = g, g = A;
                    break t;
                  }
                  e(g, m);
                  break;
                } else l(g, m);
                m = m.sibling;
              }
              S.type === Bt ? (A = vn(
                S.props.children,
                g.mode,
                A,
                S.key
              ), Ge(A, S), A.return = g, g = A) : (A = ti(
                S.type,
                S.key,
                S.props,
                null,
                g.mode,
                A
              ), Ge(A, S), A.return = g, g = A);
            }
            return c(g);
          case wt:
            t: {
              for (G = S.key; m !== null; ) {
                if (m.key === G)
                  if (m.tag === 4 && m.stateNode.containerInfo === S.containerInfo && m.stateNode.implementation === S.implementation) {
                    e(
                      g,
                      m.sibling
                    ), A = a(m, S.children || []), A.return = g, g = A;
                    break t;
                  } else {
                    e(g, m);
                    break;
                  }
                else l(g, m);
                m = m.sibling;
              }
              A = ef(S, g.mode, A), A.return = g, g = A;
            }
            return c(g);
          case M:
            return S = En(S), ft(
              g,
              m,
              S,
              A
            );
        }
        if (pt(S))
          return w(
            g,
            m,
            S,
            A
          );
        if (V(S)) {
          if (G = V(S), typeof G != "function") throw Error(r(150));
          return S = G.call(S), K(
            g,
            m,
            S,
            A
          );
        }
        if (typeof S.then == "function")
          return ft(
            g,
            m,
            ri(S),
            A
          );
        if (S.$$typeof === bt)
          return ft(
            g,
            m,
            ii(g, S),
            A
          );
        si(g, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" || typeof S == "bigint" ? (S = "" + S, m !== null && m.tag === 6 ? (e(g, m.sibling), A = a(m, S), A.return = g, g = A) : (e(g, m), A = lf(S, g.mode, A), A.return = g, g = A), c(g)) : e(g, m);
    }
    return function(g, m, S, A) {
      try {
        Ia = 0;
        var G = ft(
          g,
          m,
          S,
          A
        );
        return ta = null, G;
      } catch ($) {
        if ($ === Pn || $ === fi) throw $;
        var yt = pl(29, $, null, g.mode);
        return yt.lanes = A, yt.return = g, yt;
      }
    };
  }
  var An = ks(!0), Ws = ks(!1), Le = !1;
  function mf(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function hf(t, l) {
    t = t.updateQueue, l.updateQueue === t && (l.updateQueue = {
      baseState: t.baseState,
      firstBaseUpdate: t.firstBaseUpdate,
      lastBaseUpdate: t.lastBaseUpdate,
      shared: t.shared,
      callbacks: null
    });
  }
  function Ve(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Xe(t, l, e) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (n = n.shared, (At & 2) !== 0) {
      var a = n.pending;
      return a === null ? l.next = l : (l.next = a.next, a.next = l), n.pending = l, l = Pu(t), Rs(t, null, e), l;
    }
    return Iu(t, n, l, e), Pu(t);
  }
  function Pa(t, l, e) {
    if (l = l.updateQueue, l !== null && (l = l.shared, (e & 4194048) !== 0)) {
      var n = l.lanes;
      n &= t.pendingLanes, e |= n, l.lanes = e, wr(t, e);
    }
  }
  function vf(t, l) {
    var e = t.updateQueue, n = t.alternate;
    if (n !== null && (n = n.updateQueue, e === n)) {
      var a = null, u = null;
      if (e = e.firstBaseUpdate, e !== null) {
        do {
          var c = {
            lane: e.lane,
            tag: e.tag,
            payload: e.payload,
            callback: null,
            next: null
          };
          u === null ? a = u = c : u = u.next = c, e = e.next;
        } while (e !== null);
        u === null ? a = u = l : u = u.next = l;
      } else a = u = l;
      e = {
        baseState: n.baseState,
        firstBaseUpdate: a,
        lastBaseUpdate: u,
        shared: n.shared,
        callbacks: n.callbacks
      }, t.updateQueue = e;
      return;
    }
    t = e.lastBaseUpdate, t === null ? e.firstBaseUpdate = l : t.next = l, e.lastBaseUpdate = l;
  }
  var yf = !1;
  function tu() {
    if (yf) {
      var t = In;
      if (t !== null) throw t;
    }
  }
  function lu(t, l, e, n) {
    yf = !1;
    var a = t.updateQueue;
    Le = !1;
    var u = a.firstBaseUpdate, c = a.lastBaseUpdate, o = a.shared.pending;
    if (o !== null) {
      a.shared.pending = null;
      var d = o, b = d.next;
      d.next = null, c === null ? u = b : c.next = b, c = d;
      var z = t.alternate;
      z !== null && (z = z.updateQueue, o = z.lastBaseUpdate, o !== c && (o === null ? z.firstBaseUpdate = b : o.next = b, z.lastBaseUpdate = d));
    }
    if (u !== null) {
      var _ = a.baseState;
      c = 0, z = b = d = null, o = u;
      do {
        var y = o.lane & -536870913, E = y !== o.lane;
        if (E ? (vt & y) === y : (n & y) === y) {
          y !== 0 && y === Sn && (yf = !0), z !== null && (z = z.next = {
            lane: 0,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          });
          t: {
            var w = t, K = o;
            y = l;
            var ft = e;
            switch (K.tag) {
              case 1:
                if (w = K.payload, typeof w == "function") {
                  _ = w.call(ft, _, y);
                  break t;
                }
                _ = w;
                break t;
              case 3:
                w.flags = w.flags & -65537 | 128;
              case 0:
                if (w = K.payload, y = typeof w == "function" ? w.call(ft, _, y) : w, y == null) break t;
                _ = k({}, _, y);
                break t;
              case 2:
                Le = !0;
            }
          }
          y = o.callback, y !== null && (t.flags |= 64, E && (t.flags |= 8192), E = a.callbacks, E === null ? a.callbacks = [y] : E.push(y));
        } else
          E = {
            lane: y,
            tag: o.tag,
            payload: o.payload,
            callback: o.callback,
            next: null
          }, z === null ? (b = z = E, d = _) : z = z.next = E, c |= y;
        if (o = o.next, o === null) {
          if (o = a.shared.pending, o === null)
            break;
          E = o, o = E.next, E.next = null, a.lastBaseUpdate = E, a.shared.pending = null;
        }
      } while (!0);
      z === null && (d = _), a.baseState = d, a.firstBaseUpdate = b, a.lastBaseUpdate = z, u === null && (a.shared.lanes = 0), Fe |= c, t.lanes = c, t.memoizedState = _;
    }
  }
  function Fs(t, l) {
    if (typeof t != "function")
      throw Error(r(191, t));
    t.call(l);
  }
  function $s(t, l) {
    var e = t.callbacks;
    if (e !== null)
      for (t.callbacks = null, t = 0; t < e.length; t++)
        Fs(e[t], l);
  }
  var Qe = $l(null), di = $l(0);
  function Is(t, l) {
    t = Ae, Ut(di, t), Ut(Qe, l), Ae = t | l.baseLanes;
  }
  function gf() {
    Ut(di, Ae), Ut(Qe, Qe.current);
  }
  function bf() {
    Ae = di.current, al(Qe), al(di);
  }
  var cl = $l(null), dl = null;
  function Ze(t) {
    var l = t.alternate;
    Ut(fl, fl.current & 1), Ut(cl, t), dl === null && (l === null || Qe.current !== null || l.memoizedState !== null) && (dl = t);
  }
  function pf(t) {
    Ut(fl, fl.current), Ut(cl, t), dl === null && (dl = t);
  }
  function Ps(t) {
    t.tag === 22 ? (Ut(fl, fl.current), Ut(cl, t), dl === null && (dl = t)) : Ke();
  }
  function Ke() {
    Ut(fl, fl.current), Ut(cl, cl.current);
  }
  function Ml(t) {
    al(cl), dl === t && (dl = null), al(fl);
  }
  var fl = $l(0);
  function eu(t, l) {
    Ut(cl, cl.current), Ut(fl, l);
  }
  function Sf(t) {
    al(fl), al(cl), dl === t && (dl = null);
  }
  function mi(t) {
    for (var l = t; l !== null; ) {
      if (l.tag === 13) {
        var e = l.memoizedState;
        if (e !== null && (e = e.dehydrated, e === null || Xo(e) || Qo(e)))
          return l;
      } else if (l.tag === 19 && l.memoizedProps.revealOrder !== "independent") {
        if ((l.flags & 128) !== 0) return l;
      } else if (l.child !== null) {
        l.child.return = l, l = l.child;
        continue;
      }
      if (l === t) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === t) return null;
        l = l.return;
      }
      l.sibling.return = l.return, l = l.sibling;
    }
    return null;
  }
  var Se = 0, ct = null, xt = null, Kt = null, hi = !1, la = !1, On = !1, vi = 0, nu = 0, ea = null, Ay = 0;
  function Vt() {
    throw Error(r(321));
  }
  function Tf(t, l) {
    if (l === null) return !1;
    for (var e = 0; e < l.length && e < t.length; e++)
      if (!xl(t[e], l[e])) return !1;
    return !0;
  }
  function Ef(t, l, e, n, a, u) {
    return Se = u, ct = l, l.memoizedState = null, l.updateQueue = null, l.lanes = 0, Z.H = t === null || t.memoizedState === null ? wd : Bd, On = !1, u = e(n, a), On = !1, la && (u = ld(
      l,
      e,
      n,
      a
    )), td(t), u;
  }
  function td(t) {
    Z.H = Ei;
    var l = xt !== null && xt.next !== null;
    if (Se = 0, Kt = xt = ct = null, hi = !1, nu = 0, ea = null, l) throw Error(r(300));
    t === null || Jt || (t = t.dependencies, t !== null && ui(t) && (Jt = !0));
  }
  function ld(t, l, e, n) {
    ct = t;
    var a = 0;
    do {
      if (la && (ea = null), nu = 0, la = !1, 25 <= a) throw Error(r(301));
      if (a += 1, Kt = xt = null, t.updateQueue != null) {
        var u = t.updateQueue;
        u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0);
      }
      Z.H = Ry, u = l(e, n);
    } while (la);
    return u;
  }
  function Oy() {
    var t = Z.H, l = t.useState()[0];
    return l = typeof l.then == "function" ? au(l) : l, t = t.useState()[0], (xt !== null ? xt.memoizedState : null) !== t && (ct.flags |= 1024), l;
  }
  function zf() {
    var t = vi !== 0;
    return vi = 0, t;
  }
  function Af(t, l, e) {
    l.updateQueue = t.updateQueue, l.flags &= -2053, t.lanes &= ~e;
  }
  function Of(t) {
    if (hi) {
      for (t = t.memoizedState; t !== null; ) {
        var l = t.queue;
        l !== null && (l.pending = null), t = t.next;
      }
      hi = !1;
    }
    Se = 0, Kt = xt = ct = null, la = !1, nu = vi = 0, ea = null;
  }
  function hl() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Kt === null ? ct.memoizedState = Kt = t : Kt = Kt.next = t, Kt;
  }
  function Qt() {
    if (xt === null) {
      var t = ct.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = xt.next;
    var l = Kt === null ? ct.memoizedState : Kt.next;
    if (l !== null)
      Kt = l, xt = t;
    else {
      if (t === null)
        throw ct.alternate === null ? Error(r(467)) : Error(r(310));
      xt = t, t = {
        memoizedState: xt.memoizedState,
        baseState: xt.baseState,
        baseQueue: xt.baseQueue,
        queue: xt.queue,
        next: null
      }, Kt === null ? ct.memoizedState = Kt = t : Kt = Kt.next = t;
    }
    return Kt;
  }
  function yi() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function au(t) {
    var l = nu;
    return nu += 1, ea === null && (ea = []), t = Zs(ea, t, l), l = ct, (Kt === null ? l.memoizedState : Kt.next) === null && (l = l.alternate, Z.H = l === null || l.memoizedState === null ? wd : Bd), t;
  }
  function gi(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return au(t);
      if (t.$$typeof === N) return;
      if (t.$$typeof === bt) return il(t);
    }
    throw Error(r(438, String(t)));
  }
  function _f(t) {
    var l = null, e = ct.updateQueue;
    if (e !== null && (l = e.memoCache), l == null) {
      var n = ct.alternate;
      n !== null && (n = n.updateQueue, n !== null && (n = n.memoCache, n != null && (l = {
        data: n.data.map(function(a) {
          return a.slice();
        }),
        index: 0
      })));
    }
    if (l == null && (l = { data: [], index: 0 }), e === null && (e = yi(), ct.updateQueue = e), e.memoCache = l, e = l.data[l.index], e === void 0)
      for (e = l.data[l.index] = Array(t), n = 0; n < t; n++)
        e[n] = nl;
    return l.index++, e;
  }
  function Te(t, l) {
    return typeof l == "function" ? l(t) : l;
  }
  function bi(t) {
    var l = Qt();
    return Nf(l, xt, t);
  }
  function Nf(t, l, e) {
    var n = t.queue;
    if (n === null) throw Error(r(311));
    n.lastRenderedReducer = e;
    var a = t.baseQueue, u = n.pending;
    if (u !== null) {
      if (a !== null) {
        var c = a.next;
        a.next = u.next, u.next = c;
      }
      l.baseQueue = a = u, n.pending = null;
    }
    if (u = t.baseState, a === null) t.memoizedState = u;
    else {
      l = a.next;
      var o = c = null, d = null, b = l, z = !1;
      do {
        var _ = b.lane & -536870913;
        if (_ !== b.lane ? (vt & _) === _ : (Se & _) === _) {
          var y = b.revertLane;
          if (y === 0)
            d !== null && (d = d.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }), _ === Sn && (z = !0);
          else if ((Se & y) === y) {
            b = b.next, y === Sn && (z = !0);
            continue;
          } else
            _ = {
              lane: 0,
              revertLane: b.revertLane,
              gesture: null,
              action: b.action,
              hasEagerState: b.hasEagerState,
              eagerState: b.eagerState,
              next: null
            }, d === null ? (o = d = _, c = u) : d = d.next = _, ct.lanes |= y, Fe |= y;
          _ = b.action, On && e(u, _), u = b.hasEagerState ? b.eagerState : e(u, _);
        } else
          y = {
            lane: _,
            revertLane: b.revertLane,
            gesture: b.gesture,
            action: b.action,
            hasEagerState: b.hasEagerState,
            eagerState: b.eagerState,
            next: null
          }, d === null ? (o = d = y, c = u) : d = d.next = y, ct.lanes |= _, Fe |= _;
        b = b.next;
      } while (b !== null && b !== l);
      if (d === null ? c = u : d.next = o, !xl(u, t.memoizedState) && (Jt = !0, z && (e = In, e !== null)))
        throw e;
      t.memoizedState = u, t.baseState = c, t.baseQueue = d, n.lastRenderedState = u;
    }
    return a === null && (n.lanes = 0), [t.memoizedState, n.dispatch];
  }
  function Cf(t) {
    var l = Qt(), e = l.queue;
    if (e === null) throw Error(r(311));
    e.lastRenderedReducer = t;
    var n = e.dispatch, a = e.pending, u = l.memoizedState;
    if (a !== null) {
      e.pending = null;
      var c = a = a.next;
      do
        u = t(u, c.action), c = c.next;
      while (c !== a);
      xl(u, l.memoizedState) || (Jt = !0), l.memoizedState = u, l.baseQueue === null && (l.baseState = u), e.lastRenderedState = u;
    }
    return [u, n];
  }
  function ed(t, l, e) {
    var n = ct, a = Qt(), u = st;
    if (u) {
      if (e === void 0) throw Error(r(407));
      e = e();
    } else e = l();
    var c = !xl(
      (xt || a).memoizedState,
      e
    );
    if (c && (a.memoizedState = e, Jt = !0), a = a.queue, Df(ud.bind(null, n, a, t), [
      t
    ]), t = a.getSnapshot !== l || c || Kt !== null && (Kt.memoizedState.tag & 1) !== 0, na(
      t ? 9 : 8,
      { destroy: void 0 },
      ad.bind(null, n, a, e, l),
      null
    ), t) {
      if (n.flags |= 2048, Dt === null) throw Error(r(349));
      u || (Se & 127) !== 0 || nd(n, l, e);
    }
    return e;
  }
  function nd(t, l, e) {
    t.flags |= 16384, t = { getSnapshot: l, value: e }, l = ct.updateQueue, l === null ? (l = yi(), ct.updateQueue = l, l.stores = [t]) : (e = l.stores, e === null ? l.stores = [t] : e.push(t));
  }
  function ad(t, l, e, n) {
    l.value = e, l.getSnapshot = n, id(l) && cd(t);
  }
  function ud(t, l, e) {
    return e(function() {
      id(l) && cd(t);
    });
  }
  function id(t) {
    var l = t.getSnapshot;
    t = t.value;
    try {
      var e = l();
      return !xl(t, e);
    } catch {
      return !0;
    }
  }
  function cd(t) {
    var l = hn(t, 2);
    l !== null && zl(l, t, 2);
  }
  function xf(t) {
    var l = hl();
    if (typeof t == "function") {
      var e = t;
      if (t = e(), On) {
        Ue(!0);
        try {
          e();
        } finally {
          Ue(!1);
        }
      }
    }
    return l.memoizedState = l.baseState = t, l.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Te,
      lastRenderedState: t
    }, l;
  }
  function fd(t, l, e, n) {
    return t.baseState = e, Nf(
      t,
      xt,
      typeof n == "function" ? n : Te
    );
  }
  function _y(t, l, e, n, a) {
    if (Ti(t)) throw Error(r(485));
    if (t = l.action, t !== null) {
      var u = {
        payload: a,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(c) {
          u.listeners.push(c);
        }
      };
      Z.T !== null ? e(!0) : u.isTransition = !1, n(u), e = l.pending, e === null ? (u.next = l.pending = u, od(l, u)) : (u.next = e.next, l.pending = e.next = u);
    }
  }
  function od(t, l) {
    var e = l.action, n = l.payload, a = t.state;
    if (l.isTransition) {
      var u = Z.T, c = {};
      c.types = u !== null ? u.types : null, Z.T = c;
      try {
        var o = e(a, n), d = Z.S;
        d !== null && d(c, o), rd(t, l, o);
      } catch (b) {
        Mf(t, l, b);
      } finally {
        u !== null && c.types !== null && (u.types = c.types), Z.T = u;
      }
    } else
      try {
        u = e(a, n), rd(t, l, u);
      } catch (b) {
        Mf(t, l, b);
      }
  }
  function rd(t, l, e) {
    e !== null && typeof e == "object" && typeof e.then == "function" ? e.then(
      function(n) {
        sd(t, l, n);
      },
      function(n) {
        return Mf(t, l, n);
      }
    ) : sd(t, l, e);
  }
  function sd(t, l, e) {
    l.status = "fulfilled", l.value = e, dd(l), t.state = e, l = t.pending, l !== null && (e = l.next, e === l ? t.pending = null : (e = e.next, l.next = e, od(t, e)));
  }
  function Mf(t, l, e) {
    var n = t.pending;
    if (t.pending = null, n !== null) {
      n = n.next;
      do
        l.status = "rejected", l.reason = e, dd(l), l = l.next;
      while (l !== n);
    }
    t.action = null;
  }
  function dd(t) {
    t = t.listeners;
    for (var l = 0; l < t.length; l++) (0, t[l])();
  }
  function md(t, l) {
    return l;
  }
  function hd(t, l) {
    if (st) {
      var e = Dt.formState;
      if (e !== null) {
        t: {
          var n = ct;
          if (st) {
            if (Ht) {
              l: {
                for (var a = Ht, u = Ll; a.nodeType !== 8; ) {
                  if (!u) {
                    a = null;
                    break l;
                  }
                  if (a = Xl(
                    a.nextSibling
                  ), a === null) {
                    a = null;
                    break l;
                  }
                }
                u = a.data, a = u === "F!" || u === "F" ? a : null;
              }
              if (a) {
                Ht = Xl(
                  a.nextSibling
                ), n = a.data === "F!";
                break t;
              }
            }
            qe(n);
          }
          n = !1;
        }
        n && (l = e[0]);
      }
    }
    return e = hl(), e.memoizedState = e.baseState = l, n = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: md,
      lastRenderedState: l
    }, e.queue = n, e = Ud.bind(
      null,
      ct,
      n
    ), n.dispatch = e, n = xf(!1), u = wf.bind(
      null,
      ct,
      !1,
      n.queue
    ), n = hl(), a = {
      state: l,
      dispatch: null,
      action: t,
      pending: null
    }, n.queue = a, e = _y.bind(
      null,
      ct,
      a,
      u,
      e
    ), a.dispatch = e, n.memoizedState = t, [l, e, !1];
  }
  function vd(t) {
    var l = Qt();
    return yd(l, xt, t);
  }
  function yd(t, l, e) {
    if (l = Nf(
      t,
      l,
      md
    )[0], t = bi(Te)[0], typeof l == "object" && l !== null && typeof l.then == "function")
      try {
        var n = au(l);
      } catch (c) {
        throw c === Pn ? fi : c;
      }
    else n = l;
    l = Qt();
    var a = l.queue, u = a.dispatch;
    return e !== l.memoizedState && (ct.flags |= 2048, na(
      9,
      { destroy: void 0 },
      Ny.bind(null, a, e),
      null
    )), [n, u, t];
  }
  function Ny(t, l) {
    t.action = l;
  }
  function gd(t) {
    var l = Qt(), e = xt;
    if (e !== null)
      return yd(l, e, t);
    Qt(), l = l.memoizedState, e = Qt();
    var n = e.queue.dispatch;
    return e.memoizedState = t, [l, n, !1];
  }
  function na(t, l, e, n) {
    return t = { tag: t, create: e, deps: n, inst: l, next: null }, l = ct.updateQueue, l === null && (l = yi(), ct.updateQueue = l), e = l.lastEffect, e === null ? l.lastEffect = t.next = t : (n = e.next, e.next = t, t.next = n, l.lastEffect = t), t;
  }
  function bd() {
    return Qt().memoizedState;
  }
  function pi(t, l, e, n) {
    var a = hl();
    ct.flags |= t, a.memoizedState = na(
      1 | l,
      { destroy: void 0 },
      e,
      n === void 0 ? null : n
    );
  }
  function Si(t, l, e, n) {
    var a = Qt();
    n = n === void 0 ? null : n;
    var u = a.memoizedState.inst;
    xt !== null && n !== null && Tf(n, xt.memoizedState.deps) ? a.memoizedState = na(l, u, e, n) : (ct.flags |= t, a.memoizedState = na(
      1 | l,
      u,
      e,
      n
    ));
  }
  function pd(t, l) {
    pi(8390656, 8, t, l);
  }
  function Df(t, l) {
    Si(2048, 8, t, l);
  }
  function Cy(t) {
    ct.flags |= 4;
    var l = ct.updateQueue;
    if (l === null)
      l = yi(), ct.updateQueue = l, l.events = [t];
    else {
      var e = l.events;
      e === null ? l.events = [t] : e.push(t);
    }
  }
  function Sd(t) {
    var l = Qt().memoizedState;
    return Cy({ ref: l, nextImpl: t }), function() {
      if ((At & 2) !== 0) throw Error(r(440));
      return l.impl.apply(void 0, arguments);
    };
  }
  function Td(t, l) {
    return Si(4, 2, t, l);
  }
  function Ed(t, l) {
    return Si(4, 4, t, l);
  }
  function zd(t, l) {
    if (typeof l == "function") {
      t = t();
      var e = l(t);
      return function() {
        typeof e == "function" ? e() : l(null);
      };
    }
    if (l != null)
      return t = t(), l.current = t, function() {
        l.current = null;
      };
  }
  function Ad(t, l, e) {
    e = e != null ? e.concat([t]) : null, Si(4, 4, zd.bind(null, l, t), e);
  }
  function Rf() {
  }
  function Od(t, l) {
    var e = Qt();
    l = l === void 0 ? null : l;
    var n = e.memoizedState;
    return l !== null && Tf(l, n[1]) ? n[0] : (e.memoizedState = [t, l], t);
  }
  function _d(t, l) {
    var e = Qt();
    l = l === void 0 ? null : l;
    var n = e.memoizedState;
    if (l !== null && Tf(l, n[1]))
      return n[0];
    if (n = t(), On) {
      Ue(!0);
      try {
        t();
      } finally {
        Ue(!1);
      }
    }
    return e.memoizedState = [n, l], n;
  }
  function Uf(t, l, e) {
    return e === void 0 || (Se & 1073741824) !== 0 && (vt & 261930) === 0 ? t.memoizedState = l : (t.memoizedState = e, t = wm(), ct.lanes |= t, Fe |= t, e);
  }
  function Nd(t, l, e, n) {
    return xl(e, l) ? e : Qe.current !== null ? (t = Uf(t, e, n), xl(t, l) || (Jt = !0), t) : (Se & 106) === 0 || (Se & 1073741824) !== 0 && (vt & 261930) === 0 ? (Jt = !0, t.memoizedState = e) : (t = wm(), ct.lanes |= t, Fe |= t, l);
  }
  function Cd(t, l, e, n, a) {
    var u = lt.p;
    lt.p = u !== 0 && 8 > u ? u : 8;
    var c = Z.T, o = {};
    o.types = c !== null ? c.types : null, Z.T = o, wf(t, !1, l, e);
    try {
      var d = a(), b = Z.S;
      if (b !== null && b(o, d), d !== null && typeof d == "object" && typeof d.then == "function") {
        var z = zy(
          d,
          n
        );
        uu(
          t,
          l,
          z,
          Hl(t)
        );
      } else
        uu(
          t,
          l,
          n,
          Hl(t)
        );
    } catch (_) {
      uu(
        t,
        l,
        { then: function() {
        }, status: "rejected", reason: _ },
        Hl()
      );
    } finally {
      lt.p = u, c !== null && o.types !== null && (c.types = o.types), Z.T = c;
    }
  }
  function xy() {
  }
  function Hf(t, l, e, n) {
    if (t.tag !== 5) throw Error(r(476));
    var a = xd(t).queue;
    Cd(
      t,
      a,
      l,
      Al,
      e === null ? xy : function() {
        return Md(t), e(n);
      }
    );
  }
  function xd(t) {
    var l = t.memoizedState;
    if (l !== null) return l;
    l = {
      memoizedState: Al,
      baseState: Al,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Te,
        lastRenderedState: Al
      },
      next: null
    };
    var e = {};
    return l.next = {
      memoizedState: e,
      baseState: e,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Te,
        lastRenderedState: e
      },
      next: null
    }, t.memoizedState = l, t = t.alternate, t !== null && (t.memoizedState = l), l;
  }
  function Md(t) {
    var l = xd(t);
    l.next === null && (l = t.alternate.memoizedState), uu(
      t,
      l.next.queue,
      {},
      Hl()
    );
  }
  function jf() {
    return il(Ea);
  }
  function Dd() {
    return Qt().memoizedState;
  }
  function Rd() {
    return Qt().memoizedState;
  }
  function My(t) {
    for (var l = t.return; l !== null; ) {
      switch (l.tag) {
        case 24:
        case 3:
          var e = Hl();
          t = Ve(e);
          var n = Xe(l, t, e);
          n !== null && (zl(n, l, e), Pa(n, l, e)), l = { cache: of() }, t.payload = l;
          return;
      }
      l = l.return;
    }
  }
  function Dy(t, l, e) {
    var n = Hl();
    e = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ti(t) ? Hd(l, e) : (e = Pc(t, l, e, n), e !== null && (zl(e, t, n), jd(e, l, n)));
  }
  function Ud(t, l, e) {
    var n = Hl();
    uu(t, l, e, n);
  }
  function uu(t, l, e, n) {
    var a = {
      lane: n,
      revertLane: 0,
      gesture: null,
      action: e,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ti(t)) Hd(l, a);
    else {
      var u = t.alternate;
      if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = l.lastRenderedReducer, u !== null))
        try {
          var c = l.lastRenderedState, o = u(c, e);
          if (a.hasEagerState = !0, a.eagerState = o, xl(o, c))
            return Iu(t, l, a, 0), Dt === null && $u(), !1;
        } catch {
        }
      if (e = Pc(t, l, a, n), e !== null)
        return zl(e, t, n), jd(e, l, n), !0;
    }
    return !1;
  }
  function wf(t, l, e, n) {
    if (n = {
      lane: 2,
      revertLane: No(),
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ti(t)) {
      if (l) throw Error(r(479));
    } else
      l = Pc(
        t,
        e,
        n,
        2
      ), l !== null && zl(l, t, 2);
  }
  function Ti(t) {
    var l = t.alternate;
    return t === ct || l !== null && l === ct;
  }
  function Hd(t, l) {
    la = hi = !0;
    var e = t.pending;
    e === null ? l.next = l : (l.next = e.next, e.next = l), t.pending = l;
  }
  function jd(t, l, e) {
    if ((e & 4194048) !== 0) {
      var n = l.lanes;
      n &= t.pendingLanes, e |= n, l.lanes = e, wr(t, e);
    }
  }
  var Ei = {
    readContext: il,
    use: gi,
    useCallback: Vt,
    useContext: Vt,
    useEffect: Vt,
    useImperativeHandle: Vt,
    useLayoutEffect: Vt,
    useInsertionEffect: Vt,
    useMemo: Vt,
    useReducer: Vt,
    useRef: Vt,
    useState: Vt,
    useDebugValue: Vt,
    useDeferredValue: Vt,
    useTransition: Vt,
    useSyncExternalStore: Vt,
    useId: Vt,
    useHostTransitionStatus: Vt,
    useFormState: Vt,
    useActionState: Vt,
    useOptimistic: Vt,
    useMemoCache: Vt,
    useCacheRefresh: Vt,
    useEffectEvent: Vt
  }, wd = {
    readContext: il,
    use: gi,
    useCallback: function(t, l) {
      return hl().memoizedState = [
        t,
        l === void 0 ? null : l
      ], t;
    },
    useContext: il,
    useEffect: pd,
    useImperativeHandle: function(t, l, e) {
      e = e != null ? e.concat([t]) : null, pi(
        4194308,
        4,
        zd.bind(null, l, t),
        e
      );
    },
    useLayoutEffect: function(t, l) {
      return pi(4194308, 4, t, l);
    },
    useInsertionEffect: function(t, l) {
      pi(4, 2, t, l);
    },
    useMemo: function(t, l) {
      var e = hl();
      l = l === void 0 ? null : l;
      var n = t();
      if (On) {
        Ue(!0);
        try {
          t();
        } finally {
          Ue(!1);
        }
      }
      return e.memoizedState = [n, l], n;
    },
    useReducer: function(t, l, e) {
      var n = hl();
      if (e !== void 0) {
        var a = e(l);
        if (On) {
          Ue(!0);
          try {
            e(l);
          } finally {
            Ue(!1);
          }
        }
      } else a = l;
      return n.memoizedState = n.baseState = a, t = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: t,
        lastRenderedState: a
      }, n.queue = t, t = t.dispatch = Dy.bind(
        null,
        ct,
        t
      ), [n.memoizedState, t];
    },
    useRef: function(t) {
      var l = hl();
      return t = { current: t }, l.memoizedState = t;
    },
    useState: function(t) {
      t = xf(t);
      var l = t.queue, e = Ud.bind(null, ct, l);
      return l.dispatch = e, [t.memoizedState, e];
    },
    useDebugValue: Rf,
    useDeferredValue: function(t, l) {
      var e = hl();
      return Uf(e, t, l);
    },
    useTransition: function() {
      var t = xf(!1);
      return t = Cd.bind(
        null,
        ct,
        t.queue,
        !0,
        !1
      ), hl().memoizedState = t, [!1, t];
    },
    useSyncExternalStore: function(t, l, e) {
      var n = ct, a = hl();
      if (st) {
        if (e === void 0)
          throw Error(r(407));
        e = e();
      } else {
        if (e = l(), Dt === null)
          throw Error(r(349));
        (vt & 127) !== 0 || nd(n, l, e);
      }
      a.memoizedState = e;
      var u = { value: e, getSnapshot: l };
      return a.queue = u, pd(ud.bind(null, n, u, t), [
        t
      ]), n.flags |= 2048, na(
        9,
        { destroy: void 0 },
        ad.bind(
          null,
          n,
          u,
          e,
          l
        ),
        null
      ), e;
    },
    useId: function() {
      var t = hl(), l = Dt.identifierPrefix;
      if (st) {
        var e = le, n = te;
        e = (n & ~(1 << 32 - Nl(n) - 1)).toString(32) + e, l = "_" + l + "R_" + e, e = vi++, 0 < e && (l += "H" + e.toString(32)), l += "_";
      } else
        e = Ay++, l = "_" + l + "r_" + e.toString(32) + "_";
      return t.memoizedState = l;
    },
    useHostTransitionStatus: jf,
    useFormState: hd,
    useActionState: hd,
    useOptimistic: function(t) {
      var l = hl();
      l.memoizedState = l.baseState = t;
      var e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return l.queue = e, l = wf.bind(
        null,
        ct,
        !0,
        e
      ), e.dispatch = l, [t, l];
    },
    useMemoCache: _f,
    useCacheRefresh: function() {
      return hl().memoizedState = My.bind(
        null,
        ct
      );
    },
    useEffectEvent: function(t) {
      var l = hl(), e = { impl: t };
      return l.memoizedState = e, function() {
        if ((At & 2) !== 0)
          throw Error(r(440));
        return e.impl.apply(void 0, arguments);
      };
    }
  }, Bd = {
    readContext: il,
    use: gi,
    useCallback: Od,
    useContext: il,
    useEffect: Df,
    useImperativeHandle: Ad,
    useInsertionEffect: Td,
    useLayoutEffect: Ed,
    useMemo: _d,
    useReducer: bi,
    useRef: bd,
    useState: function() {
      return bi(Te);
    },
    useDebugValue: Rf,
    useDeferredValue: function(t, l) {
      var e = Qt();
      return Nd(
        e,
        xt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = bi(Te)[0], l = Qt().memoizedState;
      return [
        typeof t == "boolean" ? t : au(t),
        l
      ];
    },
    useSyncExternalStore: ed,
    useId: Dd,
    useHostTransitionStatus: jf,
    useFormState: vd,
    useActionState: vd,
    useOptimistic: function(t, l) {
      var e = Qt();
      return fd(e, xt, t, l);
    },
    useMemoCache: _f,
    useCacheRefresh: Rd,
    useEffectEvent: Sd
  }, Ry = {
    readContext: il,
    use: gi,
    useCallback: Od,
    useContext: il,
    useEffect: Df,
    useImperativeHandle: Ad,
    useInsertionEffect: Td,
    useLayoutEffect: Ed,
    useMemo: _d,
    useReducer: Cf,
    useRef: bd,
    useState: function() {
      return Cf(Te);
    },
    useDebugValue: Rf,
    useDeferredValue: function(t, l) {
      var e = Qt();
      return xt === null ? Uf(e, t, l) : Nd(
        e,
        xt.memoizedState,
        t,
        l
      );
    },
    useTransition: function() {
      var t = Cf(Te)[0], l = Qt().memoizedState;
      return [
        typeof t == "boolean" ? t : au(t),
        l
      ];
    },
    useSyncExternalStore: ed,
    useId: Dd,
    useHostTransitionStatus: jf,
    useFormState: gd,
    useActionState: gd,
    useOptimistic: function(t, l) {
      var e = Qt();
      return xt !== null ? fd(e, xt, t, l) : (e.baseState = t, [t, e.queue.dispatch]);
    },
    useMemoCache: _f,
    useCacheRefresh: Rd,
    useEffectEvent: Sd
  };
  function Bf(t, l, e, n) {
    l = t.memoizedState, e = e(n, l), e = e == null ? l : k({}, l, e), t.memoizedState = e, t.lanes === 0 && (t.updateQueue.baseState = e);
  }
  var qf = {
    enqueueSetState: function(t, l, e) {
      t = t._reactInternals;
      var n = Hl(), a = Ve(n);
      a.payload = l, e != null && (a.callback = e), l = Xe(t, a, n), l !== null && (zl(l, t, n), Pa(l, t, n));
    },
    enqueueReplaceState: function(t, l, e) {
      t = t._reactInternals;
      var n = Hl(), a = Ve(n);
      a.tag = 1, a.payload = l, e != null && (a.callback = e), l = Xe(t, a, n), l !== null && (zl(l, t, n), Pa(l, t, n));
    },
    enqueueForceUpdate: function(t, l) {
      t = t._reactInternals;
      var e = Hl(), n = Ve(e);
      n.tag = 2, l != null && (n.callback = l), l = Xe(t, n, e), l !== null && (zl(l, t, e), Pa(l, t, e));
    }
  };
  function qd(t, l, e, n, a, u, c) {
    return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(n, u, c) : l.prototype && l.prototype.isPureReactComponent ? !Za(e, n) || !Za(a, u) : !0;
  }
  function Yd(t, l, e, n) {
    t = l.state, typeof l.componentWillReceiveProps == "function" && l.componentWillReceiveProps(e, n), typeof l.UNSAFE_componentWillReceiveProps == "function" && l.UNSAFE_componentWillReceiveProps(e, n), l.state !== t && qf.enqueueReplaceState(l, l.state, null);
  }
  function _n(t, l) {
    var e = l;
    if ("ref" in l) {
      e = {};
      for (var n in l)
        n !== "ref" && (e[n] = l[n]);
    }
    if (t = t.defaultProps) {
      e === l && (e = k({}, e));
      for (var a in t)
        e[a] === void 0 && (e[a] = t[a]);
    }
    return e;
  }
  function Gd(t) {
    Fu(t);
  }
  function Ld(t) {
    console.error(t);
  }
  function Vd(t) {
    Fu(t);
  }
  function zi(t, l) {
    try {
      var e = t.onUncaughtError;
      e(l.value, { componentStack: l.stack });
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  function Xd(t, l, e) {
    try {
      var n = t.onCaughtError;
      n(e.value, {
        componentStack: e.stack,
        errorBoundary: l.tag === 1 ? l.stateNode : null
      });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Yf(t, l, e) {
    return e = Ve(e), e.tag = 3, e.payload = { element: null }, e.callback = function() {
      zi(t, l);
    }, e;
  }
  function Qd(t) {
    return t = Ve(t), t.tag = 3, t;
  }
  function Zd(t, l, e, n) {
    var a = e.type.getDerivedStateFromError;
    if (typeof a == "function") {
      var u = n.value;
      t.payload = function() {
        return a(u);
      }, t.callback = function() {
        Xd(l, e, n);
      };
    }
    var c = e.stateNode;
    c !== null && typeof c.componentDidCatch == "function" && (t.callback = function() {
      Xd(l, e, n), typeof a != "function" && ($e === null ? $e = /* @__PURE__ */ new Set([this]) : $e.add(this));
      var o = n.stack;
      this.componentDidCatch(n.value, {
        componentStack: o !== null ? o : ""
      });
    });
  }
  function Uy(t, l, e, n, a) {
    if (e.flags |= 32768, n !== null && typeof n == "object" && typeof n.then == "function") {
      if (l = e.alternate, l !== null && bn(
        l,
        e,
        a,
        !0
      ), e = cl.current, e !== null) {
        switch (e.tag) {
          case 31:
          case 13:
          case 19:
            return dl === null ? Qi() : e.alternate === null && Xt === 0 && (Xt = 3), e.flags &= -257, e.flags |= 65536, e.lanes = a, n === oi ? e.flags |= 16384 : (l = e.updateQueue, l === null ? e.updateQueue = /* @__PURE__ */ new Set([n]) : l.add(n), Ao(t, n, a)), !1;
          case 22:
            return e.flags |= 65536, n === oi ? e.flags |= 16384 : (l = e.updateQueue, l === null ? (l = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([n])
            }, e.updateQueue = l) : (e = l.retryQueue, e === null ? l.retryQueue = /* @__PURE__ */ new Set([n]) : e.add(n)), Ao(t, n, a)), !1;
        }
        throw Error(r(435, e.tag));
      }
      return Ao(t, n, a), Qi(), !1;
    }
    if (st)
      return l = cl.current, l !== null ? ((l.flags & 65536) === 0 && (l.flags |= 256), l.flags |= 65536, l.lanes = a, n !== af && (t = Error(r(422), { cause: n }), ka(ql(t, e)))) : (n !== af && (l = Error(r(423), {
        cause: n
      }), ka(
        ql(l, e)
      )), t = t.current.alternate, t.flags |= 65536, a &= -a, t.lanes |= a, n = ql(n, e), a = Yf(
        t.stateNode,
        n,
        a
      ), vf(t, a), Xt !== 4 && (Xt = 2)), !1;
    var u = Error(r(520), { cause: n });
    if (u = ql(u, e), mu === null ? mu = [u] : mu.push(u), Xt !== 4 && (Xt = 2), l === null) return !0;
    n = ql(n, e), e = l;
    do {
      switch (e.tag) {
        case 3:
          return e.flags |= 65536, t = a & -a, e.lanes |= t, t = Yf(e.stateNode, n, t), vf(e, t), !1;
        case 1:
          if (l = e.type, u = e.stateNode, (e.flags & 128) === 0 && (typeof l.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && ($e === null || !$e.has(u))))
            return e.flags |= 65536, a &= -a, e.lanes |= a, a = Qd(a), Zd(
              a,
              t,
              e,
              n
            ), vf(e, a), !1;
          break;
        case 22:
          if (e.memoizedState !== null)
            return e.flags |= 65536, !1;
      }
      e = e.return;
    } while (e !== null);
    return !1;
  }
  var Gf = Error(r(461)), Jt = !1;
  function Wt(t, l, e, n) {
    l.child = t === null ? Ws(l, null, e, n) : An(
      l,
      t.child,
      e,
      n
    );
  }
  function Kd(t, l, e, n, a) {
    e = e.render;
    var u = l.ref;
    if ("ref" in n) {
      var c = {};
      for (var o in n)
        o !== "ref" && (c[o] = n[o]);
    } else c = n;
    return pn(l), n = Ef(
      t,
      l,
      e,
      c,
      u,
      a
    ), o = zf(), t !== null && !Jt ? (Af(t, l, a), Ee(t, l, a)) : (st && o && ei(l), l.flags |= 1, Wt(t, l, n, a), l.child);
  }
  function Jd(t, l, e, n, a) {
    if (t === null) {
      var u = e.type;
      return typeof u == "function" && !tf(u) && u.defaultProps === void 0 && e.compare === null ? (l.tag = 15, l.type = u, kd(
        t,
        l,
        u,
        n,
        a
      )) : (t = ti(
        e.type,
        null,
        n,
        l,
        l.mode,
        a
      ), t.ref = l.ref, t.return = l, l.child = t);
    }
    if (u = t.child, !kf(t, a)) {
      var c = u.memoizedProps;
      if (e = e.compare, e = e !== null ? e : Za, e(c, n) && t.ref === l.ref)
        return Ee(t, l, a);
    }
    return l.flags |= 1, t = ye(u, n), t.ref = l.ref, t.return = l, l.child = t;
  }
  function kd(t, l, e, n, a) {
    if (t !== null) {
      var u = t.memoizedProps;
      if (Za(u, n) && t.ref === l.ref)
        if (Jt = !1, l.pendingProps = n = u, kf(t, a))
          (t.flags & 131072) !== 0 && (Jt = !0);
        else
          return l.lanes = t.lanes, Ee(t, l, a);
    }
    return Lf(
      t,
      l,
      e,
      n,
      a
    );
  }
  function Wd(t, l, e, n) {
    var a = n.children, u = t !== null ? t.memoizedState : null;
    if (t === null && l.stateNode === null && (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), n.mode === "hidden") {
      if ((l.flags & 128) !== 0) {
        if (u = u !== null ? u.baseLanes | e : e, t !== null) {
          for (n = l.child = t.child, a = 0; n !== null; )
            a = a | n.lanes | n.childLanes, n = n.sibling;
          n = a & ~u;
        } else n = 0, l.child = null;
        return Fd(
          t,
          l,
          u,
          e,
          n
        );
      }
      if ((e & 536870912) !== 0)
        l.memoizedState = { baseLanes: 0, cachePool: null }, t !== null && ci(
          l,
          u !== null ? u.cachePool : null
        ), u !== null ? Is(l, u) : gf(), Ps(l);
      else
        return n = l.lanes = 536870912, Fd(
          t,
          l,
          u !== null ? u.baseLanes | e : e,
          e,
          n
        );
    } else
      u !== null ? (ci(l, u.cachePool), Is(l, u), Ke(), l.memoizedState = null) : (t !== null && ci(l, null), gf(), Ke());
    return Wt(t, l, a, e), l.child;
  }
  function iu(t, l) {
    return t !== null && t.tag === 22 || l.stateNode !== null || (l.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), l.sibling;
  }
  function Fd(t, l, e, n, a) {
    var u = sf();
    return u = u === null ? null : { parent: Zt._currentValue, pool: u }, l.memoizedState = {
      baseLanes: e,
      cachePool: u
    }, t !== null && ci(l, null), gf(), Ps(l), t !== null && bn(t, l, n, !0), l.childLanes = a, null;
  }
  function Ai(t, l) {
    return l = Oi(
      { mode: l.mode, children: l.children },
      t.mode
    ), l.ref = t.ref, t.child = l, l.return = t, l;
  }
  function $d(t, l, e) {
    return An(l, t.child, null, e), t = Ai(l, l.pendingProps), t.flags |= 2, Ml(l), l.memoizedState = null, t;
  }
  function Hy(t, l, e) {
    var n = l.pendingProps, a = (l.flags & 128) !== 0;
    if (l.flags &= -129, t === null) {
      if (st) {
        if (n.mode === "hidden")
          return t = Ai(l, n), l.lanes = 536870912, t.memoizedState = { baseLanes: 0, cachePool: null }, iu(null, t);
        if (pf(l), (t = Ht) ? (t = z0(
          t,
          Ll
        ), t = t !== null && t.data === "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: we !== null ? { id: te, overflow: le } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Hs(t), e.return = l, l.child = e, tl = l, Ht = null)) : t = null, t === null) throw qe(l);
        return l.lanes = 536870912, null;
      }
      return Ai(l, n);
    }
    var u = t.memoizedState;
    if (u !== null) {
      var c = u.dehydrated;
      if (pf(l), a)
        if (l.flags & 256)
          l.flags &= -257, l = $d(
            t,
            l,
            e
          );
        else if (l.memoizedState !== null)
          l.child = t.child, l.flags |= 128, l = null;
        else throw Error(r(558));
      else if (Jt || bn(t, l, e, !1), a = (e & t.childLanes) !== 0, Jt || a) {
        if (Qe.current === null) {
          if (n = Dt, n !== null && (c = Br(n, e), c !== 0 && c !== u.retryLane))
            throw u.retryLane = c, hn(t, c), zl(n, t, c), Gf;
          Qi();
        }
        l = $d(
          t,
          l,
          e
        );
      } else
        t = u.treeContext, Ht = Xl(c.nextSibling), tl = l, st = !0, Be = null, Ll = !1, t !== null && Bs(l, t), l = Ai(l, n), l.flags |= 134221824;
      return l;
    }
    return t = ye(t.child, {
      mode: n.mode,
      children: n.children
    }), t.ref = l.ref, l.child = t, t.return = l, t;
  }
  function aa(t, l) {
    var e = l.ref;
    if (e === null)
      t !== null && t.ref !== null && (l.flags |= 4194816);
    else {
      if (typeof e != "function" && typeof e != "object")
        throw Error(r(284));
      (t === null || t.ref !== e) && (l.flags |= 4194816);
    }
  }
  function Lf(t, l, e, n, a) {
    return pn(l), e = Ef(
      t,
      l,
      e,
      n,
      void 0,
      a
    ), n = zf(), t !== null && !Jt ? (Af(t, l, a), Ee(t, l, a)) : (st && n && ei(l), l.flags |= 1, Wt(t, l, e, a), l.child);
  }
  function Id(t, l, e, n, a, u) {
    return pn(l), l.updateQueue = null, e = ld(
      l,
      n,
      e,
      a
    ), td(t), n = zf(), t !== null && !Jt ? (Af(t, l, u), Ee(t, l, u)) : (st && n && ei(l), l.flags |= 1, Wt(t, l, e, u), l.child);
  }
  function Pd(t, l, e, n, a) {
    if (pn(l), l.stateNode === null) {
      var u = kn, c = e.contextType;
      typeof c == "object" && c !== null && (u = il(c)), u = new e(n, u), l.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = qf, l.stateNode = u, u._reactInternals = l, u = l.stateNode, u.props = n, u.state = l.memoizedState, u.refs = {}, mf(l), c = e.contextType, u.context = typeof c == "object" && c !== null ? il(c) : kn, u.state = l.memoizedState, c = e.getDerivedStateFromProps, typeof c == "function" && (Bf(
        l,
        e,
        c,
        n
      ), u.state = l.memoizedState), typeof e.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (c = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), c !== u.state && qf.enqueueReplaceState(u, u.state, null), lu(l, n, u, a), tu(), u.state = l.memoizedState), typeof u.componentDidMount == "function" && (l.flags |= 4194308), n = !0;
    } else if (t === null) {
      u = l.stateNode;
      var o = l.memoizedProps, d = _n(e, o);
      u.props = d;
      var b = u.context, z = e.contextType;
      c = kn, typeof z == "object" && z !== null && (c = il(z));
      var _ = e.getDerivedStateFromProps;
      z = typeof _ == "function" || typeof u.getSnapshotBeforeUpdate == "function", o = l.pendingProps !== o, z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (o || b !== c) && Yd(
        l,
        u,
        n,
        c
      ), Le = !1;
      var y = l.memoizedState;
      u.state = y, lu(l, n, u, a), tu(), b = l.memoizedState, o || y !== b || Le ? (typeof _ == "function" && (Bf(
        l,
        e,
        _,
        n
      ), b = l.memoizedState), (d = Le || qd(
        l,
        e,
        d,
        n,
        y,
        b,
        c
      )) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (l.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (l.flags |= 4194308), l.memoizedProps = n, l.memoizedState = b), u.props = n, u.state = b, u.context = c, n = d) : (typeof u.componentDidMount == "function" && (l.flags |= 4194308), n = !1);
    } else {
      u = l.stateNode, hf(t, l), c = l.memoizedProps, z = _n(e, c), u.props = z, _ = l.pendingProps, y = u.context, b = e.contextType, d = kn, typeof b == "object" && b !== null && (d = il(b)), o = e.getDerivedStateFromProps, (b = typeof o == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (c !== _ || y !== d) && Yd(
        l,
        u,
        n,
        d
      ), Le = !1, y = l.memoizedState, u.state = y, lu(l, n, u, a), tu();
      var E = l.memoizedState;
      c !== _ || y !== E || Le || t !== null && t.dependencies !== null && ui(t.dependencies) ? (typeof o == "function" && (Bf(
        l,
        e,
        o,
        n
      ), E = l.memoizedState), (z = Le || qd(
        l,
        e,
        z,
        n,
        y,
        E,
        d
      ) || t !== null && t.dependencies !== null && ui(t.dependencies)) ? (b || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(n, E, d), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(
        n,
        E,
        d
      )), typeof u.componentDidUpdate == "function" && (l.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (l.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (l.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (l.flags |= 1024), l.memoizedProps = n, l.memoizedState = E), u.props = n, u.state = E, u.context = d, n = z) : (typeof u.componentDidUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (l.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || c === t.memoizedProps && y === t.memoizedState || (l.flags |= 1024), n = !1);
    }
    return u = n, aa(t, l), n = (l.flags & 128) !== 0, u || n ? (u = l.stateNode, e = n && typeof e.getDerivedStateFromError != "function" ? null : u.render(), l.flags |= 1, t !== null && n ? (l.child = An(
      l,
      t.child,
      null,
      a
    ), l.child = An(
      l,
      null,
      e,
      a
    )) : Wt(t, l, e, a), l.memoizedState = u.state, t = l.child) : t = Ee(
      t,
      l,
      a
    ), t;
  }
  function tm(t, l, e, n) {
    return yn(), l.flags |= 256, Wt(t, l, e, n), l.child;
  }
  var Vf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Xf(t) {
    return { baseLanes: t, cachePool: Xs() };
  }
  function Qf(t, l, e) {
    return t = t !== null ? t.childLanes & ~e : 0, l && (t |= Ul), t;
  }
  function lm(t, l, e) {
    var n = l.pendingProps, a = !1, u = (l.flags & 128) !== 0, c;
    if ((c = u) || (c = t !== null && t.memoizedState === null ? !1 : (fl.current & 2) !== 0), c && (a = !0, l.flags &= -129), c = (l.flags & 32) !== 0, l.flags &= -33, t === null) {
      if (st) {
        if (a ? Ze(l) : Ke(), (t = Ht) ? (t = z0(
          t,
          Ll
        ), t = t !== null && t.data !== "&" ? t : null, t !== null && (l.memoizedState = {
          dehydrated: t,
          treeContext: we !== null ? { id: te, overflow: le } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, e = Hs(t), e.return = l, l.child = e, tl = l, Ht = null)) : t = null, t === null) throw qe(l);
        return Qo(t) ? l.lanes = 32 : l.lanes = 536870912, null;
      }
      return u = n.children, n = n.fallback, a ? (Ke(), a = l.mode, u = Oi(
        { mode: "hidden", children: u },
        a
      ), n = vn(
        n,
        a,
        e,
        null
      ), u.return = l, n.return = l, u.sibling = n, l.child = u, n = l.child, n.memoizedState = Xf(e), n.childLanes = Qf(
        t,
        c,
        e
      ), l.memoizedState = Vf, iu(null, n)) : (Ze(l), Zf(l, u));
    }
    var o = t.memoizedState;
    if (o !== null) {
      var d = o.dehydrated;
      if (d !== null)
        return jy(
          t,
          l,
          u,
          c,
          n,
          d,
          o,
          e
        );
    }
    return a ? (Ke(), a = n.fallback, u = l.mode, o = t.child, d = o.sibling, n = ye(o, {
      mode: "hidden",
      children: n.children
    }), n.subtreeFlags = o.subtreeFlags & 1206910976, d !== null ? a = ye(d, a) : (a = vn(
      a,
      u,
      e,
      null
    ), a.flags |= 2), a.return = l, n.return = l, n.sibling = a, l.child = n, iu(null, n), n = l.child, a = t.child.memoizedState, a === null ? a = Xf(e) : (u = a.cachePool, u !== null ? (o = Zt._currentValue, u = u.parent !== o ? { parent: o, pool: o } : u) : u = Xs(), a = {
      baseLanes: a.baseLanes | e,
      cachePool: u
    }), n.memoizedState = a, n.childLanes = Qf(
      t,
      c,
      e
    ), l.memoizedState = Vf, iu(t.child, n)) : (Ze(l), e = t.child, t = e.sibling, e = ye(e, {
      mode: "visible",
      children: n.children
    }), e.return = l, e.sibling = null, t !== null && (c = l.deletions, c === null ? (l.deletions = [t], l.flags |= 16) : c.push(t)), l.child = e, l.memoizedState = null, e);
  }
  function Zf(t, l) {
    return l = Oi(
      { mode: "visible", children: l },
      t.mode
    ), l.return = t, t.child = l;
  }
  function Oi(t, l) {
    return t = pl(22, t, null, l), t.lanes = 0, t;
  }
  function _i(t, l, e) {
    return An(l, t.child, null, e), t = Zf(
      l,
      l.pendingProps.children
    ), t.flags |= 2, l.memoizedState = null, t;
  }
  function jy(t, l, e, n, a, u, c, o) {
    if (e)
      return l.flags & 256 ? (Ze(l), l.flags &= -257, _i(
        t,
        l,
        o
      )) : l.memoizedState !== null ? (Ke(), l.child = t.child, l.flags |= 128, null) : (Ke(), u = a.fallback, c = l.mode, a = Oi(
        { mode: "visible", children: a.children },
        c
      ), u = vn(
        u,
        c,
        o,
        null
      ), u.flags |= 2, a.return = l, u.return = l, a.sibling = u, l.child = a, An(l, t.child, null, o), a = l.child, a.memoizedState = Xf(o), a.childLanes = Qf(
        t,
        n,
        o
      ), l.memoizedState = Vf, iu(null, a));
    if (Ze(l), Qo(u)) {
      if (n = u.nextSibling && u.nextSibling.dataset, n) var d = n.dgst;
      return n = d, n !== "" && (a = Error(r(419)), a.stack = "", a.digest = n, ka({ value: a, source: null, stack: null })), _i(
        t,
        l,
        o
      );
    }
    if (Jt || bn(t, l, o, !1), n = (o & t.childLanes) !== 0, Jt || n) {
      if (Qe.current !== null)
        return _i(
          t,
          l,
          o
        );
      if (n = Dt, n !== null && (a = Br(
        n,
        o
      ), a !== 0 && a !== c.retryLane))
        throw c.retryLane = a, hn(t, a), zl(n, t, a), Gf;
      return Xo(u) || Qi(), _i(
        t,
        l,
        o
      );
    }
    return Xo(u) ? (l.flags |= 192, l.child = t.child, null) : (t = c.treeContext, Ht = Xl(u.nextSibling), tl = l, st = !0, Be = null, Ll = !1, t !== null && Bs(l, t), l = Zf(
      l,
      a.children
    ), l.flags |= 134221824, l);
  }
  function em(t, l, e) {
    t.lanes |= l;
    var n = t.alternate;
    n !== null && (n.lanes |= l), ai(t.return, l, e);
  }
  function nm(t) {
    for (var l = null; t !== null; ) {
      var e = t.alternate;
      e !== null && mi(e) === null && (l = t), t = t.sibling;
    }
    return l;
  }
  function Ni(t, l, e, n, a, u) {
    var c = t.memoizedState;
    c === null ? t.memoizedState = {
      isBackwards: l,
      rendering: null,
      renderingStartTime: 0,
      last: n,
      tail: e,
      tailMode: a,
      treeForkCount: u
    } : (c.isBackwards = l, c.rendering = null, c.renderingStartTime = 0, c.last = n, c.tail = e, c.tailMode = a, c.treeForkCount = u);
  }
  function Kf(t) {
    var l = t.child;
    for (t.child = null; l !== null; ) {
      var e = l.sibling;
      l.sibling = t.child, t.child = l, l = e;
    }
  }
  function Jf(t, l, e) {
    var n = l.pendingProps, a = n.revealOrder, u = n.tail;
    n = n.children;
    var c = fl.current;
    if (l.flags & 128)
      return eu(l, c), null;
    var o = (c & 2) !== 0;
    if (o ? (c = c & 1 | 2, l.flags |= 128) : c &= 1, eu(l, c), a === "backwards" && t !== null ? (Kf(t), Wt(t, l, n, e), Kf(t)) : Wt(t, l, n, e), n = st ? Ja : 0, !o && t !== null && (t.flags & 128) !== 0)
      t: for (t = l.child; t !== null; ) {
        if (t.tag === 13)
          t.memoizedState !== null && em(t, e, l);
        else if (t.tag === 19)
          em(t, e, l);
        else if (t.child !== null) {
          t.child.return = t, t = t.child;
          continue;
        }
        if (t === l) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === l)
            break t;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    switch (a) {
      case "backwards":
        e = nm(l.child), e === null ? (a = l.child, l.child = null) : (a = e.sibling, e.sibling = null, Kf(l)), Ni(
          l,
          !0,
          a,
          null,
          u,
          n
        );
        break;
      case "unstable_legacy-backwards":
        for (e = null, a = l.child, l.child = null; a !== null; ) {
          if (t = a.alternate, t !== null && mi(t) === null) {
            l.child = a;
            break;
          }
          t = a.sibling, a.sibling = e, e = a, a = t;
        }
        Ni(
          l,
          !0,
          e,
          null,
          u,
          n
        );
        break;
      case "together":
        Ni(
          l,
          !1,
          null,
          null,
          void 0,
          n
        );
        break;
      case "independent":
        l.memoizedState = null;
        break;
      default:
        e = nm(l.child), e === null ? (a = l.child, l.child = null) : (a = e.sibling, e.sibling = null), Ni(
          l,
          !1,
          a,
          e,
          u,
          n
        );
    }
    return l.child;
  }
  function am(t, l, e) {
    var n = l.pendingProps;
    return Ye(l, l.type, n.value), Wt(t, l, n.children, e), l.child;
  }
  function Ee(t, l, e) {
    if (t !== null && (l.dependencies = t.dependencies), Fe |= l.lanes, (e & l.childLanes) === 0)
      if (t !== null) {
        if (bn(
          t,
          l,
          e,
          !1
        ), (e & l.childLanes) === 0)
          return null;
      } else return null;
    if (t !== null && l.child !== t.child)
      throw Error(r(153));
    if (l.child !== null) {
      for (t = l.child, e = ye(t, t.pendingProps), l.child = e, e.return = l; t.sibling !== null; )
        t = t.sibling, e = e.sibling = ye(t, t.pendingProps), e.return = l;
      e.sibling = null;
    }
    return l.child;
  }
  function kf(t, l) {
    return (t.lanes & l) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && ui(t)));
  }
  function wy(t, l, e) {
    switch (l.tag) {
      case 3:
        Ru(l, l.stateNode.containerInfo), Ye(l, Zt, t.memoizedState.cache), yn();
        break;
      case 27:
      case 5:
        Sc(l);
        break;
      case 4:
        Ru(l, l.stateNode.containerInfo);
        break;
      case 10:
        Ye(
          l,
          l.type,
          l.memoizedProps.value
        );
        break;
      case 31:
        if (l.memoizedState !== null)
          return l.flags |= 128, pf(l), null;
        break;
      case 13:
        var n = l.memoizedState;
        if (n !== null) {
          if (n.dehydrated !== null)
            return Ze(l), l.flags |= 128, null;
          n = bn(
            t,
            l,
            e,
            !1
          );
          var a = l.child.childLanes;
          return n || (e & a) !== 0 ? lm(t, l, e) : (Ze(l), t = Ee(
            t,
            l,
            e
          ), t !== null ? t.sibling : null);
        }
        Ze(l);
        break;
      case 19:
        if (l.flags & 128)
          return Jf(
            t,
            l,
            e
          );
        if (a = (t.flags & 128) !== 0, n = (e & l.childLanes) !== 0, n || (bn(
          t,
          l,
          e,
          !1
        ), n = (e & l.childLanes) !== 0), a) {
          if (n)
            return Jf(
              t,
              l,
              e
            );
          l.flags |= 128;
        }
        if (a = l.memoizedState, a !== null && (a.rendering = null, a.tail = null, a.lastEffect = null), eu(l, fl.current), n) break;
        return null;
      case 22:
        return l.lanes = 0, Wd(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        Ye(l, Zt, t.memoizedState.cache);
    }
    return Ee(t, l, e);
  }
  function um(t, l, e) {
    if (t !== null)
      if (t.memoizedProps !== l.pendingProps)
        Jt = !0;
      else {
        if (!kf(t, e) && (l.flags & 128) === 0)
          return Jt = !1, wy(
            t,
            l,
            e
          );
        Jt = (t.flags & 131072) !== 0;
      }
    else
      Jt = !1, st && (l.flags & 1048576) !== 0 && ws(l, Ja, l.index);
    switch (l.lanes = 0, l.tag) {
      case 16:
        t: {
          var n = l.pendingProps;
          if (t = En(l.elementType), l.type = t, typeof t == "function")
            tf(t) ? (n = _n(t, n), l.tag = 1, l = Pd(
              null,
              l,
              t,
              n,
              e
            )) : (l.tag = 0, l = Lf(
              null,
              l,
              t,
              n,
              e
            ));
          else {
            if (t != null) {
              var a = t.$$typeof;
              if (a === j) {
                l.tag = 11, l = Kd(
                  null,
                  l,
                  t,
                  n,
                  e
                );
                break t;
              } else if (a === I) {
                l.tag = 14, l = Jd(
                  null,
                  l,
                  t,
                  n,
                  e
                );
                break t;
              } else if (a === bt) {
                l.tag = 10, l.type = t, l = am(
                  null,
                  l,
                  e
                );
                break t;
              }
            }
            throw l = tt(t) || t, Error(r(306, l, ""));
          }
        }
        return l;
      case 0:
        return Lf(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 1:
        return n = l.type, a = _n(
          n,
          l.pendingProps
        ), Pd(
          t,
          l,
          n,
          a,
          e
        );
      case 3:
        t: {
          if (Ru(
            l,
            l.stateNode.containerInfo
          ), t === null) throw Error(r(387));
          n = l.pendingProps;
          var u = l.memoizedState;
          a = u.element, hf(t, l), lu(l, n, null, e);
          var c = l.memoizedState;
          if (n = c.cache, Ye(l, Zt, n), n !== u.cache && ff(
            l,
            [Zt],
            e,
            !0
          ), tu(), n = c.element, u.isDehydrated)
            if (u = {
              element: n,
              isDehydrated: !1,
              cache: c.cache
            }, l.updateQueue.baseState = u, l.memoizedState = u, l.flags & 256) {
              l = tm(
                t,
                l,
                n,
                e
              );
              break t;
            } else if (n !== a) {
              a = ql(
                Error(r(424)),
                l
              ), ka(a), l = tm(
                t,
                l,
                n,
                e
              );
              break t;
            } else
              for (t = l.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ht = Xl(t.firstChild), tl = l, st = !0, Be = null, Ll = !0, e = Ws(
                l,
                null,
                n,
                e
              ), l.child = e; e; )
                e.flags = e.flags & -3 | 134221824, e = e.sibling;
          else {
            if (yn(), n === a) {
              l = Ee(
                t,
                l,
                e
              );
              break t;
            }
            Wt(t, l, n, e);
          }
          l = l.child;
        }
        return l;
      case 26:
        return aa(t, l), t === null ? (e = M0(
          l.type,
          null,
          l.pendingProps,
          null
        )) ? l.memoizedState = e : st || (l.stateNode = o0(
          l.type,
          l.pendingProps,
          De.current,
          l
        )) : l.memoizedState = M0(
          l.type,
          t.memoizedProps,
          l.pendingProps,
          t.memoizedState
        ), null;
      case 27:
        return Sc(l), t === null && st && (n = l.stateNode = _0(
          l.type,
          l.pendingProps,
          De.current
        ), tl = l, Ll = !0, a = Ht, tn(l.type) ? (Zo = a, Ht = Xl(n.firstChild)) : Ht = a), Wt(
          t,
          l,
          l.pendingProps.children,
          e
        ), aa(t, l), t === null && (l.flags |= 4194304), l.child;
      case 5:
        return t === null && st && ((a = n = Ht) && (n = Mg(
          n,
          l.type,
          l.pendingProps,
          Ll
        ), n !== null ? (l.stateNode = n, tl = l, Ht = Xl(n.firstChild), Ll = !1, a = !0) : a = !1), a || qe(l)), Sc(l), a = l.type, u = l.pendingProps, c = t !== null ? t.memoizedProps : null, n = u.children, wo(a, u) ? n = null : c !== null && wo(a, c) && (l.flags |= 32), l.memoizedState !== null && (a = Ef(
          t,
          l,
          Oy,
          null,
          null,
          e
        ), Ea._currentValue = a), aa(t, l), Wt(t, l, n, e), l.child;
      case 6:
        return t === null && st && ((t = e = Ht) && (e = Dg(
          e,
          l.pendingProps,
          Ll
        ), e !== null ? (l.stateNode = e, tl = l, Ht = null, t = !0) : t = !1), t || qe(l)), null;
      case 13:
        return lm(t, l, e);
      case 4:
        return Ru(
          l,
          l.stateNode.containerInfo
        ), n = l.pendingProps, t === null ? l.child = An(
          l,
          null,
          n,
          e
        ) : Wt(t, l, n, e), l.child;
      case 11:
        return Kd(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 7:
        return n = l.pendingProps, aa(t, l), Wt(t, l, n, e), l.child;
      case 8:
        return Wt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 12:
        return Wt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 10:
        return am(t, l, e);
      case 9:
        return a = l.type._context, n = l.pendingProps.children, pn(l), a = il(a), n = n(a), l.flags |= 1, Wt(t, l, n, e), l.child;
      case 14:
        return Jd(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 15:
        return kd(
          t,
          l,
          l.type,
          l.pendingProps,
          e
        );
      case 19:
        return Jf(t, l, e);
      case 31:
        return Hy(t, l, e);
      case 22:
        return Wd(
          t,
          l,
          e,
          l.pendingProps
        );
      case 24:
        return pn(l), n = il(Zt), t === null ? (a = sf(), a === null && (a = Dt, u = of(), a.pooledCache = u, u.refCount++, u !== null && (a.pooledCacheLanes |= e), a = u), l.memoizedState = { parent: n, cache: a }, mf(l), Ye(l, Zt, a)) : ((t.lanes & e) !== 0 && (hf(t, l), lu(l, null, null, e), tu()), a = t.memoizedState, u = l.memoizedState, a.parent !== n ? (a = { parent: n, cache: n }, l.memoizedState = a, l.lanes === 0 && (l.memoizedState = l.updateQueue.baseState = a), Ye(l, Zt, n)) : (n = u.cache, Ye(l, Zt, n), n !== a.cache && ff(
          l,
          [Zt],
          e,
          !0
        ))), Wt(
          t,
          l,
          l.pendingProps.children,
          e
        ), l.child;
      case 30:
        return l.stateNode === null && (l.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), n = l.pendingProps, n.name != null && n.name !== "auto" ? l.flags |= t === null ? 18882560 : 18874368 : st && ei(l), t !== null && t.memoizedProps.name !== n.name ? l.flags |= 4194816 : aa(t, l), Wt(t, l, n.children, e), l.child;
      case 29:
        throw l.pendingProps;
    }
    throw Error(r(156, l.tag));
  }
  function ze(t) {
    t.flags |= 4;
  }
  function Wf(t, l, e, n, a) {
    var u;
    if ((u = (t.mode & 32) !== 0) && (u = e === null ? H0(l, n) : H0(l, n) && (n.src !== e.src || n.srcSet !== e.srcSet)), u) {
      if (t.flags |= 16777216, (a & 335544128) === a)
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Gm()) t.flags |= 8192;
        else
          throw zn = oi, df;
    } else t.flags &= -16777217;
  }
  function im(t, l) {
    if (l.type !== "stylesheet" || (l.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (t.flags |= 16777216, !j0(l))
      if (Gm()) t.flags |= 8192;
      else
        throw zn = oi, df;
  }
  function Ci(t, l) {
    l !== null && (t.flags |= 4), t.flags & 16384 && (l = t.tag !== 22 ? Hr() : 536870912, t.lanes |= l, oa |= l);
  }
  function cu(t, l) {
    if (!st)
      switch (t.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var e = t.tail, n = null; e !== null; )
            e.alternate !== null && (n = e), e = e.sibling;
          n === null ? l || t.tail === null ? t.tail = null : t.tail.sibling = null : n.sibling = null;
          break;
        default:
          for (l = t.tail, e = null; l !== null; )
            l.alternate !== null && (e = l), l = l.sibling;
          e === null ? t.tail = null : e.sibling = null;
      }
  }
  function jt(t) {
    var l = t.alternate !== null && t.alternate.child === t.child, e = 0, n = 0;
    if (l)
      for (var a = t.child; a !== null; )
        e |= a.lanes | a.childLanes, n |= a.subtreeFlags & 1206910976, n |= a.flags & 1206910976, a.return = t, a = a.sibling;
    else
      for (a = t.child; a !== null; )
        e |= a.lanes | a.childLanes, n |= a.subtreeFlags, n |= a.flags, a.return = t, a = a.sibling;
    return t.subtreeFlags |= n, t.childLanes = e, l;
  }
  function By(t, l, e) {
    var n = l.pendingProps;
    switch (nf(l), l.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return jt(l), null;
      case 1:
        return jt(l), null;
      case 3:
        return e = l.stateNode, n = null, t !== null && (n = t.memoizedState.cache), l.memoizedState.cache !== n && (l.flags |= 2048), pe(Zt), jn(), e.pendingContext && (e.context = e.pendingContext, e.pendingContext = null), (t === null || t.child === null) && ($n(l) ? ze(l) : t === null || t.memoizedState.isDehydrated && (l.flags & 256) === 0 || (l.flags |= 1024, uf())), jt(l), null;
      case 26:
        var a = l.type, u = l.memoizedState;
        return t === null ? (ze(l), u !== null ? (jt(l), im(l, u)) : (jt(l), Wf(
          l,
          a,
          null,
          n,
          e
        ))) : u ? u !== t.memoizedState ? (ze(l), jt(l), im(l, u)) : (jt(l), l.flags &= -16777217) : (t = t.memoizedProps, t !== n && ze(l), jt(l), Wf(
          l,
          a,
          t,
          n,
          e
        )), null;
      case 27:
        if (Uu(l), e = De.current, a = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== n && ze(l);
        else {
          if (!n) {
            if (l.stateNode === null)
              throw Error(r(166));
            return jt(l), l.subtreeFlags &= -33554433, null;
          }
          t = Il.current, $n(l) ? qs(l) : (t = _0(a, n, e), l.stateNode = t, ze(l));
        }
        return jt(l), l.subtreeFlags &= -33554433, null;
      case 5:
        if (Uu(l), a = l.type, t !== null && l.stateNode != null)
          t.memoizedProps !== n && ze(l);
        else {
          if (!n) {
            if (l.stateNode === null)
              throw Error(r(166));
            return jt(l), l.subtreeFlags &= -33554433, null;
          }
          if (u = Il.current, $n(l))
            qs(l);
          else {
            var c = bu(
              De.current
            );
            switch (u) {
              case 1:
                u = c.createElementNS(
                  "http://www.w3.org/2000/svg",
                  a
                );
                break;
              case 2:
                u = c.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  a
                );
                break;
              default:
                switch (a) {
                  case "svg":
                    u = c.createElementNS(
                      "http://www.w3.org/2000/svg",
                      a
                    );
                    break;
                  case "math":
                    u = c.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      a
                    );
                    break;
                  case "script":
                    u = c.createElement("div"), u.innerHTML = "<script><\/script>", u = u.removeChild(
                      u.firstChild
                    );
                    break;
                  case "select":
                    u = typeof n.is == "string" ? c.createElement("select", {
                      is: n.is
                    }) : c.createElement("select"), n.multiple ? u.multiple = !0 : n.size && (u.size = n.size);
                    break;
                  default:
                    u = typeof n.is == "string" ? c.createElement(a, { is: n.is }) : c.createElement(a);
                }
            }
            u[ul] = l, u[bl] = n;
            t: for (c = l.child; c !== null; ) {
              if (c.tag === 5 || c.tag === 6)
                u.appendChild(c.stateNode);
              else if (c.tag !== 4 && c.tag !== 27 && c.child !== null) {
                c.child.return = c, c = c.child;
                continue;
              }
              if (c === l) break t;
              for (; c.sibling === null; ) {
                if (c.return === null || c.return === l)
                  break t;
                c = c.return;
              }
              c.sibling.return = c.return, c = c.sibling;
            }
            l.stateNode = u;
            t: switch (rl(u, a, n), a) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                n = !!n.autoFocus;
                break t;
              case "img":
                n = !0;
                break t;
              default:
                n = !1;
            }
            n && ze(l);
          }
        }
        return jt(l), l.subtreeFlags &= -33554433, Wf(
          l,
          l.type,
          t === null ? null : t.memoizedProps,
          l.pendingProps,
          e
        ), null;
      case 6:
        if (t && l.stateNode != null)
          t.memoizedProps !== n && ze(l);
        else {
          if (typeof n != "string" && l.stateNode === null)
            throw Error(r(166));
          if (t = De.current, $n(l)) {
            if (t = l.stateNode, e = l.memoizedProps, n = null, a = tl, a !== null)
              switch (a.tag) {
                case 27:
                case 5:
                  n = a.memoizedProps;
              }
            t[ul] = l, t = !!(t.nodeValue === e || n !== null && n.suppressHydrationWarning === !0 || u0(t.nodeValue, e)), t || qe(l, !0);
          } else
            t = bu(t).createTextNode(
              n
            ), t[ul] = l, l.stateNode = t;
        }
        return jt(l), null;
      case 31:
        if (e = l.memoizedState, t === null || t.memoizedState !== null) {
          if (n = $n(l), e !== null) {
            if (t === null) {
              if (!n) throw Error(r(318));
              if (t = l.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(557));
              t[ul] = l;
            } else
              yn(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            jt(l), t = !1;
          } else
            e = uf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = e), t = !0;
          if (!t)
            return l.flags & 256 ? (Ml(l), l) : (Ml(l), null);
          if ((l.flags & 128) !== 0)
            throw Error(r(558));
        }
        return jt(l), null;
      case 13:
        if (n = l.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
          if (a = $n(l), n !== null && n.dehydrated !== null) {
            if (t === null) {
              if (!a) throw Error(r(318));
              if (a = l.memoizedState, a = a !== null ? a.dehydrated : null, !a) throw Error(r(317));
              a[ul] = l;
            } else
              yn(), (l.flags & 128) === 0 && (l.memoizedState = null), l.flags |= 4;
            jt(l), a = !1;
          } else
            a = uf(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), a = !0;
          if (!a)
            return l.flags & 256 ? (Ml(l), l) : (Ml(l), null);
        }
        return Ml(l), (l.flags & 128) !== 0 ? (l.lanes = e, l) : (e = n !== null, t = t !== null && t.memoizedState !== null, e && (n = l.child, a = null, n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (a = n.alternate.memoizedState.cachePool.pool), u = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (u = n.memoizedState.cachePool.pool), u !== a && (n.flags |= 2048)), e !== t && e && (l.child.flags |= 8192), Ci(l, l.updateQueue), jt(l), null);
      case 4:
        return jn(), t === null && Do(l.stateNode.containerInfo), l.flags |= 67108864, jt(l), null;
      case 10:
        return pe(l.type), jt(l), null;
      case 19:
        if (Sf(l), n = l.memoizedState, n === null) return jt(l), null;
        if (a = (l.flags & 128) !== 0, u = n.rendering, u === null)
          if (a) cu(n, !1);
          else {
            if (Xt !== 0 || t !== null && (t.flags & 128) !== 0)
              for (t = l.child; t !== null; ) {
                if (u = mi(t), u !== null) {
                  for (l.flags |= 128, cu(n, !1), t = u.updateQueue, l.updateQueue = t, Ci(l, t), l.subtreeFlags = 0, t = e, e = l.child; e !== null; )
                    Us(e, t), e = e.sibling;
                  return eu(
                    l,
                    fl.current & 1 | 2
                  ), st && ge(l, n.treeForkCount), l.child;
                }
                t = t.sibling;
              }
            n.tail !== null && Ol() > Gi && (l.flags |= 128, a = !0, cu(n, !1), l.lanes = 4194304);
          }
        else {
          if (!a)
            if (t = mi(u), t !== null) {
              if (l.flags |= 128, a = !0, t = t.updateQueue, l.updateQueue = t, Ci(l, t), cu(n, !0), n.tail === null && n.tailMode !== "collapsed" && n.tailMode !== "visible" && !u.alternate && !st)
                return jt(l), null;
            } else
              2 * Ol() - n.renderingStartTime > Gi && e !== 536870912 && (l.flags |= 128, a = !0, cu(n, !1), l.lanes = 4194304);
          n.isBackwards ? (u.sibling = l.child, l.child = u) : (t = n.last, t !== null ? t.sibling = u : l.child = u, n.last = u);
        }
        if (n.tail !== null) {
          t = n.tail;
          t: {
            for (e = t; e !== null; ) {
              if (e.alternate !== null) {
                e = !1;
                break t;
              }
              e = e.sibling;
            }
            e = !0;
          }
          return n.rendering = t, n.tail = t.sibling, n.renderingStartTime = Ol(), t.sibling = null, u = fl.current, u = a ? u & 1 | 2 : u & 1, n.tailMode === "visible" || n.tailMode === "collapsed" || !e || st ? eu(l, u) : (e = u, Ut(cl, l), Ut(fl, e), dl === null && (dl = l)), st && ge(l, n.treeForkCount), t;
        }
        return jt(l), null;
      case 22:
      case 23:
        return Ml(l), bf(), n = l.memoizedState !== null, t !== null ? t.memoizedState !== null !== n && (l.flags |= 8192) : n && (l.flags |= 8192), n ? (e & 536870912) !== 0 && (l.flags & 128) === 0 && (jt(l), l.subtreeFlags & 6 && (l.flags |= 8192)) : jt(l), e = l.updateQueue, e !== null && Ci(l, e.retryQueue), e = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), n = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (n = l.memoizedState.cachePool.pool), n !== e && (l.flags |= 2048), t !== null && al(Tn), null;
      case 24:
        return e = null, t !== null && (e = t.memoizedState.cache), l.memoizedState.cache !== e && (l.flags |= 2048), pe(Zt), jt(l), null;
      case 25:
        return null;
      case 30:
        return l.flags |= 33554432, jt(l), null;
    }
    throw Error(r(156, l.tag));
  }
  function qy(t, l) {
    switch (nf(l), l.tag) {
      case 1:
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 3:
        return pe(Zt), jn(), t = l.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (l.flags = t & -65537 | 128, l) : null;
      case 26:
      case 27:
      case 5:
        return Uu(l), null;
      case 31:
        if (l.memoizedState !== null) {
          if (Ml(l), l.alternate === null)
            throw Error(r(340));
          yn();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 13:
        if (Ml(l), t = l.memoizedState, t !== null && t.dehydrated !== null) {
          if (l.alternate === null)
            throw Error(r(340));
          yn();
        }
        return t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 19:
        return Sf(l), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, t = l.memoizedState, t !== null && (t.rendering = null, t.tail = null), l.flags |= 4, l) : null;
      case 4:
        return jn(), null;
      case 10:
        return pe(l.type), null;
      case 22:
      case 23:
        return Ml(l), bf(), t !== null && al(Tn), t = l.flags, t & 65536 ? (l.flags = t & -65537 | 128, l) : null;
      case 24:
        return pe(Zt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function cm(t, l) {
    switch (nf(l), l.tag) {
      case 3:
        pe(Zt), jn();
        break;
      case 26:
      case 27:
      case 5:
        Uu(l);
        break;
      case 4:
        jn();
        break;
      case 31:
        l.memoizedState !== null && Ml(l);
        break;
      case 13:
        Ml(l);
        break;
      case 19:
        Sf(l);
        break;
      case 10:
        pe(l.type);
        break;
      case 22:
      case 23:
        Ml(l), bf(), t !== null && al(Tn);
        break;
      case 24:
        pe(Zt);
    }
  }
  function fu(t, l) {
    try {
      var e = l.updateQueue, n = e !== null ? e.lastEffect : null;
      if (n !== null) {
        var a = n.next;
        e = a;
        do {
          if ((e.tag & t) === t) {
            n = void 0;
            var u = e.create, c = e.inst;
            n = u(), c.destroy = n;
          }
          e = e.next;
        } while (e !== a);
      }
    } catch (o) {
      Nt(l, l.return, o);
    }
  }
  function Je(t, l, e) {
    try {
      var n = l.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var u = a.next;
        n = u;
        do {
          if ((n.tag & t) === t) {
            var c = n.inst, o = c.destroy;
            if (o !== void 0) {
              c.destroy = void 0, a = l;
              var d = e, b = o;
              try {
                b();
              } catch (z) {
                Nt(
                  a,
                  d,
                  z
                );
              }
            }
          }
          n = n.next;
        } while (n !== u);
      }
    } catch (z) {
      Nt(l, l.return, z);
    }
  }
  function fm(t) {
    var l = t.updateQueue;
    if (l !== null) {
      var e = t.stateNode;
      try {
        $s(l, e);
      } catch (n) {
        Nt(t, t.return, n);
      }
    }
  }
  function om(t, l, e) {
    e.props = _n(
      t.type,
      t.memoizedProps
    ), e.state = t.memoizedState;
    try {
      e.componentWillUnmount();
    } catch (n) {
      Nt(t, l, n);
    }
  }
  function ee(t, l) {
    try {
      var e = t.ref;
      if (e !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var n = t.stateNode;
            break;
          case 30:
            var a = t.stateNode, u = he(t.memoizedProps, a);
            (a.ref === null || a.ref.name !== u) && (a.ref = y0(u)), n = a.ref;
            break;
          case 7:
            if (t.stateNode === null) {
              var c = new jl(t);
              p(
                t.child,
                !1,
                Cg,
                c,
                void 0,
                void 0
              ), t.stateNode = c;
            }
            n = t.stateNode;
            break;
          default:
            n = t.stateNode;
        }
        typeof e == "function" ? t.refCleanup = e(n) : e.current = n;
      }
    } catch (o) {
      Nt(t, l, o);
    }
  }
  function ol(t, l) {
    var e = t.ref, n = t.refCleanup;
    if (e !== null)
      if (typeof n == "function")
        try {
          n();
        } catch (a) {
          Nt(t, l, a);
        } finally {
          t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null);
        }
      else if (typeof e == "function")
        try {
          e(null);
        } catch (a) {
          Nt(t, l, a);
        }
      else e.current = null;
  }
  function xi(t, l) {
    if ((t.tag === 5 || t.tag === 27 || t.tag === 6) && t.alternate === null && l !== null)
      for (var e = 0; e < l.length; e++)
        E0(
          t.stateNode,
          l[e]
        );
  }
  function rm(t) {
    for (var l = t.return; l !== null && ($f(l) && E0(t.stateNode, l.stateNode), !Ff(l)); )
      l = l.return;
  }
  function ou(t) {
    for (var l = t.return; l !== null && ($f(l) && xg(t.stateNode, l.stateNode), !Ff(l)); )
      l = l.return;
  }
  function Ff(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 27;
  }
  function $f(t) {
    return t && t.tag === 7 && t.stateNode !== null;
  }
  function If(t) {
    var l = t.type, e = t.memoizedProps, n = t.stateNode;
    try {
      t: switch (l) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          e.autoFocus && n.focus();
          break t;
        case "img":
          e.src ? n.src = e.src : e.srcSet && (n.srcset = e.srcSet);
      }
    } catch (a) {
      Nt(t, t.return, a);
    }
  }
  function Pf(t, l, e) {
    try {
      var n = t.stateNode;
      rg(n, t.type, e, l), n[bl] = l;
    } catch (a) {
      Nt(t, t.return, a);
    }
  }
  function sm(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && tn(t.type) || t.tag === 4;
  }
  function to(t) {
    t: for (; ; ) {
      for (; t.sibling === null; ) {
        if (t.return === null || sm(t.return)) return null;
        t = t.return;
      }
      for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
        if (t.tag === 27 && tn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
        t.child.return = t, t = t.child;
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function lo(t, l, e, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, l ? (e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e).insertBefore(a, l) : (l = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, l.appendChild(a), e = e._reactRootContainer, e != null || l.onclick !== null || (l.onclick = Pl)), xi(t, n), zt = !0;
    else if (a !== 4 && (a === 27 && (xi(t, n), n = null, tn(t.type) && (e = t.stateNode, l = null)), t = t.child, t !== null))
      for (lo(
        t,
        l,
        e,
        n
      ), t = t.sibling; t !== null; )
        lo(
          t,
          l,
          e,
          n
        ), t = t.sibling;
  }
  function Mi(t, l, e, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      a = t.stateNode, l ? e.insertBefore(a, l) : e.appendChild(a), xi(t, n), zt = !0;
    else if (a !== 4 && (a === 27 && (xi(t, n), n = null, tn(t.type) && (e = t.stateNode)), t = t.child, t !== null))
      for (Mi(
        t,
        l,
        e,
        n
      ), t = t.sibling; t !== null; )
        Mi(
          t,
          l,
          e,
          n
        ), t = t.sibling;
  }
  function dm(t) {
    var l = t.stateNode, e = t.memoizedProps;
    try {
      for (var n = t.type, a = l.attributes; a.length; )
        l.removeAttributeNode(a[0]);
      rl(l, n, e), l[ul] = t, l[bl] = e;
    } catch (u) {
      Nt(t, t.return, u);
    }
  }
  var Di = !1, Dl = null;
  function mm(t) {
    (t.tag === 30 || (t.subtreeFlags & 33554432) !== 0) && (Di = !0);
  }
  var ne = null;
  function hm() {
    var t = ne;
    return ne = null, t;
  }
  var Sl = 0;
  function ua(t, l, e, n, a) {
    return Sl = 0, vm(
      t.child,
      l,
      e,
      n,
      a
    );
  }
  function vm(t, l, e, n, a) {
    for (var u = !1; t !== null; ) {
      if (t.tag === 5) {
        var c = t.stateNode;
        if (n !== null) {
          var o = Yo(c);
          n.push(o), o.view && (u = !0);
        } else
          u || Yo(c).view && (u = !0);
        Di = !0, h0(
          c,
          Sl === 0 ? l : l + "_" + Sl,
          e
        ), Sl++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && a || vm(
        t.child,
        l,
        e,
        n,
        a
      ) && (u = !0));
      t = t.sibling;
    }
    return u;
  }
  function ae(t, l) {
    for (; t !== null; )
      t.tag === 5 ? v0(t.stateNode, t.memoizedProps) : (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && l || ae(
        t.child,
        l
      )), t = t.sibling;
  }
  function Ri(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if ((t.tag !== 22 || t.memoizedState === null) && (Ri(t), t.tag === 30 && (t.flags & 18874368) !== 0 && t.stateNode.paired)) {
          var l = t.memoizedProps;
          if (l.name == null || l.name === "auto")
            throw Error(r(544));
          var e = l.name;
          l = ve(l.default, l.share), l !== "none" && (ua(
            t,
            e,
            l,
            null,
            !1
          ) || ae(t.child, !1));
        }
        t = t.sibling;
      }
  }
  function eo(t, l) {
    if (t.tag === 30) {
      var e = t.stateNode, n = t.memoizedProps, a = he(n, e), u = ve(
        n.default,
        e.paired ? n.share : n.enter
      );
      u !== "none" ? ua(t, a, u, null, !1) ? (Ri(t), e.paired || l || ma(t, n.onEnter)) : ae(t.child, !1) : Ri(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        eo(t, l), t = t.sibling;
    else Ri(t);
  }
  function no(t) {
    if (Dl !== null && Dl.size !== 0) {
      var l = Dl;
      if ((t.subtreeFlags & 18874368) !== 0)
        for (t = t.child; t !== null; ) {
          if (t.tag !== 22 || t.memoizedState === null) {
            if (t.tag === 30 && (t.flags & 18874368) !== 0) {
              var e = t.memoizedProps, n = e.name;
              if (n != null && n !== "auto") {
                var a = l.get(n);
                if (a !== void 0) {
                  var u = ve(
                    e.default,
                    e.share
                  );
                  if (u !== "none" && (ua(
                    t,
                    n,
                    u,
                    null,
                    !1
                  ) ? (u = t.stateNode, a.paired = u, u.paired = a, ma(t, e.onShare)) : ae(t.child, !1)), l.delete(n), l.size === 0) break;
                }
              }
            }
            no(t);
          }
          t = t.sibling;
        }
    }
  }
  function ao(t) {
    if (t.tag === 30) {
      var l = t.memoizedProps, e = he(l, t.stateNode), n = Dl !== null ? Dl.get(e) : void 0, a = ve(
        l.default,
        n !== void 0 ? l.share : l.exit
      );
      a !== "none" && (ua(t, e, a, null, !1) ? n !== void 0 ? (a = t.stateNode, n.paired = a, a.paired = n, Dl.delete(e), ma(t, l.onShare)) : ma(t, l.onExit) : ae(t.child, !1)), Dl !== null && no(t);
    } else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        ao(t), t = t.sibling;
    else
      Dl !== null && no(t);
  }
  function ym(t) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var l = t.memoizedProps, e = he(l, t.stateNode);
        l = ve(l.default, l.update), t.flags &= -5, l !== "none" && ua(
          t,
          e,
          l,
          t.memoizedState = [],
          !1
        );
      } else
        (t.subtreeFlags & 33554432) !== 0 && ym(t);
      t = t.sibling;
    }
  }
  function uo(t) {
    if ((t.subtreeFlags & 18874368) !== 0)
      for (t = t.child; t !== null; ) {
        if (t.tag !== 22 || t.memoizedState === null) {
          if (t.tag === 30 && (t.flags & 18874368) !== 0) {
            var l = t.stateNode;
            l.paired !== null && (l.paired = null, ae(t.child, !1));
          }
          uo(t);
        }
        t = t.sibling;
      }
  }
  function Ui(t) {
    if (t.tag === 30)
      t.stateNode.paired = null, ae(t.child, !1), uo(t);
    else if ((t.subtreeFlags & 33554432) !== 0)
      for (t = t.child; t !== null; )
        Ui(t), t = t.sibling;
    else uo(t);
  }
  function gm(t) {
    for (t = t.child; t !== null; )
      t.tag === 30 ? ae(t.child, !1) : (t.subtreeFlags & 33554432) !== 0 && gm(t), t = t.sibling;
  }
  function io(t, l, e, n, a, u, c) {
    for (var o = !1; l !== null; ) {
      if (l.tag === 5) {
        var d = l.stateNode;
        if (u !== null && Sl < u.length) {
          var b = u[Sl], z = Yo(d);
          (b.view || z.view) && (o = !0);
          var _;
          if (_ = (t.flags & 4) === 0)
            if (z.clip) _ = !0;
            else {
              _ = b.rect;
              var y = z.rect;
              _ = _.y !== y.y || _.x !== y.x || _.height !== y.height || _.width !== y.width;
            }
          _ && (t.flags |= 4), z.abs ? z = !b.abs : (b = b.rect, z = z.rect, z = b.height !== z.height || b.width !== z.width), z && (t.flags |= 32);
        } else t.flags |= 32;
        (t.flags & 4) !== 0 && h0(
          d,
          Sl === 0 ? e : e + "_" + Sl,
          a
        ), o && (t.flags & 4) !== 0 || (ne === null && (ne = []), ne.push(
          d,
          Sl === 0 ? n : n + "_" + Sl,
          l.memoizedProps
        )), Sl++;
      } else (l.tag !== 22 || l.memoizedState === null) && (l.tag === 30 && c ? t.flags |= l.flags & 32 : io(
        t,
        l.child,
        e,
        n,
        a,
        u,
        c
      ) && (o = !0));
      l = l.sibling;
    }
    return o;
  }
  function bm(t, l) {
    for (t = t.child; t !== null; ) {
      if (t.tag === 30) {
        var e = t.memoizedProps, n = t.stateNode, a = he(e, n), u = ve(e.default, e.update), c;
        c = t.memoizedState, t.memoizedState = null, n = t;
        var o = t.child;
        Sl = 0, a = io(
          n,
          o,
          a,
          a,
          u,
          c,
          !1
        ), (t.flags & 4) !== 0 && a && ma(t, e.onUpdate);
      } else
        (t.subtreeFlags & 33554432) !== 0 && bm(t);
      t = t.sibling;
    }
  }
  var ll = !1, Ot = !1, ue = !1, co = !1, pm = typeof WeakSet == "function" ? WeakSet : Set, el = null, ie = !1, ru = !1, Hi = !1, fo = !1;
  function Yy(t, l, e) {
    if (t = t.containerInfo, Ho = za, t = zs(t), Jc(t)) {
      if ("selectionStart" in t)
        var n = {
          start: t.selectionStart,
          end: t.selectionEnd
        };
      else
        t: {
          n = (n = t.ownerDocument) && n.defaultView || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var u = a.anchorOffset, c = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, c.nodeType;
            } catch {
              n = null;
              break t;
            }
            var o = 0, d = -1, b = -1, z = 0, _ = 0, y = t, E = null;
            l: for (; ; ) {
              for (var w; y !== n || u !== 0 && y.nodeType !== 3 || (d = o + u), y !== c || a !== 0 && y.nodeType !== 3 || (b = o + a), y.nodeType === 3 && (o += y.nodeValue.length), (w = y.firstChild) !== null; )
                E = y, y = w;
              for (; ; ) {
                if (y === t) break l;
                if (E === n && ++z === u && (d = o), E === c && ++_ === a && (b = o), (w = y.nextSibling) !== null) break;
                y = E, E = y.parentNode;
              }
              y = w;
            }
            n = d === -1 || b === -1 ? null : { start: d, end: b };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (jo = { focusedElem: t, selectionRange: n }, za = !1, e = (e & 335544064) === e, el = l, l = e ? 9270 : 1024; el !== null; ) {
      if (t = el, e && (n = t.deletions, n !== null))
        for (u = 0; u < n.length; u++)
          e && ao(n[u]);
      if (t.alternate === null && (t.flags & 2) !== 0)
        e && mm(t), ji(e);
      else {
        if (t.tag === 22) {
          if (n = t.alternate, t.memoizedState !== null) {
            n !== null && n.memoizedState === null && e && ao(n), ji(e);
            continue;
          } else if (n !== null && n.memoizedState !== null) {
            e && mm(t), ji(e);
            continue;
          }
        }
        n = t.child, (t.subtreeFlags & l) !== 0 && n !== null ? (n.return = t, el = n) : (e && ym(t), ji(e));
      }
    }
    Dl = null;
  }
  function ji(t) {
    for (; el !== null; ) {
      var l = el, e = t, n = l.alternate, a = l.flags;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((a & 1024) !== 0 && n !== null) {
            e = void 0, a = n.memoizedProps, n = n.memoizedState;
            var u = l.stateNode;
            try {
              var c = _n(
                l.type,
                a
              );
              e = u.getSnapshotBeforeUpdate(
                c,
                n
              ), u.__reactInternalSnapshotBeforeUpdate = e;
            } catch (o) {
              Nt(l, l.return, o);
            }
          }
          break;
        case 3:
          if ((a & 1024) !== 0) {
            if (n = l.stateNode.containerInfo, e = n.nodeType, e === 9)
              Vo(n);
            else if (e === 1)
              switch (n.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Vo(n);
                  break;
                default:
                  n.textContent = "";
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
          e && n !== null && (e = he(
            n.memoizedProps,
            n.stateNode
          ), a = l.memoizedProps, a = ve(a.default, a.update), a !== "none" && ua(
            n,
            e,
            a,
            n.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((a & 1024) !== 0) throw Error(r(163));
      }
      if (n = l.sibling, n !== null) {
        n.return = l.return, el = n;
        break;
      }
      el = l.return;
    }
  }
  function Sm(t, l, e) {
    var n = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        ce(t, e), n & 4 && fu(5, e);
        break;
      case 1:
        if (ce(t, e), n & 4)
          if (t = e.stateNode, l === null)
            try {
              t.componentDidMount();
            } catch (c) {
              Nt(e, e.return, c);
            }
          else {
            var a = _n(
              e.type,
              l.memoizedProps
            );
            l = l.memoizedState;
            try {
              t.componentDidUpdate(
                a,
                l,
                t.__reactInternalSnapshotBeforeUpdate
              );
            } catch (c) {
              Nt(
                e,
                e.return,
                c
              );
            }
          }
        n & 64 && fm(e), n & 512 && ee(e, e.return);
        break;
      case 3:
        if (ce(t, e), n & 64 && (t = e.updateQueue, t !== null)) {
          if (l = null, e.child !== null)
            switch (e.child.tag) {
              case 27:
              case 5:
                l = e.child.stateNode;
                break;
              case 1:
                l = e.child.stateNode;
            }
          try {
            $s(t, l);
          } catch (c) {
            Nt(e, e.return, c);
          }
        }
        break;
      case 27:
        l === null && n & 4 && dm(e);
      case 26:
      case 5:
        ce(t, e), l === null && n & 4 && If(e), n & 512 && ee(e, e.return);
        break;
      case 12:
        ce(t, e);
        break;
      case 31:
        ce(t, e), n & 4 && Am(t, e);
        break;
      case 13:
        ce(t, e), n & 4 && Om(t, e), n & 64 && (t = e.memoizedState, t !== null && (t = t.dehydrated, t !== null && (e = $y.bind(
          null,
          e
        ), Rg(t, e))));
        break;
      case 22:
        if (n = e.memoizedState !== null || ll, !n) {
          var u = l !== null && l.memoizedState !== null || Ot;
          l = ll, a = Ot, ll = n, (Ot = u) && !a ? (n = 2, (e.subtreeFlags & 8772) !== 0 && (n |= 1), kl(
            t,
            e,
            n
          )) : ce(t, e), ll = l, Ot = a;
        }
        break;
      case 30:
        ce(t, e), n & 512 && ee(e, e.return);
        break;
      case 7:
        n & 512 && ee(e, e.return);
      default:
        ce(t, e);
    }
  }
  function oo(t, l) {
    for (t = t.child; t !== null; )
      Tm(t, l), t = t.sibling;
  }
  function Tm(t, l) {
    switch (t.tag) {
      case 5:
      case 26:
        try {
          var e = t.stateNode;
          if (l) {
            var n = e.style;
            typeof n.setProperty == "function" ? n.setProperty("display", "none", "important") : n.display = "none";
          } else {
            var a = t.stateNode, u = t.memoizedProps.style, c = u != null && u.hasOwnProperty("display") ? u.display : null;
            a.style.display = c == null || typeof c == "boolean" ? "" : ("" + c).trim();
          }
        } catch (d) {
          Nt(t, t.return, d);
        }
        ro(t, l);
        break;
      case 6:
        try {
          t.stateNode.nodeValue = l ? "" : t.memoizedProps, zt = !0;
        } catch (d) {
          Nt(t, t.return, d);
        }
        break;
      case 18:
        try {
          var o = t.stateNode;
          l ? m0(o, !0) : m0(t.stateNode, !1);
        } catch (d) {
          Nt(t, t.return, d);
        }
        break;
      case 22:
      case 23:
        t.memoizedState === null && oo(t, l);
        break;
      default:
        oo(t, l);
    }
  }
  function ro(t, l) {
    if (t.subtreeFlags & 67108864)
      for (t = t.child; t !== null; ) {
        t: {
          var e = t, n = l;
          switch (e.tag) {
            case 4:
              Tm(e, n);
              break t;
            case 22:
              e.memoizedState === null && ro(e, n);
              break t;
            default:
              ro(e, n);
          }
        }
        t = t.sibling;
      }
  }
  function Em(t) {
    var l = t.alternate;
    l !== null && (t.alternate = null, Em(l)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (l = t.stateNode, l !== null && Gu(l)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null;
  }
  var Yt = null, Tl = !1;
  function Kl(t, l, e) {
    for (e = e.child; e !== null; )
      zm(t, l, e), e = e.sibling;
  }
  function zm(t, l, e) {
    if (_l && typeof _l.onCommitFiberUnmount == "function")
      try {
        _l.onCommitFiberUnmount(Ua, e);
      } catch {
      }
    switch (e.tag) {
      case 26:
        Ot || ol(e, l), Kl(
          t,
          l,
          e
        ), e.memoizedState ? e.memoizedState.count-- : e.stateNode && !Ot && (e = e.stateNode, e.parentNode.removeChild(e));
        break;
      case 27:
        Ot || ol(e, l), ou(e);
        var n = Yt, a = Tl;
        tn(e.type) && (Yt = e.stateNode, Tl = !1), Kl(
          t,
          l,
          e
        ), N0(
          e.stateNode,
          e.type,
          e.memoizedProps
        ), Yt = n, Tl = a;
        break;
      case 5:
        Ot || ol(e, l), ou(e);
      case 6:
        if (e.tag === 6 && ou(e), n = Yt, a = Tl, Yt = null, Kl(
          t,
          l,
          e
        ), Yt = n, Tl = a, Yt !== null)
          if (Tl)
            try {
              (Yt.nodeType === 9 ? Yt.body : Yt.nodeName === "HTML" ? Yt.ownerDocument.body : Yt).removeChild(e.stateNode), zt = !0;
            } catch (u) {
              Nt(
                e,
                l,
                u
              );
            }
          else
            try {
              Yt.removeChild(e.stateNode), zt = !0;
            } catch (u) {
              Nt(
                e,
                l,
                u
              );
            }
        break;
      case 18:
        Yt !== null && (Tl ? (t = Yt, d0(
          t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t,
          e.stateNode
        ), Aa(t)) : d0(Yt, e.stateNode));
        break;
      case 4:
        n = Yt, a = Tl, Yt = e.stateNode.containerInfo, Tl = !0, Kl(
          t,
          l,
          e
        ), Yt = n, Tl = a;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Je(2, e, l), Ot || Je(4, e, l), Kl(
          t,
          l,
          e
        );
        break;
      case 1:
        Ot || (ol(e, l), n = e.stateNode, typeof n.componentWillUnmount == "function" && om(
          e,
          l,
          n
        )), Kl(
          t,
          l,
          e
        );
        break;
      case 21:
        Kl(
          t,
          l,
          e
        );
        break;
      case 22:
        Ot = (n = Ot) || e.memoizedState !== null, Kl(
          t,
          l,
          e
        ), Ot = n;
        break;
      case 30:
        ol(e, l), Kl(
          t,
          l,
          e
        );
        break;
      case 7:
        Ot || ol(e, l), Kl(
          t,
          l,
          e
        );
        break;
      default:
        Kl(
          t,
          l,
          e
        );
    }
  }
  function Am(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null))) {
      t = t.dehydrated;
      try {
        Aa(t);
      } catch (e) {
        Nt(l, l.return, e);
      }
    }
  }
  function Om(t, l) {
    if (l.memoizedState === null && (t = l.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null))))
      try {
        Aa(t);
      } catch (e) {
        Nt(l, l.return, e);
      }
  }
  function Gy(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var l = t.stateNode;
        return l === null && (l = t.stateNode = new pm()), l;
      case 22:
        return t = t.stateNode, l = t._retryCache, l === null && (l = t._retryCache = new pm()), l;
      default:
        throw Error(r(435, t.tag));
    }
  }
  function wi(t, l) {
    var e = Gy(t);
    l.forEach(function(n) {
      if (!e.has(n)) {
        e.add(n);
        var a = Iy.bind(null, t, n);
        n.then(a, a);
      }
    });
  }
  function vl(t, l, e) {
    var n = l.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var u = n[a], c = t, o = l, d = o;
        t: for (; d !== null; ) {
          switch (d.tag) {
            case 27:
              if (tn(d.type)) {
                Yt = d.stateNode, Tl = !1;
                break t;
              }
              break;
            case 5:
              Yt = d.stateNode, Tl = !1;
              break t;
            case 3:
            case 4:
              Yt = d.stateNode.containerInfo, Tl = !0;
              break t;
          }
          d = d.return;
        }
        if (Yt === null) throw Error(r(160));
        zm(c, o, u), Yt = null, Tl = !1, c = u.alternate, c !== null && (c.return = null), u.return = null;
      }
    if (l.subtreeFlags & 13886)
      for (l = l.child; l !== null; )
        _m(l, t, e), l = l.sibling;
  }
  var Jl = null;
  function _m(t, l, e) {
    var n = t.alternate, a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (a & 4 && (n = t.updateQueue, n = n !== null ? n.events : null, n !== null))
          for (var u = 0; u < n.length; u++) {
            var c = n[u];
            c.ref.impl = c.nextImpl;
          }
        vl(l, t, e), yl(t), a & 4 && (Je(3, t, t.return), fu(3, t), Je(5, t, t.return));
        break;
      case 1:
        vl(l, t, e), yl(t), a & 512 && (Ot || n === null || ol(n, n.return)), a & 64 && ll && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (e = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = e === null ? l : e.concat(l))));
        break;
      case 26:
        if (u = Jl, vl(l, t, e), yl(t), a & 512 && (Ot || n === null || ol(n, n.return)), a & 4)
          if (a = n !== null ? n.memoizedState : null, e = t.memoizedState, n === null)
            if (e === null)
              if (t.stateNode === null)
                if (ll)
                  t.stateNode = o0(
                    t.type,
                    t.memoizedProps,
                    l.containerInfo,
                    t
                  );
                else {
                  t: {
                    l = t.type, e = t.memoizedProps, a = u.ownerDocument || u;
                    l: switch (l) {
                      case "title":
                        n = a.getElementsByTagName("title")[0], (!n || n[wa] || n[ul] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.hasAttribute("itemprop")) && (n = a.createElement(l), a.head.insertBefore(
                          n,
                          a.querySelector("head > title")
                        )), rl(n, l, e), n[ul] = t, Pt(n), l = n;
                        break t;
                      case "link":
                        if (u = U0(
                          "link",
                          "href",
                          a
                        ).get(l + (e.href || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (n = u[c], n.getAttribute("href") === (e.href == null || e.href === "" ? null : e.href) && n.getAttribute("rel") === (e.rel == null ? null : e.rel) && n.getAttribute("title") === (e.title == null ? null : e.title) && n.getAttribute("crossorigin") === (e.crossOrigin == null ? null : e.crossOrigin)) {
                              u.splice(c, 1);
                              break l;
                            }
                        }
                        n = a.createElement(l), rl(n, l, e), a.head.appendChild(n);
                        break;
                      case "meta":
                        if (u = U0(
                          "meta",
                          "content",
                          a
                        ).get(l + (e.content || ""))) {
                          for (c = 0; c < u.length; c++)
                            if (n = u[c], n.getAttribute("content") === (e.content == null ? null : "" + e.content) && n.getAttribute("name") === (e.name == null ? null : e.name) && n.getAttribute("property") === (e.property == null ? null : e.property) && n.getAttribute("http-equiv") === (e.httpEquiv == null ? null : e.httpEquiv) && n.getAttribute("charset") === (e.charSet == null ? null : e.charSet)) {
                              u.splice(c, 1);
                              break l;
                            }
                        }
                        n = a.createElement(l), rl(n, l, e), a.head.appendChild(n);
                        break;
                      default:
                        throw Error(r(468, l));
                    }
                    n[ul] = t, Pt(n), l = n;
                  }
                  t.stateNode = l;
                }
              else
                ll || Wo(u, t.type, t.stateNode);
            else
              t.stateNode = R0(
                u,
                e,
                t.memoizedProps
              );
          else
            a !== e ? (a === null ? (l = n.stateNode, l === null || Ot || l.parentNode.removeChild(l)) : a.count--, e === null ? ll || Wo(u, t.type, t.stateNode) : R0(u, e, t.memoizedProps)) : e === null && t.stateNode !== null && Pf(
              t,
              t.memoizedProps,
              n.memoizedProps
            );
        break;
      case 27:
        vl(l, t, e), yl(t), a & 512 && (Ot || n === null || ol(n, n.return)), n !== null && a & 4 && Pf(
          t,
          t.memoizedProps,
          n.memoizedProps
        );
        break;
      case 5:
        if (u = ue, ue = !1, vl(l, t, e), ue = u, yl(t), a & 512 && (Ot || n === null || ol(n, n.return)), t.flags & 32) {
          l = t.stateNode;
          try {
            Ln(l, ""), zt = !0;
          } catch (z) {
            Nt(t, t.return, z);
          }
        }
        a & 4 && t.stateNode != null && (l = t.memoizedProps, Pf(
          t,
          l,
          n !== null ? n.memoizedProps : l
        )), a & 1024 && (co = !0);
        break;
      case 6:
        if (vl(l, t, e), yl(t), a & 4) {
          if (t.stateNode === null)
            throw Error(r(162));
          l = t.memoizedProps, e = t.stateNode;
          try {
            e.nodeValue = l, zt = !0;
          } catch (z) {
            Nt(t, t.return, z);
          }
        }
        break;
      case 3:
        if (zt = !1, $i = null, u = Jl, Jl = pu(l.containerInfo), vl(l, t, e), Jl = u, yl(t), a & 4 && n !== null && n.memoizedState.isDehydrated)
          try {
            Aa(l.containerInfo);
          } catch (z) {
            Nt(t, t.return, z);
          }
        co && (co = !1, Nm(t)), zt = !1;
        break;
      case 4:
        a = ue, ue = ll, n = Jr(), u = Jl, Jl = pu(
          t.stateNode.containerInfo
        ), vl(l, t, e), yl(t), Jl = u, zt && ru && (Hi = !0), zt = n, ue = a;
        break;
      case 12:
        vl(l, t, e), yl(t);
        break;
      case 31:
        vl(l, t, e), yl(t), a & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, wi(t, l)));
        break;
      case 13:
        vl(l, t, e), yl(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Yi = Ol()), a & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, wi(t, l)));
        break;
      case 22:
        u = t.memoizedState !== null, c = n !== null && n.memoizedState !== null;
        var o = ll, d = Ot, b = ue;
        ll = o || u, ue = b || u, Ot = d || c, vl(l, t, e), Ot = d, ue = b, ll = o, yl(t), a & 8192 && (l = t.stateNode, l._visibility = u ? l._visibility & -2 : l._visibility | 1, !u || n === null || c || ll || Ot || (l = c || Ot, e = ll, n = Ot, ll = u || ll, Ot = l, ke(t, 2), ll = e, Ot = n), !u && ue || oo(t, u)), a & 4 && (l = t.updateQueue, l !== null && (e = l.retryQueue, e !== null && (l.retryQueue = null, wi(t, e))));
        break;
      case 19:
        vl(l, t, e), yl(t), a & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, wi(t, l)));
        break;
      case 30:
        a & 512 && (Ot || n === null || ol(n, n.return)), a = Jr(), u = ru, c = (e & 335544064) === e, o = t.memoizedProps, ru = c && ve(
          o.default,
          o.update
        ) !== "none", vl(l, t, e), yl(t), c && n !== null && zt && (t.flags |= 4), ru = u, zt = a;
        break;
      case 21:
        break;
      case 7:
        a & 512 && (Ot || n === null || ol(n, n.return)), n && n.stateNode !== null && (n.stateNode._fragmentFiber = t);
      default:
        vl(l, t, e), yl(t);
    }
  }
  function yl(t) {
    var l = t.flags;
    if (l & 2) {
      try {
        for (var e, n = t.return; n !== null; ) {
          if (sm(n)) {
            e = n;
            break;
          }
          n = n.return;
        }
        n = null;
        for (var a = t.return; a !== null; ) {
          if ($f(a)) {
            var u = a.stateNode;
            n === null ? n = [u] : n.push(u);
          }
          if (Ff(a)) break;
          a = a.return;
        }
        var c = n;
        if (e == null) throw Error(r(160));
        switch (e.tag) {
          case 27:
            var o = e.stateNode, d = to(t);
            Mi(
              t,
              d,
              o,
              c
            );
            break;
          case 5:
            var b = e.stateNode;
            e.flags & 32 && (Ln(b, ""), e.flags &= -33);
            var z = to(t);
            Mi(
              t,
              z,
              b,
              c
            );
            break;
          case 3:
          case 4:
            var _ = e.stateNode.containerInfo, y = to(t);
            lo(
              t,
              y,
              _,
              c
            );
            break;
          default:
            throw Error(r(161));
        }
      } catch (E) {
        Nt(t, t.return, E);
      }
      t.flags &= -3;
    }
    l & 4096 && (t.flags &= -4097);
  }
  function Nm(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var l = t;
        Nm(l), l.tag === 5 && l.flags & 1024 && (l = l.stateNode, za = !0, l.reset(), za = !1), t = t.sibling;
      }
  }
  function ia(t, l) {
    if (l.subtreeFlags & 9270)
      for (l = l.child; l !== null; )
        Cm(l, t), l = l.sibling;
    else bm(l);
  }
  function Cm(t, l) {
    var e = t.alternate;
    if (e === null) eo(t, !1);
    else
      switch (t.tag) {
        case 3:
          if (fo = ie = !1, hm(), ia(l, t), !ie && !Hi) {
            if (t = ne, t !== null)
              for (var n = 0; n < t.length; n += 3) {
                e = t[n];
                var a = t[n + 1];
                v0(e, t[n + 2]), e = e.ownerDocument.documentElement, e !== null && e.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + a + ")"
                  }
                );
              }
            t = l.containerInfo, t = t.nodeType === 9 ? t.documentElement : t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "" && (t.style.viewTransitionName = "none", t.animate(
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
            )), fo = !0;
          }
          ne = null;
          break;
        case 5:
          ia(l, t);
          break;
        case 4:
          n = ie, ie = !1, ia(l, t), ie && (Hi = !0), ie = n;
          break;
        case 22:
          t.memoizedState === null && (e.memoizedState !== null ? eo(t, !1) : ia(l, t));
          break;
        case 30:
          n = ie, a = hm(), ie = !1, ia(l, t), ie && (t.flags |= 4);
          var u = t.memoizedProps, c = t.stateNode;
          l = he(u, c), c = he(e.memoizedProps, c);
          var o = ve(u.default, u.update);
          o === "none" ? l = !1 : (u = e.memoizedState, e.memoizedState = null, e = t.child, Sl = 0, l = io(
            t,
            e,
            l,
            c,
            o,
            u,
            !0
          ), Sl !== (u === null ? 0 : u.length) && (t.flags |= 32)), (t.flags & 4) !== 0 && l ? (ma(
            t,
            t.memoizedProps.onUpdate
          ), ne = a) : a !== null && (a.push.apply(a, ne), ne = a), ie = (t.flags & 32) !== 0 ? !0 : n;
          break;
        default:
          ia(l, t);
      }
  }
  function ce(t, l) {
    if (l.subtreeFlags & 8772)
      for (l = l.child; l !== null; )
        Sm(t, l.alternate, l), l = l.sibling;
  }
  function ke(t, l) {
    for (t = t.child; t !== null; ) {
      var e = t, n = l;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Je(4, e, e.return), ke(
            e,
            n
          );
          break;
        case 1:
          ol(e, e.return);
          var a = e.stateNode;
          typeof a.componentWillUnmount == "function" && om(
            e,
            e.return,
            a
          ), ke(
            e,
            n
          );
          break;
        case 27:
          (n & 2) !== 0 && N0(
            e.stateNode,
            e.type,
            e.memoizedProps
          );
        case 5:
          ol(e, e.return), e.tag !== 5 && e.tag !== 27 || ou(e), ke(
            e,
            n
          );
          break;
        case 6:
          ou(e);
          break;
        case 26:
          ol(e, e.return), a = e.stateNode, e.memoizedState !== null || a === null || Ot || a.parentNode.removeChild(a), ke(
            e,
            n
          );
          break;
        case 22:
          e.memoizedState === null && ke(
            e,
            n
          );
          break;
        case 30:
          ol(e, e.return), ke(
            e,
            n
          );
          break;
        case 7:
          ol(e, e.return);
        default:
          ke(
            e,
            n
          );
      }
      t = t.sibling;
    }
  }
  function kl(t, l, e) {
    for (e = (l.subtreeFlags & 8772) !== 0 ? e : e & -2, l = l.child; l !== null; ) {
      var n = l.alternate, a = t, u = l, c = u.flags, o = (e & 1) !== 0;
      switch (u.tag) {
        case 0:
        case 11:
        case 15:
          kl(
            a,
            u,
            e
          ), fu(4, u);
          break;
        case 1:
          if (kl(
            a,
            u,
            e
          ), n = u, a = n.stateNode, typeof a.componentDidMount == "function")
            try {
              a.componentDidMount();
            } catch (z) {
              Nt(n, n.return, z);
            }
          if (n = u, a = n.updateQueue, a !== null) {
            var d = n.stateNode;
            try {
              var b = a.shared.hiddenCallbacks;
              if (b !== null)
                for (a.shared.hiddenCallbacks = null, a = 0; a < b.length; a++)
                  Fs(b[a], d);
            } catch (z) {
              Nt(n, n.return, z);
            }
          }
          o && c & 64 && fm(u), ee(u, u.return);
          break;
        case 27:
          (e & 2) !== 0 && dm(u);
        case 5:
          u.tag !== 5 && u.tag !== 27 || rm(u), kl(
            a,
            u,
            e
          ), o && n === null && c & 4 && If(u), ee(u, u.return);
          break;
        case 6:
          rm(u);
          break;
        case 26:
          d = u.stateNode, u.memoizedState !== null || d === null || ll || Wo(
            pu(d.ownerDocument),
            u.type,
            d
          ), kl(
            a,
            u,
            e
          ), o && n === null && c & 4 && If(u), ee(u, u.return);
          break;
        case 12:
          kl(
            a,
            u,
            e
          );
          break;
        case 31:
          kl(
            a,
            u,
            e
          ), o && c & 4 && Am(a, u);
          break;
        case 13:
          kl(
            a,
            u,
            e
          ), o && c & 4 && Om(a, u);
          break;
        case 22:
          u.memoizedState === null && kl(
            a,
            u,
            e
          ), ee(u, u.return);
          break;
        case 30:
          kl(
            a,
            u,
            e
          ), ee(u, u.return);
          break;
        case 7:
          ee(u, u.return);
        default:
          kl(
            a,
            u,
            e
          );
      }
      l = l.sibling;
    }
  }
  function so(t, l) {
    var e = null;
    t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), t = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (t = l.memoizedState.cachePool.pool), t !== e && (t != null && t.refCount++, e != null && Wa(e));
  }
  function mo(t, l) {
    t = null, l.alternate !== null && (t = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== t && (l.refCount++, t != null && Wa(t));
  }
  function Vl(t, l, e, n) {
    var a = (e & 335544064) === e;
    if (l.subtreeFlags & (a ? 10262 : 10256))
      for (l = l.child; l !== null; )
        xm(
          t,
          l,
          e,
          n
        ), l = l.sibling;
    else a && gm(l);
  }
  function xm(t, l, e, n) {
    var a = (e & 335544064) === e;
    a && l.alternate === null && l.return !== null && l.return.alternate !== null && Ui(l);
    var u = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        Vl(
          t,
          l,
          e,
          n
        ), u & 2048 && fu(9, l);
        break;
      case 1:
        Vl(
          t,
          l,
          e,
          n
        );
        break;
      case 3:
        Vl(
          t,
          l,
          e,
          n
        ), a && fo && (t = t.containerInfo, t = t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, t.style.viewTransitionName === "root" && (t.style.viewTransitionName = ""), t = t.ownerDocument.documentElement, t !== null && t.style.viewTransitionName === "none" && (t.style.viewTransitionName = "")), u & 2048 && (u = null, l.alternate !== null && (u = l.alternate.memoizedState.cache), l = l.memoizedState.cache, l !== u && (l.refCount++, u != null && Wa(u)));
        break;
      case 12:
        if (u & 2048) {
          Vl(
            t,
            l,
            e,
            n
          ), u = l.stateNode;
          try {
            var c = l.memoizedProps, o = c.id, d = c.onPostCommit;
            typeof d == "function" && d(
              o,
              l.alternate === null ? "mount" : "update",
              u.passiveEffectDuration,
              -0
            );
          } catch (b) {
            Nt(l, l.return, b);
          }
        } else
          Vl(
            t,
            l,
            e,
            n
          );
        break;
      case 31:
        Vl(
          t,
          l,
          e,
          n
        );
        break;
      case 13:
        Vl(
          t,
          l,
          e,
          n
        );
        break;
      case 23:
        break;
      case 22:
        c = l.stateNode, o = l.alternate, l.memoizedState !== null ? (a && o !== null && o.memoizedState === null && Ui(o), c._visibility & 2 ? Vl(
          t,
          l,
          e,
          n
        ) : su(
          t,
          l
        )) : (a && o !== null && o.memoizedState !== null && Ui(l), c._visibility & 2 ? Vl(
          t,
          l,
          e,
          n
        ) : (c._visibility |= 2, ca(
          t,
          l,
          e,
          n,
          (l.subtreeFlags & 10256) !== 0 || !1
        ))), u & 2048 && so(o, l);
        break;
      case 24:
        Vl(
          t,
          l,
          e,
          n
        ), u & 2048 && mo(l.alternate, l);
        break;
      case 30:
        a && (u = l.alternate, u !== null && (ae(u.child, !0), ae(l.child, !0))), Vl(
          t,
          l,
          e,
          n
        );
        break;
      default:
        Vl(
          t,
          l,
          e,
          n
        );
    }
  }
  function ca(t, l, e, n, a) {
    for (a = a && ((l.subtreeFlags & 10256) !== 0 || !1), l = l.child; l !== null; ) {
      var u = t, c = l, o = e, d = n, b = c.flags;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          ca(
            u,
            c,
            o,
            d,
            a
          ), fu(8, c);
          break;
        case 23:
          break;
        case 22:
          var z = c.stateNode;
          c.memoizedState !== null ? z._visibility & 2 ? ca(
            u,
            c,
            o,
            d,
            a
          ) : su(
            u,
            c
          ) : (z._visibility |= 2, ca(
            u,
            c,
            o,
            d,
            a
          )), a && b & 2048 && so(
            c.alternate,
            c
          );
          break;
        case 24:
          ca(
            u,
            c,
            o,
            d,
            a
          ), a && b & 2048 && mo(c.alternate, c);
          break;
        default:
          ca(
            u,
            c,
            o,
            d,
            a
          );
      }
      l = l.sibling;
    }
  }
  function su(t, l) {
    if (l.subtreeFlags & 10256)
      for (l = l.child; l !== null; ) {
        var e = t, n = l, a = n.flags;
        switch (n.tag) {
          case 22:
            su(e, n), a & 2048 && so(
              n.alternate,
              n
            );
            break;
          case 24:
            su(e, n), a & 2048 && mo(n.alternate, n);
            break;
          default:
            su(e, n);
        }
        l = l.sibling;
      }
  }
  var Nn = 8192;
  function Cn(t, l, e) {
    if (t.subtreeFlags & Nn)
      for (t = t.child; t !== null; )
        Mm(
          t,
          l,
          e
        ), t = t.sibling;
  }
  function Mm(t, l, e) {
    switch (t.tag) {
      case 26:
        Cn(
          t,
          l,
          e
        ), t.flags & Nn && (t.memoizedState !== null ? Kg(
          e,
          Jl,
          t.memoizedState,
          t.memoizedProps
        ) : (t = t.stateNode, (l & 335544128) === l && B0(e, t)));
        break;
      case 5:
        Cn(
          t,
          l,
          e
        ), t.flags & Nn && (t = t.stateNode, (l & 335544128) === l && B0(e, t));
        break;
      case 3:
      case 4:
        var n = Jl;
        Jl = pu(t.stateNode.containerInfo), Cn(
          t,
          l,
          e
        ), Jl = n;
        break;
      case 22:
        t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = Nn, Nn = 16777216, Cn(
          t,
          l,
          e
        ), Nn = n) : Cn(
          t,
          l,
          e
        ));
        break;
      case 30:
        if ((t.flags & Nn) !== 0 && (n = t.memoizedProps.name, n != null && n !== "auto")) {
          var a = t.stateNode;
          a.paired = null, Dl === null && (Dl = /* @__PURE__ */ new Map()), Dl.set(n, a);
        }
        Cn(
          t,
          l,
          e
        );
        break;
      default:
        Cn(
          t,
          l,
          e
        );
    }
  }
  function Dm(t) {
    var l = t.alternate;
    if (l !== null && (t = l.child, t !== null)) {
      l.child = null;
      do
        l = t.sibling, t.sibling = null, t = l;
      while (t !== null);
    }
  }
  function du(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var n = l[e];
          el = n, Um(
            n,
            t
          );
        }
      Dm(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; )
        Rm(t), t = t.sibling;
  }
  function Rm(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        du(t), t.flags & 2048 && Je(9, t, t.return);
        break;
      case 3:
        du(t);
        break;
      case 12:
        du(t);
        break;
      case 22:
        var l = t.stateNode;
        t.memoizedState !== null && l._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (l._visibility &= -3, Bi(t)) : du(t);
        break;
      default:
        du(t);
    }
  }
  function Bi(t) {
    var l = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (l !== null)
        for (var e = 0; e < l.length; e++) {
          var n = l[e];
          el = n, Um(
            n,
            t
          );
        }
      Dm(t);
    }
    for (t = t.child; t !== null; ) {
      switch (l = t, l.tag) {
        case 0:
        case 11:
        case 15:
          Je(8, l, l.return), Bi(l);
          break;
        case 22:
          e = l.stateNode, e._visibility & 2 && (e._visibility &= -3, Bi(l));
          break;
        default:
          Bi(l);
      }
      t = t.sibling;
    }
  }
  function Um(t, l) {
    for (; el !== null; ) {
      var e = el;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          Je(8, e, l);
          break;
        case 23:
        case 22:
          if (e.memoizedState !== null && e.memoizedState.cachePool !== null) {
            var n = e.memoizedState.cachePool.pool;
            n != null && n.refCount++;
          }
          break;
        case 24:
          Wa(e.memoizedState.cache);
      }
      if (n = e.child, n !== null) n.return = e, el = n;
      else
        t: for (e = t; el !== null; ) {
          n = el;
          var a = n.sibling, u = n.return;
          if (Em(n), n === e) {
            el = null;
            break t;
          }
          if (a !== null) {
            a.return = u, el = a;
            break t;
          }
          el = u;
        }
    }
  }
  var Ly = {
    getCacheForType: function(t) {
      var l = il(Zt), e = l.data.get(t);
      return e === void 0 && (e = t(), l.data.set(t, e)), e;
    },
    cacheSignal: function() {
      return il(Zt).controller.signal;
    }
  }, Vy = typeof WeakMap == "function" ? WeakMap : Map, At = 0, Dt = null, mt = null, vt = 0, _t = 0, Rl = null, We = !1, fa = !1, ho = !1, Ae = 0, Xt = 0, Fe = 0, xn = 0, qi = 0, Ul = 0, oa = 0, mu = null, El = null, vo = !1, Yi = 0, Hm = 0, Gi = 1 / 0, Li = null, $e = null, Lt = 0, Wl = null, Mn = null, fe = 0, yo = 0, go = null, jm = null, ra = null, sa = null, da = null, hu = 0, Vi = null;
  function Hl() {
    return (At & 2) !== 0 && vt !== 0 ? vt & -vt : Z.T !== null ? No() : qr();
  }
  function wm() {
    if (Ul === 0)
      if ((vt & 536870912) === 0 || st) {
        var t = wu;
        wu <<= 1, (wu & 3932160) === 0 && (wu = 262144), Ul = t;
      } else Ul = 536870912;
    return t = cl.current, t !== null && (t.flags |= 32), Ul;
  }
  function ma(t, l) {
    if (l != null) {
      var e = t.stateNode, n = e.ref;
      n === null && (n = e.ref = y0(
        he(t.memoizedProps, e)
      )), sa === null && (sa = []), sa.push(l.bind(null, n));
    }
  }
  function zl(t, l, e) {
    (t === Dt && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null) && (ha(t, 0), Ie(
      t,
      vt,
      Ul,
      !1
    )), ja(t, e), ((At & 2) === 0 || t !== Dt) && (t === Dt && ((At & 2) === 0 && (xn |= e), Xt === 4 && Ie(
      t,
      vt,
      Ul,
      !1
    )), oe(t));
  }
  function Bm(t, l, e) {
    if ((At & 6) !== 0) throw Error(r(327));
    var n = !e && (l & 127) === 0 && (l & t.expiredLanes) === 0 || Ha(t, l), a = n ? Zy(t, l) : po(t, l, !0), u = n;
    do {
      if (a === 0) {
        fa && !n && Ie(t, l, 0, !1);
        break;
      } else {
        if (e = t.current.alternate, u && !Xy(e)) {
          a = po(t, l, !1), u = !1;
          continue;
        }
        if (a === 2) {
          if (u = l, t.errorRecoveryDisabledLanes & u)
            var c = 0;
          else
            c = t.pendingLanes & -536870913, c = c !== 0 ? c : c & 536870912 ? 536870912 : 0;
          if (c !== 0) {
            l = c;
            t: {
              var o = t;
              a = mu;
              var d = o.current.memoizedState.isDehydrated;
              if (d && (ha(o, c).flags |= 256), c = po(
                o,
                c,
                !1
              ), c !== 2 && c !== 6) {
                if (ho && !d) {
                  o.errorRecoveryDisabledLanes |= u, xn |= u, a = 4;
                  break t;
                }
                u = El, El = a, u !== null && (El === null ? El = u : El.push.apply(
                  El,
                  u
                ));
              }
              a = c;
            }
            if (u = !1, a !== 2) continue;
          }
        }
        if (a === 1) {
          ha(t, 0), Ie(t, l, 0, !0);
          break;
        }
        t: {
          switch (n = t, u = a, u) {
            case 0:
            case 1:
              throw Error(r(345));
            case 4:
              if ((l & 4194048) !== l && (l & 62914560) !== l)
                break;
            case 6:
              Ie(
                n,
                l,
                Ul,
                !We
              );
              break t;
            case 2:
              El = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(r(329));
          }
          if ((l & 62914560) === l && (a = Yi + 300 - Ol(), 10 < a)) {
            if (Ie(
              n,
              l,
              Ul,
              !We
            ), qu(n, 0, !0) !== 0) break t;
            fe = l, n.timeoutHandle = qo(
              qm.bind(
                null,
                n,
                e,
                El,
                Li,
                vo,
                l,
                Ul,
                xn,
                oa,
                We,
                u,
                "Throttled",
                -0,
                0
              ),
              a
            );
            break t;
          }
          qm(
            n,
            e,
            El,
            Li,
            vo,
            l,
            Ul,
            xn,
            oa,
            We,
            u,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    oe(t);
  }
  function qm(t, l, e, n, a, u, c, o, d, b, z, _, y, E) {
    t.timeoutHandle = -1;
    var w = l.subtreeFlags, K = (u & 335544064) === u;
    if (_ = null, (K || w & 8192 || (w & 16785408) === 16785408) && (_ = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Pl
    }, Dl = null, Mm(
      l,
      u,
      _
    ), K && (w = _, K = t.containerInfo, K = (K.nodeType === 9 ? K : K.ownerDocument).__reactViewTransition, K != null && (w.count++, w.waitingForViewTransition = !0, w = Eu.bind(w), K.finished.then(w, w))), w = (u & 62914560) === u ? Yi - Ol() : (u & 4194048) === u ? Hm - Ol() : 0, w = Jg(
      _,
      w
    ), w !== null)) {
      fe = u, t.cancelPendingCommit = w(
        Km.bind(
          null,
          t,
          l,
          u,
          e,
          n,
          a,
          c,
          o,
          d,
          b,
          z,
          _,
          null,
          y,
          E
        )
      ), Ie(t, u, c, !b);
      return;
    }
    Km(
      t,
      l,
      u,
      e,
      n,
      a,
      c,
      o,
      d,
      b,
      z,
      _
    );
  }
  function Xy(t) {
    for (var l = t; ; ) {
      var e = l.tag;
      if ((e === 0 || e === 11 || e === 15) && l.flags & 16384 && (e = l.updateQueue, e !== null && (e = e.stores, e !== null)))
        for (var n = 0; n < e.length; n++) {
          var a = e[n], u = a.getSnapshot;
          a = a.value;
          try {
            if (!xl(u(), a)) return !1;
          } catch {
            return !1;
          }
        }
      if (e = l.child, l.subtreeFlags & 16384 && e !== null)
        e.return = l, l = e;
      else {
        if (l === t) break;
        for (; l.sibling === null; ) {
          if (l.return === null || l.return === t) return !0;
          l = l.return;
        }
        l.sibling.return = l.return, l = l.sibling;
      }
    }
    return !0;
  }
  function Ie(t, l, e, n) {
    l = Ur(t, l), l &= ~qi, l &= ~xn, t.suspendedLanes |= l, t.pingedLanes &= ~l, n && (t.warmLanes |= l), n = t.expirationTimes;
    for (var a = l; 0 < a; ) {
      var u = 31 - Nl(a), c = 1 << u;
      n[u] = -1, a &= ~c;
    }
    e !== 0 && jr(t, e, l);
  }
  function Xi() {
    return (At & 6) === 0 ? (vu(0), !1) : !0;
  }
  function bo() {
    if (mt !== null) {
      if (_t === 0)
        var t = mt.return;
      else
        t = mt, be = gn = null, Of(t), ta = null, Ia = 0, t = mt;
      for (; t !== null; )
        cm(t.alternate, t), t = t.return;
      mt = null;
    }
  }
  function ha(t, l) {
    var e = t.timeoutHandle;
    return e !== -1 && (t.timeoutHandle = -1, mg(e)), e = t.cancelPendingCommit, e !== null && (t.cancelPendingCommit = null, e()), fe = 0, bo(), Dt = t, mt = e = ye(t.current, null), vt = l, _t = 0, Rl = null, We = !1, fa = Ha(t, l), ho = !1, oa = Ul = qi = xn = Fe = Xt = 0, El = mu = null, vo = !1, Ae = Ur(t, l), $u(), e;
  }
  function Ym(t, l) {
    ct = null, Z.H = Ei, l === Pn || l === fi ? (l = Ks(), _t = 3) : l === df ? (l = Ks(), _t = 4) : _t = l === Gf ? 8 : l !== null && typeof l == "object" && typeof l.then == "function" ? 6 : 1, Rl = l, mt === null && (Xt = 1, zi(
      t,
      ql(l, t.current)
    ));
  }
  function Gm() {
    var t = cl.current;
    return t === null ? !0 : (vt & 4194048) === vt ? dl === null : (vt & 62914560) === vt || (vt & 536870912) !== 0 ? t === dl : !1;
  }
  function Lm() {
    var t = Z.H;
    return Z.H = Ei, t === null ? Ei : t;
  }
  function Vm() {
    var t = Z.A;
    return Z.A = Ly, t;
  }
  function Qi() {
    Xt = 4, We || (vt & 4194048) !== vt && cl.current !== null || (fa = !0), (Fe & 134217727) === 0 && (xn & 134217727) === 0 || Dt === null || Ie(
      Dt,
      vt,
      Ul,
      !1
    );
  }
  function po(t, l, e) {
    var n = At;
    At |= 2;
    var a = Lm(), u = Vm();
    (Dt !== t || vt !== l) && (Li = null, ha(t, l)), l = !1;
    var c = Xt;
    t: do
      try {
        if (_t !== 0 && mt !== null) {
          var o = mt, d = Rl;
          switch (_t) {
            case 8:
              bo(), c = 6;
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              cl.current === null && (l = !0);
              var b = _t;
              if (_t = 0, Rl = null, va(t, o, d, b), e && fa) {
                c = 0;
                break t;
              }
              break;
            default:
              b = _t, _t = 0, Rl = null, va(t, o, d, b);
          }
        }
        Qy(), c = Xt;
        break;
      } catch (z) {
        Ym(t, z);
      }
    while (!0);
    return l && t.shellSuspendCounter++, be = gn = null, At = n, Z.H = a, Z.A = u, mt === null && (Dt = null, vt = 0, $u()), c;
  }
  function Qy() {
    for (; mt !== null; ) Xm(mt);
  }
  function Zy(t, l) {
    var e = At;
    At |= 2;
    var n = Lm(), a = Vm();
    Dt !== t || vt !== l ? (Li = null, Gi = Ol() + 500, ha(t, l)) : fa = Ha(
      t,
      l
    );
    t: do
      try {
        if (_t !== 0 && mt !== null) {
          l = mt;
          var u = Rl;
          l: switch (_t) {
            case 1:
              _t = 0, Rl = null, va(t, l, u, 1);
              break;
            case 2:
            case 9:
              if (Qs(u)) {
                _t = 0, Rl = null, Qm(l);
                break;
              }
              l = function() {
                _t !== 2 && _t !== 9 || Dt !== t || (_t = 7), oe(t);
              }, u.then(l, l);
              break t;
            case 3:
              _t = 7;
              break t;
            case 4:
              _t = 5;
              break t;
            case 7:
              Qs(u) ? (_t = 0, Rl = null, Qm(l)) : (_t = 0, Rl = null, va(t, l, u, 7));
              break;
            case 5:
              var c = null;
              switch (mt.tag) {
                case 26:
                  c = mt.memoizedState;
                case 5:
                case 27:
                  var o = mt;
                  if (c ? j0(c) : o.stateNode.complete) {
                    _t = 0, Rl = null;
                    var d = o.sibling;
                    if (d !== null) mt = d;
                    else {
                      var b = o.return;
                      b !== null ? (mt = b, Zi(b)) : mt = null;
                    }
                    break l;
                  }
              }
              _t = 0, Rl = null, va(t, l, u, 5);
              break;
            case 6:
              _t = 0, Rl = null, va(t, l, u, 6);
              break;
            case 8:
              bo(), Xt = 6;
              break t;
            default:
              throw Error(r(462));
          }
        }
        Ky();
        break;
      } catch (z) {
        Ym(t, z);
      }
    while (!0);
    return be = gn = null, Z.H = n, Z.A = a, At = e, mt !== null ? 0 : (Dt = null, vt = 0, $u(), Xt);
  }
  function Ky() {
    for (; mt !== null && !ov(); )
      Xm(mt);
  }
  function Xm(t) {
    var l = um(t.alternate, t, Ae);
    t.memoizedProps = t.pendingProps, l === null ? Zi(t) : mt = l;
  }
  function Qm(t) {
    var l = t, e = l.alternate;
    switch (l.tag) {
      case 15:
      case 0:
        l = Id(
          e,
          l,
          l.pendingProps,
          l.type,
          void 0,
          vt
        );
        break;
      case 11:
        l = Id(
          e,
          l,
          l.pendingProps,
          l.type.render,
          l.ref,
          vt
        );
        break;
      case 5:
        Of(l);
        var n = l;
        n === tl && (st ? (ni(n), n.tag === 5 && n.stateNode != null && (Ht = n.stateNode)) : (ni(n), st = !0));
      default:
        cm(e, l), l = mt = Us(l, Ae), l = um(e, l, Ae);
    }
    t.memoizedProps = t.pendingProps, l === null ? Zi(t) : mt = l;
  }
  function va(t, l, e, n) {
    be = gn = null, Of(l), ta = null, Ia = 0;
    var a = l.return;
    try {
      if (Uy(
        t,
        a,
        l,
        e,
        vt
      )) {
        Xt = 1, zi(
          t,
          ql(e, t.current)
        ), mt = null;
        return;
      }
    } catch (u) {
      if (a !== null) throw mt = a, u;
      Xt = 1, zi(
        t,
        ql(e, t.current)
      ), mt = null;
      return;
    }
    l.flags & 32768 ? (st || n === 1 ? t = !0 : fa || (vt & 536870912) !== 0 ? t = !1 : (We = t = !0, (n === 2 || n === 9 || n === 3 || n === 6) && (n = cl.current, n !== null && n.tag === 13 && (n.flags |= 16384))), Zm(l, t)) : Zi(l);
  }
  function Zi(t) {
    var l = t;
    do {
      if ((l.flags & 32768) !== 0) {
        Zm(
          l,
          We
        );
        return;
      }
      t = l.return;
      var e = By(
        l.alternate,
        l,
        Ae
      );
      if (e !== null) {
        mt = e;
        return;
      }
      if (l = l.sibling, l !== null) {
        mt = l;
        return;
      }
      mt = l = t;
    } while (l !== null);
    Xt === 0 && (Xt = 5);
  }
  function Zm(t, l) {
    do {
      var e = qy(t.alternate, t);
      if (e !== null) {
        e.flags &= 32767, mt = e;
        return;
      }
      if (e = t.return, e !== null && (e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null), !l && (t = t.sibling, t !== null)) {
        mt = t;
        return;
      }
      mt = t = e;
    } while (t !== null);
    Xt = 6, mt = null;
  }
  function Km(t, l, e, n, a, u, c, o, d, b, z, _) {
    t.cancelPendingCommit = null;
    do
      Ki();
    while (Lt !== 0);
    if ((At & 6) !== 0) throw Error(r(327));
    if (l !== null) {
      if (l === t.current) throw Error(r(177));
      t === Dt && (mt = Dt = null, vt = 0), Mn = l, Wl = t, fe = e, go = a, jm = n, Jy(
        t,
        l,
        e,
        c,
        o,
        d,
        _
      );
    }
  }
  function Jy(t, l, e, n, a, u, c) {
    var o = l.lanes | l.childLanes;
    if (yo = o, o |= Ic, pv(
      t,
      e,
      o,
      n,
      a,
      u
    ), sa = null, (e & 335544064) === e ? (da = Ty(t), n = 10262) : (da = null, n = 10256), (l.subtreeFlags & n) !== 0 || (l.flags & n) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Py(Hu, function() {
      return zo(), null;
    })) : (t.callbackNode = null, t.callbackPriority = 0), Di = !1, n = (l.flags & 13878) !== 0, (l.subtreeFlags & 13878) !== 0 || n) {
      n = Z.T, Z.T = null, a = lt.p, lt.p = 2, u = At, At |= 4;
      try {
        Yy(t, l, e);
      } finally {
        At = u, lt.p = a, Z.T = n;
      }
    }
    Lt = 1, Di ? ra = pg(
      c,
      t.containerInfo,
      da,
      So,
      To,
      Wy,
      Eo,
      zo,
      ky
    ) : (So(), To(), Eo());
  }
  function ky(t) {
    if (Lt !== 0) {
      var l = Wl.onRecoverableError;
      l(t, { componentStack: null });
    }
  }
  function Wy() {
    Lt === 3 && (Lt = 0, Cm(Mn, Wl), Lt = 4);
  }
  function So() {
    if (Lt === 1) {
      Lt = 0;
      var t = Wl, l = Mn, e = fe, n = (l.flags & 13878) !== 0;
      if ((l.subtreeFlags & 13878) !== 0 || n) {
        n = Z.T, Z.T = null;
        var a = lt.p;
        lt.p = 2;
        var u = At;
        At |= 4;
        try {
          ru = Hi = !1, _m(l, t, e), e = jo;
          var c = zs(t.containerInfo), o = e.focusedElem, d = e.selectionRange;
          if (c !== o && o && o.ownerDocument && Es(
            o.ownerDocument.documentElement,
            o
          )) {
            if (d !== null && Jc(o)) {
              var b = d.start, z = d.end;
              if (z === void 0 && (z = b), "selectionStart" in o)
                o.selectionStart = b, o.selectionEnd = Math.min(
                  z,
                  o.value.length
                );
              else {
                var _ = o.ownerDocument || document, y = _ && _.defaultView || window;
                if (y.getSelection) {
                  var E = y.getSelection(), w = o.textContent.length, K = Math.min(d.start, w), ft = d.end === void 0 ? K : Math.min(d.end, w);
                  !E.extend && K > ft && (c = ft, ft = K, K = c);
                  var g = Ts(
                    o,
                    K
                  ), m = Ts(
                    o,
                    ft
                  );
                  if (g && m && (E.rangeCount !== 1 || E.anchorNode !== g.node || E.anchorOffset !== g.offset || E.focusNode !== m.node || E.focusOffset !== m.offset)) {
                    var S = _.createRange();
                    S.setStart(g.node, g.offset), E.removeAllRanges(), K > ft ? (E.addRange(S), E.extend(m.node, m.offset)) : (S.setEnd(m.node, m.offset), E.addRange(S));
                  }
                }
              }
            }
            for (_ = [], E = o; E = E.parentNode; )
              E.nodeType === 1 && _.push({
                element: E,
                left: E.scrollLeft,
                top: E.scrollTop
              });
            for (typeof o.focus == "function" && o.focus(), o = 0; o < _.length; o++) {
              var A = _[o];
              A.element.scrollLeft = A.left, A.element.scrollTop = A.top;
            }
          }
          za = !!Ho, jo = Ho = null;
        } finally {
          At = u, lt.p = a, Z.T = n;
        }
      }
      t.current = l, Lt = 2;
    }
  }
  function To() {
    if (Lt === 2) {
      Lt = 0;
      var t = Wl, l = Mn, e = (l.flags & 8772) !== 0;
      if ((l.subtreeFlags & 8772) !== 0 || e) {
        e = Z.T, Z.T = null;
        var n = lt.p;
        lt.p = 2;
        var a = At;
        At |= 4;
        try {
          Sm(t, l.alternate, l);
        } finally {
          At = a, lt.p = n, Z.T = e;
        }
      }
      Lt = 3;
    }
  }
  function Eo() {
    if (Lt === 4 || Lt === 3) {
      Lt = 0;
      var t = ra;
      ra = null, rv();
      var l = Wl, e = Mn, n = fe, a = jm, u = (n & 335544064) === n ? 10262 : 10256;
      if ((e.subtreeFlags & u) !== 0 || (e.flags & u) !== 0 ? Lt = 5 : (Lt = 0, Mn = Wl = null, Jm(l, l.pendingLanes)), u = l.pendingLanes, u === 0 && ($e = null), xc(n), e = e.stateNode, _l && typeof _l.onCommitFiberRoot == "function")
        try {
          _l.onCommitFiberRoot(
            Ua,
            e,
            void 0,
            (e.current.flags & 128) === 128
          );
        } catch {
        }
      if (a !== null) {
        e = Z.T, u = lt.p, lt.p = 2, Z.T = null;
        try {
          for (var c = l.onRecoverableError, o = 0; o < a.length; o++) {
            var d = a[o];
            c(d.value, {
              componentStack: d.stack
            });
          }
        } finally {
          Z.T = e, lt.p = u;
        }
      }
      if (a = sa, c = da, da = null, a !== null && (sa = null, c === null && (c = []), t !== null))
        for (d = 0; d < a.length; d++)
          e = (0, a[d])(
            c
          ), e !== void 0 && t.finished.finally(e);
      (fe & 3) !== 0 && Ki(), oe(l), u = l.pendingLanes, (n & 261930) !== 0 && (u & 42) !== 0 ? l === Vi ? hu++ : (hu = 0, Vi = l) : (hu = 0, Vi = null), vu(0);
    }
  }
  function Jm(t, l) {
    (t.pooledCacheLanes &= l) === 0 && (l = t.pooledCache, l != null && (t.pooledCache = null, Wa(l)));
  }
  function Ki() {
    return ra !== null && (ra.skipTransition(), ra = null), So(), To(), Eo(), zo();
  }
  function zo() {
    if (Lt !== 5) return !1;
    var t = Wl, l = yo;
    yo = 0;
    var e = xc(fe), n = Z.T, a = lt.p;
    try {
      lt.p = 32 > e ? 32 : e, Z.T = null, e = go, go = null;
      var u = Wl, c = fe;
      if (Lt = 0, Mn = Wl = null, fe = 0, (At & 6) !== 0) throw Error(r(331));
      var o = At;
      if (At |= 4, Rm(u.current), xm(
        u,
        u.current,
        c,
        e
      ), At = o, vu(0, !1), _l && typeof _l.onPostCommitFiberRoot == "function")
        try {
          _l.onPostCommitFiberRoot(Ua, u);
        } catch {
        }
      return !0;
    } finally {
      lt.p = a, Z.T = n, Jm(t, l);
    }
  }
  function km(t, l, e) {
    l = ql(e, l), l = Yf(t.stateNode, l, 2), t = Xe(t, l, 2), t !== null && (ja(t, 2), oe(t));
  }
  function Nt(t, l, e) {
    if (t.tag === 3)
      km(t, t, e);
    else
      for (; l !== null; ) {
        if (l.tag === 3) {
          km(
            l,
            t,
            e
          );
          break;
        } else if (l.tag === 1) {
          var n = l.stateNode;
          if (typeof l.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && ($e === null || !$e.has(n))) {
            t = ql(e, t), e = Qd(2), n = Xe(l, e, 2), n !== null && (Zd(
              e,
              n,
              l,
              t
            ), ja(n, 2), oe(n));
            break;
          }
        }
        l = l.return;
      }
  }
  function Ao(t, l, e) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new Vy();
      var a = /* @__PURE__ */ new Set();
      n.set(l, a);
    } else
      a = n.get(l), a === void 0 && (a = /* @__PURE__ */ new Set(), n.set(l, a));
    a.has(e) || (ho = !0, a.add(e), t = Fy.bind(null, t, l, e), l.then(t, t));
  }
  function Fy(t, l, e) {
    var n = t.pingCache;
    n !== null && n.delete(l), t.pingedLanes |= t.suspendedLanes & e, t.warmLanes &= ~e, Dt === t && (vt & e) === e && ((Xt === 4 || Xt === 3 && (vt & 62914560) === vt && 300 > Ol() - Yi) && (At & 2) === 0 ? ha(t, 0) : qi |= e, oa === vt && (oa = 0)), oe(t);
  }
  function Wm(t, l) {
    l === 0 && (l = Hr()), t = hn(t, l), t !== null && (ja(t, l), oe(t));
  }
  function $y(t) {
    var l = t.memoizedState, e = 0;
    l !== null && (e = l.retryLane), Wm(t, e);
  }
  function Iy(t, l) {
    var e = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var n = t.stateNode, a = t.memoizedState;
        a !== null && (e = a.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      case 22:
        n = t.stateNode._retryCache;
        break;
      default:
        throw Error(r(314));
    }
    n !== null && n.delete(l), Wm(t, e);
  }
  function Py(t, l) {
    return Oc(t, l);
  }
  var ya = null, ga = null, Oo = !1, Ji = !1, _o = !1, Pe = 0;
  function oe(t) {
    t !== ga && t.next === null && (ga === null ? ya = ga = t : ga = ga.next = t), Ji = !0, Oo || (Oo = !0, lg());
  }
  function vu(t, l) {
    if (!_o && Ji) {
      _o = !0;
      do
        for (var e = !1, n = ya; n !== null; ) {
          if (t !== 0) {
            var a = n.pendingLanes;
            if (a === 0) var u = 0;
            else {
              var c = n.suspendedLanes, o = n.pingedLanes;
              u = (1 << 31 - Nl(42 | t) + 1) - 1, u &= a & ~(c & ~o), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0;
            }
            u !== 0 && (e = !0, Pm(n, u));
          } else
            u = vt, u = qu(
              n,
              n === Dt ? u : 0,
              n.cancelPendingCommit !== null || n.timeoutHandle !== -1
            ), (u & 3) === 0 || Ha(n, u) || (e = !0, Pm(n, u));
          n = n.next;
        }
      while (e);
      _o = !1;
    }
  }
  function tg() {
    Fm();
  }
  function Fm() {
    Ji = Oo = !1;
    var t = 0;
    Pe !== 0 && dg() && (t = Pe);
    for (var l = Ol(), e = null, n = ya; n !== null; ) {
      var a = n.next, u = $m(n, l);
      u === 0 ? (n.next = null, e === null ? ya = a : e.next = a, a === null && (ga = e)) : (e = n, (t !== 0 || (u & 3) !== 0) && (Ji = !0)), n = a;
    }
    Lt !== 0 && Lt !== 5 || vu(t), Pe !== 0 && (Pe = 0);
  }
  function $m(t, l) {
    for (var e = t.suspendedLanes, n = t.pingedLanes, a = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u; ) {
      var c = 31 - Nl(u), o = 1 << c, d = a[c];
      d === -1 ? ((o & e) === 0 || (o & n) !== 0) && (a[c] = bv(o, l)) : d <= l && (t.expiredLanes |= o), u &= ~o;
    }
    if (l = Dt, e = vt, e = qu(
      t,
      t === l ? e : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n = t.callbackNode, e === 0 || t === l && (_t === 2 || _t === 9) || t.cancelPendingCommit !== null)
      return n !== null && n !== null && _c(n), t.callbackNode = null, t.callbackPriority = 0;
    if ((e & 3) === 0 || Ha(t, e)) {
      if (l = e & -e, l === t.callbackPriority) return l;
      switch (n !== null && _c(n), xc(e)) {
        case 2:
        case 8:
          e = Dr;
          break;
        case 32:
          e = Hu;
          break;
        case 268435456:
          e = Rr;
          break;
        default:
          e = Hu;
      }
      return n = Im.bind(null, t), e = Oc(e, n), t.callbackPriority = l, t.callbackNode = e, l;
    }
    return n !== null && n !== null && _c(n), t.callbackPriority = 2, t.callbackNode = null, 2;
  }
  function Im(t, l) {
    if (Lt !== 0 && Lt !== 5)
      return t.callbackNode = null, t.callbackPriority = 0, null;
    var e = t.callbackNode;
    if (Ki() && t.callbackNode !== e)
      return null;
    var n = vt;
    return n = qu(
      t,
      t === Dt ? n : 0,
      t.cancelPendingCommit !== null || t.timeoutHandle !== -1
    ), n === 0 ? null : (Bm(t, n, l), $m(t, Ol()), t.callbackNode != null && t.callbackNode === e ? Im.bind(null, t) : null);
  }
  function Pm(t, l) {
    if (Ki()) return null;
    Bm(t, l, !0);
  }
  function lg() {
    hg(function() {
      (At & 6) !== 0 ? Oc(
        Mr,
        tg
      ) : Fm();
    });
  }
  function No() {
    if (Pe === 0) {
      var t = Sn;
      t === 0 && (t = ju, ju <<= 1, (ju & 261888) === 0 && (ju = 256)), Pe = t;
    }
    return Pe;
  }
  function t0(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Xu(t);
  }
  function eg(t, l, e, n, a) {
    if (l === "submit" && e && e.stateNode === a) {
      var u = t0(
        (a[bl] || null).action
      ), c = n.submitter;
      c && (l = (l = c[bl] || null) ? t0(l.formAction) : c.getAttribute("formAction"), l !== null && (u = l, c = null));
      var o = new Ju(
        "action",
        "action",
        null,
        n,
        a
      );
      t.push({
        event: o,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (n.defaultPrevented) {
                if (Pe !== 0) {
                  var d = new FormData(a, c);
                  Hf(
                    e,
                    {
                      pending: !0,
                      data: d,
                      method: a.method,
                      action: u
                    },
                    null,
                    d
                  );
                }
              } else
                typeof u == "function" && (o.preventDefault(), d = new FormData(a, c), Hf(
                  e,
                  {
                    pending: !0,
                    data: d,
                    method: a.method,
                    action: u
                  },
                  u,
                  d
                ));
            },
            currentTarget: a
          }
        ]
      });
    }
  }
  for (var Co = 0; Co < $c.length; Co++) {
    var xo = $c[Co], ng = xo.toLowerCase(), ag = xo[0].toUpperCase() + xo.slice(1);
    Zl(
      ng,
      "on" + ag
    );
  }
  Zl(_s, "onAnimationEnd"), Zl(Ns, "onAnimationIteration"), Zl(Cs, "onAnimationStart"), Zl("dblclick", "onDoubleClick"), Zl("focusin", "onFocus"), Zl("focusout", "onBlur"), Zl(my, "onTransitionRun"), Zl(hy, "onTransitionStart"), Zl(vy, "onTransitionCancel"), Zl(xs, "onTransitionEnd"), Yn("onMouseEnter", ["mouseout", "mouseover"]), Yn("onMouseLeave", ["mouseout", "mouseover"]), Yn("onPointerEnter", ["pointerout", "pointerover"]), Yn("onPointerLeave", ["pointerout", "pointerover"]), sn(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), sn(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), sn("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), sn(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), sn(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), sn(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var yu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), ug = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yu)
  );
  function l0(t, l) {
    l = (l & 4) !== 0;
    for (var e = 0; e < t.length; e++) {
      var n = t[e], a = n.event;
      n = n.listeners;
      t: {
        var u = void 0;
        if (l)
          for (var c = n.length - 1; 0 <= c; c--) {
            var o = n[c], d = o.instance, b = o.currentTarget;
            if (o = o.listener, d !== u && a.isPropagationStopped())
              break t;
            u = o, a.currentTarget = b;
            try {
              u(a);
            } catch (z) {
              Fu(z);
            }
            a.currentTarget = null, u = d;
          }
        else
          for (c = 0; c < n.length; c++) {
            if (o = n[c], d = o.instance, b = o.currentTarget, o = o.listener, d !== u && a.isPropagationStopped())
              break t;
            u = o, a.currentTarget = b;
            try {
              u(a);
            } catch (z) {
              Fu(z);
            }
            a.currentTarget = null, u = d;
          }
      }
    }
  }
  function ht(t, l) {
    var e = l[Gr];
    e === void 0 && (e = l[Gr] = /* @__PURE__ */ new Set());
    var n = t + "__bubble";
    e.has(n) || (e0(l, t, 2, !1), e.add(n));
  }
  function Mo(t, l, e) {
    var n = 0;
    l && (n |= 4), e0(
      e,
      t,
      n,
      l
    );
  }
  var ki = "_reactListening" + Math.random().toString(36).slice(2);
  function Do(t) {
    if (!t[ki]) {
      t[ki] = !0, Xr.forEach(function(e) {
        e !== "selectionchange" && (ug.has(e) || Mo(e, !1, t), Mo(e, !0, t));
      });
      var l = t.nodeType === 9 ? t : t.ownerDocument;
      l === null || l[ki] || (l[ki] = !0, Mo("selectionchange", !1, l));
    }
  }
  function e0(t, l, e, n) {
    switch (Z0(l)) {
      case 2:
        var a = $g;
        break;
      case 8:
        a = Ig;
        break;
      default:
        a = $o;
    }
    e = a.bind(
      null,
      l,
      e,
      t
    ), a = void 0, !Bc || l !== "touchstart" && l !== "touchmove" && l !== "wheel" || (a = !0), n ? a !== void 0 ? t.addEventListener(l, e, {
      capture: !0,
      passive: a
    }) : t.addEventListener(l, e, !0) : a !== void 0 ? t.addEventListener(l, e, {
      passive: a
    }) : t.addEventListener(l, e, !1);
  }
  function Ro(t, l, e, n, a) {
    var u = n;
    if ((l & 1) === 0 && (l & 2) === 0 && n !== null)
      t: for (; ; ) {
        if (n === null) return;
        var c = n.tag;
        if (c === 3 || c === 4) {
          var o = n.stateNode.containerInfo;
          if (o === a) break;
          if (c === 4)
            for (c = n.return; c !== null; ) {
              var d = c.tag;
              if ((d === 3 || d === 4) && c.stateNode.containerInfo === a)
                return;
              c = c.return;
            }
          for (; o !== null; ) {
            if (c = rn(o), c === null) return;
            if (d = c.tag, d === 5 || d === 6 || d === 26 || d === 27) {
              n = u = c;
              continue t;
            }
            o = o.parentNode;
          }
        }
        n = n.return;
      }
    es(function() {
      var b = u, z = jc(e), _ = [];
      t: {
        var y = Ms.get(t);
        if (y !== void 0) {
          var E = Ju, w = t;
          switch (t) {
            case "keypress":
              if (Zu(e) === 0) break t;
            case "keydown":
            case "keyup":
              E = Xv;
              break;
            case "focusin":
              w = "focus", E = Lc;
              break;
            case "focusout":
              w = "blur", E = Lc;
              break;
            case "beforeblur":
            case "afterblur":
              E = Lc;
              break;
            case "click":
              if (e.button === 2) break t;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = us;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = Dv;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = kv;
              break;
            case _s:
            case Ns:
            case Cs:
              E = Hv;
              break;
            case xs:
              E = Fv;
              break;
            case "scroll":
            case "scrollend":
              E = xv;
              break;
            case "wheel":
              E = Iv;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = wv;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = cs;
              break;
            case "submit":
              E = Kv;
              break;
            case "toggle":
            case "beforetoggle":
              E = ty;
          }
          var K = (l & 4) !== 0, ft = !K && (t === "scroll" || t === "scrollend"), g = K ? y !== null ? y + "Capture" : null : y;
          K = [];
          for (var m = b, S; m !== null; ) {
            var A = m;
            if (S = A.stateNode, A = A.tag, A !== 5 && A !== 26 && A !== 27 || S === null || g === null || (A = qa(m, g), A != null && K.push(
              gu(m, A, S)
            )), ft) break;
            m = m.return;
          }
          0 < K.length && (y = new E(
            y,
            w,
            null,
            e,
            z
          ), _.push({ event: y, listeners: K }));
        }
      }
      if ((l & 7) === 0) {
        t: {
          if (E = t === "mouseover" || t === "pointerover", y = t === "mouseout" || t === "pointerout", E && e !== Hc && (w = e.relatedTarget || e.fromElement) && (rn(w) || w[wn]))
            break t;
          (y || E) && (w = z.window === z ? z : (E = z.ownerDocument) ? E.defaultView || E.parentWindow : window, y ? (E = e.relatedTarget || e.toElement, y = b, E = E ? rn(E) : null, E !== null && (ft = T(E), K = E.tag, E !== ft || K !== 5 && K !== 27 && K !== 6) && (E = null)) : (y = null, E = b), y !== E && (K = us, A = "onMouseLeave", g = "onMouseEnter", m = "mouse", (t === "pointerout" || t === "pointerover") && (K = cs, A = "onPointerLeave", g = "onPointerEnter", m = "pointer"), ft = y == null ? w : Ba(y), S = E == null ? w : Ba(E), w = new K(
            A,
            m + "leave",
            y,
            e,
            z
          ), w.target = ft, w.relatedTarget = S, A = null, rn(z) === b && (K = new K(
            g,
            m + "enter",
            E,
            e,
            z
          ), K.target = S, K.relatedTarget = ft, A = K), ft = A, K = y && E ? Et(
            y,
            E,
            ig
          ) : null, y !== null && n0(
            _,
            w,
            y,
            K,
            !1
          ), E !== null && ft !== null && n0(
            _,
            ft,
            E,
            K,
            !0
          )));
        }
        t: {
          if (y = b ? Ba(b) : window, E = y.nodeName && y.nodeName.toLowerCase(), E === "select" || E === "input" && y.type === "file")
            var G = vs;
          else if (ms(y))
            if (ys)
              G = ry;
            else {
              G = fy;
              var yt = cy;
            }
          else
            E = y.nodeName, !E || E.toLowerCase() !== "input" || y.type !== "checkbox" && y.type !== "radio" ? b && Uc(b.elementType) && (G = vs) : G = oy;
          if (G && (G = G(t, b))) {
            hs(
              _,
              G,
              e,
              z
            );
            break t;
          }
          yt && yt(t, y, b);
        }
        switch (yt = b ? Ba(b) : window, t) {
          case "focusin":
            (ms(yt) || yt.contentEditable === "true") && (Zn = yt, kc = b, Ka = null);
            break;
          case "focusout":
            Ka = kc = Zn = null;
            break;
          case "mousedown":
            Wc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Wc = !1, As(_, e, z);
            break;
          case "selectionchange":
            if (dy) break;
          case "keydown":
          case "keyup":
            As(_, e, z);
        }
        var $;
        if (Xc)
          t: {
            switch (t) {
              case "compositionstart":
                var et = "onCompositionStart";
                break t;
              case "compositionend":
                et = "onCompositionEnd";
                break t;
              case "compositionupdate":
                et = "onCompositionUpdate";
                break t;
            }
            et = void 0;
          }
        else
          Qn ? ss(t, e) && (et = "onCompositionEnd") : t === "keydown" && e.keyCode === 229 && (et = "onCompositionStart");
        et && (fs && e.locale !== "ko" && (Qn || et !== "onCompositionStart" ? et === "onCompositionEnd" && Qn && ($ = ns()) : (He = z, qc = "value" in He ? He.value : He.textContent, Qn = !0)), yt = Wi(b, et), 0 < yt.length && (et = new is(
          et,
          t,
          null,
          e,
          z
        ), _.push({ event: et, listeners: yt }), $ ? et.data = $ : ($ = ds(e), $ !== null && (et.data = $)))), ($ = ey ? ny(t, e) : ay(t, e)) && (et = Wi(b, "onBeforeInput"), 0 < et.length && (yt = new is(
          "onBeforeInput",
          "beforeinput",
          null,
          e,
          z
        ), _.push({
          event: yt,
          listeners: et
        }), yt.data = $)), eg(
          _,
          t,
          b,
          e,
          z
        );
      }
      l0(_, l);
    });
  }
  function gu(t, l, e) {
    return {
      instance: t,
      listener: l,
      currentTarget: e
    };
  }
  function Wi(t, l) {
    for (var e = l + "Capture", n = []; t !== null; ) {
      var a = t, u = a.stateNode;
      if (a = a.tag, a !== 5 && a !== 26 && a !== 27 || u === null || (a = qa(t, e), a != null && n.unshift(
        gu(t, a, u)
      ), a = qa(t, l), a != null && n.push(
        gu(t, a, u)
      )), t.tag === 3) return n;
      t = t.return;
    }
    return [];
  }
  function ig(t) {
    if (t === null) return null;
    do
      t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function n0(t, l, e, n, a) {
    for (var u = l._reactName, c = []; e !== null && e !== n; ) {
      var o = e, d = o.alternate, b = o.stateNode;
      if (o = o.tag, d !== null && d === n) break;
      o !== 5 && o !== 26 && o !== 27 || b === null || (d = b, a ? (b = qa(e, u), b != null && c.unshift(
        gu(e, b, d)
      )) : a || (b = qa(e, u), b != null && c.push(
        gu(e, b, d)
      ))), e = e.return;
    }
    c.length !== 0 && t.push({ event: l, listeners: c });
  }
  var cg = /\r\n?/g, fg = /\u0000|\uFFFD/g;
  function a0(t) {
    return (typeof t == "string" ? t : "" + t).replace(cg, `
`).replace(fg, "");
  }
  function u0(t, l) {
    return l = a0(l), a0(t) === l;
  }
  function Ct(t, l, e, n, a, u) {
    switch (e) {
      case "children":
        if (typeof n == "string")
          l === "body" || l === "textarea" && n === "" || Ln(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          l !== "body" && Ln(t, "" + n);
        else return;
        break;
      case "className":
        Vu(t, "class", n);
        break;
      case "tabIndex":
        Vu(t, "tabindex", n);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Vu(t, e, n);
        break;
      case "style":
        ts(t, n, u);
        return;
      case "data":
        if (l !== "object") {
          Vu(t, "data", n);
          break;
        }
      case "src":
      case "href":
        if (n === "" && (l !== "a" || e !== "href")) {
          t.removeAttribute(e);
          break;
        }
        if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(e);
          break;
        }
        n = Xu(n), t.setAttribute(e, n);
        break;
      case "action":
      case "formAction":
        if (typeof n == "function") {
          t.setAttribute(
            e,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof u == "function" && (e === "formAction" ? (l !== "input" && Ct(t, l, "name", a.name, a, null), Ct(
            t,
            l,
            "formEncType",
            a.formEncType,
            a,
            null
          ), Ct(
            t,
            l,
            "formMethod",
            a.formMethod,
            a,
            null
          ), Ct(
            t,
            l,
            "formTarget",
            a.formTarget,
            a,
            null
          )) : (Ct(t, l, "encType", a.encType, a, null), Ct(t, l, "method", a.method, a, null), Ct(t, l, "target", a.target, a, null)));
        if (n == null || typeof n == "symbol" || typeof n == "boolean") {
          t.removeAttribute(e);
          break;
        }
        n = Xu(n), t.setAttribute(e, n);
        break;
      case "onClick":
        n != null && (t.onclick = Pl);
        return;
      case "onScroll":
        n != null && ht("scroll", t);
        return;
      case "onScrollEnd":
        n != null && ht("scrollend", t);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(r(61));
          if (e = n.__html, e != null) {
            if (a.children != null) throw Error(r(60));
            u?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "multiple":
        t.multiple = n && typeof n != "function" && typeof n != "symbol";
        break;
      case "muted":
        t.muted = n && typeof n != "function" && typeof n != "symbol";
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
        if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
          t.removeAttribute("xlink:href");
          break;
        }
        e = Xu(n), t.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          e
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
        n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(e, n) : t.removeAttribute(e);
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
        n && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(e, "") : t.removeAttribute(e);
        break;
      case "capture":
      case "download":
        n === !0 ? t.setAttribute(e, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? t.setAttribute(e, n) : t.removeAttribute(e);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? t.setAttribute(e, n) : t.removeAttribute(e);
        break;
      case "rowSpan":
      case "start":
        n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? t.removeAttribute(e) : t.setAttribute(e, n);
        break;
      case "popover":
        ht("beforetoggle", t), ht("toggle", t), Lu(t, "popover", n);
        break;
      case "xlinkActuate":
        de(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          n
        );
        break;
      case "xlinkArcrole":
        de(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          n
        );
        break;
      case "xlinkRole":
        de(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          n
        );
        break;
      case "xlinkShow":
        de(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          n
        );
        break;
      case "xlinkTitle":
        de(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          n
        );
        break;
      case "xlinkType":
        de(
          t,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          n
        );
        break;
      case "xmlBase":
        de(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          n
        );
        break;
      case "xmlLang":
        de(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          n
        );
        break;
      case "xmlSpace":
        de(
          t,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          n
        );
        break;
      case "is":
        Lu(t, "is", n);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N")
          e = Nv.get(e) || e, Lu(t, e, n);
        else return;
    }
    zt = !0;
  }
  function Uo(t, l, e, n, a, u) {
    switch (e) {
      case "style":
        ts(t, n, u);
        return;
      case "dangerouslySetInnerHTML":
        if (n != null) {
          if (typeof n != "object" || !("__html" in n))
            throw Error(r(61));
          if (e = n.__html, e != null) {
            if (a.children != null) throw Error(r(60));
            u?.__html !== e && (t.innerHTML = e);
          }
        }
        break;
      case "children":
        if (typeof n == "string") Ln(t, n);
        else if (typeof n == "number" || typeof n == "bigint")
          Ln(t, "" + n);
        else return;
        break;
      case "onScroll":
        n != null && ht("scroll", t);
        return;
      case "onScrollEnd":
        n != null && ht("scrollend", t);
        return;
      case "onClick":
        n != null && (t.onclick = Pl);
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
        if (!Qr.hasOwnProperty(e))
          t: {
            if (e[0] === "o" && e[1] === "n" && (a = e.endsWith("Capture"), u = e.slice(2, a ? e.length - 7 : void 0), l = t[bl] || null, l = l != null ? l[e] : null, typeof l == "function" && t.removeEventListener(u, l, a), typeof n == "function")) {
              typeof l != "function" && l !== null && (e in t ? t[e] = null : t.hasAttribute(e) && t.removeAttribute(e)), t.addEventListener(u, n, a);
              break t;
            }
            zt = !0, e in t ? t[e] = n : n === !0 ? t.setAttribute(e, "") : Lu(t, e, n);
          }
        return;
    }
    zt = !0;
  }
  function rl(t, l, e) {
    switch (l) {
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
        ht("error", t), ht("load", t);
        var n = !1, a = !1, u;
        for (u in e)
          if (e.hasOwnProperty(u)) {
            var c = e[u];
            if (c != null)
              switch (u) {
                case "src":
                  n = !0;
                  break;
                case "srcSet":
                  a = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(r(137, l));
                default:
                  Ct(t, l, u, c, e, null);
              }
          }
        a && Ct(t, l, "srcSet", e.srcSet, e, null), n && Ct(t, l, "src", e.src, e, null);
        return;
      case "input":
        ht("invalid", t);
        var o = u = c = a = null, d = null, b = null;
        for (n in e)
          if (e.hasOwnProperty(n)) {
            var z = e[n];
            if (z != null)
              switch (n) {
                case "name":
                  a = z;
                  break;
                case "type":
                  c = z;
                  break;
                case "checked":
                  d = z;
                  break;
                case "defaultChecked":
                  b = z;
                  break;
                case "value":
                  u = z;
                  break;
                case "defaultValue":
                  o = z;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (z != null)
                    throw Error(r(137, l));
                  break;
                default:
                  Ct(t, l, n, z, e, null);
              }
          }
        Fr(
          t,
          u,
          o,
          d,
          b,
          c,
          a,
          !1
        );
        return;
      case "select":
        ht("invalid", t), n = c = u = null;
        for (a in e)
          if (e.hasOwnProperty(a) && (o = e[a], o != null))
            switch (a) {
              case "value":
                u = o;
                break;
              case "defaultValue":
                c = o;
                break;
              case "multiple":
                n = o;
              default:
                Ct(t, l, a, o, e, null);
            }
        l = u, e = c, t.multiple = !!n, l != null ? Gn(t, !!n, l, !1) : e != null && Gn(t, !!n, e, !0);
        return;
      case "textarea":
        ht("invalid", t), u = a = n = null;
        for (c in e)
          if (e.hasOwnProperty(c) && (o = e[c], o != null))
            switch (c) {
              case "value":
                n = o;
                break;
              case "defaultValue":
                a = o;
                break;
              case "children":
                u = o;
                break;
              case "dangerouslySetInnerHTML":
                if (o != null) throw Error(r(91));
                break;
              default:
                Ct(t, l, c, o, e, null);
            }
        Ir(t, n, a, u);
        return;
      case "option":
        for (d in e)
          e.hasOwnProperty(d) && (n = e[d], n != null) && (d === "selected" ? t.selected = n && typeof n != "function" && typeof n != "symbol" : Ct(t, l, d, n, e, null));
        return;
      case "dialog":
        ht("beforetoggle", t), ht("toggle", t), ht("cancel", t), ht("close", t);
        break;
      case "iframe":
      case "object":
        ht("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < yu.length; n++)
          ht(yu[n], t);
        break;
      case "image":
        ht("error", t), ht("load", t);
        break;
      case "details":
        ht("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ht("error", t), ht("load", t);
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
        for (b in e)
          if (e.hasOwnProperty(b) && (n = e[b], n != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(r(137, l));
              default:
                Ct(t, l, b, n, e, null);
            }
        return;
      default:
        if (Uc(l)) {
          for (z in e)
            e.hasOwnProperty(z) && (n = e[z], n !== void 0 && Uo(
              t,
              l,
              z,
              n,
              e,
              void 0
            ));
          return;
        }
    }
    for (o in e)
      e.hasOwnProperty(o) && (n = e[o], n != null && Ct(t, l, o, n, e, null));
  }
  var og = {};
  function rg(t, l, e, n) {
    switch (l) {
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
        var a = null, u = null, c = null, o = null, d = null, b = null, z = null;
        for (E in e) {
          var _ = e[E];
          if (e.hasOwnProperty(E) && _ != null)
            switch (E) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                d = _;
              default:
                n.hasOwnProperty(E) || Ct(t, l, E, null, n, _);
            }
        }
        for (var y in n) {
          var E = n[y];
          if (_ = e[y], n.hasOwnProperty(y) && (E != null || _ != null))
            switch (y) {
              case "type":
                E !== _ && (zt = !0), u = E;
                break;
              case "name":
                E !== _ && (zt = !0), a = E;
                break;
              case "checked":
                E !== _ && (zt = !0), b = E;
                break;
              case "defaultChecked":
                E !== _ && (zt = !0), z = E;
                break;
              case "value":
                E !== _ && (zt = !0), c = E;
                break;
              case "defaultValue":
                E !== _ && (zt = !0), o = E;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (E != null)
                  throw Error(r(137, l));
                break;
              default:
                E !== _ && Ct(
                  t,
                  l,
                  y,
                  E,
                  n,
                  _
                );
            }
        }
        Dc(
          t,
          c,
          o,
          d,
          b,
          z,
          u,
          a
        );
        return;
      case "select":
        E = c = o = y = null;
        for (u in e)
          if (d = e[u], e.hasOwnProperty(u) && d != null)
            switch (u) {
              case "value":
                break;
              case "multiple":
                E = d;
              default:
                n.hasOwnProperty(u) || Ct(
                  t,
                  l,
                  u,
                  null,
                  n,
                  d
                );
            }
        for (a in n)
          if (u = n[a], d = e[a], n.hasOwnProperty(a) && (u != null || d != null))
            switch (a) {
              case "value":
                u !== d && (zt = !0), y = u;
                break;
              case "defaultValue":
                u !== d && (zt = !0), o = u;
                break;
              case "multiple":
                u !== d && (zt = !0), c = u;
              default:
                u !== d && Ct(
                  t,
                  l,
                  a,
                  u,
                  n,
                  d
                );
            }
        l = o, e = c, n = E, y != null ? Gn(t, !!e, y, !1) : !!n != !!e && (l != null ? Gn(t, !!e, l, !0) : Gn(t, !!e, e ? [] : "", !1));
        return;
      case "textarea":
        E = y = null;
        for (o in e)
          if (a = e[o], e.hasOwnProperty(o) && a != null && !n.hasOwnProperty(o))
            switch (o) {
              case "value":
                break;
              case "children":
                break;
              default:
                Ct(t, l, o, null, n, a);
            }
        for (c in n)
          if (a = n[c], u = e[c], n.hasOwnProperty(c) && (a != null || u != null))
            switch (c) {
              case "value":
                a !== u && (zt = !0), y = a;
                break;
              case "defaultValue":
                a !== u && (zt = !0), E = a;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (a != null) throw Error(r(91));
                break;
              default:
                a !== u && Ct(t, l, c, a, n, u);
            }
        $r(t, y, E);
        return;
      case "option":
        for (var w in e)
          y = e[w], e.hasOwnProperty(w) && y != null && !n.hasOwnProperty(w) && (w === "selected" ? t.selected = !1 : Ct(
            t,
            l,
            w,
            null,
            n,
            y
          ));
        for (d in n)
          y = n[d], E = e[d], n.hasOwnProperty(d) && y !== E && (y != null || E != null) && (d === "selected" ? (y !== E && (zt = !0), t.selected = y && typeof y != "function" && typeof y != "symbol") : Ct(
            t,
            l,
            d,
            y,
            n,
            E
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
        for (var K in e)
          y = e[K], e.hasOwnProperty(K) && y != null && !n.hasOwnProperty(K) && Ct(t, l, K, null, n, y);
        for (b in n)
          if (y = n[b], E = e[b], n.hasOwnProperty(b) && y !== E && (y != null || E != null))
            switch (b) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (y != null)
                  throw Error(r(137, l));
                break;
              default:
                Ct(
                  t,
                  l,
                  b,
                  y,
                  n,
                  E
                );
            }
        return;
      default:
        if (Uc(l)) {
          for (var ft in e)
            y = e[ft], e.hasOwnProperty(ft) && y !== void 0 && !n.hasOwnProperty(ft) && Uo(
              t,
              l,
              ft,
              void 0,
              n,
              y
            );
          for (z in n)
            y = n[z], E = e[z], !n.hasOwnProperty(z) || y === E || y === void 0 && E === void 0 || Uo(
              t,
              l,
              z,
              y,
              n,
              E
            );
          return;
        }
    }
    for (var g in e)
      y = e[g], e.hasOwnProperty(g) && y != null && !n.hasOwnProperty(g) && Ct(t, l, g, null, n, y);
    for (_ in n)
      y = n[_], E = e[_], !n.hasOwnProperty(_) || y === E || y == null && E == null || Ct(t, l, _, y, n, E);
  }
  function i0(t) {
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
  function sg() {
    if (typeof performance.getEntriesByType == "function") {
      for (var t = 0, l = 0, e = performance.getEntriesByType("resource"), n = 0; n < e.length; n++) {
        var a = e[n], u = a.transferSize, c = a.initiatorType, o = a.duration;
        if (u && o && i0(c)) {
          for (c = 0, o = a.responseEnd, n += 1; n < e.length; n++) {
            var d = e[n], b = d.startTime;
            if (b > o) break;
            var z = d.transferSize, _ = d.initiatorType;
            z && i0(_) && (d = d.responseEnd, c += z * (d < o ? 1 : (o - b) / (d - b)));
          }
          if (--n, l += 8 * (u + c) / (a.duration / 1e3), t++, 10 < t) break;
        }
      }
      if (0 < t) return l / t / 1e6;
    }
    return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5;
  }
  var Ho = null, jo = null;
  function bu(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function c0(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function f0(t, l) {
    if (t === 0)
      switch (l) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && l === "foreignObject" ? 0 : t;
  }
  function o0(t, l, e, n) {
    return e = bu(
      e
    ).createElement(t), e[ul] = n, e[bl] = l, rl(e, t, l), Pt(e), e;
  }
  function wo(t, l) {
    return t === "textarea" || t === "noscript" || typeof l.children == "string" || typeof l.children == "number" || typeof l.children == "bigint" || typeof l.dangerouslySetInnerHTML == "object" && l.dangerouslySetInnerHTML !== null && l.dangerouslySetInnerHTML.__html != null;
  }
  var Bo = null;
  function dg() {
    var t = window.event;
    return t && t.type === "popstate" ? t === Bo ? !1 : (Bo = t, !0) : (Bo = null, !1);
  }
  var qo = typeof setTimeout == "function" ? setTimeout : void 0, mg = typeof clearTimeout == "function" ? clearTimeout : void 0, r0 = typeof Promise == "function" ? Promise : void 0, s0 = typeof requestAnimationFrame == "function" ? requestAnimationFrame : qo, hg = typeof queueMicrotask == "function" ? queueMicrotask : typeof r0 < "u" ? function(t) {
    return r0.resolve(null).then(t).catch(vg);
  } : qo;
  function vg(t) {
    setTimeout(function() {
      throw t;
    });
  }
  function tn(t) {
    return t === "head";
  }
  function d0(t, l) {
    var e = l, n = 0;
    do {
      var a = e.nextSibling;
      if (t.removeChild(e), a && a.nodeType === 8)
        if (e = a.data, e === "/$" || e === "/&") {
          if (n === 0) {
            t.removeChild(a), Aa(l);
            return;
          }
          n--;
        } else if (e === "$" || e === "$?" || e === "$~" || e === "$!" || e === "&")
          n++;
        else if (e === "html")
          Ko(
            t.ownerDocument.documentElement
          );
        else if (e === "head") {
          e = t.ownerDocument.head, Ko(e);
          for (var u = e.firstChild; u; ) {
            var c = u.nextSibling, o = u.nodeName;
            u[wa] || o === "SCRIPT" || o === "STYLE" || o === "LINK" && u.rel.toLowerCase() === "stylesheet" || e.removeChild(u), u = c;
          }
        } else
          e === "body" && Ko(t.ownerDocument.body);
      e = a;
    } while (e);
    Aa(l);
  }
  function m0(t, l) {
    var e = t;
    t = 0;
    do {
      var n = e.nextSibling;
      if (e.nodeType === 1 ? l ? (e._stashedDisplay = e.style.display, e.style.display = "none") : (e.style.display = e._stashedDisplay || "", e.getAttribute("style") === "" && e.removeAttribute("style")) : e.nodeType === 3 && (l ? (e._stashedText = e.nodeValue, e.nodeValue = "") : e.nodeValue = e._stashedText || ""), n && n.nodeType === 8)
        if (e = n.data, e === "/$") {
          if (t === 0) break;
          t--;
        } else
          e !== "$" && e !== "$?" && e !== "$~" && e !== "$!" || t++;
      e = n;
    } while (e);
  }
  function h0(t, l, e) {
    if (l = CSS.escape(l) !== l ? "r-" + btoa(l).replace(/=/g, "") : l, t.style.viewTransitionName = l, e != null && (t.style.viewTransitionClass = e), e = getComputedStyle(t), e.display === "inline") {
      if (l = t.getClientRects(), l.length === 1) var n = 1;
      else
        for (var a = n = 0; a < l.length; a++) {
          var u = l[a];
          0 < u.width && 0 < u.height && n++;
        }
      n === 1 && (t = t.style, t.display = l.length === 1 ? "inline-block" : "block", t.marginTop = "-" + e.paddingTop, t.marginBottom = "-" + e.paddingBottom);
    }
  }
  function v0(t, l) {
    t = t.style, l = l.style;
    var e = l != null ? l.hasOwnProperty("viewTransitionName") ? l.viewTransitionName : l.hasOwnProperty("view-transition-name") ? l["view-transition-name"] : null : null;
    t.viewTransitionName = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), e = l != null ? l.hasOwnProperty("viewTransitionClass") ? l.viewTransitionClass : l.hasOwnProperty("view-transition-class") ? l["view-transition-class"] : null : null, t.viewTransitionClass = e == null || typeof e == "boolean" ? "" : ("" + e).trim(), t.display === "inline-block" && (l == null ? t.display = t.margin = "" : (e = l.display, t.display = e == null || typeof e == "boolean" ? "" : e, e = l.margin, e != null ? t.margin = e : (e = l.hasOwnProperty("marginTop") ? l.marginTop : l["margin-top"], t.marginTop = e == null || typeof e == "boolean" ? "" : e, l = l.hasOwnProperty("marginBottom") ? l.marginBottom : l["margin-bottom"], t.marginBottom = l == null || typeof l == "boolean" ? "" : l)));
  }
  function yg(t, l, e) {
    return e = e.ownerDocument.defaultView, {
      rect: t,
      abs: l.position === "absolute" || l.position === "fixed",
      clip: l.clipPath !== "none" || l.overflow !== "visible" || l.filter !== "none" || l.mask !== "none" || l.mask !== "none" || l.borderRadius !== "0px",
      view: 0 <= t.bottom && 0 <= t.right && t.top <= e.innerHeight && t.left <= e.innerWidth
    };
  }
  function Yo(t) {
    var l = t.getBoundingClientRect(), e = getComputedStyle(t);
    return yg(l, e, t);
  }
  function gg(t) {
    return t.documentElement.clientHeight;
  }
  function bg(t) {
    this.addEventListener("load", t), this.addEventListener("error", t);
  }
  function pg(t, l, e, n, a, u, c, o, d) {
    var b = l.nodeType === 9 ? l : l.ownerDocument;
    try {
      var z = b.startViewTransition({
        update: function() {
          var y = b.defaultView, E = y.navigation && y.navigation.transition, w = b.fonts.status;
          n();
          var K = [];
          if (w === "loaded" && (gg(b), b.fonts.status === "loading" && K.push(b.fonts.ready)), w = K.length, t !== null)
            for (var ft = t.suspenseyImages, g = 0, m = 0; m < ft.length; m++) {
              var S = ft[m];
              if (!S.complete) {
                var A = S.getBoundingClientRect();
                if (0 < A.bottom && 0 < A.right && A.top < y.innerHeight && A.left < y.innerWidth) {
                  if (g += w0(S), g > Ii) {
                    K.length = w;
                    break;
                  }
                  S = new Promise(
                    bg.bind(S)
                  ), K.push(S);
                }
              }
            }
          if (0 < K.length)
            return y = Promise.race([
              Promise.all(K),
              new Promise(function(G) {
                return setTimeout(G, 500);
              })
            ]).then(a, a), (E ? Promise.allSettled([E.finished, y]) : y).then(u, u);
          if (a(), E)
            return E.finished.then(
              u,
              u
            );
          u();
        },
        types: e
      });
      b.__reactViewTransition = z;
      var _ = [];
      return z.ready.then(
        function() {
          for (var y = b.documentElement.getAnimations({
            subtree: !0
          }), E = 0; E < y.length; E++) {
            var w = y[E], K = w.effect, ft = K.pseudoElement;
            if (ft != null && ft.startsWith("::view-transition")) {
              _.push(w), w = K.getKeyframes();
              for (var g = ft = void 0, m = !0, S = 0; S < w.length; S++) {
                var A = w[S], G = A.width;
                if (ft === void 0) ft = G;
                else if (ft !== G) {
                  m = !1;
                  break;
                }
                if (G = A.height, g === void 0) g = G;
                else if (g !== G) {
                  m = !1;
                  break;
                }
                delete A.width, delete A.height, A.transform === "none" && delete A.transform;
              }
              m && ft !== void 0 && g !== void 0 && (K.setKeyframes(w), m = getComputedStyle(
                K.target,
                K.pseudoElement
              ), m.width !== ft || m.height !== g) && (m = w[0], m.width = ft, m.height = g, m = w[w.length - 1], m.width = ft, m.height = g, K.setKeyframes(w));
            }
          }
          c();
        },
        function(y) {
          b.__reactViewTransition === z && (b.__reactViewTransition = null);
          try {
            typeof y == "object" && y !== null && y.name === "InvalidStateError" && (y.message === "View transition was skipped because document visibility state is hidden." || y.message === "Skipping view transition because document visibility state has become hidden." || y.message === "Skipping view transition because viewport size changed." || y.message === "Transition was aborted because of invalid state") && (y = null), y !== null && d(y);
          } finally {
            n(), a(), c();
          }
        }
      ), z.finished.finally(function() {
        for (var y = 0; y < _.length; y++)
          _[y].cancel();
        b.__reactViewTransition === z && (b.__reactViewTransition = null), o();
      }), z;
    } catch {
      return n(), a(), c(), null;
    }
  }
  function Dn(t, l) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + t + "(" + l + ")";
  }
  Dn.prototype.animate = function(t, l) {
    return l = typeof l == "number" ? { duration: l } : k({}, l), l.pseudoElement = this._selector, this._scope.animate(t, l);
  }, Dn.prototype.getAnimations = function() {
    for (var t = this._scope, l = this._selector, e = t.getAnimations({ subtree: !0 }), n = [], a = 0; a < e.length; a++) {
      var u = e[a].effect;
      u !== null && u.target === t && u.pseudoElement === l && n.push(e[a]);
    }
    return n;
  }, Dn.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function y0(t) {
    return {
      name: t,
      group: new Dn("group", t),
      imagePair: new Dn("image-pair", t),
      old: new Dn("old", t),
      new: new Dn("new", t)
    };
  }
  function jl(t) {
    this._fragmentFiber = t, this._observers = this._eventListeners = null;
  }
  jl.prototype.addEventListener = function(t, l, e) {
    var n = null, a = null;
    if (!(e != null && typeof e != "boolean" && (n = e.signal || null, n !== null && n.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var u = this._eventListeners;
      if (b0(u, t, l, e) === -1) {
        var c = this, o = l;
        e != null && typeof e != "boolean" && e.once === !0 && (o = function(d) {
          c.removeEventListener(
            t,
            l,
            e
          ), typeof l == "function" ? l.call(this, d) : l.handleEvent(d);
        }), n !== null && (a = c.removeEventListener.bind(
          c,
          t,
          l,
          e
        ), n.addEventListener("abort", a, { once: !0 }), a = n.removeEventListener.bind(n, "abort", a)), n = ba(e), u.push({
          type: t,
          listener: l,
          optionsOrUseCapture: e,
          attachedListener: o,
          cleanup: a
        }), p(
          this._fragmentFiber.child,
          !1,
          Sg,
          t,
          o,
          n
        );
      }
      this._eventListeners = u;
    }
  };
  function Sg(t, l, e, n) {
    return W(t).addEventListener(
      l,
      e,
      n
    ), !1;
  }
  jl.prototype.removeEventListener = function(t, l, e) {
    var n = this._eventListeners;
    if (n !== null && (l = b0(
      n,
      t,
      l,
      e
    ), l !== -1)) {
      var a = n[l];
      e = a.attachedListener;
      var u = a.cleanup;
      a = ba(a.optionsOrUseCapture), p(
        this._fragmentFiber.child,
        !1,
        Tg,
        t,
        e,
        a
      ), n.splice(l, 1), u !== null && u();
    }
  };
  function Tg(t, l, e, n) {
    return W(t).removeEventListener(
      l,
      e,
      n
    ), !1;
  }
  function ba(t) {
    return t != null && typeof t != "boolean" && (t.once === !0 || t.signal instanceof AbortSignal) ? { capture: t.capture, passive: t.passive } : t;
  }
  function g0(t) {
    return t == null ? "c=0" : typeof t == "boolean" ? "c=" + (t ? "1" : "0") : "c=" + (t.capture ? "1" : "0");
  }
  function b0(t, l, e, n) {
    if (t.length === 0) return -1;
    n = g0(n);
    for (var a = 0; a < t.length; a++) {
      var u = t[a];
      if (u.type === l && u.listener === e && g0(u.optionsOrUseCapture) === n)
        return a;
    }
    return -1;
  }
  jl.prototype.dispatchEvent = function(t) {
    var l = U(
      this._fragmentFiber
    );
    if (l === null) return !0;
    l = W(l);
    var e = this._eventListeners;
    if (e !== null && 0 < e.length || !t.bubbles) {
      var n = l.nodeType === 9 ? l.createComment("") : document.createTextNode("");
      if (e)
        for (var a = 0; a < e.length; a++) {
          var u = e[a];
          n.addEventListener(
            u.type,
            u.attachedListener,
            ba(u.optionsOrUseCapture)
          );
        }
      if (l.appendChild(n), t = n.dispatchEvent(t), e)
        for (a = 0; a < e.length; a++)
          u = e[a], n.removeEventListener(
            u.type,
            u.attachedListener,
            ba(u.optionsOrUseCapture)
          );
      return l.removeChild(n), t;
    }
    return l.dispatchEvent(t);
  }, jl.prototype.focus = function(t) {
    p(
      this._fragmentFiber.child,
      !0,
      p0,
      t,
      void 0,
      void 0
    );
  };
  function p0(t, l) {
    return t.tag === 6 ? !1 : (t = W(t), Ug(t, l));
  }
  jl.prototype.focusLast = function(t) {
    var l = [];
    p(
      this._fragmentFiber.child,
      !0,
      Go,
      l,
      void 0,
      void 0
    );
    for (var e = l.length - 1; 0 <= e && !p0(l[e], t); e--) ;
  };
  function Go(t, l) {
    return l.push(t), !1;
  }
  jl.prototype.blur = function() {
    var t = U(
      this._fragmentFiber
    );
    t !== null && (t = W(t), t = bu(t).activeElement, t !== null && p(
      this._fragmentFiber.child,
      !1,
      Eg,
      t,
      void 0,
      void 0
    ));
  };
  function Eg(t, l) {
    return t.tag === 6 ? !1 : (t = W(t), t === l || t.contains(l) ? (l.blur(), !0) : !1);
  }
  jl.prototype.observeUsing = function(t) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(t), p(
      this._fragmentFiber.child,
      !1,
      zg,
      t,
      void 0,
      void 0
    );
  };
  function zg(t, l) {
    return t.tag === 6 || (t = W(t), l.observe(t)), !1;
  }
  jl.prototype.unobserveUsing = function(t) {
    var l = this._observers;
    if (l !== null && l.has(t)) {
      l.delete(t), p(
        this._fragmentFiber.child,
        !1,
        Ag,
        t,
        void 0,
        void 0
      );
      for (var e = l = 0; e < Fl.length; e++) {
        var n = Fl[e];
        n.fragmentInstance === this && n.observer === t ? t.unobserve(n.instance) : Fl[l++] = n;
      }
      Fl.length = l;
    }
  };
  function Ag(t, l) {
    return t.tag === 6 || (t = W(t), l.unobserve(t)), !1;
  }
  var Fl = [], Lo = !1;
  function Og(t, l, e) {
    Fl.push({
      fragmentInstance: t,
      observer: l,
      instance: e
    }), Lo || (Lo = !0, Hg(function() {
      Lo = !1;
      var n = Fl;
      Fl = [];
      for (var a = 0; a < n.length; a++) {
        var u = n[a];
        u.observer.unobserve(u.instance);
      }
    }));
  }
  jl.prototype.getClientRects = function() {
    var t = [];
    return p(
      this._fragmentFiber.child,
      !1,
      _g,
      t,
      void 0,
      void 0
    ), t;
  };
  function _g(t, l) {
    if (t.tag === 6) {
      t = t.stateNode;
      var e = t.ownerDocument.createRange();
      e.selectNodeContents(t), l.push.apply(l, e.getClientRects());
    } else
      t = W(t), l.push.apply(l, t.getClientRects());
    return !1;
  }
  jl.prototype.getRootNode = function(t) {
    var l = U(
      this._fragmentFiber
    );
    return l === null ? this : W(l).getRootNode(t);
  }, jl.prototype.compareDocumentPosition = function(t) {
    var l = U(
      this._fragmentFiber
    );
    if (l === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var e = [];
    p(
      this._fragmentFiber.child,
      !1,
      Go,
      e,
      void 0,
      void 0
    );
    var n = W(l);
    if (e.length === 0) {
      if (e = n, J(this._fragmentFiber)) {
        t: {
          for (l = this._fragmentFiber.return; l !== null; ) {
            if (l.tag === 4) {
              l = l.stateNode.containerInfo;
              break t;
            }
            if (l.tag === 3 || l.tag === 5 || l.tag === 27)
              break;
            l = l.return;
          }
          l = null;
        }
        l != null && (e = l);
      }
      l = this._fragmentFiber;
      var a = n = e.compareDocumentPosition(t);
      return e === t ? a = Node.DOCUMENT_POSITION_CONTAINS : n & Node.DOCUMENT_POSITION_CONTAINED_BY && (e = nt(l)[1], e === null ? a = Node.DOCUMENT_POSITION_PRECEDING : (t = W(e).compareDocumentPosition(
        t
      ), a = t === 0 || t & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), a |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    l = W(e[0]), a = W(e[e.length - 1]);
    var u = J(this._fragmentFiber) ? l.parentElement : n;
    if (u == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    n = u.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_CONTAINED_BY, u = u.compareDocumentPosition(a) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var c = l.compareDocumentPosition(t), o = a.compareDocumentPosition(t), d = c & Node.DOCUMENT_POSITION_CONTAINED_BY || o & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return o = n && u && c & Node.DOCUMENT_POSITION_FOLLOWING && o & Node.DOCUMENT_POSITION_PRECEDING, l = n && l === t || u && a === t || d || o ? Node.DOCUMENT_POSITION_CONTAINED_BY : !n && l === t || !u && a === t ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : c, l & Node.DOCUMENT_POSITION_DISCONNECTED || l & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || Ng(
      l,
      this._fragmentFiber,
      e[0],
      e[e.length - 1],
      t
    ) ? l : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function Ng(t, l, e, n, a) {
    var u = rn(a);
    if (t & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (e = !!u)
        t: {
          for (; u !== null; ) {
            if (u.tag === 7 && (u === l || u.alternate === l)) {
              e = !0;
              break t;
            }
            u = u.return;
          }
          e = !1;
        }
      return e;
    }
    if (t & Node.DOCUMENT_POSITION_CONTAINS) {
      if (u === null)
        return u = a.ownerDocument, a === u || a === u.documentElement || a === u.body;
      t: {
        for (u = l, l = U(l); u !== null; ) {
          if (!(u.tag !== 5 && u.tag !== 3 && u.tag !== 27 || u !== l && u.alternate !== l)) {
            u = !0;
            break t;
          }
          u = u.return;
        }
        u = !1;
      }
      return u;
    }
    return t & Node.DOCUMENT_POSITION_PRECEDING ? ((l = !!u) && !(l = u === e) && (l = Et(
      e,
      u,
      gt
    ), l === null ? l = !1 : (p(
      l,
      !0,
      Gt,
      u,
      e
    ), u = it, it = null, l = u !== null)), l) : t & Node.DOCUMENT_POSITION_FOLLOWING ? ((l = !!u) && !(l = u === n) && (l = Et(
      n,
      u,
      gt
    ), l === null ? l = !1 : (p(
      l,
      !0,
      L,
      u,
      n
    ), u = it, ot = it = null, l = u !== null)), l) : !1;
  }
  function S0(t, l) {
    var e = t.ownerDocument.createRange();
    e.selectNodeContents(t), t = e.getBoundingClientRect(), window.scrollTo(
      window.scrollX + t.left,
      l ? window.scrollY + t.top : window.scrollY + t.bottom - window.innerHeight
    );
  }
  jl.prototype.scrollIntoView = function(t) {
    if (typeof t == "object") throw Error(r(566));
    var l = [];
    p(
      this._fragmentFiber.child,
      !1,
      Go,
      l,
      void 0,
      void 0
    );
    var e = t !== !1;
    if (l.length === 0) {
      var n = nt(
        this._fragmentFiber
      );
      if (n = e ? n[1] || n[0] || U(this._fragmentFiber) : n[0] || n[1], n === null) return;
      if (n.tag === 6) {
        t = W(n), S0(t, e);
        return;
      }
      if (n = W(n), n.nodeType !== 9) {
        if (n.nodeType === 11) {
          e = "host" in n ? n.host : null, e !== null && e.scrollIntoView(t);
          return;
        }
        n.scrollIntoView(t);
      }
    }
    for (n = e ? l.length - 1 : 0; n !== (e ? -1 : l.length); ) {
      var a = l[n];
      a.tag === 6 ? (a = W(a), S0(a, e)) : W(a).scrollIntoView(t), n += e ? -1 : 1;
    }
  };
  function Cg(t, l) {
    return t = W(t), T0(t, l), !1;
  }
  function T0(t, l) {
    t.reactFragments == null && (t.reactFragments = /* @__PURE__ */ new Set()), t.reactFragments.add(l);
  }
  function E0(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var n = 0; n < e.length; n++) {
        var a = e[n];
        t.addEventListener(
          a.type,
          a.attachedListener,
          ba(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(u) {
      for (var c = 0, o = 0; o < Fl.length; o++) {
        var d = Fl[o];
        (d.fragmentInstance !== l || d.observer !== u || d.instance !== t) && (Fl[c++] = d);
      }
      Fl.length = c, u.observe(t);
    }), T0(t, l));
  }
  function xg(t, l) {
    var e = l._eventListeners;
    if (e !== null)
      for (var n = 0; n < e.length; n++) {
        var a = e[n];
        t.removeEventListener(
          a.type,
          a.attachedListener,
          ba(a.optionsOrUseCapture)
        );
      }
    t.nodeType !== 3 && (e = l._observers, e !== null && e.forEach(function(u) {
      typeof u.rootMargin == "string" ? Og(
        l,
        u,
        t
      ) : u.unobserve(t);
    }), t.reactFragments != null && t.reactFragments.delete(l));
  }
  function Vo(t) {
    var l = t.firstChild;
    for (l && l.nodeType === 10 && (l = l.nextSibling); l; ) {
      var e = l;
      switch (l = l.nextSibling, e.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Vo(e), Gu(e);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (e.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(e);
    }
  }
  function Mg(t, l, e, n) {
    for (; t.nodeType === 1; ) {
      var a = e;
      if (t.nodeName.toLowerCase() !== l.toLowerCase()) {
        if (!n && (t.nodeName !== "INPUT" || t.type !== "hidden"))
          break;
      } else if (n) {
        if (!t[wa])
          switch (l) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence"))
                break;
              if (u !== a.rel || t.getAttribute("href") !== (a.href == null || a.href === "" ? null : a.href) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin) || t.getAttribute("title") !== (a.title == null ? null : a.title))
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (u = t.getAttribute("src"), (u !== (a.src == null ? null : a.src) || t.getAttribute("type") !== (a.type == null ? null : a.type) || t.getAttribute("crossorigin") !== (a.crossOrigin == null ? null : a.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                break;
              return t;
            default:
              return t;
          }
      } else if (l === "input" && t.type === "hidden") {
        var u = a.name == null ? null : "" + a.name;
        if (a.type === "hidden" && t.getAttribute("name") === u)
          return t;
      } else return t;
      if (t = Xl(t.nextSibling), t === null) break;
    }
    return null;
  }
  function Dg(t, l, e) {
    if (l === "") return null;
    for (; t.nodeType !== 3; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Xl(t.nextSibling), t === null)) return null;
    return t;
  }
  function z0(t, l) {
    for (; t.nodeType !== 8; )
      if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !l || (t = Xl(t.nextSibling), t === null)) return null;
    return t;
  }
  function Xo(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Qo(t) {
    return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading";
  }
  function Rg(t, l) {
    var e = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = l;
    else if (t.data !== "$?" || e.readyState !== "loading")
      l();
    else {
      var n = function() {
        l(), e.removeEventListener("DOMContentLoaded", n);
      };
      e.addEventListener("DOMContentLoaded", n), t._reactRetry = n;
    }
  }
  function Xl(t) {
    for (; t != null; t = t.nextSibling) {
      var l = t.nodeType;
      if (l === 1 || l === 3) break;
      if (l === 8) {
        if (l = t.data, l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&" || l === "F!" || l === "F")
          break;
        if (l === "/$" || l === "/&") return null;
      }
    }
    return t;
  }
  var Zo = null;
  function A0(t) {
    t = t.nextSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "/$" || e === "/&") {
          if (l === 0)
            return Xl(t.nextSibling);
          l--;
        } else
          e !== "$" && e !== "$!" && e !== "$?" && e !== "$~" && e !== "&" || l++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function O0(t) {
    t = t.previousSibling;
    for (var l = 0; t; ) {
      if (t.nodeType === 8) {
        var e = t.data;
        if (e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&") {
          if (l === 0) return t;
          l--;
        } else e !== "/$" && e !== "/&" || l++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Ug(t, l) {
    function e() {
      n = !0;
    }
    if (t.ownerDocument.activeElement === t) return !0;
    var n = !1;
    try {
      t.ownerDocument.addEventListener("focus", e, !0), (t.focus || HTMLElement.prototype.focus).call(t, l);
    } finally {
      t.ownerDocument.removeEventListener("focus", e, !0);
    }
    return n;
  }
  function Hg(t) {
    s0(function() {
      s0(function(l) {
        return t(l);
      });
    });
  }
  function _0(t, l, e) {
    switch (l = bu(e), t) {
      case "html":
        if (t = l.documentElement, !t) throw Error(r(452));
        return t;
      case "head":
        if (t = l.head, !t) throw Error(r(453));
        return t;
      case "body":
        if (t = l.body, !t) throw Error(r(454));
        return t;
      default:
        throw Error(r(451));
    }
  }
  function N0(t, l, e) {
    for (var n in e) {
      var a = e[n];
      e.hasOwnProperty(n) && a != null && Ct(t, l, n, null, og, a);
    }
    e.dangerouslySetInnerHTML != null && (t.textContent = ""), t.onclick === Pl && (t.onclick = null), Gu(t);
  }
  function Ko(t) {
    for (var l = t.attributes; l.length; )
      t.removeAttributeNode(l[0]);
    Gu(t);
  }
  var Ql = /* @__PURE__ */ new Map(), C0 = /* @__PURE__ */ new Set();
  function pu(t) {
    if (typeof t.getRootNode == "function") {
      var l = t.getRootNode();
      if (l.nodeType === 9 || l.nodeType === 11) return l;
    }
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  var Oe = lt.d;
  lt.d = {
    f: jg,
    r: wg,
    D: Bg,
    C: qg,
    L: Yg,
    m: Gg,
    X: Vg,
    S: Lg,
    M: Xg
  };
  function jg() {
    var t = Oe.f(), l = Xi();
    return t || l;
  }
  function wg(t) {
    var l = Bn(t);
    l !== null && l.tag === 5 && l.type === "form" ? Md(l) : Oe.r(t);
  }
  var pa = typeof document > "u" ? null : document;
  function x0(t, l, e) {
    var n = pa;
    if (n && typeof l == "string" && l) {
      var a = wl(l);
      a = 'link[rel="' + t + '"][href="' + a + '"]', typeof e == "string" && (a += '[crossorigin="' + e + '"]'), C0.has(a) || (C0.add(a), t = { rel: t, crossOrigin: e, href: l }, n.querySelector(a) === null && (l = n.createElement("link"), rl(l, "link", t), Pt(l), n.head.appendChild(l)));
    }
  }
  function Bg(t) {
    Oe.D(t), x0("dns-prefetch", t, null);
  }
  function qg(t, l) {
    Oe.C(t, l), x0("preconnect", t, l);
  }
  function Yg(t, l, e) {
    Oe.L(t, l, e);
    var n = pa;
    if (n && t && l) {
      var a = 'link[rel="preload"][as="' + wl(l) + '"]';
      l === "image" && e && e.imageSrcSet ? (a += '[imagesrcset="' + wl(
        e.imageSrcSet
      ) + '"]', typeof e.imageSizes == "string" && (a += '[imagesizes="' + wl(
        e.imageSizes
      ) + '"]')) : a += '[href="' + wl(t) + '"]';
      var u = a;
      switch (l) {
        case "style":
          u = Sa(t);
          break;
        case "script":
          u = Ta(t);
      }
      if (!(Ql.has(u) || (t = k(
        {
          rel: "preload",
          href: l === "image" && e && e.imageSrcSet ? void 0 : t,
          as: l
        },
        e
      ), Ql.set(u, t), n.querySelector(a) !== null || l === "style" && n.querySelector(Su(u)) || l === "script" && n.querySelector(Tu(u))))) {
        var c = n.createElement("link");
        rl(c, "link", t), l === "style" && (c[Yu] = !0, c.onload = c.onerror = function() {
          Vr(c);
        }), Pt(c), n.head.appendChild(c);
      }
    }
  }
  function Gg(t, l) {
    Oe.m(t, l);
    var e = pa;
    if (e && t) {
      var n = l && typeof l.as == "string" ? l.as : "script", a = 'link[rel="modulepreload"][as="' + wl(n) + '"][href="' + wl(t) + '"]', u = a;
      switch (n) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          u = Ta(t);
      }
      if (!Ql.has(u) && (t = k({ rel: "modulepreload", href: t }, l), Ql.set(u, t), e.querySelector(a) === null)) {
        switch (n) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (e.querySelector(Tu(u)))
              return;
        }
        n = e.createElement("link"), rl(n, "link", t), Pt(n), e.head.appendChild(n);
      }
    }
  }
  function Lg(t, l, e) {
    Oe.S(t, l, e);
    var n = pa;
    if (n && t) {
      var a = qn(n).hoistableStyles, u = Sa(t);
      l = l || "default";
      var c = a.get(u);
      if (!c) {
        var o = { loading: 0, preload: null };
        if (c = n.querySelector(
          Su(u)
        ))
          o.loading = 5;
        else {
          t = k(
            { rel: "stylesheet", href: t, "data-precedence": l },
            e
          ), (e = Ql.get(u)) && Jo(t, e);
          var d = c = n.createElement("link");
          Pt(d), rl(d, "link", t), d._p = new Promise(function(b, z) {
            d.onload = b, d.onerror = z;
          }), d.addEventListener("load", function() {
            o.loading |= 1;
          }), d.addEventListener("error", function() {
            o.loading |= 2;
          }), o.loading |= 4, Fi(c, l, n);
        }
        c = {
          type: "stylesheet",
          instance: c,
          count: 1,
          state: o
        }, a.set(u, c);
      }
    }
  }
  function Vg(t, l) {
    Oe.X(t, l);
    var e = pa;
    if (e && t) {
      var n = qn(e).hoistableScripts, a = Ta(t), u = n.get(a);
      u || (u = e.querySelector(Tu(a)), u || (t = k({ src: t, async: !0 }, l), (l = Ql.get(a)) && ko(t, l), u = e.createElement("script"), Pt(u), rl(u, "link", t), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(a, u));
    }
  }
  function Xg(t, l) {
    Oe.M(t, l);
    var e = pa;
    if (e && t) {
      var n = qn(e).hoistableScripts, a = Ta(t), u = n.get(a);
      u || (u = e.querySelector(Tu(a)), u || (t = k({ src: t, async: !0, type: "module" }, l), (l = Ql.get(a)) && ko(t, l), u = e.createElement("script"), Pt(u), rl(u, "link", t), e.head.appendChild(u)), u = {
        type: "script",
        instance: u,
        count: 1,
        state: null
      }, n.set(a, u));
    }
  }
  function M0(t, l, e, n) {
    var a = (a = De.current) ? pu(a) : null;
    if (!a) throw Error(r(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof e.precedence == "string" && typeof e.href == "string" ? (e = Sa(e.href), l = qn(
          a
        ).hoistableStyles, n = l.get(e), n || (n = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, n)), n) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (e.rel === "stylesheet" && typeof e.href == "string" && typeof e.precedence == "string") {
          t = Sa(e.href);
          var u = qn(
            a
          ).hoistableStyles, c = u.get(t);
          if (c || (a = a.ownerDocument || a, c = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, u.set(t, c), (u = a.querySelector(
            Su(t)
          )) ? u._p || (c.instance = u, c.state.loading = 5) : (u = Ql.get(t), u || (u = {
            rel: "preload",
            as: "style",
            href: e.href,
            crossOrigin: e.crossOrigin,
            integrity: e.integrity,
            media: e.media,
            hrefLang: e.hrefLang,
            referrerPolicy: e.referrerPolicy
          }, Ql.set(t, u)), Qg(
            a,
            t,
            u,
            c.state
          ))), l && n === null)
            throw Error(r(528, ""));
          return c;
        }
        if (l && n !== null)
          throw Error(r(529, ""));
        return null;
      case "script":
        return l = e.async, e = e.src, typeof e == "string" && l && typeof l != "function" && typeof l != "symbol" ? (e = Ta(e), l = qn(
          a
        ).hoistableScripts, n = l.get(e), n || (n = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, l.set(e, n)), n) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(r(444, t));
    }
  }
  function Sa(t) {
    return 'href="' + wl(t) + '"';
  }
  function Su(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function D0(t) {
    return k({}, t, {
      "data-precedence": t.precedence,
      precedence: null
    });
  }
  function Qg(t, l, e, n) {
    if (l = t.querySelector(
      'link[rel="preload"][as="style"][' + l + "]"
    )) {
      if (l[Yu] !== !0) {
        n.loading = 1;
        return;
      }
    } else
      l = t.createElement("link"), l[Yu] = !0, l.onload = l.onerror = Vr.bind(null, l), rl(l, "link", e), Pt(l), t.head.appendChild(l);
    n.preload = l, l.addEventListener("load", function() {
      return n.loading |= 1;
    }), l.addEventListener("error", function() {
      return n.loading |= 2;
    });
  }
  function Ta(t) {
    return '[src="' + wl(t) + '"]';
  }
  function Tu(t) {
    return "script[async]" + t;
  }
  function R0(t, l, e) {
    if (l.count++, l.instance === null)
      switch (l.type) {
        case "style":
          var n = t.querySelector(
            'style[data-href~="' + wl(e.href) + '"]'
          );
          if (n)
            return l.instance = n, Pt(n), n;
          var a = k({}, e, {
            "data-href": e.href,
            "data-precedence": e.precedence,
            href: null,
            precedence: null
          });
          return n = (t.ownerDocument || t).createElement(
            "style"
          ), Pt(n), rl(n, "style", a), Fi(n, e.precedence, t), l.instance = n;
        case "stylesheet":
          a = Sa(e.href);
          var u = t.querySelector(
            Su(a)
          );
          if (u)
            return l.state.loading |= 4, l.instance = u, Pt(u), u;
          n = D0(e), (a = Ql.get(a)) && Jo(n, a), u = (t.ownerDocument || t).createElement("link"), Pt(u);
          var c = u;
          return c._p = new Promise(function(o, d) {
            c.onload = o, c.onerror = d;
          }), rl(u, "link", n), l.state.loading |= 4, Fi(u, e.precedence, t), l.instance = u;
        case "script":
          return u = Ta(e.src), (a = t.querySelector(
            Tu(u)
          )) ? (l.instance = a, Pt(a), a) : (n = e, (a = Ql.get(u)) && (n = k({}, e), ko(n, a)), t = t.ownerDocument || t, a = t.createElement("script"), Pt(a), rl(a, "link", n), t.head.appendChild(a), l.instance = a);
        case "void":
          return null;
        default:
          throw Error(r(443, l.type));
      }
    else
      l.type === "stylesheet" && (l.state.loading & 4) === 0 && (n = l.instance, l.state.loading |= 4, Fi(n, e.precedence, t));
    return l.instance;
  }
  function Fi(t, l, e) {
    for (var n = e.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), a = n.length ? n[n.length - 1] : null, u = a, c = 0; c < n.length; c++) {
      var o = n[c];
      if (o.dataset.precedence === l) u = o;
      else if (u !== a) break;
    }
    u ? u.parentNode.insertBefore(t, u.nextSibling) : (l = e.nodeType === 9 ? e.head : e, l.insertBefore(t, l.firstChild));
  }
  function Jo(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.title == null && (t.title = l.title);
  }
  function ko(t, l) {
    t.crossOrigin == null && (t.crossOrigin = l.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = l.referrerPolicy), t.integrity == null && (t.integrity = l.integrity);
  }
  var $i = null;
  function U0(t, l, e) {
    if ($i === null) {
      var n = /* @__PURE__ */ new Map(), a = $i = /* @__PURE__ */ new Map();
      a.set(e, n);
    } else
      a = $i, n = a.get(e), n || (n = /* @__PURE__ */ new Map(), a.set(e, n));
    if (n.has(t)) return n;
    for (n.set(t, null), e = e.getElementsByTagName(t), a = 0; a < e.length; a++) {
      var u = e[a];
      if (!(u[wa] || u[ul] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
        var c = u.getAttribute(l) || "";
        c = t + c;
        var o = n.get(c);
        o ? o.push(u) : n.set(c, [u]);
      }
    }
    return n;
  }
  function Wo(t, l, e) {
    t = t.ownerDocument || t, t.head.insertBefore(
      e,
      l === "title" ? t.querySelector("head > title") : null
    );
  }
  function Zg(t, l, e) {
    if (e === 1 || l.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof l.precedence != "string" || typeof l.href != "string" || l.href === "")
          break;
        return !0;
      case "link":
        if (typeof l.rel != "string" || typeof l.href != "string" || l.href === "" || l.onLoad || l.onError)
          break;
        return l.rel === "stylesheet" ? (t = l.disabled, typeof l.precedence == "string" && t == null) : !0;
      case "script":
        if (l.async && typeof l.async != "function" && typeof l.async != "symbol" && !l.onLoad && !l.onError && l.src && typeof l.src == "string")
          return !0;
    }
    return !1;
  }
  function H0(t, l) {
    return t === "img" && l.src != null && l.src !== "" && l.onLoad == null && l.loading !== "lazy";
  }
  function j0(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function w0(t) {
    return (t.width || 100) * (t.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function B0(t, l) {
    typeof l.decode == "function" && (t.imgCount++, l.complete || (t.imgBytes += w0(l), t.suspenseyImages.push(l)), t = kg.bind(t), l.decode().then(t, t));
  }
  function Kg(t, l, e, n) {
    if (e.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (e.state.loading & 4) === 0) {
      if (e.instance === null) {
        var a = Sa(n.href), u = l.querySelector(
          Su(a)
        );
        if (u) {
          l = u._p, l !== null && typeof l == "object" && typeof l.then == "function" && (t.count++, t = Eu.bind(t), l.then(t, t)), e.state.loading |= 4, e.instance = u, Pt(u);
          return;
        }
        u = l.ownerDocument || l, n = D0(n), (a = Ql.get(a)) && Jo(n, a), u = u.createElement("link"), Pt(u);
        var c = u;
        c._p = new Promise(function(o, d) {
          c.onload = o, c.onerror = d;
        }), rl(u, "link", n), e.instance = u;
      }
      t.stylesheets === null && (t.stylesheets = /* @__PURE__ */ new Map()), t.stylesheets.set(e, l), (l = e.state.preload) && (e.state.loading & 3) === 0 && (t.count++, e = Eu.bind(t), l.addEventListener("load", e), l.addEventListener("error", e));
    }
  }
  var Ii = 0;
  function Jg(t, l) {
    return t.stylesheets && t.count === 0 && tc(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(e) {
      var n = setTimeout(function() {
        if (t.stylesheets && tc(t, t.stylesheets), t.unsuspend) {
          var u = t.unsuspend;
          t.unsuspend = null, u();
        }
      }, 6e4 + l);
      0 < t.imgBytes && Ii === 0 && (Ii = 62500 * sg());
      var a = setTimeout(
        function() {
          if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && tc(t, t.stylesheets), t.unsuspend)) {
            var u = t.unsuspend;
            t.unsuspend = null, u();
          }
        },
        (t.imgBytes > Ii ? 50 : 800) + l
      );
      return t.unsuspend = e, function() {
        t.unsuspend = null, clearTimeout(n), clearTimeout(a);
      };
    } : null;
  }
  function q0(t) {
    if (t.count === 0 && (t.imgCount === 0 || !t.waitingForImages)) {
      if (t.stylesheets) tc(t, t.stylesheets);
      else if (t.unsuspend) {
        var l = t.unsuspend;
        t.unsuspend = null, l();
      }
    }
  }
  function Eu() {
    this.count--, q0(this);
  }
  function kg() {
    this.imgCount--, q0(this);
  }
  var Pi = null;
  function tc(t, l) {
    t.stylesheets = null, t.unsuspend !== null && (t.count++, Pi = /* @__PURE__ */ new Map(), l.forEach(Wg, t), Pi = null, Eu.call(t));
  }
  function Wg(t, l) {
    if (!(l.state.loading & 4)) {
      var e = Pi.get(t);
      if (e) var n = e.get(null);
      else {
        e = /* @__PURE__ */ new Map(), Pi.set(t, e);
        for (var a = t.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), u = 0; u < a.length; u++) {
          var c = a[u];
          (c.nodeName === "LINK" || c.getAttribute("media") !== "not all") && (e.set(c.dataset.precedence, c), n = c);
        }
        n && e.set(null, n);
      }
      a = l.instance, c = a.getAttribute("data-precedence"), u = e.get(c) || n, u === n && e.set(null, a), e.set(c, a), this.count++, n = Eu.bind(this), a.addEventListener("load", n), a.addEventListener("error", n), u ? u.parentNode.insertBefore(a, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(a, t.firstChild)), l.state.loading |= 4;
    }
  }
  var Ea = {
    $$typeof: bt,
    Provider: null,
    Consumer: null,
    _currentValue: Al,
    _currentValue2: Al,
    _threadCount: 0
  };
  function Fg(t, l, e, n, a, u, c, o, d) {
    this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Nc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Nc(0), this.hiddenUpdates = Nc(null), this.identifierPrefix = n, this.onUncaughtError = a, this.onCaughtError = u, this.onRecoverableError = c, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = d, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Y0(t, l, e, n, a, u, c, o, d, b, z, _) {
    return t = new Fg(
      t,
      l,
      e,
      c,
      d,
      b,
      z,
      _,
      o
    ), l = 1, u === !0 && (l |= 24), u = pl(3, null, null, l), t.current = u, u.stateNode = t, l = of(), l.refCount++, t.pooledCache = l, l.refCount++, u.memoizedState = {
      element: n,
      isDehydrated: e,
      cache: l
    }, mf(u), t;
  }
  function G0(t) {
    return t ? (t = kn, t) : kn;
  }
  function L0(t, l, e, n, a, u) {
    a = G0(a), n.context === null ? n.context = a : n.pendingContext = a, n = Ve(l), n.payload = { element: e }, u = u === void 0 ? null : u, u !== null && (n.callback = u), e = Xe(t, n, l), e !== null && (zl(e, t, l), Pa(e, t, l));
  }
  function V0(t, l) {
    if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
      var e = t.retryLane;
      t.retryLane = e !== 0 && e < l ? e : l;
    }
  }
  function Fo(t, l) {
    V0(t, l), (t = t.alternate) && V0(t, l);
  }
  function X0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = hn(t, 67108864);
      l !== null && zl(l, t, 67108864), Fo(t, 67108864);
    }
  }
  function Q0(t) {
    if (t.tag === 13 || t.tag === 31) {
      var l = Hl();
      l = Cc(l);
      var e = hn(t, l);
      e !== null && zl(e, t, l), Fo(t, l);
    }
  }
  var za = !0;
  function $g(t, l, e, n) {
    var a = Z.T;
    Z.T = null;
    var u = lt.p;
    try {
      lt.p = 2, $o(t, l, e, n);
    } finally {
      lt.p = u, Z.T = a;
    }
  }
  function Ig(t, l, e, n) {
    var a = Z.T;
    Z.T = null;
    var u = lt.p;
    try {
      lt.p = 8, $o(t, l, e, n);
    } finally {
      lt.p = u, Z.T = a;
    }
  }
  function $o(t, l, e, n) {
    if (za) {
      var a = Io(n);
      if (a === null)
        Ro(
          t,
          l,
          n,
          lc,
          e
        ), K0(t, n);
      else if (tb(
        a,
        t,
        l,
        e,
        n
      ))
        n.stopPropagation();
      else if (K0(t, n), l & 4 && -1 < Pg.indexOf(t)) {
        for (; a !== null; ) {
          var u = Bn(a);
          if (u !== null)
            switch (u.tag) {
              case 3:
                if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                  var c = on(u.pendingLanes);
                  if (c !== 0) {
                    var o = u;
                    for (o.pendingLanes |= 2, o.entangledLanes |= 2; c; ) {
                      var d = 1 << 31 - Nl(c);
                      o.entanglements[1] |= d, c &= ~d;
                    }
                    oe(u), (At & 6) === 0 && (Gi = Ol() + 500, vu(0));
                  }
                }
                break;
              case 31:
              case 13:
                o = hn(u, 2), o !== null && zl(o, u, 2), Xi(), Fo(u, 2);
            }
          if (u = Io(n), u === null && Ro(
            t,
            l,
            n,
            lc,
            e
          ), u === a) break;
          a = u;
        }
        a !== null && n.stopPropagation();
      } else
        Ro(
          t,
          l,
          n,
          null,
          e
        );
    }
  }
  function Io(t) {
    return t = jc(t), Po(t);
  }
  var lc = null;
  function Po(t) {
    if (lc = null, t = rn(t), t !== null) {
      var l = T(t);
      if (l === null) t = null;
      else {
        var e = l.tag;
        if (e === 13) {
          if (t = O(l), t !== null) return t;
          t = null;
        } else if (e === 31) {
          if (t = x(l), t !== null) return t;
          t = null;
        } else if (e === 3) {
          if (l.stateNode.current.memoizedState.isDehydrated)
            return l.tag === 3 ? l.stateNode.containerInfo : null;
          t = null;
        } else l !== t && (t = null);
      }
    }
    return lc = t, null;
  }
  function Z0(t) {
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
        switch (sv()) {
          case Mr:
            return 2;
          case Dr:
            return 8;
          case Hu:
          case dv:
            return 32;
          case Rr:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var tr = !1, ln = null, en = null, nn = null, zu = /* @__PURE__ */ new Map(), Au = /* @__PURE__ */ new Map(), an = [], Pg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function K0(t, l) {
    switch (t) {
      case "focusin":
      case "focusout":
        ln = null;
        break;
      case "dragenter":
      case "dragleave":
        en = null;
        break;
      case "mouseover":
      case "mouseout":
        nn = null;
        break;
      case "pointerover":
      case "pointerout":
        zu.delete(l.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Au.delete(l.pointerId);
    }
  }
  function Ou(t, l, e, n, a, u) {
    return t === null || t.nativeEvent !== u ? (t = {
      blockedOn: l,
      domEventName: e,
      eventSystemFlags: n,
      nativeEvent: u,
      targetContainers: [a]
    }, l !== null && (l = Bn(l), l !== null && X0(l)), t) : (t.eventSystemFlags |= n, l = t.targetContainers, a !== null && l.indexOf(a) === -1 && l.push(a), t);
  }
  function tb(t, l, e, n, a) {
    switch (l) {
      case "focusin":
        return ln = Ou(
          ln,
          t,
          l,
          e,
          n,
          a
        ), !0;
      case "dragenter":
        return en = Ou(
          en,
          t,
          l,
          e,
          n,
          a
        ), !0;
      case "mouseover":
        return nn = Ou(
          nn,
          t,
          l,
          e,
          n,
          a
        ), !0;
      case "pointerover":
        var u = a.pointerId;
        return zu.set(
          u,
          Ou(
            zu.get(u) || null,
            t,
            l,
            e,
            n,
            a
          )
        ), !0;
      case "gotpointercapture":
        return u = a.pointerId, Au.set(
          u,
          Ou(
            Au.get(u) || null,
            t,
            l,
            e,
            n,
            a
          )
        ), !0;
    }
    return !1;
  }
  function J0(t) {
    var l = rn(t.target);
    if (l !== null) {
      var e = T(l);
      if (e !== null) {
        if (l = e.tag, l === 13) {
          if (l = O(e), l !== null) {
            t.blockedOn = l, Yr(t.priority, function() {
              Q0(e);
            });
            return;
          }
        } else if (l === 31) {
          if (l = x(e), l !== null) {
            t.blockedOn = l, Yr(t.priority, function() {
              Q0(e);
            });
            return;
          }
        } else if (l === 3 && e.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = e.tag === 3 ? e.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function ec(t) {
    if (t.blockedOn !== null) return !1;
    for (var l = t.targetContainers; 0 < l.length; ) {
      var e = Io(t.nativeEvent);
      if (e === null) {
        e = t.nativeEvent;
        var n = new e.constructor(
          e.type,
          e
        );
        Hc = n, e.target.dispatchEvent(n), Hc = null;
      } else
        return l = Bn(e), l !== null && X0(l), t.blockedOn = e, !1;
      l.shift();
    }
    return !0;
  }
  function k0(t, l, e) {
    ec(t) && e.delete(l);
  }
  function lb() {
    tr = !1, ln !== null && ec(ln) && (ln = null), en !== null && ec(en) && (en = null), nn !== null && ec(nn) && (nn = null), zu.forEach(k0), Au.forEach(k0);
  }
  function nc(t, l) {
    t.blockedOn === l && (t.blockedOn = null, tr || (tr = !0, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      lb
    )));
  }
  var ac = null;
  function W0(t) {
    ac !== t && (ac = t, i.unstable_scheduleCallback(
      i.unstable_NormalPriority,
      function() {
        ac === t && (ac = null);
        for (var l = 0; l < t.length; l += 3) {
          var e = t[l], n = t[l + 1], a = t[l + 2];
          if (typeof n != "function") {
            if (Po(n || e) === null)
              continue;
            break;
          }
          var u = Bn(e);
          u !== null && (t.splice(l, 3), l -= 3, Hf(
            u,
            {
              pending: !0,
              data: a,
              method: e.method,
              action: n
            },
            n,
            a
          ));
        }
      }
    ));
  }
  function Aa(t) {
    function l(d) {
      return nc(d, t);
    }
    ln !== null && nc(ln, t), en !== null && nc(en, t), nn !== null && nc(nn, t), zu.forEach(l), Au.forEach(l);
    for (var e = 0; e < an.length; e++) {
      var n = an[e];
      n.blockedOn === t && (n.blockedOn = null);
    }
    for (; 0 < an.length && (e = an[0], e.blockedOn === null); )
      J0(e), e.blockedOn === null && an.shift();
    if (e = (t.ownerDocument || t).$$reactFormReplay, e != null)
      for (n = 0; n < e.length; n += 3) {
        var a = e[n], u = e[n + 1], c = a[bl] || null;
        if (typeof u == "function")
          c || W0(e);
        else if (c) {
          var o = null;
          if (u && u.hasAttribute("formAction")) {
            if (a = u, c = u[bl] || null)
              o = c.formAction;
            else if (Po(a) !== null) continue;
          } else o = c.action;
          typeof o == "function" ? e[n + 1] = o : (e.splice(n, 3), n -= 3), W0(e);
        }
      }
  }
  function F0() {
    function t(u) {
      u.canIntercept && u.info === "react-transition" && u.intercept({
        handler: function() {
          return new Promise(function(c) {
            return a = c;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function l() {
      a !== null && (a(), a = null), n || setTimeout(e, 20);
    }
    function e() {
      if (!n && !navigation.transition) {
        var u = navigation.currentEntry;
        u && u.url != null && navigation.navigate(u.url, {
          state: u.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var n = !1, a = null;
      return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", l), navigation.addEventListener("navigateerror", l), setTimeout(e, 100), function() {
        n = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", l), navigation.removeEventListener("navigateerror", l), a !== null && (a(), a = null);
      };
    }
  }
  function lr(t) {
    this._internalRoot = t;
  }
  uc.prototype.render = lr.prototype.render = function(t) {
    var l = this._internalRoot;
    if (l === null) throw Error(r(409));
    var e = l.current, n = Hl();
    L0(e, n, t, l, null, null);
  }, uc.prototype.unmount = lr.prototype.unmount = function() {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var l = t.containerInfo;
      L0(t.current, 2, null, t, null, null), Xi(), l[wn] = null;
    }
  };
  function uc(t) {
    this._internalRoot = t;
  }
  uc.prototype.unstable_scheduleHydration = function(t) {
    if (t) {
      var l = qr();
      t = { blockedOn: null, target: t, priority: l };
      for (var e = 0; e < an.length && l !== 0 && l < an[e].priority; e++) ;
      an.splice(e, 0, t), e === 0 && J0(t);
    }
  };
  var $0 = f.version;
  if ($0 !== "19.3.1")
    throw Error(
      r(
        527,
        $0,
        "19.3.1"
      )
    );
  lt.findDOMNode = function(t) {
    var l = t._reactInternals;
    if (l === void 0)
      throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
    return t = D(l), t = t !== null ? C(t) : null, t = t === null ? null : t.stateNode, t;
  };
  var eb = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: Z,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var ic = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!ic.isDisabled && ic.supportsFiber)
      try {
        Ua = ic.inject(
          eb
        ), _l = ic;
      } catch {
      }
  }
  return Nu.createRoot = function(t, l) {
    if (!v(t)) throw Error(r(299));
    var e = !1, n = "", a = Gd, u = Ld, c = Vd;
    return l != null && (l.unstable_strictMode === !0 && (e = !0), l.identifierPrefix !== void 0 && (n = l.identifierPrefix), l.onUncaughtError !== void 0 && (a = l.onUncaughtError), l.onCaughtError !== void 0 && (u = l.onCaughtError), l.onRecoverableError !== void 0 && (c = l.onRecoverableError)), l = Y0(
      t,
      1,
      !1,
      null,
      null,
      e,
      n,
      null,
      a,
      u,
      c,
      F0
    ), t[wn] = l.current, Do(t), new lr(l);
  }, Nu.hydrateRoot = function(t, l, e) {
    if (!v(t)) throw Error(r(299));
    var n = !1, a = "", u = Gd, c = Ld, o = Vd, d = null;
    return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (a = e.identifierPrefix), e.onUncaughtError !== void 0 && (u = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (o = e.onRecoverableError), e.formState !== void 0 && (d = e.formState)), l = Y0(
      t,
      1,
      !0,
      l,
      e ?? null,
      n,
      a,
      d,
      u,
      c,
      o,
      F0
    ), l.context = G0(null), e = l.current, n = Hl(), n = Cc(n), a = Ve(n), a.callback = null, Xe(e, a, n), e = n, l.current.lanes = e, ja(l, e), oe(l), t[wn] = l.current, Do(t), new uc(l);
  }, Nu.version = "19.3.1", Nu;
}
var ch;
function vb() {
  if (ch) return ar.exports;
  ch = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (f) {
        console.error(f);
      }
  }
  return i(), ar.exports = hb(), ar.exports;
}
var yb = vb();
const gb = (i) => (i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? []).join("-").toLowerCase();
function bb(i, f, s = []) {
  if (f == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: gb(i),
    size: 24,
    node: f,
    ...s.length > 0 ? { aliases: s } : {}
  };
}
const pb = (i) => {
  let f = "", s = !1;
  for (const r of i) {
    if (r === "-" || r === "_" || r <= " ") {
      s = f.length > 0;
      continue;
    }
    f.length === 0 ? f += r.toLowerCase() : f += s ? r.toUpperCase() : r, s = !1;
  }
  return f;
}, Sb = (i) => {
  const f = pb(i);
  return f.charAt(0).toUpperCase() + f.slice(1);
}, yr = (...i) => {
  const f = /* @__PURE__ */ new Set();
  for (const s of i)
    if (typeof s == "string")
      for (const r of s.split(/\s+/))
        r && f.add(r);
  return [...f].join(" ");
}, Oa = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round"
};
function fr(i) {
  return i != null;
}
function Tb(i, f = {}) {
  const s = f.attributeNames ?? {}, r = (U) => s[U] ?? U, v = i.size ?? i.width ?? Oa.width, T = i.size ?? i.height ?? Oa.height, O = i.aliases?.filter((U) => typeof U == "string" && U.trim() !== "").map((U) => `lucide-${U}`) ?? [], x = [...i.name ? [`lucide-${i.name}`] : [], ...O], R = f.className?.split(" ").filter(Boolean) ?? [], D = f.includeDefaultClasses === !1 ? yr(...R) : yr("lucide", ...x, ...R);
  let C = f.strokeWidth ?? Oa["stroke-width"];
  if (f.absoluteStrokeWidth) {
    const U = Number(C) * Number(i.size ?? i.width ?? Oa.width) / Number(f.size ?? f.width ?? Oa.width);
    Number.isFinite(U) && (C = U);
  }
  return [
    "svg",
    {
      ...Object.entries(Oa).reduce((U, [J, nt]) => (U[r(J)] = nt, U), {}),
      ..."color" in f && f.color && {
        [r("stroke")]: f.color
      },
      ..."size" in f && fr(f.size) && {
        [r("width")]: f.size,
        [r("height")]: f.size
      },
      ..."width" in f && fr(f.width) && {
        [r("width")]: f.width
      },
      ..."height" in f && fr(f.height) && {
        [r("height")]: f.height
      },
      [r("stroke-width")]: C,
      ...D && {
        [r("class")]: D
      },
      [r("viewBox")]: `0 0 ${v} ${T}`,
      ...f.hasA11yProp === !1 ? {
        [r("aria-hidden")]: "true"
      } : {},
      ..."attributes" in f && f.attributes
    },
    i.node.map((U) => {
      const [J, nt, ut] = U, W = f.nonScalingStroke ? { [r("vector-effect")]: "non-scaling-stroke", ...nt } : nt;
      return ut ? [J, W, ut] : [J, W];
    })
  ];
}
function Eb(i, f = {}) {
  return Tb(i, {
    ...f,
    attributeNames: {
      ...f.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect"
    }
  });
}
const zb = (i) => {
  if (i == null || typeof i != "object")
    return !1;
  for (const f in i)
    if (Object.prototype.hasOwnProperty.call(i, f) && (f.startsWith("aria-") || f === "role" || f === "title") && i[f] != null)
      return !0;
  return !1;
}, Ab = F.createContext({}), Ob = () => F.useContext(Ab), _b = F.forwardRef(
  ({
    color: i,
    size: f,
    width: s,
    height: r,
    strokeWidth: v,
    absoluteStrokeWidth: T,
    nonScalingStroke: O,
    className: x = "",
    children: R,
    iconNode: D = [],
    icon: C = {
      node: D,
      aliases: [],
      size: 24
    },
    ...p
  }, U) => {
    const {
      size: J = 24,
      strokeWidth: nt = 2,
      absoluteStrokeWidth: ut = !1,
      nonScalingStroke: W = !1,
      color: it = "currentColor",
      className: ot = ""
    } = Ob() ?? {}, Gt = zb(p), [L, gt, Et = []] = Eb(C, {
      color: i ?? it,
      width: s ?? f ?? J,
      height: r ?? f ?? J,
      strokeWidth: v ?? nt,
      absoluteStrokeWidth: T ?? ut,
      nonScalingStroke: O ?? W,
      className: yr(ot, x),
      hasA11yProp: Gt,
      attributes: p
    });
    return F.createElement(
      L,
      {
        ref: U,
        ...gt
      },
      [
        ...Et.map(([k, H]) => F.createElement(k, H)),
        ...Array.isArray(R) ? R : [R]
      ]
    );
  }
);
function Da(i, f = [], s = []) {
  const r = typeof i == "string" ? bb(i, f, s) : i, v = F.forwardRef(
    ({ className: T, ...O }, x) => F.createElement(_b, {
      ref: x,
      icon: r,
      className: T,
      ...O
    })
  );
  return r.name && (v.displayName = Sb(r.name)), v;
}
const Th = {
  name: "bot",
  size: 24,
  node: [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ]
};
Th.node;
const Nb = Da(Th), Eh = {
  name: "check",
  size: 24,
  node: [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]
};
Eh.node;
const fh = Da(Eh), zh = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]
};
zh.node;
const Cb = Da(zh), Ah = {
  name: "globe",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }]
  ]
};
Ah.node;
const xb = Da(Ah), Oh = {
  name: "loader-circle",
  size: 24,
  node: [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]],
  aliases: ["loader-2"]
};
Oh.node;
const Mb = Da(Oh), _h = {
  name: "terminal",
  size: 24,
  node: [
    ["path", { d: "M12 19h8", key: "baeox8" }],
    ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }]
  ]
};
_h.node;
const Db = Da(_h);
function Nh(i) {
  var f, s, r = "";
  if (typeof i == "string" || typeof i == "number") r += i;
  else if (typeof i == "object") if (Array.isArray(i)) {
    var v = i.length;
    for (f = 0; f < v; f++) i[f] && (s = Nh(i[f])) && (r && (r += " "), r += s);
  } else for (s in i) i[s] && (r && (r += " "), r += s);
  return r;
}
function Rb() {
  for (var i, f, s = 0, r = "", v = arguments.length; s < v; s++) (i = arguments[s]) && (f = Nh(i)) && (r && (r += " "), r += f);
  return r;
}
const Ub = (i, f) => {
  const s = new Array(i.length + f.length);
  for (let r = 0; r < i.length; r++)
    s[r] = i[r];
  for (let r = 0; r < f.length; r++)
    s[i.length + r] = f[r];
  return s;
}, Hb = (i, f) => ({
  classGroupId: i,
  validator: f
}), Ch = (i = /* @__PURE__ */ new Map(), f = null, s) => ({
  nextPart: i,
  validators: f,
  classGroupId: s
}), gc = "-", oh = [], jb = "arbitrary..", wb = (i) => {
  const f = qb(i), {
    conflictingClassGroups: s,
    conflictingClassGroupModifiers: r
  } = i;
  return {
    getClassGroupId: (O) => {
      if (O.startsWith("[") && O.endsWith("]"))
        return Bb(O);
      const x = O.split(gc), R = x[0] === "" && x.length > 1 ? 1 : 0;
      return xh(x, R, f);
    },
    getConflictingClassGroupIds: (O, x) => {
      if (x) {
        const R = r[O], D = s[O];
        return R ? D ? Ub(D, R) : R : D || oh;
      }
      return s[O] || oh;
    }
  };
}, xh = (i, f, s) => {
  if (i.length - f === 0)
    return s.classGroupId;
  const v = i[f], T = s.nextPart.get(v);
  if (T) {
    const D = xh(i, f + 1, T);
    if (D) return D;
  }
  const O = s.validators;
  if (O === null)
    return;
  const x = f === 0 ? i.join(gc) : i.slice(f).join(gc), R = O.length;
  for (let D = 0; D < R; D++) {
    const C = O[D];
    if (C.validator(x))
      return C.classGroupId;
  }
}, Bb = (i) => i.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const f = i.slice(1, -1), s = f.indexOf(":"), r = f.slice(0, s);
  return r ? jb + r : void 0;
})(), qb = (i) => {
  const {
    theme: f,
    classGroups: s
  } = i;
  return Yb(s, f);
}, Yb = (i, f) => {
  const s = Ch();
  for (const r in i) {
    const v = i[r];
    Sr(v, s, r, f);
  }
  return s;
}, Sr = (i, f, s, r) => {
  const v = i.length;
  for (let T = 0; T < v; T++) {
    const O = i[T];
    Gb(O, f, s, r);
  }
}, Gb = (i, f, s, r) => {
  if (typeof i == "string") {
    Lb(i, f, s);
    return;
  }
  if (typeof i == "function") {
    Vb(i, f, s, r);
    return;
  }
  Xb(i, f, s, r);
}, Lb = (i, f, s) => {
  const r = i === "" ? f : Mh(f, i);
  r.classGroupId = s;
}, Vb = (i, f, s, r) => {
  if (Qb(i)) {
    Sr(i(r), f, s, r);
    return;
  }
  f.validators === null && (f.validators = []), f.validators.push(Hb(s, i));
}, Xb = (i, f, s, r) => {
  const v = Object.entries(i), T = v.length;
  for (let O = 0; O < T; O++) {
    const [x, R] = v[O];
    Sr(R, Mh(f, x), s, r);
  }
}, Mh = (i, f) => {
  let s = i;
  const r = f.split(gc), v = r.length;
  for (let T = 0; T < v; T++) {
    const O = r[T];
    let x = s.nextPart.get(O);
    x || (x = Ch(), s.nextPart.set(O, x)), s = x;
  }
  return s;
}, Qb = (i) => "isThemeGetter" in i && i.isThemeGetter === !0, Zb = (i) => {
  if (i < 1)
    return {
      get: () => {
      },
      set: () => {
      }
    };
  let f = 0, s = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null);
  const v = (T, O) => {
    s[T] = O, f++, f > i && (f = 0, r = s, s = /* @__PURE__ */ Object.create(null));
  };
  return {
    get(T) {
      let O = s[T];
      if (O !== void 0)
        return O;
      if ((O = r[T]) !== void 0)
        return v(T, O), O;
    },
    set(T, O) {
      T in s ? s[T] = O : v(T, O);
    }
  };
}, xu = "!", rh = ":", Kb = [], sh = (i, f, s, r, v) => ({
  modifiers: i,
  hasImportantModifier: f,
  baseClassName: s,
  maybePostfixModifierPosition: r,
  isExternal: v
}), Jb = (i) => {
  const {
    prefix: f,
    experimentalParseClassName: s
  } = i;
  let r = (v) => {
    const T = [];
    let O = 0, x = 0, R = 0, D;
    const C = v.length;
    for (let W = 0; W < C; W++) {
      const it = v[W];
      if (O === 0 && x === 0) {
        if (it === rh) {
          T.push(v.slice(R, W)), R = W + 1;
          continue;
        }
        if (it === "/") {
          D = W;
          continue;
        }
      }
      if (it === "[") O++;
      else if (it === "]") O--;
      else if (it === "(") x++;
      else if (it === ")") x--;
      else if (it === "\\") W++;
      else if (it === '"' || it === "'")
        for (; ++W < C; ) {
          const ot = v[W];
          if (ot === "\\") W++;
          else if (ot === it) break;
        }
    }
    const p = T.length === 0 ? v : v.slice(R);
    let U = p, J = !1;
    p.endsWith(xu) ? (U = p.slice(0, -1), J = !0) : (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      p.startsWith(xu) && (U = p.slice(1), J = !0)
    );
    const nt = J && p.startsWith(xu) ? xu.length : 0, ut = D && D > R ? D - R - nt : void 0;
    return sh(T, J, U, ut);
  };
  if (f) {
    const v = f + rh, T = r;
    r = (O) => O.startsWith(v) ? T(O.slice(v.length)) : sh(Kb, !1, O, void 0, !0);
  }
  if (s) {
    const v = r;
    r = (T) => s({
      className: T,
      parseClassName: v
    });
  }
  return r;
}, kb = (i) => {
  const f = /* @__PURE__ */ new Map();
  return i.orderSensitiveModifiers.forEach((s, r) => {
    f.set(s, 1e6 + r);
  }), (s) => {
    const r = [];
    let v = [];
    for (let T = 0; T < s.length; T++) {
      const O = s[T], x = O[0] === "[", R = f.has(O);
      x || R ? (v.length > 0 && (v.sort(), r.push(...v), v = []), r.push(O)) : v.push(O);
    }
    return v.length > 0 && (v.sort(), r.push(...v)), r;
  };
}, Wb = (i) => ({
  cache: Zb(i.cacheSize),
  parseClassName: Jb(i),
  sortModifiers: kb(i),
  postfixLookupClassGroupIds: Fb(i),
  ...wb(i)
}), Fb = (i) => {
  const f = /* @__PURE__ */ Object.create(null), s = i.postfixLookupClassGroups;
  if (s)
    for (let r = 0; r < s.length; r++)
      f[s[r]] = !0;
  return f;
}, $b = /\s+/, Ib = (i, f) => {
  const {
    parseClassName: s,
    getClassGroupId: r,
    getConflictingClassGroupIds: v,
    sortModifiers: T,
    postfixLookupClassGroupIds: O
  } = f, x = [], R = i.trim().split($b);
  let D = "";
  for (let C = R.length - 1; C >= 0; C -= 1) {
    const p = R[C], {
      isExternal: U,
      modifiers: J,
      hasImportantModifier: nt,
      baseClassName: ut,
      maybePostfixModifierPosition: W
    } = s(p);
    if (U) {
      D = p + (D.length > 0 ? " " + D : D);
      continue;
    }
    let it = !!W, ot;
    if (it) {
      const k = ut.substring(0, W);
      ot = r(k);
      const H = ot && O[ot] ? r(ut) : void 0;
      H && H !== ot && (ot = H, it = !1);
    } else
      ot = r(ut);
    if (!ot) {
      if (!it) {
        D = p + (D.length > 0 ? " " + D : D);
        continue;
      }
      if (ot = r(ut), !ot) {
        D = p + (D.length > 0 ? " " + D : D);
        continue;
      }
      it = !1;
    }
    const Gt = J.length === 0 ? "" : J.length === 1 ? J[0] : T(J).join(":"), L = nt ? Gt + xu : Gt, gt = L + ot;
    if (x.indexOf(gt) > -1)
      continue;
    x.push(gt);
    const Et = v(ot, it);
    for (let k = 0; k < Et.length; ++k) {
      const H = Et[k];
      x.push(L + H);
    }
    D = p + (D.length > 0 ? " " + D : D);
  }
  return D;
}, Pb = (...i) => {
  let f = 0, s, r, v = "";
  for (; f < i.length; )
    (s = i[f++]) && (r = Dh(s)) && (v && (v += " "), v += r);
  return v;
}, Dh = (i) => {
  if (typeof i == "string")
    return i;
  let f, s = "";
  for (let r = 0; r < i.length; r++)
    i[r] && (f = Dh(i[r])) && (s && (s += " "), s += f);
  return s;
}, t1 = (i, ...f) => {
  let s, r, v, T;
  const O = (R) => {
    const D = f.reduce((C, p) => p(C), i());
    return s = Wb(D), r = s.cache.get, v = s.cache.set, T = x, x(R);
  }, x = (R) => {
    const D = r(R);
    if (D)
      return D;
    const C = Ib(R, s);
    return v(R, C), C;
  };
  return T = O, (...R) => T(Pb(...R));
}, l1 = [], Ft = (i) => {
  const f = (s) => s[i] || l1;
  return f.isThemeGetter = !0, f.themeKey = i, f;
}, Rh = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Uh = /^\((?:(\w[\w-]*):)?(.+)\)$/i, e1 = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, n1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, a1 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/, u1 = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/, Hh = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i, i1 = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i, c1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, f1 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, cn = (i) => e1.test(i), rt = (i) => !!i && !Number.isNaN(Number(i)), re = (i) => !!i && Number.isInteger(Number(i)), or = (i) => i.endsWith("%") && rt(i.slice(0, -1)), _e = (i) => n1.test(i), jh = () => !0, o1 = (i) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (a1.test(i) || u1.test(i)) && !Hh.test(i)
), r1 = (i) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  i1.test(i) && !Hh.test(i)
), Tr = () => !1, s1 = (i) => c1.test(i), d1 = (i) => f1.test(i), m1 = (i) => !q(i) && !Y(i), h1 = (i) => i.startsWith("@container") && (i[10] === "/" && i[11] !== void 0 || i[11] === "s" && i[16] !== void 0 && i.startsWith("-size/", 10) || i[11] === "n" && i[18] !== void 0 && i.startsWith("-normal/", 10)), v1 = (i) => xe(i, qh, Tr), q = (i) => Rh.test(i), Rn = (i) => xe(i, Yh, o1), y1 = (i) => xe(i, Gh, r1), g1 = (i) => xe(i, N1, rt), b1 = (i) => xe(i, Vh, jh), p1 = (i) => xe(i, Lh, Tr), S1 = (i) => xe(i, wh, Tr), T1 = (i) => xe(i, Bh, d1), cc = (i) => xe(i, Xh, s1), Y = (i) => Uh.test(i), _a = (i) => fn(i, Yh), E1 = (i) => fn(i, Gh, !0), z1 = (i) => fn(i, Lh), dh = (i) => fn(i, wh), A1 = (i) => fn(i, qh), O1 = (i) => fn(i, Bh), fc = (i) => fn(i, Xh, !0), _1 = (i) => fn(i, Vh, !0), xe = (i, f, s) => {
  const r = Rh.exec(i);
  return r ? r[1] ? f(r[1]) : s(r[2]) : !1;
}, fn = (i, f, s = !1) => {
  const r = Uh.exec(i);
  return r ? r[1] ? f(r[1]) : s : !1;
}, wh = (i) => i === "position" || i === "percentage", Bh = (i) => i === "image" || i === "url", qh = (i) => i === "length" || i === "size" || i === "bg-size", Yh = (i) => i === "length", Gh = (i) => i !== "color", N1 = (i) => i === "number", Lh = (i) => i === "family-name", Vh = (i) => i === "number" || i === "weight", Xh = (i) => i === "shadow", C1 = () => {
  const i = Ft("color"), f = Ft("font"), s = Ft("text"), r = Ft("font-weight"), v = Ft("tracking"), T = Ft("leading"), O = Ft("breakpoint"), x = Ft("container"), R = Ft("spacing"), D = Ft("radius"), C = Ft("shadow"), p = Ft("inset-shadow"), U = Ft("text-shadow"), J = Ft("drop-shadow"), nt = Ft("blur"), ut = Ft("perspective"), W = Ft("aspect"), it = Ft("ease"), ot = Ft("animate"), Gt = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], L = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ], gt = () => [...L(), Y, q], Et = () => ["auto", "hidden", "clip", "visible", "scroll"], k = () => ["auto", "contain", "none"], H = () => [Y, q, R], Tt = () => [cn, "full", "auto", ...H()], wt = () => [re, "none", "subgrid", Y, q], Bt = () => ["auto", {
    span: ["full", re, Y, q]
  }, re, Y, q], Mt = () => [re, "auto", Y, q], $t = () => ["auto", "min", "max", "fr", rt, Y, q], Rt = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], bt = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], j = () => ["auto", ...H()], Q = () => [cn, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...H()], P = () => [x, cn, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...H()], I = () => [cn, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...H()], M = () => [i, Y, q], qt = () => [...L(), dh, S1, {
    position: [Y, q]
  }], It = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }], nl = () => ["auto", "cover", "contain", A1, v1, {
    size: [Y, q]
  }], h = () => [or, _a, Rn], N = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    D,
    Y,
    q
  ], B = () => ["", rt, _a, Rn], V = () => ["solid", "dashed", "dotted", "double"], dt = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], tt = () => [rt, or, E1, y1], pt = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    nt,
    Y,
    q
  ], Z = () => ["none", rt, Y, q], lt = () => ["none", rt, Y, q], Al = () => [rt, Y, q], Me = () => [cn, "full", ...H()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [_e],
      breakpoint: [_e],
      color: [jh],
      container: [_e],
      "drop-shadow": [_e],
      ease: ["in", "out", "in-out"],
      font: [m1],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [_e],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [_e],
      shadow: [_e],
      spacing: ["px", rt],
      text: [_e],
      "text-shadow": [_e],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", cn, q, Y, W]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", Y, q]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [h1],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [rt, "auto", q, Y, x]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": Gt()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": Gt()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", Y, q]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: gt()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: Et()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": Et()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": Et()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: k()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": k()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": k()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: Tt()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": Tt()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": Tt()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": Tt(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: Tt()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": Tt(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: Tt()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": Tt()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": Tt()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: Tt()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: Tt()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: Tt()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: Tt()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [re, "auto", Y, q]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [cn, "full", "auto", x, ...H()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [rt, cn, "auto", "initial", "none", Y, q]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", rt, Y, q]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", rt, Y, q]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [re, "first", "last", "none", Y, q]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": wt()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: Bt()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": Mt()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": Mt()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": wt()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: Bt()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": Mt()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": Mt()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": $t()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": $t()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: H()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": H()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": H()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...Rt(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...bt(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...bt()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...Rt()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...bt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...bt(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": Rt()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...bt(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...bt()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: H()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: H()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: H()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: H()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: H()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: H()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: H()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: H()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: H()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: H()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: H()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: j()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: j()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: j()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: j()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: j()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: j()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: j()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: j()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: j()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: j()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: j()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": H()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": H()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: Q()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...P()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...P()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...P()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...I()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...I()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...I()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [x, "screen", ...Q()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          x,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...Q()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          x,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [O]
          },
          ...Q()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...Q()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...Q()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...Q()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", s, _a, Rn]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [r, _1, b1]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", or, Y, q]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [z1, p1, f]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [Y, q]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [v, Y, q]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [rt, "none", Y, q]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          T,
          ...H()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", Y, q]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", Y, q]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: M()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: M()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...V(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [rt, "from-font", "auto", _a, dh, Rn]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: M()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [rt, "auto", Y, q]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: H()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [re, Y, q]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", Y, q]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", Y, q]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: qt()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: It()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: nl()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, re, Y, q],
          radial: ["", Y, q],
          conic: ["", re, Y, q]
        }, O1, T1]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: M()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: h()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: h()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: h()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: M()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: M()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: M()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: N()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": N()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": N()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": N()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": N()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": N()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": N()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": N()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": N()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": N()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": N()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": N()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": N()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": N()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": N()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: B()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": B()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": B()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": B()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": B()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": B()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": B()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": B()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": B()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": B()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": B()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": B()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": B()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...V(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...V(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: M()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": M()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": M()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": M()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": M()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": M()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": M()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": M()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": M()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": M()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": M()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: M()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...V(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [rt, Y, q]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", rt, _a, Rn]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: M()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          C,
          fc,
          cc
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: M()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", p, fc, cc]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": M()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: B()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: M()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [rt, Rn]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": M()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": B()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": M()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", U, fc, cc]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": M()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [rt, Y, q]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...dt(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": dt()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [rt, Y, q]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": tt()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": tt()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": M()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": M()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": tt()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": tt()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": M()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": M()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": tt()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": tt()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": M()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": M()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": tt()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": tt()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": M()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": M()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": tt()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": tt()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": M()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": M()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": tt()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": tt()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": M()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": M()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": tt()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": tt()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": M()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": M()
      }],
      "mask-image-radial": [{
        "mask-radial": [Y, q]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": tt()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": tt()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": M()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": M()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": gt()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [rt, Y, q]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": tt()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": tt()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": M()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": M()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: qt()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: It()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: nl()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", Y, q]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          Y,
          q
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: pt()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [rt, Y, q]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [rt, Y, q]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          J,
          fc,
          cc
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": M()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", rt, Y, q]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [rt, Y, q]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", rt, Y, q]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [rt, Y, q]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", rt, Y, q]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          Y,
          q
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": pt()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [rt, Y, q]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [rt, Y, q]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", rt, Y, q]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [rt, Y, q]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", rt, Y, q]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [rt, Y, q]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [rt, Y, q]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", rt, Y, q]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": H()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": H()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": H()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", Y, q]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [rt, "initial", Y, q]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", it, Y, q]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [rt, Y, q]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", ot, Y, q]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [ut, Y, q]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": gt()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: Z()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": Z()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": Z()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": Z()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: lt()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": lt()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": lt()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": lt()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: Al()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": Al()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": Al()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [Y, q, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: gt()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: Me()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": Me()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": Me()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": Me()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [re, Y, q]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: M()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: M()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", Y, q]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": M()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": M()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": H()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": H()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": H()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": H()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": H()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": H()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": H()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": H()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": H()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": H()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": H()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": H()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": H()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": H()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": H()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": H()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": H()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": H()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": H()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": H()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": H()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": H()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", Y, q]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...M()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [rt, _a, Rn, g1]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...M()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
}, x1 = /* @__PURE__ */ t1(C1);
function Un(...i) {
  return x1(Rb(i));
}
const Er = {
  ...rb
}, mh = {};
function Mu(i, f) {
  const s = F.useRef(mh);
  return s.current === mh && (s.current = i(f)), s;
}
const rr = Er.useInsertionEffect, M1 = (
  // React 17 doesn't have useInsertionEffect.
  rr && // Preact replaces useInsertionEffect with useLayoutEffect and fires too late.
  rr !== Er.useLayoutEffect ? rr : (i) => i()
);
function Ne(i) {
  const f = Mu(D1).current;
  return f.next = i, M1(f.effect), f.trampoline;
}
function D1() {
  const i = {
    next: void 0,
    callback: R1,
    trampoline: (...f) => i.callback?.(...f),
    effect: () => {
      i.callback = i.next;
    }
  };
  return i;
}
function R1() {
}
function gr(i, f, s, r) {
  const v = Mu(Qh).current;
  return H1(v, i, f, s, r) && Zh(v, [i, f, s, r]), v.callback;
}
function U1(i) {
  const f = Mu(Qh).current;
  return j1(f, i) && Zh(f, i), f.callback;
}
function Qh() {
  return {
    callback: null,
    cleanup: null,
    refs: []
  };
}
function H1(i, f, s, r, v) {
  return i.refs[0] !== f || i.refs[1] !== s || i.refs[2] !== r || i.refs[3] !== v;
}
function j1(i, f) {
  return i.refs.length !== f.length || i.refs.some((s, r) => s !== f[r]);
}
function Zh(i, f) {
  if (i.refs = f, f.every((s) => s == null)) {
    i.callback = null;
    return;
  }
  i.callback = (s) => {
    if (i.cleanup && (i.cleanup(), i.cleanup = null), s != null) {
      const r = Array(f.length).fill(null);
      for (let v = 0; v < f.length; v += 1) {
        const T = f[v];
        if (T != null)
          switch (typeof T) {
            case "function": {
              const O = T(s);
              typeof O == "function" && (r[v] = O);
              break;
            }
            case "object": {
              T.current = s;
              break;
            }
          }
      }
      i.cleanup = () => {
        for (let v = 0; v < f.length; v += 1) {
          const T = f[v];
          if (T != null)
            switch (typeof T) {
              case "function": {
                const O = r[v];
                typeof O == "function" ? O() : T(null);
                break;
              }
              case "object": {
                T.current = null;
                break;
              }
            }
        }
      };
    }
  };
}
const w1 = parseInt(F.version, 10);
function B1(i) {
  return w1 >= i;
}
function hh(i) {
  if (!/* @__PURE__ */ F.isValidElement(i))
    return null;
  const f = i, s = f.props;
  return (B1(19) ? s?.ref : f.ref) ?? null;
}
function br(i, f) {
  if (i && !f)
    return i;
  if (!i && f)
    return f;
  if (i || f)
    return {
      ...i,
      ...f
    };
}
function q1() {
}
const Y1 = Object.freeze([]), Ma = Object.freeze({});
function G1(i, f) {
  const s = {};
  for (const r in i) {
    const v = i[r];
    if (f?.hasOwnProperty(r)) {
      const T = f[r](v);
      T != null && Object.assign(s, T);
      continue;
    }
    v === !0 ? s[`data-${r.toLowerCase()}`] = "" : v && (s[`data-${r.toLowerCase()}`] = v.toString());
  }
  return s;
}
function L1(i, f) {
  return typeof i == "function" ? i(f) : i;
}
function Kh(i, f) {
  return typeof i == "function" ? i(f) : i;
}
const Jh = {};
function zr(i, f, s, r, v) {
  if (!s && !r && !i)
    return bc(f);
  let T = bc(i);
  return f && (T = yc(T, f)), s && (T = yc(T, s)), r && (T = yc(T, r)), T;
}
function V1(i) {
  if (i.length === 0)
    return Jh;
  if (i.length === 1)
    return bc(i[0]);
  let f = bc(i[0]);
  for (let s = 1; s < i.length; s += 1)
    f = yc(f, i[s]);
  return f;
}
function bc(i) {
  return Wh(i) ? {
    ...i(Jh)
  } : X1(i);
}
function yc(i, f) {
  return Wh(f) ? f(i) : Q1(i, f);
}
function X1(i) {
  const f = {
    ...i
  };
  for (const s in f) {
    const r = f[s];
    kh(s, r) && (f[s] = Fh(r));
  }
  return f;
}
function Q1(i, f) {
  if (!f)
    return i;
  for (const s in f) {
    const r = f[s];
    switch (s) {
      case "style": {
        i[s] = br(i.style, r);
        break;
      }
      case "className": {
        i[s] = $h(i.className, r);
        break;
      }
      default:
        kh(s, r) ? i[s] = Z1(i[s], r) : i[s] = r;
    }
  }
  return i;
}
function kh(i, f) {
  const s = i.charCodeAt(0), r = i.charCodeAt(1), v = i.charCodeAt(2);
  return s === 111 && r === 110 && v >= 65 && v <= 90 && (typeof f == "function" || typeof f > "u");
}
function Wh(i) {
  return typeof i == "function";
}
function Z1(i, f) {
  return f ? i ? (...s) => {
    const r = s[0];
    if (Ih(r)) {
      const T = r;
      pc(T);
      const O = f(...s);
      return T.baseUIHandlerPrevented || i?.(...s), O;
    }
    const v = f(...s);
    return i?.(...s), v;
  } : Fh(f) : i;
}
function Fh(i) {
  return i && ((...f) => {
    const s = f[0];
    return Ih(s) && pc(s), i(...f);
  });
}
function pc(i) {
  return i.preventBaseUIHandler = () => {
    i.baseUIHandlerPrevented = !0;
  }, i;
}
function $h(i, f) {
  return f ? i ? f + " " + i : f : i;
}
function Ih(i) {
  return i != null && typeof i == "object" && "nativeEvent" in i;
}
function Ar(i, f, s = {}) {
  let r = f.render;
  s.enabled !== !1 && (r = W1(r));
  const v = K1(f, s, r);
  if (s.enabled === !1)
    return null;
  const T = s.state ?? Ma;
  return F1(i, r, v, T);
}
function K1(i, f, s) {
  const {
    className: r,
    style: v
  } = i, {
    state: T = Ma,
    ref: O,
    props: x,
    stateAttributesMapping: R,
    enabled: D = !0
  } = f, C = D ? L1(r, T) : void 0, p = D ? Kh(v, T) : void 0, U = D ? G1(T, R) : Ma, J = D && x ? J1(x) : void 0, nt = D ? br(U, J) ?? {} : Ma;
  return typeof document < "u" && (D ? Array.isArray(O) ? nt.ref = U1([nt.ref, hh(s), ...O]) : nt.ref = gr(nt.ref, hh(s), O) : gr(null, null)), D ? (C !== void 0 && (nt.className = $h(nt.className, C)), p !== void 0 && (nt.style = br(nt.style, p)), nt) : Ma;
}
function J1(i) {
  return Array.isArray(i) ? V1(i) : zr(void 0, i);
}
const k1 = /* @__PURE__ */ Symbol.for("react.lazy");
function W1(i) {
  if (i?.$$typeof !== k1)
    return i;
  const f = F.Children.toArray(i)[0];
  return /* @__PURE__ */ F.isValidElement(f) ? f : i;
}
function F1(i, f, s, r) {
  if (f) {
    if (typeof f == "function")
      return f(s, r);
    const v = zr(s, f.props);
    return v.ref = s.ref, /* @__PURE__ */ F.cloneElement(f, v);
  }
  return $1(i, s);
}
function $1(i, f) {
  return i === "button" ? /* @__PURE__ */ F.createElement("button", {
    type: "button",
    ...f,
    key: f.key
  }) : i === "img" ? /* @__PURE__ */ F.createElement("img", {
    alt: "",
    ...f,
    key: f.key
  }) : /* @__PURE__ */ F.createElement(i, f);
}
function I1({
  controlled: i,
  default: f,
  name: s,
  state: r = "value"
}) {
  const {
    current: v
  } = F.useRef(i !== void 0), [T, O] = F.useState(() => f), x = v && i !== void 0 ? i : T, R = F.useCallback((D) => {
    v || O(D);
  }, []);
  return [x, R];
}
function P1() {
  const [, i] = F.useState({});
  return F.useCallback(() => {
    i({});
  }, []);
}
let vh = 0;
function tp(i, f = "mui") {
  const s = F.useRef(void 0), r = P1(), v = i ?? s.current;
  return F.useEffect(() => {
    s.current == null && (vh += 1, s.current = `${f}-${vh}`, r());
  }, [i, f, r]), v;
}
const yh = Er.useId;
function lp(i, f) {
  if (yh !== void 0) {
    const s = yh();
    return `${f}-${s}`;
  }
  return tp(i, f);
}
function ep(i) {
  return lp(i, "base-ui");
}
function Ph(i, f, s, r) {
  let v = !1, T = !1;
  const O = Ma;
  return {
    reason: i,
    event: f ?? new Event("base-ui"),
    cancel() {
      v = !0;
    },
    allowPropagation() {
      T = !0;
    },
    get isCanceled() {
      return v;
    },
    get isPropagationAllowed() {
      return T;
    },
    trigger: s,
    ...O
  };
}
const np = "none", ap = "trigger-press", up = () => {
}, Ce = typeof document < "u" ? F.useLayoutEffect : up;
function ip(i) {
  F.useEffect(i, Y1);
}
const oc = null;
class cp {
  /* This implementation uses an array as a backing data-structure for frame callbacks.
   * It allows `O(1)` callback cancelling by inserting a `null` in the array, though it
   * never calls the native `cancelAnimationFrame` if there are no frames left. This can
   * be much more efficient if there is a call pattern that alterns as
   * "request-cancel-request-cancel-…".
   * But in the case of "request-request-…-cancel-cancel-…", it leaves the final animation
   * frame to run anyway. We turn that frame into a `O(1)` no-op via `callbacksCount`. */
  callbacks = [];
  callbacksCount = 0;
  nextId = 1;
  startId = 1;
  isScheduled = !1;
  tick = (f) => {
    this.isScheduled = !1;
    const s = this.callbacks, r = this.callbacksCount;
    if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, r > 0)
      for (let v = 0; v < s.length; v += 1)
        s[v]?.(f);
  };
  request(f) {
    const s = this.nextId;
    return this.nextId += 1, this.callbacks.push(f), this.callbacksCount += 1, !this.isScheduled && (requestAnimationFrame(this.tick), this.isScheduled = !0), s;
  }
  cancel(f) {
    const s = f - this.startId;
    s < 0 || s >= this.callbacks.length || this.callbacks[s] !== null && (this.callbacks[s] = null, this.callbacksCount -= 1);
  }
}
let rc = new cp();
class gl {
  static create() {
    return new gl();
  }
  static request(f) {
    return rc.request(f);
  }
  static cancel(f) {
    return rc.cancel(f);
  }
  currentId = oc;
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  request(f) {
    this.cancel(), this.currentId = rc.request(() => {
      this.currentId = oc, f();
    });
  }
  cancel = () => {
    this.currentId !== oc && (rc.cancel(this.currentId), this.currentId = oc);
  };
  disposeEffect = () => this.cancel;
}
function fp() {
  const i = Mu(gl.create).current;
  return ip(i.disposeEffect), i;
}
function op(i, f = !1, s = !1, r = !1) {
  const [v, T] = F.useState(i && f ? "idle" : void 0), [O, x] = F.useState(i && !r);
  return i && !O && (x(!0), T("starting")), !i && O && v !== "ending" && !s && T("ending"), !i && !O && v === "ending" && T(void 0), Ce(() => {
    if (!i && O && v !== "ending" && s) {
      const R = gl.request(() => {
        T("ending");
      });
      return () => {
        gl.cancel(R);
      };
    }
  }, [i, O, v, s]), Ce(() => {
    if (!i || f || v === void 0)
      return;
    const R = gl.request(() => {
      T(void 0);
    });
    return () => {
      gl.cancel(R);
    };
  }, [f, i, v]), Ce(() => {
    if (!i || !f)
      return;
    i && O && v !== "idle" && T("starting");
    const R = gl.request(() => {
      T("idle");
    });
    return () => {
      gl.cancel(R);
    };
  }, [f, i, O, v]), {
    mounted: O,
    setMounted: x,
    transitionStatus: v
  };
}
function rp(i) {
  const {
    open: f,
    defaultOpen: s = !1,
    onOpenChange: r,
    disabled: v
  } = i, [T, O] = I1({
    controlled: f,
    default: s,
    name: "Collapsible",
    state: "open"
  }), {
    mounted: x,
    setMounted: R,
    transitionStatus: D
  } = op(T, !0, !0), C = ep(), [p, U] = F.useState(), J = p === null ? void 0 : p ?? C, nt = Ne((ut) => {
    const W = !T, it = Ph(ap, ut.nativeEvent);
    r(W, it), !it.isCanceled && O(W);
  });
  return F.useMemo(() => ({
    defaultPanelId: C,
    disabled: v,
    handleTrigger: nt,
    mounted: x,
    open: T,
    panelId: J,
    setMounted: R,
    setOpen: O,
    setPanelIdState: U,
    transitionStatus: D
  }), [C, v, nt, x, T, J, R, O, U, D]);
}
function sp(i, f) {
  return function(r, ...v) {
    const T = new URL(i);
    return T.searchParams.set("code", r.toString()), v.forEach((O) => T.searchParams.append("args[]", O)), `${f} error #${r}; visit ${T} for the full message.`;
  };
}
const tv = sp("https://base-ui.com/production-error", "Base UI"), lv = /* @__PURE__ */ F.createContext(void 0);
function ev() {
  const i = F.useContext(lv);
  if (i === void 0)
    throw new Error(tv(15));
  return i;
}
const Or = "data-starting-style", dp = "data-ending-style", mp = {
  [Or]: ""
}, hp = {
  [dp]: ""
}, nv = {
  transitionStatus(i) {
    return i === "starting" ? mp : i === "ending" ? hp : null;
  }
}, vp = "data-open", yp = "data-closed", sc = Or, gp = "data-panel-open", bp = {
  [vp]: ""
}, pp = {
  [yp]: ""
}, Sp = {
  open(i) {
    return i ? {
      [gp]: ""
    } : null;
  }
}, Tp = {
  open(i) {
    return i ? bp : pp;
  }
}, av = {
  ...Tp,
  ...nv
}, Ep = /* @__PURE__ */ F.forwardRef(function(f, s) {
  const {
    render: r,
    className: v,
    defaultOpen: T = !1,
    disabled: O = !1,
    onOpenChange: x,
    open: R,
    style: D,
    ...C
  } = f, p = Ne(x), U = rp({
    open: R,
    defaultOpen: T,
    onOpenChange: p,
    disabled: O
  }), J = F.useMemo(() => ({
    open: U.open,
    disabled: U.disabled,
    transitionStatus: U.transitionStatus
  }), [U.open, U.disabled, U.transitionStatus]), nt = F.useMemo(() => ({
    ...U,
    onOpenChange: p,
    state: J
  }), [U, p, J]), ut = Ar("div", f, {
    state: J,
    ref: s,
    props: C,
    stateAttributesMapping: av
  });
  return /* @__PURE__ */ X.jsx(lv.Provider, {
    value: nt,
    children: ut
  });
});
function zp() {
  return typeof window < "u";
}
function _r(i) {
  var f;
  return (i == null || (f = i.ownerDocument) == null ? void 0 : f.defaultView) || window;
}
function uv(i) {
  return zp() ? i instanceof HTMLElement || i instanceof _r(i).HTMLElement : !1;
}
const Ap = /* @__PURE__ */ F.createContext(void 0);
function Op(i = !1) {
  const f = F.useContext(Ap);
  if (f === void 0 && !i)
    throw new Error(tv(16));
  return f;
}
function _p(i) {
  const {
    focusableWhenDisabled: f,
    disabled: s,
    composite: r = !1,
    tabIndex: v = 0,
    isNativeButton: T
  } = i, O = r && f !== !1, x = r && f === !1;
  return {
    props: F.useMemo(() => {
      const D = {
        // allow Tabbing away from focusableWhenDisabled elements
        onKeyDown(C) {
          s && f && C.key !== "Tab" && C.preventDefault();
        }
      };
      return r || (D.tabIndex = v, !T && s && (D.tabIndex = f ? v : -1)), (T && (f || O) || !T && s) && (D["aria-disabled"] = s), T && (!f || x) && (D.disabled = s), D;
    }, [r, s, f, O, x, T, v])
  };
}
function sr(i, f, {
  detail: s = 0,
  pointerType: r = ""
} = {}) {
  i.dispatchEvent(new (_r(i)).PointerEvent("click", {
    bubbles: !0,
    cancelable: !0,
    composed: !0,
    detail: s,
    pointerType: r,
    shiftKey: f.shiftKey,
    ctrlKey: f.ctrlKey,
    altKey: f.altKey,
    metaKey: f.metaKey
  }));
}
function Np(i = {}) {
  const {
    disabled: f = !1,
    focusableWhenDisabled: s,
    tabIndex: r = 0,
    native: v = !0,
    composite: T
  } = i, O = F.useRef(null), x = Op(!0), R = T ?? x !== void 0, {
    props: D
  } = _p({
    focusableWhenDisabled: s,
    disabled: f,
    composite: R,
    tabIndex: r,
    isNativeButton: v
  }), C = F.useCallback(() => {
    const J = O.current;
    dr(J) && R && f && D.disabled === void 0 && J.disabled && (J.disabled = !1);
  }, [f, D.disabled, R]);
  Ce(C, [C]);
  const p = F.useCallback((J = {}) => {
    const {
      onClick: nt,
      onMouseDown: ut,
      onKeyUp: W,
      onKeyDown: it,
      onPointerDown: ot,
      ...Gt
    } = J;
    return zr({
      onClick(L) {
        if (f) {
          L.preventDefault();
          return;
        }
        nt?.(L);
      },
      onMouseDown(L) {
        f || ut?.(L);
      },
      onKeyDown(L) {
        if (f || (pc(L), it?.(L), L.baseUIHandlerPrevented))
          return;
        const gt = L.target === L.currentTarget, Et = L.currentTarget, k = dr(Et), H = !v && Cp(Et), Tt = gt && (v ? k : !H), wt = L.key === "Enter", Bt = L.key === " ", Mt = Et.getAttribute("role"), $t = Mt?.startsWith("menuitem") || Mt === "option" || Mt === "gridcell";
        if (gt && R && Bt) {
          if (L.defaultPrevented && $t)
            return;
          L.preventDefault(), (!v || k) && (L.preventBaseUIHandler(), sr(Et, L));
          return;
        }
        if (!Tt || v || !Bt && !wt) {
          gt && H && Bt && L.preventDefault();
          return;
        }
        L.defaultPrevented || (L.preventDefault(), wt && (L.preventBaseUIHandler(), sr(Et, L)));
      },
      onKeyUp(L) {
        if (!f) {
          if (pc(L), W?.(L), L.target === L.currentTarget && v && R && dr(L.currentTarget) && L.key === " ") {
            L.preventDefault();
            return;
          }
          L.baseUIHandlerPrevented || L.target === L.currentTarget && !v && !R && !L.defaultPrevented && L.key === " " && (L.preventBaseUIHandler(), sr(L.currentTarget, L));
        }
      },
      onPointerDown(L) {
        if (f) {
          L.preventDefault();
          return;
        }
        ot?.(L);
      }
    }, v ? {
      type: "button"
    } : {
      role: "button"
    }, D, Gt);
  }, [f, D, R, v]), U = Ne((J) => {
    O.current = J, C();
  });
  return {
    getButtonProps: p,
    buttonRef: U
  };
}
function dr(i) {
  return uv(i) && i.tagName === "BUTTON";
}
function Cp(i) {
  return uv(i) && i.tagName === "A" && !!i.href;
}
const xp = {
  ...Sp,
  ...nv
}, Mp = /* @__PURE__ */ F.forwardRef(function(f, s) {
  const {
    panelId: r,
    open: v,
    handleTrigger: T,
    state: O,
    disabled: x
  } = ev(), {
    className: R,
    disabled: D = x,
    render: C,
    nativeButton: p = !0,
    style: U,
    ...J
  } = f, {
    getButtonProps: nt,
    buttonRef: ut
  } = Np({
    disabled: D,
    native: p
  });
  return Ar("button", f, {
    state: O,
    ref: [s, ut],
    props: [{
      "aria-controls": v ? r : void 0,
      "aria-expanded": v,
      onClick: T
    }, J, nt],
    stateAttributesMapping: xp
  });
});
function Dp(i, f, s, r) {
  return i.addEventListener(f, s, r), () => {
    i.removeEventListener(f, s, r);
  };
}
const Cu = 0;
class Nr {
  static create() {
    return new Nr();
  }
  currentId = Cu;
  /**
   * Executes `fn` after `delay`, clearing any previously scheduled call.
   */
  start(f, s) {
    this.clear(), this.currentId = setTimeout(() => {
      this.currentId = Cu, s();
    }, f);
  }
  isStarted() {
    return this.currentId !== Cu;
  }
  clear = () => {
    this.currentId !== Cu && (clearTimeout(this.currentId), this.currentId = Cu);
  };
  disposeEffect = () => this.clear;
}
function Rp(i) {
  const f = Mu(Up, i).current;
  return f.next = i, Ce(f.effect), f;
}
function Up(i) {
  const f = {
    current: i,
    next: i,
    effect: () => {
      f.current = f.next;
    }
  };
  return f;
}
var iv = Sh();
function Hp(i) {
  return i == null ? i : "current" in i ? i.current : i;
}
function gh(i, f) {
  return i.getAnimations(f).filter((s) => {
    const r = s.effect?.getTiming();
    return r?.duration !== 1 / 0 && r?.iterations !== 1 / 0;
  });
}
let dc = null;
function jp(i) {
  if (!dc) {
    const f = [];
    dc = f, queueMicrotask(() => {
      dc = null, iv.flushSync(() => {
        for (const s of f)
          s();
      });
    });
  }
  dc.push(i);
}
function cv(i, f = !1, s = !1) {
  const r = fp();
  return Ne((v, T = null) => {
    r.cancel();
    const O = Hp(i);
    if (O == null)
      return;
    const x = O, R = () => {
      if (!s) {
        iv.flushSync(v);
        return;
      }
      jp(() => {
        T?.aborted || v();
      });
    };
    if (typeof x.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
      v();
      return;
    }
    function D() {
      Promise.all(gh(x).map((C) => C.finished.then(q1))).then(() => {
        T?.aborted || R();
      }, () => {
        if (T?.aborted)
          return;
        if (gh(x).some((p) => p.pending || p.playState !== "finished")) {
          D();
          return;
        }
        R();
      });
    }
    if (f) {
      const C = Or;
      if (!x.hasAttribute(C)) {
        r.request(D);
        return;
      }
      const p = new MutationObserver(() => {
        x.hasAttribute(C) || (p.disconnect(), D());
      });
      p.observe(x, {
        attributes: !0,
        attributeFilter: [C]
      }), T?.addEventListener("abort", () => p.disconnect(), {
        once: !0
      });
      return;
    }
    r.request(D);
  });
}
function wp(i) {
  const {
    enabled: f = !0,
    open: s,
    ref: r,
    batch: v = !1,
    onComplete: T
  } = i, O = Ne(T), x = cv(r, s, v);
  F.useEffect(() => {
    if (!f)
      return;
    const R = new AbortController();
    return x(O, R.signal), () => {
      R.abort();
    };
  }, [f, s, O, x]);
}
const Na = {
  height: void 0,
  width: void 0
};
function Bp(i) {
  const {
    externalRef: f,
    hiddenUntilFound: s,
    id: r,
    keepMounted: v,
    mounted: T,
    onOpenChange: O,
    open: x,
    setMounted: R,
    setOpen: D,
    transitionStatus: C
  } = i, p = F.useRef(null), U = F.useRef(null), [J, nt] = F.useState(Na), ut = F.useRef(Na), W = F.useRef(!1), it = F.useRef(x), ot = F.useRef(!1), [Gt, L] = F.useState(!1), gt = F.useRef(null), Et = gr(f, p), k = Rp(x), H = cv(p), Tt = !x && !T, wt = Gt ? "idle" : C, Bt = x && // These 2 refs are safe to read in render, they are only written from committed
  // layout/effect paths and gate one-shot motion suppression for the next open
  // lifecycle. They intentionally expose the last committed motion snapshot.
  (it.current || ot.current), Mt = !x && T && // These 2 refs are also safe to read in render, both hold the last committed
  // animation mode and measurement. This fallback only restores a previously
  // measured pixel size after the live dimensions state has been reset back to `auto`.
  U.current === "css-animation" && J.height === void 0 && J.width === void 0 ? ut.current : J, $t = s && Tt && U.current !== "css-animation", Rt = Ne((I, M = !0) => {
    M && (ut.current = I), nt(I);
  }), bt = Ne(() => {
    gt.current?.(), gt.current = null;
  }), j = Ne((I) => {
    bt(), gt.current = () => {
      gt.current = null, I();
    };
  }), Q = Ne(() => {
    x && T && U.current === "css-animation" && (ot.current = !0);
  });
  Ce(() => {
    !Gt || C === "starting" || L(!1);
  }, [Gt, C]), F.useEffect(() => () => {
    Q(), bt();
  }, [Q, bt]), Ce(() => {
    x || (it.current = !1, ot.current = !1);
    const I = p.current;
    if (!I)
      return;
    !x && gt.current && bt();
    const M = qp(I, Bt);
    if (U.current = M, x && C === "idle" && it.current && M === "css-animation") {
      ut.current = Ca(I);
      return;
    }
    if (x && C === "starting") {
      const nl = W.current;
      if (W.current = !1, M === "none") {
        Rt(Ca(I)), L(!0);
        return;
      }
      if (M === "css-transition") {
        const B = Yp(I);
        if (Rt(Ca(I)), !nl)
          return B;
        const V = mc(I, "transition-duration", "0s");
        return j(V), L(!0), B;
      }
      Rt(Ca(I));
      const h = mc(I, "animation-name", "none");
      if (!nl) {
        h();
        return;
      }
      const N = mc(I, "animation-duration", "0s");
      h(), j(N), L(!0);
      return;
    }
    if (!x && T && (C === "idle" || C === "starting")) {
      if (M === "none") {
        Rt(Na, !1), R(!1);
        return;
      }
      Rt(Ca(I));
      return;
    }
    if (C !== "ending")
      return;
    if (M === "none") {
      R(!1);
      return;
    }
    const qt = Ca(I);
    if (!(qt.height > 0 || qt.width > 0)) {
      R(!1);
      return;
    }
    Rt(qt), M === "css-animation" && mc(I, "animation-name", "none")();
  }, [T, x, bt, Rt, R, j, Bt, C]), wp({
    enabled: x && T && wt === "idle",
    open: !0,
    ref: p,
    onComplete() {
      x && Rt(Na, !1);
    }
  }), F.useEffect(() => {
    if (x || !T || wt !== "ending")
      return;
    if (!p.current) {
      R(!1), Rt(Na, !1);
      return;
    }
    const M = new AbortController();
    let qt = -1;
    function It() {
      k.current || (R(!1), Rt(Na, !1));
    }
    return qt = gl.request(() => {
      H(It, M.signal);
    }), () => {
      gl.cancel(qt), M.abort();
    };
  }, [k, T, x, wt, H, Rt, R]), Ce(() => {
    const I = p.current;
    !I || !s || !Tt || I.setAttribute("hidden", "until-found");
  }, [Tt, s]), F.useEffect(function() {
    const M = p.current;
    if (!M)
      return;
    const qt = Nr.create();
    let It = -1;
    const nl = (B, V) => {
      qt.start(0, () => {
        k.current || (It = gl.request(() => {
          k.current || (B && (W.current = !1), V && M.setAttribute(sc, ""), M.setAttribute("hidden", "until-found"));
        }));
      });
    }, N = Dp(M, "beforematch", (B) => {
      const V = Ph(np, B);
      if (O(!0, V), V.isCanceled) {
        nl(!1, !1);
        return;
      }
      W.current = !0;
      const dt = M.hasAttribute(sc);
      M.removeAttribute(sc), D(!0), nl(!0, dt);
    });
    return () => {
      qt.clear(), gl.cancel(It), N();
    };
  }, [k, O, D]);
  const P = v || s || T || x;
  return {
    height: Mt.height,
    props: {
      ...$t ? {
        [sc]: ""
      } : void 0,
      hidden: Tt,
      id: r
    },
    ref: Et,
    shouldPreventOpenAnimation: Bt,
    shouldRender: P,
    transitionStatus: wt,
    width: Mt.width
  };
}
function Ca(i) {
  return {
    height: i.scrollHeight,
    width: i.scrollWidth
  };
}
function qp(i, f) {
  const s = _r(i).getComputedStyle(i), r = (s.animationName.split(",").map((T) => T.trim()).some((T) => T !== "" && T !== "none") || f) && bh(s.animationDuration), v = bh(s.transitionDuration);
  return r && v || v ? "css-transition" : r ? "css-animation" : "none";
}
function bh(i) {
  return i.split(",").map((f) => f.trim()).some((f) => f !== "" && Number.parseFloat(f) > 0);
}
function mc(i, f, s) {
  const r = i.style.getPropertyValue(f), v = i.style.getPropertyPriority(f);
  return i.style.setProperty(f, s), () => {
    if (r === "") {
      i.style.removeProperty(f);
      return;
    }
    i.style.setProperty(f, r, v);
  };
}
function Yp(i) {
  const f = {
    "justify-content": i.style.justifyContent,
    "align-items": i.style.alignItems,
    "align-content": i.style.alignContent,
    "justify-items": i.style.justifyItems
  };
  Object.keys(f).forEach((v) => {
    i.style.setProperty(v, "initial", "important");
  });
  function s() {
    Object.entries(f).forEach(([v, T]) => {
      if (T === "") {
        i.style.removeProperty(v);
        return;
      }
      i.style.setProperty(v, T);
    });
  }
  const r = gl.request(s);
  return () => {
    gl.cancel(r), s();
  };
}
const Gp = "--collapsible-panel-height", Lp = "--collapsible-panel-width", Vp = /* @__PURE__ */ F.forwardRef(function(f, s) {
  const {
    className: r,
    hiddenUntilFound: v,
    keepMounted: T,
    render: O,
    id: x,
    style: R,
    ...D
  } = f, {
    defaultPanelId: C,
    mounted: p,
    onOpenChange: U,
    open: J,
    setMounted: nt,
    setPanelIdState: ut,
    setOpen: W,
    state: it,
    transitionStatus: ot
  } = ev(), Gt = v ?? !1, L = T ?? !1, gt = x || void 0, Et = gt ?? C;
  Ce(() => (ut((Q) => gt ?? (Q === null ? void 0 : Q)), () => {
    ut((Q) => Q === gt ? null : Q);
  }), [gt, ut]);
  const {
    height: k,
    props: H,
    ref: Tt,
    shouldPreventOpenAnimation: wt,
    shouldRender: Bt,
    transitionStatus: Mt,
    width: $t
  } = Bp({
    externalRef: s,
    hiddenUntilFound: Gt,
    id: Et,
    keepMounted: L,
    mounted: p,
    onOpenChange: U,
    open: J,
    setMounted: nt,
    setOpen: W,
    transitionStatus: ot
  }), Rt = {
    ...it,
    transitionStatus: Mt
  }, bt = Kh(R, Rt), j = Ar("div", {
    ...f,
    style: void 0
  }, {
    state: Rt,
    ref: Tt,
    props: [
      H,
      {
        style: {
          [Gp]: k === void 0 ? "auto" : `${k}px`,
          [Lp]: $t === void 0 ? "auto" : `${$t}px`
        }
      },
      D,
      bt ? {
        style: bt
      } : void 0,
      // Resolve the public `style` prop so temporary `animationName: 'none'`
      // can still win after user's inline styles have been merged.
      wt ? {
        style: {
          animationName: "none"
        }
      } : void 0
    ],
    stateAttributesMapping: av
  });
  return Bt ? j : null;
});
function Xp({ ...i }) {
  return /* @__PURE__ */ X.jsx(Ep, { "data-slot": "collapsible", ...i });
}
function Qp({ ...i }) {
  return /* @__PURE__ */ X.jsx(Mp, { "data-slot": "collapsible-trigger", ...i });
}
function Zp({ ...i }) {
  return /* @__PURE__ */ X.jsx(Vp, { "data-slot": "collapsible-content", ...i });
}
function Kp({ className: i, ...f }) {
  return /* @__PURE__ */ X.jsx(
    "div",
    {
      "data-slot": "trace",
      className: Un(
        "flex w-full min-w-0 flex-col gap-2 *:has-[>[data-slot=trace-line]]:flex *:has-[>[data-slot=trace-line]]:w-fit *:has-[>[data-slot=trace-line]]:max-w-full *:has-[>[data-slot=trace-line]]:min-w-0 *:has-[>[data-slot=trace-line]]:rounded-lg *:has-[>[data-slot=trace-line]]:text-left *:has-[>[data-slot=trace-line]]:outline-none *:has-[>[data-slot=trace-line]]:focus-visible:ring-3 *:has-[>[data-slot=trace-line]]:focus-visible:ring-ring/30",
        i
      ),
      ...f
    }
  );
}
function hc({
  className: i,
  status: f,
  ...s
}) {
  return /* @__PURE__ */ X.jsx(
    "span",
    {
      "data-slot": "trace-line",
      "data-status": f,
      className: Un(
        "flex w-fit max-w-full min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors in-[a,button]:cursor-pointer in-[a:hover,button:hover]:text-foreground data-[status=error]:text-destructive data-[status=error]:in-[a:hover,button:hover]:text-destructive data-[status=pending]:opacity-60 data-[status=running]:*:data-[slot=trace-title]:shimmer",
        i
      ),
      ...s
    }
  );
}
function xa({ className: i, ...f }) {
  return /* @__PURE__ */ X.jsx(
    "span",
    {
      "data-slot": "trace-icon",
      "aria-hidden": "true",
      className: Un(
        "flex size-4 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [[data-slot=trace-title]~&]:-ml-1",
        i
      ),
      ...f
    }
  );
}
function vc({ className: i, ...f }) {
  return /* @__PURE__ */ X.jsx(
    "span",
    {
      "data-slot": "trace-title",
      className: Un("min-w-0 truncate motion-reduce:shimmer-none", i),
      ...f
    }
  );
}
function mr({
  className: i,
  ...f
}) {
  return /* @__PURE__ */ X.jsx(
    Xp,
    {
      "data-slot": "trace-collapsible",
      className: Un("flex w-full min-w-0 flex-col", i),
      ...f
    }
  );
}
function hr({
  className: i,
  children: f,
  ...s
}) {
  return /* @__PURE__ */ X.jsxs(
    Qp,
    {
      "data-slot": "trace-collapsible-trigger",
      className: Un(
        "group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-lg text-left text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 has-[[data-status=error]]:text-destructive",
        i
      ),
      ...s,
      children: [
        f,
        /* @__PURE__ */ X.jsx(xa, { className: "transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90", children: /* @__PURE__ */ X.jsx(Cb, {}) })
      ]
    }
  );
}
function vr({
  className: i,
  children: f,
  ...s
}) {
  return /* @__PURE__ */ X.jsx(
    Zp,
    {
      "data-slot": "trace-collapsible-content",
      className: "h-(--collapsible-panel-height) min-w-0 overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0",
      ...s,
      children: /* @__PURE__ */ X.jsx(
        "div",
        {
          "data-slot": "trace-collapsible-content-inner",
          className: Un(
            "mt-2 mb-1 ml-[calc(--spacing(2)-1px)] min-w-0 border-l pr-1 pl-4 leading-relaxed wrap-break-word text-muted-foreground",
            i
          ),
          children: f
        }
      )
    }
  );
}
function Jp() {
  const [i, f] = F.useState(0);
  return F.useEffect(() => {
    const s = [0, 5e3, 5400, 6100].map((r, v) => setTimeout(() => f(v + 1), r));
    return s.push(setTimeout(() => window.dispatchEvent(new Event("trace:complete")), 8e3)), () => s.forEach(clearTimeout);
  }, []), /* @__PURE__ */ X.jsxs("div", { className: "trace-intro", children: [
    /* @__PURE__ */ X.jsxs("div", { className: "trace-header", children: [
      /* @__PURE__ */ X.jsxs("span", { className: "trace-brand", children: [
        "U",
        /* @__PURE__ */ X.jsx("span", { children: "." })
      ] }),
      /* @__PURE__ */ X.jsx("span", { children: "PORTFOLIO / 01" })
    ] }),
    /* @__PURE__ */ X.jsxs("div", { className: "trace-content", children: [
      /* @__PURE__ */ X.jsx("div", { className: "trace-caption", children: "A LITTLE LOOK BEHIND THE SCENES" }),
      /* @__PURE__ */ X.jsxs("h1", { children: [
        "Visiting utkarsh.ind.in",
        /* @__PURE__ */ X.jsx("span", { className: "trace-cursor", children: "_" })
      ] }),
      /* @__PURE__ */ X.jsx("p", { className: "trace-subtitle", children: "A few things before we get started." }),
      /* @__PURE__ */ X.jsxs(Kp, { className: "trace-list", children: [
        /* @__PURE__ */ X.jsxs(hc, { children: [
          /* @__PURE__ */ X.jsx(xa, { children: /* @__PURE__ */ X.jsx(xb, {}) }),
          /* @__PURE__ */ X.jsx(vc, { children: "Visiting utkarsh.ind.in" }),
          /* @__PURE__ */ X.jsx(xa, { children: /* @__PURE__ */ X.jsx(fh, {}) })
        ] }),
        i >= 1 && /* @__PURE__ */ X.jsxs(mr, { defaultOpen: !0, children: [
          /* @__PURE__ */ X.jsx(hr, { children: /* @__PURE__ */ X.jsxs(hc, { status: i < 2 ? "running" : void 0, children: [
            /* @__PURE__ */ X.jsx(xa, { children: i < 2 ? /* @__PURE__ */ X.jsx(Mb, { className: "trace-spin" }) : /* @__PURE__ */ X.jsx(fh, {}) }),
            /* @__PURE__ */ X.jsx(vc, { children: i < 2 ? "Thinking…" : "Thought for 5 seconds" })
          ] }) }),
          /* @__PURE__ */ X.jsx(vr, { children: "Let’s make a good first impression. And maybe find coffee." })
        ] }),
        i >= 3 && /* @__PURE__ */ X.jsxs(mr, { defaultOpen: !0, children: [
          /* @__PURE__ */ X.jsx(hr, { children: /* @__PURE__ */ X.jsxs(hc, { children: [
            /* @__PURE__ */ X.jsx(xa, { children: /* @__PURE__ */ X.jsx(Db, {}) }),
            /* @__PURE__ */ X.jsx(vc, { children: "Opening the terminal" })
          ] }) }),
          /* @__PURE__ */ X.jsx(vr, { children: /* @__PURE__ */ X.jsxs("div", { className: "trace-terminal", children: [
            /* @__PURE__ */ X.jsx("span", { children: "$ npm run portfolio" }),
            /* @__PURE__ */ X.jsx("br", {}),
            /* @__PURE__ */ X.jsx("span", { className: "trace-terminal-output", children: "✓ Ready. Chai still brewing." })
          ] }) })
        ] }),
        i >= 4 && /* @__PURE__ */ X.jsxs(mr, { defaultOpen: !0, children: [
          /* @__PURE__ */ X.jsx(hr, { children: /* @__PURE__ */ X.jsxs(hc, { children: [
            /* @__PURE__ */ X.jsx(xa, { children: /* @__PURE__ */ X.jsx(Nb, {}) }),
            /* @__PURE__ */ X.jsx(vc, { children: "Briefing the subagents" })
          ] }) }),
          /* @__PURE__ */ X.jsxs(vr, { children: [
            /* @__PURE__ */ X.jsxs("div", { className: "trace-agent", children: [
              /* @__PURE__ */ X.jsx("span", { className: "trace-agent-dot" }),
              " Design agent ",
              /* @__PURE__ */ X.jsx("span", { className: "trace-agent-muted", children: "· Making the pixels behave" })
            ] }),
            /* @__PURE__ */ X.jsxs("div", { className: "trace-agent", children: [
              /* @__PURE__ */ X.jsx("span", { className: "trace-agent-dot" }),
              " Pit wall ",
              /* @__PURE__ */ X.jsx("span", { className: "trace-agent-muted", children: "· Strategy looks good. For now." })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ X.jsxs("div", { className: "trace-footer", children: [
      /* @__PURE__ */ X.jsx("span", { children: "MADE WITH CURIOSITY" }),
      /* @__PURE__ */ X.jsx("span", { children: i < 4 ? "GETTING READY" : "READY TO EXPLORE" })
    ] })
  ] });
}
const ph = document.getElementById("loader-react");
ph && yb.createRoot(ph).render(/* @__PURE__ */ X.jsx(Jp, {}));
