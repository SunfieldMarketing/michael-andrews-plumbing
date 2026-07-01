"use client"

import dynamic from "next/dynamic"

const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => (
    <div
      style={{ height: "420px" }}
      className="w-full bg-neutral-100 animate-pulse flex items-center justify-center text-neutral-400 text-sm font-medium"
    >
      Loading interactive map…
    </div>
  ),
})

export default function MapLoader() {
  return <MapComponent />
}
