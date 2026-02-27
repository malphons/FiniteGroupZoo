/**
 * Mini D3 visualizations for gallery cards
 * Each family gets a small animated preview
 */

export function renderMiniViz(container, family) {
  const width = container.clientWidth || 300;
  const height = 160;
  container.style.height = height + 'px';

  const svg = d3.create('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', `0 0 ${width} ${height}`);

  switch (family.id) {
    case 'cyclic': drawCyclicMini(svg, width, height, family.color); break;
    case 'alternating': drawAlternatingMini(svg, width, height, family.color); break;
    case 'classical': drawClassicalMini(svg, width, height, family.color); break;
    case 'exceptional': drawExceptionalMini(svg, width, height, family.color); break;
    case 'twisted': drawTwistedMini(svg, width, height, family.color); break;
    case 'sporadic': drawSporadicMini(svg, width, height, family.color); break;
  }

  container.appendChild(svg.node());
}

function drawCyclicMini(svg, w, h, color) {
  const cx = w / 2, cy = h / 2, r = 55;
  const p = 7; // heptagon

  // Background circle
  svg.append('circle')
    .attr('cx', cx).attr('cy', cy).attr('r', r)
    .attr('fill', 'none').attr('stroke', color).attr('stroke-opacity', 0.15);

  // Vertices
  const vertices = Array.from({ length: p }, (_, i) => {
    const angle = (i * 2 * Math.PI / p) - Math.PI / 2;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle), i };
  });

  // Edges
  svg.selectAll('.edge')
    .data(vertices)
    .join('line')
    .attr('x1', (d, i) => d.x)
    .attr('y1', (d, i) => d.y)
    .attr('x2', (d, i) => vertices[(i + 1) % p].x)
    .attr('y2', (d, i) => vertices[(i + 1) % p].y)
    .attr('stroke', color).attr('stroke-opacity', 0.3).attr('stroke-width', 1);

  // Dots
  svg.selectAll('.vertex')
    .data(vertices)
    .join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', 4).attr('fill', color).attr('fill-opacity', 0.7);

  // Animated highlight dot
  const highlight = svg.append('circle')
    .attr('r', 6).attr('fill', color);

  let current = 0;
  function animate() {
    const v = vertices[current];
    highlight.transition().duration(600).ease(d3.easeCubicInOut)
      .attr('cx', v.x).attr('cy', v.y)
      .on('end', () => {
        current = (current + 1) % p;
        animate();
      });
  }
  highlight.attr('cx', vertices[0].x).attr('cy', vertices[0].y);
  animate();
}

function drawAlternatingMini(svg, w, h, color) {
  const n = 5;
  const topY = 35, botY = h - 35;
  const spacing = w / (n + 1);

  // Top row
  const top = Array.from({ length: n }, (_, i) => ({ x: spacing * (i + 1), y: topY, i }));
  const bot = Array.from({ length: n }, (_, i) => ({ x: spacing * (i + 1), y: botY, i }));

  // Draw a random even permutation
  function drawPerm(perm) {
    svg.selectAll('.perm-line').remove();
    perm.forEach((j, i) => {
      svg.append('line')
        .attr('class', 'perm-line')
        .attr('x1', top[i].x).attr('y1', topY + 8)
        .attr('x2', bot[j].x).attr('y2', botY - 8)
        .attr('stroke', color)
        .attr('stroke-opacity', 0)
        .attr('stroke-width', 2)
        .transition().duration(500).delay(i * 100)
        .attr('stroke-opacity', 0.6);
    });
  }

  // Dots
  svg.selectAll('.top-dot').data(top).join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', 5).attr('fill', color).attr('fill-opacity', 0.8);

  svg.selectAll('.bot-dot').data(bot).join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', 5).attr('fill', color).attr('fill-opacity', 0.8);

  // Labels
  svg.selectAll('.top-label').data(top).join('text')
    .attr('x', d => d.x).attr('y', d => d.y - 12)
    .attr('text-anchor', 'middle').attr('fill', color).attr('fill-opacity', 0.5)
    .attr('font-size', '10px').text((d, i) => i + 1);

  // Generate random even permutations
  function randomEvenPerm() {
    const arr = [0, 1, 2, 3, 4];
    let swaps = 0;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      if (i !== j) { [arr[i], arr[j]] = [arr[j], arr[i]]; swaps++; }
    }
    if (swaps % 2 !== 0) { [arr[0], arr[1]] = [arr[1], arr[0]]; }
    return arr;
  }

  drawPerm(randomEvenPerm());
  setInterval(() => drawPerm(randomEvenPerm()), 3000);
}

function drawClassicalMini(svg, w, h, color) {
  // Fano plane mini
  const cx = w / 2, cy = h / 2, r = 50;
  const points = Array.from({ length: 7 }, (_, i) => {
    const angle = (i * 2 * Math.PI / 7) - Math.PI / 2;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  });

  // Lines of Fano plane
  const lines = [[0,1,3],[1,2,4],[2,3,5],[3,4,6],[4,5,0],[5,6,1],[6,0,2]];

  lines.forEach(line => {
    // Draw arcs or lines between the 3 points
    const [a, b, c] = line.map(i => points[i]);
    svg.append('path')
      .attr('d', `M${a.x},${a.y} L${b.x},${b.y} L${c.x},${c.y}`)
      .attr('fill', 'none').attr('stroke', color).attr('stroke-opacity', 0.2).attr('stroke-width', 1);
  });

  // The inscribed circle line
  svg.append('circle')
    .attr('cx', cx).attr('cy', cy).attr('r', r * 0.01)
    .attr('fill', 'none').attr('stroke', color).attr('stroke-opacity', 0.15);

  // Points
  svg.selectAll('.fano-pt').data(points).join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', 4).attr('fill', color).attr('fill-opacity', 0.7);

  // Center point
  svg.append('circle')
    .attr('cx', cx).attr('cy', cy)
    .attr('r', 4).attr('fill', color).attr('fill-opacity', 0.7);

  // Animated highlight of one line
  let lineIdx = 0;
  function highlightLine() {
    svg.selectAll('.highlight-edge').remove();
    svg.selectAll('.highlight-pt').remove();
    const pts = lines[lineIdx].map(i => i < 7 ? points[i] : { x: cx, y: cy });
    pts.forEach((p, i) => {
      const next = pts[(i + 1) % 3];
      svg.append('line').attr('class', 'highlight-edge')
        .attr('x1', p.x).attr('y1', p.y).attr('x2', next.x).attr('y2', next.y)
        .attr('stroke', color).attr('stroke-width', 2).attr('stroke-opacity', 0)
        .transition().duration(400).attr('stroke-opacity', 0.8);
    });
    pts.forEach(p => {
      svg.append('circle').attr('class', 'highlight-pt')
        .attr('cx', p.x).attr('cy', p.y)
        .attr('r', 6).attr('fill', color).attr('fill-opacity', 0)
        .transition().duration(400).attr('fill-opacity', 1);
    });
    lineIdx = (lineIdx + 1) % lines.length;
  }
  highlightLine();
  setInterval(highlightLine, 2500);
}

function drawExceptionalMini(svg, w, h, color) {
  // E8 style root system projection (simplified)
  const cx = w / 2, cy = h / 2;
  const rings = [18, 35, 52];
  const counts = [8, 16, 8];

  rings.forEach((r, ri) => {
    const n = counts[ri];
    const offset = ri * Math.PI / n;
    for (let i = 0; i < n; i++) {
      const angle = (i * 2 * Math.PI / n) + offset;
      svg.append('circle')
        .attr('cx', cx + r * Math.cos(angle))
        .attr('cy', cy + r * Math.sin(angle))
        .attr('r', 2)
        .attr('fill', color)
        .attr('fill-opacity', 0.3 + 0.3 * (1 - ri / rings.length));
    }
  });

  // Subtle rotating animation
  const group = svg.append('g').attr('transform', `translate(${cx},${cy})`);
  const outerPts = Array.from({ length: 30 }, (_, i) => {
    const angle = i * 2 * Math.PI / 30;
    const r2 = 52 + Math.sin(i * 3) * 5;
    return { x: r2 * Math.cos(angle), y: r2 * Math.sin(angle) };
  });

  group.selectAll('.e8-outer').data(outerPts).join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', 1.5).attr('fill', color).attr('fill-opacity', 0.2);

  let angle = 0;
  function rotateE8() {
    angle += 0.3;
    group.attr('transform', `translate(${cx},${cy}) rotate(${angle})`);
    requestAnimationFrame(rotateE8);
  }
  rotateE8();
}

function drawTwistedMini(svg, w, h, color) {
  // Dynkin diagram folding animation
  const cx = w / 2, cy = h / 2;
  const nodeSpacing = 30;

  // D4 diagram: 3 branches from center
  const nodes = [
    { x: cx - nodeSpacing, y: cy, label: '1' },
    { x: cx, y: cy, label: '2' },
    { x: cx + nodeSpacing, y: cy - nodeSpacing * 0.7, label: '3' },
    { x: cx + nodeSpacing, y: cy + nodeSpacing * 0.7, label: '4' },
  ];

  // Edges
  const edges = [[0,1],[1,2],[1,3]];
  edges.forEach(([a, b]) => {
    svg.append('line')
      .attr('x1', nodes[a].x).attr('y1', nodes[a].y)
      .attr('x2', nodes[b].x).attr('y2', nodes[b].y)
      .attr('stroke', color).attr('stroke-opacity', 0.3).attr('stroke-width', 1.5);
  });

  const nodeEls = svg.selectAll('.dnode')
    .data(nodes).join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', 6).attr('fill', 'none').attr('stroke', color).attr('stroke-width', 1.5);

  // Folding animation: nodes 2 and 3 merge
  let folded = false;
  function toggleFold() {
    folded = !folded;
    nodeEls.transition().duration(1200).ease(d3.easeCubicInOut)
      .attr('cx', (d, i) => {
        if (!folded) return d.x;
        if (i === 2 || i === 3) return cx + nodeSpacing;
        return d.x;
      })
      .attr('cy', (d, i) => {
        if (!folded) return d.y;
        if (i === 2 || i === 3) return cy;
        return d.y;
      })
      .attr('fill', (d, i) => {
        if (folded && (i === 2 || i === 3)) return color;
        return 'none';
      });
  }
  setInterval(toggleFold, 2500);

  // Arrow indicating triality
  svg.append('text')
    .attr('x', cx + nodeSpacing + 16).attr('y', cy)
    .attr('text-anchor', 'start').attr('dominant-baseline', 'middle')
    .attr('fill', color).attr('fill-opacity', 0.3).attr('font-size', '18px')
    .text('⟲');
}

function drawSporadicMini(svg, w, h, color) {
  // Constellation of 26 sporadic groups
  const cx = w / 2, cy = h / 2;
  const groups = [];

  // Create organic-looking cluster
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * 2 * Math.PI + Math.sin(i * 2.7) * 0.5;
    const dist = 20 + Math.random() * 40;
    const size = i < 20 ? 2 + Math.random() * 3 : 1.5; // Happy family vs pariahs
    groups.push({
      x: cx + dist * Math.cos(angle),
      y: cy + dist * Math.sin(angle),
      r: size,
      happy: i < 20
    });
  }

  // Subtle connections (subgroup relations)
  for (let i = 0; i < 15; i++) {
    const a = Math.floor(Math.random() * 20);
    const b = Math.floor(Math.random() * 20);
    if (a !== b) {
      svg.append('line')
        .attr('x1', groups[a].x).attr('y1', groups[a].y)
        .attr('x2', groups[b].x).attr('y2', groups[b].y)
        .attr('stroke', color).attr('stroke-opacity', 0.08).attr('stroke-width', 0.5);
    }
  }

  // Dots
  svg.selectAll('.sporadic-dot')
    .data(groups).join('circle')
    .attr('cx', d => d.x).attr('cy', d => d.y)
    .attr('r', d => d.r)
    .attr('fill', d => d.happy ? color : '#aaa')
    .attr('fill-opacity', d => d.happy ? 0.6 : 0.3);

  // Monster (biggest dot in center)
  const monster = svg.append('circle')
    .attr('cx', cx).attr('cy', cy)
    .attr('r', 8).attr('fill', color).attr('fill-opacity', 0.4);

  // Pulsing animation on monster
  function pulse() {
    monster.transition().duration(1500).ease(d3.easeSinInOut)
      .attr('r', 11).attr('fill-opacity', 0.7)
      .transition().duration(1500).ease(d3.easeSinInOut)
      .attr('r', 8).attr('fill-opacity', 0.4)
      .on('end', pulse);
  }
  pulse();
}
