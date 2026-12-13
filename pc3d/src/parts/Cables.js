import * as THREE from 'three';

export class Cables {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const colors = [0xff0000, 0x0000ff, 0xffff00, 0x00ff00, 0xff8800, 0xffffff];
    const mats = colors.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));
    for (let i = 0; i < 12; i++) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.8, 0.4, 1.1),
        new THREE.Vector3(0.5, 1.0, 0.8),
        new THREE.Vector3(0.2, 1.4, 0.5),
        new THREE.Vector3(0.1, 1.6, 0.2),
      ]);
      const geo = new THREE.TubeGeometry(curve, 24, 0.025, 8, false);
      const mesh = new THREE.Mesh(geo, mats[i % mats.length]);
      mesh.position.x += (i % 3) * 0.05;
      this.group.add(mesh);
      this.meshes.push(mesh);
    }

    const sataColors = [0xff0000, 0x000000, 0xffaa00];
    for (let i = 0; i < 6; i++) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.9, 0.7 + i * 0.12, 1.1),
        new THREE.Vector3(-0.5, 1.0, 0.9),
        new THREE.Vector3(-0.2, 1.3, 0.6),
      ]);
      const geo = new THREE.TubeGeometry(curve, 20, 0.018, 6, false);
      const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: sataColors[i % 3] }));
      this.group.add(mesh);
      this.meshes.push(mesh);
    }

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
