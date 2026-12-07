import {
	TAG_SET,
	PROPS_ASSIGN,
	PROP_SET,
	PROP_APPEND
} from './opcodes.mjs';

// Evaluated static subtrees are memoized separately from the scan result,
// keyed by render function (`h`) and by the child operation list. This keeps
// the opcode list reusable and prevents one renderer's nodes from leaking
// into another renderer.
const NODE_CACHES = new Map();

const getNodeCache = h => {
	let cache = NODE_CACHES.get(h);
	if (!cache) {
		cache = new WeakMap();
		NODE_CACHES.set(h, cache);
	}
	return cache;
};

export const evaluate = (h, built, fields, args) => {
	let tmp;
	const nodes = getNodeCache(h);

	// `build()` used the first element of the operation list as
	// temporary workspace. Now that `build()` is done we can use
	// that space to track whether the current element is "dynamic"
	// (i.e. it or any of its descendants depend on dynamic values).
	built[0] = 0;

	for (let i = 1; i < built.length; i++) {
		const type = built[i++];

		// Set `built[0]`'s appropriate bits if this element depends on a dynamic value.
		const value = built[i] ? ((built[0] |= type ? 1 : 2), fields[built[i++]]) : built[++i];

		if (type === TAG_SET) {
			args[0] = value;
		}
		else if (type === PROPS_ASSIGN) {
			args[1] = Object.assign(args[1] || {}, value);
		}
		else if (type === PROP_SET) {
			(args[1] = args[1] || {})[built[++i]] = value;
		}
		else if (type === PROP_APPEND) {
			args[1][built[++i]] += (value + '');
		}
		else if (type) { // type === CHILD_RECURSE
			// Set the operation list (including the staticness bits) as
			// `this` for the `h` call.
			if (value[0] === 0 && nodes.has(value)) {
				tmp = nodes.get(value);
			}
			else {
				tmp = h.apply(value, evaluate(h, value, fields, ['', null]));
				if (value[0] === 0) {
					nodes.set(value, tmp);
				}
			}
			args.push(tmp);

			if (value[0]) {
				// Set the 2nd lowest bit it the child element is dynamic.
				built[0] |= 2;
			}
		}
		else { // type === CHILD_APPEND
			args.push(value);
		}
	}

	return args;
};
