import * as THREE from 'three';

export class Environment {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
    this.lights = [];
    this.time = 0;
  }
  build() {
    const ambient = new THREE.AmbientLight(0x202030, 0.6);
    this.scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 1.2);
    dir.position.set(5, 8, 5);
    dir.castShadow = true;
    dir.shadow.mapSize.set(2048, 2048);
    dir.shadow.camera.near = 0.5;
    dir.shadow.camera.far = 50;
    dir.shadow.camera.left = -10;
    dir.shadow.camera.right = 10;
    dir.shadow.camera.top = 10;
    dir.shadow.camera.bottom = -10;
    this.scene.add(dir);
    this.lights.push(dir);

    const rim = new THREE.DirectionalLight(0x4466ff, 0.8);
    rim.position.set(-6, 4, -6);
    this.scene.add(rim);
    this.lights.push(rim);

    const point = new THREE.PointLight(0x00ffaa, 1.5, 10);
    point.position.set(0, 2, 2);
    this.scene.add(point);
    this.lights.push(point);

    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x111118, roughness: 0.9, metalness: 0.1 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.group.add(floor);

    const grid = new THREE.GridHelper(30, 30, 0x333344, 0x222233);
    grid.position.y = 0.001;
    this.group.add(grid);

    for (let i = 0; i < 40; i++) {
      const s = 0.05 + Math.random() * 0.15;
      const geo = new THREE.SphereGeometry(s, 16, 16);
      const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(Math.random(), 0.6, 0.4), emissive: 0x111111 });
      const m = new THREE.Mesh(geo, mat);
      m.position.set((Math.random() - 0.5) * 20, s, (Math.random() - 0.5) * 20);
      m.castShadow = true;
      this.group.add(m);
    }
  }
  update(dt, t) {
    this.time += dt;
    this.lights.forEach((l, i) => {
      if (l.isPointLight) {
        l.intensity = 1.2 + Math.sin(this.time * 2 + i) * 0.3;
      }
    });
  }
}
