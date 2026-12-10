import { BufferGeometry, CylinderGeometry, Float32BufferAttribute, Group, LatheGeometry, Vector2 } from 'three';
import { drawing, curve } from './drawing.js';
import { makeDeck, contactShadow } from './deck.js';

export function createObject(palette) {
  const d=drawing(palette); const {root,fill,line}=d;
  const top=makeDeck(d,palette,16.5,10.7);
  const barrel=new Group(); barrel.position.set(0,top+4.57,-.26); root.add(barrel);
  contactShadow(root,palette,.52,top+.016,-.7,10.7,8.2,.90);
  contactShadow(root,palette,.02,top+.019,.05,7.2,6.4,.88);
  const rad=(z,r,n=100)=>curve(n,a=>[r*Math.cos(a),r*Math.sin(a),z]);
  const profile=[[3.03,-3.21],[3.16,-3.05],[3.16,-2.54],[3.35,-2.45],[3.37,-1.98],[3.94,-1.91],[4.05,-1.54],[4.05,-.29],[4.39,-.14],[4.51,.05],[4.51,1.37],[4.35,1.56],[4.35,2.1],[4.5,2.18],[4.55,2.37],[4.55,2.68],[4.37,2.89],[4.05,2.89],[3.95,2.76],[3.95,2.50],[3.68,2.36],[3.68,2.06],[3.42,1.88],[3.42,.96],[3.12,.67]];
  const body=fill(barrel,new LatheGeometry(profile.map(([r,z])=>new Vector2(r,z)),96),.12,.47);
  body.rotation.x=Math.PI/2;
  line(barrel,profile.map(([r,z])=>rad(z,r+.011)),.03,.74,palette.line,.93);
  const grips=[];
  for(let i=0;i<56;i++){
    const a=i/56*Math.PI*2;
    const p=(r,z,b=a)=>[r*Math.cos(b),r*Math.sin(b),z];
    grips.push([p(4.515,.18),p(4.518,1.23,a+.065)]);
    if(i%2===0) grips.push([p(4.057,-1.48),p(4.057,-.35,a-.055)]);
  }
  line(barrel,grips,.33,.86,palette.line,.5);
  const dial=[];
  for(let i=0;i<48;i++){
    const a=i/48*Math.PI*2;
    dial.push([[4.28*Math.cos(a),4.28*Math.sin(a),2.897],[(i%6===0?4.06:4.18)*Math.cos(a),(i%6===0?4.06:4.18)*Math.sin(a),2.897]]);
  }
  line(barrel,dial,.48,.94,palette.line,.58);
  line(barrel,[rad(2.904,4.32,100).slice(2,28),rad(2.904,4.32,100).slice(56,78)],.49,.92,palette.warmHot,.62);
  const backing=fill(barrel,new CylinderGeometry(3.35,3.35,.16,80),.34,.61,'#06080f');
  backing.rotation.x=Math.PI/2;backing.position.z=.48;
  const blades=[];
  for(let i=0;i<8;i++) {
    const pivot=new Group();pivot.rotation.z=i*Math.PI/4;barrel.add(pivot);blades.push(pivot);
    const points=[];
    for(let j=0;j<=12;j++){const t=j/12,a=t*.92-.34;points.push([3.38*Math.cos(a),3.38*Math.sin(a),.99+i*.027]);}
    for(let j=12;j>=0;j--){const t=j/12; const r=.74+2.58*t*t;const a=-.95+1.48*t;points.push([r*Math.cos(a),r*Math.sin(a),.99+i*.027]);}
    const positions=[];
    for(let j=1;j<points.length-1;j++)positions.push(...points[0],...points[j],...points[j+1]);
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(positions,3));
    const piece=fill(pivot,geo,.45+i*.018,.66+i*.018,i%2===0?'#171720':'#191923');
    piece.material.side=2;
    line(pivot,[[...points,points[0]]],.43+i*.018,.72+i*.018,palette.line,.9);
    line(pivot,[points.slice(13).map(([x,y,z])=>[x*1.042,y*1.042,z+.004])],.58,.98,palette.lineDim,.38);
  }
  const lensMarks=[];
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4+.12;
    lensMarks.push([[3.55*Math.cos(a),3.55*Math.sin(a),2.14],[3.47*Math.cos(a),3.47*Math.sin(a),2.02]]);
  }
  line(barrel,lensMarks,.61,.98,palette.warmHot,.6);
  const base=d.setBuild;
  d.setBuild=(v)=>{base(v);const raw=Math.max(0,Math.min(1,(v-.78)/.22));const t=raw*raw*(3-2*raw);for(let i=0;i<blades.length;i++){const a=i*Math.PI/4;const b=blades[i];b.rotation.z=a-.27*t;b.position.set(Math.cos(a)*.74*t,Math.sin(a)*.74*t,-.09*t);}};
  return d;
}
