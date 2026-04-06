/* ============================================================
   hero3d.js  —  Three.js scene for hero + auth panels
   ============================================================ */

function initHero3D(canvasId, options = {}) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === 'undefined') return null;

  const {
    objectCount = 9,
    particleCount = 280,
    mouseParallax = true,
    autoRotate = true,
    accentColor = 0x4f8ef7,
    secondColor = 0x8b5cf6,
  } = options;

  /* ── Renderer ── */
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);

  /* ── Scene & Camera ── */
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 500);
  camera.position.z = 14;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* ── Lights ── */
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const pointA = new THREE.PointLight(accentColor, 2.5, 80);
  pointA.position.set(8, 8, 8);
  scene.add(pointA);
  const pointB = new THREE.PointLight(secondColor, 1.8, 80);
  pointB.position.set(-8, -4, 4);
  scene.add(pointB);

  /* ── Floating objects ── */
  const geos = [
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.OctahedronGeometry(1, 0),
    new THREE.TetrahedronGeometry(1, 0),
    new THREE.IcosahedronGeometry(1, 1),
  ];
  const meshes = [];
  for (let i = 0; i < objectCount; i++) {
    const geo = geos[i % geos.length];
    const t = i / objectCount;
    const color = new THREE.Color().setHSL(t * 0.3 + 0.55, 0.85, 0.62);
    const mat = new THREE.MeshPhongMaterial({
      color,
      wireframe: true,
      transparent: true,
      opacity: 0.22 + Math.random() * 0.18,
    });
    const mesh = new THREE.Mesh(geo, mat);
    const spread = { x: 24, y: 12, z: 12 };
    mesh.position.set(
      (Math.random() - 0.5) * spread.x,
      (Math.random() - 0.5) * spread.y,
      (Math.random() - 0.5) * spread.z - 2
    );
    const s = 0.5 + Math.random() * 1.8;
    mesh.scale.setScalar(s);
    meshes.push({
      mesh,
      rotX: (Math.random() - 0.5) * 0.008,
      rotY: (Math.random() - 0.5) * 0.012,
      rotZ: (Math.random() - 0.5) * 0.006,
      floatAmp: 0.015 + Math.random() * 0.015,
      floatSpd: 0.3 + Math.random() * 0.5,
      floatOff: Math.random() * Math.PI * 2,
    });
    scene.add(mesh);
  }

  /* ── Ring decorators ── */
  const ringGeo = new THREE.TorusGeometry(4.5, 0.02, 8, 60);
  const ringMat = new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.07 });
  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.rotation.x = Math.PI / 3;
  scene.add(ring1);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(7, 0.015, 8, 80), new THREE.MeshBasicMaterial({ color: secondColor, transparent: true, opacity: 0.05 }));
  ring2.rotation.x = -Math.PI / 4;
  ring2.rotation.z = Math.PI / 6;
  scene.add(ring2);

  /* ── Particles ── */
  const pos = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    pos[i * 3]     = (Math.random() - 0.5) * 40;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 4;
    sizes[i] = Math.random() * 2 + 0.5;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pMat = new THREE.PointsMaterial({
    color: accentColor, size: 0.06, transparent: true, opacity: 0.55, sizeAttenuation: true,
  });
  scene.add(new THREE.Points(pGeo, pMat));

  /* ── Mouse parallax ── */
  let mx = 0, my = 0, tmx = 0, tmy = 0;
  if (mouseParallax) {
    document.addEventListener('mousemove', e => {
      tmx = (e.clientX / window.innerWidth - 0.5) * 2;
      tmy = -(e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
  }

  /* ── Animation loop ── */
  let time = 0;
  let raf;
  function animate() {
    raf = requestAnimationFrame(animate);
    time += 0.008;

    // smooth mouse
    mx += (tmx - mx) * 0.04;
    my += (tmy - my) * 0.04;

    // rotate scene with mouse
    if (mouseParallax) {
      scene.rotation.y += (mx * 0.12 - scene.rotation.y) * 0.06;
      scene.rotation.x += (my * 0.07 - scene.rotation.x) * 0.06;
    }

    // rings spin
    ring1.rotation.z += 0.001;
    ring2.rotation.y += 0.0008;

    // objects float & rotate
    meshes.forEach(({ mesh, rotX, rotY, rotZ, floatAmp, floatSpd, floatOff }) => {
      mesh.rotation.x += rotX;
      mesh.rotation.y += rotY;
      mesh.rotation.z += rotZ;
      mesh.position.y += Math.sin(time * floatSpd + floatOff) * floatAmp;
    });

    renderer.render(scene, camera);
  }
  animate();

  return { scene, renderer, destroy() { cancelAnimationFrame(raf); renderer.dispose(); } };
}
