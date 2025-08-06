document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('workflow-container');
    
    const nodes = {
        userAccess: document.getElementById('user-access'),
        authStatus: document.getElementById('auth-status'),
        loginPage: document.getElementById('login-page'),
        dashboard: document.getElementById('dashboard'),
        deepfake: document.getElementById('deepfake'),
        voiceClone: document.getElementById('voice-clone'),
        fraud: document.getElementById('fraud'),
        otp: document.getElementById('otp'),
        historyLogging: document.getElementById('history-logging'),
        reports: document.getElementById('reports')
    };

    // Add click event listeners for navigation
    const nodeUrls = {
        deepfake: 'deepfake.html',
        voiceClone: 'voice-clone.html',
        fraud: 'fraud.html',
        otp: 'otp.html',
        historyLogging: 'history.html',
        reports: 'reports.html'
    };

    // Add click handlers
    Object.keys(nodeUrls).forEach(nodeKey => {
        const node = nodes[nodeKey];
        if (node) {
            node.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Add ripple effect
                const ripple = document.createElement('div');
                ripple.className = 'ripple';
                const rect = node.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
                ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
                
                node.appendChild(ripple);
                
                // Navigate after animation
                setTimeout(() => {
                    window.location.href = nodeUrls[nodeKey];
                }, 300);
            });
        }
    });

    // Add hover effects for enhanced interactivity
    Object.values(nodes).forEach(node => {
        if (node) {
            node.addEventListener('mouseenter', () => {
                node.style.transform = 'translateY(-12px) scale(1.02)';
            });
            
            node.addEventListener('mouseleave', () => {
                node.style.transform = 'translateY(0) scale(1)';
            });
        }
    });

    // Add sparkle effect to animated boxes
    function addSparkleEffect() {
        const animatedBoxes = document.querySelectorAll('.node-icon-box');
        animatedBoxes.forEach(box => {
            // Create sparkle elements
            for (let i = 0; i < 3; i++) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.position = 'absolute';
                sparkle.style.width = '4px';
                sparkle.style.height = '4px';
                sparkle.style.background = 'white';
                sparkle.style.borderRadius = '50%';
                sparkle.style.opacity = '0';
                sparkle.style.animation = `sparkle-${i + 1} 3s infinite`;
                sparkle.style.left = Math.random() * 40 + 'px';
                sparkle.style.top = Math.random() * 40 + 'px';
                
                box.appendChild(sparkle);
            }
        });
    }

    // Initialize sparkle effects
    setTimeout(addSparkleEffect, 1000);
});

// Add sparkle animations to CSS dynamically
const sparkleCSS = `
@keyframes sparkle-1 {
    0%, 100% { opacity: 0; transform: scale(0); }
    50% { opacity: 1; transform: scale(1); }
}

@keyframes sparkle-2 {
    0%, 100% { opacity: 0; transform: scale(0); }
    33% { opacity: 1; transform: scale(1); }
}

@keyframes sparkle-3 {
    0%, 100% { opacity: 0; transform: scale(0); }
    66% { opacity: 1; transform: scale(1); }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = sparkleCSS;
document.head.appendChild(styleSheet);
