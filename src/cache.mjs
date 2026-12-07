// Scan results are cached per render function (`h`) and per template
// strings array. Keeping the two levels together means a template is
// scanned once for a given renderer, while different renderers never
// share (or overwrite) each other's operation lists.
export const CACHES = new Map();

export const getCache = h => {
	let cache = CACHES.get(h);
	if (!cache) {
		cache = new Map();
		CACHES.set(h, cache);
	}
	return cache;
};

export const cache = (h, statics, create) => {
	const templates = getCache(h);
	let built = templates.get(statics);
	if (!built) {
		built = create(statics);
		templates.set(statics, built);
	}
	return built;
};

export default cache;
