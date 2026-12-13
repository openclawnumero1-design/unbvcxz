import * as THREE from 'three';

export class Cooler {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.fan = null;
    this.time = 0;
  }
  build() {
    const base = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.8 });
    const tower = new THREE.BoxGeometry(0.5, 1.4, 0.4);
    const t = new THREE.Mesh(tower, base);
    t.position.set(-0.6, 2.5, -0.4);
    this.group.add(t);
    this.meshes.push(t);

    const finGeo = new THREE.BoxGeometry(0.52, 0.02, 0.42);
    for (let i = 0; i < 30; i++) {
      const fin = new THREE.Mesh(finGeo, base);
      fin.position.set(-0.6, 1.85 + i * 0.045, -0.4);
      this.group.add(fin);
      this.meshes.push(fin);
    }

    const fanGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.05, 32);
    const fanMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    const fan = new THREE.Mesh(fanGeo, fanMat);
    fan.rotation.x = Math.PI / 2;
    fan.position.set(-0.6, 2.5, -0.15);
    this.group.add(fan);
    this.fan = fan;
    this.meshes.push(fan);

    for (let i = 0; i < 7; i++) {
      const blade = new THREE.BoxGeometry(0.05, 0.32, 0.02);
      const bm = new THREE.Mesh(blade, fanMat);
      bm.position.set(0, 0, 0);
      bm.rotation.z = (i / 7) * Math.PI * 2;
      fan.add(bm);
    }

    const heatpipeGeo = new THREE.CylinderGeometry(0.02, 0.02, 1.4, 12);
    const hpMat = new THREE.MeshStandardMaterial({ color: 0xcc9933, metalness: 0.9 });
    for (let i = 0; i < 5; i++) {
      const hp = new THREE.Mesh(heatpipeGeo, hpMat);
      hp.position.set(-0.75 + i * 0.08, 2.5, -0.4);
      this.group.add(hp);
      this.meshes.push(hp);
    }

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
    if (this.fan) this.fan.rotation.z += dt * 12;
  }
}
