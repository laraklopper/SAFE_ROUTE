import React, { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'// Without this the map tiles render scrambled
import '../styles/componentsCss/LocationMap.css'
import { addTileLayer, markerColor, toLatLng } from '../util/mapUtil'

const LOCATION_ZOOM = 15

// Shows a single incident's location on a small map
export default function LocationMap({ incident }) {
    const containerRef = useRef(null)// The <div> Leaflet draws into
    const mapRef = useRef(null)// The Leaflet map instance
    const markerRef = useRef(null)

    const latLng = toLatLng(incident)
    const lat = latLng?.[0]
    const lng = latLng?.[1]
    const hasLocation = latLng != null
    const color = incident ? markerColor(incident) : undefined

    // Create the map when there is a location to show, and remove it when the component unmounts
    useEffect(() => {
        if (!hasLocation || mapRef.current) return
        const map = L.map(containerRef.current, { scrollWheelZoom: false })// Don't hijack page scrolling
            .setView([lat, lng], LOCATION_ZOOM)
        addTileLayer(map)
        markerRef.current = L.circleMarker([lat, lng], { radius: 10, color, fillColor: color, fillOpacity: 0.7 })
            .addTo(map)
        mapRef.current = map
        return () => {
            map.remove()
            mapRef.current = null
            markerRef.current = null
        }
        // Only (re)create when a location appears or disappears; the effect below handles moves
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [hasLocation])

    // Move the map and marker when the incident's location or status changes (e.g. after an update)
    useEffect(() => {
        if (lat == null || !mapRef.current) return
        mapRef.current.setView([lat, lng], mapRef.current.getZoom())
        markerRef.current.setLatLng([lat, lng])
        markerRef.current.setStyle({ color, fillColor: color })
    }, [lat, lng, color])

    if (!hasLocation) return <p className='detailValue'>No valid location to show on the map.</p>
    return <div ref={containerRef} className='locationMap' role='region' aria-label='Map of the incident location' />
}
