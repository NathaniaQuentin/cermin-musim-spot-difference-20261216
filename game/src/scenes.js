// scenes.js — empat scene Cermin Musim, semua digambar prosedural dengan canvas.
// Setiap scene digambar dua kali: gambar A apa adanya, gambar B dengan
// sekumpulan perubahan (diff) diterapkan. Koordinat diff adalah pusat
// lingkaran kliknya di ruang panel 604x342.

export const PANEL_W = 604;
export const PANEL_H = 342;

// ---------- alat gambar kecil ----------
function circle(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
function rrect(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round'; c.stroke();
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}
function shadowEllipse(c, x, y, rx, ry) { ellipse(c, x, y, rx, ry, 'rgba(40,25,10,0.18)'); }
function cloud(c, x, y, s, fill = 'rgba(255,255,255,0.95)') {
  ellipse(c, x, y, 34 * s, 17 * s, fill);
  ellipse(c, x - 26 * s, y + 5 * s, 24 * s, 13 * s, fill);
  ellipse(c, x + 28 * s, y + 5 * s, 26 * s, 14 * s, fill);
  ellipse(c, x + 2 * s, y - 10 * s, 24 * s, 15 * s, fill);
}
function bird(c, x, y, s, col = '#33506e') {
  c.beginPath();
  c.moveTo(x - 9 * s, y); c.quadraticCurveTo(x - 3 * s, y - 6 * s, x, y);
  c.quadraticCurveTo(x + 3 * s, y - 6 * s, x + 9 * s, y);
  c.strokeStyle = col; c.lineWidth = 2.2 * s; c.lineCap = 'round'; c.stroke();
}
function flower(c, x, y, petal, center = '#ffd94d', s = 1) {
  line(c, x, y + 12 * s, x, y, '#3e7d3a', 2.4 * s);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(c, x + Math.cos(a) * 6 * s, y - 4 * s + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  circle(c, x, y - 4 * s, 4 * s, center);
}
function butterfly(c, x, y, wing, spot) {
  ellipse(c, x - 10, y - 6, 11, 7, wing, -0.6);
  ellipse(c, x + 10, y - 6, 11, 7, wing, 0.6);
  ellipse(c, x - 8, y + 6, 8, 5.5, wing, 0.5);
  ellipse(c, x + 8, y + 6, 8, 5.5, wing, -0.5);
  circle(c, x - 11, y - 7, 2.6, spot); circle(c, x + 11, y - 7, 2.6, spot);
  ellipse(c, x, y, 2.6, 9, '#3a2a4a');
  line(c, x, y - 8, x - 6, y - 16, '#3a2a4a', 1.6);
  line(c, x, y - 8, x + 6, y - 16, '#3a2a4a', 1.6);
}
function catSitting(c, x, y, fur, stripe, tailUp) {
  shadowEllipse(c, x, y + 26, 30, 6);
  // ekor
  c.beginPath();
  if (tailUp) { c.moveTo(x + 18, y + 18); c.quadraticCurveTo(x + 38, y + 6, x + 34, y - 22); }
  else { c.moveTo(x + 18, y + 20); c.quadraticCurveTo(x + 42, y + 26, x + 46, y + 14); }
  c.strokeStyle = fur; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
  ellipse(c, x, y + 8, 21, 19, fur);                 // badan
  circle(c, x, y - 16, 15, fur);                     // kepala
  poly(c, [[x - 13, y - 24], [x - 15, y - 38], [x - 3, y - 29]], fur);  // telinga
  poly(c, [[x + 13, y - 24], [x + 15, y - 38], [x + 3, y - 29]], fur);
  poly(c, [[x - 11, y - 27], [x - 12, y - 34], [x - 5, y - 29]], '#f2a7bb');
  poly(c, [[x + 11, y - 27], [x + 12, y - 34], [x + 5, y - 29]], '#f2a7bb');
  for (let i = -1; i <= 1; i++) line(c, x + i * 8, y - 2, x + i * 8, y + 12, stripe, 3.4);
  circle(c, x - 5.5, y - 17, 2.1, '#26202e'); circle(c, x + 5.5, y - 17, 2.1, '#26202e');
  poly(c, [[x - 2.4, y - 12], [x + 2.4, y - 12], [x, y - 9.4]], '#e56b8c');
  ellipse(c, x - 12, y + 25, 8, 4.4, fur); ellipse(c, x + 12, y + 25, 8, 4.4, fur);
}

// ---------- Scene 1: Kebun Dua Musim ----------
function drawGarden(c, has) {
  rect(c, 0, 0, PANEL_W, PANEL_H, grad(c, 0, 0, 0, 240, [[0, '#7ec3ee'], [0.65, '#bfe6f7'], [1, '#e8f7e4']]));
  // matahari (diff: warna + jumlah sinar)
  const sunCol = has('sun') ? '#ffb3c8' : '#ffd94d';
  const rays = has('sun') ? 8 : 12;
  c.save(); c.translate(84, 60);
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * Math.PI * 2;
    line(c, Math.cos(a) * 34, Math.sin(a) * 34, Math.cos(a) * 46, Math.sin(a) * 46, sunCol, 5);
  }
  circle(c, 0, 0, 30, sunCol); circle(c, 0, 0, 24, has('sun') ? '#ffd3e0' : '#ffe98a');
  circle(c, -8, -4, 3, '#8a5a17'); circle(c, 8, -4, 3, '#8a5a17');
  c.beginPath(); c.arc(0, 3, 10, 0.25, Math.PI - 0.25); c.strokeStyle = '#8a5a17'; c.lineWidth = 3; c.stroke();
  c.restore();
  cloud(c, 238, 48, 0.95); cloud(c, 452, 38, 0.8);
  // awan kecil (diff: hilang di B)
  if (!has('cloud')) cloud(c, 338, 84, 0.55, 'rgba(255,255,255,0.9)');
  bird(c, 180, 96, 1); bird(c, 214, 112, 0.8); bird(c, 520, 92, 0.9);
  // bukit jauh + ladang
  ellipse(c, 90, 268, 230, 92, '#8fd07a'); ellipse(c, 520, 272, 240, 96, '#7cc46a');
  rect(c, 0, 252, PANEL_W, 90, grad(c, 0, 252, 0, 342, [[0, '#69b455'], [1, '#4c8f3e']]));
  // jalan setapak
  poly(c, [[150, 342], [196, 342], [186, 262], [168, 262]], '#e8d3a8');
  poly(c, [[196, 342], [210, 342], [192, 262], [186, 262]], '#dcc491');
  // rumah kecil
  shadowEllipse(c, 150, 266, 86, 10);
  rect(c, 92, 188, 116, 76, '#fff3dc');
  rect(c, 92, 188, 116, 10, '#f0dcb8');
  poly(c, [[80, 190], [150, 138], [220, 190]], '#c8543f');
  poly(c, [[92, 190], [150, 148], [208, 190]], '#d96a50');
  rect(c, 182, 150, 16, 30, '#a89880'); rect(c, 180, 146, 20, 8, '#8a7a64');
  cloud(c, 190, 132, 0.34, 'rgba(255,255,255,0.75)');
  // jendela + gorden (diff: warna gorden)
  rrect(c, 106, 204, 34, 34, 4, '#7fb6d9');
  rect(c, 106, 204, 11, 34, has('curtain') ? '#7a4fd0' : '#e56b8c');
  rect(c, 129, 204, 11, 34, has('curtain') ? '#7a4fd0' : '#e56b8c');
  line(c, 123, 204, 123, 238, '#fff3dc', 3);
  // pintu + jendela bundar
  rrect(c, 162, 216, 30, 48, 12, '#8a5a33'); circle(c, 186, 242, 3, '#ffd94d');
  circle(c, 150, 176, 11, '#7fb6d9'); line(c, 139, 176, 161, 176, '#fff3dc', 3); line(c, 150, 165, 150, 187, '#fff3dc', 3);
  // pohon apel besar
  shadowEllipse(c, 482, 292, 92, 11);
  poly(c, [[470, 292], [478, 214], [492, 214], [498, 292]], '#7a4a28');
  line(c, 484, 232, 446, 198, '#7a4a28', 9); line(c, 486, 226, 522, 196, '#7a4a28', 9);
  const blobs = [[482, 150, 58], [430, 176, 42], [534, 174, 44], [456, 122, 40], [512, 120, 42]];
  for (const [x, y, r] of blobs) circle(c, x, y, r, '#3f8f46');
  for (const [x, y, r] of blobs) circle(c, x - 8, y - 10, r * 0.72, '#55ab5a');
  const apples = [[446, 158], [482, 128], [518, 152], [430, 196], [540, 198], [478, 182], [506, 104]];
  apples.forEach(([x, y], i) => {
    if (i === 2 && has('apple')) return;             // diff: satu apel hilang
    circle(c, x, y, 8, '#e23b3b'); circle(c, x - 2.5, y - 2.5, 2.6, '#ff9a8a');
    line(c, x, y - 8, x + 2, y - 13, '#5a3a1a', 2);
    ellipse(c, x + 6, y - 12, 5, 2.6, '#55ab5a', -0.5);
  });
  // pagar kayu (diff: satu papan hilang)
  for (let i = 0; i < 9; i++) {
    const x = 248 + i * 38;
    if (i === 7 && has('fence')) continue;
    poly(c, [[x, 252], [x + 7, 242], [x + 14, 252], [x + 14, 288], [x, 288]], '#c99a63');
    rect(c, x, 252, 3, 36, '#b5854f');
  }
  rect(c, 244, 258, 352, 6, '#b5854f'); rect(c, 244, 276, 352, 6, '#b5854f');
  // semak + bunga-bunga
  for (const x of [60, 268, 356, 566]) { circle(c, x, 292, 24, '#3f8f46'); circle(c, x + 20, 298, 18, '#55ab5a'); }
  const petals = ['#ff7eb0', '#ffb84d', '#b18cff', '#ff7eb0', '#5ec8e0', '#ffb84d', '#ff7eb0', '#b18cff'];
  petals.forEach((p, i) => {
    const x = 36 + i * 74, y = 312 + (i % 2) * 12;
    // diff: bunga ke-4 berganti warna
    flower(c, x, y, i === 3 && has('flower') ? '#3ec6e0' : p, '#fff3b0', 1.15);
  });
  flower(c, 96, 300, '#ff7eb0'); flower(c, 420, 318, '#ffb84d'); flower(c, 548, 316, '#b18cff');
  // kupu-kupu (diff: warna sayap)
  butterfly(c, 384, 168, has('butterfly') ? '#3ec6e0' : '#ff8a3d', '#fff3dc');
  butterfly(c, 268, 140, '#b18cff', '#ffe98a');
  // penyiram tanaman (diff: warna)
  const can = has('can') ? '#e56b8c' : '#3e9db8';
  shadowEllipse(c, 316, 300, 34, 6);
  rrect(c, 296, 272, 40, 28, 6, can);
  line(c, 296, 280, 274, 264, can, 7); circle(c, 272, 262, 6, can);
  c.beginPath(); c.arc(340, 282, 12, -1.2, 1.2); c.strokeStyle = can; c.lineWidth = 6; c.stroke();
  // kucing di jalan (diff: ekor naik vs turun)
  catSitting(c, 196, 300, '#f0a04b', '#c97a2e', !has('cat'));
}

// ---------- Scene 2: Bengkel Jam ----------
function gear(c, x, y, r, teeth, fill, hole) {
  c.save(); c.translate(x, y);
  for (let i = 0; i < teeth; i++) {
    c.save(); c.rotate((i / teeth) * Math.PI * 2);
    rect(c, -r * 0.16, -r * 1.18, r * 0.32, r * 0.34, fill);
    c.restore();
  }
  circle(c, 0, 0, r, fill); circle(c, 0, 0, r * 0.38, hole);
  c.restore();
}
function jar(c, x, y, body, lid) {
  rrect(c, x, y, 26, 34, 6, body);
  rect(c, x + 3, y - 7, 20, 8, lid);
  rect(c, x + 5, y + 6, 6, 20, 'rgba(255,255,255,0.35)');
}
function drawWorkshop(c, has) {
  rect(c, 0, 0, PANEL_W, PANEL_H, grad(c, 0, 0, 0, 342, [[0, '#274b5c'], [1, '#1b3542']]));
  // pola dinding: titik-titik samar
  c.fillStyle = 'rgba(255,255,255,0.05)';
  for (let x = 24; x < 604; x += 48) for (let y = 22; y < 260; y += 44) { c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); }
  rect(c, 0, 282, PANEL_W, 60, '#5a3d26');
  for (let x = 0; x < 604; x += 76) line(c, x, 282, x - 18, 342, '#4a3018', 3);
  rect(c, 0, 278, PANEL_W, 6, '#6e4c2e');
  // jendela + bulan (diff: fase bulan)
  rrect(c, 36, 34, 118, 142, 10, '#12242f');
  rrect(c, 42, 40, 106, 130, 8, grad(c, 0, 40, 0, 170, [[0, '#16283f'], [1, '#2c4a6e']]));
  const stars = [[58, 58], [84, 48], [128, 62], [66, 96], [140, 110], [96, 130], [56, 148], [134, 150]];
  for (const [x, y] of stars) circle(c, x, y, 2, '#ffeeb0');
  circle(c, 112, 76, 21, '#f7e8b8');
  if (has('moon')) circle(c, 122, 70, 18, '#1d3550');   // sabit di B
  else { circle(c, 104, 70, 4, '#e3d09a'); circle(c, 118, 84, 3, '#e3d09a'); }
  line(c, 95, 40, 95, 170, '#12242f', 6); line(c, 42, 105, 148, 105, '#12242f', 6);
  rrect(c, 30, 172, 130, 10, 4, '#6e4c2e');
  // jam dinding besar (diff: jarum jam)
  shadowEllipse(c, 306, 168, 66, 8);
  circle(c, 302, 104, 62, '#8a5a33'); circle(c, 302, 104, 55, '#fdf3dc');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(c, 302 + Math.sin(a) * (big ? 42 : 47), 104 - Math.cos(a) * (big ? 42 : 47),
      302 + Math.sin(a) * 51, 104 - Math.cos(a) * 51, '#5a3d26', big ? 4 : 2);
  }
  const hourA = has('clock') ? (7.35 / 12) * Math.PI * 2 : (10.1 / 12) * Math.PI * 2;
  const minA = has('clock') ? (21 / 60) * Math.PI * 2 : (6 / 60) * Math.PI * 2;
  line(c, 302, 104, 302 + Math.sin(hourA) * 30, 104 - Math.cos(hourA) * 30, '#33302e', 6);
  line(c, 302, 104, 302 + Math.sin(minA) * 44, 104 - Math.cos(minA) * 44, '#33302e', 4);
  circle(c, 302, 104, 5, '#c8543f');
  // rak kiri: toples (diff: warna toples tengah) + buku
  rect(c, 186, 196, 150, 8, '#6e4c2e');
  jar(c, 196, 160, '#7fc8a9', '#c8543f');
  jar(c, 232, 160, has('jar') ? '#b18cff' : '#e8b84d', '#3e7d6e');
  jar(c, 268, 160, '#e88ca0', '#5a3d26');
  const bookCols = ['#c8543f', '#3e7d6e', '#e8b84d', '#4a6ec8', '#8a5aa8'];
  bookCols.forEach((col, i) => {
    if (i === 3 && has('book')) return;               // diff: satu buku hilang
    const x = 196 + i * 17;
    rrect(c, x, 216 - (i % 2) * 4, 14, 40 + (i % 2) * 4, 2, col);
    rect(c, x + 2, 224 - (i % 2) * 4, 10, 3, 'rgba(255,255,255,0.55)');
  });
  rect(c, 186, 256, 150, 8, '#6e4c2e');
  // poster bintang (diff: jumlah bintang)
  rrect(c, 424, 36, 110, 92, 6, '#fdf3dc');
  rrect(c, 430, 42, 98, 80, 4, '#2c3e63');
  const posterStars = has('poster') ? [[452, 66], [480, 92], [508, 62]] : [[452, 66], [480, 92], [508, 62], [464, 106], [500, 104]];
  for (const [x, y] of posterStars) {
    poly(c, [[x, y - 9], [x + 2.6, y - 2.6], [x + 9, y - 2.6], [x + 4, y + 1.8], [x + 5.6, y + 8.4], [x, y + 4.4], [x - 5.6, y + 8.4], [x - 4, y + 1.8], [x - 9, y - 2.6], [x - 2.6, y - 2.6]], '#ffd94d');
  }
  circle(c, 480, 66, 10, '#f7e8b8');
  // lampu gantung (diff: warna kap + nyala)
  line(c, 556, 0, 556, 150, '#12242f', 4);
  const lampOn = !has('lamp');
  if (lampOn) { const g = c.createRadialGradient(556, 196, 8, 556, 196, 96); g.addColorStop(0, 'rgba(255,214,120,0.5)'); g.addColorStop(1, 'rgba(255,214,120,0)'); rect(c, 444, 100, 160, 200, g); }
  poly(c, [[526, 186], [586, 186], [570, 150], [542, 150]], has('lamp') ? '#7a4fd0' : '#e8873a');
  circle(c, 556, 190, 9, lampOn ? '#ffe98a' : '#9a94a8');
  // meja kerja + roda gigi (diff: warna roda gigi besar)
  shadowEllipse(c, 420, 316, 170, 10);
  rect(c, 300, 252, 268, 14, '#8a5a33'); rect(c, 300, 252, 268, 5, '#a87444');
  rect(c, 314, 266, 14, 52, '#6e4c2e'); rect(c, 540, 266, 14, 52, '#6e4c2e');
  gear(c, 356, 224, 26, 9, has('gear') ? '#3ec6e0' : '#d9a13b', '#274b5c');
  gear(c, 402, 238, 17, 8, '#b8c4cc', '#274b5c');
  gear(c, 330, 244, 12, 7, '#c8543f', '#274b5c');
  // jam meja kecil + mug + obeng
  circle(c, 470, 228, 21, '#3e7d6e'); circle(c, 470, 228, 16, '#fdf3dc');
  line(c, 470, 228, 470, 217, '#33302e', 3); line(c, 470, 228, 478, 232, '#33302e', 3);
  line(c, 458, 246, 452, 254, '#3e7d6e', 4); line(c, 482, 246, 488, 254, '#3e7d6e', 4);
  rrect(c, 512, 226, 24, 26, 4, '#c8543f');
  c.beginPath(); c.arc(540, 239, 8, -1.2, 1.2); c.strokeStyle = '#c8543f'; c.lineWidth = 5; c.stroke();
  line(c, 420, 248, 452, 240, '#e8b84d', 6); line(c, 452, 240, 462, 238, '#b8c4cc', 4);
  // kucing tidur di karpet (diff: warna kalung lonceng)
  ellipse(c, 120, 312, 86, 20, '#7a3b4f'); ellipse(c, 120, 310, 70, 15, '#93506a');
  ellipse(c, 118, 300, 42, 17, '#8d99ae');
  circle(c, 82, 292, 16, '#8d99ae');
  poly(c, [[70, 282], [68, 268], [80, 276]], '#8d99ae');
  poly(c, [[94, 282], [96, 268], [84, 276]], '#8d99ae');
  line(c, 74, 292, 82, 292, '#33302e', 2.4); line(c, 88, 292, 96, 292, '#33302e', 2.4);
  for (let i = 0; i < 3; i++) line(c, 112 + i * 14, 288, 112 + i * 14, 306, '#6e7a8e', 4);
  circle(c, 96, 306, 5, has('bell') ? '#3ec6e0' : '#ffd94d');
  c.beginPath(); c.moveTo(158, 304); c.quadraticCurveTo(186, 296, 182, 282);
  c.strokeStyle = '#8d99ae'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
}

// ---------- Scene 3: Stasiun Kereta Kecil ----------
function drawStation(c, has) {
  rect(c, 0, 0, PANEL_W, PANEL_H, grad(c, 0, 0, 0, 230, [[0, '#f7b267'], [0.55, '#f4845f'], [1, '#e56b6f']]));
  circle(c, 516, 66, 30, '#ffe3a3'); circle(c, 516, 66, 38, 'rgba(255,227,163,0.35)');
  cloud(c, 110, 52, 0.85, 'rgba(255,220,200,0.9)'); cloud(c, 330, 40, 0.7, 'rgba(255,220,200,0.85)');
  bird(c, 210, 84, 1, '#5a2e3e'); bird(c, 246, 98, 0.8, '#5a2e3e');
  // gunung
  poly(c, [[-10, 216], [110, 110], [230, 216]], '#7a4a63');
  poly(c, [[84, 136], [110, 110], [136, 136], [122, 130], [110, 140], [98, 130]], '#fdf3dc');
  poly(c, [[380, 216], [500, 124], [614, 216]], '#8a5570');
  poly(c, [[478, 146], [500, 124], [522, 146], [510, 140], [500, 150], [490, 140]], '#fdf3dc');
  rect(c, 0, 214, PANEL_W, 128, grad(c, 0, 214, 0, 342, [[0, '#6e5a6e'], [1, '#4a3a4e']]));
  // bangunan stasiun
  shadowEllipse(c, 118, 258, 110, 9);
  rect(c, 34, 168, 168, 88, '#fdf0d5');
  poly(c, [[22, 170], [118, 118], [214, 170]], '#a63d40');
  poly(c, [[36, 170], [118, 128], [200, 170]], '#bc4b4e');
  // papan nama (diff: huruf terakhir papan)
  rrect(c, 62, 176, 112, 24, 5, '#33506e');
  c.fillStyle = '#fdf3dc'; c.font = 'bold 15px Georgia, serif'; c.textAlign = 'center';
  c.fillText(has('sign') ? 'SENJA RAYA!' : 'SENJA RAYA', 118, 193);
  // jendela stasiun (diff: satu jendela menyala)
  [44, 158].forEach((x, i) => {
    rrect(c, x, 210, 30, 34, 4, i === 1 && has('window') ? '#ffd94d' : '#7fb6d9');
    line(c, x + 15, 210, x + 15, 244, '#fdf0d5', 3);
  });
  rrect(c, 104, 212, 28, 44, 11, '#7a4a28'); circle(c, 125, 236, 2.6, '#ffd94d');
  // jam peron (diff: jarum)
  line(c, 238, 256, 238, 178, '#33302e', 6);
  circle(c, 238, 162, 24, '#fdf3dc'); circle(c, 238, 162, 24, null);
  c.beginPath(); c.arc(238, 162, 24, 0, 7); c.strokeStyle = '#33302e'; c.lineWidth = 5; c.stroke();
  const pa = has('pclock') ? 2.4 : 5.6, pb = has('pclock') ? 0.7 : 3.4;
  line(c, 238, 162, 238 + Math.sin(pa) * 13, 162 - Math.cos(pa) * 13, '#33302e', 4);
  line(c, 238, 162, 238 + Math.sin(pb) * 18, 162 - Math.cos(pb) * 18, '#c8543f', 3);
  // lampu peron (diff: menyala vs mati)
  line(c, 566, 262, 566, 176, '#33302e', 6);
  if (!has('lamp')) { const g = c.createRadialGradient(566, 164, 4, 566, 164, 58); g.addColorStop(0, 'rgba(255,230,150,0.75)'); g.addColorStop(1, 'rgba(255,230,150,0)'); rect(c, 500, 100, 104, 130, g); }
  poly(c, [[548, 158], [584, 158], [574, 140], [558, 140]], '#33506e');
  circle(c, 566, 164, 9, has('lamp') ? '#8d99ae' : '#ffe98a');
  // rel
  rect(c, 0, 292, PANEL_W, 50, '#3e3042');
  for (let x = 6; x < 604; x += 34) rect(c, x, 300, 22, 34, '#5a4232');
  rect(c, 0, 302, PANEL_W, 5, '#c8ccd4'); rect(c, 0, 326, PANEL_W, 5, '#c8ccd4');
  // kereta: lokomotif + gerbong
  shadowEllipse(c, 420, 306, 190, 10);
  // gerbong penumpang
  rrect(c, 404, 206, 168, 74, 10, '#3e7d6e');
  rect(c, 404, 206, 168, 14, '#2f6355');
  [420, 456, 492, 528].forEach((x, i) => {
    // diff: jendela gerbong ketiga berganti warna tirai
    rrect(c, x, 228, 26, 28, 4, i === 2 && has('coach') ? '#e56b8c' : '#ffe9b0');
    line(c, x + 13, 228, x + 13, 256, '#2f6355', 3);
  });
  rect(c, 404, 266, 168, 8, '#ffd94d');
  // lokomotif
  rrect(c, 268, 216, 128, 64, 10, '#a63d40');
  rect(c, 268, 216, 128, 12, '#8a2f33');
  rrect(c, 344, 176, 52, 52, 8, '#bc4b4e');
  rrect(c, 354, 186, 32, 28, 4, '#ffe9b0');
  poly(c, [[338, 178], [402, 178], [392, 162], [348, 162]], '#5a2e3e');
  rect(c, 282, 188, 20, 30, '#5a2e3e'); rect(c, 276, 182, 32, 10, '#5a2e3e');
  circle(c, 262, 240, 12, '#ffd94d'); circle(c, 262, 240, 7, '#fff3b0');
  poly(c, [[252, 280], [272, 252], [272, 280]], '#5a2e3e');
  // kepulan asap (diff: satu kepulan hilang)
  cloud(c, 292, 158, 0.5, 'rgba(255,255,255,0.92)');
  if (!has('smoke')) cloud(c, 322, 130, 0.66, 'rgba(255,255,255,0.88)');
  cloud(c, 362, 104, 0.8, 'rgba(255,255,255,0.8)');
  // roda (diff: warna roda lokomotif besar)
  const wheel = (x, y, r, col) => {
    circle(c, x, y, r, col); circle(c, x, y, r * 0.34, '#fdf3dc');
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI; line(c, x - Math.cos(a) * r * 0.85, y - Math.sin(a) * r * 0.85, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, '#fdf3dc', 3); }
  };
  wheel(306, 288, 20, has('wheel') ? '#3e7d6e' : '#5a2e3e');
  wheel(362, 292, 15, '#5a2e3e'); wheel(438, 292, 15, '#33302e'); wheel(534, 292, 15, '#33302e');
  // koper di peron (diff: warna koper)
  shadowEllipse(c, 150, 292, 52, 7);
  rrect(c, 112, 258, 52, 34, 6, has('case') ? '#3ec6e0' : '#e8b84d');
  rect(c, 112, 272, 52, 6, 'rgba(90,58,26,0.55)');
  c.beginPath(); c.arc(138, 258, 12, Math.PI, 0); c.strokeStyle = '#5a3a1a'; c.lineWidth = 5; c.stroke();
  rrect(c, 170, 268, 36, 24, 5, '#7a4fd0'); rect(c, 170, 278, 36, 5, 'rgba(255,255,255,0.4)');
  // bendera kecil di atap stasiun (diff: warna bendera)
  line(c, 118, 118, 118, 92, '#5a3a1a', 4);
  poly(c, [[118, 92], [144, 99], [118, 107]], has('flag') ? '#3ec6e0' : '#ffd94d');
}

// ---------- Scene 4: Dapur Roti Pagi ----------
function loaf(c, x, y, s, crust = '#d9963f') {
  ellipse(c, x, y, 26 * s, 15 * s, crust);
  ellipse(c, x, y - 4 * s, 22 * s, 11 * s, '#eab464');
  for (let i = -1; i <= 1; i++) line(c, x + i * 12 * s - 4 * s, y - 12 * s, x + i * 12 * s + 3 * s, y - 5 * s, '#c47f2e', 2.6 * s);
}
function drawBakery(c, has) {
  rect(c, 0, 0, PANEL_W, PANEL_H, grad(c, 0, 0, 0, 342, [[0, '#f7e3c2'], [1, '#eecfa3']]));
  // ubin dinding
  c.strokeStyle = 'rgba(180,130,80,0.25)'; c.lineWidth = 2;
  for (let x = 0; x <= 604; x += 52) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 258); c.stroke(); }
  for (let y = 0; y <= 258; y += 44) { c.beginPath(); c.moveTo(0, y); c.lineTo(604, y); c.stroke(); }
  rect(c, 0, 292, PANEL_W, 50, '#b5854f');
  for (let x = 0; x < 604; x += 68) line(c, x, 292, x - 14, 342, '#9a6f3e', 3);
  // jendela pagi + tirai (diff: pola tirai)
  rrect(c, 428, 28, 140, 128, 10, '#8a5a33');
  c.save();
  c.beginPath(); c.roundRect(436, 36, 124, 112, 7); c.clip();
  rect(c, 436, 36, 124, 112, grad(c, 0, 36, 0, 148, [[0, '#aee0f5'], [1, '#fdf0c8']]));
  circle(c, 528, 66, 18, '#ffd94d');
  cloud(c, 472, 64, 0.5); ellipse(c, 470, 152, 62, 26, '#8fd07a'); ellipse(c, 548, 154, 52, 24, '#7cc46a');
  c.restore();
  const curtain = has('curtain') ? '#5ec8a0' : '#e56b8c';
  poly(c, [[436, 36], [472, 36], [458, 112], [436, 122]], curtain);
  poly(c, [[560, 36], [524, 36], [538, 112], [560, 122]], curtain);
  if (!has('curtain')) { circle(c, 450, 62, 4, '#fff'); circle(c, 446, 92, 4, '#fff'); circle(c, 546, 62, 4, '#fff'); circle(c, 550, 92, 4, '#fff'); }
  line(c, 498, 36, 498, 148, '#8a5a33', 5);
  // papan menu (diff: satu baris menu hilang)
  rrect(c, 36, 30, 150, 118, 8, '#5a3d26');
  rrect(c, 43, 37, 136, 104, 5, '#2e4038');
  c.fillStyle = '#fdf3dc'; c.font = 'bold 16px Georgia, serif'; c.textAlign = 'center';
  c.fillText('MENU PAGI', 111, 60);
  line(c, 62, 70, 160, 70, '#e8b84d', 2.4);
  const rows = has('menu') ? 3 : 4;
  for (let i = 0; i < rows; i++) {
    const y = 88 + i * 15;
    line(c, 56, y, 118, y, 'rgba(253,243,220,0.85)', 3.4);
    line(c, 140, y, 164, y, '#ffd94d', 3.4);
  }
  // rak roti dua tingkat
  rect(c, 36, 196, 236, 9, '#8a5a33'); rect(c, 36, 252, 236, 9, '#8a5a33');
  line(c, 48, 196, 48, 261, '#8a5a33', 7); line(c, 260, 196, 260, 261, '#8a5a33', 7);
  loaf(c, 84, 182, 1); loaf(c, 148, 182, 1.06); loaf(c, 216, 182, 0.96);
  // croissant-ish gulungan + donat (diff: warna glasir donat)
  for (let i = 0; i < 3; i++) { circle(c, 66 + i * 30, 238, 13, '#e0a458'); circle(c, 66 + i * 30, 238, 7, '#c47f2e'); }
  const glaze = has('donut') ? '#5ec8a0' : '#e56b8c';
  [[176, 236], [214, 240], [248, 234]].forEach(([x, y]) => {
    circle(c, x, y, 15, '#e8b878'); circle(c, x, y - 2, 13, glaze); circle(c, x, y - 2, 5, '#f7e3c2');
    circle(c, x - 6, y - 8, 1.8, '#fff'); circle(c, x + 6, y - 4, 1.8, '#ffd94d');
  });
  // oven bata (diff: api menyala vs padam)
  shadowEllipse(c, 368, 300, 86, 9);
  rrect(c, 300, 168, 136, 124, 14, '#a85a44');
  for (let y = 184; y < 288; y += 22) line(c, 304, y, 432, y, 'rgba(90,40,26,0.4)', 3);
  c.beginPath(); c.arc(368, 244, 40, Math.PI, 0); c.lineTo(408, 292); c.lineTo(328, 292); c.closePath();
  c.fillStyle = '#2e1a12'; c.fill();
  if (!has('oven')) {
    poly(c, [[344, 290], [356, 252], [366, 276], [378, 246], [392, 290]], '#ff8a2a');
    poly(c, [[354, 290], [364, 264], [374, 278], [384, 290]], '#ffd94d');
  } else {
    ellipse(c, 368, 286, 30, 7, '#5a4a42');
  }
  rect(c, 322, 152, 92, 18, '#8a4634');
  loaf(c, 368, 140, 0.9);
  // meja + kue bertingkat (diff: ceri di puncak hilang)
  rect(c, 452, 256, 136, 12, '#8a5a33'); rect(c, 464, 268, 12, 34, '#6e4c2e'); rect(c, 564, 268, 12, 34, '#6e4c2e');
  ellipse(c, 520, 256, 52, 8, '#fdf3dc');
  rrect(c, 478, 222, 84, 32, 7, '#f7c8d8'); rect(c, 478, 222, 84, 9, '#e56b8c');
  rrect(c, 492, 196, 56, 28, 7, '#fdf0d5'); rect(c, 492, 196, 56, 8, '#b18cff');
  if (!has('cherry')) { circle(c, 520, 188, 9, '#d92b4f'); circle(c, 517, 185, 3, '#ff9ab0'); line(c, 520, 180, 528, 170, '#3e7d3a', 2.6); }
  // toples tepung + sendok (diff: label toples)
  jar(c, 312, 96, '#fdf3dc', '#c8543f');
  if (!has('label')) { rrect(c, 317, 108, 16, 12, 2, '#e8b84d'); }
  jar(c, 352, 96, '#f2d8a8', '#3e7d6e');
  rect(c, 300, 132, 96, 8, '#8a5a33');
  // lampu gantung dapur (diff: warna kap)
  line(c, 246, 0, 246, 58, '#5a3d26', 4);
  const g2 = c.createRadialGradient(246, 96, 6, 246, 96, 80);
  g2.addColorStop(0, 'rgba(255,220,150,0.45)'); g2.addColorStop(1, 'rgba(255,220,150,0)');
  rect(c, 160, 20, 172, 160, g2);
  poly(c, [[216, 92], [276, 92], [260, 58], [232, 58]], has('lamp') ? '#3e7d6e' : '#e8873a');
  circle(c, 246, 96, 8, '#ffe98a');
  // kucing di lantai + mangkuk susu (diff: warna mangkuk)
  catSitting(c, 120, 298, '#5a5a72', '#3e3e52', true);
  ellipse(c, 186, 322, 24, 9, has('bowl') ? '#e56b8c' : '#3e9db8');
  ellipse(c, 186, 318, 20, 6.4, '#fffaf0');
  // karung tepung (diff: tambalan karung)
  shadowEllipse(c, 540, 318, 46, 7);
  poly(c, [[508, 322], [516, 286], [564, 286], [572, 322]], '#e8dcc0');
  rect(c, 514, 280, 52, 10, '#d8c8a4');
  if (!has('sack')) rrect(c, 512, 300, 20, 15, 3, '#b18cff');
  c.fillStyle = '#8a6f4a'; c.font = 'bold 11px Georgia, serif'; c.textAlign = 'center';
  c.fillText('TEPUNG', 548, 308);
}

// ---------- daftar scene ----------
export const SCENES = [
  {
    id: 'kebun', name: 'Kebun Dua Musim', time: 150, draw: drawGarden,
    diffs: [
      { id: 'sun', x: 84, y: 60, r: 44, label: 'Matahari berubah warna' },
      { id: 'cloud', x: 338, y: 84, r: 34, label: 'Awan kecil hilang' },
      { id: 'apple', x: 518, y: 152, r: 26, label: 'Satu apel hilang' },
      { id: 'curtain', x: 123, y: 221, r: 30, label: 'Gorden berganti warna' },
      { id: 'flower', x: 258, y: 320, r: 28, label: 'Bunga berganti warna' },
      { id: 'butterfly', x: 384, y: 168, r: 30, label: 'Sayap kupu-kupu berubah' },
      { id: 'fence', x: 514, y: 266, r: 30, label: 'Papan pagar hilang' },
      { id: 'can', x: 312, y: 282, r: 34, label: 'Penyiram berganti warna' },
      { id: 'cat', x: 224, y: 292, r: 36, label: 'Ekor kucing berubah' },
    ],
  },
  {
    id: 'bengkel', name: 'Bengkel Jam Tengah Malam', time: 140, draw: drawWorkshop,
    diffs: [
      { id: 'moon', x: 112, y: 76, r: 32, label: 'Bulan jadi sabit' },
      { id: 'clock', x: 302, y: 104, r: 46, label: 'Jarum jam berpindah' },
      { id: 'jar', x: 245, y: 176, r: 30, label: 'Toples berganti warna' },
      { id: 'book', x: 254, y: 234, r: 28, label: 'Satu buku hilang' },
      { id: 'poster', x: 479, y: 96, r: 36, label: 'Bintang poster berkurang' },
      { id: 'lamp', x: 556, y: 172, r: 38, label: 'Lampu padam & berganti warna' },
      { id: 'gear', x: 356, y: 224, r: 36, label: 'Roda gigi berganti warna' },
      { id: 'bell', x: 96, y: 306, r: 26, label: 'Lonceng kucing berubah' },
    ],
  },
  {
    id: 'stasiun', name: 'Stasiun Senja Raya', time: 135, draw: drawStation,
    diffs: [
      { id: 'flag', x: 130, y: 99, r: 28, label: 'Bendera berganti warna' },
      { id: 'sign', x: 118, y: 188, r: 38, label: 'Papan nama berubah' },
      { id: 'window', x: 173, y: 227, r: 28, label: 'Jendela stasiun menyala' },
      { id: 'pclock', x: 238, y: 162, r: 32, label: 'Jam peron berpindah' },
      { id: 'smoke', x: 322, y: 130, r: 36, label: 'Kepulan asap hilang' },
      { id: 'coach', x: 505, y: 242, r: 28, label: 'Tirai gerbong berubah' },
      { id: 'wheel', x: 306, y: 288, r: 30, label: 'Roda lokomotif berubah' },
      { id: 'case', x: 138, y: 274, r: 36, label: 'Koper berganti warna' },
      { id: 'lamp', x: 566, y: 158, r: 32, label: 'Lampu peron padam' },
    ],
  },
  {
    id: 'dapur', name: 'Dapur Roti Pagi', time: 125, draw: drawBakery,
    diffs: [
      { id: 'menu', x: 111, y: 112, r: 40, label: 'Baris menu hilang' },
      { id: 'lamp', x: 246, y: 78, r: 36, label: 'Kap lampu berganti warna' },
      { id: 'label', x: 325, y: 112, r: 28, label: 'Label toples hilang' },
      { id: 'curtain', x: 498, y: 76, r: 44, label: 'Tirai jendela berubah' },
      { id: 'donut', x: 214, y: 238, r: 34, label: 'Glasir donat berubah' },
      { id: 'oven', x: 368, y: 268, r: 40, label: 'Api oven padam' },
      { id: 'cherry', x: 520, y: 188, r: 28, label: 'Ceri kue hilang' },
      { id: 'bowl', x: 186, y: 320, r: 30, label: 'Mangkuk susu berubah' },
      { id: 'sack', x: 522, y: 308, r: 30, label: 'Tambalan karung hilang' },
    ],
  },
];
