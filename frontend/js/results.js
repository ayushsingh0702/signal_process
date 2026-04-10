// Get prediction result from sessionStorage
const predictionData = JSON.parse(sessionStorage.getItem('predictionResult'));

if (!predictionData) {
    window.location.href = 'index.html';
}

const { inputData, result } = predictionData;

// Calculate wavelength (simplified: wavelength = speed of light / frequency)
function calculateWavelength(frequency) {
    const c = 299792458; // Speed of light in m/s
    const freq = frequency * 1e6; // Convert MHz to Hz
    return (c / freq).toFixed(4);
}

const inputWavelength = calculateWavelength(inputData.frequency);

// Draw wave visualization
function drawWavePattern(canvasId, pattern, frequency, color = 'rgba(0, 212, 255, 0.8)') {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 100;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();

    const waves = frequency / 1000;
    const amplitude = 30;

    for (let x = 0; x < canvas.width; x++) {
        let y;
        const normalizedX = (x / canvas.width) * waves * Math.PI * 2;

        switch(pattern) {
            case 0: // Sine
                y = canvas.height / 2 + Math.sin(normalizedX) * amplitude;
                break;
            case 1: // Square
                y = canvas.height / 2 + (Math.sin(normalizedX) > 0 ? amplitude : -amplitude);
                break;
            case 2: // Triangle
                y = canvas.height / 2 + Math.asin(Math.sin(normalizedX)) / Math.PI * amplitude * 2;
                break;
            default:
                y = canvas.height / 2;
        }

        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.stroke();
}

// Format modulation name
function getModulationName(mod) {
    const names = ['AM (Amplitude)', 'FM (Frequency)', 'PSK (Phase Shift)'];
    return names[mod] || 'Unknown';
}

// Format pattern name
function getPatternName(pat) {
    const names = ['Sine Wave', 'Square Wave', 'Triangle Wave'];
    return names[pat] || 'Unknown';
}

// Get signal type color
function getSignalTypeColor(type) {
    const colors = {
        'FRIENDLY': '#06ffa5',
        'HOSTILE': '#ff006e',
        'UNKNOWN': '#ffbe0b'
    };
    return colors[type] || '#00d4ff';
}

// Get alert level badge class
function getAlertClass(alert) {
    const map = {
        'NORMAL': 'alert-normal',
        'WARNING': 'alert-warning',
        'CRITICAL': 'alert-critical'
    };
    return map[alert] || '';
}

// Populate input parameters
const inputParamsHtml = `
    <div class="param"><strong>Frequency:</strong> ${inputData.frequency} MHz</div>
    <div class="param"><strong>Signal Strength:</strong> ${inputData.signalStrength} dBm</div>
    <div class="param"><strong>Noise Level:</strong> ${inputData.noise} dB</div>
    <div class="param"><strong>Modulation:</strong> ${getModulationName(inputData.modulation)}</div>
    <div class="param"><strong>Pattern:</strong> ${getPatternName(inputData.pattern)}</div>
`;

document.getElementById('inputParams').innerHTML = inputParamsHtml;

// Draw input wave
drawWavePattern('inputWave', inputData.pattern, inputData.frequency, 'rgba(0, 212, 255, 0.8)');
document.getElementById('inputWavelengthValue').textContent = inputWavelength + ' m';

// Populate output information
const outputInfoHtml = `
    <div class="param"><strong>Type Match:</strong> ${result.signal_type}</div>
    <div class="param"><strong>Match Confidence:</strong> ${(result.confidence * 100).toFixed(2)}%</div>
    <div class="param"><strong>Threat Level:</strong> ${result.alert}</div>
`;

document.getElementById('outputInfo').innerHTML = outputInfoHtml;

// Draw output wave based on signal type
const patternMap = { 'FRIENDLY': 0, 'HOSTILE': 1, 'UNKNOWN': 2 };
const outputPattern = patternMap[result.signal_type] || 0;
const outputColor = getSignalTypeColor(result.signal_type);
drawWavePattern('outputWave', outputPattern, inputData.frequency, outputColor);

// Set matched wavelength (same frequency, different interpretation)
const matchedWavelength = inputWavelength;
document.getElementById('outputWavelengthValue').textContent = matchedWavelength + ' m';

// Populate prediction details
document.getElementById('signalType').textContent = result.signal_type;
document.getElementById('signalType').style.color = outputColor;

// Confidence bar animation
const confidence = result.confidence * 100;
const confidenceBar = document.getElementById('confidenceBar');
setTimeout(() => {
    confidenceBar.style.width = confidence + '%';
}, 100);
document.getElementById('confidenceText').textContent = confidence.toFixed(1) + '%';

// Alert level
const alertLevelEl = document.getElementById('alertLevel');
alertLevelEl.textContent = result.alert;
alertLevelEl.className = 'detail-value ' + getAlertClass(result.alert);

// Reason
document.getElementById('reason').textContent = result.reason || 'Analysis based on ML model prediction';

// Download results
function downloadResults() {
    const results = {
        timestamp: new Date().toISOString(),
        input: {
            frequency: inputData.frequency + ' MHz',
            signalStrength: inputData.signalStrength + ' dBm',
            noise: inputData.noise + ' dB',
            modulation: getModulationName(inputData.modulation),
            pattern: getPatternName(inputData.pattern),
            wavelength: inputWavelength + ' m'
        },
        prediction: {
            signalType: result.signal_type,
            confidence: (result.confidence * 100).toFixed(2) + '%',
            alertLevel: result.alert,
            reason: result.reason
        }
    };

    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rf-prediction-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

// Add param styling
const style = document.createElement('style');
style.textContent = `
    .param {
        padding: 0.5rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        font-size: 0.85rem;
    }
    .param:last-child {
        border-bottom: none;
    }
    .param strong {
        color: var(--primary);
    }
    .alert-normal { color: #06ffa5; }
    .alert-warning { color: #ffbe0b; }
    .alert-critical { color: #ff006e; }
`;
document.head.appendChild(style);

console.log('Prediction loaded:', predictionData);
