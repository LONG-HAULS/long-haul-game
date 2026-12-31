// LONG HAUL browser driving game — Babylon.js, original procedural Texas highway.
const canvas=document.getElementById('c'),engine=new BABYLON.Engine(canvas,true);
const scene=new BABYLON.Scene(engine);scene.clearColor=new BABYLON.Color4(.45,.68,.88,1);scene.fogMode=BABYLON.Scene.FOGMODE_EXP2;scene.fogDensity=.0035;scene.fogColor=new BABYLON.Color3(.65,.78,.9);
const cam=new BABYLON.FreeCamera('cam',new BABYLON.Vector3(0,7,-16),scene);cam.setTarget(new BABYLON.Vector3(0,2,20));
new BABYLON.HemisphericLight('h',new BABYLON.Vector3(0,1,0),scene).intensity=.9;
const sun=new BABYLON.DirectionalLight('sun',new BABYLON.Vector3(-.4,-1,.3),scene);sun.intensity=1.4;
const M=(r,g,b)=>{const m=new BABYLON.StandardMaterial('m'+Math.random(),scene);m.diffuseColor=new BABYLON.Color3(r,g,b);return m};
const box=(n,w,h,d,x,y,z,mat,parent)=>{const b=BABYLON.MeshBuilder.CreateBox(n,{width:w,height:h,depth:d},scene);b.position.set(x,y,z);b.material=mat;if(parent)b.parent=parent;return b};
const cyl=(n,r,h,x,y,z,mat,parent)=>{const b=BABYLON.MeshBuilder.CreateCylinder(n,{diameter:r*2,height:h,tessellation:24},scene);b.rotation.z=Math.PI/2;b.position.set(x,y,z);b.material=mat;if(parent)b.parent=parent;return b};
// Ground / desert
const ground=BABYLON.MeshBuilder.CreateGround('g',{width:400,height:1200},scene);ground.position.z=400;ground.material=M(.76,.62,.38);
// Highway I-35 Texas
const road=box('road',18,.1,1200,0,.05,400,M(.13,.13,.15));
for(let i=0;i<120;i++){box('dash',.25,.12,4,-3,.12,i*10-100,M(1,1,1));box('dash',.25,.12,4,3,.12,i*10-100,M(1,1,1));box('edge',.3,.12,10,-8.6,.12,i*10-100,M(1,.85,.2));box('edge',.3,.12,10,8.6,.12,i*10-100,M(1,1,1));}
// Mesas, cactus, signs, truck stop
for(let i=0;i<28;i++){const s=i%2?1:-1,z=i*42-40;box('mesa',28+Math.random()*20,7+Math.random()*8,18,s*(45+Math.random()*35),3,z,M(.62,.32,.2));const c=cyl('cactus',.35,3,s*14,1.5,z+8,M(.16,.45,.22));c.rotation.z=0;}
function sign(txt,x,z){box('pole',.25,6,.25,x,3,z,M(.4,.4,.4));const p=box('sign',7,2.4,.2,x,6.5,z,M(.05,.35,.18));const t=new BABYLON.DynamicTexture('t',{width:512,height:160},scene);t.drawText(txt,20,95,'bold 58px Arial','white','transparent');p.material=new BABYLON.StandardMaterial('sm',scene);p.material.diffuseTexture=t;}
sign('TEXAS ★',12,35);sign('DALLAS 412',12,150);sign('HOUSTON →',-12,290);sign('TRUCK STOP',12,430);
for(let i=0;i<10;i++)box('building',10,6+Math.random()*10,10,(i%2?1:-1)*28,4,520+i*18,M(.75,.78,.82));
// Player semi + dry van trailer (original LH)
const truck=new BABYLON.TransformNode('truck',scene);
box('cab',2.6,2.6,3.2,0,1.9,2.2,M(.05,.25,.65),truck);box('hood',2.5,1.3,2.2,0,1.25,4.6,M(.05,.25,.65),truck);
box('glass',2.3,1,.15,0,2.45,3.85,M(.08,.15,.25),truck);box('grille',2.2,1,.15,0,1.15,5.75,M(.85,.87,.9),truck);
box('sleeper',2.6,2.8,2,0,2,.2,M(.04,.2,.55),truck);box('trailer',2.7,3,11,0,2.2,-6.5,M(.95,.95,.96),truck);
box('stripe',2.75,.45,11,0,1.5,-6.5,M(.8,.1,.12),truck);
[[-1.25,4.6],[1.25,4.6],[-1.25,.2],[1.25,.2],[-1.25,-9.5],[1.25,-9.5],[-1.25,-11],[1.25,-11]].forEach(p=>cyl('wheel',.62,.45,p[0],.62,p[1],M(.05,.05,.05),truck));
// Traffic
const traffic=[];for(let i=0;i<14;i++){const n=new BABYLON.TransformNode('car',scene);const lane=[-6,-2,2,6][i%4];n.position.set(lane,0,60+i*55);box('carbody',2,1.1,4.5,0,.85,0,M(Math.random(),Math.random(),Math.random()),n);box('cartop',1.8,.8,2.2,0,1.65,-.2,M(.1,.12,.18),n);traffic.push({n,s:12+Math.random()*10});}
// Jobs
const jobs=[['Dallas','Houston','Dry Van',1850,412],['Austin','San Antonio','Refrigerated',720,80],['Fort Worth','El Paso','Flatbed',2400,600],['Houston','Laredo','Tanker',1650,350]];
let ji=0,speed=0,x=0,dist=412,money=5000,fuel=100,camMode=0;const keys={};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='c')camMode=(camMode+1)%3;if(e.key.toLowerCase()==='h')document.getElementById('msg').textContent='📣 Horn! Texas convoy rolling.'});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
document.querySelectorAll('#touch button').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',()=>keys[k]=true);b.addEventListener('pointerup',()=>keys[k]=false);b.addEventListener('pointerleave',()=>keys[k]=false);});
function setJob(){const j=jobs[ji%jobs.length];dist=j[4];document.getElementById('job').textContent=`Job: ${j[0]} → ${j[1]} · ${j[2]} · $${j[3].toLocaleString()}`;}
setJob();
let last=performance.now();
engine.runRenderLoop(()=>{const now=performance.now(),dt=Math.min(.05,(now-last)/1000);last=now;
 if(keys.w||keys.arrowup||keys.gas)speed=Math.min(75,speed+22*dt);else speed=Math.max(0,speed-8*dt);
 if(keys.s||keys.arrowdown||keys.brake)speed=Math.max(0,speed-45*dt);
 if(keys.a||keys.arrowleft||keys.left)x=Math.max(-7,x-9*dt*(speed/40+.2));
 if(keys.d||keys.arrowright||keys.right)x=Math.min(7,x+9*dt*(speed/40+.2));
 truck.position.x=x;truck.rotation.y=((keys.a||keys.left)?-.06:0)+((keys.d||keys.right)?.06:0);
 const move=speed*dt*1.4;dist=Math.max(0,dist-speed*dt/60);fuel=Math.max(0,fuel-speed*dt*.004);
 traffic.forEach(t=>{t.n.position.z-=move-t.s*dt;if(t.n.position.z<-30)t.n.position.z+=800;if(Math.abs(t.n.position.z)<7&&Math.abs(t.n.position.x-x)<2.4){speed=Math.max(0,speed-30);document.getElementById('msg').textContent='⚠ Near miss — slow down, driver.';t.n.position.z+=25;}});
 scene.meshes.forEach(m=>{if(m.name==='dash'||m.name==='edge'){m.position.z-=move;if(m.position.z<-110)m.position.z+=1200;}});
 if(dist<=0){money+=jobs[ji%jobs.length][3];ji++;fuel=100;document.getElementById('msg').textContent='✅ Delivered! Paid. Next Texas job loaded.';setJob();}
 document.getElementById('speed').textContent=Math.round(speed)+' mph';
 document.getElementById('dist').textContent=Math.ceil(dist)+' mi to delivery';
 document.getElementById('money').textContent='$'+money.toLocaleString();
 document.getElementById('fuel').textContent='Fuel '+Math.round(fuel)+'%';
 if(camMode===0){cam.position.set(x*.6,10,-27);cam.setTarget(new BABYLON.Vector3(x,2,25));}
 if(camMode===1){cam.position.set(x,2.6,3.4);cam.setTarget(new BABYLON.Vector3(x,2,60));}
 if(camMode===2){cam.position.set(x+14,5,-4);cam.setTarget(new BABYLON.Vector3(x,2,8));}
 scene.render();});
addEventListener('resize',()=>engine.resize());
