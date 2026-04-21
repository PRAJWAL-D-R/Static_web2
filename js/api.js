/**
 * api.js - Service for interacting with technical assessment API
 */

const API_CONFIG = {
  url: "https://fedskillstest.coalitiontechnologies.workers.dev",
  user: "coalition",
  pass: "skills-test"
};

/**
 * Fetches the complete list of patients
 * @returns {Promise<Array>} List of patient objects
 */
export async function getPatients() {
  const credentials = btoa(`${API_CONFIG.user}:${API_CONFIG.pass}`);
  
  try {
    const response = await fetch(API_CONFIG.url, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch patients:", error);
    throw error;
  }
}

/**
 * Fetches an image with authentication and returns a Blob URL
 * @param {string} url 
 * @returns {Promise<string>}
 */
export async function getAuthenticatedImage(url) {
  const credentials = btoa(`${API_CONFIG.user}:${API_CONFIG.pass}`);
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${credentials}`
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.status}`);
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error("Image loading failed:", url, error);
    return url; // Fallback to original URL
  }
}
