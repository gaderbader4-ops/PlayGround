import * as THREE from 'three';
import './style.css';

const app = document.getElementById('app');
app.innerHTML = `
<div id="game"><canvas id="c"></canvas>
<div id="storm"></div><div id="hit"></div>
<div id="hud"><div class="brand"><b>منطقة<br>الصاروخ</b><span>SEASON 01</span></div><div id="mission">أنقذ الجزيرة <b id="kills">0</b>/8</div><div class="bars"><div class="bar shield"><i></i><em>50</em></div><div class="bar health"><i></i><em id="hp">100</em></div></div></div>
<div id="leftUI"><div id="joystick"><div id="stick"></div></div></div>
<div id="rightUI"><button id="build" class="round">⌂</button><button id="reload" class="round">↻</button><button id="jump" class="round">↑</button><button id="shoot"><i></i></button></div>
<div id="inventory"><button class="slot active"><b>AR</b><small id="ammo">30</small></button><button class="slot"><b>SC</b><small>12</small></button><button class="slot"><b>⚡</b><small>5</small></button><button class="slot"><b>+</b><small>20</small></button></div>
<div id="start"><div class="logo"><i>⚡</i><b>منطقة<br><strong>الصاروخ</strong></b></div><h1>جاهز للإنزال؟</h1><p>اهبط في الجزيرة، دافع عن نفسك، وكن الأخير.</p><button id="play">ابدأ اللعب</button></div>
<div id="over"><h1 id="overTitle">فوز رائع!</h1><p id="overText">أنت بطل الجزيرة</p><button id="again">العب مجددًا</button></div>
</div>`;

const canvas=document.querySelector('#c');
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x70b9ed); scene.fog=new THREE.Fog(0x70b9ed,55,115);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,200);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true}); renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const hemi=new THREE.HemisphereLight(0xdff6ff,0x8da366,2); scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1c4,3); sun.position.set(-25,40,15); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); sun.shadow.camera.left=-45;sun.shadow.camera.right=45;sun.shadow.camera.top=45;sun.shadow.camera.bottom=-45;scene.add(sun);

const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=512;const tc=texCanvas.getContext('2d');tc.fillStyle='#77a94b';tc.fillRect(0,0,512,512);for(let i=0;i<800;i++){tc.fillStyle=['#67943d','#82b657','#91c567'][i%3];tc.fillRect(Math.random()*512,Math.random()*512,3+Math.random()*5,3+Math.random()*5)}const tex=new THREE.CanvasTexture(texCanvas);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(20,20);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({map:tex,roughness:.9}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

function box(x,y,z,w,h,d,c,rot=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,roughness:.75}));m.position.set(x,y,z);m.rotation.y=rot;m.castShadow=m.receiveShadow=true;scene.add(m);return m}
// island landmarks
box(0,.8,0,28,1.6,24,0x9b7b58);box(0,1.65,0,27,1,23,0x70a84a);
for(let i=0;i<18;i++){const x=(Math.random()-.5)*80,z=(Math.random()-.5)*80;if(Math.abs(x)<12&&Math.abs(z)<12)continue;const h=3+Math.random()*5;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.35,.55,h),new THREE.MeshStandardMaterial({color:0x72512e}));trunk.position.set(x,h/2,z);trunk.castShadow=true;scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(1.8,8,6),new THREE.MeshStandardMaterial({color:0x3d8c3d}));crown.position.set(x,h+1,z);crown.castShadow=true;scene.add(crown)}
// houses
[[-18,-15],[18,-10],[-12,19],[22,19]].forEach((p,i)=>{box(p[0],1.8,p[1],8,3.6,7,i%2?0xe0c28a:0xd69a72);const roof=new THREE.Mesh(new THREE.CylinderGeometry(5.8,5.8,8,3),new THREE.MeshStandardMaterial({color:i%2?0x8e4b3a:0x4d6d96}));roof.rotation.z=Math.PI/2;roof.rotation.y=Math.PI/6;roof.position.set(p[0],4.3,p[1]);roof.scale.set(.9,.7,.9);roof.castShadow=true;scene.add(roof)});
// rocks
for(let i=0;i<35;i++){const r=.4+Math.random()*1.4;const x=(Math.random()-.5)*82,z=(Math.random()-.5)*82;const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),new THREE.MeshStandardMaterial({color:0x77766f,roughness:.95}));rock.position.set(x,r*.7,z);rock.scale.y=.7;rock.castShadow=true;scene.add(rock)}

// player
const player=new THREE.Group();const body=new THREE.Mesh(new THREE.CapsuleGeometry(.55,1.25,4,8),new THREE.MeshStandardMaterial({color:0xf0aa28}));body.position.y=1.5;body.castShadow=true;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.48,12,8),new THREE.MeshStandardMaterial({color:0x9d6543}));head.position.y=2.85;head.castShadow=true;player.add(head);const gun=new THREE.Mesh(new THREE.BoxGeometry(.18,.18,1.5),new THREE.MeshStandardMaterial({color:0x20242b,metalness:.5}));gun.position.set(.55,1.65,.7);gun.castShadow=true;player.add(gun);player.position.set(0,0,8);scene.add(player);

const enemies=[];function spawnEnemy(i){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CapsuleGeometry(.5,1.2,4,8),new THREE.MeshStandardMaterial({color:i%2?0x6a4ab1:0xbd3d46}));b.position.y=1.45;b.castShadow=true;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.45,10,7),new THREE.MeshStandardMaterial({color:0x9d6543}));h.position.y=2.75;g.add(h);let a=i*1.7,r=18+(i%4)*8;g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.userData={hp:3,alive:true,fire:Math.random()*2};scene.add(g);enemies.push(g)}for(let i=0;i<8;i++)spawnEnemy(i);

let started=false,gameOver=false,health=100,ammo=30,kills=0,jumpVel=0,keys={};let yaw=0,pitch=.15;camera.position.set(0,5,14);camera.lookAt(player.position);
function spawnBullet(){if(!started||gameOver||ammo<=0)return;ammo--;document.query('#ammo').textContent=ammo;const dir=new THREE.Vector3(Math.sin(yaw),-.12,Math.cos(yaw)).normalize();const b=new THREE.Mesh(new THREE.SphereGeometry(.09,6,6),new THREE.MeshBasicMaterial({color:0xffe14b}));b.position.copy(player.position).add(new THREE.Vector3(0,1.7,0)).add(dir.clone().multiplyScalar(.9));b.userData={dir,life:1.4};scene.add(b);bullets.push(b)}
const bullets=[];

function shoot(){spawnBullet();document.query('#shoot').classList.add('kick');setTimeout(()=>document.query('#shoot').classList.remove('kick'),80)}
app.querySelector('#shoot').addEventListener('pointerdown',e=>{e.preventDefault();shoot();e.currentTarget.setPointerCapture(e.pointerId)});
app.querySelector('#reload').addEventListener('pointerdown',()=>{ammo=30;document.query('#ammo').textContent=ammo});
app.querySelector('#build').addEventListener('pointerdown',()=>{box(player.position.x,1.25,player.position.z-2,4,.18,.18,0x9a6940);box(player.position.x-1.8,2.0,player.position.z-2,.18,1.5,.18,0x9a6940);box(player.position.x+1.8,2.0,player.position.z-2,.18,1.5,.18,0x9a6940)});
app.querySelector('#jump').addEventListener('pointerdown',()=>{if(player.position.y<=.01)jumpVel=7.2});

let joyX=0,joyY=0,joyId=null;const joy=document.query('#joystick'),stick=document.query('#stick');joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(e.pointerId)});joy.addEventListener('pointermove',e=>{if(e.pointerId!==joyId)return;const r=joy.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.min(38,Math.hypot(dx,dy)),a=Math.atan2(dy,dx);joyX=Math.cos(a)*d/38;joyY=Math.sin(a)*d/38;stick.style.transform=`translate(${joyX*38}px,${joyY*38}px)`});joy.addEventListener('pointerup',()=>{joyX=joyY=0;stick.style.transform='';joyId=null});
let lookId=null,lastLX=0,lastLY=0;canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){lookId=e.pointerId;lastLX=e.clientX;lastLY=e.clientY}});canvas.addEventListener('pointermove',e=>{if(e.pointerId===lookId){yaw-=(e.clientX-lastLX)*.005;pitch=Math.max(-.25,Math.min(.55,pitch+(e.clientY-lastLY)*.003));lastLX=e.clientX;lastLY=e.clientY}});canvas.addEventListener('pointerup',()=>lookId=null);
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='Space')jumpVel=7.2;if(e.code==='KeyR'){ammo=30;document.query('#ammo').textContent=ammo}});addEventListener('keyup',e=>keys[e.code]=false);

app.query('#play').addEventListener('click',()=>{started=true;app.query('#start').classList.add('hide')});app.query('#again').addEventListener('click',()=>location.reload());

const clock=new THREE.Clock();let stormTimer=0;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.033);if(started&&!gameOver){let mx=(joyX+(keys.KeyD?1:0)-(keys.KeyA?1:0));let mz=(joyY+(keys.KeyS?1:0)-(keys.KeyW?1:0));if(mx||mz){const len=Math.hypot(mx,mz);mx/=len;mz/=len;const speed=7*dt;player.position.x+= (mx*Math.cos(yaw)-mz*Math.sin(yaw))*speed;player.position.z+= (mx*Math.sin(yaw)+mz*Math.cos(yaw))*speed;player.position.x=THREE.MathUtils.clamp(player.position.x,-46,46);player.position.z=THREE.MathUtils.clamp(player.position.z,-46,46);player.rotation.y=yaw}jumpVel-=18*dt;player.position.y+=jumpVel*dt;if(player.position.y<0){player.position.y=0;jumpVel=0}
 for(const b of bullets){b.position.addScaledVector(b.userData.dir,25*dt);b.userData.life-=dt;if(b.userData.life<0){scene.remove(b);b.dead=true}else{for(const en of enemies){if(en.userData.alive&&b.position.distanceTo(en.position.clone().add(new THREE.Vector3(0,1.5,0)))<1){en.userData.hp--;scene.remove(b);b.dead=true;if(en.userData.hp<=0){en.userData.alive=false;scene.remove(en);kills++;app.query('#kills').textContent=kills;if(kills>=8)end(true)}break}}}}for(let i=bullets.length-1;i>=0;i--)if(bullets[i].dead)bullets.splice(i,1);
 enemies.forEach((en,i)=>{if(!en.userData.alive)return;const d=player.position.clone().sub(en.position);d.y=0;if(d.length()>8)d.normalize().multiplyScalar(dt*1.7),en.position.add(d);en.lookAt(player.position.x,1.5,player.position.z);en.userData.fire-=dt;if(en.userData.fire<0&&en.position.distanceTo(player.position)<22){health-=4;app.query('#hp').textContent=Math.max(0,health);document.query('#hit').classList.add('show');setTimeout(()=>document.query('#hit').classList.remove('show'),100);en.userData.fire=1.5;if(health<=0)end(false)}});stormTimer+=dt;const storm=Math.min(1,stormTimer/75);document.query('#storm').style.boxShadow=`inset 0 0 ${40+storm*100}px ${10+storm*50}px rgba(40,30,130,.${6+Math.floor(storm*3)})`;}
 const target=player.position.clone();const dist=8.5;camera.position.set(target.x-Math.sin(yaw)*dist,target.y+5.5,target.z-Math.cos(yaw)*dist);camera.lookAt(target.x,target.y+1.8+pitch*3,target.z);
 renderer.render(scene,camera)}animate();
function end(win){gameOver=true;document.query('#overTitle').textContent=win?'فوز رائع!':'تم القضاء عليك';document.query('#overText').textContent=win?'أنت بطل الجزيرة':'عد وحاول مجددًا';document.query('#over').classList.add('show')}
