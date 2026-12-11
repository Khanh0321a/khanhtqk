/* Thư viện mô phỏng – ThS. Trương Quốc Khánh, Khoa Cơ điện – Điện tử, LHU. Bộ khung dùng chung. */
window.MP=(()=>{
const TAU=Math.PI*2;
// Danh mục: [slug, tên bài, sẵn sàng]
const CAT=[
 {id:"dong-co",t:"Động cơ đốt trong",ls:[["dc-4ky","Chu trình 4 kỳ",1],["dc-2ky","Động cơ 2 kỳ",1],["dc-4xl","Động cơ 4 xi-lanh và thứ tự nổ",1],["dc-vvt","Phối khí thay đổi (VVT)",1],["dc-diesel","Động cơ diesel",1],["dc-wankel","Động cơ piston quay (Wankel)",1],["dc-lammat","Hệ thống làm mát",1],["dc-boitron","Hệ thống bôi trơn",1]]},
 {id:"nhien-lieu",t:"Nhiên liệu và nạp khí",ls:[["nl-chehoakhi","Bộ chế hòa khí"],["nl-phunxang","Phun xăng điện tử"],["nl-turbo","Tăng áp turbo"]]},
 {id:"danh-lua",t:"Đánh lửa",ls:[["dl-bochia","Bộ chia điện và tiếp điểm"],["dl-som","Góc đánh lửa sớm"],["dl-dientu","Đánh lửa điện tử"]]},
 {id:"hop-so",t:"Ly hợp và hộp số",ls:[["hs-lyhop","Ly hợp ma sát",1],["hs-sandoc","Hộp số sàn dọc",1],["hs-sanngang","Hộp số sàn ngang"],["hs-bienmo","Biến mô thủy lực"],["hs-tudong","Hộp số tự động hành tinh"],["hs-dct","Hộp số ly hợp kép"]]},
 {id:"truyen-luc",t:"Truyền lực",ls:[["tl-visai","Vi sai",1],["tl-lsd","Vi sai hạn chế trượt"],["tl-cacdang","Trục các-đăng và khớp nối"],["tl-4wd","Dẫn động bốn bánh"]]},
 {id:"lai",t:"Hệ thống lái",ls:[["l-ackermann","Hình thang lái"],["l-truvit","Cơ cấu lái trục vít – ê cu bi"],["l-troluc","Trợ lực lái"]]},
 {id:"phanh",t:"Hệ thống phanh",ls:[["p-dia","Phanh đĩa dẫn động thủy lực",1],["p-abs","ABS chống bó cứng"],["p-trong","Phanh tang trống và phanh tay"]]},
 {id:"treo",t:"Hệ thống treo",ls:[["t-tayDon","Treo độc lập tay đòn kép"],["t-cauLien","Cầu sau liền"],["t-macpherson","Treo MacPherson"]]},
 {id:"xe-dien",t:"Xe điện",ls:[["pmsm","Động cơ PMSM và FOC",1],["xd-inverter","Inverter và SVPWM",1],["xd-pin","Pin lithium-ion và BMS",1],["xd-taisinh","Phanh tái sinh",1]]},
 {id:"tu-hanh",t:"Xe tự hành",ls:[["th-cambien","Cảm biến: camera, LiDAR, radar"],["th-purepursuit","Bám quỹ đạo Pure Pursuit"],["th-astar","Lập đường đi A*"]]}];
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(x,d=0)=>(+x).toLocaleString("vi-VN",{maximumFractionDigits:d,minimumFractionDigits:d});
const find=slug=>{for(let c=0;c<CAT.length;c++){const i=CAT[c].ls.findIndex(l=>l[0]===slug);if(i>=0)return{c,i}}return null};
const LOGO='<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="9" fill="none" stroke="#0a4596" stroke-width="2.2"/><circle cx="12" cy="12" r="4" fill="#e8452c"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="#0a4596" stroke-width="2"/></svg>';
const header=(t,sub)=>`<header class="mp-h"><a class="logo lhu" href="./mo-phong.html" title="Trường Đại học Lạc Hồng" style="display:block;width:auto;height:auto;line-height:0"><img src="./mp/lhu-logo.png" alt="Trường Đại học Lạc Hồng" style="height:42px;width:auto;display:block"></a><div><h1>${esc(t)}</h1><div class="sub">${esc(sub)}</div></div><div class="sp"><a class="back" href="./mo-phong.html">Thư viện mô phỏng</a><a class="back" href="./#mon-hoc">Web môn học</a></div></header>`;

// Canvas biểu đồ theo kích thước thật
const cv=c=>{const r=c.getBoundingClientRect(),d=window.devicePixelRatio||1;if(c.width!==Math.round(r.width*d)||c.height!==Math.round(r.height*d)){c.width=Math.round(r.width*d);c.height=Math.round(r.height*d)}const x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);x.font="12px Be Vietnam Pro, sans-serif";x.lineJoin="round";return{x,W:r.width,H:r.height}};

const lesson=D=>{
 const pos=find(D.slug)||{c:0,i:0},ch=CAT[pos.c];
 const prev=ch.ls[pos.i-1],next=ch.ls[pos.i+1];
 document.title=D.title;
 document.body.innerHTML=header(D.title,`Bài học tương tác · ${ch.t} · ThS. Trương Quốc Khánh, LHU`)+
 `<div class="app"><div class="stage" id="stage"><div class="legend">${(D.legend||[]).map(l=>`<span><i style="background:${l[0]}"></i>${esc(l[1])}</span>`).join("")}</div><div class="readout" id="ro"></div><div id="labels"></div><div class="hint">${esc(D.hint||"Kéo để xoay · Cuộn để phóng to")}</div><div class="tools"><button type="button" id="zin" aria-label="Phóng to">+</button><button type="button" id="zout" aria-label="Thu nhỏ">−</button><button type="button" id="lb" aria-label="Bật tắt tên chi tiết" title="Bật/tắt tên chi tiết">Ẩn tên</button><button type="button" id="home" aria-label="Góc nhìn ban đầu">⌂</button></div></div>
 <div class="panel"><div class="tabs" role="tablist"><button role="tab" data-t="ov" aria-selected="true">Tổng quan</button><button role="tab" data-t="pa" aria-selected="false">Chi tiết chính</button><button role="tab" data-t="st" aria-selected="false">Các bước</button><button role="tab" data-t="ct" aria-selected="false">Điều khiển</button></div>
 <div class="body" id="body"><section data-p="ov">${D.overview}</section>
 <section data-p="pa" hidden><h2>Chi tiết chính</h2><p class="note">Bấm vào một chi tiết để làm nổi bật trên mô hình.</p><ul class="parts" id="parts"></ul></section>
 <section data-p="st" hidden><h2>Các bước</h2><p class="note">Bấm từng bước: mô hình và số liệu chuyển sang đúng tình huống đó.</p><ol class="steps" id="steps"></ol></section>
 <section data-p="ct" hidden><h2>Điều khiển</h2><div id="ctls"></div>${D.auto?`<div style="display:flex;gap:8px;align-items:center;margin:6px 0 2px"><button type="button" class="btn" id="auto">Tự chạy</button><span class="note">${esc(D.auto.note||"")}</span></div>`:""}<div class="kpis" id="kpis"></div><div id="charts"></div>${D.chartNote?`<p class="note">${D.chartNote}</p>`:""}</section></div>
 <div class="foot"><b>${esc(ch.t)}</b> › Bài ${pos.i+1}/${ch.ls.length}: ${esc(D.short||D.title)}<span class="nav"><a href="${prev&&prev[2]?"./"+prev[0]+".html":"#"}" class="${prev&&prev[2]?"":"off"}" aria-label="Bài trước">‹</a><a href="${next&&next[2]?"./"+next[0]+".html":"#"}" class="${next&&next[2]?"":"off"}" aria-label="Bài sau">›</a></span></div></div></div>
 <div class="strip"><a class="chap" href="./mo-phong.html#${ch.id}">${esc(ch.t)}</a>${ch.ls.map((l,i)=>l[2]?`<a class="les ${l[0]===D.slug?"on":""}" href="./${l[0]}.html"><div class="no">${i+1}</div><div><b>${esc(l[1])}</b><span>${l[0]===D.slug?"Đang xem":"Sẵn sàng"}</span></div></a>`:`<div class="les soon"><div class="no">${i+1}</div><div><b>${esc(l[1])}</b><span>Sắp có</span></div></div>`).join("")}</div>`;

 // ---- 3D
 const stage=$("#stage");
 const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.domElement.className="gl";stage.prepend(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0xffffff);
 const cam=new THREE.PerspectiveCamera(38,1,0.05,200);
 const HOME=new THREE.Vector3(...(D.home||[4,3,6])),TGT=new THREE.Vector3(...(D.target||[0,0,0]));cam.position.copy(HOME);
 const ctl=new THREE.OrbitControls(cam,renderer.domElement);ctl.enableDamping=true;ctl.target.copy(TGT);
 scene.add(new THREE.HemisphereLight(0xffffff,0xb8c4d6,0.85));const dl=new THREE.DirectionalLight(0xffffff,0.75);dl.position.set(4,7,5);scene.add(dl);
 const grid=new THREE.GridHelper(16,32,0xd5e1f1,0xe9f1fc);grid.position.y=D.floor??-2;scene.add(grid);
 const groups={};
 const api={THREE,scene,TAU,
  mat:(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:0.25,roughness:0.55},o)),
  reg:(k,o)=>{(groups[k]=groups[k]||[]).push(o);return o},
  ring:(ro,ri,len,m,seg=64)=>{const s=new THREE.Shape();s.absarc(0,0,ro,0,TAU,false);const h=new THREE.Path();h.absarc(0,0,ri,0,TAU,true);s.holes.push(h);const g=new THREE.ExtrudeGeometry(s,{depth:len,bevelEnabled:false,curveSegments:seg});g.translate(0,0,-len/2);return new THREE.Mesh(g,m)},
  box:(x,y,z,m)=>new THREE.Mesh(new THREE.BoxGeometry(x,y,z),m),
  cyl:(r1,r2,h,m,seg=32)=>new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),m),
  gear:(r,n,w,m,h=0.06,r2)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry((r2??r)-h,r-h,w,Math.max(24,n*2)),m);g.add(b);const tw=Math.PI*2*r/n*0.5;for(let i=0;i<n;i++){const a=i/n*TAU;const t=new THREE.Mesh(new THREE.BoxGeometry(h,w,tw),m);const rr=((r2??r)+r)/2-h/2;t.position.set(Math.cos(a)*rr,0,Math.sin(a)*rr);t.rotation.y=-a;g.add(t)}return g},
  S:Object.assign({},D.state),R:{}};
 const HQ=D.hq===false?null:Object.assign({bg:0xf3ecdf,grid:0xe0d3bd,exp:1.0,env:0.5,sun:2.4},D.hq&&D.hq!==true?D.hq:{});const LEG=D.hq==null;if(HQ){if(!LEG){renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=HQ.exp||0.85}renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  {const pm=new THREE.PMREMGenerator(renderer);let room=THREE.RoomEnvironment?new THREE.RoomEnvironment():null;if(!room){room=new THREE.Scene();const bm=(c,k)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.BackSide});room.add(new THREE.Mesh(new THREE.BoxGeometry(12,8,12),bm(0x9a9590,1)));for(const[x,y,z,sx,sy,sz,k]of[[0,3.9,0,5,0.1,5,7],[-5.9,1,0,0.1,3,4,3],[5.9,1.5,-1,0.1,3,3,4],[0,1,5.9,4,2.5,0.1,2.5]]){const p=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),new THREE.MeshBasicMaterial({color:new THREE.Color(1,1,1).multiplyScalar(k)}));p.position.set(x,y,z);room.add(p)}}scene.environment=pm.fromScene(room,0.04).texture}
  scene.children.forEach(o=>{if(o.isHemisphereLight)o.intensity=LEG?0.7:0.12});dl.intensity=LEG?0.9:(HQ.sun||2.4);dl.position.set(3,9,5);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);const sc=dl.shadow.camera;sc.left=sc.bottom=-4;sc.right=sc.top=4;sc.near=1;sc.far=25;dl.shadow.bias=-0.0003;dl.shadow.normalBias=0.02;
  const gnd=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:0.16}));gnd.rotation.x=-Math.PI/2;gnd.position.y=(D.floor??-2)+0.002;gnd.receiveShadow=true;scene.add(gnd);if(HQ.bg!=null){scene.background=new THREE.Color(HQ.bg);stage.style.background='#'+new THREE.Color(HQ.bg).getHexString()}if(HQ.grid!=null){grid.material.vertexColors=false;grid.material.color.setHex(HQ.grid);grid.material.needsUpdate=true}api.renderer=renderer}
 const model=D.build(api);
 if(HQ)scene.traverse(o=>{if(o.isMesh&&o.material&&!o.material.transparent&&!o.material.isShadowMaterial&&!o.material.isMeshBasicMaterial){o.castShadow=true;o.receiveShadow=true}const m=o.material;if(!LEG&&o!==grid&&m&&m.color&&!m.isShadowMaterial&&!m.userData.lin){m.userData.lin=1;m.color.convertSRGBToLinear();if(m.emissive)m.emissive.convertSRGBToLinear()}if(o.isMesh&&m&&m.isMeshStandardMaterial)m.envMapIntensity=LEG?0.3:(HQ.env||0.55)});window.MPAPI=Object.assign(api,{cam,renderer});
 const labs=(model.labels||D.labels||[]).map(l=>{const el=document.createElement("div");el.className="lbl";el.textContent=l.t;$("#labels").appendChild(el);return Object.assign({el},l)});
 let showLb=true;
 const setHi=k=>{for(const[key,arr]of Object.entries(groups))for(const m of arr)m.traverse(o=>{const mt=o.material;if(!mt||mt.userData.keep)return;if(mt.userData.op===undefined){mt.userData.op=mt.opacity;mt.userData.tr=mt.transparent}
  if(!k||key===k){mt.opacity=mt.userData.op;mt.transparent=mt.userData.tr}else{mt.transparent=true;mt.opacity=0.15}mt.needsUpdate=true});
  labs.forEach(l=>l.el.classList.toggle("hi",l.k===k))};
 const resize=()=>{const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
 const roS=new ResizeObserver(resize);roS.observe(stage);
 // ---- Điều khiển
 const S=api.S;
 $("#ctls").innerHTML=(D.controls||[]).map(c=>c.type==="seg"?`<div class="ctl"><span class="lb">${esc(c.label)}</span><div class="seg" role="group" aria-label="${esc(c.label)}" data-k="${c.key}">${c.options.map(o=>`<button type="button" id="c-${c.key}-${o[0]}" data-v="${o[0]}">${esc(o[1])}</button>`).join("")}</div><span></span></div>`
  :`<div class="ctl"><label for="c-${c.key}">${esc(c.label)}</label><input id="c-${c.key}" type="range" min="${c.min}" max="${c.max}" step="${c.step}" data-k="${c.key}"><output id="o-${c.key}"></output></div>`).join("");
 $("#charts").innerHTML=(D.charts||[]).map((c,i)=>`${c.wide===false&&i%2===0?'<div class="row2">':""}${c.wide===false?"<div>":""}<h3>${esc(c.title)}</h3><div class="chart" style="height:${c.h||190}px"><canvas id="ch${i}"></canvas></div>${c.wide===false?"</div>":""}${c.wide===false&&i%2===1?"</div>":""}`).join("");
 const ctOpen=()=>!$('[data-p="ct"]').hidden;
 const drawCharts=()=>(D.charts||[]).forEach((c,i)=>{const el=$("#ch"+i);if(!el)return;const g=cv(el);if(g.W>10)c.draw(g.x,g.W,g.H,S,api.R)});
 const update=()=>{
  api.R=D.compute?D.compute(S):{};
  for(const c of D.controls||[]){if(c.type==="seg"){for(const b of document.querySelectorAll(`[data-k="${c.key}"] button`))b.setAttribute("aria-pressed",String(S[c.key])===b.dataset.v)}else{const i=$("#c-"+c.key);i.value=S[c.key];$("#o-"+c.key).textContent=(c.fmt?c.fmt(S[c.key]):fmt(S[c.key],c.dec||0))+(c.unit?" "+c.unit:"")}}
  const R=api.R;
  $("#kpis").innerHTML=(R.kpis||[]).map(k=>`<div class="${k[2]?"warn":""}"><span>${esc(k[0])}</span><b>${esc(k[1])}</b></div>`).join("");
  $("#ro").innerHTML=R.readout||"";$("#ro").style.display=R.readout?"block":"none";
  if(model.update)model.update(S,R);
 };
 api.refresh=update;
 $("#ctls").addEventListener("input",e=>{const k=e.target.dataset.k;if(!k)return;stopAuto();S[k]=+e.target.value;update()});
 $("#ctls").addEventListener("click",e=>{const b=e.target.closest(".seg button");if(!b)return;stopAuto();const k=b.parentElement.dataset.k;const v=b.dataset.v;S[k]=isNaN(+v)?v:+v;update()});
 // ---- Tab
 const show=t=>{for(const b of document.querySelectorAll(".tabs button"))b.setAttribute("aria-selected",b.dataset.t===t);for(const s of document.querySelectorAll("#body section"))s.hidden=s.dataset.p!==t;$("#body").scrollTop=0;if(t!=="pa"){setHi(null);for(const x of $("#parts").children)x.classList.remove("on")}};
 $(".tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)show(b.dataset.t)});
 $("#parts").innerHTML=(D.parts||[]).map(p=>`<li data-k="${p[0]}" tabindex="0"><b>${esc(p[1])}</b>${esc(p[2])}</li>`).join("");
 $("#parts").addEventListener("click",e=>{const li=e.target.closest("li");if(!li)return;const on=!li.classList.contains("on");for(const x of $("#parts").children)x.classList.remove("on");if(on)li.classList.add("on");setHi(on?li.dataset.k:null)});
 $("#steps").innerHTML=(D.steps||[]).map((s,i)=>`<li data-i="${i}" tabindex="0"><b>${esc(s[0])}</b>${esc(s[1])}</li>`).join("");
 $("#steps").addEventListener("click",e=>{const li=e.target.closest("li");if(!li)return;stopAuto();const i=+li.dataset.i;for(const x of $("#steps").children)x.classList.toggle("on",x===li);Object.assign(S,D.steps[i][2]||{});setHi(D.steps[i][3]||null);update()});
 // ---- Tự chạy
 let autoT=null,at0=0;
 const stopAuto=()=>{if(autoT){clearInterval(autoT);autoT=null;const b=$("#auto");b.classList.remove("on");b.textContent="Tự chạy"}};
 if(D.auto)$("#auto").addEventListener("click",()=>{if(autoT){stopAuto();return}at0=performance.now();const b=$("#auto");b.classList.add("on");b.textContent="Dừng";autoT=setInterval(()=>{D.auto.run((performance.now()-at0)/1000,S);update()},120)});
 // ---- Công cụ
 $("#zin").onclick=()=>cam.position.lerp(ctl.target,0.2);
 $("#zout").onclick=()=>cam.position.sub(ctl.target).multiplyScalar(1.25).add(ctl.target);
 $("#home").onclick=()=>{cam.position.copy(HOME);ctl.target.copy(TGT)};
 $("#lb").onclick=()=>{showLb=!showLb;$("#lb").textContent=showLb?"Ẩn tên":"Hiện tên"};
 // ---- Vòng lặp
 const tmp=new THREE.Vector3();let last=performance.now();
 const loop=now=>{const dt=Math.min(0.05,(now-last)/1000);last=now;
  if(model.tick)model.tick(dt,S,api.R);
  ctl.update();renderer.render(scene,cam);
  const w=stage.clientWidth,h=stage.clientHeight;
  for(const l of labs){if(!showLb){l.el.style.display="none";continue}tmp.copy(l.p()).project(cam);const vis=tmp.z<1&&Math.abs(tmp.x)<1.05&&Math.abs(tmp.y)<1.05;l.el.style.display=vis?"block":"none";l.el.style.left=((tmp.x+1)/2*w)+"px";l.el.style.top=((1-tmp.y)/2*h-6)+"px"}
  if(ctOpen())drawCharts();
  requestAnimationFrame(loop)};
 resize();update();requestAnimationFrame(loop);
 return api;
};
return{CAT,lesson,esc,fmt,find,header,TAU};
})();
