import { m as a, n as C, a4 as w } from "./glass-portfolio-C_g8nnba.mjs";
function l(n) {
  return n === void 0 || n === 1;
}
function I({ scale: n, scaleX: o, scaleY: t }) {
  return !l(n) || !l(o) || !l(t);
}
const Z = [
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skewX",
  "skewY"
];
function M(n) {
  return I(n) || Y(n) || h(n);
}
function h(n) {
  return n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY;
}
function Y(n) {
  return y(n.x) || y(n.y);
}
function y(n) {
  return n && n !== "0%";
}
function A(n, o, t) {
  const i = n - t, s = o * i;
  return t + s;
}
function p(n, o, t, i, s) {
  return s !== void 0 && (n = A(n, s, i)), A(n, t, i) + o;
}
function x(n, o = 0, t = 1, i, s) {
  n.min = p(n.min, o, t, i, s), n.max = p(n.max, o, t, i, s);
}
function d(n, { x: o, y: t }) {
  x(n.x, o.translate, o.scale, o.originPoint), x(n.y, t.translate, t.scale, t.originPoint);
}
const E = 0.999999999999, N = 1.0000000000001;
function z(n, o, t, i = !1) {
  const s = t.length;
  if (!s)
    return;
  o.x = o.y = 1;
  let c, e;
  for (let r = 0; r < s; r++)
    c = t[r], e = c.projectionDelta, c.options.visualElement?.props.style?.display !== "contents" && (i === !0 && c.options.layoutScroll && c.scroll && c !== c.root && (u(n.x, -c.scroll.offset.x), u(n.y, -c.scroll.offset.y)), e && (o.x *= e.x.scale, o.y *= e.y.scale, d(n, e)), i && (i.path?.[r] || i) !== c && M(c.latestValues) && k(n, c.latestValues, c.layout?.layoutBox));
  o.x < N && o.x > E && (o.x = 1), o.y < N && o.y > E && (o.y = 1);
}
function u(n, o) {
  n.min += o, n.max += o;
}
function g(n, o, t, i, s = 0.5) {
  const c = a(n.min, n.max, s);
  x(n, o, t, c, i);
}
function T(n, o) {
  return typeof n == "string" ? parseFloat(n) / 100 * (o.max - o.min) : n;
}
function k(n, o, t) {
  const i = t ?? n;
  g(n.x, T(o.x, i.x), o.scaleX, o.scale, o.originX), g(n.y, T(o.y, i.y), o.scaleY, o.scale, o.originY);
}
const B = 1e-4, O = 1 - B, V = 1 + B, X = 0.01, j = 0 - X, F = 0 + X;
function m(n) {
  return n.max - n.min;
}
function q(n, o, t) {
  return Math.abs(n - o) <= t;
}
function L(n, o, t, i = 0.5) {
  n.origin = i, n.originPoint = a(o.min, o.max, n.origin), n.scale = m(t) / m(o), n.translate = a(t.min, t.max, n.origin) - n.originPoint, (n.scale >= O && n.scale <= V || isNaN(n.scale)) && (n.scale = 1), (n.translate >= j && n.translate <= F || isNaN(n.translate)) && (n.translate = 0);
}
function G(n, o, t, i) {
  L(n.x, o.x, t.x, i?.originX), L(n.y, o.y, t.y, i?.originY);
}
function P(n, o, t, i = 0) {
  const s = i ? a(t.min, t.max, i) : t.min;
  n.min = s + o.min, n.max = n.min + m(o);
}
function H(n, o, t, i) {
  P(n.x, o.x, t.x, i?.x), P(n.y, o.y, t.y, i?.y);
}
function _(n, o, t, i = 0) {
  const s = i ? a(t.min, t.max, i) : t.min;
  n.min = o.min - s, n.max = n.min + m(o);
}
function J(n, o, t, i) {
  _(n.x, o.x, t.x, i?.x), _(n.y, o.y, t.y, i?.y);
}
const D = (n) => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(n);
let f;
function R(n, o) {
  n.min = o(n.min), n.max = o(n.max);
}
function K(n) {
  f ?? (f = D("applewebkit/") && !D("chrome/") ? Math.round : C), R(n.x, f), R(n.y, f);
}
function Q(n) {
  return [n("x"), n("y")];
}
function U(n, o, t) {
  const i = w(n, t), { scroll: s } = o;
  return s && (u(i.x, s.offset.x), u(i.y, s.offset.y)), i;
}
const W = () => ({
  x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
  y: document.documentElement.scrollTop || document.body?.scrollTop || 0
});
export {
  Z as a,
  k as b,
  m as c,
  I as d,
  H as e,
  d as f,
  Y as g,
  M as h,
  J as i,
  z as j,
  G as k,
  h as l,
  q as m,
  Q as n,
  W as o,
  U as p,
  K as r,
  A as s,
  u as t
};
