import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildCarModel, applyPaintFinish } from './carBuilder.js';
import { createStudioEnvironment } from './studio.js';
import { renderAutopsySvg } from './autopsySvg.js';

const BODY_STYLE_LABELS = {
  hypercar_aero: 'Hipercarro Aerodinâmico',
  wedge_supercar: 'Supercarro Cunha',
  porsche_gt: 'GT Motor Traseiro',
  front_gt: 'GT Capot Longo',
  muscle_coupe: 'Muscle Coupé',
  jdm_coupe: 'Coupé Desportivo JDM',
  sedan_sport: 'Berlina Desportiva',
  hot_hatch: 'Hot-Hatch / Rally',
  suv_boxy: 'Todo-o-Terreno 4x4',
  suv_sport: 'Super-SUV',
  classic_gt: 'GT Clássico',
  classic_roadster: 'Roadster Aberto',
  cyber_wedge: 'Exoesqueleto Poligonal',
  pickup: 'Pick-up Off-Road',
};

const DOOR_TYPE_LABELS = {
  standard: 'Portas Normais',
  scissor: 'Portas Tesoura / Diédricas',
  gullwing: 'Portas Asa de Gaivota',
};

const state = {
  allCars: [],
  filteredCars: [],
  activeCar: null,
  activeCarObj: null,
  apiConnected: false,
  filters: {
    q: '',
    category: 'Todos',
    brand: 'Todas',
    drivetrain: 'Todas',
    sort: 'hp_desc',
  },
  toggles: {
    turntable: true,
    doorsOpen: false,
    hoodOpen: false,
    lightsOn: false,
    popupsUp: false,
    wheelsSpin: false,
    wireframe: false,
  },
  autopsy: {
    active: false,
    explode: 0.75,
    subsystem: 'all',
  },
  anim: {
    doorProgress: 0,
    hoodProgress: 0,
    explodeProgress: 0,
    popupProgress: 0,
    wheelPhase: 0,
    crankAngle: 0,
    kinTime: 0,
    camAnim: null,
  },
  paintOverride: {
    color: null,
    finish: null,
  },
  stats: {
    max_hp: 1914,
    max_speed: 500,
    best_accel: 1.81,
  },
};

// DOM References
const dom = {
  workspace: document.querySelector('.workspace'),
  canvasHost: document.getElementById('canvasHost'),
  viewportStatus: document.getElementById('viewportStatus'),
  dbCountBadge: document.getElementById('dbCountBadge'),
  searchInput: document.getElementById('searchInput'),
  categoryChips: document.getElementById('categoryChips'),
  brandFilter: document.getElementById('brandFilter'),
  drivetrainFilter: document.getElementById('drivetrainFilter'),
  sortSelect: document.getElementById('sortSelect'),
  visibleCountLabel: document.getElementById('visibleCountLabel'),
  resetFiltersBtn: document.getElementById('resetFiltersBtn'),
  carList: document.getElementById('carList'),
  heroCategory: document.getElementById('heroCategory'),
  heroYear: document.getElementById('heroYear'),
  heroCountry: document.getElementById('heroCountry'),
  heroDrivetrain: document.getElementById('heroDrivetrain'),
  heroTitle: document.getElementById('heroTitle'),
  heroEngine: document.getElementById('heroEngine'),
  heroDesc: document.getElementById('heroDesc'),
  paintSwatches: document.getElementById('paintSwatches'),
  customColorPicker: document.getElementById('customColorPicker'),
  finishSelect: document.getElementById('finishSelect'),
  toggleTurntableBtn: document.getElementById('toggleTurntableBtn'),
  toggleDoorsBtn: document.getElementById('toggleDoorsBtn'),
  toggleHoodBtn: document.getElementById('toggleHoodBtn'),
  toggleAutopsyBtn: document.getElementById('toggleAutopsyBtn'),
  toggleLightsBtn: document.getElementById('toggleLightsBtn'),
  togglePopupsBtn: document.getElementById('togglePopupsBtn'),
  toggleDriveBtn: document.getElementById('toggleDriveBtn'),
  toggleWireframeBtn: document.getElementById('toggleWireframeBtn'),
  studioThemeSelect: document.getElementById('studioThemeSelect'),
  autopsyPanel: document.getElementById('autopsyPanel'),
  autopsySubtitle: document.getElementById('autopsySubtitle'),
  expandAutopsySvgBtn: document.getElementById('expandAutopsySvgBtn'),
  closeAutopsyBtn: document.getElementById('closeAutopsyBtn'),
  autopsyExplodeVal: document.getElementById('autopsyExplodeVal'),
  autopsyExplodeSlider: document.getElementById('autopsyExplodeSlider'),
  autopsySubsystemChips: document.getElementById('autopsySubsystemChips'),
  autopsySvgHost: document.getElementById('autopsySvgHost'),
  autopsyDetailsHost: document.getElementById('autopsyDetailsHost'),
  autopsySvgModal: document.getElementById('autopsySvgModal'),
  autopsyModalTitle: document.getElementById('autopsyModalTitle'),
  autopsyModalSub: document.getElementById('autopsyModalSub'),
  autopsySvgModalHost: document.getElementById('autopsySvgModalHost'),
  autopsyModalDetailsHost: document.getElementById('autopsyModalDetailsHost'),
  specHp: document.getElementById('specHp'),
  specAccel: document.getElementById('specAccel'),
  specSpeed: document.getElementById('specSpeed'),
  specTorque: document.getElementById('specTorque'),
  specWeight: document.getElementById('specWeight'),
  specPrice: document.getElementById('specPrice'),
  barHpVal: document.getElementById('barHpVal'),
  barHpFill: document.getElementById('barHpFill'),
  barAccelVal: document.getElementById('barAccelVal'),
  barAccelFill: document.getElementById('barAccelFill'),
  barSpeedVal: document.getElementById('barSpeedVal'),
  barSpeedFill: document.getElementById('barSpeedFill'),
  barPwrVal: document.getElementById('barPwrVal'),
  barPwrFill: document.getElementById('barPwrFill'),
  specEngineFull: document.getElementById('specEngineFull'),
  specTrans: document.getElementById('specTrans'),
  specDriveFull: document.getElementById('specDriveFull'),
  specLength: document.getElementById('specLength'),
  specWidth: document.getElementById('specWidth'),
  specHeight: document.getElementById('specHeight'),
  specBodyType: document.getElementById('specBodyType'),
};

// Three.js Globals
let renderer, scene, camera, controls, studio;

function initThree() {
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(dom.canvasHost.clientWidth || 800, dom.canvasHost.clientHeight || 600);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    dom.canvasHost.appendChild(renderer.domElement);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(
      42,
      (dom.canvasHost.clientWidth || 800) / (dom.canvasHost.clientHeight || 600),
      0.1,
      100
    );
    camera.position.set(4.1, 1.85, 4.6);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.0;
    controls.maxDistance = 13.0;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.target.set(0, 0.58, 0);
    controls.autoRotate = state.toggles.turntable;
    controls.autoRotateSpeed = 0.85;

    // Pause camera preset lerp if user starts dragging manually
    controls.addEventListener('start', () => {
      state.anim.camAnim = null;
    });

    studio = createStudioEnvironment(renderer, scene);

    const resizeObserver = new ResizeObserver(() => {
      const w = dom.canvasHost.clientWidth;
      const h = dom.canvasHost.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(dom.canvasHost);

    startAnimationLoop();
  } catch (err) {
    console.error('WebGL Error:', err);
    dom.viewportStatus.hidden = false;
    dom.viewportStatus.textContent =
      'Não foi possível inicializar o motor WebGL 3D neste navegador. Verifique se a aceleração de hardware está ativa.';
  }
}

function disposeObject3D(obj) {
  if (!obj) return;
  obj.traverse((child) => {
    if (child.geometry) child.geometry.dispose();
    if (child.material) {
      if (Array.isArray(child.material)) {
        child.material.forEach((m) => m.dispose());
      } else {
        child.material.dispose();
      }
    }
  });
}

function setCameraPreset(presetName) {
  if (!camera || !controls) return;
  const b = state.activeCarObj?.userData?.bounds || { length: 4.6, width: 1.9, height: 1.3 };
  const pt = state.activeCarObj?.userData?.autopsy?.powertrain;
  const span = Math.max(b.length, b.width * 1.6);

  let pos, target;
  switch (presetName) {
    case 'side':
      pos = new THREE.Vector3(span * 1.15, b.height * 0.72, 0.1);
      target = new THREE.Vector3(0, b.height * 0.45, 0);
      break;
    case 'rear':
      pos = new THREE.Vector3(-span * 0.65, b.height * 1.0, -span * 0.92);
      target = new THREE.Vector3(0, b.height * 0.48, -0.2);
      break;
    case 'top':
      pos = new THREE.Vector3(0.01, span * 1.32, 0.05);
      target = new THREE.Vector3(0, 0.35, 0);
      break;
    case 'wheel':
      pos = new THREE.Vector3(b.width * 1.15, 0.56, b.length * 0.34);
      target = new THREE.Vector3(b.width * 0.35, 0.34, b.length * 0.25);
      break;
    case 'interior':
      pos = new THREE.Vector3(b.width * 0.68, b.height * 1.06, -0.15);
      target = new THREE.Vector3(b.width * 0.14, b.height * 0.56, 0.25);
      break;
    case 'engine': {
      const ez = pt ? pt.engineZ : 0;
      if (pt?.isEV) {
        pos = new THREE.Vector3(b.width * 0.85, b.height * 1.05, -b.length * 0.36);
        target = new THREE.Vector3(0, 0.35, -b.length * 0.12);
      } else if (pt?.layout === 'mid' || pt?.layout === 'rear') {
        pos = new THREE.Vector3(b.width * 0.72, b.height * 1.02, ez - 0.68);
        target = new THREE.Vector3(0, b.height * 0.48, ez);
      } else {
        pos = new THREE.Vector3(b.width * 0.72, b.height * 1.02, ez + 0.68);
        target = new THREE.Vector3(0, b.height * 0.52, ez);
      }
      break;
    }
    case 'threeQuarter':
    default:
      pos = new THREE.Vector3(span * 0.85, b.height * 1.12 + 0.35, span * 0.94);
      target = new THREE.Vector3(0, b.height * 0.45, 0);
      break;
  }

  state.anim.camAnim = {
    startPos: camera.position.clone(),
    endPos: pos,
    startTarget: controls.target.clone(),
    endTarget: target,
    progress: 0,
  };

  document.querySelectorAll('.cam-btn[data-cam]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cam === presetName);
  });
}

function focusCameraOnSubsystem(subsys) {
  if (!camera || !controls || !state.activeCarObj) return;
  const b = state.activeCarObj.userData.bounds || { length: 4.6, width: 1.9, height: 1.3 };
  const pt = state.activeCarObj.userData.autopsy?.powertrain;
  const span = Math.max(b.length, b.width * 1.6);

  if (subsys === 'engine') return setCameraPreset('engine');
  if (subsys === 'suspension') return setCameraPreset('wheel');
  if (subsys === 'all' || !pt) return setCameraPreset('threeQuarter');

  let pos, target;
  if (subsys === 'cooling') {
    pos = new THREE.Vector3(b.width * 0.78, b.height * 0.72, pt.zMax + 0.85);
    target = new THREE.Vector3(0, 0.36, pt.radiatorZ);
  } else if (subsys === 'drivetrain') {
    pos = new THREE.Vector3(span * 0.92, b.height * 0.62, 0.05);
    target = new THREE.Vector3(0, 0.32, (pt.zFront + pt.zRear) * 0.35);
  } else if (subsys === 'exhaust') {
    pos = new THREE.Vector3(b.width * 0.88, b.height * 0.55, pt.zMin - 0.85);
    target = new THREE.Vector3(0, 0.28, pt.zRear);
  } else {
    // chassis
    pos = new THREE.Vector3(span * 0.82, b.height * 1.18, span * 0.62);
    target = new THREE.Vector3(0, 0.32, 0);
  }

  state.anim.camAnim = {
    startPos: camera.position.clone(),
    endPos: pos,
    startTarget: controls.target.clone(),
    endTarget: target,
    progress: 0,
  };
}

function startAnimationLoop() {
  const clock = new THREE.Clock();

  function tick() {
    requestAnimationFrame(tick);
    const dt = Math.min(clock.getDelta(), 0.05);

    // Smooth camera preset transition
    if (state.anim.camAnim) {
      const anim = state.anim.camAnim;
      anim.progress = Math.min(1, anim.progress + dt * 2.8);
      const t = 1 - Math.pow(1 - anim.progress, 3);
      camera.position.lerpVectors(anim.startPos, anim.endPos, t);
      controls.target.lerpVectors(anim.startTarget, anim.endTarget, t);
      if (anim.progress >= 1) state.anim.camAnim = null;
    }

    const carObj = state.activeCarObj;
    if (carObj) {
      const ud = carObj.userData;

      // Doors animation
      const doorTarget = state.toggles.doorsOpen ? 1 : 0;
      state.anim.doorProgress += (doorTarget - state.anim.doorProgress) * Math.min(1, dt * 6.5);
      const dOpen = state.anim.doorProgress;
      for (const d of ud.doors) {
        if (d.type === 'gullwing') {
          d.pivot.rotation.z = d.side * dOpen * 1.24;
        } else if (d.type === 'scissor') {
          d.pivot.rotation.x = dOpen * 1.02;
          d.pivot.rotation.y = -d.side * dOpen * 0.24;
        } else {
          d.pivot.rotation.y = -d.side * dOpen * 0.96;
        }
      }

      // Hood & Engine Cover Animation
      const hoodTarget = state.toggles.hoodOpen ? 1 : 0;
      state.anim.hoodProgress += (hoodTarget - state.anim.hoodProgress) * Math.min(1, dt * 6.5);
      const hOpen = state.anim.hoodProgress;
      const pt = ud.autopsy?.powertrain;
      if (ud.hoodPivot) {
        const openFront = !pt || pt.layout === 'front' || pt.isEV || !ud.rearDeckPivot;
        const factor = openFront ? hOpen : hOpen * 0.35;
        ud.hoodPivot.rotation.x = ud.frontClamshell ? factor * 0.72 : -factor * 0.88;
      }
      if (ud.rearDeckPivot) {
        const openRear = pt && (pt.layout === 'mid' || pt.layout === 'rear');
        const factor = openRear ? hOpen : hOpen * 0.35;
        ud.rearDeckPivot.rotation.x = factor * 0.88;
      }

      // Exploded View Animation
      const expTarget = state.autopsy.active ? state.autopsy.explode : 0;
      state.anim.explodeProgress += (expTarget - state.anim.explodeProgress) * Math.min(1, dt * 6.0);
      const exp = state.anim.explodeProgress;
      if (ud.explodeTargets) {
        for (const obj of ud.explodeTargets) {
          if (obj.userData.basePos && obj.userData.explodeOffset) {
            obj.position.copy(obj.userData.basePos).addScaledVector(obj.userData.explodeOffset, exp);
          }
        }
      }

      // Pop-up headlights animation
      const popTarget = state.toggles.popupsUp ? 1 : 0;
      state.anim.popupProgress += (popTarget - state.anim.popupProgress) * Math.min(1, dt * 8.0);
      for (const pod of ud.popups) {
        pod.rotation.x = -state.anim.popupProgress * 0.56;
      }

      // Headlight beams & emissive brightness
      const lightsActive = state.toggles.lightsOn;
      for (const spot of ud.headlightLights) {
        spot.intensity += ((lightsActive ? 14 : 0) - spot.intensity) * Math.min(1, dt * 9);
      }
      ud.headlightMat.emissiveIntensity = lightsActive ? 3.2 : 0.7;
      ud.drlMat.emissiveIntensity = lightsActive ? 3.6 : 1.2;
      ud.taillightMat.emissiveIntensity = lightsActive ? 2.8 : 1.1;

      // Gentle automatic internal kinematics while inspecting exploded Autopsy view
      if (state.autopsy.active && ud.autopsy?.updateKinematics) {
        const kDt = dt * 0.72;
        state.anim.crankAngle += kDt * 18.0;
        state.anim.kinTime += kDt;
        ud.autopsy.updateKinematics(state.anim.crankAngle, kDt, state.anim.kinTime);
      }

      // Spinning wheels + driveshafts + gentle steering oscillation
      if (state.toggles.wheelsSpin) {
        state.anim.wheelPhase += dt * 4.5;
        for (const sg of ud.wheels.spinGroups) {
          sg.rotation.x += dt * 7.2;
        }
        if (ud.autopsy?.spinDriveshafts) {
          for (const ds of ud.autopsy.spinDriveshafts) {
            ds.rotation.y += dt * 11.0;
          }
        }
        const steerAngle = Math.sin(state.anim.wheelPhase * 0.55) * 0.34;
        for (const fg of ud.wheels.frontSteerGroups) {
          fg.rotation.y = steerAngle;
        }
      } else {
        for (const fg of ud.wheels.frontSteerGroups) {
          fg.rotation.y += (0 - fg.rotation.y) * Math.min(1, dt * 6);
        }
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  tick();
}

// =========================================================================
// DATA LOADING & FILTERING
// =========================================================================
async function loadDatabase() {
  try {
    const [filtersRes, carsRes] = await Promise.all([
      fetch('/api/filters'),
      fetch('/api/cars'),
    ]);
    if (!filtersRes.ok || !carsRes.ok) throw new Error('API indisponível');
    const filtersData = await filtersRes.json();
    const carsData = await carsRes.json();

    state.apiConnected = true;
    state.allCars = carsData.cars;
    state.stats = filtersData.stats;
    populateFilterControls(filtersData);
    dom.dbCountBadge.textContent = `${state.allCars.length} Modelos • SQLite`;
  } catch (err) {
    console.warn('Fallback JSON usado:', err);
    const res = await fetch('/data/cars_fallback.json');
    const cars = await res.json();
    state.apiConnected = false;
    state.allCars = cars;
    populateFilterControlsFromLocal(cars);
    dom.dbCountBadge.textContent = `${cars.length} Modelos • Offline JSON`;
  }

  applyFilters();
  if (state.filteredCars.length > 0) {
    selectCar(state.filteredCars[0]);
  }
}

function populateFilterControls(filtersData) {
  renderCategoryChips([
    { name: 'Todos', count: state.allCars.length },
    ...filtersData.categories,
  ]);

  dom.brandFilter.innerHTML = '<option value="Todas">Todas as Marcas</option>';
  for (const b of filtersData.brands) {
    const opt = document.createElement('option');
    opt.value = b.name;
    opt.textContent = `${b.name} (${b.count})`;
    dom.brandFilter.appendChild(opt);
  }

  dom.drivetrainFilter.innerHTML = '<option value="Todas">Tração: Todas</option>';
  for (const d of filtersData.drivetrains) {
    const opt = document.createElement('option');
    opt.value = d;
    opt.textContent = `Tração: ${d}`;
    dom.drivetrainFilter.appendChild(opt);
  }
}

function populateFilterControlsFromLocal(cars) {
  const catMap = new Map();
  const brandMap = new Map();
  const driveSet = new Set();
  for (const c of cars) {
    catMap.set(c.category, (catMap.get(c.category) || 0) + 1);
    brandMap.set(c.brand, (brandMap.get(c.brand) || 0) + 1);
    driveSet.add(c.drivetrain);
  }
  populateFilterControls({
    categories: [...catMap.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    brands: [...brandMap.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name)),
    drivetrains: [...driveSet].sort(),
  });
}

function renderCategoryChips(categories) {
  dom.categoryChips.innerHTML = '';
  for (const cat of categories) {
    const btn = document.createElement('button');
    btn.className = 'chip' + (state.filters.category === cat.name ? ' active' : '');
    btn.textContent = `${cat.name} (${cat.count})`;
    btn.addEventListener('click', () => {
      state.filters.category = cat.name;
      renderCategoryChips(categories);
      applyFilters();
    });
    dom.categoryChips.appendChild(btn);
  }
}

function applyFilters() {
  const { q, category, brand, drivetrain, sort } = state.filters;
  const query = q.trim().toLowerCase();

  let list = state.allCars.filter((car) => {
    if (category !== 'Todos' && car.category !== category) return false;
    if (brand !== 'Todas' && car.brand !== brand) return false;
    if (drivetrain !== 'Todas' && car.drivetrain !== drivetrain) return false;
    if (query) {
      const hay = `${car.brand} ${car.model} ${car.year} ${car.engine} ${car.country} ${car.category}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const sorters = {
    hp_desc: (a, b) => b.horsepower - a.horsepower || b.year - a.year,
    hp_asc: (a, b) => a.horsepower - b.horsepower,
    accel_asc: (a, b) => a.zero_to_100 - b.zero_to_100,
    speed_desc: (a, b) => b.top_speed_kmh - a.top_speed_kmh,
    year_desc: (a, b) => b.year - a.year || b.horsepower - a.horsepower,
    year_asc: (a, b) => a.year - b.year || b.horsepower - a.horsepower,
    price_desc: (a, b) => b.price_eur - a.price_eur,
    name_asc: (a, b) => `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`),
  };
  list.sort(sorters[sort] || sorters.hp_desc);

  state.filteredCars = list;
  renderCarList();

  const hasFilter = query || category !== 'Todos' || brand !== 'Todas' || drivetrain !== 'Todas';
  dom.resetFiltersBtn.hidden = !hasFilter;
  dom.visibleCountLabel.textContent = `${list.length} de ${state.allCars.length} modelos`;
}

function renderCarList() {
  dom.carList.innerHTML = '';
  if (state.filteredCars.length === 0) {
    const empty = document.createElement('div');
    empty.style.padding = '24px 12px';
    empty.style.textAlign = 'center';
    empty.style.color = 'var(--text-secondary)';
    empty.textContent = 'Nenhum carro corresponde aos filtros atuais.';
    dom.carList.appendChild(empty);
    return;
  }

  for (const car of state.filteredCars) {
    const btn = document.createElement('button');
    btn.className = 'car-card' + (state.activeCar?.id === car.id ? ' active' : '');
    btn.dataset.id = car.id;
    btn.innerHTML = `
      <span class="car-swatch-bar" style="background:${car.default_color}"></span>
      <div class="car-card-main">
        <div class="car-card-brand">
          <span>${car.brand} • ${car.year}</span>
          ${car.is_custom ? '<span class="custom-tag">Novo</span>' : ''}
        </div>
        <div class="car-card-model">${car.model}</div>
        <div class="car-card-sub">${car.category} • ${car.drivetrain}</div>
      </div>
      <div class="car-card-metrics">
        <span class="car-card-hp">${car.horsepower} cv</span>
        <span class="car-card-accel">${car.zero_to_100.toFixed(1)}s</span>
      </div>
    `;
    btn.addEventListener('click', () => selectCar(car));
    dom.carList.appendChild(btn);
  }
}

// =========================================================================
// SELECT & RENDER CAR IN 3D
// =========================================================================
function selectCar(car) {
  state.activeCar = car;
  state.paintOverride = { color: car.default_color, finish: car.paint_finish };

  // Reset doors, hood & popups cleanly when switching car
  state.toggles.doorsOpen = false;
  state.toggles.hoodOpen = false;
  state.toggles.popupsUp = Boolean(car.geometry.has_popups && state.toggles.lightsOn);
  state.anim.doorProgress = 0;
  state.anim.hoodProgress = 0;
  state.anim.explodeProgress = state.autopsy.active ? state.autopsy.explode : 0;
  state.anim.popupProgress = state.toggles.popupsUp ? 1 : 0;

  // Highlight active card
  document.querySelectorAll('.car-card').forEach((el) => {
    el.classList.toggle('active', el.dataset.id === car.id);
  });

  // Update Hero & Specs UI
  dom.heroCategory.textContent = car.category;
  dom.heroYear.textContent = car.year;
  dom.heroCountry.textContent = car.country;
  dom.heroDrivetrain.textContent = car.drivetrain;
  dom.heroTitle.textContent = `${car.brand} ${car.model}`;
  dom.heroEngine.textContent = `${car.engine} • ${car.horsepower} cv`;
  dom.heroDesc.textContent = car.description;

  const formatEur = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  });

  dom.specHp.textContent = `${car.horsepower} cv`;
  dom.specAccel.textContent = `${car.zero_to_100.toFixed(2).replace(/\.00$/, '.0')} s`;
  dom.specSpeed.textContent = `${car.top_speed_kmh} km/h`;
  dom.specTorque.textContent = `${car.torque_nm} Nm`;
  dom.specWeight.textContent = `${car.weight_kg} kg`;
  dom.specPrice.textContent = formatEur.format(car.price_eur);

  // Performance bars
  const hpPct = Math.min(100, Math.round((car.horsepower / Math.max(1000, state.stats.max_hp)) * 100));
  const accelPct = Math.min(100, Math.max(12, Math.round((1 - (car.zero_to_100 - 1.7) / 8.5) * 100)));
  const speedPct = Math.min(100, Math.round((car.top_speed_kmh / Math.max(400, state.stats.max_speed)) * 100));
  const pwrRatio = (car.horsepower / (car.weight_kg / 1000)).toFixed(0);
  const pwrPct = Math.min(100, Math.round((Number(pwrRatio) / 1150) * 100));

  dom.barHpVal.textContent = `${car.horsepower} cv`;
  dom.barHpFill.style.width = `${hpPct}%`;
  dom.barAccelVal.textContent = `${car.zero_to_100}s`;
  dom.barAccelFill.style.width = `${accelPct}%`;
  dom.barSpeedVal.textContent = `${car.top_speed_kmh} km/h`;
  dom.barSpeedFill.style.width = `${speedPct}%`;
  dom.barPwrVal.textContent = `${pwrRatio} cv/ton`;
  dom.barPwrFill.style.width = `${pwrPct}%`;

  dom.specEngineFull.textContent = car.engine;
  dom.specTrans.textContent = car.transmission;
  dom.specDriveFull.textContent = car.drivetrain;
  dom.specLength.textContent = `${car.geometry.length.toFixed(2)} m`;
  dom.specWidth.textContent = `${car.geometry.width.toFixed(2)} m`;
  dom.specHeight.textContent = `${car.geometry.height.toFixed(2)} m`;
  dom.specBodyType.textContent = `${BODY_STYLE_LABELS[car.geometry.body_style] || car.geometry.body_style} • ${
    DOOR_TYPE_LABELS[car.geometry.door_type || 'standard']
  }`;

  // Update Door Button text & Pop-up button visibility
  const doorLabelMap = {
    gullwing: 'Asas Gaivota',
    scissor: 'Portas Tesoura',
    standard: 'Portas',
  };
  dom.toggleDoorsBtn.textContent = doorLabelMap[car.geometry.door_type || 'standard'];
  dom.toggleDoorsBtn.classList.remove('active');
  dom.toggleHoodBtn.classList.toggle('active', state.toggles.hoodOpen);
  dom.togglePopupsBtn.hidden = !car.geometry.has_popups;
  dom.togglePopupsBtn.classList.toggle('active', state.toggles.popupsUp);

  renderPaintSwatches(car);

  // Build 3D Mesh
  if (scene) {
    if (state.activeCarObj) {
      scene.remove(state.activeCarObj);
      disposeObject3D(state.activeCarObj);
    }
    state.activeCarObj = buildCarModel(car);
    if (state.toggles.wireframe) {
      applyWireframeMode(true);
    }
    scene.add(state.activeCarObj);
    applyAutopsy3D();
  }
  renderAutopsyPanel();
}

function renderPaintSwatches(car) {
  dom.paintSwatches.innerHTML = '';
  dom.customColorPicker.value = car.default_color;
  dom.finishSelect.value = car.paint_finish || 'metallic';

  const palette = car.palette?.length
    ? car.palette
    : [{ name: 'Original', hex: car.default_color, finish: car.paint_finish }];

  palette.forEach((swatch, idx) => {
    const btn = document.createElement('button');
    btn.className = 'swatch-btn' + (idx === 0 ? ' active' : '');
    btn.style.background = swatch.hex;
    btn.title = `${swatch.name} (${swatch.finish})`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      dom.customColorPicker.value = swatch.hex;
      dom.finishSelect.value = swatch.finish || 'metallic';
      updateLivePaint(swatch.hex, swatch.finish || 'metallic');
    });
    dom.paintSwatches.appendChild(btn);
  });
}

function updateLivePaint(hex, finish) {
  state.paintOverride = { color: hex, finish };
  if (state.activeCarObj) {
    for (const mat of state.activeCarObj.userData.bodyMaterials) {
      applyPaintFinish(mat, hex, finish);
    }
    applyAutopsy3D();
  }
  if (state.autopsy.active) {
    renderAutopsyPanel();
  }
}

function applyAutopsy3D() {
  const carObj = state.activeCarObj;
  if (!carObj) return;
  const ud = carObj.userData;
  const active = state.autopsy.active;

  // Keep exterior body panels 100% solid opaque; Exploded View separates panels cleanly
  if (ud.shellMaterials) {
    for (const mat of ud.shellMaterials) {
      mat.transparent = false;
      mat.opacity = 1.0;
      mat.depthWrite = true;
      mat.needsUpdate = true;
    }
  }
  if (ud.rightCutawayMeshes) {
    for (const m of ud.rightCutawayMeshes) {
      m.visible = true;
    }
  }

  // Subsystem isolation & highlight inside Autopsy mode
  const subsystems = ud.autopsy?.subsystems;
  if (subsystems) {
    const sel = state.autopsy.subsystem;
    Object.entries(subsystems).forEach(([key, grp]) => {
      const focused = !active || sel === 'all' || sel === key;
      grp.traverse((obj) => {
        if (!obj.isMesh || !obj.material) return;
        const baseOp = obj.userData.baseOpacity ?? 1;
        const baseTrans = Boolean(obj.userData.baseTransparent);
        if (focused) {
          obj.material.transparent = baseTrans;
          obj.material.opacity = baseOp;
          obj.material.depthWrite = !baseTrans || baseOp > 0.85;
        } else {
          obj.material.transparent = true;
          obj.material.opacity = 0.14;
          obj.material.depthWrite = false;
        }
        obj.material.needsUpdate = true;
      });
    });
  }
}

function renderAutopsyDetails(hostEl, car, subsysKey) {
  if (!hostEl || !car) return;
  const infoMap = state.activeCarObj?.userData?.autopsy?.info?.subsystems;
  const block = infoMap?.[subsysKey] || infoMap?.all;
  if (!block) return;
  hostEl.innerHTML = `
    <div class="autopsy-details-head">
      <strong>${block.title}</strong>
      <span>${block.subtitle}</span>
    </div>
    ${block.details
      .map(
        ([k, v]) => `
      <div class="autopsy-detail-row">
        <span>${k}</span>
        <strong>${v}</strong>
      </div>
    `
      )
      .join('')}
  `;
}

function bindSvgInteractivity(container) {
  if (!container) return;
  container.querySelectorAll('[data-subsystem]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = el.dataset.subsystem;
      if (key) {
        setAutopsySubsystem(key, true);
      }
    });
  });
}

function renderAutopsyPanel() {
  const car = state.activeCar;
  if (!car) return;
  const active = state.autopsy.active;
  dom.autopsyPanel.hidden = !active;
  dom.toggleAutopsyBtn.classList.toggle('active', active);
  if (!active) return;

  dom.autopsySubtitle.textContent = `${car.brand} ${car.model}`;
  const paintHex = state.paintOverride?.color || car.default_color;
  const svgMarkup = renderAutopsySvg(car, paintHex, state.autopsy.subsystem);
  dom.autopsySvgHost.innerHTML = svgMarkup;
  bindSvgInteractivity(dom.autopsySvgHost);
  renderAutopsyDetails(dom.autopsyDetailsHost, car, state.autopsy.subsystem);

  if (!dom.autopsySvgModal.hidden) {
    dom.autopsyModalTitle.textContent = `Autópsia Técnica SVG — ${car.brand} ${car.model} (${car.year})`;
    dom.autopsyModalSub.textContent = `${car.engine} • ${car.horsepower} cv • ${car.drivetrain} • Clique em qualquer componente para focar em 3D`;
    dom.autopsySvgModalHost.innerHTML = svgMarkup;
    bindSvgInteractivity(dom.autopsySvgModalHost);
    renderAutopsyDetails(dom.autopsyModalDetailsHost, car, state.autopsy.subsystem);
  }
}

function setAutopsyActive(enabled) {
  state.autopsy.active = enabled;
  if (enabled) {
    state.toggles.hoodOpen = false;
    dom.toggleHoodBtn.classList.remove('active');
    if (state.autopsy.explode < 0.15) {
      state.autopsy.explode = 0.75;
    }
    const pct = Math.round(state.autopsy.explode * 100);
    dom.autopsyExplodeSlider.value = String(pct);
    dom.autopsyExplodeVal.textContent = `${pct}%`;
  }
  applyAutopsy3D();
  renderAutopsyPanel();
}

function setAutopsySubsystem(subsys, shouldFocusCamera = false) {
  state.autopsy.subsystem = subsys;
  dom.autopsySubsystemChips.querySelectorAll('.autopsy-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.subsys === subsys);
  });
  applyAutopsy3D();
  renderAutopsyPanel();
  if (shouldFocusCamera) {
    focusCameraOnSubsystem(subsys);
  }
}

function applyWireframeMode(enabled) {
  if (!state.activeCarObj) return;
  for (const mesh of state.activeCarObj.userData.wireframeTargets) {
    if (Array.isArray(mesh.material)) {
      mesh.material.forEach((m) => (m.wireframe = enabled));
    } else if (mesh.material) {
      mesh.material.wireframe = enabled;
    }
  }
}

function cycleCar(delta) {
  if (state.filteredCars.length === 0) return;
  const idx = state.filteredCars.findIndex((c) => c.id === state.activeCar?.id);
  const nextIdx = (idx + delta + state.filteredCars.length) % state.filteredCars.length;
  selectCar(state.filteredCars[nextIdx]);
}

// =========================================================================
// EVENT LISTENERS
// =========================================================================
function bindEvents() {
  document.getElementById('toggleCatalogBtn').addEventListener('click', () => {
    dom.workspace.classList.toggle('hide-left');
  });
  document.getElementById('toggleSpecsBtn').addEventListener('click', () => {
    dom.workspace.classList.toggle('hide-right');
  });

  document.getElementById('prevCarBtn').addEventListener('click', () => cycleCar(-1));
  document.getElementById('nextCarBtn').addEventListener('click', () => cycleCar(1));

  dom.searchInput.addEventListener('input', (e) => {
    state.filters.q = e.target.value;
    applyFilters();
  });
  dom.brandFilter.addEventListener('change', (e) => {
    state.filters.brand = e.target.value;
    applyFilters();
  });
  dom.drivetrainFilter.addEventListener('change', (e) => {
    state.filters.drivetrain = e.target.value;
    applyFilters();
  });
  dom.sortSelect.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    applyFilters();
  });
  dom.resetFiltersBtn.addEventListener('click', () => {
    state.filters = { q: '', category: 'Todos', brand: 'Todas', drivetrain: 'Todas', sort: 'hp_desc' };
    dom.searchInput.value = '';
    dom.brandFilter.value = 'Todas';
    dom.drivetrainFilter.value = 'Todas';
    dom.sortSelect.value = 'hp_desc';
    document.querySelectorAll('.chip').forEach((c, i) => c.classList.toggle('active', i === 0));
    applyFilters();
  });

  // Camera buttons
  document.querySelectorAll('.cam-btn[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => setCameraPreset(btn.dataset.cam));
  });
  document.getElementById('resetCamBtn').addEventListener('click', () => setCameraPreset('threeQuarter'));

  // Paint controls
  dom.customColorPicker.addEventListener('input', (e) => {
    document.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('active'));
    updateLivePaint(e.target.value, dom.finishSelect.value);
  });
  dom.finishSelect.addEventListener('change', (e) => {
    updateLivePaint(dom.customColorPicker.value, e.target.value);
  });

  // Interactive toggles
  dom.toggleAutopsyBtn.addEventListener('click', () => {
    setAutopsyActive(!state.autopsy.active);
  });

  dom.closeAutopsyBtn.addEventListener('click', () => {
    setAutopsyActive(false);
  });

  dom.autopsyExplodeSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    state.autopsy.explode = val / 100;
    dom.autopsyExplodeVal.textContent = `${val}%`;
  });

  dom.autopsySubsystemChips.querySelectorAll('.autopsy-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      setAutopsySubsystem(chip.dataset.subsys, true);
    });
  });

  dom.expandAutopsySvgBtn.addEventListener('click', () => {
    dom.autopsySvgModal.hidden = false;
    renderAutopsyPanel();
  });

  dom.toggleTurntableBtn.addEventListener('click', () => {
    state.toggles.turntable = !state.toggles.turntable;
    if (controls) controls.autoRotate = state.toggles.turntable;
    dom.toggleTurntableBtn.classList.toggle('active', state.toggles.turntable);
  });

  dom.toggleDoorsBtn.addEventListener('click', () => {
    state.toggles.doorsOpen = !state.toggles.doorsOpen;
    dom.toggleDoorsBtn.classList.toggle('active', state.toggles.doorsOpen);
  });

  dom.toggleHoodBtn.addEventListener('click', () => {
    state.toggles.hoodOpen = !state.toggles.hoodOpen;
    dom.toggleHoodBtn.classList.toggle('active', state.toggles.hoodOpen);
  });

  dom.toggleLightsBtn.addEventListener('click', () => {
    state.toggles.lightsOn = !state.toggles.lightsOn;
    dom.toggleLightsBtn.classList.toggle('active', state.toggles.lightsOn);
    if (state.activeCar?.geometry?.has_popups) {
      state.toggles.popupsUp = state.toggles.lightsOn;
      dom.togglePopupsBtn.classList.toggle('active', state.toggles.popupsUp);
    }
  });

  dom.togglePopupsBtn.addEventListener('click', () => {
    state.toggles.popupsUp = !state.toggles.popupsUp;
    dom.togglePopupsBtn.classList.toggle('active', state.toggles.popupsUp);
  });

  dom.toggleDriveBtn.addEventListener('click', () => {
    state.toggles.wheelsSpin = !state.toggles.wheelsSpin;
    dom.toggleDriveBtn.classList.toggle('active', state.toggles.wheelsSpin);
  });

  dom.toggleWireframeBtn.addEventListener('click', () => {
    state.toggles.wireframe = !state.toggles.wireframe;
    dom.toggleWireframeBtn.classList.toggle('active', state.toggles.wireframe);
    applyWireframeMode(state.toggles.wireframe);
  });

  dom.studioThemeSelect.addEventListener('change', (e) => {
    const theme = e.target.value;
    if (studio) studio.setTheme(theme);
    document.body.classList.toggle('light-studio', theme === 'white_cyclo');
  });

  // Modals
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.dataset.close).hidden = true;
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.hidden = true;
    });
  });

  // 3D Raycast clicking on internal components in Autopsy mode
  const raycaster = new THREE.Raycaster();
  const pointerDownPos = { x: 0, y: 0 };
  dom.canvasHost.addEventListener('pointerdown', (e) => {
    pointerDownPos.x = e.clientX;
    pointerDownPos.y = e.clientY;
  });
  dom.canvasHost.addEventListener('pointerup', (e) => {
    if (!state.autopsy.active || !camera || !state.activeCarObj) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (dist > 6) return;
    const rect = dom.canvasHost.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(ndc, camera);
    const autopsyGrp = state.activeCarObj.userData?.autopsy?.group;
    if (!autopsyGrp) return;
    const hits = raycaster.intersectObjects(autopsyGrp.children, true);
    const hitSubsys = hits.find((h) => h.object?.userData?.autopsySubsystem)?.object?.userData?.autopsySubsystem;
    if (hitSubsys) {
      setAutopsySubsystem(hitSubsys, false);
    }
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (e.key === 'ArrowRight') cycleCar(1);
    else if (e.key === 'ArrowLeft') cycleCar(-1);
    else if (e.key.toLowerCase() === 'r') setCameraPreset('threeQuarter');
    else if (e.key.toLowerCase() === 'l') dom.toggleLightsBtn.click();
    else if (e.key.toLowerCase() === 'p') dom.toggleDoorsBtn.click();
    else if (e.key.toLowerCase() === 'h') dom.toggleHoodBtn.click();
    else if (e.key.toLowerCase() === 'x') dom.toggleAutopsyBtn.click();
  });
}

// Boot
initThree();
bindEvents();
loadDatabase();
