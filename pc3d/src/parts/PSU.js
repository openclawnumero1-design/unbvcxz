import * as THREE from 'three';

export class PSU {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const casing = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.3 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.7, 1.4), casing);
    body.position.set(0.8, 0.4, 0.4);
    this.group.add(body);
    this.meshes.push(body);

    const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 24), new THREE.MeshStandardMaterial({ color: 0x0a0a0a }));
    fan.rotation.x = Math.PI / 2;
    fan.position.set(0.8, 0.76, 0.4);
    this.group.add(fan);
    this.meshes.push(fan);

    const grille = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.02, 8, 24), new THREE.MeshStandardMaterial({ color: 0x333333 }));
    grille.rotation.x = Math.PI / 2;
    grille.position.copy(fan.position);
    this.group.add(grille);
    this.meshes.push(grille);

    const cablePort = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 0.05), new THREE.MeshStandardMaterial({ color: 0x222222 }));
    cablePort.position.set(0.8, 0.4, 1.12);
    this.group.add(cablePort);
    this.meshes.push(cablePort);

    for (let i = 0; i < 6; i++) {
      const port = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 12), new THREE.MeshStandardMaterial({ color: 0x000000 }));
      port.rotation.x = Math.PI / 2;
      port.position.set(0.4 + i * 0.14, 0.4, 1.15);
      this.group.add(port);
      this.meshes.push(port);
    }

    const sticker = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4), new THREE.MeshStandardMaterial({ color: 0xeeeeee }));
    sticker.position.set(0.8, 0.4, -0.31);
    sticker.rotation.y = Math.PI;
    this.group.add(sticker);
    this.meshes.push(sticker);

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
