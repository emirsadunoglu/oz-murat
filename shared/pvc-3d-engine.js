/**
 * ÖZ MURAT ALÜMİNYUM — Mimari 3D Motoru (PVC, Çelik Kapı, Çelik Doğrama, Cam Balkon)
 *
 * - Mouse sol tık basılı tutarak modelin etrafında 360° tam gezinti (Orbit)
 * - Mouse sağ tık ile sahneyi kaydırma (Pan), tekerlek ile yakınlaştırma (Zoom)
 * - Harici .glb, .gltf, .obj, .stl dosyaları + prosedürel 3D mimari modeller
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { PVC_FOILS } from './products.js?v=4';

export class PVC3DEngine {
  constructor(container, options = {}) {
    this.container = container;
    this.options = {
      autoRotate: options.autoRotate ?? false,
      backgroundColor: options.backgroundColor ?? null,
      showGrid: options.showGrid ?? true,
      enableZoom: options.enableZoom ?? true,
      cameraDistance: options.cameraDistance ?? 3.5,
      onUserInteract: options.onUserInteract ?? null,
      ...options
    };

    this.scene = new THREE.Scene();
    if (this.options.backgroundColor) {
      this.scene.background = new THREE.Color(this.options.backgroundColor);
    }

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 260);

    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(2.1, 1.15, this.options.cameraDistance);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: !this.options.backgroundColor,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.touchAction = 'none';
    this.renderer.domElement.style.outline = 'none';
    this.renderer.domElement.style.display = 'block';

    container.innerHTML = '';
    container.appendChild(this.renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Tam 360° serbest mouse gezintisi
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.enableRotate = true;
    this.controls.enablePan = true;
    this.controls.enableZoom = this.options.enableZoom;
    this.controls.screenSpacePanning = true;
    this.controls.autoRotate = this.options.autoRotate;
    this.controls.autoRotateSpeed = 0.9;
    this.controls.minDistance = 1.0;
    this.controls.maxDistance = 10;
    this.controls.minPolarAngle = 0.05;
    this.controls.maxPolarAngle = Math.PI - 0.05;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN
    };

    // Kullanıcı mouse ile dokunduğunda otomatik dönüşü durdur ki gezintiye engel olmasın
    this.controls.addEventListener('start', () => {
      if (this.controls.autoRotate) {
        this.controls.autoRotate = false;
        if (typeof this.options.onUserInteract === 'function') {
          this.options.onUserInteract();
        }
      }
    });

    this.setupLighting();
    if (this.options.showGrid) {
      this.setupStageFloor();
    }

    this.modelRoot = new THREE.Group();
    this.scene.add(this.modelRoot);

    this.pvcMeshes = [];
    this.allMeshes = [];
    this.explodeItems = [];
    this.movableRig = null;

    this.currentFoilId = 'anthracite';
    this.isOpen = false;
    this.openProgress = 0;
    this.explodeFactor = 0;
    this.targetExplodeFactor = 0;
    this.isWireframe = false;
    this.woodTextureCache = new Map();

    this._onResize = this.handleResize.bind(this);
    window.addEventListener('resize', this._onResize);

    this.clock = new THREE.Clock();
    this.animating = true;
    this.animate();
  }

  setupLighting() {
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4.5, 6.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef2f6, 0.9);
    fillLight.position.set(-4.5, 2.5, 3.5);
    this.scene.add(fillLight);

    const backLight = new THREE.DirectionalLight(0xf8fafc, 0.75);
    backLight.position.set(-2, 3, -5);
    this.scene.add(backLight);
  }

  setupStageFloor() {
    const grid = new THREE.GridHelper(10, 20, 0xcbd5e1, 0xe2e8f0);
    grid.position.y = -1.25;
    grid.material.opacity = 0.55;
    grid.material.transparent = true;
    this.scene.add(grid);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 10),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.245;
    shadowPlane.receiveShadow = true;
    this.scene.add(shadowPlane);
  }

  handleResize() {
    if (!this.container) return;
    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 260);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  getWoodGrainTexture(baseHex, darkHex) {
    const key = `${baseHex}-${darkHex}`;
    if (this.woodTextureCache.has(key)) return this.woodTextureCache.get(key);

    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = darkHex;
    ctx.globalAlpha = 0.28;
    for (let i = 0; i < 65; i++) {
      ctx.beginPath();
      const y = (i / 65) * 256;
      ctx.lineWidth = 1 + (i % 3);
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + Math.sin(i) * 8, 170, y - Math.cos(i) * 8, 256, y);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    texture.colorSpace = THREE.SRGBColorSpace;
    this.woodTextureCache.set(key, texture);
    return texture;
  }

  createPVCMaterial(foilId) {
    const foil = PVC_FOILS[foilId] || PVC_FOILS.anthracite;
    const matOptions = {
      color: new THREE.Color(foil.woodGrain ? '#FFFFFF' : foil.hex),
      roughness: foil.roughness,
      metalness: foil.metalness,
      wireframe: this.isWireframe
    };
    if (foil.woodGrain) {
      matOptions.map = this.getWoodGrainTexture(foil.hex, foil.grainDark || '#3B2212');
    }
    return new THREE.MeshStandardMaterial(matOptions);
  }

  createMaterials(foilId) {
    return {
      pvc: this.createPVCMaterial(foilId),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0xcbe4f5,
        transparent: true,
        opacity: 0.44,
        roughness: 0.06,
        metalness: 0.05,
        reflectivity: 0.9,
        ior: 1.52,
        side: THREE.DoubleSide,
        wireframe: this.isWireframe
      }),
      frostedGlass: new THREE.MeshPhysicalMaterial({
        color: 0xe2ecf5,
        transparent: true,
        opacity: 0.72,
        roughness: 0.45,
        metalness: 0.04,
        side: THREE.DoubleSide,
        wireframe: this.isWireframe
      }),
      gasket: new THREE.MeshStandardMaterial({
        color: 0x181c20,
        roughness: 0.85,
        metalness: 0.05,
        wireframe: this.isWireframe
      }),
      steel: new THREE.MeshStandardMaterial({
        color: 0x64748b,
        roughness: 0.32,
        metalness: 0.82,
        wireframe: this.isWireframe
      }),
      darkSteel: new THREE.MeshStandardMaterial({
        color: 0x1f242b,
        roughness: 0.42,
        metalness: 0.72,
        wireframe: this.isWireframe
      }),
      hardware: new THREE.MeshStandardMaterial({
        color: 0xdbe2ea,
        roughness: 0.22,
        metalness: 0.9,
        wireframe: this.isWireframe
      })
    };
  }

  clearSceneModel() {
    while (this.modelRoot.children.length > 0) {
      this.modelRoot.remove(this.modelRoot.children[0]);
    }
    this.pvcMeshes = [];
    this.allMeshes = [];
    this.explodeItems = [];
    this.movableRig = null;
    this.isOpen = false;
    this.openProgress = 0;
  }

  registerMesh(mesh, { isPVC = false, explodeOffset = null } = {}) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.allMeshes.push(mesh);
    if (isPVC) this.pvcMeshes.push(mesh);
    if (explodeOffset) {
      this.explodeItems.push({
        object: mesh,
        basePos: mesh.position.clone(),
        offset: explodeOffset
      });
    }
    return mesh;
  }

  async loadProduct(product, basePath = '../') {
    this.clearSceneModel();
    this.currentFoilId = product.defaultFoil || 'anthracite';

    if (product.modelFile) {
      const url = `${basePath}models/${product.modelFile}`;
      try {
        await this.loadModelFromUrl(url);
        return { source: 'file', url };
      } catch (err) {
        console.warn(`Harici model yüklenemedi (${url}), prosedürel model kullanılıyor:`, err);
      }
    }

    this.buildProceduralModel(product.proceduralType, this.currentFoilId);
    this.fitCameraToModel();
    return { source: 'procedural' };
  }

  async loadModelFromUrl(url) {
    const ext = url.split('.').pop().toLowerCase().split('?')[0];
    this.clearSceneModel();

    if (ext === 'glb' || ext === 'gltf') {
      const loader = new GLTFLoader();
      const gltf = await loader.loadAsync(url);
      this.prepareExternalObject(gltf.scene);
    } else if (ext === 'obj') {
      const loader = new OBJLoader();
      const obj = await loader.loadAsync(url);
      this.prepareExternalObject(obj);
    } else if (ext === 'stl') {
      const loader = new STLLoader();
      const geometry = await loader.loadAsync(url);
      const mesh = new THREE.Mesh(geometry, this.createPVCMaterial(this.currentFoilId));
      this.prepareExternalObject(mesh);
    } else {
      throw new Error(`Desteklenmeyen 3D format: .${ext}`);
    }
  }

  async loadCustomFile(file) {
    const ext = file.name.split('.').pop().toLowerCase();
    const blobUrl = URL.createObjectURL(file);
    try {
      this.clearSceneModel();
      if (ext === 'glb' || ext === 'gltf') {
        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(blobUrl);
        this.prepareExternalObject(gltf.scene);
      } else if (ext === 'obj') {
        const loader = new OBJLoader();
        const obj = await loader.loadAsync(blobUrl);
        this.prepareExternalObject(obj);
      } else if (ext === 'stl') {
        const loader = new STLLoader();
        const geometry = await loader.loadAsync(blobUrl);
        const mesh = new THREE.Mesh(geometry, this.createPVCMaterial(this.currentFoilId));
        this.prepareExternalObject(mesh);
      } else {
        throw new Error('Lütfen .glb, .gltf, .obj veya .stl formatında bir dosya yükleyin.');
      }
      return { fileName: file.name, format: ext.toUpperCase() };
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  }

  prepareExternalObject(object) {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.2 / maxDim;

    object.scale.multiplyScalar(scale);
    object.position.sub(center.multiplyScalar(scale));

    object.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        this.allMeshes.push(child);
        if (!child.material) {
          child.material = this.createPVCMaterial(this.currentFoilId);
          this.pvcMeshes.push(child);
        }
      }
    });

    this.modelRoot.add(object);
    this.fitCameraToModel();
  }

  fitCameraToModel() {
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  // =========================================================================
  // Prosedürel Mimari 3D Modeller (PVC + Çelik + Cam Balkon)
  // =========================================================================

  buildBoxFrame(parent, w, h, depth, thickness, mat, explodeZ = 0, isPVC = true) {
    const parts = [
      { pos: [0, h / 2 - thickness / 2, 0], size: [w, thickness, depth] },
      { pos: [0, -h / 2 + thickness / 2, 0], size: [w, thickness, depth] },
      { pos: [-w / 2 + thickness / 2, 0, 0], size: [thickness, h - thickness * 2, depth] },
      { pos: [w / 2 - thickness / 2, 0, 0], size: [thickness, h - thickness * 2, depth] }
    ];
    parts.forEach((p) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...p.size), mat);
      mesh.position.set(...p.pos);
      this.registerMesh(mesh, {
        isPVC,
        explodeOffset: explodeZ ? new THREE.Vector3(0, 0, explodeZ) : null
      });
      parent.add(mesh);
    });
  }

  buildProceduralModel(type, foilId) {
    const mats = this.createMaterials(foilId);
    switch (type) {
      case 'aluminum-window':
        this.buildAluminumWindow(mats);
        break;
      case 'shower-cabin':
        this.buildShowerCabin(mats);
        break;
      case 'steel-door':
        this.buildSteelDoor(mats);
        break;
      case 'steel-partition':
        this.buildSteelPartition(mats);
        break;
      case 'glass-balcony':
        this.buildGlassBalcony(mats);
        break;
      case 'sliding-door':
        this.buildSlidingDoor(mats);
        break;
      case 'shutter-window':
        this.buildShutterWindow(mats);
        break;
      case 'profile-section':
        this.buildProfileSection(mats);
        break;
      case 'casement-window':
      default:
        this.buildCasementWindow(mats);
        break;
    }
  }

  buildAluminumWindow(mats) {
    const group = new THREE.Group();
    const W = 2.1, H = 1.9, D = 0.1, T = 0.068;

    // İnce Isı Kırımlı Alüminyum Dış Kasa
    this.buildBoxFrame(group, W, H, D, T, mats.pvc, -0.22);

    // İki Alüminyum Kayıt
    [-0.32, 0.36].forEach((xPos) => {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.055, H - T * 2, D), mats.pvc);
      mullion.position.set(xPos, 0, 0);
      this.registerMesh(mullion, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, -0.15) });
      group.add(mullion);
    });

    // Sol ve Orta Sabit Camlar
    const leftGlass = new THREE.Mesh(new THREE.BoxGeometry(0.64, H - T * 2 - 0.04, 0.028), mats.glass);
    leftGlass.position.set(-0.67, 0, 0);
    this.registerMesh(leftGlass, { explodeOffset: new THREE.Vector3(-0.2, 0, 0.25) });
    group.add(leftGlass);

    const midGlass = new THREE.Mesh(new THREE.BoxGeometry(0.62, H - T * 2 - 0.04, 0.028), mats.glass);
    midGlass.position.set(0.02, 0, 0);
    this.registerMesh(midGlass, { explodeOffset: new THREE.Vector3(0, 0, 0.25) });
    group.add(midGlass);

    // Sağ Açılır Alüminyum Kanat
    const sashW = 0.62, sashH = H - T * 1.8;
    const sashPivot = new THREE.Group();
    sashPivot.position.set(W / 2 - T / 2, 0, 0.03);

    const sashContainer = new THREE.Group();
    sashContainer.position.set(-sashW / 2 - 0.02, 0, 0);
    this.buildBoxFrame(sashContainer, sashW, sashH, 0.075, 0.055, mats.pvc, 0.25);

    const rightGlass = new THREE.Mesh(new THREE.BoxGeometry(sashW - 0.1, sashH - 0.1, 0.026), mats.glass);
    this.registerMesh(rightGlass, { explodeOffset: new THREE.Vector3(0, 0, 0.45) });
    sashContainer.add(rightGlass);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.035), mats.hardware);
    handle.position.set(-sashW / 2 + 0.035, 0, 0.055);
    this.registerMesh(handle, { explodeOffset: new THREE.Vector3(0, 0, 0.65) });
    sashContainer.add(handle);

    sashPivot.add(sashContainer);
    group.add(sashPivot);
    this.movableRig = { type: 'swing', target: sashPivot };
    this.modelRoot.add(group);
  }

  buildShowerCabin(mats) {
    const group = new THREE.Group();
    const W = 1.6, H = 2.05, D = 0.9;

    // Akrilik Duş Teknesi / Mermerit Baza
    const tray = new THREE.Mesh(new THREE.BoxGeometry(W + 0.08, 0.1, D + 0.08), mats.frostedGlass);
    tray.position.set(0, -H / 2 + 0.05, 0);
    this.registerMesh(tray, { explodeOffset: new THREE.Vector3(0, -0.2, 0) });
    group.add(tray);

    // Arka Yan Duvar Camı
    const sideGlass = new THREE.Mesh(new THREE.BoxGeometry(0.022, H - 0.12, D), mats.glass);
    sideGlass.position.set(-W / 2, 0.04, 0);
    this.registerMesh(sideGlass, { explodeOffset: new THREE.Vector3(-0.35, 0, 0) });
    group.add(sideGlass);

    // Üst & Alt Raylar + Dikme Profiller
    [H / 2 - 0.02, -H / 2 + 0.12].forEach((yPos, idx) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(W, 0.045, 0.05), mats.pvc);
      rail.position.set(0, yPos, D / 2);
      this.registerMesh(rail, { isPVC: true, explodeOffset: new THREE.Vector3(0, idx === 0 ? 0.25 : -0.15, 0.2) });
      group.add(rail);
    });
    [-W / 2, W / 2].forEach((xPos) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.045, H - 0.1, 0.045), mats.pvc);
      post.position.set(xPos, 0.04, D / 2);
      this.registerMesh(post, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, 0.15) });
      group.add(post);
    });

    // Sabit Ön Cam
    const fixedFront = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - 0.03, H - 0.2, 0.02), mats.glass);
    fixedFront.position.set(-W / 4, 0.04, D / 2 - 0.015);
    this.registerMesh(fixedFront, { explodeOffset: new THREE.Vector3(0, 0, 0.35) });
    group.add(fixedFront);

    // Kayar Duşakabin Kapısı
    const slidingDoor = new THREE.Group();
    slidingDoor.position.set(W / 4, 0.04, D / 2 + 0.02);
    const doorPane = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - 0.02, H - 0.2, 0.022), mats.glass);
    this.registerMesh(doorPane, { explodeOffset: new THREE.Vector3(0, 0, 0.55) });
    slidingDoor.add(doorPane);

    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 16), mats.hardware);
    knob.rotation.x = Math.PI / 2;
    knob.position.set(-W / 4 + 0.09, 0, 0.025);
    this.registerMesh(knob, { explodeOffset: new THREE.Vector3(0, 0, 0.72) });
    slidingDoor.add(knob);

    group.add(slidingDoor);
    this.movableRig = { type: 'slide', target: slidingDoor, baseX: slidingDoor.position.x };
    this.modelRoot.add(group);
  }

  buildCasementWindow(mats) {
    const group = new THREE.Group();
    const W = 1.9, H = 2.0, D = 0.14, T = 0.11;

    this.buildBoxFrame(group, W, H, D, T, mats.pvc, -0.25);

    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.1, H - T * 2, D), mats.pvc);
    this.registerMesh(mullion, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, -0.25) });
    group.add(mullion);

    const leftGlass = new THREE.Mesh(new THREE.BoxGeometry(0.76, H - T * 2 - 0.08, 0.04), mats.glass);
    leftGlass.position.set(-0.46, 0, 0);
    this.registerMesh(leftGlass, { explodeOffset: new THREE.Vector3(-0.22, 0, 0.22) });
    group.add(leftGlass);

    const gasketFrame = new THREE.Group();
    this.buildBoxFrame(gasketFrame, 0.8, H - T * 2 - 0.04, 0.06, 0.018, mats.gasket, 0.1, false);
    gasketFrame.position.set(-0.46, 0, 0);
    group.add(gasketFrame);

    const sashPivot = new THREE.Group();
    sashPivot.position.set(0.9 - T / 2, 0, 0.04);

    const sashContainer = new THREE.Group();
    sashContainer.position.set(-(0.9 - T) / 2 - 0.02, 0, 0);

    const sashW = 0.86, sashH = H - T * 1.6;
    this.buildBoxFrame(sashContainer, sashW, sashH, 0.1, 0.085, mats.pvc, 0.3);

    [-0.018, 0, 0.018].forEach((zOff, idx) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(sashW - 0.16, sashH - 0.16, 0.008), mats.glass);
      pane.position.set(0, 0, zOff);
      this.registerMesh(pane, { explodeOffset: new THREE.Vector3(0, 0, 0.45 + idx * 0.18) });
      sashContainer.add(pane);
    });

    const handleGroup = new THREE.Group();
    handleGroup.position.set(-sashW / 2 + 0.045, 0, 0.075);
    const rosette = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.08, 0.02), mats.hardware);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.16, 0.024), mats.hardware);
    lever.position.set(0, -0.07, 0.025);
    handleGroup.add(rosette, lever);
    this.registerMesh(rosette, { explodeOffset: new THREE.Vector3(0, 0, 0.85) });
    this.registerMesh(lever, { explodeOffset: new THREE.Vector3(0, 0, 0.85) });
    sashContainer.add(handleGroup);

    sashPivot.add(sashContainer);
    group.add(sashPivot);

    this.movableRig = { type: 'swing', target: sashPivot };
    this.modelRoot.add(group);
  }

  buildSteelDoor(mats) {
    const group = new THREE.Group();
    const W = 1.24, H = 2.26, D = 0.18, T = 0.11;

    // Ağır DKP Çelik Kasa
    this.buildBoxFrame(group, W, H, D, T, mats.darkSteel, -0.25, false);

    // Çelik Eşik & Kilit Karşılığı
    const threshold = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.025, D + 0.02), mats.steel);
    threshold.position.set(0, -H / 2 + 0.015, 0);
    this.registerMesh(threshold, { explodeOffset: new THREE.Vector3(0, -0.18, 0) });
    group.add(threshold);

    // Kapı Kanadı Pivot
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-W / 2 + T, 0, 0.025);

    const doorBody = new THREE.Group();
    doorBody.position.set((W - T * 2) / 2, 0, 0);
    const leafW = W - T * 2 - 0.01, leafH = H - T * 1.5;

    // İç Çelik Sac Çekirdek (Patlatılmış görünümde ortaya çıkar!)
    const steelCore = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.03, leafH - 0.03, 0.035), mats.steel);
    this.registerMesh(steelCore, { explodeOffset: new THREE.Vector3(0, 0, 0.12) });
    doorBody.add(steelCore);

    // Ön & Arka Kaplama Paneli (seçilen renk/ahşap ile güncellenir)
    const frontPanel = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.024), mats.pvc);
    frontPanel.position.set(0, 0, 0.036);
    this.registerMesh(frontPanel, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, 0.36) });
    doorBody.add(frontPanel);

    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(leafW, leafH, 0.024), mats.pvc);
    backPanel.position.set(0, 0, -0.036);
    this.registerMesh(backPanel, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, -0.12) });
    doorBody.add(backPanel);

    // Dikey Zırhlı Lamine Cam Detayı
    const glassStrip = new THREE.Mesh(new THREE.BoxGeometry(0.16, leafH - 0.42, 0.105), mats.frostedGlass);
    glassStrip.position.set(-0.2, 0, 0);
    this.registerMesh(glassStrip, { explodeOffset: new THREE.Vector3(0, 0, 0.55) });
    doorBody.add(glassStrip);

    // Yatay Paslanmaz Çelik Derzler
    [-0.5, 0, 0.5].forEach((y) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(leafW - 0.06, 0.016, 0.01), mats.hardware);
      bar.position.set(0, y, 0.052);
      this.registerMesh(bar, { explodeOffset: new THREE.Vector3(0, 0, 0.48) });
      doorBody.add(bar);
    });

    // Paslanmaz Çelik Bar Kol + Çelik Kilit Rozeti
    const pullBar = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 1.25, 16), mats.hardware);
    pullBar.position.set(leafW / 2 - 0.11, 0, 0.11);
    this.registerMesh(pullBar, { explodeOffset: new THREE.Vector3(0, 0, 0.78) });
    doorBody.add(pullBar);

    const lockRosette = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.025, 20), mats.hardware);
    lockRosette.rotation.x = Math.PI / 2;
    lockRosette.position.set(leafW / 2 - 0.18, -0.12, 0.058);
    this.registerMesh(lockRosette, { explodeOffset: new THREE.Vector3(0, 0, 0.65) });
    doorBody.add(lockRosette);

    doorPivot.add(doorBody);
    group.add(doorPivot);
    this.movableRig = { type: 'door', target: doorPivot };
    this.modelRoot.add(group);
  }

  buildSteelPartition(mats) {
    const group = new THREE.Group();
    const W = 2.6, H = 2.15, D = 0.08, T = 0.055;

    // İnce Çelik Dış Çerçeve
    this.buildBoxFrame(group, W, H, D, T, mats.pvc, -0.2, true);

    // Sol ve Sağ Sabit Loft Bölmeleri
    const sideW = 0.75;
    [-W / 2 + sideW / 2, W / 2 - sideW / 2].forEach((xPos, idx) => {
      const glass = new THREE.Mesh(new THREE.BoxGeometry(sideW - 0.04, H - T * 2, 0.018), mats.glass);
      glass.position.set(xPos, 0, 0);
      this.registerMesh(glass, { explodeOffset: new THREE.Vector3(idx === 0 ? -0.25 : 0.25, 0, 0.2) });
      group.add(glass);

      // Yatay İnce Çelik Kayıtlar (3 bölmeli endüstriyel loft görünümü)
      [-0.36, 0.36].forEach((yPos) => {
        const trans = new THREE.Mesh(new THREE.BoxGeometry(sideW - 0.02, 0.032, D), mats.pvc);
        trans.position.set(xPos, yPos, 0);
        this.registerMesh(trans, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, -0.1) });
        group.add(trans);
      });
    });

    // Dikey Çelik Dikmeler
    [-W / 2 + sideW, W / 2 - sideW].forEach((xPos) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, H - T * 2, D), mats.pvc);
      post.position.set(xPos, 0, 0);
      this.registerMesh(post, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, -0.2) });
      group.add(post);
    });

    // Orta Açılır Çelik Kapı Kanadı
    const doorW = W - sideW * 2 - 0.06;
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-doorW / 2, 0, 0.01);

    const doorCenter = new THREE.Group();
    doorCenter.position.set(doorW / 2, 0, 0);

    this.buildBoxFrame(doorCenter, doorW, H - T * 2, 0.065, 0.048, mats.pvc, 0.25, true);
    const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.09, H - T * 2 - 0.09, 0.018), mats.glass);
    this.registerMesh(doorGlass, { explodeOffset: new THREE.Vector3(0, 0, 0.45) });
    doorCenter.add(doorGlass);

    [-0.36, 0.36].forEach((yPos) => {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(doorW - 0.04, 0.028, 0.065), mats.pvc);
      bar.position.set(0, yPos, 0);
      this.registerMesh(bar, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, 0.35) });
      doorCenter.add(bar);
    });

    // Çelik Kapı Kolu
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.022, 0.045), mats.hardware);
    handle.position.set(doorW / 2 - 0.09, -0.05, 0.045);
    this.registerMesh(handle, { explodeOffset: new THREE.Vector3(0, 0, 0.65) });
    doorCenter.add(handle);

    doorPivot.add(doorCenter);
    group.add(doorPivot);
    this.movableRig = { type: 'door', target: doorPivot };
    this.modelRoot.add(group);
  }

  buildGlassBalcony(mats) {
    const group = new THREE.Group();
    const W = 2.6, H = 1.9, D = 0.1;

    // Üst & Alt Taşıyıcı Raylar
    [H / 2 - 0.04, -H / 2 + 0.04].forEach((yPos, idx) => {
      const track = new THREE.Mesh(new THREE.BoxGeometry(W, 0.08, D), mats.pvc);
      track.position.set(0, yPos, 0);
      this.registerMesh(track, { isPVC: true, explodeOffset: new THREE.Vector3(0, idx === 0 ? 0.25 : -0.25, 0) });
      group.add(track);
    });

    // 4 Temperli Cam Kanat
    const panelsGroup = new THREE.Group();
    const paneW = (W - 0.08) / 4;
    const paneH = H - 0.16;
    this.balconyPanels = [];

    for (let i = 0; i < 4; i++) {
      const pivot = new THREE.Group();
      const xStart = -W / 2 + 0.04 + i * paneW;
      pivot.position.set(xStart, 0, 0);

      const pane = new THREE.Mesh(new THREE.BoxGeometry(paneW - 0.015, paneH, 0.024), mats.glass);
      pane.position.set(paneW / 2, 0, 0);
      this.registerMesh(pane, { explodeOffset: new THREE.Vector3(0, 0, 0.15 + i * 0.12) });
      pivot.add(pane);

      // Alt/Üst Baza Profili
      [-paneH / 2 + 0.025, paneH / 2 - 0.025].forEach((y) => {
        const cap = new THREE.Mesh(new THREE.BoxGeometry(paneW - 0.01, 0.05, 0.036), mats.steel);
        cap.position.set(paneW / 2, y, 0);
        this.registerMesh(cap, { explodeOffset: new THREE.Vector3(0, 0, 0.15 + i * 0.12) });
        pivot.add(cap);
      });

      this.balconyPanels.push({ pivot, baseX: xStart, index: i });
      panelsGroup.add(pivot);
    }

    group.add(panelsGroup);
    this.movableRig = { type: 'balcony', target: panelsGroup };
    this.modelRoot.add(group);
  }

  buildSlidingDoor(mats) {
    const group = new THREE.Group();
    const W = 2.8, H = 2.05, D = 0.2, T = 0.1;

    this.buildBoxFrame(group, W, H, D, T, mats.pvc, -0.25);

    const rail = new THREE.Mesh(new THREE.BoxGeometry(W - 0.1, 0.03, D + 0.02), mats.steel);
    rail.position.set(0, -H / 2 + 0.02, 0);
    this.registerMesh(rail, { explodeOffset: new THREE.Vector3(0, -0.2, 0) });
    group.add(rail);

    const leftLeaf = new THREE.Group();
    leftLeaf.position.set(-W / 4 + 0.03, 0, -0.035);
    this.buildBoxFrame(leftLeaf, W / 2 - 0.06, H - T * 1.8, 0.08, 0.08, mats.pvc, -0.1);
    const leftGlass = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - 0.22, H - 0.34, 0.03), mats.glass);
    this.registerMesh(leftGlass, { explodeOffset: new THREE.Vector3(0, 0, 0.15) });
    leftLeaf.add(leftGlass);
    group.add(leftLeaf);

    const rightLeaf = new THREE.Group();
    rightLeaf.position.set(W / 4 - 0.03, 0, 0.045);
    this.buildBoxFrame(rightLeaf, W / 2 - 0.06, H - T * 1.8, 0.085, 0.08, mats.pvc, 0.25);
    const rightGlass = new THREE.Mesh(new THREE.BoxGeometry(W / 2 - 0.22, H - 0.34, 0.03), mats.glass);
    this.registerMesh(rightGlass, { explodeOffset: new THREE.Vector3(0, 0, 0.5) });
    rightLeaf.add(rightGlass);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.26, 0.04), mats.hardware);
    handle.position.set(-(W / 2 - 0.06) / 2 + 0.04, -0.05, 0.06);
    this.registerMesh(handle, { explodeOffset: new THREE.Vector3(0, 0, 0.7) });
    rightLeaf.add(handle);

    group.add(rightLeaf);
    this.movableRig = { type: 'slide', target: rightLeaf, baseX: rightLeaf.position.x };
    this.modelRoot.add(group);
  }

  buildShutterWindow(mats) {
    const group = new THREE.Group();
    const W = 1.65, H = 1.65, D = 0.15, T = 0.1;

    const boxMesh = new THREE.Mesh(new THREE.BoxGeometry(W, 0.34, 0.24), mats.pvc);
    boxMesh.position.set(0, H / 2 + 0.17, 0.02);
    this.registerMesh(boxMesh, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0.25, 0) });
    group.add(boxMesh);

    this.buildBoxFrame(group, W, H, D, T, mats.pvc, -0.2);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(W - T * 2, H - T * 2, 0.03), mats.glass);
    this.registerMesh(glass, { explodeOffset: new THREE.Vector3(0, 0, 0.25) });
    group.add(glass);

    const slatsGroup = new THREE.Group();
    slatsGroup.position.set(0, H / 2, 0);
    for (let i = 0; i < 14; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(W - 0.14, 0.08, 0.022), mats.pvc);
      slat.position.set(0, -0.08 - i * 0.095, 0.1);
      this.registerMesh(slat, { isPVC: true, explodeOffset: new THREE.Vector3(0, 0, 0.55) });
      slatsGroup.add(slat);
    }
    group.add(slatsGroup);
    this.movableRig = { type: 'shutter', target: slatsGroup };
    this.modelRoot.add(group);
  }

  buildProfileSection(mats) {
    const group = new THREE.Group();
    const length = 1.65;

    const outerBlock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, length), mats.pvc);
    outerBlock.position.set(-0.18, 0, 0);
    this.registerMesh(outerBlock, { isPVC: true, explodeOffset: new THREE.Vector3(-0.32, 0, 0) });
    group.add(outerBlock);

    for (let i = 0; i < 6; i++) {
      const chamber = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.16, length + 0.01), mats.gasket);
      chamber.position.set(-0.34 + (i % 3) * 0.08, i < 3 ? 0.16 : -0.16, 0);
      this.registerMesh(chamber, { explodeOffset: new THREE.Vector3(-0.18, 0, 0.15) });
      group.add(chamber);
    }

    const steelCore = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.28, length + 0.15), mats.steel);
    steelCore.position.set(-0.08, 0, 0.05);
    this.registerMesh(steelCore, { explodeOffset: new THREE.Vector3(0, 0.35, 0.25) });
    group.add(steelCore);

    [-0.22, 0, 0.22].forEach((y, idx) => {
      const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, length + 0.1, 12), mats.gasket);
      seal.rotation.x = Math.PI / 2;
      seal.position.set(0.07, y, 0.03);
      this.registerMesh(seal, { explodeOffset: new THREE.Vector3(0.18, idx * 0.08 - 0.08, 0.2) });
      group.add(seal);
    });

    [0.2, 0.28, 0.36].forEach((x, idx) => {
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.85, length - 0.05), mats.glass);
      pane.position.set(x, 0.12, 0);
      this.registerMesh(pane, { explodeOffset: new THREE.Vector3(0.35 + idx * 0.14, 0, 0) });
      group.add(pane);
    });

    const bead = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, length), mats.pvc);
    bead.position.set(0.14, -0.22, 0);
    this.registerMesh(bead, { isPVC: true, explodeOffset: new THREE.Vector3(0.25, -0.25, 0) });
    group.add(bead);

    group.rotation.y = 0.45;
    this.movableRig = { type: 'section', target: group };
    this.modelRoot.add(group);
  }

  // =========================================================================
  // Etkileşim & Kontrol Metodları
  // =========================================================================

  setFoil(foilId) {
    this.currentFoilId = foilId;
    const newMat = this.createPVCMaterial(foilId);
    this.pvcMeshes.forEach((mesh) => {
      mesh.material = newMat;
    });
  }

  setAutoRotate(enabled) {
    this.controls.autoRotate = enabled;
  }

  setWireframe(enabled) {
    this.isWireframe = enabled;
    this.allMeshes.forEach((mesh) => {
      if (mesh.material) {
        mesh.material.wireframe = enabled;
      }
    });
  }

  setOpenState(open) {
    this.isOpen = open;
  }

  setExplodeFactor(val) {
    this.targetExplodeFactor = Math.max(0, Math.min(1, val));
  }

  setCameraPreset(preset) {
    const dist = this.options.cameraDistance;
    const presets = {
      front: [0, 0.1, dist],
      iso: [dist * 0.62, dist * 0.35, dist * 0.8],
      side: [dist, 0.15, 0.05],
      top: [0.01, dist * 1.05, 0.5]
    };
    const pos = presets[preset] || presets.iso;
    this.camera.position.set(...pos);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
  }

  animate() {
    if (!this.animating) return;
    requestAnimationFrame(() => this.animate());

    const delta = Math.min(this.clock.getDelta(), 0.05);

    this.explodeFactor += (this.targetExplodeFactor - this.explodeFactor) * Math.min(1, delta * 8);
    this.explodeItems.forEach((item) => {
      item.object.position.copy(item.basePos).addScaledVector(item.offset, this.explodeFactor);
    });

    const targetOpen = this.isOpen ? 1 : 0;
    this.openProgress += (targetOpen - this.openProgress) * Math.min(1, delta * 6);

    if (this.movableRig) {
      const { type, target, baseX } = this.movableRig;
      if (type === 'swing') {
        target.rotation.y = this.openProgress * 0.88;
      } else if (type === 'door') {
        target.rotation.y = -this.openProgress * 0.95;
      } else if (type === 'slide') {
        target.position.x = baseX - this.openProgress * 1.05;
      } else if (type === 'shutter') {
        target.scale.y = 1 - this.openProgress * 0.88;
      } else if (type === 'balcony' && this.balconyPanels) {
        this.balconyPanels.forEach(({ pivot, baseX: bx, index }) => {
          const foldAngle = this.openProgress * (index % 2 === 0 ? 1.25 : -1.25);
          pivot.rotation.y = foldAngle;
          pivot.position.x = bx - this.openProgress * index * 0.35;
        });
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.animating = false;
    window.removeEventListener('resize', this._onResize);
    this.controls.dispose();
    this.renderer.dispose();
  }
}
