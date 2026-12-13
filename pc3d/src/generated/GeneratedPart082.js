import * as THREE from 'three';

export class GeneratedPart082 {
  constructor(parent, offset = new THREE.Vector3()) {
    this.parent = parent;
    this.group = new THREE.Group();
    this.group.position.copy(offset);
    this.meshes = [];
    this.time = 0;
    this.build();
    this.parent.add(this.group);
  }
  build() {
    const matA = new THREE.MeshStandardMaterial({ color: 0x0088ff, roughness: 0.4, metalness: 0.6, emissive: 0x111111 });
    const matB = new THREE.MeshStandardMaterial({ color: 0x222233, roughness: 0.7, metalness: 0.3 });
    const matC = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.9, clearcoat: 1.0, clearcoatRoughness: 0.1 });
    const g0 = new THREE.CylinderGeometry(0.080, 0.080, 0.200, 24);
    const m0 = new THREE.Mesh(g0, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m0.position.set(-0.500, 0.000, -0.200);
    m0.rotation.set(0.000, 0.000, 0.000);
    m0.castShadow = true;
    m0.receiveShadow = true;
    this.group.add(m0);
    this.meshes.push(m0);
    const g1 = new THREE.CylinderGeometry(0.110, 0.110, 0.250, 24);
    const m1 = new THREE.Mesh(g1, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m1.position.set(-0.250, 0.120, 0.000);
    m1.rotation.set(0.300, 0.500, 0.200);
    m1.castShadow = true;
    m1.receiveShadow = true;
    this.group.add(m1);
    this.meshes.push(m1);
    const g2 = new THREE.CylinderGeometry(0.140, 0.140, 0.300, 24);
    const m2 = new THREE.Mesh(g2, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m2.position.set(0.000, 0.240, 0.200);
    m2.rotation.set(0.600, 1.000, 0.400);
    m2.castShadow = true;
    m2.receiveShadow = true;
    this.group.add(m2);
    this.meshes.push(m2);
    const g3 = new THREE.CylinderGeometry(0.170, 0.170, 0.350, 24);
    const m3 = new THREE.Mesh(g3, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m3.position.set(0.250, 0.360, -0.200);
    m3.rotation.set(0.900, 1.500, 0.600);
    m3.castShadow = true;
    m3.receiveShadow = true;
    this.group.add(m3);
    this.meshes.push(m3);
    const g4 = new THREE.CylinderGeometry(0.200, 0.200, 0.400, 24);
    const m4 = new THREE.Mesh(g4, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m4.position.set(0.500, 0.480, 0.000);
    m4.rotation.set(1.200, 2.000, 0.800);
    m4.castShadow = true;
    m4.receiveShadow = true;
    this.group.add(m4);
    this.meshes.push(m4);
    const g5 = new THREE.CylinderGeometry(0.230, 0.230, 0.450, 24);
    const m5 = new THREE.Mesh(g5, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m5.position.set(0.750, 0.600, 0.200);
    m5.rotation.set(1.500, 2.500, 1.000);
    m5.castShadow = true;
    m5.receiveShadow = true;
    this.group.add(m5);
    this.meshes.push(m5);
    const g6 = new THREE.CylinderGeometry(0.260, 0.260, 0.500, 24);
    const m6 = new THREE.Mesh(g6, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m6.position.set(1.000, 0.720, -0.200);
    m6.rotation.set(1.800, 3.000, 1.200);
    m6.castShadow = true;
    m6.receiveShadow = true;
    this.group.add(m6);
    this.meshes.push(m6);
    const g7 = new THREE.CylinderGeometry(0.290, 0.290, 0.550, 24);
    const m7 = new THREE.Mesh(g7, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m7.position.set(1.250, 0.840, 0.000);
    m7.rotation.set(2.100, 3.500, 1.400);
    m7.castShadow = true;
    m7.receiveShadow = true;
    this.group.add(m7);
    this.meshes.push(m7);
    const g8 = new THREE.CylinderGeometry(0.320, 0.320, 0.600, 24);
    const m8 = new THREE.Mesh(g8, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m8.position.set(1.500, 0.960, 0.200);
    m8.rotation.set(2.400, 4.000, 1.600);
    m8.castShadow = true;
    m8.receiveShadow = true;
    this.group.add(m8);
    this.meshes.push(m8);
    const g9 = new THREE.CylinderGeometry(0.350, 0.350, 0.650, 24);
    const m9 = new THREE.Mesh(g9, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m9.position.set(1.750, 1.080, -0.200);
    m9.rotation.set(2.700, 4.500, 1.800);
    m9.castShadow = true;
    m9.receiveShadow = true;
    this.group.add(m9);
    this.meshes.push(m9);
    const g10 = new THREE.CylinderGeometry(0.380, 0.380, 0.700, 24);
    const m10 = new THREE.Mesh(g10, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m10.position.set(2.000, 1.200, 0.000);
    m10.rotation.set(3.000, 5.000, 2.000);
    m10.castShadow = true;
    m10.receiveShadow = true;
    this.group.add(m10);
    this.meshes.push(m10);
    const g11 = new THREE.CylinderGeometry(0.410, 0.410, 0.750, 24);
    const m11 = new THREE.Mesh(g11, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m11.position.set(2.250, 1.320, 0.200);
    m11.rotation.set(3.300, 5.500, 2.200);
    m11.castShadow = true;
    m11.receiveShadow = true;
    this.group.add(m11);
    this.meshes.push(m11);
    const g12 = new THREE.CylinderGeometry(0.440, 0.440, 0.800, 24);
    const m12 = new THREE.Mesh(g12, (j % 3 === 0) ? matA : (j % 3 === 1 ? matB : matC));
    m12.position.set(2.500, 1.440, -0.200);
    m12.rotation.set(3.600, 6.000, 2.400);
    m12.castShadow = true;
    m12.receiveShadow = true;
    this.group.add(m12);
    this.meshes.push(m12);
    const detail = new THREE.Group();
    for (let k = 0; k < 6; k++) {
      const sg = new THREE.SphereGeometry(0.03, 12, 12);
      const sm = new THREE.MeshStandardMaterial({ color: 0xffaa00, emissive: 0x442200, emissiveIntensity: 0.8 });
      const smesh = new THREE.Mesh(sg, sm);
      smesh.position.set(Math.cos(k*Math.PI/3)*0.3, 0.2, Math.sin(k*Math.PI/3)*0.3);
      detail.add(smesh);
      this.meshes.push(smesh);
    }
    this.group.add(detail);
    this.detail = detail;

    const detail2 = new THREE.Group();
    for (let k = 0; k < 8; k++) {
      const bg = new THREE.BoxGeometry(0.04, 0.04, 0.12);
      const bm = new THREE.MeshStandardMaterial({ color: 0x0088ff, emissive: 0x002244, emissiveIntensity: 0.6 });
      const bmesh = new THREE.Mesh(bg, bm);
      bmesh.position.set(Math.cos(k*Math.PI/4)*0.4, 0.1, Math.sin(k*Math.PI/4)*0.4);
      bmesh.rotation.y = k*Math.PI/4;
      detail2.add(bmesh);
      this.meshes.push(bmesh);
    }
    this.group.add(detail2);
    this.detail2 = detail2;

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.02, 8, 32), new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.9 }));
    ring.rotation.x = Math.PI / 2;
    this.group.add(ring);
    this.meshes.push(ring);
    this.ring = ring;
  }
  update(dt, t) {
    this.time += dt;
    this.group.rotation.y += dt * 0.2;
    this.meshes.forEach((m, idx) => {
      m.rotation.x = Math.sin(t*0.7 + idx)*0.3;
      m.position.y += Math.sin(t*1.2 + idx)*0.001;
      m.scale.x = 1 + Math.sin(t*0.5 + idx)*0.02;
    });
    if (this.detail) this.detail.rotation.y -= dt * 0.5;
    if (this.detail2) this.detail2.rotation.y += dt * 0.7;
    if (this.ring) this.ring.rotation.z += dt * 0.3;
    this.group.position.y = Math.sin(t*0.4)*0.01;
  }
}
