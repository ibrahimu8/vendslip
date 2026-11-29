document.addEventListener('DOMContentLoaded', () => {
    // --- Form Submission Logic ---
    const form = document.getElementById('briefingForm');
    const submitBtn = document.getElementById('submitBtn');
    const toast = document.getElementById('toast');

    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                form.reset();

                toast.classList.remove('opacity-0', 'translate-y-10');
                toast.classList.add('opacity-100', 'translate-y-0');

                setTimeout(() => {
                    toast.classList.add('opacity-0', 'translate-y-10');
                    toast.classList.remove('opacity-100', 'translate-y-0');
                }, 4000);

            }, 1500);
        });
    }

    // --- SpaceX Style 3D Gyro Logic ---
    const heroArea = document.getElementById('heroTiltArea');
    const heroCard = document.getElementById('heroGyroCard');

    if (heroArea && heroCard) {
        // Desktop Mouse Tilt
        heroArea.addEventListener('mousemove', (e) => {
            const rect = heroArea.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 15 degrees)
            const rotateX = ((y - centerY) / centerY) * -15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            heroCard.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        heroArea.addEventListener('mouseleave', () => {
            heroCard.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            heroCard.style.transition = 'transform 0.5s ease-out';
            setTimeout(() => heroCard.style.transition = 'transform 0.1s ease-out', 500);
        });

        // Mobile Gyroscope Tilt (Smooth & Flexible)
        if (window.DeviceOrientationEvent) {
            let targetBeta = 0, targetGamma = 0;
            let currentBeta = 0, currentGamma = 0;

            window.addEventListener('deviceorientation', (event) => {
                if (event.beta === null || event.gamma === null) return;
                // Limit the tilt angle for mobile so it's not overwhelming
                targetBeta = Math.max(-10, Math.min(10, (event.beta - 45) * 0.2));
                targetGamma = Math.max(-10, Math.min(10, event.gamma * 0.2));
            });

            // Smooth animation loop using Lerp
            function smoothGyro() {
                currentBeta += (targetBeta - currentBeta) * 0.1;
                currentGamma += (targetGamma - currentGamma) * 0.1;
                
                // Only apply on mobile (screen width < 768)
                if (window.innerWidth < 768) {
                    heroCard.style.transform = `perspective(1200px) rotateX(${-currentBeta}deg) rotateY(${currentGamma}deg)`;
                }
                requestAnimationFrame(smoothGyro);
            }
            smoothGyro();
        }
    }
});
