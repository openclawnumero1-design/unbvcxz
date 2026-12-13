import * as THREE from 'three';

export class RAM {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.sticks = [];
    this.time = 0;
  }
  build() {
    const pcb = new THREE.MeshStandardMaterial({ color: 0x1a3a1a });
    const chip = new THREE.MeshStandardMaterial({ color: 0x111111 });
    for (let i = 0; i < 4; i++) {
      const stick = new THREE.Group();
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.02), pcb);
      stick.add(board);
      for (let j = 0; j < 8; j++) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.015), chip);
        c.position.set(0, -0.35 + j * 0.1, 0.015);
        stick.add(c);
      }
      const heat = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.92, 0.04), new THREE.MeshStandardMaterial({ color: 0x3366ff, metalness: 0.6 }));
      heat.position.z = -0.015;
      stick.add(heat);
      stick.position.set(0.5 + i * 0.12, 2.05, -0.6);
      stick.rotation.x = Math.PI / 2;
      this.group.add(stick);
      this.sticks.push(stick);
      this.meshes.push(board);
    }
    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
    this.sticks.forEach((s, i) => {
      s.position.y = 2.05 + Math.sin(t * 0.5 + i) * 0.002;
    });
  }
}
