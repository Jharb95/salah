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

  const FIGURES = { line: {}, solid: {} };
  for (const k in POSES) { FIGURES.line[k] = line(LINE_POSES[k]); FIGURES.solid[k] = solid(POSES[k]); }
  root.FIGURES = FIGURES;
})(this);
