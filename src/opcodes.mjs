export const MODE_SLASH = 0;
export const MODE_TEXT = 1;
export const MODE_WHITESPACE = 2;
export const MODE_TAGNAME = 3;
export const MODE_COMMENT = 4;
export const MODE_PROP_SET = 5;
export const MODE_PROP_APPEND = 6;

export const CHILD_APPEND = 0;
export const CHILD_RECURSE = 2;
export const TAG_SET = 3;
export const PROPS_ASSIGN = 4;
export const PROP_SET = MODE_PROP_SET;
export const PROP_APPEND = MODE_PROP_APPEND;

export default {
	MODE_SLASH,
	MODE_TEXT,
	MODE_WHITESPACE,
	MODE_TAGNAME,
	MODE_COMMENT,
	MODE_PROP_SET,
	MODE_PROP_APPEND,
	CHILD_APPEND,
	CHILD_RECURSE,
	TAG_SET,
	PROPS_ASSIGN,
	PROP_SET,
	PROP_APPEND
};
