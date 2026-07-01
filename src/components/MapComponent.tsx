"use client"

import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix for default marker icon in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

export default function MapComponent() {
  // Center roughly on North Lauderdale, FL
  const center: [number, number] = [26.2167, -80.2239]
  
  return (
    <div className="h-[400px] w-full rounded-xl overflow-hidden border border-border shadow-sm">
      <MapContainer center={center} zoom={11} scrollWheelZoom={false} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Circle center={center} radius={15000} pathOptions={{ color: '#2563eb', fillColor: '#3b82f6', fillOpacity: 0.2 }} />
        <Marker position={center}>
          <Popup>
            <strong>Michael Andrews Plumbing</strong><br />
            Serving North Lauderdale & surrounding areas.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}
