// Cherry Blossom Animation - Dynamic Creation
(function() {
    // Create petals dynamically
    function createPetals() {
        // Remove old petals if any
        const oldPetals = document.querySelectorAll('.falling-petal');
        oldPetals.forEach(p => p.remove());
        
        const petalCount = 15;
        
        for (let i = 0; i < petalCount; i++) {
            const petal = document.createElement('div');
            petal.className = 'falling-petal';
            petal.textContent = 'ðŸŒ¸';
            petal.style.cssText = `
                position: fixed;
                font-size: 24px;
                opacity: 0.7;
                pointer-events: none;
                z-index: 9999;
                user-select: none;
                will-change: transform;
                top: 0;
                left: 0;
            `;
            document.body.appendChild(petal);
            
            animatePetal(petal, i);
        }
    }
    
    function animatePetal(petal, index) {
        function fall() {
            // Random starting position across the top
            const startX = Math.random() * window.innerWidth;
            const startY = -100;
            
            // Random speed (slower for realism)
            const duration = 10000 + Math.random() * 8000; // 10-18 seconds
            const swayAmount = 40 + Math.random() * 40;
            
            const startTime = Date.now();
            
            function animate() {
                const elapsed = Date.now() - startTime;
                const progress = elapsed / duration;
                
                if (progress < 1) {
                    // Calculate Y position (fall down)
                    const y = startY + (window.innerHeight + 150) * progress;
                    
                    // Calculate X position (sway side to side)
                    const swayProgress = progress * Math.PI * 3; // 3 full sways
                    const x = startX + Math.sin(swayProgress) * swayAmount;
                    
                    // Rotation
                    const rotation = progress * 360 * 2;
                    
                    // Apply transform (use translate for better performance)
                    petal.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
                    
                    requestAnimationFrame(animate);
                } else {
                    // Restart with delay
                    setTimeout(fall, Math.random() * 3000);
                }
            }
            
            requestAnimationFrame(animate);
        }
        
        // Start each petal with a random delay
        setTimeout(fall, Math.random() * 5000);
    }
    
    // Initialize on page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', createPetals);
    } else {
        createPetals();
    }
    
    // Recreate on resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(createPetals, 300);
    });
})();
