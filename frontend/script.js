if (!localStorage.getItem('token')) window.location.href = 'auth.html';

document.getElementById('logout-btn').addEventListener('click', () => {
    localStorage.clear();
    window.location.href = 'auth.html';
});

// Chart Logic
const ctx = document.getElementById('myChart').getContext('2d');
let myChart = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: ['Transport', 'Food'], datasets: [{ data: [0, 0], backgroundColor: ['#3498db', '#e67e22'] }] }
});

document.getElementById('activity-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // Logic for updating chart locally (for now)
    const co2 = parseFloat(document.getElementById('co2').value);
    const cat = document.getElementById('cat').value;
    
    if (cat === 'transport') myChart.data.datasets[0].data[0] += co2;
    else myChart.data.datasets[0].data[1] += co2;
    
    myChart.update();
});
