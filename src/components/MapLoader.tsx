"use client"

import dynamic from "next/dynamic"

const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full rounded-xl border border-border shadow-sm bg-muted animate-pulse flex items-center justify-center text-muted-foreground">Loading interactive map...</div>
})

export default function MapLoader() {
  return <MapComponent />
}
