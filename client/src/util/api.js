// api.js
// Base URL of the Express server (override with REACT_APP_API_URL in client/.env)
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001'

// Safely parse a JSON response (avoids a crash if the server returns non-JSON)
export const readJson = (response) => response.json().catch(() => ({}))
