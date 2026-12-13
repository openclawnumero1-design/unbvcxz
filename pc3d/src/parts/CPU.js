import * as THREE from 'three';

export class CPU {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const cpuMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.95, roughness: 0.2 });
    const cpu = new THREE.BoxGeometry(0.38, 0.05, 0.38);
    const m = new THREE.Mesh(cpu, cpuMat);
    m.position.set(-0.6, 1.78, -0.4);
    this.group.add(m);
    this.meshes.push(m);

    const ihs = new THREE.BoxGeometry(0.36, 0.02, 0.36);
    const ihsMat = new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 1.0, roughness: 0.1 });
    const i = new THREE.Mesh(ihs, ihsMat);
    i.position.set(-0.6, 1.815, -0.4);
    this.group.add(i);
    this.meshes.push(i);

    for (let x = 0; x < 8; x++) {
      for (let z = 0; z < 8; z++) {
        const pin = new THREE.CylinderGeometry(0.005, 0.005, 0.06, 6);
        const pm = new THREE.Mesh(pin, cpuMat);
        pm.position.set(-0.78 + x * 0.045, 1.74, -0.58 + z * 0.045);
        this.group.add(pm);
        this.meshes.push(pm);
      }
    }

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
