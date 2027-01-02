/** @jest-environment node */
const fs = require('fs');

const compiler = require('../aec-to-x86-compiler/compiler.js');
describe("AEC parser", () =>
	{
		test("Quadratic equation", () => {
			const expression = `(-b + sqrt(b * b - 4 * a * c)) / (2 * a)`;
			const array = compiler.tokenizeArth(expression);
			const parsed = compiler.parseArth(array);
			compiler.asm("finit");
			parsed.compile();
			compiler.asm("fstp dword [result]");
                        let expectedOutput = fs.readFileSync(require.resolve("./quadraticEquation.asm"), "utf8").replace(/\r\n/g, "\n");
			expect(compiler.getAssembly()).toBe(
				expectedOutput
			);
		});
	});
