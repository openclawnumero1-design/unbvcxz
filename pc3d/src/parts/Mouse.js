import * as THREE from 'three';

export class Mouse {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const mat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.4 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 24), mat);
    body.scale.set(1, 0.6, 1.3);
    body.position.set(1.4, 0.9, 1.5);
    this.group.add(body);
    this.meshes.push(body);

    const btn = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.25), new THREE.MeshStandardMaterial({ color: 0x333333 }));
    btn.position.set(1.4, 1.02, 1.4);
    this.group.add(btn);
    this.meshes.push(btn);

    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0x111111 }));
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(1.4, 1.02, 1.32);
    this.group.add(wheel);
    this.meshes.push(wheel);

    const led = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), new THREE.MeshStandardMaterial({ color: 0x00ffaa, emissive: 0x00ffaa, emissiveIntensity: 1.5 }));
    led.position.set(1.4, 0.85, 1.65);
    this.group.add(led);
    this.meshes.push(led);

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
