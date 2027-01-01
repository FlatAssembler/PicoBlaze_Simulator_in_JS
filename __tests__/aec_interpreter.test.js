/** @jest-environment node */
const compiler = require('../aec-to-x86-compiler/compiler.js');
describe("AEC parser", () =>
	{
		test("Golden Ratio", () => {
			const expression = `(sqrt(5) + 1) / 2`;
			const array = compiler.tokenizeArth(expression);
			const parsed = compiler.parseArth(array);
			expect(parsed.interpret()).toBe((Math.sqrt(5) + 1) / 2);
		});
	});
