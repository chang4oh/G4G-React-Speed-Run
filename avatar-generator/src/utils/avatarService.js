// src/utils/avatarService.js
import { createAvatar } from "@dicebear/core";
import * as collection from "@dicebear/collection";

/**
 * Generate an avatar as SVG string.
 * @param {string} styleName — e.g. "bottts", "avataaars", etc.
 * @param {string|number} seed — deterministic seed
 * @param {object} [options] — extra style-specific options
 * @returns {string} — SVG XML string
 */
export function generateAvatarSvg(styleName, seed, options = {}) {
	const styleModule = collection[styleName];
	if (!styleModule) {
		throw new Error(`Unknown style ${styleName}`);
	}
	const avatar = createAvatar(styleModule, { seed: String(seed), ...options });
	return avatar.toString(); // SVG XML
}

/**
 * Generate Data URI (base64) version of avatar.
 * Useful to use in `<img src="...">`.
 *
 * @param styleName
 * @param seed
 * @param options
 * @returns {Promise<string>} — e.g. "data:image/svg+xml;base64,...."
 */
export async function generateAvatarDataUri(styleName, seed, options = {}) {
	const styleModule = collection[styleName];
	const avatar = createAvatar(styleModule, { seed: String(seed), ...options });
	return avatar.toDataUri(); // returns Promise<string>
}
