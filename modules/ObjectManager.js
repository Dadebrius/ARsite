import * as THREE from 'three';
import { ModelLoader } from './ModelLoader.js';

export class ObjectManager {
  constructor(scene, reticle, loader) {
    this.scene = scene;
    this.reticle = reticle;
    this.loader = loader;
    this.current = null;        // текущий объект
    this.rotating = false;
    this._tmpScale = new THREE.Vector3();
  }

  spawn(type = 'box') {
    if (!this.reticle.mesh.visible) return;
    this.remove();
    const mesh = this.loader.createPrimitive(type);
    // Позиция/поворот из ретикла, масштаб — 1
    this.reticle.mesh.matrix.decompose(mesh.position, mesh.quaternion, this._tmpScale);
    mesh.scale.set(1, 1, 1);
    this.scene.add(mesh);
    this.current = mesh;
    this.reticle.mesh.visible = false;
  }

  remove() {
    if (this.current) {
      this.scene.remove(this.current);
      this.current.geometry?.dispose?.();
      this.current.material?.dispose?.();
      this.current = null;
    }
  }

  setColor(hex) {
    if (this.current?.material) {
      this.current.material.color.set(hex);
      this.current.material.needsUpdate = true;
    }
  }

  toggleRotation() {
    this.rotating = !this.rotating;
    return this.rotating;
  }

  async setModel(type) {
    if (!this.current) return;
    const { position, quaternion } = this.current;
    const mesh = this.loader.createPrimitive(type);
    mesh.position.copy(position);
    mesh.quaternion.copy(quaternion);
    mesh.material.color.copy(this.current.material.color);
    this.scene.remove(this.current);
    this.scene.add(mesh);
    this.current = mesh;
  }

  update(delta) {
    if (this.rotating && this.current) {
      this.current.rotation.y += delta;
    }
  }
}
