/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { build, treeify, evaluate } from '../src/index.mjs';

describe('treeify', () => {
	test('turns a static scan into a tree', () => {
		expect(treeify(build(['<div id=hello>a</div>']), [])).toEqual({
			tag: 'div',
			props: [{ id: ['hello'] }],
			children: ['a']
		});
	});

	test('uses field values for dynamic tags, props and children', () => {
		const Tag = () => {};
		const name = 'world';
		expect(treeify(build(['<', ' id=', '>hi ', '</', '>']), [Tag, name, 'you', Tag])).toEqual({
			tag: Tag,
			props: [{ id: [name] }],
			children: ['hi ', 'you']
		});
	});

	test('keeps nested elements and multiple roots', () => {
		expect(treeify(build(['<a><b /></a><c />']), [])).toEqual([
			{ tag: 'a', props: [], children: [{ tag: 'b', props: [], children: [] }] },
			{ tag: 'c', props: [], children: [] }
		]);
	});

	test('does not consume the scan result when evaluating nodes', () => {
		const built = build(['<div><span>a</span></div>']);
		const tree = treeify(built, []);
		const firstH = (tag, props, ...children) => ({ name: 'first', tag, props, children });
		const secondH = (tag, props, ...children) => ({ name: 'second', tag, props, children });

		const first = evaluate(firstH, built, [], [])[0];
		const second = evaluate(secondH, built, [], [])[0];
		const again = evaluate(firstH, built, [], [])[0];

		expect(again).toBe(first);
		expect(again.children[0]).toBe(first.children[0]);
		expect(second.children[0]).not.toBe(first.children[0]);
		expect(treeify(built, [])).toEqual(tree);
	});
});
