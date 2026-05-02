document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const startOverlay = document.getElementById('start-overlay');
    const startBtn = document.getElementById('start-btn');
    const introView = document.getElementById('intro-view');
    const bgMusic = document.getElementById('bg-music');
    
    const vid1 = document.getElementById('vid1');
    const vid2 = document.getElementById('vid2');
    const introUi = document.getElementById('intro-ui');
    const floatingTextContainer = document.getElementById('floating-text-container');
    const goDashboardBtn = document.getElementById('go-dashboard-btn');

    // Audio time saving removed per user request

    // 1. Start Experience (Unblocks audio & plays first video)
    startBtn.addEventListener('click', () => {
        bgMusic.play().catch(error => console.log("Audio play failed:", error));
        
        startOverlay.classList.add('hidden');
        introView.classList.remove('hidden');
        vid1.play().catch(error => console.log("Video 1 play failed:", error));
    });

    // Removed save audio time logic

    // 2. Video Sequence Logic
    vid1.addEventListener('ended', () => {
        // Hide video 1
        vid1.style.opacity = '0';
        setTimeout(() => vid1.classList.add('hidden'), 1500);
        
        // Show and play video 2
        vid2.classList.remove('hidden');
        vid2.style.opacity = '0';
        
        // Fade in video 2
        setTimeout(() => {
            vid2.style.opacity = '1';
            vid2.play().catch(e => console.log(e));
        }, 100);
        
        // Show 3D Floating Text and Intro UI
        setTimeout(() => {
            floatingTextContainer.classList.remove('hidden');
            introUi.classList.remove('hidden');
        }, 500);
    });
});
