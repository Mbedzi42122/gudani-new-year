const c = document.getElementById("sky"), x = c.getContext("2d");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stars = Array.from({length:160}, () => [Math.random(), Math.random(), Math.random()+.3]);
let bits = [];
function size(){ c.width = innerWidth; c.height = innerHeight; if (calm) draw(); }
function burst(px, py){
  if (calm) return;
  for (let i = 0; i < 46; i++){
    const a = i/46*6.283, v = Math.random()*2 + 1.2;
    bits.push({x:px, y:py, dx:Math.cos(a)*v, dy:Math.sin(a)*v, life:1});
  }
}
function draw(){
  x.clearRect(0, 0, c.width, c.height);
  x.fillStyle = "#cfd8ee"; x.globalAlpha = .7;
  for (const [a,b,r] of stars) x.fillRect(a*c.width, b*c.height, r, r);
  bits = bits.filter(b => b.life > 0);
  x.fillStyle = "#ffd58a";
  for (const b of bits){
    b.x += b.dx; b.y += b.dy; b.dy += .02; b.life -= .012;
    x.globalAlpha = Math.max(0, b.life); x.fillRect(b.x, b.y, 2.5, 2.5);
  }
  if (!calm) requestAnimationFrame(draw);
}
addEventListener("resize", size); size(); if (!calm) draw();
addEventListener("pointerdown", e => burst(e.clientX, e.clientY));
const show = () => burst(innerWidth*(.15+Math.random()*.7), innerHeight*(.2+Math.random()*.3));
show(); setInterval(show, 2200);
