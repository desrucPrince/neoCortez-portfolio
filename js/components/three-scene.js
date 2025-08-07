class ThreeScene {
    constructor() {
        this.container = document.getElementById('canvas-container');
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.particles = null;
        this.geometricShapes = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetMouseX = 0;
        this.targetMouseY = 0;
        this.clock = new THREE.Clock();
        
        this.init();
        this.addLights();
        this.createParticles();
        this.createGeometricShapes();
        this.addEventListeners();
        this.animate();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0a0a, 1, 100);

        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.z = 30;
        this.camera.position.y = 5;

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ 
            antialias: true,
            alpha: true 
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x000000, 0);
        this.container.appendChild(this.renderer.domElement);
    }

    addLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
        this.scene.add(ambientLight);

        // Point lights
        const pointLight1 = new THREE.PointLight(0x6366f1, 2, 100);
        pointLight1.position.set(20, 20, 20);
        this.scene.add(pointLight1);

        const pointLight2 = new THREE.PointLight(0x22d3ee, 2, 100);
        pointLight2.position.set(-20, -20, -20);
        this.scene.add(pointLight2);

        const pointLight3 = new THREE.PointLight(0xf59e0b, 1, 100);
        pointLight3.position.set(0, 20, 0);
        this.scene.add(pointLight3);
    }

    createParticles() {
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 3000;
        const posArray = new Float32Array(particlesCount * 3);
        const colors = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i += 3) {
            // Position
            posArray[i] = (Math.random() - 0.5) * 100;
            posArray[i + 1] = (Math.random() - 0.5) * 100;
            posArray[i + 2] = (Math.random() - 0.5) * 100;

            // Color
            const colorChoice = Math.random();
            if (colorChoice < 0.33) {
                colors[i] = 0.4;
                colors[i + 1] = 0.4;
                colors[i + 2] = 0.95;
            } else if (colorChoice < 0.66) {
                colors[i] = 0.13;
                colors[i + 1] = 0.83;
                colors[i + 2] = 0.93;
            } else {
                colors[i] = 0.96;
                colors[i + 1] = 0.62;
                colors[i + 2] = 0.04;
            }
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.1,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
        this.scene.add(this.particles);
    }

    createGeometricShapes() {
        // Main rotating cube
        const cubeGeometry = new THREE.BoxGeometry(5, 5, 5);
        const cubeMaterial = new THREE.MeshPhongMaterial({
            color: 0x6366f1,
            emissive: 0x6366f1,
            emissiveIntensity: 0.2,
            wireframe: true,
            transparent: true,
            opacity: 0.8
        });
        const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
        cube.position.set(0, 0, 0);
        this.geometricShapes.push(cube);
        this.scene.add(cube);

        // Octahedron
        const octaGeometry = new THREE.OctahedronGeometry(3, 0);
        const octaMaterial = new THREE.MeshPhongMaterial({
            color: 0x22d3ee,
            emissive: 0x22d3ee,
            emissiveIntensity: 0.2,
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });
        const octahedron = new THREE.Mesh(octaGeometry, octaMaterial);
        octahedron.position.set(15, 5, -10);
        this.geometricShapes.push(octahedron);
        this.scene.add(octahedron);

        // Tetrahedron
        const tetraGeometry = new THREE.TetrahedronGeometry(4, 0);
        const tetraMaterial = new THREE.MeshPhongMaterial({
            color: 0xf59e0b,
            emissive: 0xf59e0b,
            emissiveIntensity: 0.2,
            wireframe: true,
            transparent: true,
            opacity: 0.6
        });
        const tetrahedron = new THREE.Mesh(tetraGeometry, tetraMaterial);
        tetrahedron.position.set(-15, -5, -10);
        this.geometricShapes.push(tetrahedron);
        this.scene.add(tetrahedron);

        // Torus
        const torusGeometry = new THREE.TorusGeometry(8, 0.5, 16, 100);
        const torusMaterial = new THREE.MeshPhongMaterial({
            color: 0x818cf8,
            emissive: 0x818cf8,
            emissiveIntensity: 0.1,
            wireframe: true,
            transparent: true,
            opacity: 0.4
        });
        const torus = new THREE.Mesh(torusGeometry, torusMaterial);
        torus.position.set(0, 0, -20);
        torus.rotation.x = Math.PI / 4;
        this.geometricShapes.push(torus);
        this.scene.add(torus);

        // Icosahedron cluster
        for (let i = 0; i < 5; i++) {
            const icoGeometry = new THREE.IcosahedronGeometry(1, 0);
            const icoMaterial = new THREE.MeshPhongMaterial({
                color: 0x6366f1,
                emissive: 0x6366f1,
                emissiveIntensity: 0.3,
                transparent: true,
                opacity: 0.7
            });
            const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
            icosahedron.position.set(
                Math.random() * 20 - 10,
                Math.random() * 20 - 10,
                Math.random() * 20 - 30
            );
            this.geometricShapes.push(icosahedron);
            this.scene.add(icosahedron);
        }
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize());
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        document.addEventListener('scroll', () => this.onScroll());
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    onMouseMove(event) {
        this.targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
        this.targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    }

    onScroll() {
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = scrollY / maxScroll;

        // Move camera based on scroll
        this.camera.position.y = 5 - scrollProgress * 10;
        this.camera.position.z = 30 - scrollProgress * 20;
        
        // Rotate main shape based on scroll
        if (this.geometricShapes[0]) {
            this.geometricShapes[0].rotation.y = scrollProgress * Math.PI * 2;
        }
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const elapsedTime = this.clock.getElapsedTime();

        // Smooth mouse movement
        this.mouseX += (this.targetMouseX - this.mouseX) * 0.05;
        this.mouseY += (this.targetMouseY - this.mouseY) * 0.05;

        // Rotate particles
        if (this.particles) {
            this.particles.rotation.y = elapsedTime * 0.05;
            this.particles.rotation.x = elapsedTime * 0.03;
        }

        // Animate geometric shapes
        this.geometricShapes.forEach((shape, index) => {
            if (index === 0) {
                // Main cube
                shape.rotation.x = elapsedTime * 0.5;
                shape.rotation.y = elapsedTime * 0.3;
                shape.position.y = Math.sin(elapsedTime) * 2;
            } else if (index === 1) {
                // Octahedron
                shape.rotation.x = elapsedTime * 0.4;
                shape.rotation.z = elapsedTime * 0.6;
                shape.position.y = 5 + Math.sin(elapsedTime * 0.8) * 3;
            } else if (index === 2) {
                // Tetrahedron
                shape.rotation.y = elapsedTime * 0.7;
                shape.rotation.z = elapsedTime * 0.3;
                shape.position.y = -5 + Math.cos(elapsedTime * 0.9) * 3;
            } else if (index === 3) {
                // Torus
                shape.rotation.x = elapsedTime * 0.2;
                shape.rotation.y = elapsedTime * 0.1;
            } else {
                // Small icosahedrons
                shape.rotation.x = elapsedTime * (0.5 + index * 0.1);
                shape.rotation.y = elapsedTime * (0.3 + index * 0.1);
                const orbitRadius = 15;
                const angle = elapsedTime * 0.5 + (index * Math.PI * 2) / 5;
                shape.position.x = Math.cos(angle) * orbitRadius;
                shape.position.z = Math.sin(angle) * orbitRadius - 20;
            }
        });

        // Camera movement based on mouse
        this.camera.position.x = this.mouseX * 5;
        this.camera.position.y = 5 + this.mouseY * 3;
        this.camera.lookAt(0, 0, 0);

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (typeof THREE !== 'undefined') {
        new ThreeScene();
    } else {
        console.error('Three.js not loaded');
    }
});