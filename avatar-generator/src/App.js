// src/components/AvatarGenerator.jsx
import React, { useState, useEffect, useMemo } from "react";
import { generateAvatarDataUri } from "../utils/avatarService";
import "./AvatarGenerator.css";

const availableStyles = [
	"avataaars",
	"bottts",
	"jdenticon",
	"identicon",
	"gridy",
	"micah",
];

const AvatarGenerator = () => {
	const [style, setStyle] = useState("bottts");
	const [seed, setSeed] = useState("seed1");
	const [avatarUri, setAvatarUri] = useState("");

	// Regenerate when style or seed changes
	useEffect(() => {
		let canceled = false;
		(async () => {
			try {
				const uri = await generateAvatarDataUri(style, seed);
				if (!canceled) {
					setAvatarUri(uri);
				}
			} catch (err) {
				console.error("Avatar generation error:", err);
			}
		})();
		return () => {
			canceled = true;
		};
	}, [style, seed]);

	const handleNext = () => {
		// you can choose any seed generation logic
		const newSeed = Math.random().toString(36).substring(2, 10);
		setSeed(newSeed);
	};

	const handleDownload = () => {
		// Convert Data URI or SVG to download
		const link = document.createElement("a");
		link.href = avatarUri;
		// you may want to convert to .svg or .png depending on type
		link.download = `avatar-${style}-${seed}.svg`;
		document.body.appendChild(link);
		link.click();
		link.remove();
	};

	return (
		<div className="avatar-generator">
			<h2>Avatar Generator</h2>

			<div className="style-buttons">
				{availableStyles.map((s) => (
					<button
						key={s}
						onClick={() => setStyle(s)}
						className={s === style ? "active" : ""}
					>
						{s}
					</button>
				))}
			</div>

			<div className="avatar-preview">
				{avatarUri ? (
					<img src={avatarUri} alt="Generated Avatar" />
				) : (
					<p>Loading...</p>
				)}
			</div>

			<div className="controls">
				<button onClick={handleNext}>Next</button>
				<button onClick={handleDownload}>Download</button>
			</div>
		</div>
	);
};

export default AvatarGenerator;
