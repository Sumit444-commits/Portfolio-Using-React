import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;

function line(ctx, pts, alpha = 1, width = 1, dash = []) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.stroke();
  ctx.restore();
}

function circle(ctx, x, y, r, alpha = 1, width = 1, dash = []) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();
  ctx.restore();
}

function cross(ctx, x, y, r = 5) {
  line(ctx, [[x-r,y],[x+r,y]], .7);
  line(ctx, [[x,y-r],[x,y+r]], .7);
}

function rect(ctx,x,y,w,h,alpha=1) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.strokeRect(x,y,w,h);
  ctx.restore();
}

function dimension(ctx, x1, x2, y, y2) {
  line(ctx, [[x1,y2],[x1,y+7]], .55);
  line(ctx, [[x2,y2],[x2,y+7]], .55);
  line(ctx, [[x1,y],[x2,y]], .6);
  line(ctx, [[x1+6,y-3],[x1,y],[x1+6,y+3]], .8);
  line(ctx, [[x2-6,y-3],[x2,y],[x2-6,y+3]], .8);
}

function gear(ctx, x, y, teeth, pitchRadius, rotor, accent) {
  const m = 2*pitchRadius/teeth;
  const root = pitchRadius - 1.15*m;
  const tip = pitchRadius + m;
  circle(ctx,x,y,pitchRadius,.42,.8,[4,5]);
  circle(ctx,x,y,tip+10,.18,.7,[1,5]);
  line(ctx, [[x-tip-16,y],[x+tip+16,y]], .33,.8,[8,3,2,3]);
  line(ctx, [[x,y-tip-16],[x,y+tip+16]], .33,.8,[8,3,2,3]);
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(rotor);
  ctx.beginPath();
  for(let i=0;i<teeth;i++) {
    for(const [frac,r] of [[0,root],[.16,root],[.30,tip],[.70,tip],[.84,root],[1,root]]) {
      const a = (i+frac)*TAU/teeth;
      if(i===0 && frac===0) ctx.moveTo(r*Math.cos(a),r*Math.sin(a));
      else ctx.lineTo(r*Math.cos(a),r*Math.sin(a));
    }
  }
  ctx.closePath();
  const grad = ctx.createLinearGradient(-tip,-tip,tip,tip);
  grad.addColorStop(0,accent ? "#6288b5" : "#435d80");
  grad.addColorStop(.5,"rgba(67,93,128,0.12)");
  grad.addColorStop(1,"rgba(67,93,128,0.38)");
  ctx.save();
  ctx.globalAlpha *= .28;
  ctx.fillStyle=grad;
  ctx.fill();
  ctx.restore();
  ctx.lineWidth=1.15;
  ctx.stroke();
  circle(ctx,0,0,root-3,.80);
  circle(ctx,0,0,root*.75,.55);
  const inner= Math.max(7,pitchRadius*.19);
  for(let s=0;s<6;s++){
    const a=s*TAU/6;
    const b=a+.28;
    line(ctx,[[inner*Math.cos(a),inner*Math.sin(a)],[(root*.75)*Math.cos(a),(root*.75)*Math.sin(a)]],.65,1);
    line(ctx,[[inner*Math.cos(b),inner*Math.sin(b)],[(root*.75)*Math.cos(b),(root*.75)*Math.sin(b)]],.65,1);
    circle(ctx,root*.88*Math.cos(a+.13),root*.88*Math.sin(a+.13),2,.65);
  }
  circle(ctx,0,0,inner,.95,1.4);
  circle(ctx,0,0,inner*.48,.85);
  cross(ctx,0,0,inner*.4);
  ctx.restore();
}

// Tooth counts and center distances maintain a consistent pitch; the silhouette
// is a stylized technical motif rather than a manufacturable gear profile.
function gearTrain(ctx,x,y,s,t,scroll) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(s,s);
  const angle=t*.18+scroll*TAU*2.5;
  const r1=60,r2=38,r3=46;
  const x2=r1+r2, x3=x2+r2+r3;
  const y3=-0;
  line(ctx,[[-83,-87],[x3+67,-87],[x3+67,-74]],.53);
  dimension(ctx,0,x2,-78,-12);
  dimension(ctx,x2,x3,-78,-12);
  gear(ctx,0,0,30,r1,angle,true);
  gear(ctx,x2,0,19,r2,-angle*30/19+Math.PI/19,false);
  gear(ctx,x3,y3,23,r3,angle*30/23,true);
  line(ctx,[[-81,77],[x3+68,77]],.35,.8,[9,3,2,3]);
  ctx.restore();
}

function bearing(ctx,x,y,s,t,scroll) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(s,s);
  circle(ctx,0,0,92,.35,.9,[3,5]);
  circle(ctx,0,0,83,.95,1.5);
  circle(ctx,0,0,78,.75);
  circle(ctx,0,0,66,.65);
  circle(ctx,0,0,49,.65);
  circle(ctx,0,0,37,.95,1.5);
  circle(ctx,0,0,32,.8);
  circle(ctx,0,0,57.5,.30,.8,[2,5]);
  const a=t*.20+scroll*TAU*1.2;
  for(let i=0;i<12;i++) {
    const theta=a+i*TAU/12;
    const bx=57.5*Math.cos(theta),by=57.5*Math.sin(theta);
    circle(ctx,bx,by,7.7,.9,1.2);
    circle(ctx,bx,by,4.8,.28);
  }
  line(ctx,[[-103,0],[103,0]],.4,.8,[8,3,2,3]);
  line(ctx,[[0,-103],[0,103]],.4,.8,[8,3,2,3]);
  for(let i=0;i<48;i++) {
    let a=i*TAU/48;
    line(ctx, [[94*Math.cos(a),94*Math.sin(a)],[(i%4===0?102:97)*Math.cos(a),(i%4===0?102:97)*Math.sin(a)]],.5);
  }
  // Sectional shaft extension and dimension line.
  line(ctx,[[81,-18],[111,-18],[111,-48],[140,-48]],.6);
  line(ctx,[[81,18],[111,18],[111,48],[140,48]],.6);
  rect(ctx,140,-48,11,96,.7);
  for(let i=0;i<8;i++) line(ctx,[[140,-45+i*12],[151,-53+i*12]],.45);
  dimension(ctx,-83,83,116,80);
  cross(ctx,0,0,6);
  ctx.restore();
}

function crankSlider(ctx,x,y,s,t,scroll) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(s,s);
  const a=t*.65+scroll*TAU*3;
  const r=33, rod=104;
  const px=r*Math.cos(a), py=r*Math.sin(a);
  const slider=px+Math.sqrt(rod*rod-py*py);
  circle(ctx,0,0,47,.7,1.15);
  circle(ctx,0,0,r,.42,.8,[4,4]);
  circle(ctx,0,0,10,.75);
  line(ctx,[[-58,0],[200,0]],.43,.8,[9,3,2,3]);
  line(ctx,[[0,-57],[0,57]],.3,.8,[9,3,2,3]);
  rect(ctx,55,-25,141,50,.52);
  line(ctx,[[55,-33],[196,-33]],.62);
  line(ctx,[[55,33],[196,33]],.62);
  for(let i=0;i<12;i++) {
    const x=59+i*11;
    line(ctx,[[x,-33],[x+7,-25]],.34);
    line(ctx,[[x,25],[x+7,33]],.34);
  }
  line(ctx,[[0,0],[px,py]],.9,7);
  line(ctx,[[px,py],[slider,0]],.88,6);
  circle(ctx,px,py,6,.95,1.3);
  rect(ctx,slider-14,-20,28,40,.95);
  rect(ctx,slider-10,-16,20,32,.6);
  circle(ctx,slider,0,4,1);
  dimension(ctx,55,196,58,33);
  ctx.restore();
}


function camFollower(ctx,x,y,s,t,scroll) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(s,s);
  const a=t*.5+scroll*TAU*2;
  const ex=12*Math.cos(a), ey=12*Math.sin(a), r=34;
  const contact=ey-Math.sqrt(r*r-ex*ex);
  circle(ctx,0,0,r+17,.40,.8,[4,5]);
  circle(ctx,ex,ey,r,.9,1.3);
  circle(ctx,ex,ey,r-5,.48);
  line(ctx,[[0,0],[ex,ey]],.78,4);
  circle(ctx,0,0,6,.95,1.2);
  line(ctx,[[0,-117],[0,61]],.38,.8,[8,3,2,3]);
  rect(ctx,-7,contact-8,14,8,.85);
  line(ctx,[[0,contact-8],[0,-110]],.85,2);
  rect(ctx,-19,-110,38,5,.85);
  rect(ctx,-15,contact-25,30,5,.85);
  const spring=[[0,-105]];
  for(let i=0;i<13;i++) spring.push([i%2===0?-11:11,-102+(contact-26+102)*(i/12)]);
  spring.push([0,contact-26]);
  line(ctx,spring,.93,1.4);
  line(ctx,[[-38,-110],[-38,54],[45,54]],.55);
  line(ctx,[[45,-110],[45,54]],.55);
  for(let i=0;i<6;i++)line(ctx,[[-38+i*13,54],[-31+i*13,61]],.45);
  cross(ctx,ex,ey,3);
  ctx.restore();
}

function trace(ctx,points,phase) {
  line(ctx,points,.48,1);
  points.forEach(([x,y],i)=>{ if(i===0||i===points.length-1) circle(ctx,x,y,3,.85); });
  let lengths=[],total=0;
  for(let i=1;i<points.length;i++){const n=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);lengths.push(n);total+=n;}
  let target=((phase%1+1)%1)*total;
  for(let i=0;i<lengths.length;i++){
    if(target<=lengths[i]){
      const [x,y]=points[i], [xx,yy]=points[i+1];
      const f=target/lengths[i];
      circle(ctx,x+(xx-x)*f,y+(yy-y)*f,2.2,1,2);
      break;
    }
    target-=lengths[i];
  }
}

function draw(ctx,w,h,t,scroll,dark){
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle=dark?"#789ecb":"#456b9b";
  ctx.lineCap="round";
  ctx.lineJoin="round";
  const small=w<768;
  const s=Math.min(w/1440,h/880,1.28);
  // The drafting surface runs across the whole hero, not just the margins.
  ctx.save();
  ctx.globalAlpha=dark?.075:.09;
  const step=small?36:44;
  for(let x=0;x<w;x+=step) line(ctx,[[x,0],[x,h]],x%(step*4)===0?.95:.44);
  for(let y=0;y<h;y+=step) line(ctx,[[0,y],[w,y]],y%(step*4)===0?.95:.44);
  for(let x=step;x<w;x+=step*4)for(let y=step;y<h;y+=step*4)cross(ctx,x,y,3);
  ctx.restore();

  // Centerlines and sweeping construction arcs unify the drawing.
  ctx.save();
  ctx.globalAlpha=dark?.15:.13;
  const focusX=w*(small?.5:.665),focusY=h*(small?.72:.54);
  const radius=small?171:Math.min(w*.21,h*.34);
  [radius,radius+16,radius+45].forEach((r,i)=>circle(ctx,focusX,focusY,r,i===1?.65:.85,1,i===2?[3,8]:[]));
  line(ctx,[[focusX-radius-70,focusY],[focusX+radius+70,focusY]],.55,.8,[10,4,2,4]);
  line(ctx,[[focusX,focusY-radius-65],[focusX,focusY+radius+65]],.55,.8,[10,4,2,4]);
  for(let i=0;i<60;i++){
    const a=i*TAU/60, r=radius+16;
    line(ctx,[[focusX+r*Math.cos(a),focusY+r*Math.sin(a)],[focusX+(r+(i%5===0?10:4))*Math.cos(a),focusY+(r+(i%5===0?10:4))*Math.sin(a)]],i%5===0?.9:.45);
  }
  ctx.restore();

  if(small) {
    ctx.save();ctx.globalAlpha=dark?.18:.13;
    gearTrain(ctx,w*.15,h*.10,.53,t,scroll);
    bearing(ctx,w*.92,h*.50,.53,t,scroll);
    crankSlider(ctx,w*.18,h*.88,.58,t,scroll);
    ctx.restore();
    return;
  }

  // Animated assemblies occupy the previously empty regions.
  ctx.save();
  ctx.globalAlpha=dark?.40:.28;
  gearTrain(ctx,w*.29,h*.158,s*.88,t,scroll);
  bearing(ctx,w*.875,h*.29,s*.88,t,scroll);
  crankSlider(ctx,w*.43,h*.86,s*1.14,t,scroll);
  if(w>=1150) camFollower(ctx,w*.866,h*.70,s*.88,t,scroll);
  ctx.restore();

  ctx.save();
  ctx.globalAlpha=dark?.24:.17;
  gear(ctx,w*.075,h*.43,32,72*s,-t*.15-scroll*TAU*2,false);
  gear(ctx,w*.075+111*s,h*.43+14*s,18,40.5*s,t*.15*32/18+scroll*TAU*2*32/18,true);
  // Smaller section drawing in the lower left and a regular fastener pattern.
  const x=w*.12,y=h*.81;
  rect(ctx,x-62*s,y-25*s,124*s,50*s,.84);
  rect(ctx,x-49*s,y-14*s,98*s,28*s,.70);
  line(ctx,[[x-80*s,y],[x+80*s,y]],.55,.8,[7,4]);
  for(let j=0;j<10;j++){
    const k=x-60*s+j*12*s;
    line(ctx,[[k,y-25*s],[k+8*s,y-14*s]],.62);
    line(ctx,[[k,y+14*s],[k+8*s,y+25*s]],.62);
  }
  dimension(ctx,x-62*s,x+62*s,y+47*s,y+25*s);
  for(const dx of [-33,33])circle(ctx,x+dx*s,y,5*s,.75);
  ctx.restore();

  // Digital signal routing ties the mechanical drawings to software engineering.
  ctx.save();
  ctx.globalAlpha=dark?.27:.19;
  const paths=[
    [[w*.04,h*.14],[w*.12,h*.14],[w*.15,h*.20],[w*.23,h*.20]],
    [[w*.04,h*.19],[w*.10,h*.19],[w*.14,h*.26],[w*.21,h*.26]],
    [[w*.58,h*.12],[w*.69,h*.12],[w*.72,h*.17],[w*.80,h*.17],[w*.83,h*.21]],
    [[w*.94,h*.42],[w*.94,h*.56],[w*.90,h*.61],[w*.90,h*.74],[w*.96,h*.80]],
    [[w*.83,h*.74],[w*.83,h*.81],[w*.87,h*.87],[w*.95,h*.87]],
    [[w*.22,h*.89],[w*.29,h*.89],[w*.32,h*.94],[w*.39,h*.94]],
    [[w*.65,h*.88],[w*.71,h*.88],[w*.73,h*.94],[w*.82,h*.94]],
  ];
  paths.forEach((p,i)=>trace(ctx,p,t*.11+i*.135+scroll*.6));
  ctx.restore();
}

export default function EngineeringBlueprint({darkMode}) {
  const ref=useRef(null);
  useEffect(()=>{
    const el=ref.current;
    const ctx=el.getContext("2d");
    if(!ctx)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf=0,w=0,h=0,visible=true,last=0,start=performance.now();
    const paint=(now)=>{
      const scroll=Math.min(1,window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight));
      draw(ctx,w,h,reduced.matches?0:(now-start)/1000,reduced.matches?0:scroll,darkMode);
    };
    const frame=(now)=>{
      raf=0;
      if(!visible || document.hidden || reduced.matches)return;
      if(now-last>=32){paint(now);last=now;}
      raf=requestAnimationFrame(frame);
    };
    const run=()=>{
      if(raf)cancelAnimationFrame(raf);
      raf=0;
      if(!visible || document.hidden)return;
      paint(performance.now());
      if(!reduced.matches)raf=requestAnimationFrame(frame);
    };
    const resize=()=>{
      const box=el.getBoundingClientRect();
      w=box.width;h=box.height;
      const dpr=Math.min(window.devicePixelRatio||1,2);
      el.width=Math.round(w*dpr);
      el.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      run();
    };
    const observer=new ResizeObserver(resize);
    observer.observe(el);
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;run();});
    intersection.observe(el);
    reduced.addEventListener("change",run);
    document.addEventListener("visibilitychange",run);
    resize();
    return ()=>{
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
      reduced.removeEventListener("change",run);
      document.removeEventListener("visibilitychange",run);
    };
  },[darkMode]);
  return <canvas ref={ref} className="engineering-blueprint" aria-hidden="true"/>;
}
