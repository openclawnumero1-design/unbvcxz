import * as THREE from 'three';

export class Motherboard {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const pcb = new THREE.MeshStandardMaterial({ color: 0x1a3a1a, roughness: 0.6, metalness: 0.2 });
    const board = new THREE.BoxGeometry(2.2, 0.05, 1.8);
    const b = new THREE.Mesh(board, pcb);
    b.position.set(0, 1.6, 0);
    this.group.add(b);
    this.meshes.push(b);

    const socket = new THREE.BoxGeometry(0.4, 0.12, 0.4);
    const smat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.9 });
    const s = new THREE.Mesh(socket, smat);
    s.position.set(-0.6, 1.72, -0.4);
    this.group.add(s);
    this.meshes.push(s);

    const ramSlotGeo = new THREE.BoxGeometry(0.08, 0.3, 0.9);
    const rmat = new THREE.MeshStandardMaterial({ color: 0x222222 });
    for (let i = 0; i < 4; i++) {
      const slot = new THREE.Mesh(ramSlotGeo, rmat);
      slot.position.set(0.5 + i * 0.12, 1.78, -0.6);
      this.group.add(slot);
      this.meshes.push(slot);
    }

    const pcieGeo = new THREE.BoxGeometry(1.6, 0.08, 0.12);
    for (let i = 0; i < 3; i++) {
      const pcie = new THREE.Mesh(pcieGeo, rmat);
      pcie.position.set(0, 1.66, 0.4 + i * 0.25);
      this.group.add(pcie);
      this.meshes.push(pcie);
    }

    const chipGeo = new THREE.BoxGeometry(0.3, 0.08, 0.3);
    const chipMat = new THREE.MeshStandardMaterial({ color: 0x000000, metalness: 0.5 });
    const chip = new THREE.Mesh(chipGeo, chipMat);
    chip.position.set(-0.6, 1.66, 0.6);
    this.group.add(chip);
    this.meshes.push(chip);

    const heatGeo = new THREE.BoxGeometry(0.5, 0.15, 0.5);
    const heatMat = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.9 });
    const heat = new THREE.Mesh(heatGeo, heatMat);
    heat.position.set(-0.6, 1.72, -0.4);
    this.group.add(heat);
    this.meshes.push(heat);

    for (let i = 0; i < 20; i++) {
      const cap = new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12);
      const cmat = new THREE.MeshStandardMaterial({ color: 0x336633 });
      const capm = new THREE.Mesh(cap, cmat);
      capm.position.set(-0.9 + (i % 5) * 0.15, 1.68, -0.8 + Math.floor(i / 5) * 0.15);
      this.group.add(capm);
      this.meshes.push(capm);
    }

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
