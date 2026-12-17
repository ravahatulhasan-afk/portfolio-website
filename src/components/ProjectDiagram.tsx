import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { cyberAudio } from '../utils/cyberAudio';

interface ProjectDiagramProps {
  type: ProjectItem['diagramType'];
  theme: 'dark' | 'light';
  compact?: boolean;
  paused?: boolean;
}

interface ModuleSpec {
  id: string;
  title: string;
  subtitle: string;
  detail: string;
  position: [number, number, number];
  size: [number, number, number];
  accentHex: number;
  highlight?: boolean;
}

interface SceneBlueprint {
  modules: ModuleSpec[];
  links: [number, number][];
}

const BLUEPRINTS: Record<ProjectItem['diagramType'], SceneBlueprint> = {
  'gym-db': {
    modules: [
      {
        id: 'members',
        title: 'Members',
        subtitle: 'PK member_id',
        detail: 'Stores member profiles, foreign-key plan references, and active enrollment status.',
        position: [-2.05, 0, -0.75],
        size: [1.5, 0.56, 1.05],
        accentHex: 0x00f0ff,
      },
      {
        id: 'plans',
        title: 'Plans',
        subtitle: 'PK plan_id',
        detail: 'Membership tier catalog defining monthly/annual rates and trainer assignments.',
        position: [0, 0, -0.95],
        size: [1.4, 0.46, 1.0],
        accentHex: 0x00f0ff,
      },
      {
        id: 'payments',
        title: 'Payments',
        subtitle: 'PK invoice_id',
        detail: 'Transactional billing ledger tracking invoices, renewals, and payment history.',
        position: [2.05, 0, -0.75],
        size: [1.5, 0.5, 1.05],
        accentHex: 0x00f0ff,
      },
      {
        id: 'winforms',
        title: 'WinForms UI',
        subtitle: '.NET · SQL Server',
        detail: 'Desktop client executing parameterized CRUD queries and live front-desk search.',
        position: [0, 0, 1.15],
        size: [2.15, 0.64, 1.12],
        accentHex: 0xfcee0a,
        highlight: true,
      },
    ],
    links: [
      [0, 1],
      [1, 2],
      [0, 3],
      [1, 3],
      [2, 3],
    ],
  },
  'noon-ecom': {
    modules: [
      {
        id: 'navbar',
        title: 'Dual Navbar',
        subtitle: 'Search · Cart',
        detail: 'Sticky dual-tier header with location picker, search bar, and cart badge.',
        position: [0, 0, -1.25],
        size: [3.2, 0.44, 0.85],
        accentHex: 0xfcee0a,
        highlight: true,
      },
      {
        id: 'carousel',
        title: 'Hero Carousel',
        subtitle: '70% Banner',
        detail: 'Responsive multi-slide Bootstrap promotional hero banner.',
        position: [-0.9, 0, 0],
        size: [1.95, 0.58, 1.05],
        accentHex: 0x00f0ff,
      },
      {
        id: 'deals',
        title: 'Mega Deals',
        subtitle: '30% Side Grid',
        detail: 'Adjacent promotional stack showcasing flash offers and featured categories.',
        position: [1.35, 0, 0],
        size: [1.35, 0.66, 1.05],
        accentHex: 0xfcee0a,
        highlight: true,
      },
      {
        id: 'cards',
        title: 'Product Grid',
        subtitle: '4-Col Responsive',
        detail: 'Adaptive storefront cards with ratings, AED pricing, and responsive breakpoints.',
        position: [0, 0, 1.25],
        size: [3.2, 0.48, 0.95],
        accentHex: 0x00f0ff,
      },
    ],
    links: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
    ],
  },
  'dna-lcs': {
    modules: [
      {
        id: 'validate',
        title: 'Validate DNA',
        subtitle: 'A · T · G · C',
        detail: 'Regex nucleotide check confirming both input DNA sequences are valid.',
        position: [-2.05, 0, -0.45],
        size: [1.45, 0.48, 1.02],
        accentHex: 0x00f0ff,
      },
      {
        id: 'dp',
        title: 'DP Matrix',
        subtitle: 'O(m × n) Table',
        detail: 'Bottom-up 2D dynamic programming grid computing longest prefix matches.',
        position: [-0.15, 0, -0.75],
        size: [1.65, 0.68, 1.18],
        accentHex: 0x00f0ff,
      },
      {
        id: 'backtrack',
        title: 'Backtrack',
        subtitle: 'Extract LCS',
        detail: 'Reverse traversal reconstructing the optimal Longest Common Subsequence.',
        position: [1.85, 0, -0.45],
        size: [1.45, 0.54, 1.02],
        accentHex: 0x00f0ff,
      },
      {
        id: 'metrics',
        title: 'Similarity %',
        subtitle: 'Score & Output',
        detail: 'Displays matched subsequence, similarity percentage, and runtime complexity.',
        position: [0.2, 0, 1.15],
        size: [1.9, 0.52, 1.02],
        accentHex: 0xfcee0a,
        highlight: true,
      },
    ],
    links: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 3],
    ],
  },
};

let cachedSoftwareGl: boolean | null = null;
function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = false;
    return false;
  }
}

function createCleanLabelTexture(
  spec: ModuleSpec,
  maxAnisotropy: number,
  isDark: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bg = isDark ? '#0D1321' : '#F8FAFC';
    const accent = spec.highlight
      ? isDark
        ? '#FCEE0A'
        : '#B48200'
      : isDark
        ? '#00F0FF'
        : '#007A8C';
    const titleColor = isDark ? '#F4F6FA' : '#0C0F17';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Minimalist top accent stripe
    ctx.fillStyle = accent;
    ctx.fillRect(0, 0, canvas.width, 14);

    // Centered bold title
    ctx.fillStyle = titleColor;
    ctx.font = '700 50px "Rajdhani", ui-sans-serif, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(spec.title, canvas.width / 2, 108);

    // Clean short subtitle
    ctx.fillStyle = accent;
    ctx.font = '600 26px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(spec.subtitle, canvas.width / 2, 174);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

const _mouse = new THREE.Vector2();

export function ProjectDiagram({
  type,
  theme,
  compact = false,
  paused = false,
}: ProjectDiagramProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const blueprint = BLUEPRINTS[type];

  const [selectedId, setSelectedId] = useState<string>(blueprint.modules[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const selectedRef = useRef(selectedId);
  const hoveredRef = useRef<string | null>(hoveredId);
  const pausedRef = useRef(paused);
  const themeRef = useRef(theme);
  const resetCameraFnRef = useRef<(() => void) | null>(null);
  const updateThemeFnRef = useRef<((isDark: boolean) => void) | null>(null);

  selectedRef.current = selectedId;
  hoveredRef.current = hoveredId;
  pausedRef.current = paused;
  themeRef.current = theme;

  useEffect(() => {
    updateThemeFnRef.current?.(theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const isDarkInit = themeRef.current === 'dark';

    const scene = new THREE.Scene();
    const initialBg = isDarkInit ? 0x070a11 : 0xecf0f6;
    scene.background = new THREE.Color(initialBg);
    scene.fog = new THREE.FogExp2(initialBg, 0.042);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 280;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    const defaultCamPos = new THREE.Vector3(0, 4.1, 5.6);
    const defaultTarget = new THREE.Vector3(0, 0.25, 0.05);
    camera.position.copy(defaultCamPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(
      isDarkInit ? 0x99f6ff : 0xf0f9ff,
      isDarkInit ? 0x090d16 : 0x94a3b8,
      isDarkInit ? 0.9 : 1.1
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, isDarkInit ? 1.95 : 2.15);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x00f0ff, isDarkInit ? 1.1 : 0.6);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = !compact;
    controls.minPolarAngle = 0.4;
    controls.maxPolarAngle = Math.PI / 2 - 0.12;
    controls.minDistance = 4.2;
    controls.maxDistance = 10.5;
    controls.autoRotate = false;
    controls.update();

    const disposables: { dispose: () => void }[] = [envTexture];

    // Clean Matte Studio Floor (no distracting busy grid lines)
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.MeshStandardMaterial({
      color: isDarkInit ? 0x070a11 : 0xe8edf4,
      roughness: 0.88,
      metalness: 0.08,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = !isSoftwareGl;
    scene.add(floor);
    disposables.push(floorGeo, floorMat);

    // Subtle Center Reference Circle
    const gridHelper = new THREE.GridHelper(
      8,
      8,
      isDarkInit ? 0x1e293b : 0xcbd5e1,
      isDarkInit ? 0x111827 : 0xdbe3ee
    );
    gridHelper.position.y = 0.004;
    scene.add(gridHelper);
    disposables.push(gridHelper.geometry, gridHelper.material as THREE.Material);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const moduleEntries: {
      spec: ModuleSpec;
      group: THREE.Group;
      basePos: THREE.Vector3;
      bodyMat: THREE.MeshStandardMaterial;
      edgeMat: THREE.LineBasicMaterial;
      labelMat: THREE.MeshStandardMaterial;
      labelTex: THREE.CanvasTexture;
    }[] = [];

    const hitProxies: THREE.Object3D[] = [];

    blueprint.modules.forEach((spec) => {
      const group = new THREE.Group();
      const basePos = new THREE.Vector3(...spec.position);
      group.position.copy(basePos);

      const [w, h, d] = spec.size;

      // Single clean 3D block
      const bodyGeo = new THREE.BoxGeometry(w, h, d);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: isDarkInit ? 0x111827 : 0xf1f5f9,
        metalness: 0.42,
        roughness: 0.36,
        emissive: new THREE.Color(spec.accentHex),
        emissiveIntensity: 0.06,
      });
      const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
      bodyMesh.position.y = h / 2;
      bodyMesh.castShadow = !isSoftwareGl;
      bodyMesh.receiveShadow = !isSoftwareGl;
      group.add(bodyMesh);
      disposables.push(bodyGeo, bodyMat);

      // Clean wireframe border trim
      const edgesGeo = new THREE.EdgesGeometry(bodyGeo);
      const edgeMat = new THREE.LineBasicMaterial({
        color: spec.accentHex,
        transparent: true,
        opacity: 0.72,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgeMat);
      edges.position.copy(bodyMesh.position);
      group.add(edges);
      disposables.push(edgesGeo, edgeMat);

      // Crisp flush top nameplate
      const labelTex = createCleanLabelTexture(spec, maxAnisotropy, isDarkInit);
      const labelGeo = new THREE.PlaneGeometry(w * 0.94, d * 0.9);
      const labelMat = new THREE.MeshStandardMaterial({
        map: labelTex,
        roughness: 0.45,
        metalness: 0.1,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: labelTex,
        emissiveIntensity: isDarkInit ? 0.42 : 0.16,
      });
      const labelPlane = new THREE.Mesh(labelGeo, labelMat);
      labelPlane.rotation.x = -Math.PI / 2;
      labelPlane.position.y = h + 0.004;
      group.add(labelPlane);
      disposables.push(labelGeo, labelMat, labelTex);

      // Layer-1 Raycast Hit Proxy
      const proxyGeo = new THREE.BoxGeometry(w + 0.12, h + 0.25, d + 0.12);
      const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitProxy = new THREE.Mesh(proxyGeo, proxyMat);
      hitProxy.position.y = h / 2 + 0.08;
      hitProxy.userData.moduleId = spec.id;
      hitProxy.layers.set(1);
      group.add(hitProxy);
      hitProxies.push(hitProxy);
      disposables.push(proxyGeo, proxyMat);

      rootGroup.add(group);
      moduleEntries.push({
        spec,
        group,
        basePos,
        bodyMat,
        edgeMat,
        labelMat,
        labelTex,
      });
    });

    // Clean Straight Floor-Level 3D Connector Bars
    const connectors: {
      fromIdx: number;
      toIdx: number;
      mat: THREE.MeshBasicMaterial;
    }[] = [];

    blueprint.links.forEach(([aIdx, bIdx]) => {
      const modA = moduleEntries[aIdx];
      const modB = moduleEntries[bIdx];
      if (!modA || !modB) return;

      const start = new THREE.Vector3(modA.basePos.x, 0.02, modA.basePos.z);
      const end = new THREE.Vector3(modB.basePos.x, 0.02, modB.basePos.z);
      const delta = end.clone().sub(start);
      const length = delta.length();
      const mid = start.clone().addScaledVector(delta, 0.5);

      const barGeo = new THREE.BoxGeometry(0.055, 0.025, length);
      const barMat = new THREE.MeshBasicMaterial({
        color: isDarkInit ? 0x00f0ff : 0x007a8c,
        transparent: true,
        opacity: 0.45,
      });
      const bar = new THREE.Mesh(barGeo, barMat);
      bar.position.copy(mid);
      bar.rotation.y = Math.atan2(delta.x, delta.z);
      rootGroup.add(bar);
      disposables.push(barGeo, barMat);

      connectors.push({
        fromIdx: aIdx,
        toIdx: bIdx,
        mat: barMat,
      });
    });

    updateThemeFnRef.current = (isDark: boolean) => {
      const nextBg = isDark ? 0x070a11 : 0xecf0f6;
      scene.background = new THREE.Color(nextBg);
      scene.fog = new THREE.FogExp2(nextBg, 0.042);

      floorMat.color.setHex(nextBg);
      hemiLight.color.setHex(isDark ? 0x99f6ff : 0xf0f9ff);
      hemiLight.groundColor.setHex(isDark ? 0x090d16 : 0x94a3b8);
      hemiLight.intensity = isDark ? 0.9 : 1.1;
      rimLight.intensity = isDark ? 1.1 : 0.6;

      moduleEntries.forEach((entry) => {
        entry.bodyMat.color.setHex(isDark ? 0x111827 : 0xf1f5f9);
        const nextLabel = createCleanLabelTexture(entry.spec, maxAnisotropy, isDark);
        entry.labelMat.map = nextLabel;
        entry.labelMat.emissiveMap = nextLabel;
        entry.labelMat.emissiveIntensity = isDark ? 0.42 : 0.16;
        entry.labelMat.needsUpdate = true;
        entry.labelTex.dispose();
        entry.labelTex = nextLabel;
        disposables.push(nextLabel);
      });
    };

    let cameraResetting = false;
    resetCameraFnRef.current = () => {
      cameraResetting = true;
    };
    controls.addEventListener('start', () => {
      cameraResetting = false;
    });

    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let lastRaycastTime = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updateMouseNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycastTime < 35) return;
      lastRaycastTime = now;

      updateMouseNDC(e.clientX, e.clientY);
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);

      const nextHover = hits.length > 0 ? String(hits[0].object.userData.moduleId) : null;
      if (nextHover !== hoveredRef.current) {
        hoveredRef.current = nextHover;
        setHoveredId(nextHover);
        renderer.domElement.style.cursor = nextHover ? 'pointer' : 'grab';
        if (nextHover) {
          cyberAudio.playHover();
        }
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
      if (!hoveredRef.current) {
        renderer.domElement.style.cursor = 'grabbing';
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      renderer.domElement.style.cursor = hoveredRef.current ? 'pointer' : 'grab';
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 6) return;

      updateMouseNDC(e.clientX, e.clientY);
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const clickedId = String(hits[0].object.userData.moduleId);
        setSelectedId(clickedId);
        cyberAudio.playInspect();
      }
    };

    const handlePointerLeave = () => {
      if (hoveredRef.current !== null) {
        hoveredRef.current = null;
        setHoveredId(null);
      }
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      const nextW = container.clientWidth;
      const nextH = container.clientHeight;
      if (!nextW || !nextH) return;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    });
    resizeObserver.observe(container);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.08);

      if (!pausedRef.current) {
        if (cameraResetting) {
          camera.position.lerp(defaultCamPos, 1 - Math.exp(-7 * delta));
          controls.target.lerp(defaultTarget, 1 - Math.exp(-7 * delta));
          if (camera.position.distanceTo(defaultCamPos) < 0.02) {
            camera.position.copy(defaultCamPos);
            controls.target.copy(defaultTarget);
            cameraResetting = false;
          }
        }

        controls.update();

        const activeId = selectedRef.current;
        const hoverId = hoveredRef.current;

        moduleEntries.forEach((entry) => {
          const isSelected = entry.spec.id === activeId;
          const isHovered = entry.spec.id === hoverId;

          const targetY = isHovered ? 0.16 : isSelected ? 0.08 : 0;
          entry.group.position.y = THREE.MathUtils.damp(entry.group.position.y, targetY, 10, delta);

          const targetEmissive = isHovered ? 0.28 : isSelected ? 0.18 : 0.05;
          entry.bodyMat.emissiveIntensity = THREE.MathUtils.damp(
            entry.bodyMat.emissiveIntensity,
            targetEmissive,
            10,
            delta
          );

          const targetEdgeOp = isHovered || isSelected ? 1.0 : 0.6;
          entry.edgeMat.opacity = THREE.MathUtils.damp(
            entry.edgeMat.opacity,
            targetEdgeOp,
            10,
            delta
          );
        });

        const isDarkNow = themeRef.current === 'dark';
        const focusId = hoverId ?? activeId;
        connectors.forEach((conn) => {
          const fromId = moduleEntries[conn.fromIdx]?.spec.id;
          const toId = moduleEntries[conn.toIdx]?.spec.id;
          const isHot = fromId === focusId || toId === focusId;
          conn.mat.color.setHex(
            isHot ? (isDarkNow ? 0xfcee0a : 0xb48200) : isDarkNow ? 0x00f0ff : 0x007a8c
          );
          conn.mat.opacity = isHot ? 0.95 : 0.32;
        });

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [blueprint, compact]);

  const activeModule =
    blueprint.modules.find((m) => m.id === (hoveredId ?? selectedId)) ?? blueprint.modules[0];

  const heightClass = compact ? 'h-60 sm:h-68' : 'h-80 sm:h-96';

  return (
    <div
      className={`cyber-cut-sm relative w-full ${heightClass} overflow-hidden border border-slate-300/90 dark:border-[#00F0FF]/30 bg-[#ECF0F6] dark:bg-[#070A11] flex flex-col`}
    >
      {/* Dedicated Empty WebGL Mount Container */}
      <div ref={mountRef} className="relative flex-1 w-full min-h-0" />

      {/* Minimal Bottom Readout & Camera Reset Bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 border-t border-slate-300/85 dark:border-[#00F0FF]/25 bg-[#F4F5F8]/96 dark:bg-[#0D1018]/96 px-3.5 py-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-display font-bold tracking-wide text-slate-950 dark:text-[#FCEE0A] shrink-0">
              {activeModule.title}
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
              {activeModule.detail}
            </span>
          </div>
        </div>

        <button
          type="button"
          data-custom-audio="true"
          onClick={() => {
            cyberAudio.playClick();
            resetCameraFnRef.current?.();
          }}
          aria-label="Reset 3D camera view"
          className="cyber-cut-sm inline-flex items-center gap-1 border border-slate-300 dark:border-[#00F0FF]/35 bg-white dark:bg-[#131824] px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-700 dark:text-slate-200 hover:border-[#007A8C] dark:hover:border-[#FCEE0A] dark:hover:text-[#FCEE0A] transition-colors shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
