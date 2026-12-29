// Draws a small classroom from 3D points, seen as a photo, lines, camera geometry, poses or 3D.
(() => {
  const Y = "#e2b13c",
    INK = "#1c1a15",
    BLUE = "#1b3fd8",
    RED = "#e0402a",
    TEAL = "#1f5a4c";
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  function camera({ pos, yaw, pitch, f, cx, cy }) {
    const s = Math.sin,
      c = Math.cos;
    const rot = (d) => {
      let [x, y, z] = d;
      [x, z] = [x * c(yaw) - z * s(yaw), x * s(yaw) + z * c(yaw)];
      [y, z] = [y * c(pitch) - z * s(pitch), y * s(pitch) + z * c(pitch)];
      return [x, y, z];
    };
    const pr = (q) => [cx + (f * q[0]) / q[2], cy - (f * q[1]) / q[2]];
    const N = 0.15;
    const clip = (P, closed) => {
      const o = [];
      for (let i = 0; i < P.length; i++) {
        const a = P[i],
          b = P[(i + 1) % P.length];
        if (a[2] > N) o.push(a);
        if ((closed || i < P.length - 1) && a[2] > N != b[2] > N) {
          const t = (N - a[2]) / (b[2] - a[2]);
          o.push(a.map((v, k) => v + (b[k] - v) * t));
        }
      }
      return o;
    };
    return {
      p: (P) => pr(rot(sub(P, pos))),
      z: (P) => rot(sub(P, pos))[2],
      poly: (P, c = true) =>
        clip(
          P.map((q) => rot(sub(q, pos))),
          c,
        ).map(pr),
      vp: (d) => pr(rot(d)),
    };
  }
  function person(x, z, h, o = {}) {
    const st = o.stand,
      f = [Math.sin(h), Math.cos(h)],
      r = [Math.cos(h), -Math.sin(h)];
    const L = (fr, la, y) => [
      x + f[0] * fr + r[0] * la,
      y,
      z + f[1] * fr + r[1] * la,
    ];
    const b = st ? 0.42 : 0;
    const k = {
      nose: L(0.13, 0, 1.27 + b),
      eL: L(0.1, -0.035, 1.31 + b),
      eR: L(0.1, 0.035, 1.31 + b),
      aL: L(0, -0.085, 1.29 + b),
      aR: L(0, 0.085, 1.29 + b),
      head: L(0, 0, 1.29 + b),
      sL: L(0, -0.19, 1.05 + b),
      sR: L(0, 0.19, 1.05 + b),
      hL: L(0, -0.12, 0.5 + b),
      hR: L(0, 0.12, 0.5 + b),
    };
    if (st)
      Object.assign(k, {
        kL: L(0.03, -0.12, 0.5),
        kR: L(0.03, 0.12, 0.5),
        fL: L(0, -0.13, 0.06),
        fR: L(0, 0.13, 0.06),
        lL: L(0.02, -0.27, 1.2),
        lR: L(0.1, 0.42, 1.42),
        wL: L(0.12, -0.24, 0.96),
        wR: L(0.12, 0.68, 1.55),
      });
    else
      Object.assign(k, {
        kL: L(0.42, -0.13, 0.52),
        kR: L(0.42, 0.13, 0.52),
        fL: L(0.4, -0.13, 0.06),
        fR: L(0.4, 0.13, 0.06),
        lL: L(0.12, -0.27, 0.82),
        lR: o.hand ? L(0.14, 0.27, 1.2) : L(0.12, 0.27, 0.82),
        wL: L(0.4, -0.14, 0.8),
        wR: o.hand ? L(0.12, 0.24, 1.52) : L(0.4, 0.12, 0.8),
      });
    return { k, ...o };
  }
  const T = { x0: -0.75, x1: 0.95, z0: 3.9, z1: 5, y: 0.74 };
  const PPL = [
    person(1.2, 7.0, Math.PI + 0.25, {
      stand: 1,
      c: "#7b3f61",
      d: "#2c2a35",
      s: "#8d5a3b",
      hair: "#1d1512",
    }),
    person(0.12, 5.42, Math.PI, {
      hand: 1,
      c: "#f3efe4",
      d: "#38506b",
      s: "#b97a50",
      hair: "#1a1412",
    }),
    person(-1.12, 4.4, Math.PI / 2 + 0.1, {
      c: "#2f7d6d",
      d: "#2d2f3a",
      s: "#a5683f",
      hair: "#2b1a12",
    }),
    person(1.34, 4.45, -Math.PI / 2 - 0.1, {
      c: "#c9512f",
      d: "#3a3f52",
      s: "#d09a70",
      hair: "#3a2415",
    }),
  ];
  const BONES = [
    ["sL", "sR"],
    ["sL", "lL"],
    ["lL", "wL"],
    ["sR", "lR"],
    ["lR", "wR"],
    ["sL", "hL"],
    ["sR", "hR"],
    ["hL", "hR"],
    ["hL", "kL"],
    ["kL", "fL"],
    ["hR", "kR"],
    ["kR", "fR"],
    ["nose", "eL"],
    ["nose", "eR"],
    ["eL", "aL"],
    ["eR", "aR"],
  ];
  const KP = [
    "nose",
    "eL",
    "eR",
    "aL",
    "aR",
    "sL",
    "sR",
    "lL",
    "lR",
    "wL",
    "wR",
    "hL",
    "hR",
    "kL",
    "kR",
    "fL",
    "fR",
  ];
  const X0 = -3,
    X1 = 3.2,
    Z1 = 8,
    H = 3;
  const rectB = (a, b, c, d) => [
      [a, c, Z1],
      [b, c, Z1],
      [b, d, Z1],
      [a, d, Z1],
    ],
    rectL = (a, b, c, d) => [
      [X0, c, a],
      [X0, c, b],
      [X0, d, b],
      [X0, d, a],
    ],
    rectR = (a, b, c, d) => [
      [X1, c, a],
      [X1, c, b],
      [X1, d, b],
      [X1, d, a],
    ];
  const BOARD = rectB(-1.7, 2, 1.05, 2.35),
    W1 = rectL(2.6, 4.6, 1.05, 2.4),
    W2 = rectL(5.2, 7.2, 1.05, 2.4),
    DOOR = rectR(5.3, 6.4, 0, 2.2);
  const top_ = [
    [T.x0, T.y, T.z0],
    [T.x1, T.y, T.z0],
    [T.x1, T.y, T.z1],
    [T.x0, T.y, T.z1],
  ];
  const edges = (P) => P.map((a, i) => [a, P[(i + 1) % P.length]]);
  const SEG = [
    [
      [X0, 0, 1],
      [X0, 0, Z1],
    ],
    [
      [X1, 0, 1],
      [X1, 0, Z1],
    ],
    [
      [X0, H, 1],
      [X0, H, Z1],
    ],
    [
      [X1, H, 1],
      [X1, H, Z1],
    ],
    [
      [X0, H, Z1],
      [X1, H, Z1],
    ],
    [
      [X0, 0, Z1],
      [X0, H, Z1],
    ],
    [
      [X1, 0, Z1],
      [X1, H, Z1],
    ],
    ...edges(BOARD),
    ...edges(W1),
    ...edges(W2),
    ...edges(DOOR).slice(1),
    ...edges(top_),
  ];
  const pts = (P) => P.map((p) => p.map((v) => v.toFixed(1)).join()).join(" ");
  function scene({
    w = 900,
    h = 640,
    layer = "photo",
    t = 1,
    view = {},
    turn = -0.8,
    label = true,
    k = 1,
  } = {}) {
    const three = layer == "3d";
    const c = camera(
      three
        ? {
            pos: [-7.85 * Math.sin(turn), 5.1, 4.24 - 7.85 * Math.cos(turn)],
            yaw: turn,
            pitch: -0.63,
            f: Math.min(w * 0.8, h * 1.25),
            cx: w * 0.47,
            cy: h * 0.56,
          }
        : {
            pos: [0.75, 1.72, 0.2],
            yaw: -0.09,
            pitch: -0.09,
            f: Math.max(w * 0.93, h * 1.2),
            cx: w * 0.5,
            cy: h * 0.46,
            ...view,
          },
    );
    const G = (P, f, x = "") =>
      `<polygon points="${pts(c.poly(P))}" fill="${f}" ${x}/>`;
    const ln = (a, b, s, sw, x = "") => {
      const q = c.poly([a, b], false);
      return q.length < 2
        ? ""
        : `<line x1="${q[0][0]}" y1="${q[0][1]}" x2="${q[1][0]}" y2="${q[1][1]}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" ${x}/>`;
    };
    const tx = (x, y, s, f, a = "start") =>
      label
        ? `<text x="${x}" y="${y}" font-size="${15 * k}" font-weight="600" fill="${f}" text-anchor="${a}" stroke="#fff" stroke-width="${5 * k}" paint-order="stroke" stroke-linejoin="round">${s}</text>`
        : "";
    let o = "";
    const skel = (P, sw, r) =>
      BONES.map(([a, b]) => ln(P.k[a], P.k[b], RED, sw)).join("") +
      KP.map((n) => {
        const q = c.p(P.k[n]);
        return `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="#fff" stroke="${RED}" stroke-width="${sw * 0.6}"/>`;
      }).join("");
    if (three) {
      o += `<rect width="${w}" height="${h}" fill="#f6f3ea"/>`;
      o += G(
        [
          [X0, 0, 1],
          [X1, 0, 1],
          [X1, 0, Z1],
          [X0, 0, Z1],
        ],
        "#fff",
      );
      for (let x = -3; x <= 3; x++)
        o += ln([x, 0, 1], [x, 0, Z1], "#cfc8b4", 1.3 * k);
      for (let z = 1; z <= 8; z++)
        o += ln([X0, 0, z], [X1, 0, z], "#cfc8b4", 1.3 * k);
      o += [[...BOARD], W1, W2]
        .map((P) => G(P, "none", `stroke="${BLUE}" stroke-width="${2 * k}"`))
        .join("");
      o += G(
        [
          [T.x0, 0, T.z0],
          [T.x1, 0, T.z0],
          [T.x1, 0, T.z1],
          [T.x0, 0, T.z1],
        ],
        "#e9e2cd",
      );
      const cp = [0.2, 1.7, 1.5],
        fr = [
          [-0.45, 2.05, 2.4],
          [0.85, 2.05, 2.4],
          [0.85, 1.2, 2.4],
          [-0.45, 1.2, 2.4],
        ];
      const nr = [...PPL].sort((a, b) => c.z(b.k.hL) - c.z(a.k.hL));
      o += nr
        .map((P) => {
          const g = P.k.hL.map((v, i) => (v + P.k.hR[i]) / 2);
          return ln(
            cp,
            P.k.nose,
            RED,
            1.6 * k,
            `stroke-dasharray="${5 * k} ${6 * k}" opacity=".55"`,
          );
        })
        .join("");
      o +=
        G(
          top_,
          Y,
          `fill-opacity=".75" stroke="${INK}" stroke-width="${2 * k}"`,
        ) + top_.map((p) => ln(p, [p[0], 0, p[2]], INK, 2 * k)).join("");
      o += nr.map((P) => skel(P, 4 * k, 4 * k)).join("");
      o += fr
        .map(
          (p, i) =>
            ln(cp, p, INK, 2.4 * k) + ln(p, fr[(i + 1) % 4], INK, 2.4 * k),
        )
        .join("");
      const q = c.p(cp);
      o +=
        `<circle cx="${q[0]}" cy="${q[1]}" r="${6 * k}" fill="${INK}"/>` +
        tx(q[0] + 12 * k, q[1] + 24 * k, "Camera (reference)", INK);
      return wrap();
    }
    const cz = (y) => [
      [X0, y, 0.3],
      [X1, y, 0.3],
      [X1, y, Z1],
      [X0, y, Z1],
    ];
    o += `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc7e6"/><stop offset="1" stop-color="#dff0ee"/></linearGradient></defs>`;
    o +=
      G(cz(H), "#f7f1e0") +
      G(cz(0), "#b98a5a") +
      G(
        [
          [X0, 0, 0.3],
          [X0, 0, Z1],
          [X0, H, Z1],
          [X0, H, 0.3],
        ],
        "#cf9d2c",
      ) +
      G(
        [
          [X1, 0, 0.3],
          [X1, 0, Z1],
          [X1, H, Z1],
          [X1, H, 0.3],
        ],
        "#edc458",
      ) +
      G(rectB(X0, X1, 0, H), Y);
    for (const W of [
      [2.6, 4.6],
      [5.2, 7.2],
    ]) {
      o +=
        G(rectL(W[0] - 0.08, W[1] + 0.08, 0.97, 2.48), "#fffaf0") +
        G(rectL(...W, 1.05, 2.4), "url(#sk)");
      const m = (W[0] + W[1]) / 2;
      o += G(rectL(m - 0.03, m + 0.03, 1.05, 2.4), "#fffaf0");
      o +=
        G(
          [
            [X0 + 0.9, 0.005, W[0]],
            [X0 + 0.9, 0.005, m - 0.08],
            [X0 + 2.5, 0.005, m + 0.3],
            [X0 + 2.5, 0.005, W[0] + 0.4],
          ],
          "#d9ab73",
        ) +
        G(
          [
            [X0 + 0.9, 0.005, m + 0.08],
            [X0 + 0.9, 0.005, W[1]],
            [X0 + 2.5, 0.005, W[1] + 0.4],
            [X0 + 2.5, 0.005, m + 0.5],
          ],
          "#d9ab73",
        );
    }
    o += G(rectB(-1.8, 2.1, 0.95, 2.45), "#7a4c25") + G(BOARD, TEAL);
    const ck = (a, b) =>
      ln([a[0], a[1], Z1], [b[0], b[1], Z1], "#d8e8df", 1.8 * k);
    o +=
      ck([-1.4, 1.3], [-0.5, 1.3]) +
      ck([-1.4, 1.3], [-1.4, 2.1]) +
      ck([-1.4, 1.3], [-0.6, 2]) +
      ck([-0.2, 2.05], [0.5, 2.05]) +
      ck([-0.2, 1.85], [0.35, 1.85]) +
      ck([-0.2, 1.65], [0.45, 1.65]);
    o +=
      G(rectR(5.22, 6.48, 0, 2.28), "#fffaf0") +
      G(DOOR, "#8a5429") +
      G(rectR(5.45, 5.6, 1, 1.05), "#f1d9a0");
    const sh = (x, z, a, b) =>
      G(
        Array.from({ length: 20 }, (_, i) => [
          x + a * Math.cos(i / 3.18),
          0.006,
          z + b * Math.sin(i / 3.18),
        ]),
        "#7d5631",
        'opacity=".45"',
      );
    const body = (P) => {
      const K = P.k,
        u = (q) => Math.abs(c.p([q[0], q[1] + 1, q[2]])[1] - c.p(q)[1]);
      const S = u(K.hL);
      const L = (a, b, col, wd) => ln(K[a], K[b], col, wd * S);
      const far = c.z(K.sL) > c.z(K.sR) ? "L" : "R",
        nr = far == "L" ? "R" : "L";
      let g = "";
      const leg = (s) =>
        L("h" + s, "k" + s, P.d, 0.17) +
        L("k" + s, "f" + s, P.d, 0.13) +
        (() => {
          const a = c.p(K["f" + s]);
          return `<ellipse cx="${a[0]}" cy="${a[1]}" rx="${0.09 * S}" ry="${0.05 * S}" fill="#f4efe2"/>`;
        })();
      const arm = (s) =>
        L("s" + s, "l" + s, P.c, 0.115) +
        L("l" + s, "w" + s, P.s, 0.075) +
        (() => {
          const a = c.p(K["w" + s]);
          return `<circle cx="${a[0]}" cy="${a[1]}" r="${0.05 * S}" fill="${P.s}"/>`;
        })();
      if (!P.stand) {
        const h = K.hL.map((v, i) => (v + K.hR[i]) / 2);
        o += "";
        g +=
          ln([h[0], 0.42, h[2]], [h[0], 0.05, h[2]], "#6a6a6a", 0.05 * S) +
          ln(
            [h[0] - 0.18, 0.41, h[2]],
            [h[0] + 0.18, 0.41, h[2]],
            "#3b4a8c",
            0.08 * S,
          );
      }
      g += leg(far) + arm(far) + leg(nr);
      const t = ["sL", "sR", "hR", "hL"].map((n) => c.p(K[n]));
      g += `<polygon points="${pts(t)}" fill="${P.c}" stroke="${P.c}" stroke-width="${0.15 * S}" stroke-linejoin="round"/>`;
      const n = K.sL.map((v, i) => (v + K.sR[i]) / 2);
      g += ln(n, K.head, P.s, 0.1 * S);
      const hd = c.p(K.head),
        ns = c.p(K.nose),
        dx = ns[0] - hd[0];
      const front = c.z(K.nose) < c.z(K.head);
      g += `<circle cx="${hd[0]}" cy="${hd[1] - 0.035 * S}" r="${0.135 * S}" fill="${P.hair}"/><ellipse cx="${hd[0] + dx * 0.35}" cy="${hd[1] + 0.015 * S}" rx="${0.1 * S}" ry="${0.115 * S}" fill="${P.s}"/>`;
      if (front)
        for (const e of ["eL", "eR"]) {
          const q = c.p(K[e]);
          g += `<circle cx="${q[0]}" cy="${q[1]}" r="${0.012 * S}" fill="#1a1412"/>`;
        }
      return g + arm(nr);
    };
    o +=
      sh(1.2, 7, 0.4, 0.2) +
      body(PPL[0]) +
      sh(0.1, 4.6, 1.5, 0.95) +
      body(PPL[1]);
    const leg = (x, z) => ln([x, 0, z], [x, T.y, z], "#4a4a4a", 5 * k);
    o += leg(T.x0 + 0.08, T.z1 - 0.05) + leg(T.x1 - 0.08, T.z1 - 0.05);
    const front = body(PPL[2]) + body(PPL[3]);
    o +=
      G(top_, "#f3e6cb") +
      G(
        [
          [T.x0, T.y, T.z0],
          [T.x1, T.y, T.z0],
          [T.x1, T.y - 0.06, T.z0],
          [T.x0, T.y - 0.06, T.z0],
        ],
        "#b99a68",
      ) +
      leg(T.x0 + 0.08, T.z0 + 0.05) +
      leg(T.x1 - 0.08, T.z0 + 0.05);
    const pp = (x, z, a, b, f) =>
      G(
        [
          [x, T.y + 0.005, z],
          [x + a, T.y + 0.005, z + 0.03],
          [x + a - 0.03, T.y + 0.005, z + b],
          [x - 0.03, T.y + 0.005, z + b],
        ],
        f,
      );
    o +=
      pp(-0.35, 4.3, 0.32, 0.24, "#fff") +
      pp(0.4, 4.25, 0.3, 0.26, "#fff") +
      pp(-0.05, 4.65, 0.34, 0.2, "#9fc3dd");
    o += front;
    if (layer != "photo")
      o += `<rect width="${w}" height="${h}" fill="#fff" opacity="${layer == "pose" ? 0.38 * Math.min(1, t * 3) : 0.52 * Math.min(1, t * 3)}"/>`;
    const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    if (layer == "lines" || layer == "camera") {
      SEG.forEach(([a, b], i) => {
        const q = Math.max(0, Math.min(1, t * 2.2 - (i / SEG.length) * 1.2));
        if (!q) return;
        const e = lerp(a, b, q);
        o += ln(a, e, BLUE, (layer == "lines" ? 4 : 2.4) * k);
        if (layer == "lines")
          for (const P of [a, e]) {
            if (c.z(P) < 0.2) continue;
            const z = c.p(P);
            o += `<circle cx="${z[0]}" cy="${z[1]}" r="${4.5 * k}" fill="#fff" stroke="${BLUE}" stroke-width="${2.4 * k}"/>`;
          }
      });
    }
    if (layer == "camera") {
      const v = c.vp([0, 0, 1]),
        v2 = c.vp([1, 0, 0.0001 + 0.3]);
      const m = (v2[1] - v[1]) / (v2[0] - v[0]);
      SEG.filter(([a, b]) => a[0] == b[0] && a[1] == b[1]).forEach(([a, b]) => {
        const q = c.poly([a, b], false);
        const e = c.z(a) > c.z(b) ? q[0] : q[q.length - 1];
        o += `<line x1="${e[0]}" y1="${e[1]}" x2="${v[0]}" y2="${v[1]}" stroke="${BLUE}" stroke-width="${1.5 * k}" stroke-dasharray="${6 * k} ${6 * k}" opacity="${t}"/>`;
      });
      o +=
        `<line x1="0" y1="${v[1] - v[0] * m}" x2="${w * t}" y2="${v[1] + (w * t - v[0]) * m}" stroke="${RED}" stroke-width="${3.5 * k}"/><circle cx="${v[0]}" cy="${v[1]}" r="${9 * k}" fill="${RED}" stroke="#fff" stroke-width="${3 * k}"/>` +
        tx(16 * k, v[1] - 12 * k, "Horizon line", RED) +
        tx(v[0] + 14 * k, v[1] + 26 * k, "Vanishing point", RED);
    }
    if (layer == "pose")
      PPL.forEach((P, i) => {
        const q = Math.max(0, Math.min(1, t * 2 - i * 0.25));
        if (!q) return;
        const a = KP.map((n) => c.p(P.k[n])),
          xs = a.map((p) => p[0]),
          ys = a.map((p) => p[1]),
          m = 16 * k;
        o += `<g opacity="${q}"><rect x="${Math.min(...xs) - m}" y="${Math.min(...ys) - m * 1.7}" width="${Math.max(...xs) - Math.min(...xs) + 2 * m}" height="${Math.max(...ys) - Math.min(...ys) + 2.7 * m}" fill="none" stroke="${INK}" stroke-width="${1.8 * k}" rx="3"/>${skel(P, 4 * k, 4.4 * k)}</g>`;
      });
    function wrap() {
      return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:100%">${o}</svg>`;
    }
    return wrap();
  }

  // Everything below connects the pictures to the page: what a tap, a drag or a key does.
  const LAYER_MS = 1100,
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  // A sideways drag turns a 3D picture. on() says whether it can turn right now.
  const MOST = (85 * Math.PI) / 180, // as far as the room turns to either side
    clamp = (v) => Math.max(-MOST, Math.min(MOST, v));
  function turns(el, on, get, set) {
    let grab = null,
      dragged = false;
    el.addEventListener("pointerdown", (e) => {
      if (e.button || !on()) return; // the main button only
      if (grab && grab.id !== e.pointerId) return (grab = null); // a second finger: a pinch, not a turn
      grab = { id: e.pointerId, x: e.clientX, from: get(), moved: false };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!grab || grab.id !== e.pointerId) return;
      if (!e.buttons && e.pointerType === "mouse") return (grab = null); // the release was missed
      const dx = e.clientX - grab.x;
      grab.moved ||= Math.abs(dx) > 4;
      if (grab.moved) set(clamp(grab.from + dx / 160));
    });
    for (const end of ["pointerup", "pointercancel"])
      el.addEventListener(end, () => {
        dragged = !!grab && grab.moved;
        grab = null;
      });
    // The click that ends a drag is not a tap. A press from the keyboard (detail 0) always counts.
    el.addEventListener("click", (e) => {
      if (dragged && e.detail) e.stopImmediatePropagation();
      dragged = false;
    });
  }
  // Pictures of the scene on the projects pages. The large 3D one can be turned: by dragging it,
  // or with the arrow keys through a slider that lies over it (the same idea as the input / output pictures).
  document.querySelectorAll("[data-scene]").forEach((el) => {
    const r = el.getBoundingClientRect(),
      w = 640,
      hero = el.classList.contains("hero-shot"),
      h = Math.round(w * (r.height / r.width || (hero ? 9 / 16 : 3 / 4))), // a card hidden by the filter has no size yet
      turnable = hero && el.dataset.scene === "3d",
      pic = turnable ? el.appendChild(document.createElement("div")) : el;
    let turn = -Math.PI / 4;
    const draw = () => {
      pic.innerHTML = scene({
        w,
        h,
        layer: el.dataset.scene,
        turn,
        label: hero && el.getBoundingClientRect().width >= 480, // on a phone the words would be too small to read
        k: 0.8,
      });
    };
    draw();
    if (hero) new ResizeObserver(() => draw()).observe(el); // the words come and go with the width, for example when a phone is turned
    if (!turnable) return;
    pic.style.height = "100%";
    pic.setAttribute("role", "img");
    pic.setAttribute("aria-label", el.getAttribute("aria-label"));
    el.removeAttribute("role");
    el.removeAttribute("aria-label");
    el.classList.add("turn");
    const range = el.appendChild(document.createElement("input"));
    Object.assign(range, {
      type: "range",
      min: -85,
      max: 85,
      step: 5,
      autocomplete: "off",
    }); // or Back could put an old value into it
    range.setAttribute("aria-label", "Turn the 3D classroom");
    const tell = () => {
      const deg = Math.round((turn * 180) / Math.PI);
      range.value = deg;
      range.setAttribute("aria-valuetext", `Turned ${deg} degrees`);
    };
    tell();
    range.addEventListener("input", () => {
      turn = (range.value * Math.PI) / 180;
      draw();
      range.setAttribute("aria-valuetext", `Turned ${range.value} degrees`);
    });
    // A press with the mouse puts the keyboard on the slider too, so the arrow keys work straight after a click or a drag
    el.addEventListener("pointerdown", (e) => {
      if (e.button || e.pointerType === "touch") return;
      e.preventDefault(); // or the press would take the focus away again
      el.classList.add("pointer"); // no focus ring for the mouse
      range.focus({ preventScroll: true });
    });
    range.addEventListener("keydown", () => el.classList.remove("pointer")); // the keyboard is in use: show the focus ring
    range.addEventListener("blur", () => {
      if (document.hasFocus()) el.classList.remove("pointer");
    }); // not when it is the window that loses focus
    turns(
      el,
      () => true,
      () => turn,
      (v) => {
        turn = v;
        draw();
        tell();
      },
    );
  });
  // The picture on the home page. The buttons under it choose a view, a press on the picture shows the next one,
  // and the 3D view can be turned. The first view is shown finished; a view the visitor chooses draws itself once.
  const box = document.getElementById("scene");
  if (!box) return;
  const hints = [...document.querySelectorAll("#hint [data-for]")],
    buttons = [...document.querySelectorAll("[data-view]")],
    views = buttons.map((b) => b.dataset.view);
  let layer = "pose",
    turn = -0.8,
    frame = 0;
  const draw = (t) => {
    box.innerHTML = scene({
      w: 600,
      h: 600,
      layer,
      t,
      turn,
      label: false,
      k: 1.3,
      view: { f: 640, cx: 320 },
    });
  };
  function show(name, still) {
    layer = name;
    turn = -0.8;
    buttons.forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.view === name),
    );
    hints.forEach((h) => (h.hidden = h.dataset.for !== name)); // the caption, with its link to the matching project
    cancelAnimationFrame(frame);
    if (calm || still) return draw(1);
    let start;
    const step = (now) => {
      start ??= now;
      const t = Math.min(1, (now - start) / LAYER_MS);
      if (name === "3d") turn = -0.8 - 0.35 * (1 - t) ** 2;
      draw(t);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
  }
  turns(
    box,
    () => layer === "3d",
    () => turn,
    (v) => {
      cancelAnimationFrame(frame);
      turn = v;
      draw(1);
    },
  );
  // In the 3D view the left and right arrow keys turn the room, from the picture or from the buttons under it
  for (const el of [box, buttons[0].parentElement])
    el.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: -0.12, ArrowRight: 0.12 }[e.key];
      if (!d || layer !== "3d") return;
      e.preventDefault();
      cancelAnimationFrame(frame);
      turn = clamp(turn + d);
      draw(1);
    });
  buttons.forEach((b) =>
    b.addEventListener("click", () => show(b.dataset.view)),
  );
  box.addEventListener("click", () =>
    show(views[(views.indexOf(layer) + 1) % views.length]),
  );
  show(layer, true);
})();
