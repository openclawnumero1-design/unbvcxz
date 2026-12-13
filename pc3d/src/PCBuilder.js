import * as THREE from 'three';
import { Case } from './parts/Case.js';
import { Motherboard } from './parts/Motherboard.js';
import { CPU } from './parts/CPU.js';
import { Cooler } from './parts/Cooler.js';
import { RAM } from './parts/RAM.js';
import { GPU } from './parts/GPU.js';
import { PSU } from './parts/PSU.js';
import { Storage } from './parts/Storage.js';
import { Fans } from './parts/Fans.js';
import { Cables } from './parts/Cables.js';
import { Monitor } from './parts/Monitor.js';
import { Keyboard } from './parts/Keyboard.js';
import { Mouse } from './parts/Mouse.js';
import { GeneratedAssembly } from './GeneratedAssembly.js';

export class PCBuilder {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.parts = {};
    this.time = 0;
  }
  build() {
    this.parts.case = new Case(this.group);
    this.parts.motherboard = new Motherboard(this.group);
    this.parts.cpu = new CPU(this.group);
    this.parts.cooler = new Cooler(this.group);
    this.parts.ram = new RAM(this.group);
    this.parts.gpu = new GPU(this.group);
    this.parts.psu = new PSU(this.group);
    this.parts.storage = new Storage(this.group);
    this.parts.fans = new Fans(this.group);
    this.parts.cables = new Cables(this.group);
    this.parts.monitor = new Monitor(this.group);
    this.parts.keyboard = new Keyboard(this.group);
    this.parts.mouse = new Mouse(this.group);
    Object.values(this.parts).forEach(p => p.build && p.build());
    this.generated = new GeneratedAssembly(this.group);
  }
  update(dt) {
    this.time += dt;
    Object.values(this.parts).forEach(p => p.update && p.update(dt, this.time));
    if (this.generated) this.generated.update(dt, this.time);
  }
}
