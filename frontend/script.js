let myChart;
//const token = localStorage.getItem('token');

// Cloud Proxy URL for your backend
const BASE_URL =
  "https://mkhuselinnyam-5500.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai";

// Redirect if not logged in
//if (!token) window.location.href = 'auth.html';

const activityForm = document.getElementById('activity-form');
const logList = document.getElementById('log-list');
const totalDisplay = document.getElementById('total-emissions');

// --- 1. Chart Logic ---
function initChart() {
    const ctx = document.getElementById('myChart').getContext('2d');
    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Transport', 'Food', 'Energy'],
            datasets: [{
                data: [0, 0, 0],
                backgroundColor: ['#3498db', '#e67e22', '#2ecc71'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

function updateChart(totals) {
    if (!myChart) {
        initChart();
    }
    // Update the data array inside the first dataset
    myChart.data.datasets[0].data = [
        totals.transport || 0,
        totals.food || 0,
        totals.energy || 0
    ];
    myChart.update();
}

// --- 2. Data Fetching ---
async function fetchActivities() {
    try {
        const res = await fetch(`${BASE_URL}/api/activities`, {
            headers: { 'x-auth-token': token }
        });
        const activities = await res.json();
        
        const totals = { transport: 0, food: 0, energy: 0 };
        logList.innerHTML = '';
        let grandTotal = 0;

        activities.forEach(act => {
            grandTotal += act.co2;
            if (totals[act.category] !== undefined) {
                totals[act.category] += act.co2;
            }

            const li = document.createElement('li');
            li.className = 'log-item';
            li.innerHTML = `<span><strong>${act.name}</strong> (${act.category})</span> <span>${act.co2} kg</span>`;
            logList.appendChild(li);
        });

        totalDisplay.innerText = `${grandTotal.toFixed(2)} kg CO₂`;
        updateChart(totals);
    } catch (err) {
        console.error("Error fetching activities:", err);
    }
}

// --- 3. Event Listeners ---
activityForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const newActivity = {
        name: document.getElementById('name').value,
        co2: parseFloat(document.getElementById('co2').value),
        category: document.getElementById('cat').value
    };

    try {
        const res = await fetch(`${BASE_URL}/api/activities`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'x-auth-token': token 
            },
            body: JSON.stringify(newActivity)
        });

        if (res.ok) {
            activityForm.reset();
            fetchActivities(); 
        }
    } catch (err) {
        alert("Error saving activity");
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'auth.html';
});

// Initial Load
fetchActivities();
