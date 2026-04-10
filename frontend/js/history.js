let noiseChart = null;
let strengthChart = null;
let isLoading = false;

async function loadHistory() {
    // Prevent concurrent loads
    if (isLoading) return;
    isLoading = true;
    
    try {
        // Destroy existing charts first
        if (noiseChart) {
            noiseChart.destroy();
            noiseChart = null;
        }
        if (strengthChart) {
            strengthChart.destroy();
            strengthChart = null;
        }
        
        const response = await fetch('http://localhost:8080/history');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const history = await response.json();
        
        const tbody = document.querySelector('#historyTable tbody');
        tbody.innerHTML = '';
        
        if (!history || history.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #b0b0b0;">No history data available</td></tr>';
            isLoading = false;
            return;
        }
        
        const noiseData = [];
        const strengthData = [];
        const labels = [];
        
        // Limit to last 20 records for performance
        const limitedHistory = history.slice(-20);
        
        limitedHistory.forEach(signal => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${signal.frequency.toFixed(2)}</td>
                <td>${signal.signalStrength.toFixed(2)}</td>
                <td>${signal.noise.toFixed(2)}</td>
                <td>${signal.signalType}</td>
                <td>${signal.alert}</td>
                <td>${new Date(signal.timestamp).toLocaleString()}</td>
            `;
            
            if (signal.signalType === 'HOSTILE') {
                tr.style.backgroundColor = 'rgba(255, 0, 110, 0.1)';
            }
            
            tbody.appendChild(tr);
            
            noiseData.push(signal.noise);
            strengthData.push(signal.signalStrength);
            labels.push(new Date(signal.timestamp).toLocaleTimeString());
        });
        
        // Chart options with styling
        const chartOptions = {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#b0b0b0',
                        font: { size: 12 }
                    }
                }
            },
            scales: {
                y: {
                    ticks: { color: '#b0b0b0' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                },
                x: {
                    ticks: { color: '#b0b0b0' },
                    grid: { color: 'rgba(255, 255, 255, 0.05)' }
                }
            }
        };
        
        // Create new charts
        const noiseCtx = document.getElementById('noiseChart');
        if (noiseCtx) {
            noiseChart = new Chart(noiseCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Noise Level (dB)',
                        data: noiseData,
                        borderColor: '#00d4ff',
                        backgroundColor: 'rgba(0, 212, 255, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#00d4ff',
                        pointBorderColor: '#ffffff',
                        pointRadius: 4
                    }]
                },
                options: chartOptions
            });
        }
        
        const strengthCtx = document.getElementById('strengthChart');
        if (strengthCtx) {
            strengthChart = new Chart(strengthCtx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Signal Strength (dBm)',
                        data: strengthData,
                        borderColor: '#06ffa5',
                        backgroundColor: 'rgba(6, 255, 165, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointBackgroundColor: '#06ffa5',
                        pointBorderColor: '#ffffff',
                        pointRadius: 4
                    }]
                },
                options: chartOptions
            });
        }
        
    } catch (error) {
        console.error('Error loading history:', error);
        const tbody = document.querySelector('#historyTable tbody');
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2rem; color: #ff006e;">Error: ${error.message}</td></tr>`;
    } finally {
        isLoading = false;
    }
}

// Load history when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(loadHistory, 100);
});

// Refresh every 15 seconds
setInterval(loadHistory, 15000);