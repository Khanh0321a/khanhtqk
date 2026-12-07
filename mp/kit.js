/* Tiện ích dùng chung cho các bài mô phỏng – ThS. Trương Quốc Khánh, LHU */
(()=>{
const K=MP;
// Trục toạ độ: o={x:[a,b],y:[c,d],xt:[],yt:[],xf,yf,xl,yl,m}
K.plot=(x,W,H,o)=>{const m=Object.assign({l:44,r:12,t:14,b:24},o.m||{});
 const X=v=>m.l+(v-o.x[0])/(o.x[1]-o.x[0])*(W-m.l-m.r),Y=v=>H-m.b-(v-o.y[0])/(o.y[1]-o.y[0])*(H-m.t-m.b);
 x.font="12px Be Vietnam Pro,sans-serif";x.lineWidth=1;x.strokeStyle="#e9f1fc";x.fillStyle="#4a5a70";
 for(const v of o.yt||[]){x.beginPath();x.moveTo(m.l,Y(v));x.lineTo(W-m.r,Y(v));x.stroke();x.textAlign="right";x.fillText(o.yf?o.yf(v):K.fmt(v),m.l-5,Y(v)+4)}
 x.textAlign="center";for(const v of o.xt||[])x.fillText(o.xf?o.xf(v):K.fmt(v),X(v),H-7);
 x.textAlign="left";if(o.yl)x.fillText(o.yl,4,m.t-3>9?m.t-3:10);if(o.xl){x.textAlign="right";x.fillText(o.xl,W-m.r,H-7);x.textAlign="left"}
 return{X,Y,m}};
// Vẽ đường: pts=[[x,y],...] hoặc f(x) với dải [a,b,step]
K.path=(x,P,pts,col,lw=2,dash)=>{x.strokeStyle=col;x.lineWidth=lw;if(dash)x.setLineDash(dash);x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(P.X(a),P.Y(b)):x.moveTo(P.X(a),P.Y(b)));x.stroke();x.setLineDash([])};
K.fn=(f,a,b,n=200)=>{const r=[];for(let i=0;i<=n;i++){const v=a+(b-a)*i/n;r.push([v,f(v)])}return r};
K.vline=(x,P,v,H,col="#0d1b2e",lw=1)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.moveTo(P.X(v),P.m.t);x.lineTo(P.X(v),H-P.m.b);x.stroke()};
K.dot=(x,P,a,b,col="#e8452c",r=5)=>{x.fillStyle=col;x.beginPath();x.arc(P.X(a),P.Y(b),r,0,K.TAU);x.fill()};
K.keys=(x,items,px,py)=>{x.font="12px Be Vietnam Pro,sans-serif";items.forEach(([t,c],i)=>{x.fillStyle=c;x.fillRect(px,py+i*15-8,10,3);x.fillText(t,px+14,py+i*15-4)})};
// Hạt chảy dọc đường ống: pts=[[x,y,z],...]
// Hạt tròn viền đen, vẽ phủ (luôn nổi trên mặt cắt); màu = m.color
K.inkDot=(THREE,col)=>{const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");g.beginPath();g.arc(32,32,30,0,K.TAU);g.fillStyle="#1d2430";g.fill();g.beginPath();g.arc(32,32,21,0,K.TAU);g.fillStyle="#fff";g.fill();
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.SpriteMaterial({map:t,color:col,transparent:true,depthTest:false,depthWrite:false});m.userData.keep=true;return m};
K.flow=(api,pts,n,col,size=0.05,closed=false)=>{const{THREE,scene}=api;
 const cur=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),closed);const m=K.inkDot(THREE,col);
 const ps=[];for(let i=0;i<n;i++){const s=new THREE.Sprite(m);s.scale.set(size*1.9,size*1.9,1);s.renderOrder=40;scene.add(s);ps.push(s)}
 let u=0;const len=cur.getLength();
 return{cur,mat:m,step:(dt,speed,show=true)=>{u=((u+Math.max(0,dt)*speed/len)%1+1)%1;ps.forEach((s,i)=>{s.visible=show;if(show)cur.getPointAt((u+i/n)%1,s.position)})}}};
K.tube=(api,pts,r,mat,closed=false)=>{const{THREE}=api;return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),closed),Math.max(24,pts.length*16),r,10,closed),mat)};
// Cơ cấu trục khuỷu – thanh truyền (mm, góc độ từ ĐCT)
K.crank=(r,L)=>{const rd=a=>a*Math.PI/180,xp=a=>{const t=rd(a);return r*Math.cos(t)+Math.sqrt(L*L-(r*Math.sin(t))**2)};return{xp,drop:a=>r+L-xp(a)}};
// Dựng một xi-lanh: trả về các khối và hàm đặt góc
K.single=(api,o)=>{const{THREE,scene,mat,reg,box,cyl,ring}=api;const R=o.r,L=o.L,PH=o.PH||0.6,BR=o.bore||0.37,head=o.head;
 const steel=mat(0x8a96a8,{metalness:0.6,roughness:0.35});const crank=new THREE.Group();scene.add(crank);
 const main=cyl(0.12,0.12,o.mainLen||1.2,steel);main.rotation.x=Math.PI/2;crank.add(reg("crank",main));
 for(const z of[-0.22,0.22]){const web=box(0.3,R+0.16,0.08,steel);web.position.set(0,R/2,z);crank.add(reg("crank",web));
  const cw=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.08,32,1,false,-Math.PI/2,Math.PI),steel);cw.rotation.x=Math.PI/2;cw.position.z=z;crank.add(reg("crank",cw))}
 const pin=cyl(0.1,0.1,0.44,steel);pin.rotation.x=Math.PI/2;pin.position.y=R;crank.add(reg("crank",pin));
 const rod=box(0.11,L,0.1,mat(0x5c6b7d,{metalness:0.5}));scene.add(reg("rod",rod));
 const piston=new THREE.Group();scene.add(piston);const pm=mat(0xc9ced6,{metalness:0.5,roughness:0.4});
 piston.add(reg("piston",cyl(BR,BR,PH,pm,48)));for(const y of[PH/2-0.1,PH/2-0.17]){const g=ring(BR+0.004,BR-0.01,0.025,mat(0x495057));g.rotation.x=Math.PI/2;g.position.y=y;piston.add(reg("piston",g))}
 const gg=new THREE.CylinderGeometry(BR-0.002,BR-0.002,1,48);gg.translate(0,0.5,0);const gasM=new THREE.MeshStandardMaterial({color:0x4dabf7,transparent:true,opacity:0.55});gasM.userData.keep=true;
 const gas=new THREE.Mesh(gg,gasM);scene.add(gas);
 const liner=new THREE.Mesh(new THREE.CylinderGeometry(BR+0.015,BR+0.015,head-(o.linerBot||0.55),48,1,true,Math.PI/2,Math.PI*1.5),mat(0xadb5bd,{side:THREE.DoubleSide,transparent:true,opacity:0.35}));liner.position.y=(head+(o.linerBot||0.55))/2;scene.add(reg(o.linerKey||"piston",liner));
 const xp=o.xp,K_=o.K;
 return{crank,rod,piston,gas,gasM,liner,set:a=>{const t=a*Math.PI/180;crank.rotation.z=-t;const yp=xp(a)*K_;piston.position.y=yp;
  const px=R*Math.sin(t),py=R*Math.cos(t),dx=-px,dy=yp-py;rod.position.set(px+dx/2,py+dy/2,0);rod.rotation.z=Math.atan2(-dx,dy);
  const top=yp+PH/2;gas.position.y=top;gas.scale.y=Math.max(0.01,head-top);return yp}}};
K.page=a=>(a%720+720)%720;
})();
