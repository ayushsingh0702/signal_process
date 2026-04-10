async function loadDataset() {
    try {
        const response = await fetch('http://localhost:8080/dataset');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const text = await response.text();
        const dataset = JSON.parse(text);
        
        if (!dataset || dataset.length === 0) {
            throw new Error('No dataset available');
        }
        
        const thead = document.querySelector('#datasetTable thead');
        const tbody = document.querySelector('#datasetTable tbody');
        
        // Clear existing content
        thead.innerHTML = '';
        tbody.innerHTML = '';
        
        // Headers
        const headers = Object.keys(dataset[0]);
        const headerRow = document.createElement('tr');
        headers.forEach(header => {
            const th = document.createElement('th');
            th.textContent = header;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        
        // Data rows (limit to first 100 for performance)
        const limitedData = dataset.slice(0, 100);
        limitedData.forEach(row => {
            const tr = document.createElement('tr');
            headers.forEach(header => {
                const td = document.createElement('td');
                const value = row[header];
                td.textContent = typeof value === 'object' ? JSON.stringify(value) : value;
                tr.appendChild(td);
            });
            tbody.appendChild(tr);
        });
        
        // Show info
        const info = document.createElement('p');
        info.style.marginTop = '1rem';
        info.style.color = 'var(--text-secondary)';
        info.textContent = `Showing ${limitedData.length} of ${dataset.length} records`;
        document.querySelector('.dataset-wrapper').appendChild(info);
        
    } catch (error) {
        console.error('Error loading dataset:', error);
        const tbody = document.querySelector('#datasetTable tbody');
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.colSpan = 5;
        td.style.textAlign = 'center';
        td.style.padding = '2rem';
        td.style.color = 'var(--danger)';
        td.textContent = 'Error loading dataset: ' + error.message;
        tbody.appendChild(tr);
        tr.appendChild(td);
    }
}

document.getElementById('downloadBtn').addEventListener('click', async () => {
    try {
        const response = await fetch('http://localhost:8080/dataset');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.text();
        const blob = new Blob([data], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dataset.csv';
        a.click();
        URL.revokeObjectURL(url);
    } catch (error) {
        alert('Error downloading: ' + error.message);
    }
});

// Load dataset when page loads
document.addEventListener('DOMContentLoaded', loadDataset);