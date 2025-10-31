// App.js
import React, { useEffect, useState } from "react";
import Map from "./components/Map";
import "./App.css";

function App() {
	const [ipDetails, setIpDetails] = useState({});
	const [lat, setLat] = useState(22.5726); // fallback coords
	const [lon, setLon] = useState(88.3832);
	const [inputIp, setInputIp] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	// Helper: basic IPv4 validator (simple)
	const isValidIPv4 = (ip) => {
		if (!ip) return false;
		const re =
			/^(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}$/;
		return re.test(ip.trim());
	};

	// Fetch IP info; if ip param is empty, fetch client's IP info
	const fetchIpInfo = async (ip = "") => {
		try {
			setError("");
			setLoading(true);
			const endpoint = ip
				? `https://ipapi.co/${ip}/json/`
				: `https://ipapi.co/json/`;
			const res = await fetch(endpoint);
			if (!res.ok) throw new Error(`API error: ${res.status}`);
			const data = await res.json();
			if (data.error) throw new Error(data.reason || "API returned error");

			setIpDetails(data);
			if (data.latitude && data.longitude) {
				setLat(Number(data.latitude));
				setLon(Number(data.longitude));
			} else if (data.latitude === undefined || data.longitude === undefined) {
				// no lat/lon => keep previous or fallback
				setError("No coordinates returned for this IP.");
			}
		} catch (err) {
			setError(err.message || "Failed to fetch IP info");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		// initial load: fetch the client's IP info
		fetchIpInfo();
	}, []);

	const handleLookup = (e) => {
		e.preventDefault();
		setError("");
		if (!inputIp) {
			// blank -> fetch current client IP
			fetchIpInfo();
			return;
		}
		if (!isValidIPv4(inputIp)) {
			setError("Please enter a valid IPv4 address (e.g. 8.8.8.8)");
			return;
		}
		fetchIpInfo(inputIp.trim());
	};

	const handleUseGeolocation = () => {
		setError("");
		if (!navigator.geolocation) {
			setError("Geolocation not supported by this browser.");
			return;
		}
		setLoading(true);
		navigator.geolocation.getCurrentPosition(
			(pos) => {
				setLoading(false);
				const { latitude, longitude } = pos.coords;
				setLat(latitude);
				setLon(longitude);
				setIpDetails((prev) => ({
					...prev,
					ip: prev.ip || "device (browser geolocation)",
				}));
			},
			(err) => {
				setLoading(false);
				setError("Geolocation permission denied or unavailable.");
			},
			{ enableHighAccuracy: true, timeout: 10000 }
		);
	};

	return (
		<div style={{ maxWidth: 900, margin: "0 auto", padding: 16 }}>
			<h1 style={{ textAlign: "center" }}>🌐 IP Address Finder (Leaflet)</h1>

			<form
				onSubmit={handleLookup}
				style={{ display: "flex", gap: 8, margin: "12px 0" }}
			>
				<input
					type="text"
					placeholder="Enter IPv4 (leave blank for your IP)"
					value={inputIp}
					onChange={(e) => setInputIp(e.target.value)}
					style={{ flex: 1, padding: 8 }}
				/>
				<button type="submit" style={{ padding: "8px 12px" }}>
					Lookup
				</button>
				<button
					type="button"
					onClick={() => {
						setInputIp("");
						fetchIpInfo();
					}}
					style={{ padding: "8px 12px" }}
				>
					My IP
				</button>
				<button
					type="button"
					onClick={handleUseGeolocation}
					style={{ padding: "8px 12px" }}
				>
					Use Browser Location
				</button>
			</form>

			{loading && <p>Loading…</p>}
			{error && <p style={{ color: "red" }}>{error}</p>}

			<div style={{ display: "flex", gap: 16, marginTop: 12 }}>
				<div style={{ flex: 1 }}>
					<h3>Your IP:</h3>
					<p style={{ fontSize: 18, fontWeight: 600 }}>{ipDetails.ip || "—"}</p>

					<h4>Approx location</h4>
					<p>
						{ipDetails.city || "—"}, {ipDetails.region || "—"},{" "}
						{ipDetails.country_name || "—"}
					</p>

					<h4>ISP</h4>
					<p>{ipDetails.org || "—"}</p>

					<h4>Lat / Lon</h4>
					<p>
						{lat}, {lon}
					</p>

					<small style={{ color: "#666" }}>
						Note: IP geolocation is approximate. Use browser location for
						accurate device coordinates (requires permission).
					</small>
				</div>

				<div style={{ flex: 1 }}>
					<Map
						lat={lat}
						lon={lon}
						popupText={`${ipDetails.city || ""} ${ipDetails.region || ""} ${
							ipDetails.country_name || ""
						}`}
					/>
				</div>
			</div>
		</div>
	);
}

export default App;
