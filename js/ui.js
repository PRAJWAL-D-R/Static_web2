import { getAuthenticatedImage } from './api.js';

let bpChart = null;

/**
 * Renders the sidebar list of patients
 */
export async function renderPatientList(patients, selectedName) {
    const container = document.getElementById('patient-list');
    container.innerHTML = '';

    for (const patient of patients) {
        const item = document.createElement('div');
        item.className = `patient-item ${patient.name === selectedName ? 'active' : ''}`;
        
        const avatarUrl = await getAuthenticatedImage(patient.profile_picture);

        item.innerHTML = `
            <img src="${avatarUrl}" alt="${patient.name}" class="patient-pic">
            <div class="patient-meta">
                <h4 class="body-emphasized-14pt">${patient.name}</h4>
                <p class="body-secondary-info-14pt">${patient.gender}, ${patient.age}</p>
            </div>
            <span class="icon icon-more" style="margin-left: auto;"></span>
        `;
        
        container.appendChild(item);
    }
}

/**
 * Renders the selected patient's profile in the right panel
 */
export async function renderProfilePanel(patient) {
    document.getElementById('profile-pic').src = await getAuthenticatedImage(patient.profile_picture);
    document.getElementById('profile-name').textContent = patient.name;
    document.getElementById('profile-dob').textContent = patient.date_of_birth;
    document.getElementById('profile-gender').textContent = patient.gender;
    document.getElementById('profile-phone').textContent = patient.phone_number;
    document.getElementById('profile-emergency').textContent = patient.emergency_contact;
    document.getElementById('profile-insurance').textContent = patient.insurance_provider;
}

/**
 * Renders health metric cards (Respiratory, Temperature, Heart Rate)
 */
export function renderHealthMetrics(latestData) {
    // Respiratory
    document.getElementById('respiratory-value').textContent = `${latestData.respiratory_rate.value} bpm`;
    document.getElementById('respiratory-status').textContent = latestData.respiratory_rate.levels;
    
    // Temperature
    document.getElementById('temperature-value').textContent = `${latestData.temperature.value}°F`;
    document.getElementById('temperature-status').textContent = latestData.temperature.levels;
    
    // Heart Rate
    document.getElementById('heart-rate-value').textContent = `${latestData.heart_rate.value} bpm`;
    document.getElementById('heart-rate-status').textContent = latestData.heart_rate.levels;

    // Blood Pressure Numeric Values
    const sys = latestData.blood_pressure.systolic;
    const dia = latestData.blood_pressure.diastolic;

    document.getElementById('systolic-value').textContent = sys.value;
    const sysTrend = document.getElementById('systolic-trend');
    sysTrend.querySelector('span').textContent = sys.levels;
    sysTrend.innerHTML = sys.levels === 'Normal' ? `<span>${sys.levels}</span>` : `
        <span class="icon ${sys.levels.includes('Higher') ? 'icon-up' : 'icon-down'}"></span>
        <span>${sys.levels}</span>
    `;

    document.getElementById('diastolic-value').textContent = dia.value;
    const diaTrend = document.getElementById('diastolic-trend');
    diaTrend.querySelector('span').textContent = dia.levels;
    diaTrend.innerHTML = dia.levels === 'Normal' ? `<span>${dia.levels}</span>` : `
        <span class="icon ${dia.levels.includes('Higher') ? 'icon-up' : 'icon-down'}"></span>
        <span>${dia.levels}</span>
    `;
}

/**
 * Renders the diagnostic list table
 */
export function renderDiagnosticList(list) {
    const tbody = document.getElementById('diagnostic-tbody');
    tbody.innerHTML = '';

    list.forEach(item => {
        const row = document.createElement('tr');
        row.className = 'body-regular-14';
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.description}</td>
            <td>${item.status}</td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Renders the lab results list
 */
export function renderLabResults(results) {
    const container = document.getElementById('lab-list');
    container.innerHTML = '';

    results.forEach(result => {
        const item = document.createElement('div');
        item.className = 'lab-item';
        item.innerHTML = `
            <span>${result}</span>
            <span class="icon icon-download" style="cursor: pointer;"></span>
        `;
        container.appendChild(item);
    });
}

/**
 * Initializes and renders the Blood Pressure line chart
 */
export function renderBloodPressureChart(patient) {
    const ctx = document.getElementById('bp-chart');
    if (!ctx) return;

    // Last 6 months for the chart
    const history = patient.diagnosis_history.slice(0, 6).reverse();
    const labels = history.map(item => `${item.month.substring(0, 3)}, ${item.year}`);
    const systolicData = history.map(item => item.blood_pressure.systolic.value);
    const diastolicData = history.map(item => item.blood_pressure.diastolic.value);

    // Update metrics UI with latest data
    renderHealthMetrics(patient.diagnosis_history[0]);

    if (bpChart) {
        bpChart.destroy();
    }

    bpChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Systolic',
                    data: systolicData,
                    borderColor: '#E66FD2',
                    backgroundColor: '#E66FD2',
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#E66FD2',
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 1,
                    borderWidth: 2
                },
                {
                    label: 'Diastolic',
                    data: diastolicData,
                    borderColor: '#8C6FE6',
                    backgroundColor: '#8C6FE6',
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#8C6FE6',
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 1,
                    borderWidth: 2
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: '#072635',
                    titleFont: { family: 'Manrope', size: 12 },
                    bodyFont: { family: 'Manrope', size: 12 }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    position: 'left',
                    grid: { color: '#CBC8D4', drawBorder: false },
                    ticks: {
                        color: '#072635',
                        font: { family: 'Manrope', size: 12 }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: '#072635',
                        font: { family: 'Manrope', size: 12 }
                    }
                }
            }
        }
    });
}
