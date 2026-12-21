import * as THREE from 'three';
import { ARButton } from 'three/addons/webxr/ARButton.js';
import { ARScene } from './modules/ARScene.js';
import { Reticle } from './modules/Reticle.js';
import { ModelLoader } from './modules/ModelLoader.js';
import { ObjectManager } from './modules/ObjectManager.js';
import { UI } from './modules/UI.js';

const arScene = new ARScene();
const { scene, renderer } = arScene;

document.body.appendChild(
  ARButton.createButton(renderer, { requiredFeatures: ['hit-test'] })
);

const reticle = new Reticle(scene, renderer);
const loader = new ModelLoader();
const om = new ObjectManager(scene, reticle, loader);
new UI(om);

// Выбор: спавним объект по ретиклу
reticle.onSelect = () => om.spawn(document.getElementById('sel-model').value);

// Цикл: hit-test + вращение
let prevTime = 0;
arScene.addRenderCallback((timestamp, frame) => {
  reticle.update(frame);
  const delta = prevTime ? (timestamp - prevTime) / 1000 : 0;
  prevTime = timestamp;
  om.update(delta);
});
