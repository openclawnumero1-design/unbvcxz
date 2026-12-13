import * as THREE from 'three';

export class Fans {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.fanBlades = [];
    this.time = 0;
  }
  build() {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    const positions = [
      [0, 3.8, 0.9],
      [-1.1, 2.1, 0],
      [1.1, 2.1, 0],
    ];
    positions.forEach((p, idx) => {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 8, 24), frameMat);
      frame.position.set(p[0], p[1], p[2]);
      if (idx === 0) frame.rotation.x = Math.PI / 2;
      this.group.add(frame);
      this.meshes.push(frame);

      const fan = new THREE.Group();
      fan.position.set(p[0], p[1], p[2]);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 12), frameMat);
      fan.add(hub);
      for (let i = 0; i < 7; i++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.01), new THREE.MeshStandardMaterial({ color: 0x222222 }));
        blade.position.set(0, 0.11, 0);
        blade.rotation.z = (i / 7) * Math.PI * 2;
        fan.add(blade);
      }
      this.group.add(fan);
      this.fanBlades.push(fan);
    });
    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
    this.fanBlades.forEach((f, i) => {
      f.rotation.z += dt * (10 + i * 2);
    });
  }
}
