import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export class ModelLoader {
  constructor() {
    this.loader = new GLTFLoader();
    this.cache = {};
  }

  // Простые PBR-примитивы
  createPrimitive(type) {
    let geometry;
    if (type === 'cylinder') {
      geometry = new THREE.CylinderGeometry(0.12, 32, 32);
      cylinder.rotation.set(Math.PI / 2, 0, 0);
    }
    else if (type === 'torus') geometry = new THREE.TorusGeometry(0.12, 0.05, 24, 48);
    else geometry = new THREE.BoxGeometry(0.2, 0.2, 0.2).translate(0, 0.1, 0);

    const material = new THREE.MeshStandardMaterial({
      color: 0x4CC3D9,
      roughness: 0.4,
      metalness: 0.6
    });
    return new THREE.Mesh(geometry, material);
  }

  // Загрузка glTF (пример, если нужна внешняя модель)
  loadGLTF(url) {
    if (this.cache[url]) return Promise.resolve(this.cache[url].clone());
    return new Promise((resolve, reject) => {
      this.loader.load(url, (gltf) => {
        this.cache[url] = gltf.scene;
        resolve(gltf.scene.clone());
      }, undefined, reject);
    });
  }
}
