import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';

/* =========================================================================
   SYNTHESIZED AUDIO ENGINE (Web Audio API - Zero External Dependencies)
   ========================================================================= */
class SoundEngine {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }
  playFootstep() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(60 + Math.random() * 20, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }
  playKill() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    // Dramatic slash
    const bufferSize = this.ctx.sampleRate * 0.3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + 0.3);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);

    // Deep dramatic strike tone
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.4);
    oscGain.gain.setValueAtTime(0.6, now);
    oscGain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.4);
  }
  playEmergency() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.linearRampToValueAtTime(880, now + 0.25);
    osc.frequency.linearRampToValueAtTime(440, now + 0.5);
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.linearRampToValueAtTime(0.35, now + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  }
  playTaskDone() {
    if (!this.ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const t = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  }
  playVent() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.3);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  }
}
const audio = new SoundEngine();

/* =========================================================================
   PROCEDURAL PBR CANVAS TEXTURE GENERATOR
   ========================================================================= */
function generateMetalFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  // Base sci-fi steel tile color
  ctx.fillStyle = '#1c2430';
  ctx.fillRect(0, 0, 512, 512);

  // Diamond tread / grating pattern
  ctx.strokeStyle = '#2d3b4d';
  ctx.lineWidth = 3;
  const step = 32;
  for (let x = 0; x <= 512; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Rivets and plate edges
  ctx.strokeStyle = '#0e141c';
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, 512, 512);
  ctx.strokeRect(256, 0, 256, 512);
  ctx.strokeRect(0, 256, 512, 256);

  // Metallic noise specks
  for (let i = 0; i < 4000; i++) {
    const nx = Math.random() * 512;
    const ny = Math.random() * 512;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.1)';
    ctx.fillRect(nx, ny, 2, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(16, 16);
  return texture;
}

function generateWallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#222d3d';
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal panelling
  ctx.fillStyle = '#171e29';
  ctx.fillRect(0, 480, 512, 32);
  ctx.fillRect(0, 0, 512, 24);

  ctx.strokeStyle = '#37475f';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 40, 472, 420);

  // Warning stripes hazard line
  ctx.fillStyle = '#ffd000';
  for (let x = 30; x < 470; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 430);
    ctx.lineTo(x + 15, 450);
    ctx.lineTo(x + 5, 450);
    ctx.lineTo(x - 10, 430);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function generateVentTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#141821';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#414e66';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 236);

  // Slits
  ctx.fillStyle = '#05070a';
  for (let y = 35; y < 220; y += 18) {
    ctx.fillRect(30, y, 196, 9);
  }

  return new THREE.CanvasTexture(canvas);
}

/* =========================================================================
   GAME STATE & CONSTANTS
   ========================================================================= */
const CREW_COLORS = [
  { name: 'Red', hex: 0xc71111, css: '#c71111' },
  { name: 'Blue', hex: 0x132ed1, css: '#132ed1' },
  { name: 'Green', hex: 0x117f2d, css: '#117f2d' },
  { name: 'Pink', hex: 0xed54ba, css: '#ed54ba' },
  { name: 'Orange', hex: 0xf07d0d, css: '#f07d0d' },
  { name: 'Yellow', hex: 0xf5f557, css: '#f5f557' },
  { name: 'Cyan', hex: 0x38fedc, css: '#38fedc' },
  { name: 'Purple', hex: 0x6b2fbb, css: '#6b2fbb' }
];

const ROOM_BOUNDS = [
  { name: 'Cafeteria', minX: -18, maxX: 18, minZ: -18, maxZ: 18 },
  { name: 'MedBay', minX: -36, maxX: -20, minZ: -14, maxZ: 2 },
  { name: 'Electrical', minX: -36, maxX: -20, minZ: 6, maxZ: 24 },
  { name: 'Reactor', minX: -46, maxX: -38, minZ: -10, maxZ: 10 },
  { name: 'Admin', minX: 6, maxX: 26, minZ: 22, maxZ: 38 },
  { name: 'Storage', minX: -14, maxX: 14, minZ: 20, maxZ: 38 },
  { name: 'Navigation', minX: 24, maxX: 42, minZ: -10, maxZ: 10 }
];

const VENTS = [
  { id: 'v1', x: -14, z: -14, group: 1 },
  { id: 'v2', x: -28, z: -8, group: 1 }, // Medbay
  { id: 'v3', x: -28, z: 12, group: 1 }, // Electrical
  { id: 'v4', x: 12, z: -14, group: 2 },
  { id: 'v5', x: 30, z: -4, group: 2 }   // Navigation
];

const TASKS = [
  { id: 'wires', title: 'Fix Wiring', room: 'Electrical', x: -26, z: 16, done: false, modalId: 'modal-wires' },
  { id: 'manifold', title: 'Unlock Manifolds', room: 'Reactor', x: -42, z: 0, done: false, modalId: 'modal-manifold' },
  { id: 'scan', title: 'Bio-Scanner', room: 'MedBay', x: -28, z: -6, done: false, modalId: 'modal-scan' },
  { id: 'data', title: 'Upload Ship Data', room: 'Admin', x: 16, z: 28, done: false, modalId: null }
];

let scene, camera, renderer, clock;
let players = [];
let deadBodies = [];
let activePlayer;
let playerRole = 'CREWMATE'; // 'CREWMATE' or 'IMPOSTOR'
let playerColorHex = CREW_COLORS[0].hex;
let inputDir = new THREE.Vector3();
let keys = {};
let emergencyAlarm = false;
let killCooldown = 0;
let isVented = false;
let totalTasksDone = 0;
let meetingActive = false;

/* =========================================================================
   3D BUILDERS: CREWMATE, SHIP ARCHITECTURE & PROPS
   ========================================================================= */
function createCrewmateMesh(colorHex) {
  const group = new THREE.Group();

  const suitMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.35,
    metalness: 0.15
  });

  // Body (Capsule)
  const bodyGeo = new THREE.CapsuleGeometry(1.2, 1.8, 16, 24);
  const body = new THREE.Mesh(bodyGeo, suitMat);
  body.position.y = 2.1;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Visor Glass
  const visorGeo = new THREE.SphereGeometry(0.72, 24, 16);
  visorGeo.scale(1.2, 0.75, 0.7);
  const visorMat = new THREE.MeshPhysicalMaterial({
    color: 0x86e3f2,
    metalness: 0.2,
    roughness: 0.1,
    transmission: 0.3,
    reflectivity: 0.9,
    clearcoat: 1.0
  });
  const visor = new THREE.Mesh(visorGeo, visorMat);
  visor.position.set(0, 2.4, 0.95);
  visor.castShadow = true;
  group.add(visor);

  // Backpack Tank
  const packGeo = new THREE.BoxGeometry(1.4, 1.8, 0.8);
  const packMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.4,
    metalness: 0.1
  });
  const pack = new THREE.Mesh(packGeo, packMat);
  pack.position.set(0, 2.1, -1.05);
  pack.castShadow = true;
  group.add(pack);

  // Legs
  const legGeo = new THREE.CylinderGeometry(0.42, 0.42, 1.1, 16);
  const leftLeg = new THREE.Mesh(legGeo, suitMat);
  leftLeg.position.set(-0.6, 0.55, 0);
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, suitMat);
  rightLeg.position.set(0.6, 0.55, 0);
  rightLeg.castShadow = true;
  group.add(rightLeg);

  group.userData = {
    leftLeg,
    rightLeg,
    suitMat,
    walkCycle: 0
  };

  return group;
}

function createDeadBodyMesh(colorHex) {
  const group = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.4 });

  // Lower torso lying flat
  const baseGeo = new THREE.CylinderGeometry(1.2, 1.2, 1.1, 20);
  const base = new THREE.Mesh(baseGeo, suitMat);
  base.rotation.x = Math.PI / 2;
  base.position.y = 0.6;
  base.castShadow = true;
  group.add(base);

  // Sticking bone
  const boneGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.2, 12);
  const boneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
  const bone = new THREE.Mesh(boneGeo, boneMat);
  bone.position.set(0, 1.2, 0);
  bone.castShadow = true;
  group.add(bone);

  // Bone joint head
  const headGeo = new THREE.SphereGeometry(0.24, 12, 12);
  const head1 = new THREE.Mesh(headGeo, boneMat);
  head1.position.set(-0.14, 1.8, 0);
  const head2 = new THREE.Mesh(headGeo, boneMat);
  head2.position.set(0.14, 1.8, 0);
  group.add(head1);
  group.add(head2);

  return group;
}

/* =========================================================================
   ENVIRONMENT SETUP: SHADOWS, PBR MATERIALS, LIGHTS & MAP
   ========================================================================= */
let floorTexture, wallTexture, ventTexture;
let emergencyLight;

function buildMap() {
  floorTexture = generateMetalFloorTexture();
  wallTexture = generateWallTexture();
  ventTexture = generateVentTexture();

  // Main continuous floor
  const floorGeo = new THREE.PlaneGeometry(120, 120);
  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTexture,
    roughness: 0.4,
    metalness: 0.6
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Ceiling with starry space window vents
  const ceilGeo = new THREE.PlaneGeometry(120, 120);
  const ceilMat = new THREE.MeshStandardMaterial({ color: 0x090f18, roughness: 0.9 });
  const ceil = new THREE.Mesh(ceilGeo, ceilMat);
  ceil.rotation.x = Math.PI / 2;
  ceil.position.y = 7;
  scene.add(ceil);

  // Outer boundary walls & corridors
  buildWall(-52, 0, 1, 100, 7); // West Wall
  buildWall(52, 0, 1, 100, 7);  // East Wall
  buildWall(0, -52, 104, 1, 7); // North Wall
  buildWall(0, 52, 104, 1, 7);  // South Wall

  // Interior room partition walls
  buildWall(-19, -9, 1, 18, 7);
  buildWall(-19, 15, 1, 18, 7);
  buildWall(19, 0, 1, 38, 7);
  buildWall(0, 19, 38, 1, 7);
  buildWall(0, -19, 38, 1, 7);

  // Cafeteria Central Emergency Button Table
  const tableGeo = new THREE.CylinderGeometry(3.6, 4.0, 1.4, 32);
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x223247, metalness: 0.7, roughness: 0.2 });
  const table = new THREE.Mesh(tableGeo, tableMat);
  table.position.set(0, 0.7, 0);
  table.receiveShadow = true;
  table.castShadow = true;
  scene.add(table);

  // Red Emergency Button in center
  const btnCaseGeo = new THREE.CylinderGeometry(1.2, 1.3, 0.4, 24);
  const btnCaseMat = new THREE.MeshStandardMaterial({ color: 0xf5f557, metalness: 0.3 });
  const btnCase = new THREE.Mesh(btnCaseGeo, btnCaseMat);
  btnCase.position.set(0, 1.5, 0);
  scene.add(btnCase);

  const redBtnGeo = new THREE.CylinderGeometry(0.8, 0.8, 0.3, 24);
  const redBtnMat = new THREE.MeshStandardMaterial({ color: 0xff1e40, roughness: 0.2, emissive: 0x440011 });
  const redBtn = new THREE.Mesh(redBtnGeo, redBtnMat);
  redBtn.position.set(0, 1.7, 0);
  scene.add(redBtn);

  // Task Stations in 3D Space
  TASKS.forEach(t => {
    const station = new THREE.Group();
    const baseGeo = new THREE.BoxGeometry(2, 3, 1.2);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1b283d, metalness: 0.5 });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 1.5;
    baseMesh.castShadow = true;
    station.add(baseMesh);

    const screenGeo = new THREE.PlaneGeometry(1.6, 1.2);
    const screenMat = new THREE.MeshBasicMaterial({ color: 0x00eaff });
    const screen = new THREE.Mesh(screenGeo, screenMat);
    screen.position.set(0, 2, 0.61);
    station.add(screen);

    // Station yellow outline floor marker
    const ringGeo = new THREE.RingGeometry(1.8, 2.1, 32);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd000, side: THREE.DoubleSide, opacity: 0.6, transparent: true });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.05;
    station.add(ring);

    station.position.set(t.x, 0, t.z);
    scene.add(station);
  });

  // Vents in 3D Space
  VENTS.forEach(v => {
    const ventMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshStandardMaterial({ map: ventTexture, roughness: 0.5, metalness: 0.7 })
    );
    ventMesh.rotation.x = -Math.PI / 2;
    ventMesh.position.set(v.x, 0.04, v.z);
    ventMesh.receiveShadow = true;
    scene.add(ventMesh);
  });
}

function buildWall(x, z, width, depth, height) {
  const geo = new THREE.BoxGeometry(width, height, depth);
  const mat = new THREE.MeshStandardMaterial({
    map: wallTexture,
    roughness: 0.5,
    metalness: 0.3
  });
  const wall = new THREE.Mesh(geo, mat);
  wall.position.set(x, height / 2, z);
  wall.castShadow = true;
  wall.receiveShadow = true;
  scene.add(wall);
}

/* =========================================================================
   BOT AI CONTROLLER (SIMULATED MULTIPLAYER CREWMATES)
   ========================================================================= */
class BotPlayer {
  constructor(name, colorHex, isImpostor = false) {
    this.name = name;
    this.colorHex = colorHex;
    this.isImpostor = isImpostor;
    this.isAlive = true;
    this.mesh = createCrewmateMesh(colorHex);
    this.mesh.position.set(
      (Math.random() - 0.5) * 25,
      0,
      (Math.random() - 0.5) * 25
    );
    scene.add(this.mesh);

    this.target = new THREE.Vector3();
    this.pickNewTarget();
    this.speed = 4.2 + Math.random() * 1.5;
    this.taskTimer = 0;
    this.killCooldown = 15;
  }

  pickNewTarget() {
    const r = ROOM_BOUNDS[Math.floor(Math.random() * ROOM_BOUNDS.length)];
    this.target.set(
      r.minX + Math.random() * (r.maxX - r.minX),
      0,
      r.minZ + Math.random() * (r.maxZ - r.minZ)
    );
  }

  update(dt) {
    if (!this.isAlive || meetingActive) return;

    if (this.killCooldown > 0) this.killCooldown -= dt;

    // If Impostor AI, look for lonely crewmate to eliminate
    if (this.isImpostor && this.killCooldown <= 0) {
      const victim = players.find(p => p !== this && p.isAlive && !p.isImpostor && p.mesh.position.distanceTo(this.mesh.position) < 3.0);
      if (victim) {
        victim.die();
        this.killCooldown = 22;
        this.pickNewTarget();
        return;
      }
    }

    // Check if sees a dead body
    deadBodies.forEach(body => {
      if (this.mesh.position.distanceTo(body.position) < 5.0 && !meetingActive) {
        triggerEmergencyMeeting(`${this.name} discovered a dead body in ${getRoomName(body.position.x, body.position.z)}!`);
      }
    });

    // Movement toward target
    const dir = new THREE.Vector3().subVectors(this.target, this.mesh.position);
    dir.y = 0;
    const dist = dir.length();

    if (dist > 0.4) {
      dir.normalize();
      this.mesh.position.addScaledVector(dir, this.speed * dt);
      // Turn mesh
      this.mesh.rotation.y = Math.atan2(dir.x, dir.z);
      // Walk animation legs
      this.mesh.userData.walkCycle += dt * 14;
      this.mesh.userData.leftLeg.rotation.x = Math.sin(this.mesh.userData.walkCycle) * 0.6;
      this.mesh.userData.rightLeg.rotation.x = -Math.sin(this.mesh.userData.walkCycle) * 0.6;
    } else {
      // Arrived at room
      this.taskTimer += dt;
      if (this.taskTimer > 3.5) {
        this.taskTimer = 0;
        this.pickNewTarget();
      }
    }
  }

  die() {
    if (!this.isAlive) return;
    this.isAlive = false;
    this.mesh.visible = false;
    spawnDeadBody(this.mesh.position.clone(), this.colorHex, this.name);
    audio.playKill();
    updateAliveCountUI();
  }
}

function spawnDeadBody(pos, colorHex, victimName) {
  const body = createDeadBodyMesh(colorHex);
  body.position.copy(pos);
  body.userData = { victimName, colorHex };
  scene.add(body);
  deadBodies.push(body);
}

function getRoomName(x, z) {
  for (let r of ROOM_BOUNDS) {
    if (x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ) {
      return r.name;
    }
  }
  return 'Corridor';
}

/* =========================================================================
   LOCAL PLAYER CONTROLLER & CAMERA
   ========================================================================= */
class LocalPlayer {
  constructor(colorHex, role) {
    this.name = 'You';
    this.colorHex = colorHex;
    this.isImpostor = (role === 'IMPOSTOR');
    this.isAlive = true;
    this.mesh = createCrewmateMesh(colorHex);
    this.mesh.position.set(0, 0, 4);
    scene.add(this.mesh);
    this.speed = 9.0;
    this.stepTimer = 0;
  }

  update(dt) {
    if (!this.isAlive || meetingActive || isVented) return;

    const move = new THREE.Vector3();
    if (keys['KeyW'] || keys['ArrowUp']) move.z -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) move.z += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) move.x -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) move.x += 1;

    if (move.lengthSq() > 0) {
      move.normalize();
      const nextPos = this.mesh.position.clone().addScaledVector(move, this.speed * dt);

      // Simple map boundaries clamp
      nextPos.x = Math.max(-50, Math.min(50, nextPos.x));
      nextPos.z = Math.max(-50, Math.min(50, nextPos.z));

      this.mesh.position.copy(nextPos);
      this.mesh.rotation.y = Math.atan2(move.x, move.z);

      // Legs movement & Sound
      this.mesh.userData.walkCycle += dt * 16;
      this.mesh.userData.leftLeg.rotation.x = Math.sin(this.mesh.userData.walkCycle) * 0.7;
      this.mesh.userData.rightLeg.rotation.x = -Math.sin(this.mesh.userData.walkCycle) * 0.7;

      this.stepTimer += dt;
      if (this.stepTimer > 0.28) {
        audio.playFootstep();
        this.stepTimer = 0;
      }
    } else {
      this.mesh.userData.leftLeg.rotation.x = 0;
      this.mesh.userData.rightLeg.rotation.x = 0;
    }

    // Check Room Name HUD
    const locEl = document.getElementById('location-name');
    if (locEl) locEl.textContent = getRoomName(this.mesh.position.x, this.mesh.position.z);
  }

  die() {
    if (!this.isAlive) return;
    this.isAlive = false;
    this.mesh.visible = false;
    spawnDeadBody(this.mesh.position.clone(), this.colorHex, 'You');
    audio.playKill();
    updateAliveCountUI();
  }
}

/* =========================================================================
   INTERACTION SYSTEM (USE, REPORT, KILL, VENT, SABOTAGE)
   ========================================================================= */
function checkInteractions() {
  if (!activePlayer || !activePlayer.isAlive || meetingActive) return;

  const playerPos = activePlayer.mesh.position;
  const btnUse = document.getElementById('btn-use');
  const btnReport = document.getElementById('btn-report');
  const btnKill = document.getElementById('btn-kill');
  const btnVent = document.getElementById('btn-vent');

  // 1. Check Task proximity
  let nearTask = null;
  for (let t of TASKS) {
    if (!t.done && Math.hypot(playerPos.x - t.x, playerPos.z - t.z) < 3.2) {
      nearTask = t;
      break;
    }
  }
  if (nearTask) {
    btnUse.classList.remove('disabled');
    btnUse.onclick = () => openTask(nearTask);
  } else {
    btnUse.classList.add('disabled');
  }

  // 2. Check Dead Body proximity
  let nearBody = null;
  for (let b of deadBodies) {
    if (playerPos.distanceTo(b.position) < 4.0) {
      nearBody = b;
      break;
    }
  }
  if (nearBody) {
    btnReport.classList.remove('disabled');
    btnReport.onclick = () => triggerEmergencyMeeting(`Dead body reported by ${activePlayer.name}!`);
  } else {
    btnReport.classList.add('disabled');
  }

  // 3. Impostor specific controls
  if (activePlayer.isImpostor) {
    btnKill.classList.remove('hidden');
    btnVent.classList.remove('hidden');

    // Kill proximity
    let killTarget = null;
    if (killCooldown <= 0) {
      for (let p of players) {
        if (p !== activePlayer && p.isAlive && !p.isImpostor && playerPos.distanceTo(p.mesh.position) < 3.0) {
          killTarget = p;
          break;
        }
      }
    }

    if (killTarget && killCooldown <= 0) {
      btnKill.classList.remove('disabled');
      btnKill.onclick = () => {
        killTarget.die();
        killCooldown = 25;
        triggerCameraShake();
        audio.playKill();
        checkWinCondition();
      };
    } else {
      btnKill.classList.add('disabled');
    }

    // Vent proximity
    let nearVent = null;
    for (let v of VENTS) {
      if (Math.hypot(playerPos.x - v.x, playerPos.z - v.z) < 2.8) {
        nearVent = v;
        break;
      }
    }
    if (nearVent) {
      btnVent.classList.remove('disabled');
      btnVent.onclick = () => toggleVent(nearVent);
    } else {
      btnVent.classList.add('disabled');
    }
  }
}

function toggleVent(vent) {
  audio.playVent();
  if (!isVented) {
    isVented = true;
    activePlayer.mesh.visible = false;
    document.getElementById('btn-vent').querySelector('.txt').textContent = 'EXIT';
  } else {
    // Hop to the other vent in same group
    const otherVent = VENTS.find(v => v.group === vent.group && v !== vent) || vent;
    activePlayer.mesh.position.set(otherVent.x, 0, otherVent.z);
    activePlayer.mesh.visible = true;
    isVented = false;
    document.getElementById('btn-vent').querySelector('.txt').textContent = 'VENT';
  }
}

/* =========================================================================
   TASK MINI-GAMES
   ========================================================================= */
function openTask(task) {
  if (task.modalId) {
    const modalContainer = document.getElementById('task-modal-container');
    modalContainer.classList.remove('hidden');

    document.querySelectorAll('.modal-window').forEach(w => w.classList.add('hidden'));
    const curWindow = document.getElementById(task.modalId);
    if (curWindow) curWindow.classList.remove('hidden');

    if (task.id === 'wires') setupWiringTask(task);
    if (task.id === 'manifold') setupManifoldTask(task);
    if (task.id === 'scan') setupScanTask(task);
  } else {
    // Instant log upload task
    completeTask(task);
  }
}

function completeTask(task) {
  task.done = true;
  audio.playTaskDone();
  const el = document.getElementById(`task-${task.id}`);
  if (el) el.classList.add('done');

  document.getElementById('task-modal-container').classList.add('hidden');

  totalTasksDone++;
  const pct = Math.min(100, Math.round((totalTasksDone / TASKS.length) * 100));
  const fill = document.getElementById('task-progress-fill');
  if (fill) fill.style.width = `${pct}%`;

  checkWinCondition();
}

// Wiring Task Logic
function setupWiringTask(task) {
  const leftContainer = document.getElementById('wire-left-pegs');
  const rightContainer = document.getElementById('wire-right-pegs');
  const svg = document.getElementById('wire-svg');
  leftContainer.innerHTML = '';
  rightContainer.innerHTML = '';
  svg.innerHTML = '';

  const wireColors = ['#ff2a2a', '#0099ff', '#ffd700', '#ff00d4'];
  const shuffledRight = [...wireColors].sort(() => Math.random() - 0.5);

  let selectedLeftPeg = null;
  let connectedCount = 0;

  wireColors.forEach(color => {
    const peg = document.createElement('div');
    peg.className = 'wire-peg';
    peg.style.backgroundColor = color;
    peg.dataset.color = color;
    peg.onclick = () => {
      selectedLeftPeg = peg;
    };
    leftContainer.appendChild(peg);
  });

  shuffledRight.forEach(color => {
    const peg = document.createElement('div');
    peg.className = 'wire-peg';
    peg.style.backgroundColor = color;
    peg.dataset.color = color;
    peg.onclick = () => {
      if (selectedLeftPeg && selectedLeftPeg.dataset.color === color) {
        // Draw connection line
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', '35');
        line.setAttribute('y1', selectedLeftPeg.offsetTop + 16);
        line.setAttribute('x2', svg.clientWidth - 35);
        line.setAttribute('y2', peg.offsetTop + 16);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '8');
        line.setAttribute('stroke-linecap', 'round');
        svg.appendChild(line);

        selectedLeftPeg.style.pointerEvents = 'none';
        peg.style.pointerEvents = 'none';
        selectedLeftPeg = null;
        connectedCount++;
        audio.playFootstep();

        if (connectedCount === wireColors.length) {
          setTimeout(() => completeTask(task), 400);
        }
      }
    };
    rightContainer.appendChild(peg);
  });
}

// Manifold Task Logic (Numbers 1-10)
function setupManifoldTask(task) {
  const grid = document.getElementById('manifold-grid');
  grid.innerHTML = '';
  let nextExpected = 1;
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].sort(() => Math.random() - 0.5);

  numbers.forEach(num => {
    const btn = document.createElement('button');
    btn.className = 'manifold-key';
    btn.textContent = num;
    btn.onclick = () => {
      if (num === nextExpected) {
        btn.classList.add('active');
        audio.playFootstep();
        nextExpected++;
        if (nextExpected > 10) {
          setTimeout(() => completeTask(task), 300);
        }
      } else {
        // Reset on mistake
        setupManifoldTask(task);
      }
    };
    grid.appendChild(btn);
  });
}

// Scan Task Logic (Timer based)
function setupScanTask(task) {
  const bar = document.getElementById('scan-progress-bar');
  bar.style.width = '0%';
  let prog = 0;
  const interval = setInterval(() => {
    prog += 5;
    bar.style.width = `${prog}%`;
    if (prog >= 100) {
      clearInterval(interval);
      setTimeout(() => completeTask(task), 300);
    }
  }, 100);
}

/* =========================================================================
   EMERGENCY MEETING & VOTING SYSTEM
   ========================================================================= */
function triggerEmergencyMeeting(reason) {
  if (meetingActive) return;
  meetingActive = true;
  audio.playEmergency();

  // Return active player from vent if hidden
  if (isVented) {
    isVented = false;
    activePlayer.mesh.visible = true;
  }

  const screen = document.getElementById('meeting-screen');
  screen.classList.remove('hidden');
  document.getElementById('meeting-title').textContent = reason;

  const grid = document.getElementById('voting-grid');
  grid.innerHTML = '';
  const chat = document.getElementById('meeting-chat-box');
  chat.innerHTML = '';

  let votedSuspect = null;
  let votesTally = {};

  players.forEach((p, index) => {
    votesTally[p.name] = 0;
    const card = document.createElement('div');
    card.className = `voter-card ${!p.isAlive ? 'dead' : ''}`;
    card.id = `card-${p.name}`;

    card.innerHTML = `
      <div class="avatar-box" style="background-color: ${p.colorHex ? '#' + p.colorHex.toString(16).padStart(6, '0') : '#999'}">
        ${p.isAlive ? '🧑‍🚀' : '💀'}
      </div>
      <div class="voter-info">
        <span class="voter-name">${p.name}</span>
        <span class="voter-status">${p.isAlive ? 'ALIVE' : 'ELIMINATED'}</span>
      </div>
      <div class="vote-badges-row" id="votes-${p.name}"></div>
    `;

    if (p.isAlive && activePlayer.isAlive) {
      card.onclick = () => {
        document.querySelectorAll('.voter-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        votedSuspect = p;
        document.getElementById('vote-status-msg').textContent = `Voting for ${p.name}...`;
      };
    }
    grid.appendChild(card);
  });

  // AI banter chat generation
  setTimeout(() => addChatMessage('Blue', 'Where was the body found?'), 800);
  setTimeout(() => addChatMessage('Green', 'I was in Reactor doing manifolds!'), 2000);
  setTimeout(() => addChatMessage('Red', 'Saw someone running away from MedBay sus!'), 3500);
  setTimeout(() => addChatMessage('Purple', 'Skip or vote Red?'), 5000);

  // Timer Countdown
  let secondsLeft = 18;
  const timerEl = document.getElementById('vote-timer');
  const countdown = setInterval(() => {
    secondsLeft--;
    timerEl.textContent = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(countdown);
      concludeVoting(votedSuspect);
    }
  }, 1000);

  document.getElementById('btn-skip-vote').onclick = () => {
    clearInterval(countdown);
    concludeVoting(null);
  };
}

function addChatMessage(speaker, text) {
  const chat = document.getElementById('meeting-chat-box');
  if (!chat) return;
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.innerHTML = `<span class="speaker">${speaker}:</span> ${text}`;
  chat.appendChild(bubble);
  chat.scrollTop = chat.scrollHeight;
}

function concludeVoting(playerVoted) {
  // Bots randomly vote
  const alivePlayers = players.filter(p => p.isAlive);
  const candidateVotes = {};
  alivePlayers.forEach(p => {
    const target = alivePlayers[Math.floor(Math.random() * alivePlayers.length)];
    candidateVotes[target.name] = (candidateVotes[target.name] || 0) + 1;
  });

  if (playerVoted) {
    candidateVotes[playerVoted.name] = (candidateVotes[playerVoted.name] || 0) + 2;
  }

  // Find most voted
  let maxVotes = 0;
  let ejectedPlayer = null;
  for (let name in candidateVotes) {
    if (candidateVotes[name] > maxVotes) {
      maxVotes = candidateVotes[name];
      ejectedPlayer = players.find(p => p.name === name);
    }
  }

  document.getElementById('meeting-screen').classList.add('hidden');

  if (ejectedPlayer) {
    playEjectionCutscene(ejectedPlayer);
  } else {
    meetingActive = false;
  }
}

function playEjectionCutscene(player) {
  const ejectScreen = document.getElementById('ejection-screen');
  const msg = document.getElementById('ejection-msg');
  const sub = document.getElementById('ejection-submsg');
  const actor = document.getElementById('ejected-actor');

  actor.style.backgroundColor = player.colorHex ? '#' + player.colorHex.toString(16).padStart(6, '0') : '#ff0000';
  msg.textContent = `${player.name} was ejected.`;
  sub.textContent = player.isImpostor ? 'They were an Impostor.' : 'They were not an Impostor.';

  player.isAlive = false;
  player.mesh.visible = false;
  updateAliveCountUI();

  ejectScreen.classList.remove('hidden');

  setTimeout(() => {
    ejectScreen.classList.add('hidden');
    meetingActive = false;
    checkWinCondition();
  }, 5000);
}

function updateAliveCountUI() {
  const alive = players.filter(p => p.isAlive).length;
  const countEl = document.getElementById('alive-count');
  if (countEl) countEl.textContent = alive;
}

function checkWinCondition() {
  const aliveImpostors = players.filter(p => p.isAlive && p.isImpostor).length;
  const aliveCrew = players.filter(p => p.isAlive && !p.isImpostor).length;

  const goScreen = document.getElementById('gameover-screen');
  const goTitle = document.getElementById('gameover-title');
  const goSub = document.getElementById('gameover-subtitle');

  if (aliveImpostors === 0) {
    goTitle.textContent = 'VICTORY';
    goTitle.style.color = '#00ffaa';
    goSub.textContent = 'ALL IMPOSTORS HAVE BEEN EXPELLED';
    goScreen.classList.remove('hidden');
  } else if (totalTasksDone >= TASKS.length) {
    goTitle.textContent = 'VICTORY';
    goTitle.style.color = '#00ffaa';
    goSub.textContent = 'CREWMATES COMPLETED ALL RESEARCH TASKS';
    goScreen.classList.remove('hidden');
  } else if (aliveImpostors >= aliveCrew) {
    goTitle.textContent = 'DEFEAT';
    goTitle.style.color = '#ff1744';
    goSub.textContent = 'IMPOSTORS OVERTOOK THE RESEARCH OUTPOST';
    goScreen.classList.remove('hidden');
  }
}

/* =========================================================================
   CAMERA SHAKE & RENDER LOOP
   ========================================================================= */
let shakeIntensity = 0;
function triggerCameraShake(amount = 0.35) {
  shakeIntensity = amount;
}

function animate() {
  requestAnimationFrame(animate);
  const dt = clock.getDelta();

  // Update bots and player
  if (activePlayer) activePlayer.update(dt);
  players.forEach(p => {
    if (p instanceof BotPlayer) p.update(dt);
  });

  // Cooldown timers
  if (killCooldown > 0) {
    killCooldown -= dt;
    const cdEl = document.getElementById('kill-cooldown-text');
    if (cdEl) {
      cdEl.textContent = `${Math.ceil(killCooldown)}s`;
      cdEl.classList.add('active');
    }
  } else {
    const cdEl = document.getElementById('kill-cooldown-text');
    if (cdEl) cdEl.classList.remove('active');
  }

  checkInteractions();

  // Camera smooth follow with shake
  if (activePlayer && activePlayer.mesh) {
    const targetPos = activePlayer.mesh.position;
    const desiredCameraPos = new THREE.Vector3(targetPos.x, targetPos.y + 18, targetPos.z + 14);
    camera.position.lerp(desiredCameraPos, dt * 5.0);
    camera.lookAt(targetPos.x, targetPos.y + 1, targetPos.z);

    if (shakeIntensity > 0) {
      camera.position.x += (Math.random() - 0.5) * shakeIntensity;
      camera.position.z += (Math.random() - 0.5) * shakeIntensity;
      shakeIntensity = Math.max(0, shakeIntensity - dt);
    }
  }

  renderer.render(scene, camera);
}

/* =========================================================================
   INITIALIZATION & START
   ========================================================================= */
function init() {
  const container = document.getElementById('canvas-container');
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050912, 0.022);

  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 300);
  camera.position.set(0, 20, 16);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  clock = new THREE.Clock();

  // Atmospheric lighting
  const ambientLight = new THREE.HemisphereLight(0x406080, 0x081018, 0.7);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xa5c7f7, 1.2);
  dirLight.position.set(20, 40, 20);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 2048;
  dirLight.shadow.mapSize.height = 2048;
  dirLight.shadow.camera.near = 1;
  dirLight.shadow.camera.far = 100;
  const d = 40;
  dirLight.shadow.camera.left = -d;
  dirLight.shadow.camera.right = d;
  dirLight.shadow.camera.top = d;
  dirLight.shadow.camera.bottom = -d;
  dirLight.shadow.bias = -0.001;
  scene.add(dirLight);

  emergencyLight = new THREE.PointLight(0xff1122, 0, 30);
  emergencyLight.position.set(0, 5, 0);
  scene.add(emergencyLight);

  buildMap();

  // Window resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Keyboard inputs
  window.addEventListener('keydown', e => { keys[e.code] = true; });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  // UI Bindings
  setupUI();
}

function setupUI() {
  const colorRow = document.getElementById('color-selector-row');
  CREW_COLORS.forEach((c, idx) => {
    const swatch = document.createElement('div');
    swatch.className = `color-swatch ${idx === 0 ? 'selected' : ''}`;
    swatch.style.backgroundColor = c.css;
    swatch.onclick = () => {
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
      playerColorHex = c.hex;
    };
    colorRow.appendChild(swatch);
  });

  document.querySelectorAll('.role-opt-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.role-opt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      playerRole = btn.dataset.role;
    };
  });

  document.getElementById('btn-play-game').onclick = () => {
    audio.init();
    document.getElementById('start-screen').classList.add('hidden');
    startGame();
  };

  document.getElementById('btn-restart-game').onclick = () => {
    location.reload();
  };

  document.getElementById('btn-emergency-top').onclick = () => {
    triggerEmergencyMeeting('Emergency Button activated from Cafeteria!');
  };

  document.querySelectorAll('.close-modal-btn').forEach(b => {
    b.onclick = () => {
      document.getElementById('task-modal-container').classList.add('hidden');
    };
  });
}

function startGame() {
  // Spawn Local Player
  activePlayer = new LocalPlayer(playerColorHex, playerRole);
  players.push(activePlayer);

  // Role HUD badge
  const badge = document.getElementById('player-role-badge');
  badge.textContent = playerRole;
  if (playerRole === 'IMPOSTOR') {
    badge.classList.add('impostor');
    document.getElementById('btn-sabotage').classList.remove('hidden');
    document.getElementById('btn-sabotage').onclick = () => {
      document.getElementById('game-status-alert').classList.toggle('hidden');
      audio.playEmergency();
    };
  }

  // Spawn Bots
  const botColors = CREW_COLORS.filter(c => c.hex !== playerColorHex);
  let impostorAssigned = (playerRole === 'IMPOSTOR');

  botColors.slice(0, 7).forEach((color, i) => {
    let isBotImp = false;
    if (!impostorAssigned && i === 0) {
      isBotImp = true;
      impostorAssigned = true;
    }
    const bot = new BotPlayer(color.name, color.hex, isBotImp);
    players.push(bot);
  });

  updateAliveCountUI();
  animate();
}

// Run initialization on load
window.addEventListener('DOMContentLoaded', init);
