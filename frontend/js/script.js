// Wave Canvas Animation
function initWaveCanvas() {
    const canvas = document.getElementById('waveCanvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = 300;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationId;
    let time = 0;

    function drawWave() {
        ctx.fillStyle = 'rgba(10, 14, 39, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        ctx.strokeStyle = 'rgba(0, 212, 255, 0.1)';
        ctx.lineWidth = 1;
        for (let i = 0; i < canvas.width; i += 40) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i, canvas.height);
            ctx.stroke();
        }

        // Draw multiple waves with different phases
        const waves = [
            { freq: 0.02, amp: 40, phase: 0, color: 'rgba(0, 212, 255, 0.8)' },
            { freq: 0.015, amp: 30, phase: Math.PI / 2, color: 'rgba(131, 56, 236, 0.6)' },
            { freq: 0.01, amp: 20, phase: Math.PI, color: 'rgba(255, 0, 110, 0.4)' }
        ];

        waves.forEach(wave => {
            ctx.strokeStyle = wave.color;
            ctx.lineWidth = 2;
            ctx.beginPath();

            for (let x = 0; x < canvas.width; x++) {
                const y = canvas.height / 2 + 
                         Math.sin(x * wave.freq + time * 0.05 + wave.phase) * wave.amp;
                
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
        });

        time++;
        animationId = requestAnimationFrame(drawWave);
    }

    drawWave();
}

// Form submission
document.getElementById('signalForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const data = {
        frequency: parseFloat(document.getElementById('frequency').value),
        signalStrength: parseFloat(document.getElementById('signalStrength').value),
        noise: parseFloat(document.getElementById('noise').value),
        modulation: parseInt(document.getElementById('modulation').value),
        pattern: parseInt(document.getElementById('pattern').value)
    };

    try {
        // Show loading state
        const btn = document.querySelector('.btn-primary');
        btn.innerText = '⏳ Processing...';
        btn.disabled = true;

        const response = await fetch('http://localhost:8080/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        // Store result in sessionStorage
        sessionStorage.setItem('predictionResult', JSON.stringify({
            inputData: data,
            result: result
        }));

        // Redirect to results page
        window.location.href = 'results.html';

    } catch (error) {
        alert('Error: ' + error.message);
        const btn = document.querySelector('.btn-primary');
        btn.innerText = '🚀 Predict Signal';
        btn.disabled = false;
    }
});

// Initialize wave animation on page load
window.addEventListener('load', initWaveCanvas);

// Auto simulation (optional)
let autoSimActive = false;
const autoSimToggle = () => {
    autoSimActive = !autoSimActive;
    if (autoSimActive) {
        setInterval(() => {
            if (autoSimActive) {
                const data = {
                    frequency: Math.random() * 9900 + 100,
                    signalStrength: Math.random() * 100 - 100,
                    noise: Math.random() * 100,
                    modulation: Math.floor(Math.random() * 3),
                    pattern: Math.floor(Math.random() * 3)
                };

                // Simulate prediction
                fetch('http://localhost:8080/predict', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(data)
                }).catch(err => console.log('Auto sim request sent'));
            }
        }, 2000);
    }
};