import * as THREE from 'three';

export class Storage {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const ssdMat = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.5 });
    for (let i = 0; i < 3; i++) {
      const ssd = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.5), ssdMat);
      ssd.position.set(-0.9, 0.6 + i * 0.15, 0.9);
      this.group.add(ssd);
      this.meshes.push(ssd);

      const label = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.05), new THREE.MeshStandardMaterial({ color: 0x00ffaa, emissive: 0x00ffaa, emissiveIntensity: 0.5 }));
      label.position.set(-0.9, 0.65 + i * 0.15, 0.9 + 0.26);
      this.group.add(label);
      this.meshes.push(label);
    }

    const hddMat = new THREE.MeshStandardMaterial({ color: 0x333333, metalness: 0.7 });
    for (let i = 0; i < 2; i++) {
      const hdd = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.2, 0.6), hddMat);
      hdd.position.set(-0.9, 1.2 + i * 0.25, 0.9);
      this.group.add(hdd);
      this.meshes.push(hdd);

      const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 24), new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9 }));
      disk.rotation.x = Math.PI / 2;
      disk.position.set(-0.9, 1.2 + i * 0.25, 0.9 + 0.32);
      this.group.add(disk);
      this.meshes.push(disk);
    }

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
