import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'// Without this the map tiles render scrambled
import '../styles/componentsCss/IncidentMap.css'

const DEFAULT_CENTER = [0, 0]// Shown when there are no incidents to fit the map to
const DEFAULT_ZOOM = 2
const SELECTED_ZOOM = 15

// Marker colour by state: expired > pending > verified
const markerColor = (incident) => {
    if (incident.isExpired) return '#6c757d'
    if ((incident.verification?.status || 'pending') === 'pending') return '#f0ad4e'
    return '#d9534f'
}

// Incidents with usable coordinates, paired with their position in the list
const withCoords = (incidents) => incidents
    .map((incident, index) => ({ incident, index, lat: Number(incident.latitude), lng: Number(incident.longitude) }))
    .filter(({ incident, lat, lng }) =>
        incident.latitude != null && incident.longitude != null && Number.isFinite(lat) && Number.isFinite(lng))

// Shows every incident on one map. Clicking a marker opens that incident's panal
export default function IncidentMap({ incidents = [], selectedId, onSelect }) {
    const containerRef = useRef(null)// The <div> Leaflet draws into
    const mapRef = useRef(null)// The Leaflet map instance
    const layerRef = useRef(null)// Group holding all the incident markers
    const fittedRef = useRef(false)// The map has been zoomed to fit the incidents once
    const onSelectRef = useRef(onSelect)// Latest click handler, so markers are not rebuilt when it changes
    onSelectRef.current = onSelect

    // Create the map once, and remove it when the component unmounts
    useEffect(() => {
        const map = L.map(containerRef.current).setView(DEFAULT_CENTER, DEFAULT_ZOOM)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        }).addTo(map)
        layerRef.current = L.featureGroup().addTo(map)
        mapRef.current = map
        return () => {
            map.remove()
            mapRef.current = null
            layerRef.current = null
            fittedRef.current = false
        }
    }, [])

    // Redraw the markers when the incidents or the selection change
    useEffect(() => {
        const map = mapRef.current
        const layer = layerRef.current
        if (!map || !layer) return
        layer.clearLayers()

        const points = withCoords(incidents)
        points.forEach(({ incident, index, lat, lng }) => {
            const isSelected = incident.id === selectedId
            const color = markerColor(incident)
            const marker = L.circleMarker([lat, lng], {
                radius: isSelected ? 12 : 8,
                color: isSelected ? '#000' : color,
                weight: isSelected ? 3 : 2,
                fillColor: color,
                fillOpacity: 0.7,
            })
            // Build the tooltip with textContent so user-entered text is never parsed as HTML
            const tooltip = document.createElement('span')
            tooltip.textContent = `#${index + 1} ${incident.category || 'Incident'}`
                + (incident.isExpired ? ' (expired)' : '')
            marker.bindTooltip(tooltip)
            marker.on('click', () => onSelectRef.current?.(incident.id))
            marker.addTo(layer)
            if (isSelected) marker.bringToFront()
        })

        // Zoom to fit all incidents the first time they load
        if (!fittedRef.current && points.length > 0) {
            map.fitBounds(layer.getBounds(), { padding: [30, 30], maxZoom: SELECTED_ZOOM })
            fittedRef.current = true
        }
    }, [incidents, selectedId])

    // Centre the map on the selected incident
    useEffect(() => {
        const map = mapRef.current
        const point = withCoords(incidents).find(({ incident }) => incident.id === selectedId)
        if (map && point) map.setView([point.lat, point.lng], Math.max(map.getZoom(), SELECTED_ZOOM))
        // Only when the selection changes, not on every incident update
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedId])

    return (
        <div id='incidentMapWrapper'>
            <h5 className='incidentMapHeading'>INCIDENT MAP:</h5>
            <div ref={containerRef} id='incidentMap' role='region' aria-label='Map of reported incidents' />
            <ul className='incidentMapLegend'>
                <li><span className='legendDot' style={{ backgroundColor: '#d9534f' }} />VERIFIED</li>
                <li><span className='legendDot' style={{ backgroundColor: '#f0ad4e' }} />PENDING</li>
                <li><span className='legendDot' style={{ backgroundColor: '#6c757d' }} />EXPIRED</li>
            </ul>
        </div>
    )
}
