import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'// Without this the map tiles render scrambled
import '../styles/componentsCss/LocationPicker.css'
import { addTileLayer, toLatLng } from '../util/mapUtil'

const DEFAULT_CENTER = [-28.4793, 24.6727]// South Africa, shown when no coordinates are set yet
const DEFAULT_ZOOM = 5
const PICKED_ZOOM = 15
const MARKER_STYLE = { radius: 10, color: '#323A42', weight: 3, fillColor: '#0d6efd', fillOpacity: 0.7 }

// Leaflet map for choosing coordinates. Clicking the map calls onPick(latitude, longitude).
// The marker follows the latitude/longitude props, so typing in the inputs or
// "USE MY LOCATION" also moves it.
export default function LocationPicker({ latitude, longitude, onPick, disabled = false, id = 'locationPicker', labelledBy }) {
    const containerRef = useRef(null)// The <div> Leaflet draws into
    const mapRef = useRef(null)// The Leaflet map instance
    const markerRef = useRef(null)// Marker for the chosen location (null until there is one)
    const onPickRef = useRef(onPick)// Latest handlers, so the click listener isn't re-bound every render
    const disabledRef = useRef(disabled)
    onPickRef.current = onPick
    disabledRef.current = disabled

    const latLng = toLatLng({ latitude: latitude === '' ? null : latitude, longitude: longitude === '' ? null : longitude })
    const lat = latLng?.[0]
    const lng = latLng?.[1]
    // Ignore out-of-range values while the user is still typing
    const validPoint = latLng != null && Math.abs(lat) <= 90 && Math.abs(lng) <= 180

    // Create the map once, and remove it when the component unmounts
    useEffect(() => {
        const map = L.map(containerRef.current, { scrollWheelZoom: false })// Don't hijack page scrolling
            .setView(validPoint ? [lat, lng] : DEFAULT_CENTER, validPoint ? PICKED_ZOOM : DEFAULT_ZOOM)
        addTileLayer(map)
        if (validPoint) markerRef.current = L.circleMarker([lat, lng], MARKER_STYLE).addTo(map)

        map.on('click', (event) => {
            if (disabledRef.current) return
            const { lat: clickedLat, lng: clickedLng } = event.latlng.wrap()// Keep longitude within -180..180
            onPickRef.current?.(clickedLat.toFixed(6), clickedLng.toFixed(6))
        })

        // Redraw tiles if the form's layout changes size (e.g. panel opening, window resize)
        const resizeObserver = new ResizeObserver(() => map.invalidateSize())
        resizeObserver.observe(containerRef.current)

        mapRef.current = map
        return () => {
            resizeObserver.disconnect()
            map.remove()
            mapRef.current = null
            markerRef.current = null
        }
        // Only create once; the effect below keeps the marker in sync
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Move (or add/remove) the marker when the coordinates change
    useEffect(() => {
        const map = mapRef.current
        if (!map) return
        if (!validPoint) {
            markerRef.current?.remove()
            markerRef.current = null
            return
        }
        if (markerRef.current) markerRef.current.setLatLng([lat, lng])
        else markerRef.current = L.circleMarker([lat, lng], MARKER_STYLE).addTo(map)
        // Only re-centre when the point is off screen (e.g. typed in or found by geolocation),
        // so clicking on the map doesn't make it jump
        if (!map.getBounds().contains([lat, lng])) {
            map.setView([lat, lng], Math.max(map.getZoom(), PICKED_ZOOM))
        }
    }, [lat, lng, validPoint])

    return (
        <div className='pickerMapWrapper'>
            <div
                ref={containerRef}
                id={id}
                className={`pickerMap${disabled ? ' pickerMapDisabled' : ''}`}
                role='region'
                aria-labelledby={labelledBy}
                aria-label={labelledBy ? undefined : 'Map for choosing the incident coordinates'}
                aria-describedby={`${id}Hint`}
            />
            <p className='inputMsg' id={`${id}Hint`}>
                {validPoint
                    ? `SELECTED: ${lat.toFixed(6)}, ${lng.toFixed(6)} — CLICK THE MAP TO CHANGE IT`
                    : 'CLICK THE MAP TO SET THE LATITUDE AND LONGITUDE (OR ENTER THEM ABOVE)'}
            </p>
        </div>
    )
}
