import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const STUDIO_THEMES = {
  dark_studio: {
    label: 'Estúdio Obsidian',
    bgColor: 0x0b0e14,
    fogColor: 0x0b0e14,
    floorColor: 0x111621,
    floorRoughness: 0.28,
    floorMetalness: 0.55,
    ringColor: 0x38bdf8,
    keyColor: 0xffffff,
    keyIntensity: 2.3,
    fillColor: 0x7aa2f7,
    fillIntensity: 1.0,
    rimColor: 0xf97316,
    rimIntensity: 1.1,
    envIntensity: 1.15,
    neonVisible: false,
  },
  cyber_neon: {
    label: 'Garagem Neon',
    bgColor: 0x070612,
    fogColor: 0x070612,
    floorColor: 0x0d0b1a,
    floorRoughness: 0.16,
    floorMetalness: 0.78,
    ringColor: 0xec4899,
    keyColor: 0xe0f2fe,
    keyIntensity: 1.6,
    fillColor: 0x22d3ee,
    fillIntensity: 1.8,
    rimColor: 0xe879f9,
    rimIntensity: 2.2,
    envIntensity: 1.05,
    neonVisible: true,
  },
  white_cyclo: {
    label: 'Ciclorama Branco',
    bgColor: 0xe5e9f0,
    fogColor: 0xe5e9f0,
    floorColor: 0xd8dee9,
    floorRoughness: 0.42,
    floorMetalness: 0.12,
    ringColor: 0x334155,
    keyColor: 0xffffff,
    keyIntensity: 2.6,
    fillColor: 0xdbeafe,
    fillIntensity: 1.4,
    rimColor: 0xffffff,
    rimIntensity: 1.1,
    envIntensity: 1.25,
    neonVisible: false,
  },
  sunset_drive: {
    label: 'Pôr do Sol',
    bgColor: 0x1c121a,
    fogColor: 0x1c121a,
    floorColor: 0x221720,
    floorRoughness: 0.34,
    floorMetalness: 0.45,
    ringColor: 0xf59e0b,
    keyColor: 0xffb36b,
    keyIntensity: 2.8,
    fillColor: 0x818cf8,
    fillIntensity: 1.1,
    rimColor: 0xfb7185,
    rimIntensity: 1.7,
    envIntensity: 1.05,
    neonVisible: false,
  },
};

export function createStudioEnvironment(renderer, scene) {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 1.15;
  roomEnv.dispose();
  pmremGenerator.dispose();

  scene.background = new THREE.Color(STUDIO_THEMES.dark_studio.bgColor);
  scene.fog = new THREE.FogExp2(STUDIO_THEMES.dark_studio.fogColor, 0.032);

  // Lights
  const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.65);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
  keyLight.position.set(5.5, 8.5, 6.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 26;
  keyLight.shadow.camera.left = -4.5;
  keyLight.shadow.camera.right = 4.5;
  keyLight.shadow.camera.top = 4.5;
  keyLight.shadow.camera.bottom = -4.5;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x7aa2f7, 1.0);
  fillLight.position.set(-6.5, 4.0, -3.5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xf97316, 1.1);
  rimLight.position.set(0.5, 3.8, -7.5);
  scene.add(rimLight);

  // Subtle upward inspection fill light for wheel wells, coilovers & exhaust in Autopsy mode
  const underBounce = new THREE.DirectionalLight(0x94a3b8, 0.55);
  underBounce.position.set(2.5, -2.5, 1.5);
  scene.add(underBounce);

  // Overhead studio softbox visual strip
  const softboxMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const softboxGroup = new THREE.Group();
  const mainStrip = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 1.3), softboxMat);
  mainStrip.rotation.x = Math.PI / 2;
  mainStrip.position.set(0, 4.9, 0);
  softboxGroup.add(mainStrip);

  const sideStripL = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 0.25), softboxMat);
  sideStripL.rotation.x = Math.PI / 2;
  sideStripL.rotation.z = Math.PI / 2;
  sideStripL.position.set(-3.2, 4.2, 0);
  softboxGroup.add(sideStripL);

  const sideStripR = sideStripL.clone();
  sideStripR.position.x = 3.2;
  softboxGroup.add(sideStripR);
  scene.add(softboxGroup);

  // Neon light bars for cyber_neon theme
  const neonGroup = new THREE.Group();
  const cyanMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const pinkMat = new THREE.MeshBasicMaterial({ color: 0xec4899 });
  for (let i = 0; i < 4; i++) {
    const zPos = -4.2 + i * 2.8;
    const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 12), i % 2 === 0 ? cyanMat : pinkMat);
    postL.position.set(-4.6, 1.6, zPos);
    neonGroup.add(postL);

    const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 12), i % 2 === 0 ? pinkMat : cyanMat);
    postR.position.set(4.6, 1.6, zPos);
    neonGroup.add(postR);
  }
  neonGroup.visible = false;
  scene.add(neonGroup);

  // Showroom Floor
  const floorMat = new THREE.MeshStandardMaterial({
    color: STUDIO_THEMES.dark_studio.floorColor,
    roughness: STUDIO_THEMES.dark_studio.floorRoughness,
    metalness: STUDIO_THEMES.dark_studio.floorMetalness,
  });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(32, 72), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Subtle dark garage floor tile seam grid (echoing DKM workshop floor)
  const gridGroup = new THREE.Group();
  const seamMat = new THREE.MeshBasicMaterial({
    color: 0x05070c,
    transparent: true,
    opacity: 0.55,
  });
  for (let g = -12; g <= 12; g += 2.4) {
    const lineZ = new THREE.Mesh(new THREE.PlaneGeometry(0.022, 24), seamMat);
    lineZ.rotation.x = -Math.PI / 2;
    lineZ.position.set(g, 0.001, 0);
    gridGroup.add(lineZ);
    const lineX = new THREE.Mesh(new THREE.PlaneGeometry(24, 0.022), seamMat);
    lineX.rotation.x = -Math.PI / 2;
    lineX.position.set(0, 0.001, g);
    gridGroup.add(lineX);
  }
  scene.add(gridGroup);

  // Turntable platform & glowing architectural rings
  const turntableGroup = new THREE.Group();
  const discGeo = new THREE.CylinderGeometry(3.25, 3.40, 0.045, 72);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0x131823,
    roughness: 0.22,
    metalness: 0.76,
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -0.024;
  disc.receiveShadow = true;
  turntableGroup.add(disc);

  // Brushed alloy perimeter bevel ring
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    roughness: 0.26,
    metalness: 0.88,
  });
  const bezelRing = new THREE.Mesh(new THREE.TorusGeometry(3.30, 0.022, 10, 84), bezelMat);
  bezelRing.rotation.x = Math.PI / 2;
  bezelRing.position.y = -0.006;
  turntableGroup.add(bezelRing);

  const ringMat = new THREE.MeshBasicMaterial({
    color: STUDIO_THEMES.dark_studio.ringColor,
    transparent: true,
    opacity: 0.65,
  });
  const outerRing = new THREE.Mesh(new THREE.RingGeometry(3.22, 3.26, 96), ringMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.002;
  turntableGroup.add(outerRing);

  const innerRing = new THREE.Mesh(new THREE.RingGeometry(2.68, 2.695, 96), ringMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.002;
  turntableGroup.add(innerRing);

  // Degree tick marks on turntable perimeter
  const tickGeo = new THREE.PlaneGeometry(0.018, 0.11);
  for (let deg = 0; deg < 360; deg += 15) {
    const rad = (deg * Math.PI) / 180;
    const tick = new THREE.Mesh(tickGeo, ringMat);
    tick.rotation.x = -Math.PI / 2;
    tick.rotation.z = -rad;
    tick.position.set(Math.sin(rad) * 3.12, 0.003, Math.cos(rad) * 3.12);
    turntableGroup.add(tick);
  }
  scene.add(turntableGroup);

  function setTheme(themeId) {
    const t = STUDIO_THEMES[themeId] || STUDIO_THEMES.dark_studio;
    scene.background.setHex(t.bgColor);
    scene.fog.color.setHex(t.fogColor);
    floorMat.color.setHex(t.floorColor);
    floorMat.roughness = t.floorRoughness;
    floorMat.metalness = t.floorMetalness;
    discMat.color.setHex(themeId === 'white_cyclo' ? 0xc8d0dc : 0x151a26);
    ringMat.color.setHex(t.ringColor);
    keyLight.color.setHex(t.keyColor);
    keyLight.intensity = t.keyIntensity;
    fillLight.color.setHex(t.fillColor);
    fillLight.intensity = t.fillIntensity;
    rimLight.color.setHex(t.rimColor);
    rimLight.intensity = t.rimIntensity;
    scene.environmentIntensity = t.envIntensity;
    neonGroup.visible = t.neonVisible;
  }

  return {
    setTheme,
    turntableGroup,
    envTarget,
  };
}
