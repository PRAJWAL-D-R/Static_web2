/**
 * main.js - Orchestrates the dashboard initialization and data flow
 */

import { getPatients, getAuthenticatedImage } from './api.js';
import { 
  renderPatientList, 
  renderProfilePanel, 
  renderBloodPressureChart,
  renderDiagnosticList,
  renderLabResults
} from './ui.js';

const DEFAULT_PATIENT_NAME = "Jessica Taylor";

/**
 * Loads static assets that are behind authentication
 */
async function initializeStaticAssets() {
  // Handle static data-src images (like logos/icons)
  const images = document.querySelectorAll('img[data-src]');
  for (const img of images) {
    const url = img.getAttribute('data-src');
    if (url) {
      getAuthenticatedImage(url).then(blobUrl => {
        img.src = blobUrl;
      });
    }
  }

  // Handle doctor and other remote images
  const doctorImg = document.querySelector('.user-doctor img');
  if (doctorImg && doctorImg.src.includes('workers.dev')) {
    const originalSrc = doctorImg.src;
    doctorImg.src = ''; // Clear to avoid 401
    getAuthenticatedImage(originalSrc).then(blobUrl => {
      doctorImg.src = blobUrl;
    });
  }
}

/**
 * Main application entry point
 */
async function initDashboard() {
  try {
    // 0. Initialize static assets
    initializeStaticAssets();

    // 1. Fetch data from the API
    const patients = await getPatients();
    
    // 2. Find the target patient (Jessica Taylor)
    const targetPatient = patients.find(p => p.name === DEFAULT_PATIENT_NAME);
    
    if (!targetPatient) {
      console.error(`Patient "${DEFAULT_PATIENT_NAME}" not found in the dataset.`);
      // If not found, show error
      throw new Error(`Patient "${DEFAULT_PATIENT_NAME}" not found.`);
    }

    // 3. Render all components
    renderPatientList(patients, DEFAULT_PATIENT_NAME);
    renderProfilePanel(targetPatient);
    renderBloodPressureChart(targetPatient);
    renderDiagnosticList(targetPatient.diagnostic_list);
    renderLabResults(targetPatient.lab_results);

    console.log("Dashboard initialized successfully for:", DEFAULT_PATIENT_NAME);

  } catch (error) {
    console.error("Dashboard initialization failed:", error);
    document.body.innerHTML = `
      <div style="display:flex; justify-content:center; align-items:center; height:100vh; font-family: 'Manrope', sans-serif; text-align:center;">
        <div style="max-width: 500px; padding: 40px; border-radius: 16px; background: white; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          <h1 style="color:#ff4d4f; margin-bottom: 16px;">Dashboard Error</h1>
          <p style="color: #707070; margin-bottom: 24px;">Failed to load patient data. Please check your connection or API credentials.</p>
          <code style="background:#f5f5f5; padding: 12px; display:block; border-radius: 8px; font-size: 14px;">${error.message}</code>
          <button onclick="location.reload()" style="margin-top: 24px; padding: 12px 24px; border-radius: 41px; background: #01F0D0; border: none; font-weight: 700; cursor: pointer;">Try Again</button>
        </div>
      </div>
    `;
  }
}

// Initializing when the script loads
initDashboard();
