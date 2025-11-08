(() => {
  const container = document.getElementById('app');

  // 场景、相机、渲染器
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 3.5;

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio || 1);
  renderer.setSize(window.innerWidth, window.innerHeight);
  // 更佳的色彩和曝光效果
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  container.appendChild(renderer.domElement);

  // 灯光
  const light = new THREE.DirectionalLight(0xffffff, 1.2);
  light.position.set(5, 5, 5);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x303030));
  const hemi = new THREE.HemisphereLight(0xffffff, 0x101018, 0.5);
  scene.add(hemi);

  // 环境贴图（立方体），用于更漂亮的金属/清漆反射
  const envMap = new THREE.CubeTextureLoader()
    .setPath('https://threejs.org/examples/textures/cube/Bridge2/')
    .load(['posx.jpg','negx.jpg','posy.jpg','negy.jpg','posz.jpg','negz.jpg']);
  envMap.colorSpace = THREE.SRGBColorSpace;
  scene.environment = envMap;

  // 立方体
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  // 物理材质，带清漆高光，更具质感
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x5cc8ff,
    roughness: 0.15,
    metalness: 0.85,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.2
  });
  const cube = new THREE.Mesh(geometry, material);
  scene.add(cube);

  // 动画循环
  function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.015;
    renderer.render(scene, camera);
  }
  animate();

  // 自适应窗口大小
  window.addEventListener('resize', () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
})();