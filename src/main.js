import './style.css';
import * as THREE from 'three';
import { ARButton } from 'three/addons/webxr/ARButton.js';

const status = document.querySelector('#status');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.xr.enabled = true;
renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.01, 50);
camera.position.set(0, 1.6, 3);
scene.add(new THREE.HemisphereLight(0xffffff, 0x586078, 2.2));
const key = new THREE.DirectionalLight(0xffffff, 2.4);
key.position.set(1, 3, 2); scene.add(key);

const avatar = new THREE.Group();
scene.add(avatar);
const skin = new THREE.MeshStandardMaterial({color:0xe7b99f, roughness:.72});
const dark = new THREE.MeshStandardMaterial({color:0x171b28, roughness:.5});
const white = new THREE.MeshStandardMaterial({color:0xe9edf5, roughness:.45});
const blue = new THREE.MeshStandardMaterial({color:0x42cfff, emissive:0x087ba8, emissiveIntensity:.55});
const hair = new THREE.MeshStandardMaterial({color:0x17121a, roughness:.8});
function ball(parent, x,y,z, sx,sy,sz, mat) {
 const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),mat);
 m.position.set(x,y,z); m.scale.set(sx,sy,sz); parent.add(m); return m;
}
function limb(parent,a,b,r1,r2,mat) {
 const v1=new THREE.Vector3(...a), v2=new THREE.Vector3(...b), d=v2.clone().sub(v1);
 const m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,d.length(),16),mat);
 m.position.copy(v1.add(v2).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); parent.add(m); return m;
}
// stylized full-body female-presenting assistant, standing at human scale
ball(avatar,0,1.54,0,.17,.22,.15,skin); // head
ball(avatar,0,1.69,-.005,.18,.17,.16,hair);
ball(avatar,-.115,1.55,.015,.055,.19,.14,hair);
ball(avatar,.115,1.55,.015,.055,.19,.14,hair);
ball(avatar,-.062,1.57,.137,.018,.012,.008,dark);
ball(avatar,.062,1.57,.137,.018,.012,.008,dark);
ball(avatar,0,1.515,.15,.012,.025,.008,skin);
ball(avatar,0,1.47,.143,.035,.009,.009,dark);
limb(avatar,[0,1.34,0],[0,1.02,0],.12,.16,white); // torso
ball(avatar,0,1.02,0,.17,.10,.12,dark); // hips
// jacket panels and glowing trim
limb(avatar,[-.12,1.31,.015],[-.12,1.05,.015],.012,.012,blue);
limb(avatar,[.12,1.31,.015],[.12,1.05,.015],.012,.012,blue);
limb(avatar,[-.19,1.34,0],[-.28,1.08,0],.065,.045,white);
limb(avatar,[.19,1.34,0],[.28,1.08,0],.065,.045,white);
ball(avatar,-.28,1.06,0,.05,.06,.05,skin); ball(avatar,.28,1.06,0,.05,.06,.05,skin);
// legs, boots
limb(avatar,[-.09,.98,0],[-.10,.48,0],.075,.055,dark);
limb(avatar,[.09,.98,0],[.10,.48,0],.075,.055,dark);
limb(avatar,[-.10,.48,0],[-.10,.10,.02],.052,.04,white);
limb(avatar,[.10,.48,0],[.10,.10,.02],.052,.04,white);
ball(avatar,-.10,.08,.07,.07,.06,.13,dark); ball(avatar,.10,.08,.07,.07,.06,.13,dark);
// neck
limb(avatar,[0,1.34,0],[0,1.40,0],.045,.045,skin);
avatar.position.set(0,0,-1.5);
avatar.scale.setScalar(1);
const floorRing = new THREE.Mesh(new THREE.TorusGeometry(.38,.008,8,64),blue);
floorRing.rotation.x=Math.PI/2; floorRing.position.y=.015; avatar.add(floorRing);

let speaking=false, recognition=null;
function say(text){
 if (!('speechSynthesis' in window)) { status.textContent=text; return; }
 speechSynthesis.cancel();
 const u=new SpeechSynthesisUtterance(text); u.lang='id-ID'; u.rate=1; u.pitch=1.08;
 const voices=speechSynthesis.getVoices();
 const idVoice=voices.find(v=>v.lang.toLowerCase().startsWith('id'));
 if(idVoice) u.voice=idVoice;
 u.onstart=()=>{speaking=true;status.textContent='Nariku: '+text;};
 u.onend=()=>{speaking=false;};
 speechSynthesis.speak(u);
}
function listen(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){status.textContent='Pengenalan suara belum didukung browser ini. Coba Chrome/Meta Quest Browser.';return;}
 recognition=new SR(); recognition.lang='id-ID'; recognition.interimResults=false;
 recognition.onstart=()=>status.textContent='Mendengarkan… silakan bicara.';
 recognition.onerror=e=>status.textContent='Mikrofon: '+e.error+'. Periksa izin mikrofon.';
 recognition.onresult=e=>{
  const heard=e.results[0][0].transcript;
  status.textContent='Kamu: '+heard;
  const lower=heard.toLowerCase();
  let reply='Senang ngobrol denganmu. Untuk saat ini aku masih versi demo.';
  if(lower.includes('nama')) reply='Namaku Nariku, asisten virtualmu.';
  else if(lower.includes('halo')||lower.includes('hai')) reply='Halo! Senang bertemu denganmu.';
  else if(lower.includes('apa kabar')) reply='Aku baik, terima kasih. Bagaimana kabarmu?';
  else if(lower.includes('terima kasih')) reply='Sama-sama. Ada yang bisa kubantu?';
  say(reply);
 };
 recognition.start();
}
document.querySelector('#talk').addEventListener('click',listen);
document.querySelector('#stop').addEventListener('click',()=>{recognition?.stop();speechSynthesis.cancel();speaking=false;status.textContent='Dihentikan.';});
const arButton=ARButton.createButton(renderer,{optionalFeatures:['local-floor','bounded-floor']});
arButton.id='three-ar-button'; document.body.appendChild(arButton);
document.querySelector('#start-ar').addEventListener('click',()=>arButton.click());

let t=0;
renderer.setAnimationLoop(()=>{
 t+=.016;
 avatar.position.y=.015+Math.sin(t*1.4)*.008;
 avatar.rotation.y=Math.sin(t*.45)*.07;
 // gentle idle sway
 avatar.children.forEach((o)=>{ if(o.isMesh && o.geometry.type==='SphereGeometry' && o.material===skin) o.scale.x=o.scale.x; });
 renderer.render(scene,camera);
});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
