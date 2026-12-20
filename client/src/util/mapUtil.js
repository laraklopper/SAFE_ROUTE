import L from 'leaflet'

// Marker colours by incident state (also used by the map legend)
export const MARKER_COLORS = {
    verified: '#d9534f',
    pending: '#f0ad4e',
    expired: '#6c757d',
}

// Marker colour by state: expired > pending > verified
export const markerColor = (incident) => {
    if (incident.isExpired) return MARKER_COLORS.expired
    if ((incident.verification?.status || 'pending') === 'pending') return MARKER_COLORS.pending
    return MARKER_COLORS.verified
}

// [lat, lng] for an incident, or null if it has no usable coordinates
export const toLatLng = (incident) => {
    if (incident?.latitude == null || incident?.longitude == null) return null
    const lat = Number(incident.latitude)
    const lng = Number(incident.longitude)
    return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null
}

// Add the OpenStreetMap tiles to a Leaflet map
export const addTileLayer = (map) => L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map)
