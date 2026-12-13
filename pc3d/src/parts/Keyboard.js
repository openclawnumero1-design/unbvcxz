import * as THREE from 'three';

export class Keyboard {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.keys = [];
    this.time = 0;
  }
  build() {
    const base = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.5 });
    const keyMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.6), base);
    board.position.set(0, 0.9, 1.5);
    this.group.add(board);
    this.meshes.push(board);

    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 14; c++) {
        const key = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.04, 0.1), keyMat);
        key.position.set(-0.8 + c * 0.125, 0.95, 1.3 + r * 0.12);
        this.group.add(key);
        this.keys.push(key);
        this.meshes.push(key);
      }
    }

    const space = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.1), keyMat);
    space.position.set(0, 0.95, 1.3 + 5 * 0.12);
    this.group.add(space);
    this.keys.push(space);
    this.meshes.push(space);

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
    this.keys.forEach((k, i) => {
      k.position.y = 0.95 + Math.sin(t * 3 + i * 0.1) * 0.001;
    });
  }
}
