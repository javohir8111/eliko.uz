document.addEventListener('DOMContentLoaded', () => {
    // Removed audio continuation per user request. Music stops on dashboard.

    // 1. 3D Luxury Card Tilt Effect
    const cardWrap = document.querySelector('.luxury-card-container');
    const card = document.querySelector('.luxury-card');
    const glossyOverlay = document.querySelector('.glossy-overlay');
    
    if (cardWrap && card) {
        cardWrap.addEventListener('mousemove', (e) => {
            const rect = cardWrap.getBoundingClientRect();
            // Get center
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            // Mouse position relative to center
            const x = e.clientX - centerX;
            const y = e.clientY - centerY;
            
            // Rotate based on position
            const rotateX = (y / (rect.height / 2)) * -8; // Max 8 deg tilt
            const rotateY = (x / (rect.width / 2)) * 8;
            
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            
            // Move glossy reflection
            const glareX = (e.clientX - rect.left) / rect.width * 100;
            const glareY = (e.clientY - rect.top) / rect.height * 100;
            glossyOverlay.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.15) 0%, transparent 60%)`;
        });
        
        cardWrap.addEventListener('mouseleave', () => {
            card.style.transform = `rotateX(0deg) rotateY(0deg)`;
            card.style.transition = 'transform 0.5s ease';
            glossyOverlay.style.background = `radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1) 0%, transparent 60%)`;
            glossyOverlay.style.transition = 'background 0.5s ease';
        });
        
        cardWrap.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
            glossyOverlay.style.transition = 'none';
        });
    }

    // 2. Three.js Particle Background (Luxury Gold Particles)
    const container = document.getElementById('particles');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);
    
    const geometry = new THREE.BufferGeometry();
    const particlesCount = 800; // slightly fewer for a cleaner luxury look
    const posArray = new Float32Array(particlesCount * 3);
    
    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const material = new THREE.PointsMaterial({
        size: 0.015,
        color: 0xd4af37, // Gold
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending
    });
    
    const particlesMesh = new THREE.Points(geometry, material);
    scene.add(particlesMesh);
    
    camera.position.z = 3;
    
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX / window.innerWidth) - 0.5;
        mouseY = (event.clientY / window.innerHeight) - 0.5;
    });
    
    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        
        particlesMesh.rotation.y = elapsedTime * 0.03;
        particlesMesh.rotation.x = elapsedTime * 0.03;
        
        particlesMesh.rotation.x += mouseY * 0.05;
        particlesMesh.rotation.y += mouseX * 0.05;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
});
