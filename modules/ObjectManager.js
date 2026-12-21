import * as THREE from 'three';

export class ObjectManager {
  constructor(scene, reticle, loader) {
    this.scene = scene;
    this.reticle = reticle;
    this.loader = loader;
    this.current = null;
    this.rotating = false;
    this._tmpScale = new THREE.Vector3();
    this.onStateChange = null; // колбэк для UI
  }

  spawn(type = 'box') {
    if (!this.reticle.mesh.visible) return;
    this.remove();
    const mesh = this.loader.createPrimitive(type);
    this.reticle.mesh.matrix.decompose(mesh.position, mesh.quaternion, this._tmpScale);
    mesh.scale.set(1, 1, 1);
    mesh.position.y += 0.1; // компенсация смещения геометрии
    this.scene.add(mesh);
    this.current = mesh;
    this.reticle.mesh.visible = false;
    this.rotating = false;
    this.onStateChange?.();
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
    this.onStateChange?.();
    return this.rotating;
  }

  setModel(type) {
    if (!this.current) return;
    const { position, quaternion } = this.current;
    const color = this.current.material.color.clone();
    const mesh = this.loader.createPrimitive(type);
    mesh.position.copy(position);
    mesh.quaternion.copy(quaternion);
    mesh.material.color.copy(color);
    this.scene.remove(this.current);
    this.current.geometry?.dispose?.();
    this.current.material?.dispose?.();
    this.scene.add(mesh);
    this.current = mesh;
  }

  update(delta) {
    if (this.rotating && this.current) {
      this.current.rotation.y += delta * 2;
    }
  }
}
