import * as THREE from 'three';

export class GPU {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.fans = [];
    this.time = 0;
  }
  build() {
    const shroud = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.7 });
    const pcb = new THREE.MeshStandardMaterial({ color: 0x1a3a1a });
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.06, 0.85), pcb);
    board.position.set(0.1, 1.55, 0.5);
    this.group.add(board);
    this.meshes.push(board);

    const shroudMesh = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.25, 0.9), shroud);
    shroudMesh.position.set(0.1, 1.72, 0.5);
    this.group.add(shroudMesh);
    this.meshes.push(shroudMesh);

    for (let i = 0; i < 3; i++) {
      const fanGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.04, 24);
      const fan = new THREE.Mesh(fanGeo, new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
      fan.rotation.x = Math.PI / 2;
      fan.position.set(-0.5 + i * 0.5, 1.85, 0.5);
      this.group.add(fan);
      this.fans.push(fan);
      this.meshes.push(fan);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 8, 24), new THREE.MeshStandardMaterial({ color: 0x444444, metalness: 0.9 }));
      ring.rotation.x = Math.PI / 2;
      ring.position.copy(fan.position);
      this.group.add(ring);
      this.meshes.push(ring);
    }

    const back = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.02, 0.9), new THREE.MeshStandardMaterial({ color: 0x666666, metalness: 0.9 }));
    back.position.set(0.1, 1.44, 0.5);
    this.group.add(back);
    this.meshes.push(back);

    const power = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.1, 0.2), new THREE.MeshStandardMaterial({ color: 0x000000 }));
    power.position.set(0.95, 1.62, 0.5);
    this.group.add(power);
    this.meshes.push(power);

    const led = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.02, 0.02), new THREE.MeshStandardMaterial({ color: 0x00ffaa, emissive: 0x00ffaa, emissiveIntensity: 1.5 }));
    led.position.set(0.1, 1.86, 0.96);
    this.group.add(led);
    this.meshes.push(led);

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
    this.fans.forEach(f => { f.rotation.z += dt * 15; });
  }
}
