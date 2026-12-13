import * as THREE from 'three';

export class Case {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.5, metalness: 0.8 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x88ccff, transmission: 0.9, thickness: 0.5, roughness: 0.05, metalness: 0, clearcoat: 1 });
    const frame = new THREE.BoxGeometry(2.6, 4.2, 2.2);
    const mesh = new THREE.Mesh(frame, mat);
    mesh.position.set(0, 2.1, 0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.meshes.push(mesh);

    const side = new THREE.BoxGeometry(0.05, 4.0, 2.0);
    const sideMesh = new THREE.Mesh(side, glass);
    sideMesh.position.set(1.28, 2.1, 0);
    this.group.add(sideMesh);
    this.meshes.push(sideMesh);

    const panel = new THREE.BoxGeometry(2.6, 0.1, 2.2);
    const top = new THREE.Mesh(panel, mat);
    top.position.set(0, 4.25, 0);
    this.group.add(top);
    this.meshes.push(top);

    const bottom = new THREE.Mesh(panel, mat);
    bottom.position.set(0, -0.05, 0);
    this.group.add(bottom);
    this.meshes.push(bottom);

    for (let i = 0; i < 8; i++) {
      const strut = new THREE.BoxGeometry(0.08, 4.2, 0.08);
      const sm = new THREE.Mesh(strut, mat);
      const x = i < 4 ? -1.2 : 1.2;
      const z = i % 2 === 0 ? -1.0 : 1.0;
      sm.position.set(x, 2.1, z);
      this.group.add(sm);
      this.meshes.push(sm);
    }

    const footGeo = new THREE.CylinderGeometry(0.15, 0.2, 0.1, 16);
    for (let i = 0; i < 4; i++) {
      const f = new THREE.Mesh(footGeo, mat);
      const x = i < 2 ? -1.1 : 1.1;
      const z = i % 2 === 0 ? -0.9 : 0.9;
      f.position.set(x, -0.1, z);
      this.group.add(f);
      this.meshes.push(f);
    }

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
