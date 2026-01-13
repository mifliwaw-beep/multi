//sub1
/*const n = document.getElementById("n");
const b = document.getElementById("b");
const err = document.getElementById("err");

const c = document.getElementById("c");
const ctx = c.getContext("2d");

b.onclick = function() {
    const v = Number(n.value);

    if(!Number.isInteger(v) || v < 1 || v > 10) {
        err.hidden = false;
        return;
    }

    err.hidden = true;

    ctx.clearRect(0, 0, c.width, c.height); //clear canvas
    const cx = c.width / 2;
    const cy = c.height / 2; //center of canvas

    //loop that draws circle
    for(let i=v; i >= 1; i--){
        let r = i * 30;

        if(i === 1) ctx.fillStyle = "yellow"; //innermost circle yellow
        else if (i === v) ctx.fillStyle = "red"; //outermost circle red
        else {
            if( v % 2 === 0){
                ctx.fillStyle = i % 2 === 0 ? "red" : "blue";
            }
            else 
                ctx.fillStyle = i % 2 === 0 ? "blue" : "red";
        }

        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
    }
};*/

//sub 2
/*const c = document.getElementById("c");
const ctx = c.getContext("2d");
const n = document.getElementById("n");
const b = document.getElementById("b");
const a = document.getElementById("a");

b.onclick = function(){
    const v  = Number(n.value);

    if(!Number.isInteger(v) || v < 1 || v > 10){
        a.hidden = false;
        return;
    }

    a.hidden = true;

    ctx.clearRect(0, 0, c.width, c.height);

    const colors = ["red", "yellow", "green", "blue", "purple", "magenta"];
    const cx = c.width /2;
    const cy = c.height /2;

    for(let i = v; i >=1; i--){
        const size = i * 20;
        ctx.fillStyle = colors[(i-1) % colors.length];
        ctx.fillRect(cx-size / 2, cy-size/2, size, size);
    }
}*/

//sub 3
/*const c = document.getElementById("c");
const ctx = c.getContext("2d");
const n = document.getElementById("n");
const b = document.getElementById("b");
const err = document.getElementById("err");

b.onclick = function() {
    const v = Number(n.value);

    if(!Number.isInteger(v) || v < 1 || v> 10){
        err.hidden = false;
        return;
    }

    err.hidden = true;

    ctx.clearRect(0, 0, c.width, c.height);

    const colors = ["red", "yellow", "green", "blue", "purple", "magenta"];
    let x = 0, y =0;

    for(let i = 1; i<=v; i++){
        const s = i * 10;
        ctx.fillStyle = colors[(i-1) % colors.length];
        ctx.fillRect(x, y, s, s);
        x += s;
        y += s;
    }
}*/


//sub 4
/*let circles = [];
let ready = false;
const i1 = document.getElementById("i1");
const i2 = document.getElementById("i2");
const i3 = document.getElementById("i3");
const b = document.getElementById("b");
const c = document.getElementById("c");
const ctx = c.getContext("2d");

b.onclick  = function() {
    const ok1 = check(i1);
    const ok2 = check(i2);
    const ok3 = check(i3);

    if(!(ok1 && ok2 && ok3)) return;

    const size = Number(i1.value) * 100;
    c.width = size;
    c.height = size;
    ready = true;
}
function check(x){
    const v = Number(x.value);
    const ok = Number.isInteger(v) && v >= 5 && v<=10;
    x.classList.toggle("is-invalid", !ok);
    return ok;
}

c.onclick = function(e) {
    if(!ready) return;

    const r = Number(i2.value) * 5;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    circles.push({x: x, y: y, r:r, color:randomColor()});
    const max = Number(i3.value);
    if(circles.length > max) {
        circles.shift();
    }

    ctx.clearRect(0, 0, c.width, c.height);

    for (let c0 of circles) {
        ctx.beginPath();
        ctx.arc(c0.x, c0.y, c0.r, 0, Math.PI * 2);
        ctx.fillStyle = c0.color;
        ctx.fill();
        ctx.strokeStyle = "blue";
        ctx.stroke();
  }
}
function randomColor() {
  return `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
}*/

//sub 5
const ir = document.getElementById("r");
const ig = document.getElementById("g");
const ib = document.getElementById("b");
const btn = document.getElementById("btn");
const c = document.getElementById("c");
const ctx = c.getContext("2d");
let timer = null;
let R, G, B;
let W = 400, H = 200;
let dW = 1, dH = 1;



btn.onclick = function () {
  const ok = check(ir) & check(ig) & check(ib);
  if (!ok) return;

  ctx.clearRect(0, 0, c.width, c.height);

  const x = c.width / 2 - 400 / 2;
  const y = c.height / 2 - 200 / 2;

//   ctx.fillStyle = `rgb(${ir.value},${ig.value},${ib.value})`;
//   ctx.fillRect(x, y, 400, 200);

//   ctx.strokeStyle = "black";
//   ctx.strokeRect(x, y, 400, 200);

    R = Number(ir.value);
    G = Number(ig.value);
    B = Number(ib.value);
    W = 400; H = 200;
    dW = 1; dH = 1;

    draw();


    if (timer) clearInterval(timer);

    timer = setInterval(animate, 50);

    animate();

};
function animate() {
  R = (R === 255) ? 0 : R + 1;
  G = (G === 0) ? 255 : G - 1;
  B = Math.abs(R - G);

    if (H <= 10) dH = 1;
    if (H >= 300) dH = -1;

    W += dW;
    H += dH;


  draw();
}

function draw() {
  ctx.fillStyle = `rgb(${255 - R},${255 - G},${255 - B})`;
  ctx.fillRect(0, 0, c.width, c.height);

  const x = c.width / 2 - 400 / 2;
  const y = c.height / 2 - 200 / 2;

  ctx.fillStyle = `rgb(${R},${G},${B})`;
  ctx.fillRect(x, y, W, H);

  ctx.strokeStyle = "black";
  ctx.strokeRect(x, y, W, H);
}




function check(x) {
  const v = Number(x.value);
  const ok = Number.isInteger(v) && v >= 0 && v <= 255;
  x.classList.toggle("is-invalid", !ok);
  return ok;
}

