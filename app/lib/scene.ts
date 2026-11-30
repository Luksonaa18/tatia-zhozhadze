import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';


const BASE_ROTATION_Y = 0;

export interface SceneApi {
  rig: THREE.Group;  
  spin: THREE.Group;  
  invalidate: () => void;
  dispose: () => void;
}

export async function createScene(canvas: HTMLCanvasElement, url: string): Promise<SceneApi> {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75); 
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: dpr < 2,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 7);

  
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envRT.texture;
  pmrem.dispose();
  const key = new THREE.DirectionalLight(0xffffff, 1.4);
  key.position.set(3, 4, 5);
  scene.add(key);

  const gltf = await new GLTFLoader().loadAsync(url);
  const model = gltf.scene;
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const k = 2.6 / Math.max(size.x, size.y, size.z);
  model.scale.setScalar(k);
  model.position.copy(center).multiplyScalar(-k);
  model.rotation.y = BASE_ROTATION_Y;

  const spin = new THREE.Group();
  const rig = new THREE.Group();
  spin.add(model);
  rig.add(spin);
  scene.add(rig);

  
  let dirty = true;
  let raf = 0;
  const invalidate = () => { dirty = true; };
  const loop = () => {
    if (dirty) { renderer.render(scene, camera); dirty = false; }
    raf = requestAnimationFrame(loop);
  };
  loop();

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    invalidate();
  };
  resize();
  window.addEventListener('resize', resize);

  const dispose = () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      ([] as THREE.Material[]).concat(mesh.material).forEach((m) => {
        Object.values(m).forEach((v) => (v as THREE.Texture)?.isTexture && (v as THREE.Texture).dispose());
        m.dispose();
      });
    });
    envRT.dispose();
    renderer.dispose();
  };

  return { rig, spin, invalidate, dispose };
}