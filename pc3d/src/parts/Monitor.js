import * as THREE from 'three';

export class Monitor {
  constructor(parent) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.meshes = [];
    this.time = 0;
  }
  build() {
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.3, metalness: 0.6 });
    const screenMat = new THREE.MeshStandardMaterial({ color: 0x0a1a2a, emissive: 0x112244, emissiveIntensity: 0.6 });

    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.5, 0.08), frameMat);
    frame.position.set(0, 3.2, -2.0);
    this.group.add(frame);
    this.meshes.push(frame);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), screenMat);
    screen.position.set(0, 3.2, -1.95);
    this.group.add(screen);
    this.meshes.push(screen);

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.15, 1.2, 0.15), frameMat);
    stand.position.set(0, 2.0, -2.0);
    this.group.add(stand);
    this.meshes.push(stand);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.08, 24), frameMat);
    base.position.set(0, 1.35, -2.0);
    this.group.add(base);
    this.meshes.push(base);

    const led = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 2 }));
    led.position.set(1.15, 2.5, -1.95);
    this.group.add(led);
    this.meshes.push(led);

    this.parent.add(this.group);
  }
  update(dt, t) {
    this.time += dt;
  }
}
