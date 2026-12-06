// Original figures for each prayer position (side view, facing the qibla to the right).
// Two styles from the same poses:
//   "line"  – simple, thin line drawing (default)
//   "solid" – fuller silhouette with body volume
(function (root) {
  // Each pose: head [x, y, r], front segments, back segments (far arm/leg), optional arrow.
  // A segment is [x1, y1, x2, y2, solidWidth].
  const standLegsBack = [[59, 72, 57, 100, 11], [57, 100, 57, 125, 9], [57, 126, 67, 127, 7]];
  const standLegsFront = [[61, 72, 62, 100, 12], [62, 100, 61, 125, 10], [61, 126, 73, 127, 7], [62, 34, 60, 70, 17]];
  const sitBack = [[54, 110, 84, 117, 11], [84, 121, 52, 124, 9], [59, 76, 63, 96, 8], [63, 96, 76, 106, 7]];
  const sitFront = [[55, 112, 88, 120, 13], [88, 124, 52, 126, 10], [50, 126, 44, 121, 6], [56, 108, 59, 72, 17]];
  const armRest = [[60, 76, 65, 97, 9], [65, 97, 81, 108, 8]];

  const POSES = {
    takbir: { head: [63, 19, 10], back: [...standLegsBack, [62, 38, 68, 46, 8], [68, 46, 68, 24, 7]],
      front: [...standLegsFront, [64, 38, 74, 46, 9], [74, 46, 75, 23, 8]] },
    qiyam: { head: [63, 19, 10], back: [...standLegsBack, [62, 38, 58, 56, 8], [58, 56, 72, 54, 7]],
      front: [...standLegsFront, [64, 38, 59, 58, 9], [59, 58, 77, 52, 8]] },
    itidal: { head: [63, 19, 10], back: [...standLegsBack, [62, 38, 61, 56, 8], [61, 56, 62, 72, 7]],
      front: [...standLegsFront, [64, 38, 65, 57, 9], [65, 57, 67, 74, 8]] },
    ruku: { head: [104, 67, 10],
      back: [[47, 72, 46, 100, 11], [46, 100, 46, 125, 9], [46, 126, 56, 127, 7], [84, 70, 70, 85, 8], [70, 85, 52, 97, 7]],
      front: [[49, 72, 50, 100, 12], [50, 100, 49, 125, 10], [49, 126, 61, 127, 7], [50, 70, 92, 67, 17],
              [88, 69, 74, 85, 9], [74, 85, 55, 98, 8]] },
    sujood: { head: [103, 118, 9.5],
      back: [[52, 93, 56, 122, 11], [56, 123, 32, 125, 9], [86, 111, 82, 122, 8], [82, 122, 95, 126, 7]],
      front: [[54, 93, 60, 122, 13], [60, 124, 34, 126, 10], [32, 126, 27, 118, 6], [56, 94, 93, 112, 17],
              [89, 110, 85, 121, 9], [85, 121, 99, 127, 8]] },
    jalsa: { head: [61, 57, 10], back: sitBack, front: [...sitFront, ...armRest] },
    tashahhud: { head: [61, 57, 10], back: sitBack,
      front: [...sitFront, [60, 76, 65, 97, 9], [65, 97, 81, 106, 8], [82, 105, 91, 99, 3.5]] },
    salamR: { head: [61, 57, 10], back: sitBack, front: [...sitFront, ...armRest], arrow: 'R' },
    salamL: { head: [61, 57, 10], back: sitBack, front: [...sitFront, ...armRest], arrow: 'L' },
  };

  const arrowSvg = (dir, w) => {
    const d = dir === 'R'
      ? '<path d="M78 38 Q94 30 108 40"/><path d="M101 33 L108 40 L99 44"/>'
      : '<path d="M44 38 Q28 30 14 40"/><path d="M21 33 L14 40 L23 44"/>';
    return `<g fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".7">${d}</g>`;
  };
  const seg = (s, w) => `<path d="M${s[0]} ${s[1]} L${s[2]} ${s[3]}" stroke-width="${w}"/>`;

  function solid(p) {
    return `<svg viewBox="0 0 140 140" class="fig" aria-hidden="true">
      <rect x="14" y="129" width="112" height="5" rx="2.5" fill="currentColor" opacity=".18"/>
      <g stroke="currentColor" stroke-linecap="round" fill="none" opacity=".45">${p.back.map(s => seg(s, s[4])).join('')}</g>
      <g stroke="currentColor" stroke-linecap="round" fill="none">${p.front.map(s => seg(s, s[4])).join('')}</g>
      <circle cx="${p.head[0]}" cy="${p.head[1]}" r="${p.head[2]}" fill="currentColor"/>
      ${p.arrow ? arrowSvg(p.arrow, 3) : ''}
    </svg>`;
  }

  // Simple style: smooth continuous strokes (polylines), open head.
  const stand = arm => ({ head: [63, 18, 9], lines: ['63,28 61,72', '61,72 62,100 61,126 72,126', arm] });
  const sit = (arm, arrow) => ({ head: [61, 56, 9], lines: ['60,66 56,109', '56,109 88,120 85,126 50,126 44,121', arm], arrow });
  const LINE_POSES = {
    takbir: stand('63,38 74,46 75,24'),
    qiyam: stand('63,38 59,58 77,52'),
    itidal: stand('63,38 65,57 67,74'),
    ruku: { head: [104, 67, 9], lines: ['95,68 49,71', '49,71 50,100 49,126 60,126', '88,69 74,85 55,98'] },
    sujood: { head: [102, 118, 8.5], lines: ['94,113 55,93 60,124 33,126 28,119', '89,110 85,121 99,127'] },
    jalsa: sit('59,75 65,97 81,108'),
    tashahhud: sit('59,75 65,97 81,106 90,100'),
    salamR: sit('59,75 65,97 81,108', 'R'),
    salamL: sit('59,75 65,97 81,108', 'L'),
  };
  function line(p) {
    return `<svg viewBox="0 0 140 140" class="fig" aria-hidden="true">
      <path d="M14 131 H126" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".3"/>
      <g stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
        ${p.lines.map(l => `<polyline points="${l}"/>`).join('')}
        <circle cx="${p.head[0]}" cy="${p.head[1]}" r="${p.head[2]}"/></g>
      ${p.arrow ? arrowSvg(p.arrow, 2.5) : ''}
    </svg>`;
  }

  // Outline style: figure in a thobe, drawn as an outline.
  // Each layer is drawn twice: a wider gold pass, then the card color on top, which leaves
  // a clean outline around the whole shape. The front arm is its own layer so it shows over the body.
  // Shapes: ['c', cx, cy, r] circle · ['l', 'x,y x,y …', width] rounded line · ['p', 'x,y …'] filled polygon
  const T = 2.6; // outline thickness
  function layer(shapes) {
    const pass = (outer) => shapes.map(s => {
      const col = outer ? 'fill:currentColor;stroke:currentColor' : 'fill:var(--card);stroke:var(--card)';
      if (s[0] === 'c') return `<circle cx="${s[1]}" cy="${s[2]}" r="${s[3] + (outer ? T : 0)}" style="${col};stroke-width:0"/>`;
      if (s[0] === 'l') return `<polyline points="${s[1]}" style="fill:none;stroke:${outer ? 'currentColor' : 'var(--card)'};stroke-width:${s[2] + (outer ? 2 * T : 0)}"/>`;
      return `<polygon points="${s[1]}" style="${col};stroke-width:${outer ? 2 * T : 0.01}"/>`;
    }).join('');
    return `<g stroke-linecap="round" stroke-linejoin="round">${pass(true)}${pass(false)}</g>`;
  }
  const standBody = [['c', 64, 18, 8.5], ['l', '62,124 74,124', 6], ['p', '58,29 70,29 73,62 77,122 51,122 55,62']];
  const sitBody = [['c', 61, 56, 8.5], ['l', '84,124 50,125', 10], ['l', '48,125 43,120', 4.5],
                   ['p', '52,67 66,67 66,104 88,113 90,123 52,124 50,104']];
  const restArm = ['l', '60,74 64,96 80,107', 6.5];
  const OUTLINE_POSES = {
    takbir: { layers: [standBody, [['l', '66,35 74,44 75,23', 6.5]]] },
    qiyam: { layers: [standBody, [['l', '66,35 61,56 76,52', 6.5]]] },
    itidal: { layers: [standBody, [['l', '66,35 67,57 68,76', 6.5]]] },
    ruku: { layers: [[['c', 103, 66, 8.5], ['l', '49,124 61,124', 6], ['p', '46,62 92,60 93,72 56,75 60,122 40,122 44,74']],
                     [['l', '86,66 72,83 56,96', 6.5]]] },
    sujood: { layers: [[['c', 103, 118, 8.5], ['l', '34,124 26,118', 4.5],
                        ['p', '50,86 93,106 92,118 66,108 64,124 36,126 36,118 54,114']],
                       [['l', '88,108 84,120 98,126', 6.5]]] },
    jalsa: { layers: [sitBody, [restArm]] },
    tashahhud: { layers: [sitBody, [['l', '60,74 64,96 80,105 89,99', 6.5]]] },
    salamR: { layers: [sitBody, [restArm]], arrow: 'R' },
    salamL: { layers: [sitBody, [restArm]], arrow: 'L' },
  };
  function outline(p) {
    return `<svg viewBox="0 0 140 140" class="fig" aria-hidden="true">
      <path d="M14 131 H126" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".3"/>
      ${p.layers.map(layer).join('')}
      ${p.arrow ? arrowSvg(p.arrow, 2.5) : ''}
    </svg>`;
  }

  const FIGURES = { line: {}, solid: {}, outline: {} };
  for (const k in POSES) {
    FIGURES.line[k] = line(LINE_POSES[k]);
    FIGURES.solid[k] = solid(POSES[k]);
    FIGURES.outline[k] = outline(OUTLINE_POSES[k]);
  }
  root.FIGURES = FIGURES;
})(this);
