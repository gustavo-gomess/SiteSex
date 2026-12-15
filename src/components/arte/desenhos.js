/**
 * Desenhos SVG dos produtos (usados quando o produto não tem foto).
 *
 * Este arquivo foi aproveitado da loja original já compilada: é só arte vetorial,
 * por isso ficou em JS com chamadas jsx() em vez de JSX. Para trocar o desenho de
 * um produto basta mudar o campo "art" dele no catálogo (ex.: art: "lipstick").
 *
 * Exporta: DesenhoProduto ({ kind, color, bg, view, className, title, label, brand }).
 */
/* eslint-disable */
// @ts-nocheck
import * as l from "react";
import * as M from "react/jsx-runtime";
import { cx as w } from "../../lib/formato";

var
  zn = (e) => {
    let t = parseInt(e.replace(`#`, ``), 16);
    return [(t >> 16) & 255, (t >> 8) & 255, t & 255];
  },
  L = (e, t) => {
    let [n, r, i] = zn(e),
      a = t > 0 ? 255 : 0,
      o = Math.abs(t),
      s = (e) =>
        Math.round(e + (a - e) * o)
          .toString(16)
          .padStart(2, `0`);
    return `#${s(n)}${s(r)}${s(i)}`;
  },
  Bn = (e) => {
    let [t, n, r] = zn(e);
    return t * 0.299 + n * 0.587 + r * 0.114 < 110;
  },
  Vn = {
    bra: [200, 220],
    bralette: [200, 235],
    set: [200, 190],
    body: [200, 250],
    slip: [200, 220],
    robe: [200, 200],
    pajama: [200, 170],
    panty: [200, 300],
    panty3: [200, 290],
    stockings: [170, 150],
    garter: [200, 220],
    mask: [200, 240],
    oil: [200, 300],
    candle: [200, 260],
    pebble: [200, 280],
    giftbox: [200, 250],
    lipstick: [200, 240],
    gloss: [200, 250],
    foundation: [200, 300],
    palette: [200, 320],
    blush: [200, 340],
    mascara: [220, 330],
    splash: [200, 320],
    lotion: [200, 250],
    polish: [200, 330],
    presson: [200, 280],
    ledlamp: [200, 320],
    nailfile: [200, 260],
    bullet: [200, 260],
  },
  Hn = [
    `oil`,
    `candle`,
    `pebble`,
    `giftbox`,
    `lipstick`,
    `gloss`,
    `foundation`,
    `palette`,
    `blush`,
    `mascara`,
    `splash`,
    `lotion`,
    `polish`,
    `presson`,
    `ledlamp`,
    `nailfile`,
    `bullet`,
  ],
  Un = [`slip`, `robe`, `pajama`, `body`];
function Wn({
  cx: e,
  y: t,
  brand: n,
  label: r,
  w: i = 64,
  ink: a = `#151112`,
  sub: o = `#4D4744`,
  font: s = `Cormorant Garamond, serif`,
}) {
  if (n)
    return (0, M.jsxs)(`g`, {
      children: [
        (0, M.jsx)(`text`, {
          x: e,
          y: t,
          textAnchor: `middle`,
          fontFamily: s,
          fontSize: `21`,
          fill: a,
          children: n,
        }),
        (0, M.jsx)(`line`, {
          x1: e - 16,
          y1: t + 9,
          x2: e + 16,
          y2: t + 9,
          stroke: `#7A1F3A`,
          strokeWidth: `1`,
        }),
        r &&
          (0, M.jsx)(`text`, {
            x: e,
            y: t + 26,
            textAnchor: `middle`,
            fontFamily: `Manrope, sans-serif`,
            fontSize: `8.5`,
            fill: o,
            children: r,
          }),
      ],
    });
  let c = (r ?? ``).split(` `),
    l =
      c.length > 1 && (r ?? ``).length > 11
        ? [
            c.slice(0, Math.ceil(c.length / 2)).join(` `),
            c.slice(Math.ceil(c.length / 2)).join(` `),
          ]
        : [r ?? ``],
    u = Math.min(17, (i * 1.9) / Math.max(...l.map((e) => e.length), 1));
  return (0, M.jsxs)(`g`, {
    children: [
      l.map((n, r) =>
        (0, M.jsx)(
          `text`,
          {
            x: e,
            y: t + 6 + r * (u + 2),
            textAnchor: `middle`,
            fontFamily: s,
            fontStyle: `italic`,
            fontSize: u,
            fill: a,
            children: n,
          },
          r,
        ),
      ),
      (0, M.jsx)(`line`, {
        x1: e - 14,
        y1: t + 14 + (l.length - 1) * (u + 2),
        x2: e + 14,
        y2: t + 14 + (l.length - 1) * (u + 2),
        stroke: `#7A1F3A`,
        strokeWidth: `1`,
      }),
    ],
  });
}
var Gn = ({ d: e, color: t, w: n = 5, gap: r = 7 }) =>
  (0, M.jsx)(`path`, {
    d: e,
    fill: `none`,
    stroke: t,
    strokeWidth: n,
    strokeLinecap: `round`,
    strokeDasharray: `0.1 ${r}`,
  });
function Kn({ x: e, balconet: t = !1 }) {
  let { c: n, lc: r, ids: i, seam: a } = e,
    o = t
      ? `M200 250 C190 222 160 212 110 220 C108 250 126 274 158 276 C182 278 196 268 200 250 Z`
      : `M200 238 C188 200 158 182 118 190 C108 218 116 258 152 268 C176 274 194 262 200 238 Z`,
    s = t
      ? `M200 250 C210 222 240 212 290 220 C292 250 274 274 242 276 C218 278 204 268 200 250 Z`
      : `M200 238 C212 200 242 182 282 190 C292 218 284 258 248 268 C224 274 206 262 200 238 Z`,
    c = t
      ? `M110 220 C160 212 190 222 200 250`
      : `M118 190 C158 182 188 200 200 238`,
    l = t
      ? `M290 220 C240 212 210 222 200 250`
      : `M282 190 C242 182 212 200 200 238`;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: t ? `M120 112 L114 222` : `M150 110 L122 194`,
        stroke: L(n, -0.15),
        strokeWidth: `4`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: t ? `M280 112 L286 222` : `M250 110 L278 194`,
        stroke: L(n, -0.15),
        strokeWidth: `4`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`rect`, {
        x: t ? 113 : 136,
        y: `146`,
        width: `10`,
        height: `6`,
        rx: `2`,
        fill: `#C9A86A`,
        transform: t ? `` : `rotate(-20 141 149)`,
      }),
      (0, M.jsx)(`rect`, {
        x: t ? 278 : 254,
        y: `146`,
        width: `10`,
        height: `6`,
        rx: `2`,
        fill: `#C9A86A`,
        transform: t ? `` : `rotate(20 259 149)`,
      }),
      (0, M.jsx)(`path`, {
        d: `M108 256 C130 276 170 288 200 274 C230 288 270 276 292 256 L296 278 C272 298 232 306 200 294 C168 306 128 298 104 278 Z`,
        fill: `url(#${i.silk})`,
      }),
      (0, M.jsx)(`path`, { d: o, fill: `url(#${i.silk})` }),
      (0, M.jsx)(`path`, { d: s, fill: `url(#${i.silk})` }),
      (0, M.jsx)(`path`, { d: o, fill: `url(#${i.lace})`, opacity: `.9` }),
      (0, M.jsx)(`path`, { d: s, fill: `url(#${i.lace})`, opacity: `.9` }),
      (0, M.jsx)(`path`, {
        d: t
          ? `M156 220 C160 240 162 258 160 276`
          : `M160 190 C166 220 168 246 168 270`,
        stroke: a,
        strokeWidth: `1.5`,
        fill: `none`,
        opacity: `.5`,
      }),
      (0, M.jsx)(`path`, {
        d: t
          ? `M244 220 C240 240 238 258 240 276`
          : `M240 190 C234 220 232 246 232 270`,
        stroke: a,
        strokeWidth: `1.5`,
        fill: `none`,
        opacity: `.5`,
      }),
      (0, M.jsx)(Gn, { d: c, color: r }),
      (0, M.jsx)(Gn, { d: l, color: r }),
      (0, M.jsx)(`ellipse`, {
        cx: `193`,
        cy: t ? 256 : 246,
        rx: `7`,
        ry: `4`,
        fill: r,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `207`,
        cy: t ? 256 : 246,
        rx: `7`,
        ry: `4`,
        fill: r,
      }),
      (0, M.jsx)(`circle`, {
        cx: `200`,
        cy: t ? 256 : 246,
        r: `3`,
        fill: L(r, -0.1),
      }),
    ],
  });
}
function qn({ x: e }) {
  let { c: t, lc: n, ids: r } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M118 250 C160 262 240 262 282 250 L280 268 C262 300 236 330 222 368 C216 384 208 392 200 392 C192 392 184 384 178 368 C164 330 138 300 120 268 Z`,
        fill: `url(#${r.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M118 250 L120 268 C138 300 164 330 178 368 L196 340 C176 314 150 290 134 258 Z`,
        fill: `url(#${r.lace})`,
        opacity: `.95`,
      }),
      (0, M.jsx)(`path`, {
        d: `M282 250 L280 268 C262 300 236 330 222 368 L204 340 C224 314 250 290 266 258 Z`,
        fill: `url(#${r.lace})`,
        opacity: `.95`,
      }),
      (0, M.jsx)(`path`, {
        d: `M118 250 C160 262 240 262 282 250`,
        stroke: L(t, -0.25),
        strokeWidth: `7`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(Gn, { d: `M120 268 C138 300 164 330 178 368`, color: n }),
      (0, M.jsx)(Gn, { d: `M280 268 C262 300 236 330 222 368`, color: n }),
      (0, M.jsx)(`ellipse`, {
        cx: `194`,
        cy: `266`,
        rx: `6`,
        ry: `3.5`,
        fill: n,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `206`,
        cy: `266`,
        rx: `6`,
        ry: `3.5`,
        fill: n,
      }),
      (0, M.jsx)(`circle`, {
        cx: `200`,
        cy: `266`,
        r: `2.6`,
        fill: L(n, -0.1),
      }),
    ],
  });
}
function Jn({ x: e }) {
  let { c: t, lc: n, ids: r, seam: i } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M150 110 L130 198`,
        stroke: L(t, -0.15),
        strokeWidth: `3.5`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: `M250 110 L270 198`,
        stroke: L(t, -0.15),
        strokeWidth: `3.5`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: `M126 196 C150 186 186 200 200 236 C214 200 250 186 274 196 C280 230 270 262 260 290 C252 316 254 340 266 362 C272 380 248 424 222 452 C214 460 186 460 178 452 C152 424 128 380 134 362 C146 340 148 316 140 290 C130 262 120 230 126 196 Z`,
        fill: `url(#${r.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M126 196 C150 186 186 200 200 236 C190 262 176 272 152 274 C130 262 122 230 126 196 Z`,
        fill: `url(#${r.lace})`,
        opacity: `.9`,
      }),
      (0, M.jsx)(`path`, {
        d: `M274 196 C250 186 214 200 200 236 C210 262 224 272 248 274 C270 262 278 230 274 196 Z`,
        fill: `url(#${r.lace})`,
        opacity: `.9`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 236 L200 330`,
        stroke: i,
        strokeWidth: `1.5`,
        opacity: `.45`,
      }),
      (0, M.jsx)(`path`, {
        d: `M146 300 C176 314 224 314 254 300`,
        stroke: i,
        strokeWidth: `1.5`,
        fill: `none`,
        opacity: `.4`,
      }),
      (0, M.jsx)(`path`, {
        d: `M150 230 C160 280 170 330 168 400`,
        stroke: `#fff`,
        strokeWidth: `10`,
        opacity: `.08`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(Gn, { d: `M126 196 C150 186 186 200 200 236`, color: n }),
      (0, M.jsx)(Gn, { d: `M274 196 C250 186 214 200 200 236`, color: n }),
      (0, M.jsx)(Gn, {
        d: `M266 362 C272 380 248 424 222 452`,
        color: n,
        w: 4,
      }),
      (0, M.jsx)(Gn, {
        d: `M134 362 C128 380 152 424 178 452`,
        color: n,
        w: 4,
      }),
    ],
  });
}
function Yn() {
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M200 76 C200 62 186 56 186 46 C186 36 196 32 202 34 C210 37 212 46 206 50`,
        stroke: `#B9A27C`,
        strokeWidth: `3`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 74 L128 106 C122 109 124 114 130 114 L270 114 C276 114 278 109 272 106 Z`,
        fill: `#B4936E`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 74 L128 106 C122 109 124 114 130 114 L270 114`,
        fill: `none`,
        stroke: `#D4B892`,
        strokeWidth: `1.5`,
        opacity: `.8`,
      }),
    ],
  });
}
function Xn({ x: e }) {
  let { c: t, lc: n, ids: r } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M156 194 L160 112`,
        stroke: L(t, -0.15),
        strokeWidth: `3`,
      }),
      (0, M.jsx)(`path`, {
        d: `M244 194 L240 112`,
        stroke: L(t, -0.15),
        strokeWidth: `3`,
      }),
      (0, M.jsx)(`path`, {
        d: `M152 190 C172 200 188 214 200 228 C212 214 228 200 248 190 C258 230 256 262 252 290 C268 360 292 420 304 456 C262 468 138 468 96 456 C108 420 132 360 148 290 C144 262 142 230 152 190 Z`,
        fill: `url(#${r.silk})`,
      }),
      [150, 180, 214, 246].map((e, t) =>
        (0, M.jsx)(
          `path`,
          {
            d: `M${e + 8} 300 C${e + 2} 360 ${e - 6 + t * 4} 410 ${e - 14 + t * 9} 460`,
            stroke: t % 2 ? `#fff` : `#000`,
            strokeWidth: t % 2 ? 10 : 6,
            opacity: t % 2 ? 0.1 : 0.08,
            fill: `none`,
            strokeLinecap: `round`,
          },
          t,
        ),
      ),
      (0, M.jsx)(`path`, {
        d: `M152 190 C172 200 188 214 200 228 C212 214 228 200 248 190 L250 214 C232 220 216 232 200 250 C184 232 168 220 150 214 Z`,
        fill: `url(#${r.lace})`,
      }),
      (0, M.jsx)(Gn, {
        d: `M150 214 C168 220 184 232 200 250 C216 232 232 220 250 214`,
        color: n,
      }),
      (0, M.jsx)(Gn, {
        d: `M96 456 C138 468 262 468 304 456`,
        color: n,
        w: 6,
        gap: 9,
      }),
    ],
  });
}
function Zn({ x: e }) {
  let { c: t, lc: n, ids: r } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M132 112 L268 112 L336 168 L350 296 L296 306 L278 214 L294 458 L106 458 L122 214 L104 306 L50 296 L64 168 Z`,
        fill: `url(#${r.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M278 214 L296 306 M122 214 L104 306`,
        stroke: `#000`,
        opacity: `.12`,
        strokeWidth: `2`,
      }),
      (0, M.jsx)(`path`, {
        d: `M296 306 L350 296 M50 296 L104 306`,
        stroke: n,
        strokeWidth: `10`,
        opacity: `.55`,
      }),
      (0, M.jsx)(`path`, {
        d: `M232 112 C224 190 212 250 186 300 L186 458`,
        stroke: L(t, -0.08),
        strokeWidth: `2`,
        fill: `none`,
      }),
      (0, M.jsx)(`path`, {
        d: `M168 112 C176 190 196 250 222 300`,
        stroke: n,
        strokeWidth: `18`,
        fill: `none`,
        opacity: `.55`,
      }),
      (0, M.jsx)(`path`, {
        d: `M232 112 C224 190 208 250 190 296`,
        stroke: n,
        strokeWidth: `18`,
        fill: `none`,
        opacity: `.55`,
      }),
      (0, M.jsx)(Gn, {
        d: `M178 112 C186 190 204 246 228 296`,
        color: n,
        w: 4,
      }),
      (0, M.jsx)(Gn, {
        d: `M222 112 C214 190 200 244 184 290`,
        color: n,
        w: 4,
      }),
      (0, M.jsx)(`path`, {
        d: `M150 140 C170 240 176 360 168 456`,
        stroke: `#fff`,
        strokeWidth: `12`,
        opacity: `.08`,
        fill: `none`,
      }),
      (0, M.jsx)(`rect`, {
        x: `120`,
        y: `296`,
        width: `160`,
        height: `16`,
        rx: `3`,
        fill: L(t, -0.12),
      }),
      (0, M.jsx)(`path`, {
        d: `M214 304 C226 330 222 370 230 400 L242 398 C236 370 240 330 226 304 Z`,
        fill: L(t, -0.1),
      }),
      (0, M.jsx)(`path`, {
        d: `M210 304 C206 336 196 366 194 392 L206 394 C210 366 218 336 218 304 Z`,
        fill: L(t, -0.18),
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `214`,
        cy: `304`,
        rx: `12`,
        ry: `9`,
        fill: L(t, -0.15),
      }),
      (0, M.jsx)(`path`, {
        d: `M106 458 L294 458`,
        stroke: n,
        strokeWidth: `8`,
        opacity: `.5`,
      }),
    ],
  });
}
function Qn({ x: e }) {
  let { c: t, ids: n, dark: r } = e,
    i = r ? `#F3ECE3` : t === `#F6EFE7` ? `#151112` : `#F3ECE3`;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M134 112 L104 130 L82 300 L112 306 L132 206 Z`,
        fill: `url(#${n.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M266 112 L296 130 L318 300 L288 306 L268 206 Z`,
        fill: `url(#${n.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M82 300 L112 306 M318 300 L288 306`,
        stroke: i,
        strokeWidth: `4`,
      }),
      (0, M.jsx)(`path`, {
        d: `M134 112 L266 112 L274 336 L126 336 Z`,
        fill: `url(#${n.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 150 L200 336`,
        stroke: i,
        strokeWidth: `2.5`,
      }),
      [176, 216, 256, 296].map((e) =>
        (0, M.jsx)(
          `circle`,
          { cx: `207`, cy: e, r: `3.2`, fill: i, opacity: `.9` },
          e,
        ),
      ),
      (0, M.jsx)(`path`, {
        d: `M166 112 L200 156 L184 168 L152 118 Z`,
        fill: L(t, -0.06),
        stroke: i,
        strokeWidth: `2.5`,
        strokeLinejoin: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: `M234 112 L200 156 L216 168 L248 118 Z`,
        fill: L(t, -0.06),
        stroke: i,
        strokeWidth: `2.5`,
        strokeLinejoin: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: `M222 182 h32 v26 h-32 Z`,
        fill: `none`,
        stroke: i,
        strokeWidth: `2.5`,
      }),
      (0, M.jsx)(`path`, {
        d: `M126 336 L274 336`,
        stroke: i,
        strokeWidth: `3`,
      }),
      (0, M.jsx)(`path`, {
        d: `M150 140 C156 220 156 280 150 330`,
        stroke: `#fff`,
        strokeWidth: `12`,
        opacity: `.1`,
        fill: `none`,
      }),
      (0, M.jsxs)(`g`, {
        children: [
          (0, M.jsx)(`rect`, {
            x: `112`,
            y: `388`,
            width: `200`,
            height: `62`,
            rx: `10`,
            fill: L(t, -0.08),
          }),
          (0, M.jsx)(`rect`, {
            x: `104`,
            y: `372`,
            width: `200`,
            height: `58`,
            rx: `10`,
            fill: `url(#${n.silk})`,
          }),
          (0, M.jsx)(`path`, {
            d: `M104 420 h200`,
            stroke: i,
            strokeWidth: `3`,
          }),
          (0, M.jsx)(`path`, {
            d: `M104 384 h200`,
            stroke: `#000`,
            opacity: `.1`,
            strokeWidth: `5`,
          }),
        ],
      }),
    ],
  });
}
function $n({ x: e }) {
  let { c: t, lc: n, ids: r } = e,
    i = (e, i, a) =>
      (0, M.jsxs)(`g`, {
        transform: `translate(${e} ${i}) rotate(${a})`,
        children: [
          (0, M.jsx)(`path`, {
            d: `M0 0 L72 0 L68 230 C66 280 60 320 58 350 C58 370 68 380 94 386 C114 390 114 410 94 412 L30 412 C8 412 2 396 6 370 L4 230 Z`,
            fill: `url(#${r.sheer})`,
            stroke: L(t, -0.1),
            strokeOpacity: `.5`,
          }),
          (0, M.jsx)(`path`, {
            d: `M36 50 L34 380`,
            stroke: L(t, -0.3),
            strokeWidth: `1.6`,
            opacity: `.6`,
          }),
          (0, M.jsx)(`path`, {
            d: `M0 0 L72 0 L71.5 50 L0.5 50 Z`,
            fill: t,
            opacity: `.75`,
          }),
          (0, M.jsx)(`path`, {
            d: `M0 0 L72 0 L71.5 50 L0.5 50 Z`,
            fill: `url(#${r.lace})`,
          }),
          (0, M.jsx)(Gn, { d: `M1 51 L71 51`, color: n, w: 6, gap: 8 }),
          (0, M.jsx)(`path`, {
            d: `M14 70 C12 160 14 240 20 330`,
            stroke: `#fff`,
            strokeWidth: `6`,
            opacity: `.18`,
            fill: `none`,
            strokeLinecap: `round`,
          }),
        ],
      });
  return (0, M.jsxs)(`g`, { children: [i(112, 54, -4), i(208, 66, 3)] });
}
function er({ x: e }) {
  let { c: t, lc: n, ids: r } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      [124, 166, 234, 276].map((e, n) =>
        (0, M.jsxs)(
          `g`,
          {
            children: [
              (0, M.jsx)(`path`, {
                d: `M${e} ${n === 0 || n === 3 ? 206 : 218} L${e + (n < 2 ? -6 : 6)} 380`,
                stroke: L(t, -0.1),
                strokeWidth: `5`,
              }),
              (0, M.jsx)(`rect`, {
                x: e + (n < 2 ? -13 : -1),
                y: `376`,
                width: `14`,
                height: `22`,
                rx: `3`,
                fill: `#C9A86A`,
              }),
              (0, M.jsx)(`rect`, {
                x: e + (n < 2 ? -10 : 2),
                y: `380`,
                width: `8`,
                height: `8`,
                rx: `2`,
                fill: `#E6CF9E`,
              }),
            ],
          },
          n,
        ),
      ),
      (0, M.jsx)(`path`, {
        d: `M90 160 C140 190 260 190 310 160 L314 200 C262 232 138 232 86 200 Z`,
        fill: `url(#${r.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M90 160 C140 190 260 190 310 160 L311 174 C260 204 140 204 89 174 Z`,
        fill: `url(#${r.lace})`,
      }),
      (0, M.jsx)(Gn, { d: `M90 160 C140 190 260 190 310 160`, color: n }),
      (0, M.jsx)(`ellipse`, {
        cx: `190`,
        cy: `206`,
        rx: `11`,
        ry: `6`,
        fill: `#C9A86A`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `210`,
        cy: `206`,
        rx: `11`,
        ry: `6`,
        fill: `#C9A86A`,
      }),
      (0, M.jsx)(`circle`, { cx: `200`, cy: `206`, r: `4`, fill: `#E6CF9E` }),
    ],
  });
}
function tr({ x: e }) {
  let { c: t, lc: n, ids: r } = e,
    i = `M80 240 C80 200 140 190 200 214 C260 190 320 200 320 240 C320 286 262 300 230 286 C214 278 206 268 200 268 C194 268 186 278 170 286 C138 300 80 286 80 240 Z`;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M82 232 C40 214 46 166 112 150 C170 136 230 136 288 150 C354 166 360 214 318 232`,
        stroke: L(t, -0.2),
        strokeWidth: `11`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`path`, { d: i, fill: `url(#${r.silk})` }),
      (0, M.jsx)(`path`, {
        d: i,
        fill: `none`,
        stroke: n,
        strokeWidth: `5`,
        opacity: `.8`,
      }),
      (0, M.jsx)(`path`, {
        d: `M110 228 C140 214 170 214 186 232 M290 228 C260 214 230 214 214 232`,
        stroke: `#fff`,
        strokeWidth: `5`,
        opacity: `.22`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`path`, {
        d: `M120 262 C140 270 160 270 176 262 M224 262 C240 270 260 270 280 262`,
        stroke: `#000`,
        strokeWidth: `2`,
        opacity: `.18`,
        fill: `none`,
      }),
    ],
  });
}
function nr({ x: e, label: t = `óleo de massagem` }) {
  let { c: n, ids: r } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M184 166 L216 166 L218 196 C248 204 256 214 256 240 L256 410 C256 426 246 434 230 434 L170 434 C154 434 144 426 144 410 L144 240 C144 214 152 204 182 196 Z`,
        fill: `url(#${r.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M150 260 L250 260 L250 410 C250 422 242 428 230 428 L170 428 C158 428 150 422 150 410 Z`,
        fill: L(n, -0.18),
        opacity: `.45`,
      }),
      (0, M.jsx)(`rect`, {
        x: `176`,
        y: `112`,
        width: `48`,
        height: `58`,
        rx: `8`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `176`,
        y: `112`,
        width: `48`,
        height: `10`,
        rx: `4`,
        fill: `#C9A86A`,
      }),
      (0, M.jsx)(`rect`, {
        x: `164`,
        y: `282`,
        width: `72`,
        height: `92`,
        rx: `4`,
        fill: `#F6EFE7`,
      }),
      (0, M.jsx)(Wn, { cx: 200, y: 316, brand: e.brand, label: t }),
      (0, M.jsx)(`rect`, {
        x: `156`,
        y: `214`,
        width: `8`,
        height: `200`,
        rx: `4`,
        fill: `#fff`,
        opacity: `.28`,
      }),
    ],
  });
}
function rr({ x: e }) {
  let { c: t, ids: n } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`circle`, {
        cx: `200`,
        cy: `200`,
        r: `90`,
        fill: `url(#${n.glow})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M110 260 L110 404 C110 420 150 430 200 430 C250 430 290 420 290 404 L290 260 Z`,
        fill: `#EFE6DA`,
      }),
      (0, M.jsx)(`path`, {
        d: `M110 260 L110 404 C110 420 150 430 200 430 L200 260 Z`,
        fill: `#fff`,
        opacity: `.18`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `260`,
        rx: `90`,
        ry: `20`,
        fill: `#D9CDBE`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `262`,
        rx: `82`,
        ry: `16`,
        fill: t,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `190`,
        cy: `258`,
        rx: `40`,
        ry: `6`,
        fill: `#fff`,
        opacity: `.25`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 262 L200 236`,
        stroke: `#2A1F1F`,
        strokeWidth: `2.5`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 176 C214 200 216 222 200 238 C184 222 186 200 200 176 Z`,
        fill: `url(#${n.flame})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 206 C206 218 206 228 200 234 C194 228 194 218 200 206 Z`,
        fill: `#fff`,
        opacity: `.85`,
      }),
      (0, M.jsx)(`rect`, {
        x: `110`,
        y: `316`,
        width: `180`,
        height: `58`,
        fill: `#7A1F3A`,
      }),
      (0, M.jsx)(Wn, {
        cx: 200,
        y: 342,
        brand: e.brand,
        label: e.label ?? `vela de massagem`,
        ink: `#F6EFE7`,
        sub: `#F1E4D8`,
        w: 110,
      }),
    ],
  });
}
function ir({ x: e }) {
  let { ids: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `420`,
        rx: `120`,
        ry: `22`,
        fill: `#000`,
        opacity: `.06`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `412`,
        rx: `110`,
        ry: `20`,
        fill: `#F6EFE7`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `408`,
        rx: `96`,
        ry: `14`,
        fill: `#EDE3D8`,
      }),
      (0, M.jsxs)(`g`, {
        transform: `rotate(-24 200 290)`,
        children: [
          (0, M.jsx)(`path`, {
            d: `M200 150 C268 150 298 220 294 300 C290 378 250 426 200 426 C150 426 110 378 106 300 C102 220 132 150 200 150 Z`,
            fill: `url(#${t.silk})`,
          }),
          (0, M.jsx)(`ellipse`, {
            cx: `170`,
            cy: `230`,
            rx: `28`,
            ry: `60`,
            fill: `#fff`,
            opacity: `.2`,
          }),
          (0, M.jsx)(`circle`, {
            cx: `200`,
            cy: `330`,
            r: `7`,
            fill: `#fff`,
            opacity: `.55`,
          }),
          (0, M.jsx)(`circle`, {
            cx: `200`,
            cy: `356`,
            r: `5`,
            fill: `#fff`,
            opacity: `.45`,
          }),
          (0, M.jsx)(`circle`, {
            cx: `200`,
            cy: `304`,
            r: `5`,
            fill: `#fff`,
            opacity: `.45`,
          }),
          (0, M.jsx)(`circle`, {
            cx: `200`,
            cy: `404`,
            r: `3`,
            fill: `#C9A86A`,
          }),
        ],
      }),
    ],
  });
}
function ar({ x: e }) {
  let { c: t, ids: n } = e,
    r = `#D9BBA3`;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`rect`, {
        x: `100`,
        y: `262`,
        width: `200`,
        height: `168`,
        rx: `4`,
        fill: `url(#${n.silk})`,
      }),
      (0, M.jsx)(`rect`, {
        x: `100`,
        y: `262`,
        width: `200`,
        height: `14`,
        fill: `#000`,
        opacity: `.15`,
      }),
      (0, M.jsx)(`rect`, {
        x: `88`,
        y: `228`,
        width: `224`,
        height: `40`,
        rx: `4`,
        fill: L(t, 0.08),
      }),
      (0, M.jsx)(`rect`, {
        x: `186`,
        y: `228`,
        width: `28`,
        height: `202`,
        fill: r,
      }),
      (0, M.jsx)(`rect`, {
        x: `88`,
        y: `236`,
        width: `224`,
        height: `22`,
        fill: r,
        opacity: `0`,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 228 C170 190 128 196 140 222 C148 238 180 234 200 228 Z`,
        fill: r,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 228 C230 190 272 196 260 222 C252 238 220 234 200 228 Z`,
        fill: r,
      }),
      (0, M.jsx)(`path`, {
        d: `M200 228 C188 250 176 270 170 290 M200 228 C212 250 226 272 234 292`,
        stroke: r,
        strokeWidth: `9`,
        strokeLinecap: `round`,
        fill: `none`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `228`,
        rx: `12`,
        ry: `9`,
        fill: L(r, -0.12),
      }),
      (0, M.jsx)(`path`, {
        d: `M150 210 C156 220 162 222 168 222`,
        stroke: L(r, -0.25),
        strokeWidth: `1.5`,
        fill: `none`,
      }),
      (0, M.jsxs)(`g`, {
        transform: `rotate(10 290 330)`,
        children: [
          (0, M.jsx)(`rect`, {
            x: `262`,
            y: `320`,
            width: `68`,
            height: `44`,
            rx: `3`,
            fill: `#F6EFE7`,
          }),
          (0, M.jsx)(`text`, {
            x: `296`,
            y: `347`,
            textAnchor: `middle`,
            fontFamily: `Cormorant Garamond, serif`,
            fontStyle: `italic`,
            fontSize: `15`,
            fill: `#7A1F3A`,
            children: `para você`,
          }),
        ],
      }),
      (0, M.jsx)(`path`, {
        d: `M260 268 C268 290 274 304 280 322`,
        stroke: `#C9A86A`,
        strokeWidth: `1.5`,
        fill: `none`,
      }),
    ],
  });
}
function or({ x: e, make: t }) {
  let n = e.dark
      ? [`#3A2A2E`, `#7A1F3A`, `#151112`]
      : [`#F3ECE3`, `#C79F84`, `#D9BBA3`],
    r = [
      `translate(-62 -30) rotate(-12 200 320) translate(200 320) scale(.78) translate(-200 -320)`,
      `translate(62 -20) rotate(12 200 320) translate(200 320) scale(.78) translate(-200 -320)`,
      `translate(0 40) translate(200 320) scale(.82) translate(-200 -320)`,
    ];
  return (0, M.jsx)(`g`, {
    children: n.map((e, n) =>
      (0, M.jsx)(
        `g`,
        { transform: r[n], children: (0, M.jsx)(qn, { x: t(e) }) },
        n,
      ),
    ),
  });
}
var sr = (e) => `url(#${e})`;
function cr({ x: e }) {
  let { ids: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsxs)(`g`, {
        transform: `rotate(-8 300 420)`,
        children: [
          (0, M.jsx)(`rect`, {
            x: `246`,
            y: `384`,
            width: `118`,
            height: `54`,
            rx: `10`,
            fill: `#1C1517`,
          }),
          (0, M.jsx)(`rect`, {
            x: `246`,
            y: `384`,
            width: `16`,
            height: `54`,
            rx: `4`,
            fill: sr(t.gold),
          }),
          (0, M.jsx)(`rect`, {
            x: `262`,
            y: `392`,
            width: `96`,
            height: `6`,
            rx: `3`,
            fill: `#fff`,
            opacity: `.15`,
          }),
        ],
      }),
      (0, M.jsx)(`rect`, {
        x: `166`,
        y: `300`,
        width: `68`,
        height: `140`,
        rx: `8`,
        fill: sr(t.gold),
      }),
      (0, M.jsx)(`rect`, {
        x: `166`,
        y: `352`,
        width: `68`,
        height: `6`,
        fill: `#000`,
        opacity: `.12`,
      }),
      (0, M.jsx)(`rect`, {
        x: `172`,
        y: `262`,
        width: `56`,
        height: `42`,
        rx: `4`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`path`, {
        d: `M178 266 L178 206 C178 190 194 168 222 158 L222 266 Z`,
        fill: `url(#${t.silk})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M186 262 L186 210 C186 198 194 186 202 180`,
        stroke: `#fff`,
        strokeWidth: `6`,
        opacity: `.3`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`rect`, {
        x: `176`,
        y: `312`,
        width: `8`,
        height: `118`,
        rx: `4`,
        fill: `#fff`,
        opacity: `.35`,
      }),
    ],
  });
}
function lr({ x: e }) {
  let { c: t, ids: n } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M70 430 C60 400 90 380 120 392 C150 404 140 436 110 440 C90 442 76 440 70 430 Z`,
        fill: t,
        opacity: `.85`,
      }),
      (0, M.jsx)(`ellipse`, {
        cx: `104`,
        cy: `404`,
        rx: `14`,
        ry: `6`,
        fill: `#fff`,
        opacity: `.5`,
      }),
      (0, M.jsx)(`rect`, {
        x: `174`,
        y: `228`,
        width: `52`,
        height: `212`,
        rx: `24`,
        fill: `url(#${n.silk})`,
        opacity: `.92`,
      }),
      (0, M.jsx)(`rect`, {
        x: `174`,
        y: `228`,
        width: `52`,
        height: `212`,
        rx: `24`,
        fill: `none`,
        stroke: `#fff`,
        strokeOpacity: `.6`,
        strokeWidth: `2`,
      }),
      (0, M.jsx)(`rect`, {
        x: `184`,
        y: `246`,
        width: `7`,
        height: `176`,
        rx: `3.5`,
        fill: `#fff`,
        opacity: `.55`,
      }),
      (0, M.jsx)(`rect`, {
        x: `180`,
        y: `112`,
        width: `40`,
        height: `124`,
        rx: `10`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `180`,
        y: `222`,
        width: `40`,
        height: `14`,
        fill: sr(n.gold),
      }),
      (0, M.jsx)(`rect`, {
        x: `186`,
        y: `122`,
        width: `5`,
        height: `96`,
        rx: `2.5`,
        fill: `#fff`,
        opacity: `.18`,
      }),
      (0, M.jsx)(`text`, {
        x: `200`,
        y: `350`,
        textAnchor: `middle`,
        fontFamily: `Fraunces, serif`,
        fontStyle: `italic`,
        fontSize: `13`,
        fill: `#fff`,
        transform: `rotate(-90 200 350)`,
        children: `glass lips`,
      }),
    ],
  });
}
function ur({ x: e }) {
  let { ids: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`rect`, {
        x: `140`,
        y: `214`,
        width: `120`,
        height: `222`,
        rx: `20`,
        fill: `#fff`,
        opacity: `.45`,
        stroke: `#fff`,
        strokeWidth: `2`,
      }),
      (0, M.jsx)(`rect`, {
        x: `150`,
        y: `244`,
        width: `100`,
        height: `184`,
        rx: `12`,
        fill: `url(#${t.silk})`,
      }),
      (0, M.jsx)(`rect`, {
        x: `186`,
        y: `186`,
        width: `28`,
        height: `30`,
        fill: sr(t.gold),
      }),
      (0, M.jsx)(`rect`, {
        x: `168`,
        y: `152`,
        width: `64`,
        height: `36`,
        rx: `8`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `228`,
        y: `160`,
        width: `40`,
        height: `12`,
        rx: `4`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `164`,
        y: `300`,
        width: `72`,
        height: `62`,
        rx: `4`,
        fill: `#FFF8F4`,
        opacity: `.92`,
      }),
      (0, M.jsx)(Wn, {
        cx: 200,
        y: 326,
        brand: e.brand,
        label: e.label ?? `pele de seda`,
        ink: `#2B1A21`,
        font: `Fraunces, serif`,
        w: 66,
      }),
      (0, M.jsx)(`rect`, {
        x: `148`,
        y: `226`,
        width: `8`,
        height: `198`,
        rx: `4`,
        fill: `#fff`,
        opacity: `.5`,
      }),
    ],
  });
}
function dr({ x: e }) {
  let { c: t, ids: n } = e,
    r = [
      L(t, 0.55),
      L(t, 0.3),
      t,
      L(t, -0.25),
      `#E8C39E`,
      `#D49A6A`,
      `#B5674D`,
      `#6E3A2E`,
      `#F3DCCB`,
      `#C98B8B`,
      `#9C4F5E`,
      `#3D2526`,
    ];
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`rect`, {
        x: `84`,
        y: `80`,
        width: `232`,
        height: `166`,
        rx: `18`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `98`,
        y: `94`,
        width: `204`,
        height: `138`,
        rx: `10`,
        fill: `url(#${n.mirror})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M120 100 L170 100 L118 220 L104 220 Z`,
        fill: `#fff`,
        opacity: `.25`,
      }),
      (0, M.jsx)(`rect`, {
        x: `84`,
        y: `252`,
        width: `232`,
        height: `186`,
        rx: `18`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `84`,
        y: `248`,
        width: `232`,
        height: `8`,
        fill: sr(n.gold),
      }),
      r.map((e, t) => {
        let r = t % 4,
          i = Math.floor(t / 4);
        return (0, M.jsxs)(
          `g`,
          {
            children: [
              (0, M.jsx)(`rect`, {
                x: 104 + r * 50,
                y: 272 + i * 52,
                width: `42`,
                height: `42`,
                rx: `8`,
                fill: e,
              }),
              (0, M.jsx)(`rect`, {
                x: 104 + r * 50,
                y: 272 + i * 52,
                width: `42`,
                height: `42`,
                rx: `8`,
                fill: `url(#${n.light})`,
                opacity: t % 3 == 0 ? 0.9 : 0.4,
              }),
            ],
          },
          t,
        );
      }),
    ],
  });
}
function fr({ x: e }) {
  let { c: t, ids: n } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`circle`, { cx: `200`, cy: `178`, r: `98`, fill: `#1C1517` }),
      (0, M.jsx)(`circle`, {
        cx: `200`,
        cy: `178`,
        r: `84`,
        fill: `url(#${n.mirror})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M150 120 L190 110 L130 230 L118 212 Z`,
        fill: `#fff`,
        opacity: `.25`,
      }),
      (0, M.jsx)(`rect`, {
        x: `182`,
        y: `268`,
        width: `36`,
        height: `14`,
        rx: `4`,
        fill: sr(n.gold),
      }),
      (0, M.jsx)(`circle`, { cx: `200`, cy: `350`, r: `100`, fill: `#1C1517` }),
      (0, M.jsx)(`circle`, {
        cx: `200`,
        cy: `350`,
        r: `100`,
        fill: `none`,
        stroke: sr(n.gold),
        strokeWidth: `5`,
      }),
      (0, M.jsx)(`circle`, { cx: `200`, cy: `350`, r: `80`, fill: t }),
      (0, M.jsx)(`circle`, {
        cx: `200`,
        cy: `350`,
        r: `80`,
        fill: `url(#${n.light})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M150 350 C170 320 230 320 250 350 M160 372 C180 350 220 350 240 372`,
        stroke: `#fff`,
        strokeWidth: `3`,
        opacity: `.22`,
        fill: `none`,
      }),
    ],
  });
}
function pr({ x: e }) {
  let { ids: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`rect`, {
        x: `170`,
        y: `150`,
        width: `56`,
        height: `286`,
        rx: `24`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `170`,
        y: `290`,
        width: `56`,
        height: `16`,
        fill: sr(t.gold),
      }),
      (0, M.jsx)(`rect`, {
        x: `180`,
        y: `166`,
        width: `8`,
        height: `250`,
        rx: `4`,
        fill: `#fff`,
        opacity: `.18`,
      }),
      (0, M.jsx)(`text`, {
        x: `198`,
        y: `380`,
        textAnchor: `middle`,
        fontFamily: `Fraunces, serif`,
        fontStyle: `italic`,
        fontSize: `13`,
        fill: `#F3DDB0`,
        transform: `rotate(-90 198 380)`,
        children: `volume XL`,
      }),
      (0, M.jsxs)(`g`, {
        transform: `rotate(-38 300 380)`,
        children: [
          (0, M.jsx)(`rect`, {
            x: `236`,
            y: `374`,
            width: `120`,
            height: `8`,
            rx: `4`,
            fill: sr(t.gold),
          }),
          (0, M.jsx)(`rect`, {
            x: `196`,
            y: `370`,
            width: `44`,
            height: `16`,
            rx: `8`,
            fill: `#1C1517`,
          }),
          Array.from({ length: 16 }).map((e, t) =>
            (0, M.jsx)(
              `line`,
              {
                x1: 300 + t * 3.4,
                y1: 362,
                x2: 300 + t * 3.4,
                y2: 394,
                stroke: `#1C1517`,
                strokeWidth: `2`,
                strokeLinecap: `round`,
              },
              t,
            ),
          ),
        ],
      }),
    ],
  });
}
function mr({ x: e }) {
  let { c: t, ids: n } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M146 236 C146 210 164 196 184 194 L216 194 C236 196 254 210 254 236 L254 412 C254 430 240 440 222 440 L178 440 C160 440 146 430 146 412 Z`,
        fill: `url(#${n.silk})`,
        opacity: `.9`,
      }),
      (0, M.jsx)(`path`, {
        d: `M146 236 C146 210 164 196 184 194 L216 194 C236 196 254 210 254 236 L254 412 C254 430 240 440 222 440 L178 440 C160 440 146 430 146 412 Z`,
        fill: `none`,
        stroke: `#fff`,
        strokeOpacity: `.7`,
        strokeWidth: `2`,
      }),
      (0, M.jsx)(`rect`, {
        x: `180`,
        y: `170`,
        width: `40`,
        height: `28`,
        rx: `4`,
        fill: sr(n.gold),
      }),
      (0, M.jsx)(`rect`, {
        x: `184`,
        y: `126`,
        width: `32`,
        height: `46`,
        rx: `8`,
        fill: `#FFF8F4`,
      }),
      (0, M.jsx)(`rect`, {
        x: `212`,
        y: `138`,
        width: `16`,
        height: `8`,
        rx: `3`,
        fill: `#FFF8F4`,
      }),
      (0, M.jsx)(`rect`, {
        x: `164`,
        y: `296`,
        width: `72`,
        height: `86`,
        rx: `6`,
        fill: `#FFF8F4`,
        opacity: `.95`,
      }),
      (0, M.jsx)(Wn, {
        cx: 200,
        y: 326,
        brand: e.brand,
        label: e.label ?? `body splash`,
        ink: `#2B1A21`,
        font: `Fraunces, serif`,
        w: 66,
      }),
      (0, M.jsx)(`rect`, {
        x: `156`,
        y: `214`,
        width: `9`,
        height: `206`,
        rx: `4.5`,
        fill: `#fff`,
        opacity: `.45`,
      }),
      [
        [110, 140],
        [96, 176],
        [122, 118],
        [86, 150],
      ].map(([e, n], r) =>
        (0, M.jsx)(
          `circle`,
          { cx: e, cy: n, r: 3 + (r % 2) * 2, fill: t, opacity: `.45` },
          r,
        ),
      ),
    ],
  });
}
function hr({ x: e }) {
  let { ids: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`rect`, {
        x: `144`,
        y: `116`,
        width: `112`,
        height: `18`,
        rx: `3`,
        fill: L(e.c, -0.12),
      }),
      [0, 1, 2, 3, 4, 5, 6].map((e) =>
        (0, M.jsx)(
          `line`,
          {
            x1: 154 + e * 15,
            y1: `118`,
            x2: 154 + e * 15,
            y2: `132`,
            stroke: `#000`,
            opacity: `.1`,
          },
          e,
        ),
      ),
      (0, M.jsx)(`path`, {
        d: `M148 134 L252 134 L232 382 L168 382 Z`,
        fill: `url(#${t.silk})`,
      }),
      (0, M.jsx)(`rect`, {
        x: `164`,
        y: `380`,
        width: `72`,
        height: `60`,
        rx: `10`,
        fill: `#FFF8F4`,
      }),
      (0, M.jsx)(`rect`, {
        x: `164`,
        y: `380`,
        width: `72`,
        height: `8`,
        fill: sr(t.gold),
      }),
      e.label
        ? (0, M.jsxs)(`g`, {
            children: [
              (0, M.jsx)(`rect`, {
                x: `162`,
                y: `222`,
                width: `76`,
                height: `66`,
                rx: `6`,
                fill: `#FFF8F4`,
                opacity: `.92`,
              }),
              (0, M.jsx)(Wn, {
                cx: 200,
                y: 248,
                brand: ``,
                label: e.label,
                ink: `#2B1A21`,
                font: `Fraunces, serif`,
                w: 54,
              }),
            ],
          })
        : (0, M.jsxs)(`g`, {
            children: [
              (0, M.jsx)(`text`, {
                x: `200`,
                y: `250`,
                textAnchor: `middle`,
                fontFamily: `Fraunces, serif`,
                fontStyle: `italic`,
                fontSize: `30`,
                fill: `#2B1A21`,
                opacity: `.85`,
                children: `glow`,
              }),
              (0, M.jsx)(`text`, {
                x: `200`,
                y: `272`,
                textAnchor: `middle`,
                fontFamily: `Manrope, sans-serif`,
                fontSize: `8.5`,
                fill: `#4D4744`,
                children: `hidratante corporal`,
              }),
            ],
          }),
      (0, M.jsx)(`path`, {
        d: `M164 150 L178 370`,
        stroke: `#fff`,
        strokeWidth: `8`,
        opacity: `.3`,
        strokeLinecap: `round`,
      }),
      [
        [110, 200],
        [290, 170],
        [300, 300],
        [100, 330],
      ].map(([e, t], n) =>
        (0, M.jsx)(
          `path`,
          {
            d: `M${e} ${t - 8} L${e + 2} ${t - 2} L${e + 8} ${t} L${e + 2} ${t + 2} L${e} ${t + 8} L${e - 2} ${t + 2} L${e - 8} ${t} L${e - 2} ${t - 2} Z`,
            fill: `#E8C47E`,
          },
          n,
        ),
      ),
    ],
  });
}
function gr({ color: e, ids: t, tx: n = 0, s: r = 1, glossId: i }) {
  return (0, M.jsxs)(`g`, {
    transform: `translate(${200 + n} 440) scale(${r}) translate(-200 -440)`,
    children: [
      (0, M.jsx)(`rect`, {
        x: `148`,
        y: `268`,
        width: `104`,
        height: `172`,
        rx: `28`,
        fill: e,
      }),
      (0, M.jsx)(`rect`, {
        x: `148`,
        y: `268`,
        width: `104`,
        height: `172`,
        rx: `28`,
        fill: `url(#${i})`,
      }),
      (0, M.jsx)(`rect`, {
        x: `148`,
        y: `268`,
        width: `104`,
        height: `172`,
        rx: `28`,
        fill: `none`,
        stroke: `#fff`,
        strokeOpacity: `.6`,
        strokeWidth: `2`,
      }),
      (0, M.jsx)(`rect`, {
        x: `160`,
        y: `286`,
        width: `9`,
        height: `134`,
        rx: `4.5`,
        fill: `#fff`,
        opacity: `.5`,
      }),
      (0, M.jsx)(`rect`, {
        x: `182`,
        y: `252`,
        width: `36`,
        height: `20`,
        fill: L(e, -0.2),
      }),
      (0, M.jsx)(`rect`, {
        x: `176`,
        y: `132`,
        width: `48`,
        height: `124`,
        rx: `8`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`rect`, {
        x: `176`,
        y: `242`,
        width: `48`,
        height: `12`,
        fill: sr(t.gold),
      }),
      (0, M.jsx)(`rect`, {
        x: `184`,
        y: `142`,
        width: `6`,
        height: `96`,
        rx: `3`,
        fill: `#fff`,
        opacity: `.15`,
      }),
      (0, M.jsx)(`text`, {
        x: `200`,
        y: `372`,
        textAnchor: `middle`,
        fontFamily: `Fraunces, serif`,
        fontSize: `16`,
        fill: Bn(e) ? `#fff` : `#2B1A21`,
        opacity: `.85`,
        children: `Élia`,
      }),
    ],
  });
}
function _r({ x: e, label: t }) {
  if (t === `candy`) {
    let t = [`#F7B8CF`, `#C9B5EC`, `#B7E1CF`, `#B6D3F2`, `#F8C9A8`, `#F4E4B3`];
    return (0, M.jsxs)(`g`, {
      children: [
        t
          .slice(0, 3)
          .map((t, n) =>
            (0, M.jsx)(
              gr,
              {
                color: t,
                ids: e.ids,
                glossId: e.ids.light,
                tx: (n - 1) * 92,
                s: 0.62,
              },
              n,
            ),
          ),
        (0, M.jsx)(`g`, {
          transform: `translate(0 -6)`,
          children: t
            .slice(3)
            .map((t, n) =>
              (0, M.jsx)(
                gr,
                {
                  color: t,
                  ids: e.ids,
                  glossId: e.ids.light,
                  tx: (n - 1) * 92 + 46,
                  s: 0.62,
                },
                n,
              ),
            ),
        }),
      ],
    });
  }
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M84 440 C76 418 96 404 116 412 C132 418 130 440 112 442 Z`,
        fill: e.c,
        opacity: `.9`,
      }),
      (0, M.jsx)(gr, { color: e.c, ids: e.ids, glossId: e.ids.light }),
    ],
  });
}
function vr({ x: e }) {
  let { c: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`rect`, {
        x: `70`,
        y: `196`,
        width: `260`,
        height: `236`,
        rx: `22`,
        fill: `#FFFFFF`,
      }),
      (0, M.jsx)(`rect`, {
        x: `70`,
        y: `196`,
        width: `260`,
        height: `236`,
        rx: `22`,
        fill: `none`,
        stroke: `#000`,
        strokeOpacity: `.06`,
      }),
      [0, 1].map((e) =>
        Array.from({ length: 5 }).map((n, r) => {
          let i = 1 - r * 0.06;
          return (0, M.jsxs)(
            `g`,
            {
              transform: `translate(${96 + r * 44} ${e ? 318 : 222}) scale(${i})`,
              children: [
                (0, M.jsx)(`path`, {
                  d: `M0 58 C0 26 7 7 17 0 C27 7 34 26 34 58 C34 62 30 64 17 64 C4 64 0 62 0 58 Z`,
                  fill: t,
                }),
                (0, M.jsx)(`path`, {
                  d: `M9 40 C9 24 12 14 17 8`,
                  stroke: `#fff`,
                  strokeWidth: `4`,
                  opacity: `.45`,
                  fill: `none`,
                  strokeLinecap: `round`,
                }),
              ],
            },
            `${e}${r}`,
          );
        }),
      ),
      (0, M.jsx)(`text`, {
        x: `200`,
        y: `416`,
        textAnchor: `middle`,
        fontFamily: `Manrope, sans-serif`,
        fontSize: `10`,
        fill: `#8A747B`,
        children: `24 unhas · 12 tamanhos`,
      }),
    ],
  });
}
function yr({ x: e }) {
  let { c: t, ids: n } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`ellipse`, {
        cx: `200`,
        cy: `420`,
        rx: `130`,
        ry: `18`,
        fill: `#B79CFF`,
        opacity: `.35`,
      }),
      (0, M.jsx)(`path`, {
        d: `M84 424 L84 300 C84 206 146 166 200 166 C254 166 316 206 316 300 L316 424 Z`,
        fill: t,
      }),
      (0, M.jsx)(`path`, {
        d: `M84 424 L84 300 C84 206 146 166 200 166 C254 166 316 206 316 300 L316 424 Z`,
        fill: `url(#${n.light})`,
      }),
      (0, M.jsx)(`path`, {
        d: `M128 424 L128 334 C128 292 162 268 200 268 C238 268 272 292 272 334 L272 424 Z`,
        fill: `#2A1D3A`,
      }),
      (0, M.jsx)(`path`, {
        d: `M128 424 L128 334 C128 292 162 268 200 268 C238 268 272 292 272 334 L272 424 Z`,
        fill: `url(#${n.uv})`,
      }),
      Array.from({ length: 9 }).map((e, t) => {
        let n = Math.PI * (0.12 + (t / 8) * 0.76);
        return (0, M.jsx)(
          `circle`,
          {
            cx: 200 - Math.cos(n) * 62,
            cy: 330 - Math.sin(n) * 52,
            r: `4`,
            fill: `#E6DAFF`,
          },
          t,
        );
      }),
      (0, M.jsx)(`rect`, {
        x: `168`,
        y: `196`,
        width: `64`,
        height: `30`,
        rx: `8`,
        fill: `#1C1517`,
      }),
      (0, M.jsx)(`text`, {
        x: `200`,
        y: `217`,
        textAnchor: `middle`,
        fontFamily: `Manrope, sans-serif`,
        fontSize: `15`,
        fontWeight: `700`,
        fill: `#9FE8FF`,
        children: `60s`,
      }),
      (0, M.jsx)(`rect`, {
        x: `76`,
        y: `420`,
        width: `248`,
        height: `14`,
        rx: `7`,
        fill: L(t, -0.12),
      }),
    ],
  });
}
function br({ x: e }) {
  let { c: t, ids: n } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsxs)(`g`, {
        transform: `rotate(24 200 300)`,
        children: [
          (0, M.jsx)(`rect`, {
            x: `178`,
            y: `120`,
            width: `44`,
            height: `300`,
            rx: `22`,
            fill: t,
          }),
          (0, M.jsx)(`rect`, {
            x: `178`,
            y: `120`,
            width: `44`,
            height: `300`,
            rx: `22`,
            fill: `url(#${n.grit})`,
          }),
        ],
      }),
      (0, M.jsxs)(`g`, {
        transform: `rotate(-22 200 300)`,
        children: [
          (0, M.jsx)(`rect`, {
            x: `180`,
            y: `130`,
            width: `40`,
            height: `290`,
            rx: `20`,
            fill: L(t, 0.4),
          }),
          (0, M.jsx)(`rect`, {
            x: `180`,
            y: `130`,
            width: `40`,
            height: `290`,
            rx: `20`,
            fill: `url(#${n.grit})`,
            opacity: `.6`,
          }),
        ],
      }),
      [-1, 0, 1].map((e) =>
        (0, M.jsxs)(
          `g`,
          {
            transform: `rotate(${e * 6} 200 430) translate(${e * 18} 0)`,
            children: [
              (0, M.jsx)(`path`, {
                d: `M196 430 L198 250 L202 250 L204 430 Z`,
                fill: `#E2B98A`,
              }),
              (0, M.jsx)(`path`, {
                d: `M198 250 L200 236 L202 250 Z`,
                fill: `#C99A68`,
              }),
            ],
          },
          e,
        ),
      ),
    ],
  });
}
function xr({ x: e }) {
  let { ids: t } = e;
  return (0, M.jsxs)(`g`, {
    children: [
      (0, M.jsx)(`path`, {
        d: `M262 352 C300 372 318 410 300 440 C292 452 270 456 250 452`,
        stroke: `#2A1F22`,
        strokeWidth: `4`,
        fill: `none`,
        strokeLinecap: `round`,
      }),
      (0, M.jsx)(`rect`, {
        x: `244`,
        y: `446`,
        width: `20`,
        height: `12`,
        rx: `3`,
        fill: `#C9C2C6`,
      }),
      (0, M.jsxs)(`g`, {
        transform: `rotate(-32 200 270)`,
        children: [
          (0, M.jsx)(`rect`, {
            x: `164`,
            y: `150`,
            width: `72`,
            height: `230`,
            rx: `36`,
            fill: `url(#${t.silk})`,
          }),
          (0, M.jsx)(`rect`, {
            x: `164`,
            y: `300`,
            width: `72`,
            height: `12`,
            fill: sr(t.gold),
          }),
          (0, M.jsx)(`rect`, {
            x: `164`,
            y: `312`,
            width: `72`,
            height: `68`,
            rx: `0`,
            fill: `#1C1517`,
            opacity: `.9`,
          }),
          (0, M.jsx)(`path`, {
            d: `M164 312 L236 312 L236 344 C236 364 220 380 200 380 C180 380 164 364 164 344 Z`,
            fill: `#1C1517`,
          }),
          (0, M.jsx)(`circle`, {
            cx: `200`,
            cy: `340`,
            r: `7`,
            fill: `#fff`,
            opacity: `.7`,
          }),
          (0, M.jsx)(`rect`, {
            x: `176`,
            y: `172`,
            width: `10`,
            height: `120`,
            rx: `5`,
            fill: `#fff`,
            opacity: `.3`,
          }),
        ],
      }),
    ],
  });
}
function Sr({
  kind: e,
  color: t,
  bg: n,
  view: r = 0,
  className: i,
  title: a,
  label: o,
  brand: s = `Élia`,
}) {
  let c = (0, l.useId)().replace(/[^a-zA-Z0-9]/g, ``),
    u = {
      silk: `s${c}`,
      lace: `l${c}`,
      sheer: `h${c}`,
      glow: `g${c}`,
      shadow: `d${c}`,
      light: `t${c}`,
      flame: `f${c}`,
      gold: `o${c}`,
      mirror: `m${c}`,
      uv: `u${c}`,
      grit: `r${c}`,
    },
    d = r === 2 ? (Bn(n) ? L(n, 0.1) : L(n, -0.06)) : n,
    f = Bn(d),
    p = (e) => {
      let t = Bn(e);
      return {
        c: e,
        dark: t,
        lc: t ? L(e, 0.32) : L(e, -0.22),
        seam: t ? `#ffffff` : `#000000`,
        ids: u,
        brand: s,
        label: o,
      };
    },
    m = p(t),
    h = m.dark ? L(t, 0.22) : L(t, 0.32),
    g = m.dark ? L(t, -0.1) : L(t, -0.16),
    _;
  switch (e) {
    case `bra`:
      _ = (0, M.jsx)(Kn, { x: m });
      break;
    case `bralette`:
      _ = (0, M.jsx)(Kn, { x: m, balconet: !0 });
      break;
    case `set`:
      _ = (0, M.jsxs)(M.Fragment, {
        children: [
          (0, M.jsx)(`g`, {
            transform: `translate(0 -44)`,
            children: (0, M.jsx)(Kn, { x: m }),
          }),
          (0, M.jsx)(`g`, {
            transform: `translate(0 52)`,
            children: (0, M.jsx)(qn, { x: m }),
          }),
        ],
      });
      break;
    case `panty`:
      _ = (0, M.jsx)(`g`, {
        transform: `translate(0 -30) translate(200 320) scale(1.25) translate(-200 -320)`,
        children: (0, M.jsx)(qn, { x: m }),
      });
      break;
    case `panty3`:
      _ = (0, M.jsx)(or, { x: m, make: p });
      break;
    case `body`:
      _ = (0, M.jsx)(Jn, { x: m });
      break;
    case `slip`:
      _ = (0, M.jsx)(Xn, { x: m });
      break;
    case `robe`:
      _ = (0, M.jsx)(Zn, { x: m });
      break;
    case `pajama`:
      _ = (0, M.jsx)(Qn, { x: m });
      break;
    case `stockings`:
      _ = (0, M.jsx)($n, { x: m });
      break;
    case `garter`:
      _ = (0, M.jsx)(er, { x: m });
      break;
    case `mask`:
      _ = (0, M.jsx)(tr, { x: m });
      break;
    case `oil`:
      _ = (0, M.jsx)(nr, { x: m, label: o });
      break;
    case `candle`:
      _ = (0, M.jsx)(rr, { x: m });
      break;
    case `pebble`:
      _ = (0, M.jsx)(ir, { x: m });
      break;
    case `giftbox`:
      _ = (0, M.jsx)(ar, { x: m });
      break;
    case `lipstick`:
      _ = (0, M.jsx)(cr, { x: m });
      break;
    case `gloss`:
      _ = (0, M.jsx)(lr, { x: m });
      break;
    case `foundation`:
      _ = (0, M.jsx)(ur, { x: m });
      break;
    case `palette`:
      _ = (0, M.jsx)(dr, { x: m });
      break;
    case `blush`:
      _ = (0, M.jsx)(fr, { x: m });
      break;
    case `mascara`:
      _ = (0, M.jsx)(pr, { x: m });
      break;
    case `splash`:
      _ = (0, M.jsx)(mr, { x: m });
      break;
    case `lotion`:
      _ = (0, M.jsx)(hr, { x: m });
      break;
    case `polish`:
      _ = (0, M.jsx)(_r, { x: m, label: o });
      break;
    case `presson`:
      _ = (0, M.jsx)(vr, { x: m });
      break;
    case `ledlamp`:
      _ = (0, M.jsx)(yr, { x: m });
      break;
    case `nailfile`:
      _ = (0, M.jsx)(br, { x: m });
      break;
    case `bullet`:
      _ = (0, M.jsx)(xr, { x: m });
  }
  let [v, y] = Vn[e],
    b =
      r === 1
        ? `translate(200 250) scale(1.85) translate(${-v} ${-y})`
        : r === 2
          ? `translate(200 260) rotate(-7) scale(.88) translate(-200 -250)`
          : `translate(200 262) scale(1.12) translate(-200 -262)`,
    x = f ? L(d, 0.07) : L(d, -0.045),
    S = f ? L(t === `#151112` ? `#7A1F3A` : t, 0.1) : `#B4566E`;
  return (0, M.jsxs)(`svg`, {
    viewBox: `0 0 400 500`,
    className: i,
    role: `img`,
    "aria-label": a,
    preserveAspectRatio: `xMidYMid slice`,
    children: [
      (0, M.jsxs)(`defs`, {
        children: [
          (0, M.jsxs)(`linearGradient`, {
            id: u.silk,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              (0, M.jsx)(`stop`, { offset: `0`, stopColor: h }),
              (0, M.jsx)(`stop`, { offset: `.45`, stopColor: t }),
              (0, M.jsx)(`stop`, { offset: `.75`, stopColor: g }),
              (0, M.jsx)(`stop`, {
                offset: `1`,
                stopColor: L(t, m.dark ? 0.12 : 0.08),
              }),
            ],
          }),
          (0, M.jsxs)(`linearGradient`, {
            id: u.sheer,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `0`,
            children: [
              (0, M.jsx)(`stop`, {
                offset: `0`,
                stopColor: t,
                stopOpacity: `.85`,
              }),
              (0, M.jsx)(`stop`, {
                offset: `.5`,
                stopColor: t,
                stopOpacity: `.45`,
              }),
              (0, M.jsx)(`stop`, {
                offset: `1`,
                stopColor: t,
                stopOpacity: `.85`,
              }),
            ],
          }),
          (0, M.jsxs)(`pattern`, {
            id: u.lace,
            width: `16`,
            height: `16`,
            patternUnits: `userSpaceOnUse`,
            children: [
              (0, M.jsx)(`circle`, {
                cx: `8`,
                cy: `8`,
                r: `5.5`,
                fill: `none`,
                stroke: m.lc,
                strokeWidth: `1.1`,
                opacity: `.75`,
              }),
              (0, M.jsx)(`circle`, {
                cx: `8`,
                cy: `8`,
                r: `1.6`,
                fill: m.lc,
                opacity: `.7`,
              }),
              (0, M.jsx)(`circle`, {
                cx: `0`,
                cy: `0`,
                r: `2.2`,
                fill: `none`,
                stroke: m.lc,
                strokeWidth: `.9`,
                opacity: `.6`,
              }),
              (0, M.jsx)(`circle`, {
                cx: `16`,
                cy: `16`,
                r: `2.2`,
                fill: `none`,
                stroke: m.lc,
                strokeWidth: `.9`,
                opacity: `.6`,
              }),
              (0, M.jsx)(`circle`, {
                cx: `16`,
                cy: `0`,
                r: `2.2`,
                fill: `none`,
                stroke: m.lc,
                strokeWidth: `.9`,
                opacity: `.6`,
              }),
              (0, M.jsx)(`circle`, {
                cx: `0`,
                cy: `16`,
                r: `2.2`,
                fill: `none`,
                stroke: m.lc,
                strokeWidth: `.9`,
                opacity: `.6`,
              }),
            ],
          }),
          (0, M.jsxs)(`radialGradient`, {
            id: u.glow,
            children: [
              (0, M.jsx)(`stop`, {
                offset: `0`,
                stopColor: `#FFD9A0`,
                stopOpacity: `.55`,
              }),
              (0, M.jsx)(`stop`, {
                offset: `1`,
                stopColor: `#FFD9A0`,
                stopOpacity: `0`,
              }),
            ],
          }),
          (0, M.jsxs)(`linearGradient`, {
            id: u.flame,
            x1: `0`,
            y1: `0`,
            x2: `0`,
            y2: `1`,
            children: [
              (0, M.jsx)(`stop`, { offset: `0`, stopColor: `#FFE7B0` }),
              (0, M.jsx)(`stop`, { offset: `.6`, stopColor: `#F5A54A` }),
              (0, M.jsx)(`stop`, { offset: `1`, stopColor: `#C8572B` }),
            ],
          }),
          (0, M.jsxs)(`linearGradient`, {
            id: u.light,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              (0, M.jsx)(`stop`, {
                offset: `0`,
                stopColor: `#fff`,
                stopOpacity: f ? 0.1 : 0.45,
              }),
              (0, M.jsx)(`stop`, {
                offset: `.6`,
                stopColor: `#fff`,
                stopOpacity: `0`,
              }),
            ],
          }),
          (0, M.jsxs)(`linearGradient`, {
            id: u.gold,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `0`,
            children: [
              (0, M.jsx)(`stop`, { offset: `0`, stopColor: `#B88E4C` }),
              (0, M.jsx)(`stop`, { offset: `.35`, stopColor: `#F3DDB0` }),
              (0, M.jsx)(`stop`, { offset: `.7`, stopColor: `#C9A86A` }),
              (0, M.jsx)(`stop`, { offset: `1`, stopColor: `#E7CD94` }),
            ],
          }),
          (0, M.jsxs)(`linearGradient`, {
            id: u.mirror,
            x1: `0`,
            y1: `0`,
            x2: `1`,
            y2: `1`,
            children: [
              (0, M.jsx)(`stop`, { offset: `0`, stopColor: `#F4F1F2` }),
              (0, M.jsx)(`stop`, { offset: `.5`, stopColor: `#C9C2C6` }),
              (0, M.jsx)(`stop`, { offset: `1`, stopColor: `#EDE8EA` }),
            ],
          }),
          (0, M.jsxs)(`radialGradient`, {
            id: u.uv,
            cx: `.5`,
            cy: `.7`,
            r: `.7`,
            children: [
              (0, M.jsx)(`stop`, {
                offset: `0`,
                stopColor: `#C9A8FF`,
                stopOpacity: `.95`,
              }),
              (0, M.jsx)(`stop`, {
                offset: `.6`,
                stopColor: `#7B4FD8`,
                stopOpacity: `.6`,
              }),
              (0, M.jsx)(`stop`, {
                offset: `1`,
                stopColor: `#2A1D3A`,
                stopOpacity: `0`,
              }),
            ],
          }),
          (0, M.jsxs)(`pattern`, {
            id: u.grit,
            width: `6`,
            height: `6`,
            patternUnits: `userSpaceOnUse`,
            children: [
              (0, M.jsx)(`circle`, {
                cx: `1.5`,
                cy: `1.5`,
                r: `.9`,
                fill: `#000`,
                opacity: `.18`,
              }),
              (0, M.jsx)(`circle`, {
                cx: `4.5`,
                cy: `4`,
                r: `.7`,
                fill: `#fff`,
                opacity: `.35`,
              }),
            ],
          }),
          (0, M.jsx)(`filter`, {
            id: u.shadow,
            x: `-20%`,
            y: `-20%`,
            width: `140%`,
            height: `140%`,
            children: (0, M.jsx)(`feDropShadow`, {
              dx: `0`,
              dy: `12`,
              stdDeviation: `12`,
              floodColor: `#2a1218`,
              floodOpacity: f ? 0.5 : 0.2,
            }),
          }),
        ],
      }),
      (0, M.jsx)(`rect`, { width: `400`, height: `500`, fill: d }),
      r !== 2 &&
        (0, M.jsx)(`path`, {
          d: `M70 500 L70 200 A130 130 0 0 1 330 200 L330 500 Z`,
          fill: x,
        }),
      r === 2 &&
        (0, M.jsxs)(`g`, {
          opacity: `.9`,
          children: [
            (0, M.jsx)(`path`, {
              d: `M-20 420 C80 380 120 470 220 430 C300 400 340 330 430 350`,
              stroke: f ? L(d, 0.15) : `#fff`,
              strokeWidth: `38`,
              fill: `none`,
              opacity: `.45`,
              strokeLinecap: `round`,
            }),
            [
              [60, 90, 20],
              [330, 70, -30],
              [350, 430, 50],
              [40, 300, 80],
              [300, 200, 10],
            ].map(([e, t, n], r) =>
              (0, M.jsx)(
                `path`,
                {
                  d: `M0 0 C10 -14 26 -12 28 2 C26 14 10 16 0 0 Z`,
                  fill: S,
                  opacity: 0.55 + (r % 2) * 0.2,
                  transform: `translate(${e} ${t}) rotate(${n}) scale(${1 + (r % 3) * 0.3})`,
                },
                r,
              ),
            ),
          ],
        }),
      (0, M.jsx)(`rect`, {
        width: `400`,
        height: `500`,
        fill: `url(#${u.light})`,
      }),
      (Hn.includes(e) || r === 0) &&
        !Un.includes(e) &&
        r !== 1 &&
        (0, M.jsx)(`ellipse`, {
          cx: `200`,
          cy: `446`,
          rx: `130`,
          ry: `12`,
          fill: `#000`,
          opacity: f ? 0.3 : 0.08,
        }),
      (0, M.jsx)(`g`, {
        filter: `url(#${u.shadow})`,
        children: (0, M.jsxs)(`g`, {
          transform: b,
          children: [Un.includes(e) && (0, M.jsx)(Yn, {}), _],
        }),
      }),
    ],
  });
}

export { Sr as DesenhoProduto, Vn as PROPORCOES_ARTE };
