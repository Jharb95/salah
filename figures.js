// Original silhouette figures for each prayer position.
// Side view, facing the qibla (to the right). Drawn from rounded "capsule" limbs so they
// read as a human silhouette at any size, and inherit the app color via currentColor.
(function (root) {
  // A segment is [x1, y1, x2, y2, width]; "back" segments are the far arm/leg, drawn lighter.
  function draw(p) {
    const seg = s => `<path d="M${s[0]} ${s[1]} L${s[2]} ${s[3]}" stroke-width="${s[4]}"/>`;
    const back = (p.back || []).map(seg).join('');
    const front = (p.front || []).map(seg).join('');
    const extra = p.extra || '';
    return `<svg viewBox="0 0 140 140" class="fig" aria-hidden="true">
      <rect x="14" y="129" width="112" height="5" rx="2.5" fill="currentColor" opacity=".18"/>
      <g stroke="currentColor" stroke-linecap="round" fill="none" opacity=".45">${back}</g>
      <g stroke="currentColor" stroke-linecap="round" fill="none">${front}</g>
      <circle cx="${p.head[0]}" cy="${p.head[1]}" r="${p.head[2] || 10}" fill="currentColor"/>
      ${extra}
    </svg>`;
  }

  // Shared standing lower body + torso
  const standLegs = {
    back: [[59, 72, 57, 100, 11], [57, 100, 57, 125, 9], [57, 126, 67, 127, 7]],
    front: [[61, 72, 62, 100, 12], [62, 100, 61, 125, 10], [61, 126, 73, 127, 7], [62, 34, 60, 70, 17]],
  };
  const stand = (backArm, frontArm) => draw({
    head: [63, 19],
    back: [...standLegs.back, ...backArm],
    front: [...standLegs.front, ...frontArm],
  });

  // Shared sitting (on the heels) body
  const sitBase = {
    back: [[54, 110, 84, 117, 11], [84, 121, 52, 124, 9]],
    front: [[55, 112, 88, 120, 13], [88, 124, 52, 126, 10], [50, 126, 44, 121, 6], [56, 108, 59, 72, 17]],
  };
  const sit = (frontArm, extra) => draw({
    head: [61, 57],
    back: [...sitBase.back, [59, 76, 63, 96, 8], [63, 96, 76, 106, 7]],
    front: [...sitBase.front, ...frontArm],
    extra,
  });
  const armRest = [[60, 76, 65, 97, 9], [65, 97, 81, 108, 8]];
  const turnArrow = dir => {
    const d = dir === 'R'
      ? '<path d="M78 38 Q94 30 108 40"/><path d="M101 33 L108 40 L99 44"/>'
      : '<path d="M44 38 Q28 30 14 40"/><path d="M21 33 L14 40 L23 44"/>';
    return `<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".7">${d}</g>`;
  };

  const FIG = {
    // "Allahu Akbar" – hands raised beside the ears
    takbir: stand([[62, 38, 68, 46, 8], [68, 46, 68, 24, 7]], [[64, 38, 74, 46, 9], [74, 46, 75, 23, 8]]),
    // Standing – right hand over left on the chest
    qiyam: stand([[62, 38, 58, 56, 8], [58, 56, 72, 54, 7]], [[64, 38, 59, 58, 9], [59, 58, 77, 52, 8]]),
    // Standing straight – arms by the sides
    itidal: stand([[62, 38, 61, 56, 8], [61, 56, 62, 72, 7]], [[64, 38, 65, 57, 9], [65, 57, 67, 74, 8]]),
    // Ruku – back flat, hands on the knees
    ruku: draw({
      head: [104, 67],
      back: [[47, 72, 46, 100, 11], [46, 100, 46, 125, 9], [46, 126, 56, 127, 7], [84, 70, 70, 85, 8], [70, 85, 52, 97, 7]],
      front: [[49, 72, 50, 100, 12], [50, 100, 49, 125, 10], [49, 126, 61, 127, 7], [50, 70, 92, 67, 17],
              [88, 69, 74, 85, 9], [74, 85, 55, 98, 8]],
    }),
    // Sujood – forehead, nose, palms, knees and toes on the ground
    sujood: draw({
      head: [103, 118, 9.5],
      back: [[52, 93, 56, 122, 11], [56, 123, 32, 125, 9], [86, 111, 82, 122, 8], [82, 122, 95, 126, 7]],
      front: [[54, 93, 60, 122, 13], [60, 124, 34, 126, 10], [32, 126, 27, 118, 6], [56, 94, 93, 112, 17],
              [89, 110, 85, 121, 9], [85, 121, 99, 127, 8]],
    }),
    // Sitting between the prostrations – hands resting on the thighs
    jalsa: sit(armRest),
    // Tashahhud – sitting, right index finger raised
    tashahhud: sit([[60, 76, 65, 97, 9], [65, 97, 81, 106, 8], [82, 105, 91, 99, 3.5]]),
    // Salam to the right and to the left
    salamR: sit(armRest, turnArrow('R')),
    salamL: sit(armRest, turnArrow('L')),
  };

  root.FIGURES = FIG;
})(this);
