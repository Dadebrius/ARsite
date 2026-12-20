import * as THREE from 'three';

export class Reticle {
  constructor(scene, renderer) {
    this.renderer = renderer;
    this.scene = scene;

    this.mesh = new THREE.Mesh(
      new THREE.RingGeometry(0.15, 0.2, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial()
    );
    this.mesh.matrixAutoUpdate = false;
    this.mesh.visible = false;
    scene.add(this.mesh);

    this.hitTestSource = null;
    this.hitTestSourceRequested = false;

    renderer.xr.getController(0).addEventListener('select', () => this.onSelect && this.onSelect());
    renderer.xr.getController(1).addEventListener('select', () => this.onSelect && this.onSelect());
  }

  update(frame) {
    if (!frame) return;
    const session = this.renderer.xr.getSession();
    const referenceSpace = this.renderer.xr.getReferenceSpace();

    if (!this.hitTestSourceRequested) {
      session.requestReferenceSpace('viewer').then((viewerSpace) => {
        session.requestHitTestSource({ space: viewerSpace }).then((source) => {
          this.hitTestSource = source;
        });
      });
      session.addEventListener('end', () => {
        this.hitTestSourceRequested = false;
        this.hitTestSource = null;
      });
      this.hitTestSourceRequested = true;
    }

    if (this.hitTestSource) {
      const results = frame.getHitTestResults(this.hitTestSource);
      if (results.length) {
        const pose = results[0].getPose(referenceSpace);
        this.mesh.visible = true;
        this.mesh.matrix.fromArray(pose.transform.matrix);
      } else {
        this.mesh.visible = false;
      }
    }
  }
}
