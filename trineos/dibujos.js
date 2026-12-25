'use strict';
// Personajes propios, dibujados a mano con canvas.
const PERS=[
 {id:'gato',n:'Gato naranja'},{id:'collie',n:'Border collie'},{id:'negro',n:'Perro negro'},{id:'bulldog',n:'Bulldog francés'},{id:'carpincho',n:'Carpincho'},{id:'reno',n:'Reno'},
 {id:'pinguino',n:'Pingüino'},{id:'oso',n:'Oso polar'},{id:'nieve',n:'Muñeco de nieve'},{id:'duende',n:'Duende'}];
const COL=['#c4262e','#1c7a4d','#2f6fb5','#8a3fa0','#e08a00','#d4478a','#16858c','#6b4a2f','#4b57c9','#7c8b12'];
let SOM='#a9bfdf',RAM=['#e08a00','#9c5c00'];
const INK='#1b2238';
function el(g,x,y,rx,ry,f,rot){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,7);if(f){g.fillStyle=f;g.fill()}}
function pol(g,p,f){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fillStyle=f;g.fill()}
function lin(g,p,c,w){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function ojos(g,dx,y,r,c){for(const s of[-1,1]){if(c)el(g,s*dx,y,r*1.55,r*1.7,c);el(g,s*dx,y,r,r*1.25,INK);el(g,s*dx+r*.3,y-r*.45,r*.38,r*.38,'#fff')}}
function boca(g,y,w){g.strokeStyle=INK;g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.arc(-w/2,y,w/2,0,Math.PI);g.stroke();g.beginPath();g.arc(w/2,y,w/2,0,Math.PI);g.stroke()}
function bigotes(g,y){for(const s of[-1,1]){lin(g,[[s*13,y],[s*25,y-2]],'#fff',1.3);lin(g,[[s*13,y+3],[s*24,y+5]],'#fff',1.3)}}
const CARA={
 gato(g){const o='#e58a3c',d='#b9601f';
  for(const s of[-1,1]){pol(g,[[s*20,-10],[s*23,-36],[s*4,-20]],o);pol(g,[[s*18,-14],[s*21,-32],[s*8,-20]],'#f3bfc0')}
  el(g,0,-4,21,18,o);
  for(const x of[-7,-2.4,2.4,7])lin(g,[[x*.8,-21.4+Math.abs(x)*.2],[x,-13]],d,2.2);
  for(const s of[-1,1]){lin(g,[[s*20,-7],[s*14.5,-5]],d,2.4);lin(g,[[s*20.4,-2],[s*15,-1]],d,2.4);lin(g,[[s*19,4],[s*14.5,3.4]],d,2.2)}
  for(const s of[-1,1])el(g,s*8.6,-5,5.8,5.6,'#f9dcb8');
  el(g,-4.6,5,7,5.6,'#fff');el(g,4.6,5,7,5.6,'#fff');el(g,0,10,7.5,4.2,'#fff');el(g,0,0,3.6,5,'#eda05c');
  for(const s of[-1,1]){el(g,s*8.6,-5,4.5,4.6,'#b9b958');el(g,s*8.6,-5,2.3,3.1,INK);el(g,s*8.6+1,-6.6,1.1,1.1,'#fff')}
  pol(g,[[-3.2,1],[3.2,1],[0,4.4]],'#f08f98');boca(g,5,6);bigotes(g,4)},
 collie(g){const k='#1d1f27';
  for(const s of[-1,1]){g.beginPath();g.moveTo(s*9,-20);g.quadraticCurveTo(s*24,-24,s*26,-8);g.quadraticCurveTo(s*27,6,s*20,10);g.quadraticCurveTo(s*14,0,s*11,-8);g.closePath();g.fillStyle='#11131a';g.fill()}
  el(g,0,-4,19.5,18,k);
  g.beginPath();g.moveTo(-5,-22);g.quadraticCurveTo(-3.5,-9,-12,1);g.quadraticCurveTo(-14,14,0,15);g.quadraticCurveTo(14,14,12,1);g.quadraticCurveTo(3.5,-9,5,-22);g.quadraticCurveTo(0,-23.5,-5,-22);g.closePath();g.fillStyle='#fff';g.fill();
  for(const[x,y,r]of[[-2,-17,.8],[2,-13,.9],[-1,-10,.8],[1.6,-7,1],[-3,-5,.9],[-6,0,1.1],[5.5,-1,1.1],[-8.5,4,1],[8.6,4,1],[3,-3.6,.8],[-6,5,.8],[6.4,6,.8]])el(g,x,y,r,r*.85,'#8b8f9b');
  for(const s of[-1,1]){el(g,s*10,-6,3.9,4,'#b8682a');el(g,s*10,-6,2.1,2.6,'#120c08');el(g,s*10+1,-7.4,1.1,1.1,'#fff')}
  g.beginPath();g.moveTo(-8,5.6);g.quadraticCurveTo(0,8.4,8,5.6);g.quadraticCurveTo(6.5,16.5,0,16.5);g.quadraticCurveTo(-6.5,16.5,-8,5.6);g.closePath();g.fillStyle='#4a1f24';g.fill();el(g,0,12.4,4.2,3.6,'#ef8193');
  el(g,0,2.4,5.2,3.9,'#1b1517');el(g,-1.5,1.2,1.5,.9,'#8d8488')},
 negro(g){const k='#1f2027';
  for(const s of[-1,1]){g.beginPath();g.moveTo(s*8,-20);g.quadraticCurveTo(s*20,-29,s*25,-16);g.quadraticCurveTo(s*28,-6,s*22,-3);g.quadraticCurveTo(s*17,-9,s*12,-13);g.closePath();g.fillStyle='#0f1015';g.fill()}
  el(g,0,-5,18.5,18,k);el(g,0,-14,8,6,'#2c2e38');
  el(g,0,6,13,9.6,'#c9ccd4');el(g,-5,7,8,7.4,'#eceef2');el(g,5,7,8,7.4,'#eceef2');el(g,0,-1,7,5.4,'#4a4d59');
  for(const[x,y]of[[-9,4],[-7,8],[-10,8],[9,4],[7,8],[10,8]])el(g,x,y,.8,.8,'#6d7180');
  for(const s of[-1,1]){el(g,s*9,-7.5,4.4,4.6,'#0f1015');el(g,s*9,-7.5,3.7,3.9,'#d98a35');el(g,s*9,-7.5,2,2.4,'#120c08');el(g,s*9+1,-9,1.1,1.1,'#fff')}
  el(g,0,2,7,5.2,'#14151b');el(g,-3,3,1.6,1.2,'#000');el(g,3,3,1.6,1.2,'#000');el(g,-1.8,-.6,2.2,1.1,'#6b7083');
  lin(g,[[0,7],[0,9.5]],INK,1.6);boca(g,9.5,7)},
 bulldog(g){const w='#fbf3e4';
  for(const s of[-1,1]){g.beginPath();g.moveTo(s*7,-18);g.quadraticCurveTo(s*13,-37,s*21,-37);g.quadraticCurveTo(s*28,-36,s*21,-10);g.closePath();g.fillStyle='#75614f';g.fill();
   g.beginPath();g.moveTo(s*11,-18);g.quadraticCurveTo(s*15,-32,s*20,-33);g.quadraticCurveTo(s*24,-32,s*19,-13);g.closePath();g.fillStyle='#d9a097';g.fill()}
  g.beginPath();g.roundRect(-20.5,-22,41,37,17);g.fillStyle='#eadcc5';g.fill();g.beginPath();g.roundRect(-20,-22.5,40,36,17);g.fillStyle=w;g.fill();
  lin(g,[[-2,-19],[-1.4,-14]],'#e6d3b3',1.4);lin(g,[[2,-19],[1.4,-14]],'#e6d3b3',1.4);
  el(g,-9,7.5,8.4,7,'#f3c9c0');el(g,9,7.5,8.4,7,'#f3c9c0');
  el(g,0,2.5,10.5,8,'#4a4344');el(g,-4.8,7,6.4,6,'#3a3436');el(g,4.8,7,6.4,6,'#3a3436');
  lin(g,[[-13.5,1],[-10.5,-2]],'#8a5a48',1.8);lin(g,[[13.5,1],[10.5,-2]],'#c99b84',1.6);
  for(const s of[-1,1]){el(g,s*11.5,-6.5,5.2,4.9,'#eab7ac');el(g,s*11.5,-6.5,4.3,4.3,'#fff');el(g,s*11.2,-6.5,3.7,3.9,s<0?'#7fb8e6':'#7a4a22');el(g,s*11.2,-6.5,1.9,2.2,'#120c08');el(g,s*11.2+1,-8,1.1,1.1,'#fff')}
  el(g,0,-.5,6.4,4.6,'#17151a');el(g,-2.7,.5,1.5,1.2,'#000');el(g,2.7,.5,1.5,1.2,'#000');el(g,-1.6,-2.8,2,1,'#6d6970');
  lin(g,[[0,4],[0,7]],'#120f12',1.6);g.strokeStyle='#120f12';g.lineWidth=1.7;g.beginPath();g.moveTo(-8,11);g.quadraticCurveTo(-4,11.5,0,7);g.quadraticCurveTo(4,11.5,8,11);g.stroke()},
 carpincho(g){const b='#a06a3c';
  for(const s of[-1,1]){el(g,s*14,-20,5,5,'#7b4d29');el(g,s*14,-19,2.6,2.6,'#5c381c')}
  g.beginPath();g.roundRect(-18,-23,36,38,14);g.fillStyle=b;g.fill();
  g.beginPath();g.roundRect(-14,-3,28,18,9);g.fillStyle='#7b4d29';g.fill();
  for(const s of[-1,1]){el(g,s*11,-9,3,3.4,INK);el(g,s*11+1,-10.3,1.1,1.1,'#fff');lin(g,[[s*7,-12.6],[s*15,-12.2]],'#6b4122',2.2);el(g,s*5,1,2,2.6,INK)}
  lin(g,[[-5,9],[0,10.5],[5,9]],INK,1.8);
  el(g,0,-27,6,5.4,'#f39a1e');el(g,2,-32,3.4,1.6,'#2f8a4a',-.5)},
 reno(g){const b='#9b623a';
  for(const s of[-1,1]){lin(g,[[s*8,-18],[s*14,-32],[s*13,-41]],'#e2bd86',3.6);lin(g,[[s*12,-28],[s*21,-35]],'#e2bd86',3.4);lin(g,[[s*13,-33],[s*7,-39]],'#e2bd86',3);el(g,s*21,-13,8,4,b,s*-.35);el(g,s*21,-13,4.6,2,'#e8b59a',s*-.35)}
  el(g,0,-6,17,18,b);el(g,0,5,13,10.5,'#dcb189');ojos(g,7.5,-8,3.2);el(g,0,2,6.6,5.6,'#e3262f');el(g,-2,0,2,1.5,'#ff9b9b');boca(g,9,6)},
 pinguino(g){el(g,0,-5,20,20,'#26375f');el(g,-7,-2,9.5,12,'#fff');el(g,7,-2,9.5,12,'#fff');el(g,0,6,12,8,'#fff');ojos(g,8,-5,3.2);pol(g,[[-6,1],[6,1],[0,9]],'#f39a1e');el(g,-12,4,3,2,'#ffb5b5');el(g,12,4,3,2,'#ffb5b5')},
 oso(g){const w='#f2f5fa';for(const s of[-1,1]){el(g,s*15,-19,7.5,7.5,'#cfd9e8');el(g,s*15,-18.4,4,4,'#f0b9b9')}
  el(g,0,-4,21,18.5,'#cfd9e8');el(g,0,-5,20,17.5,w);el(g,0,4,10,8,'#dbe4f0');ojos(g,9,-6,3);el(g,0,0,4.8,3.4,INK);boca(g,4,6)},
 nieve(g){el(g,0,-4,20,19,'#cbdaee');el(g,-1,-5,19,18,'#fbfdff');
  ojos(g,7,-7,3);pol(g,[[-1,-3],[1,3],[17,2]],'#f07c1e');for(let i=-2;i<3;i++)el(g,i*4,8.5-Math.abs(i)*1.5,1.5,1.5,INK);
  g.fillStyle='#2b2f3d';g.beginPath();g.roundRect(-20,-23,40,5,2.5);g.fill();g.beginPath();g.roundRect(-13,-39,26,18,3);g.fill();g.fillStyle='#c4262e';g.fillRect(-13,-27,26,4)},
 duende(g){const p='#f3c39c';for(const s of[-1,1])pol(g,[[s*15,-9],[s*31,-15],[s*17,3]],p);
  el(g,0,-3,18,17,p);el(g,-10,4,4,2.6,'#ee9d8c');el(g,10,4,4,2.6,'#ee9d8c');ojos(g,7,-3,3);el(g,0,2.5,2.8,2.4,'#e39b78');lin(g,[[-5,7.5],[0,10],[5,7.5]],INK,1.8);
  g.beginPath();g.moveTo(-19,-10);g.quadraticCurveTo(-13,-37,15,-41);g.quadraticCurveTo(12,-28,19,-10);g.closePath();g.fillStyle='#23905a';g.fill();
  g.beginPath();g.roundRect(-21,-14,42,7,3.5);g.fillStyle='#c4262e';g.fill();el(g,16,-41,4.6,4.6,'#ffd35a')}
};
const PELO={bulldog:'#d3a878',negro:'#1f2027',gato:'#e58a3c',collie:'#1d1f27',carpincho:'#a06a3c',reno:'#9b623a',pinguino:'#26375f',oso:'#f2f5fa',nieve:'#fbfdff',duende:'#23905a'};
const PANZA={bulldog:'#fff',negro:'#1f2027',gato:'#fff1dd',collie:'#fff',carpincho:'#b98253',reno:'#dcb189',pinguino:'#fff',oso:'#fff',nieve:'#fff',duende:'#1b7347'};
// Trineo con personaje, mirando al frente (baja hacia la cámara)
function trineo(g,ch,col,x,y,e,rot){
 g.save();g.translate(x,y);g.scale(e,e);g.rotate(rot||0);
 for(const s of[-1,1])lin(g,[[s*17,6],[s*18,27],[s*14,32]],'#7d8aa3',3.6);
 el(g,0,8,15,16,PELO[ch]);el(g,0,11,9,13,PANZA[ch]);if(ch==='negro'){lin(g,[[0,2],[0,15]],'#f4f1e6',5);lin(g,[[-7,10],[7,10]],'#f4f1e6',4.5)}
 g.save();g.translate(0,-15);CARA[ch](g);g.restore();
 if(ch==='gato'){lin(g,[[-11,1],[0,4.5],[11,1]],INK,4);for(const x of[-7,-2,3,8])el(g,x,4-Math.abs(x)*.28,1.5,1.2,'#f2d64b');el(g,0,9.5,4,4,'#15171f')}
 else{lin(g,[[-13,3],[0,7],[13,3]],col,6);lin(g,[[8,6],[11,14]],col,5)}
 g.beginPath();g.moveTo(-23,13);g.quadraticCurveTo(0,20,23,13);g.lineTo(19,27);g.quadraticCurveTo(0,34,-19,27);g.closePath();g.fillStyle=col;g.fill();
 lin(g,[[-21,15],[0,18.6],[21,15]],'#ffd35a',2.4);
 for(const s of[-1,1]){el(g,s*12,13,5,4,ch==='collie'||ch==='negro'||ch==='bulldog'?'#fff':ch==='nieve'?'#6b4a2f':ch==='duende'?'#f3c39c':PELO[ch]);if(ch==='collie')for(const q of[-2,.4,2.6])el(g,s*12+q,12+Math.abs(q)*.5,.9,.8,'#3a3d49')}
 g.restore()}
function retrato(ch,px){const c=document.createElement('canvas');c.width=c.height=px||120;const g=c.getContext('2d');g.scale(c.width/72,c.width/72);g.translate(36,45);CARA[ch](g);return c}
function pino(g,x,y,e){g.save();g.translate(x,y);g.scale(e,e);el(g,0,3,17,5,SOM);g.fillStyle='#6b4a2f';g.fillRect(-4,-8,8,11);
 [[0,24,20],[-13,20,18],[-26,15,16]].forEach(([dy,w,h])=>{pol(g,[[-w,-7+dy],[w,-7+dy],[0,-7+dy-h-6]],'#1b6b48');pol(g,[[-w*.45,-7+dy-h*.62],[w*.45,-7+dy-h*.62],[0,-7+dy-h-6]],'#f4f9ff')});g.restore()}
function roca(g,x,y){el(g,x,y+9,22,6,SOM);pol(g,[[x-20,y+9],[x-15,y-9],[x-2,y-15],[x+13,y-10],[x+20,y+9]],'#6d7a92');pol(g,[[x-15,y-9],[x-2,y-15],[x+13,y-10],[x+5,y-5],[x-4,y-8],[x-9,y-3]],'#f4f9ff')}
function tronco(g,x,y){el(g,x,y+10,33,5,SOM);g.fillStyle='#7a4f2c';g.beginPath();g.roundRect(x-32,y-8,64,17,8);g.fill();g.fillStyle='#f4f9ff';g.beginPath();g.roundRect(x-25,y-11,44,7,3.5);g.fill();el(g,x+27,y+.5,6,8,'#d9a871');el(g,x+27,y+.5,3,4.4,'#a87544')}
function regalo(g,x,y,t,k){const b=Math.sin(t*5+x)*2.5,c=k%2?'#c4262e':'#2f6fb5';el(g,x,y+13,12,3.5,SOM);g.fillStyle=c;g.beginPath();g.roundRect(x-12,y-9+b,24,20,3);g.fill();g.fillStyle='#ffd35a';g.fillRect(x-2.5,y-9+b,5,20);el(g,x-5.5,y-12+b,5.5,3.4,'#ffd35a',.45);el(g,x+5.5,y-12+b,5.5,3.4,'#ffd35a',-.45)}
function bola(g,x,y,t,r){const b=t?Math.sin(t*5+x)*2.5:0;r=r||11;if(t){el(g,x,y+13,10,3.5,SOM);g.strokeStyle='#2f6fb5';g.lineWidth=2.5;g.setLineDash([5,5]);g.beginPath();g.arc(x,y+b,r+5,t,t+6.28);g.stroke();g.setLineDash([])}el(g,x,y+b,r,r,'#7fb0e6');el(g,x-1.5,y-1.5+b,r*.8,r*.8,'#fff')}
function rampa(g,x,y){pol(g,[[x-30,y-16],[x+30,y-16],[x+35,y+16],[x-35,y+16]],RAM[0]);pol(g,[[x-35,y+16],[x+35,y+16],[x+33,y+23],[x-33,y+23]],RAM[1]);for(const d of[-9,2])lin(g,[[x-13,y+d],[x,y+d+8],[x+13,y+d]],'#fff',4)}

/* ---------- pueblo de noche ---------- */
function brillo(g,x,y,r,a){g.globalAlpha=a*.5;el(g,x,y,r,r,'#ffd98a');g.globalAlpha=a;el(g,x,y,r*.55,r*.55,'#ffe6ad');g.globalAlpha=1}
function farol(g,x,y){el(g,x,y+9,13,4,SOM);brillo(g,x,y-34,30,.32);lin(g,[[x,y+8],[x,y-24]],'#1c2233',5);el(g,x,y+8,8,3.4,'#1c2233');pol(g,[[x-8,y-42],[x+8,y-42],[x+6,y-25],[x-6,y-25]],'#ffdc7a');lin(g,[[x-8,y-42],[x-6,y-25],[x+6,y-25],[x+8,y-42]],'#1c2233',2);pol(g,[[x-11,y-42],[x+11,y-42],[x,y-51]],'#1c2233');el(g,x,y-45,8,2.6,'#fff');el(g,x-3,y-12,3.4,2,'#c4262e',.5);el(g,x+3,y-12,3.4,2,'#c4262e',-.5)}
function barril(g,x,y){el(g,x,y+13,21,5,SOM);g.fillStyle='#8a5730';g.beginPath();g.roundRect(x-17,y-17,34,31,8);g.fill();lin(g,[[x-6,y-15],[x-6,y+12]],'#6d4222',1.6);lin(g,[[x+6,y-15],[x+6,y+12]],'#6d4222',1.6);for(const d of[-8,6])lin(g,[[x-17,y+d],[x+17,y+d]],'#c9a24b',3);el(g,x,y-17,17,6.5,'#fff');el(g,x+4,y-20,8,4,'#fff')}
function puesto(g,x,y){el(g,x,y+17,48,6,SOM);g.fillStyle='#7a4a2a';g.fillRect(x-40,y-28,5,45);g.fillRect(x+35,y-28,5,45);g.fillStyle='#ffdf9a';g.fillRect(x-35,y-22,70,22);g.fillStyle='#9a5f35';g.beginPath();g.roundRect(x-43,y-2,86,19,3);g.fill();g.fillStyle='#7a4a2a';g.fillRect(x-43,y+6,86,2);
 ['#c4262e','#1c7a4d','#2f6fb5','#e08a00','#d4478a'].forEach((c,i)=>{el(g,x-26+i*13,y-6,5,5,c);el(g,x-27.5+i*13,y-7.5,1.5,1.5,'#fff')});
 for(let i=0;i<7;i++){g.fillStyle=i%2?'#fff':'#c4262e';g.beginPath();g.moveTo(x-42+i*12,y-40);g.lineTo(x-30+i*12,y-40);g.lineTo(x-30+i*12,y-26);g.arc(x-36+i*12,y-26,6,0,Math.PI);g.closePath();g.fill()}g.fillStyle='#fff';g.beginPath();g.roundRect(x-44,y-45,88,8,4);g.fill()}
function vias(g,y,w){for(let i=-3;i<w/22+3;i++){g.fillStyle='#5b4634';g.fillRect(i*22,y+7,8,15)}for(const d of[9,19])lin(g,[[-60,y+d],[w+60,y+d]],'#c3cbdb',2.4)}
function tren(g,x,y,dir,t){g.save();g.translate(x,y);g.scale(dir,1);
 for(const d of[-28,-12,10,28])el(g,d,14,6,6,'#1c2233'),el(g,d,14,2.2,2.2,'#ffd35a');
 g.fillStyle='#1c7a4d';g.beginPath();g.roundRect(-41,-7,34,18,3);g.fill();[['#c4262e',-37],['#2f6fb5',-26],['#e08a00',-17]].forEach(([c,a],i)=>{g.fillStyle=c;g.fillRect(a,-17+i%2*3,9,11);g.fillStyle='#ffd35a';g.fillRect(a+3.4,-17+i%2*3,2.2,11)});
 lin(g,[[-8,8],[2,8]],'#1c2233',3);g.fillStyle='#c4262e';g.beginPath();g.roundRect(12,-9,28,20,8);g.fill();g.fillRect(0,-24,17,35);g.fillStyle='#ffe6ad';g.fillRect(4,-19,9,10);g.fillStyle='#1c2233';g.fillRect(-2,-28,21,5);g.fillRect(28,-21,7,13);g.fillRect(26,-24,11,4);g.fillStyle='#fff';g.fillRect(-2,-30,21,3);el(g,41,0,3.4,4.4,'#ffe6ad');
 for(let i=0;i<3;i++){const f=(t*.9+i/3)%1;g.globalAlpha=.7*(1-f);el(g,31-f*20,-27-f*26,4+f*7,4+f*7,'#eef4ff')}g.globalAlpha=1;g.restore()}
function casa(g,x,y,i){const c=['#a8484a','#c98a45','#4f7f73','#8a5f94','#b9684a','#50709c'][(i%6+6)%6],h=62+(i*37%23+23)%23;g.fillStyle=c;g.fillRect(x-40,y-h,80,h);g.fillStyle='rgba(12,20,45,.22)';g.fillRect(x-40,y-h,80,h);
 const pr=(a,b)=>{brillo(g,x+a+8,y-h+b+10,17,.2);g.fillStyle='#ffdc7a';g.fillRect(x+a,y-h+b,16,20);lin(g,[[x+a+8,y-h+b],[x+a+8,y-h+b+20]],'#6b4a2f',2);lin(g,[[x+a,y-h+b+10],[x+a+16,y-h+b+10]],'#6b4a2f',2);g.fillStyle='#fff';g.fillRect(x+a-3,y-h+b+20,22,4)};pr(-30,14);pr(14,14);
 g.fillStyle='#5a3521';g.beginPath();g.roundRect(x-9,y-30,18,30,[9,9,0,0]);g.fill();g.strokeStyle='#1c7a4d';g.lineWidth=3.4;g.beginPath();g.arc(x,y-19,4.6,0,7);g.stroke();el(g,x,y-14,2,1.6,'#e3262f');
 pol(g,[[x-48,y-h+3],[x+48,y-h+3],[x+26,y-h-34],[x-26,y-h-34]],'#e9f1fb');pol(g,[[x-48,y-h+3],[x+48,y-h+3],[x+44,y-h-4],[x-44,y-h-4]],'#b9cdea');g.fillStyle='#7d4038';g.fillRect(x+12,y-h-50,12,22);el(g,x+18,y-h-51,9,4,'#fff')}
function guirnalda(g,y,w,t,i){const q=u=>y+Math.sin(u*Math.PI)*24;g.strokeStyle='#121a30';g.lineWidth=2;g.beginPath();for(let u=0;u<=1.001;u+=.1)u?g.lineTo(u*w,q(u)):g.moveTo(0,q(0));g.stroke();const C=['#ff5a5f','#ffd35a','#5fd18a','#6fb7ff','#ff9ad0'];for(let k=0;k<=12;k++){const u=k/12,on=(Math.floor(t/420)+k)%3;if(on){g.globalAlpha=.28;el(g,u*w,q(u)+6,10,10,C[k%5])}g.globalAlpha=on?1:.55;el(g,u*w,q(u)+6,4,5,C[k%5]);g.globalAlpha=1}}

/* ---------- montaña helada ---------- */
function cristal(g,x,y){el(g,x,y+11,25,6,SOM);g.globalAlpha=.22;el(g,x,y-10,32,30,'#8ff0ff');g.globalAlpha=1;
 const c=(a,b,w,h)=>{pol(g,[[x+a-w,y+10],[x+a-w*1.1,y-h*.55],[x+b,y-h],[x+a,y+13]],'#7fdcf0');pol(g,[[x+a+w,y+10],[x+a+w*1.1,y-h*.5],[x+b,y-h],[x+a,y+13]],'#3fa6cc');lin(g,[[x+b,y-h],[x+a,y+10]],'#d9fbff',1.6)};c(-13,-19,7,24);c(13,20,7,28);c(0,1,9,42)}
function hielazo(g,x,y){el(g,x,y+16,50,7,SOM);pol(g,[[x-44,y-10],[x+36,y-10],[x+44,y-24],[x-34,y-24]],'#e3faff');pol(g,[[x-44,y-10],[x+36,y-10],[x+36,y+16],[x-44,y+16]],'#8fd3ea');pol(g,[[x+36,y-10],[x+44,y-24],[x+44,y+4],[x+36,y+16]],'#5aa9c9');lin(g,[[x-34,y-3],[x-22,y+8],[x-26,y+13]],'#e3faff',2);lin(g,[[x+6,y-4],[x+16,y+4],[x+12,y+11],[x+22,y+14]],'#e3faff',2);
 for(const a of[-36,-20,-5,12,28])pol(g,[[x+a-5,y-10],[x+a+5,y-10],[x+a,y+1]],'#fff')}
function hielo(g,x,y,t){g.beginPath();g.moveTo(x-34,y-62);g.quadraticCurveTo(x+4,y-86,x+36,y-58);g.quadraticCurveTo(x+46,y,x+34,y+60);g.quadraticCurveTo(x,y+84,x-36,y+62);g.quadraticCurveTo(x-46,y,x-34,y-62);g.closePath();g.fillStyle='#a5ecff';g.fill();g.strokeStyle='#e9fdff';g.lineWidth=3;g.stroke();
 for(const[a,b]of[[-20,-40],[10,-18],[-14,22],[16,42]])lin(g,[[x+a-7,y+b+8],[x+a+7,y+b-8]],'#fff',3);const f=(t*1.6%1)*44;for(const d of[-44,0])if(1)lin(g,[[x-12,y+d+f-6],[x,y+d+f+5],[x+12,y+d+f-6]],'#2c8fb5',4)}
function aurora(g,w,h,t){const B=[['#4dffb0',.2,.11],['#55d6ff',1.9,.1],['#b57bff',3.7,.1]];B.forEach(([c,f,a],i)=>{g.fillStyle=c;const y0=h*(.12+i*.3);for(const k of[1,.55]){g.globalAlpha=a;g.beginPath();for(let x=-10;x<=w+10;x+=20){const y=y0+Math.sin(x/70+t*.35+f)*34+Math.sin(x/33-t*.22+f)*12-60*k;x<0?g.moveTo(x,y):g.lineTo(x,y)}for(let x=w+10;x>=-10;x-=20)g.lineTo(x,y0+Math.sin(x/70+t*.35+f)*34+Math.sin(x/45+t*.2+f)*16+60*k);g.closePath();g.fill()}});g.globalAlpha=1}
function pared(g,x,y,i,m){g.save();g.translate(x,y);g.scale(m,1);const c=i%2?'#2d5674':'#244861';pol(g,[[-60,-70],[20+i%3*4,-62],[34,-30],[24,0],[38,34],[18,72],[-60,72]],c);pol(g,[[-60,-70],[20+i%3*4,-62],[6,-44],[-60,-48]],'#eafaff');pol(g,[[24,0],[38,34],[6,28],[-10,6]],'#4a7c9c');if(i%3===0){g.scale(.62,.62);cristal(g,20,10)}g.restore()}
function entrada(g,y,w){pol(g,[[-60,y-26],[w+60,y-26],[w+60,y+4],[-60,y+4]],'#1a3347');for(let i=0;i*30<w+60;i++){const h=18+(i*53%29);pol(g,[[i*30-34,y+2],[i*30-8,y+2],[i*30-21,y+2+h]],i%2?'#bdeefc':'#8fd3ea')}pol(g,[[-60,y-32],[w+60,y-32],[w+60,y-20],[-60,y-20]],'#eafaff')}
/* ---------- taller de Papá Noel ---------- */
function baston(g,x,y){el(g,x,y+11,13,4,SOM);const tr=()=>{g.beginPath();g.moveTo(x-6,y+10);g.lineTo(x-6,y-28);g.arc(x+4,y-28,10,Math.PI,Math.PI*2.05);g.stroke()};g.lineCap='round';g.strokeStyle='#8d1820';g.lineWidth=12.5;tr();g.strokeStyle='#fff';g.lineWidth=9.5;tr();g.strokeStyle='#d8222d';g.setLineDash([6,8]);g.lineCap='butt';tr();g.setLineDash([]);g.lineCap='round';el(g,x-6,y+2,6,3.4,'#1c7a4d',.5);el(g,x-1,y+2,6,3.4,'#23905a',-.5);el(g,x-4,y+2,2.6,2.6,'#ffd35a')}
function cubos(g,x,y){el(g,x,y+15,31,6,SOM);const c=(a,b,f,o,l)=>{g.fillStyle=f;g.beginPath();g.roundRect(x+a,y+b,25,25,4);g.fill();g.fillStyle=o;g.beginPath();g.roundRect(x+a+4,y+b+4,17,17,2);g.fill();g.fillStyle=f;if(l===0)el(g,x+a+12.5,y+b+12.5,5.5,5.5,f);else if(l===1)pol(g,[[x+a+12.5,y+b+6],[x+a+19,y+b+18],[x+a+6,y+b+18]],f);else g.fillRect(x+a+7.5,y+b+7.5,10,10)};c(-27,-9,'#2f6fb5','#dcebfb',0);c(1,-9,'#c4262e','#fde3e1',1);c(-13,-34,'#1c8a56','#def5e6',2)}
function osito(g,x,y){el(g,x,y+16,24,5,SOM);const b='#a5622d',d='#7f4a20',p='#e6b984';for(const s of[-1,1]){el(g,s*13+x,y+10,8,7,b);el(g,s*14+x,y+11,4.6,4,p);el(g,s*15+x,y-6,5.4,9,b,s*.5);el(g,s*10.5+x,y-33,6,6,b);el(g,s*10.5+x,y-33,3.2,3.2,p)}el(g,x,y,14,15,b);el(g,x,y+2,8.6,9.6,p);el(g,x,y-22,14.5,13,b);el(g,x,y-17,7,5.4,p);el(g,x,y-19.5,2.8,2.1,INK);for(const s of[-1,1])el(g,x+s*5.6,y-24.5,1.9,2.3,INK);lin(g,[[x-2.6,y-15.6],[x,y-14.4],[x+2.6,y-15.6]],INK,1.3);pol(g,[[x-9,y-12],[x,y-8.6],[x-9,y-4]],'#c4262e');pol(g,[[x+9,y-12],[x,y-8.6],[x+9,y-4]],'#c4262e');el(g,x,y-8.4,2.6,2.6,d)}
function trompo(g,x,y,t){el(g,x,y+16,16,4.5,SOM);g.save();g.translate(x,y+15);g.rotate(Math.sin(t*9)*.13);pol(g,[[-4,-6],[4,-6],[0,2]],'#7d8aa3');g.beginPath();g.moveTo(-23,-24);g.quadraticCurveTo(-16,-7,0,-4);g.quadraticCurveTo(16,-7,23,-24);g.closePath();g.fillStyle='#8a3fa0';g.fill();el(g,0,-25,23,8.5,'#ffd35a');const a=t*11;for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,-25);g.ellipse(0,-25,23,8.5,0,a+i*1.047,a+i*1.047+.52);g.closePath();g.fillStyle='#d4478a';g.fill()}lin(g,[[0,-27],[0,-40]],'#7a4f2c',4.4);el(g,0,-41,4.4,4.4,'#c4262e');g.restore();for(const s of[-1,1]){g.strokeStyle='#fff3d6';g.lineWidth=2;g.beginPath();g.ellipse(x,y+6,30,9,0,s>0?-.5:2.6,s>0?.5:3.6);g.stroke()}}
function cinta(g,y,w,h,dir,t){g.fillStyle='#39414f';g.fillRect(-9,y,w+18,h);g.fillStyle='#525c6e';const f=((t*95*dir)%52+52)%52;for(let i=-2;i<w/52+2;i++){const x=i*52+f;for(const yy of[y+h*.3,y+h*.7])lin(g,[[x-dir*7,yy-11],[x+dir*6,yy],[x-dir*7,yy+11]],'#ffd35a',5)}for(const yy of[y-3,y+h-4]){g.fillStyle='#c4262e';g.fillRect(-9,yy,w+18,7);g.fillStyle='#fff';for(let i=0;i<w/28+1;i++)g.fillRect(-9+i*28,yy,14,7)}}
function estante(g,x,y,i,m){g.save();g.translate(x,y);g.scale(m,1);g.fillStyle='#7a4a2a';g.fillRect(-60,-66,96,132);g.fillStyle='#53301a';g.fillRect(-60,-60,90,54);g.fillRect(-60,4,90,54);g.fillStyle='#9a6238';g.fillRect(-60,-8,98,10);g.fillRect(-60,56,98,10);const C=['#c4262e','#2f6fb5','#1c8a56','#e08a00','#d4478a'];for(const[b,q]of[[-8,0],[56,2]]){const c=C[(i+q)%5],d=C[(i+q+2)%5];if((i+q)%3===0){g.fillStyle=c;g.beginPath();g.roundRect(-4,b-30,30,30,3);g.fill();g.fillStyle='#ffd35a';g.fillRect(8,b-30,6,30);el(g,7,b-32,6,3.6,'#ffd35a',.4);el(g,15,b-32,6,3.6,'#ffd35a',-.4)}else if((i+q)%3===1){el(g,12,b-14,14,14,c);g.strokeStyle='#fff';g.lineWidth=3.5;g.beginPath();g.arc(12,b-14,14,.5,2.6);g.stroke();el(g,7,b-20,3.4,3.4,'rgba(255,255,255,.7)')}else{g.fillStyle=d;g.beginPath();g.roundRect(-8,b-20,34,14,4);g.fill();g.fillStyle=c;g.fillRect(2,b-32,16,13);for(const w of[-1,19])el(g,w,b-5,5,5,INK)}}g.restore()}

/* ---------- cielo ---------- */
const COHETE=['#ffd35a','#ff8a7a','#8ff0c8','#ff9fd6','#a9d4ff'];
function astro(g,x,y,r){pol(g,[[x,y-r*1.6],[x+r*.4,y-r*.4],[x+r*1.6,y],[x+r*.4,y+r*.4],[x,y+r*1.6],[x-r*.4,y+r*.4],[x-r*1.6,y],[x-r*.4,y-r*.4]],'#fff0b8')}
function nube(g,x,y,e,c){g.fillStyle=c||'#fff';g.beginPath();for(const[a,b,r]of[[-26,4,14],[-8,-7,19],[14,-3,16],[29,6,11]]){g.moveTo(x+a*e+r*e,y+b*e);g.arc(x+a*e,y+b*e,r*e,0,7)}g.rect(x-28*e,y+4*e,58*e,13*e);g.fill()}
function nubarron(g,x,y){el(g,x,y+34,38,6,SOM);nube(g,x,y-1,1.24,'#232a45');nube(g,x,y-3,1.12,'#46506f');el(g,x-10,y-17,11,5,'#6b7697');
 for(const s of[-1,1]){lin(g,[[x+s*15,y-9],[x+s*6,y-5]],'#ffd35a',3);el(g,x+s*9,y-1,2.6,3.2,'#ffd35a')}lin(g,[[x-6,y+9],[x,y+6],[x+6,y+9]],'#ffd35a',2.4)}
function globo(g,x,y,t,i){const b=Math.sin(t*1.6+i)*3,c=['#c4262e','#1c7a4d','#8a3fa0'][i%3];el(g,x,y+22,17,5,SOM);lin(g,[[x-9,y-10+b],[x-7,y+6+b]],'#e9d9b8',1.6);lin(g,[[x+9,y-10+b],[x+7,y+6+b]],'#e9d9b8',1.6);
 el(g,x,y-30+b,25,26,c);el(g,x,y-30+b,10,26,'#fff');el(g,x,y-30+b,4,26,c);el(g,x-14,y-40+b,4,7,'rgba(255,255,255,.45)',.5);pol(g,[[x-12,y-9+b],[x+12,y-9+b],[x+8,y-3+b],[x-8,y-3+b]],c);g.fillStyle='#8a5730';g.beginPath();g.roundRect(x-10,y+4+b,20,13,3);g.fill();g.fillStyle='#fff';g.fillRect(x-11,y+3+b,22,4)}
// Fuego artificial: 1 s de aviso (círculo punteado y cohete subiendo) y después se abre de a poco, sin destello
function fuego(g,x,y,u,c,e){e=e||1;if(u<1.15){const f=u/1.15;g.globalAlpha=.25+.6*f;g.strokeStyle=c;g.lineWidth=3;g.setLineDash([7,7]);g.beginPath();g.arc(x,y,44*e,0,7);g.stroke();g.setLineDash([]);g.globalAlpha=1;const h=(1-f)*62*e;
  lin(g,[[x,y+h+9],[x,y+h+20]],'#fff0b8',3);g.fillStyle='#c4262e';g.fillRect(x-4,y+h-8,8,17);pol(g,[[x-6,y+h-8],[x+6,y+h-8],[x,y+h-17]],'#fff');return}
 const k=Math.min(1,(u-1.15)/.45),r=(10+38*(1-(1-k)*(1-k)))*e,a=u>2.05?Math.max(0,1-(u-2.05)/.5):Math.min(1,.35+k*2);if(a<=0)return;
 g.globalAlpha=a*.2;el(g,x,y,r,r,c);g.globalAlpha=a;for(let i=0;i<12;i++){const q=i*Math.PI/6,s=Math.sin(q),z=Math.cos(q),l=i%2?.72:1;lin(g,[[x+z*r*.4*l,y+s*r*.4*l],[x+z*r*.8*l,y+s*r*.8*l]],i%2?'#fff0b8':c,3.2*Math.max(.6,e));el(g,x+z*r*l,y+s*r*l,3.6*e,3.6*e,i%2?'#fff0b8':c)}g.globalAlpha=1}
function santa(g,x,y,dir,t){const b=Math.sin(t*3)*2.5;el(g,x,y+30,50,6,SOM);g.save();g.translate(x,y+b);g.scale(dir,1);const m='#9b623a';
 lin(g,[[-2,2],[24,-4]],'#ffd35a',2);const p=Math.sin(t*7)*4;for(const[a,s]of[[22,1],[27,-1],[37,-1],[41,1]])lin(g,[[a,3],[a+s*p,15]],'#7b4d29',3.4);el(g,31,-2,14,8,m);lin(g,[[41,-5],[47,-17]],m,8);el(g,51,-19,9,6.5,m,.15);el(g,59.5,-18,3.4,3.4,'#e3262f');el(g,51,-21,1.5,1.9,INK);lin(g,[[45,-24],[41,-35],[44,-41]],'#e2bd86',2.6);lin(g,[[42,-32],[35,-37]],'#e2bd86',2.4);lin(g,[[42,-10],[48,-7]],'#c4262e',4);
 el(g,-39,-13,15,17,'#8a5730');el(g,-39,-28,6,4,'#8a5730');lin(g,[[-44,-25],[-34,-25]],'#ffd35a',2.6);
 el(g,-14,-10,13,15,'#d32f37');lin(g,[[-8,-10],[2,-5]],'#d32f37',7);el(g,3,-4.5,3.6,3.6,'#fff');
 el(g,-13,-28,9.5,9.5,'#f3c39c');el(g,-11,-20,10.5,9,'#fff');el(g,-9,-29,1.6,2.1,INK);el(g,-3.5,-26.5,2.7,2.3,'#ee9d8c');lin(g,[[-10,-23.5],[-4,-23.5]],'#e6edf7',3);
 pol(g,[[-23,-33],[-4,-35],[-20,-52]],'#d32f37');lin(g,[[-23,-33],[-4,-35]],'#fff',5.5);el(g,-21,-52,4.2,4.2,'#fff');
 g.beginPath();g.moveTo(-52,-12);g.quadraticCurveTo(-48,-2,-36,-3);g.lineTo(-4,-3);g.quadraticCurveTo(4,-4,5,-12);g.quadraticCurveTo(12,14,-6,15);g.lineTo(-38,15);g.quadraticCurveTo(-53,12,-52,-12);g.closePath();g.fillStyle='#1c7a4d';g.fill();lin(g,[[-46,3],[4,3]],'#ffd35a',2.6);
 lin(g,[[-50,23],[4,23],[12,16]],'#ffd35a',3.4);for(const a of[-36,-8])lin(g,[[a,15],[a,23]],'#ffd35a',2.8);g.restore()}
function arco(g,x,y,t){const c=['#e8555b','#f2a03d','#ffd95e','#54c08a','#5aa7ee','#a777d9'];c.forEach((k,i)=>{g.fillStyle=k;g.fillRect(x-36+i*12,y-62,12.5,124)});for(const s of[-1,1]){nube(g,x,y+s*62,.95)}const f=(t*1.6%1)*36;for(const d of[-38,-2])lin(g,[[x-13,y+d+f-6],[x,y+d+f+6],[x+13,y+d+f-6]],'#fff',4.5)}
function portal(g,x,y,t,c0){g.save();g.translate(x,y);[['#6a4bc4',214,46],['#8d6be0',200,39],['#5b8df0',182,32],['#8fd8ff',160,24],[c0,142,18]].forEach(([c,a,b])=>el(g,0,0,a,b,c));
 for(let i=0;i<14;i++){const q=i*.449+t*.8,z=i%2?1:.86;astro(g,Math.cos(q)*204*z,Math.sin(q)*42*z,3+i%3)}g.restore()}
