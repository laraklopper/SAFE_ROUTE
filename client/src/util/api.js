// api.js
// Base URL of the Express server (override with REACT_APP_API_URL in client/.env)
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001'

// Safely parse a JSON response (avoids a crash if the server returns non-JSON)
export const readJson = (response) => response.json().catch(() => ({}))

/* Send an authenticated request to the server using the stored JWT token.
Returns { ok, status, data } so callers can check ok and read data.message */
export const apiRequest = async (path, { method = 'GET', body } = {}) => {
    const token = localStorage.getItem('token')
    if (!token) {
        return { ok: false, status: 401, data: { message: 'User is not authenticated. Please log in again.' } }
    }
    const response = await fetch(`${API_URL}${path}`, {
        method,//HTTP Request method
        mode: 'cors',
        headers: {
            'Content-Type': 'application/json',//Specify the Content-Type in the payload as JSON
            'Authorization': `Bearer ${token}`,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
    })
    const data = await readJson(response)
    return { ok: response.ok, status: response.status, data }
}
