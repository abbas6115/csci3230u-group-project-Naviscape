"use client";

import { useState } from "react";

import { APIProvider, Map, AdvancedMarker, Pin, InfoWindow,} from "@vis.gl/react-google-maps";
import { API_KEY } from "./locations";

import LocationCard from "./LocationCard";

const MAPID = import.meta.env.VITE_map_key

export default function MapContainer({location}) {
  const [open, setOpen] = useState(false);  
    

    // how zoomed in the map is, higher number means more zoomed in
  const DEFAULT_ZOOM = 13


  return (
    <APIProvider apiKey={API_KEY} >
      <div className="map-container" style={{ height: "40vh", width: "100%" }}>
        <Map defaultZoom={DEFAULT_ZOOM} defaultCenter={location.coords} mapId={MAPID}>
          <AdvancedMarker position={location.coords} onClick={() => setOpen(true)}>
            <Pin
              background={"red"}
              borderColor={"red"}
              glyphColor={"white"}
            />
          </AdvancedMarker>
        </Map>
      </div>
    </APIProvider>
  );
}