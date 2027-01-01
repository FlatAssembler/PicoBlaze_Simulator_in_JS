/** @jest-environment node */
const compiler = require('../aec-to-x86-compiler/compiler.js');
describe("AEC parser", () =>
	{
		test("A smoke test", () => {
			const expression = `((abs(-(pow(sin(alpha),2)+pow(cos(alpha),2))-(-1))<1/1000)&((2+2=5)|(3+1>3.5))&(not(abs(arcsin(45)-mod(15/2,1))<1/1000)))+(2+2>5?3+3<7?1:-2:2+2-4<1?0:2+2<4?-1:-3)+('A'+2='C'?0:-1) ;This should always output '1' (However, because the 'pow' in i486 Assembly doesn't support negative bases, this works only for 0<alpha<90.).`;
			const array = compiler.tokenizeArth(expression);
			const parsed = compiler.parseArth(array);
			expect(parsed.toLisp()).toBe("(+ (+ (& (& (< (abs (- (- 0 (+ (pow (sin (/ alpha 57.29577951308232)) 2) (pow (cos (/ alpha 57.29577951308232)) 2))) (- 0 1))) (/ 1 1000)) (| (= (+ 2 2) 5) (> (+ 3 1) 3.5))) (not (< (abs (- (* 57.29577951308232 (arcsin 45)) (mod (/ 15 2) 1))) (/ 1 1000)))) (?: (> (+ 2 2) 5) (?: (< (+ 3 3) 7) 1 (- 0 2)) (?: (< (- (+ 2 2) 4) 1) 0 (?: (< (+ 2 2) 4) (- 0 1) (- 0 3))))) (?: (= (+ 65 2) 67) 0 (- 0 1)))");
		});
	});
