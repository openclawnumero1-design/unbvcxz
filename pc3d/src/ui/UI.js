import * as THREE from 'three';

export class UI {
  constructor(pc, env, renderer, camera) {
    this.pc = pc;
    this.env = env;
    this.renderer = renderer;
    this.camera = camera;
    this.panel = null;
  }
  init() {
    const div = document.createElement('div');
    div.id = 'ui';
    div.style.cssText = 'position:fixed;top:10px;left:10px;color:#eee;font-family:sans-serif;background:rgba(0,0,0,0.5);padding:10px;border-radius:8px;';
    div.innerHTML = '<h3>3D PC</h3><p>Drag to orbit. Scroll to zoom.</p>';
    document.body.appendChild(div);
    this.panel = div;
  }
}
