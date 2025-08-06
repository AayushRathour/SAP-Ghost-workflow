document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('workflow-container');
    const svg = document.querySelector('.connection-lines');
    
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

    // Enhanced connections with better positioning and curved paths to avoid overlaps
    const connections = [
        { from: nodes.userAccess, to: nodes.authStatus, type: 'flow', curve: 'straight' },
        { from: nodes.authStatus, to: nodes.loginPage, type: 'decision', curve: 'left', offset: { x: -40, y: 20 } },
        { from: nodes.authStatus, to: nodes.dashboard, type: 'decision', curve: 'right', offset: { x: 40, y: 20 } },
        { from: nodes.loginPage, to: nodes.dashboard, type: 'flow', curve: 'arc', offset: { x: 0, y: 30 } },
        // Spread out dashboard to feature connections with different curves
        { from: nodes.dashboard, to: nodes.deepfake, type: 'feature', curve: 'left-arc', offset: { x: -60, y: 40 } },
        { from: nodes.dashboard, to: nodes.voiceClone, type: 'feature', curve: 'slight-left', offset: { x: -20, y: 35 } },
        { from: nodes.dashboard, to: nodes.fraud, type: 'feature', curve: 'slight-right', offset: { x: 20, y: 35 } },
        { from: nodes.dashboard, to: nodes.otp, type: 'feature', curve: 'right-arc', offset: { x: 60, y: 40 } },
        // Feature interconnections with curved paths above features
        { from: nodes.deepfake, to: nodes.voiceClone, type: 'feature-link', curve: 'arc-above', offset: { x: 0, y: -30 } },
        { from: nodes.voiceClone, to: nodes.fraud, type: 'feature-link', curve: 'arc-above', offset: { x: 0, y: -30 } },
        { from: nodes.fraud, to: nodes.otp, type: 'feature-link', curve: 'arc-above', offset: { x: 0, y: -30 } },
        // To logging and reports with curved paths to avoid congestion
        { from: nodes.deepfake, to: nodes.historyLogging, type: 'process', curve: 'left-down', offset: { x: -30, y: 20 } },
        { from: nodes.voiceClone, to: nodes.historyLogging, type: 'process', curve: 'slight-left-down', offset: { x: -10, y: 15 } },
        { from: nodes.fraud, to: nodes.historyLogging, type: 'process', curve: 'slight-right-down', offset: { x: 10, y: 15 } },
        { from: nodes.otp, to: nodes.historyLogging, type: 'process', curve: 'right-down', offset: { x: 30, y: 20 } },
        { from: nodes.historyLogging, to: nodes.reports, type: 'flow', curve: 'straight' }
    ];

    // Enhanced click effects with ripple animation
    function addClickEffect(node) {
        // Add ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        ripple.style.pointerEvents = 'none';
        
        node.style.position = 'relative';
        node.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
        
        // Scale effect
        node.style.transform = 'scale(0.95)';
        node.style.transition = 'transform 0.1s ease-in-out';
        setTimeout(() => {
            node.style.transform = '';
            node.style.transition = '';
        }, 150);
    }

    // Add click listeners to feature nodes
    nodes.deepfake.addEventListener('click', () => {
        addClickEffect(nodes.deepfake);
        setTimeout(() => window.location.href = 'deepfake.html', 300);
    });
    
    nodes.voiceClone.addEventListener('click', () => {
        addClickEffect(nodes.voiceClone);
        setTimeout(() => window.location.href = 'voice-clone.html', 300);
    });
    
    nodes.fraud.addEventListener('click', () => {
        addClickEffect(nodes.fraud);
        setTimeout(() => window.location.href = 'fraud.html', 300);
    });
    
    nodes.otp.addEventListener('click', () => {
        addClickEffect(nodes.otp);
        setTimeout(() => window.location.href = 'otp.html', 300);
    });
    
    // Add click listeners to process nodes
    nodes.historyLogging.addEventListener('click', () => {
        addClickEffect(nodes.historyLogging);
        setTimeout(() => window.location.href = 'history.html', 300);
    });
    
    nodes.reports.addEventListener('click', () => {
        addClickEffect(nodes.reports);
        setTimeout(() => window.location.href = 'reports.html', 300);
    });

    // Enhanced line creation with curved paths and different styles
    function createLine(x1, y1, x2, y2, type = 'flow', curve = 'straight') {
        let element;
        
        if (curve === 'straight') {
            element = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            element.setAttribute('x1', x1);
            element.setAttribute('y1', y1);
            element.setAttribute('x2', x2);
            element.setAttribute('y2', y2);
        } else {
            // Create curved path
            element = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            let pathData = '';
            
            switch(curve) {
                case 'arc':
                case 'arc-above':
                    const midX = (x1 + x2) / 2;
                    const midY = curve === 'arc-above' ? Math.min(y1, y2) - 40 : (y1 + y2) / 2;
                    pathData = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;
                    break;
                case 'left-arc':
                case 'left-down':
                    const leftControlX = x1 - 50;
                    const leftControlY = curve === 'left-down' ? y2 - 30 : (y1 + y2) / 2;
                    pathData = `M ${x1} ${y1} Q ${leftControlX} ${leftControlY} ${x2} ${y2}`;
                    break;
                case 'right-arc':
                case 'right-down':
                    const rightControlX = x1 + 50;
                    const rightControlY = curve === 'right-down' ? y2 - 30 : (y1 + y2) / 2;
                    pathData = `M ${x1} ${y1} Q ${rightControlX} ${rightControlY} ${x2} ${y2}`;
                    break;
                case 'slight-left':
                case 'slight-left-down':
                    const slightLeftX = x1 - 20;
                    const slightLeftY = curve === 'slight-left-down' ? y2 - 20 : (y1 + y2) / 2;
                    pathData = `M ${x1} ${y1} Q ${slightLeftX} ${slightLeftY} ${x2} ${y2}`;
                    break;
                case 'slight-right':
                case 'slight-right-down':
                    const slightRightX = x1 + 20;
                    const slightRightY = curve === 'slight-right-down' ? y2 - 20 : (y1 + y2) / 2;
                    pathData = `M ${x1} ${y1} Q ${slightRightX} ${slightRightY} ${x2} ${y2}`;
                    break;
                default:
                    pathData = `M ${x1} ${y1} L ${x2} ${y2}`;
            }
            
            element.setAttribute('d', pathData);
            element.setAttribute('fill', 'none');
        }
        
        element.setAttribute('stroke-linecap', 'round');
        element.setAttribute('marker-end', 'url(#arrowhead)');
        
        // Different styles based on connection type
        switch(type) {
            case 'feature':
                element.setAttribute('stroke', '#3b82f6');
                element.setAttribute('stroke-width', '3');
                element.setAttribute('stroke-dasharray', '8,4');
                break;
            case 'feature-link':
                element.setAttribute('stroke', '#8b5cf6');
                element.setAttribute('stroke-width', '2');
                element.setAttribute('stroke-dasharray', '4,4');
                element.style.opacity = '0.6';
                break;
            case 'process':
                element.setAttribute('stroke', '#10b981');
                element.setAttribute('stroke-width', '3');
                break;
            case 'decision':
                element.setAttribute('stroke', '#f59e0b');
                element.setAttribute('stroke-width', '3');
                element.setAttribute('stroke-dasharray', '6,3');
                break;
            default:
                element.setAttribute('stroke', '#64748b');
                element.setAttribute('stroke-width', '3');
        }
        
        element.style.animation = `drawLine 1.5s forwards`;
        element.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))';
        
        element.addEventListener('mouseenter', () => {
            element.style.strokeWidth = (parseInt(element.getAttribute('stroke-width')) + 2).toString();
            element.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.3)) url(#glow)';
            element.style.opacity = '1';
        });
        element.addEventListener('mouseleave', () => {
            element.style.strokeWidth = element.getAttribute('stroke-width');
            element.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))';
            element.style.opacity = type === 'feature-link' ? '0.6' : '1';
        });
        
        return element;
    }

    function drawConnections() {
        // Clear existing lines and paths
        svg.querySelectorAll('line, path').forEach(element => element.remove());
        
        connections.forEach((conn, index) => {
            setTimeout(() => {
                if (!conn.from || !conn.to) return;
                
                const fromRect = conn.from.getBoundingClientRect();
                const toRect = conn.to.getBoundingClientRect();
                const containerRect = container.getBoundingClientRect();

                let x1 = fromRect.left + fromRect.width / 2 - containerRect.left;
                let y1 = fromRect.top + fromRect.height / 2 - containerRect.top;
                let x2 = toRect.left + toRect.width / 2 - containerRect.left;
                let y2 = toRect.top + toRect.height / 2 - containerRect.top;

                // Apply offsets to prevent overlapping
                if (conn.offset) {
                    x1 += conn.offset.x || 0;
                    y1 += conn.offset.y || 0;
                }

                const line = createLine(x1, y1, x2, y2, conn.type, conn.curve);
                svg.appendChild(line);
            }, index * 80); // Further reduced delay for smoother animation
        });
    }

    // Enhanced hover effects for nodes
    Object.values(nodes).forEach(node => {
        if (!node) return;
        
        node.addEventListener('mouseenter', () => {
            // Highlight connected lines
            const nodeRect = node.getBoundingClientRect();
            const containerRect = container.getBoundingClientRect();
            const nodeX = nodeRect.left + nodeRect.width / 2 - containerRect.left;
            const nodeY = nodeRect.top + nodeRect.height / 2 - containerRect.top;
            
            svg.querySelectorAll('line, path').forEach(element => {
                const x1 = element.tagName === 'line' ? parseFloat(element.getAttribute('x1')) : 
                          element.getAttribute('d').match(/M\s*(\d+\.?\d*)/)?.[1];
                const y1 = element.tagName === 'line' ? parseFloat(element.getAttribute('y1')) :
                          element.getAttribute('d').match(/M\s*\d+\.?\d*\s+(\d+\.?\d*)/)?.[1];
                const x2 = element.tagName === 'line' ? parseFloat(element.getAttribute('x2')) :
                          element.getAttribute('d').match(/(\d+\.?\d*)\s+(\d+\.?\d*)$/)?.[1];
                const y2 = element.tagName === 'line' ? parseFloat(element.getAttribute('y2')) :
                          element.getAttribute('d').match(/(\d+\.?\d*)\s+(\d+\.?\d*)$/)?.[2];
                
                if (x1 && y1 && x2 && y2) {
                    if ((Math.abs(x1 - nodeX) < 15 && Math.abs(y1 - nodeY) < 15) ||
                        (Math.abs(x2 - nodeX) < 15 && Math.abs(y2 - nodeY) < 15)) {
                        element.style.strokeWidth = (parseInt(element.getAttribute('stroke-width')) + 2).toString();
                        element.style.opacity = '1';
                        element.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.3)) url(#glow)';
                    }
                }
            });
        });
        
        node.addEventListener('mouseleave', () => {
            svg.querySelectorAll('line, path').forEach(element => {
                element.style.strokeWidth = element.getAttribute('stroke-width');
                element.style.opacity = element.getAttribute('stroke') === '#8b5cf6' ? '0.6' : '1';
                element.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))';
            });
        });
    });

    // Add staggered animation delays to nodes
    Object.values(nodes).forEach((node, index) => {
        if (node) {
            node.style.animationDelay = `${index * 0.2}s`;
        }
    });

    // Initial drawing of connections with delay
    setTimeout(drawConnections, 1500);

    // Redraw on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            drawConnections();
        }, 250);
    });
});
