// components/Map.js
import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Icon } from "leaflet";

const markerIcon = new Icon({
	iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
	iconSize: [25, 41],
	iconAnchor: [12, 41],
});

function Recenter({ center, zoom = 13 }) {
	const map = useMap();
	useEffect(() => {
		if (center && Array.isArray(center) && center.length === 2) {
			map.setView(center, zoom, { animate: true });
		}
	}, [center, zoom, map]);
	return null;
}

const Map = ({ lat, lon, popupText }) => {
	const center = [lat || 0, lon || 0];

	return (
		<div
			style={{
				height: "400px",
				width: "100%",
				borderRadius: 8,
				overflow: "hidden",
			}}
		>
			<MapContainer
				center={center}
				zoom={13}
				style={{ height: "100%", width: "100%" }}
			>
				<Recenter center={center} zoom={13} />
				<TileLayer
					attribution="&copy; OpenStreetMap contributors"
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				<Marker position={center} icon={markerIcon}>
					<Popup>{popupText || "Location"}</Popup>
				</Marker>
			</MapContainer>
		</div>
	);
};

export default Map;
