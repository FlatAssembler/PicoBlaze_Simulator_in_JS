const compiler = require('../aec-to-x86-compiler/compiler.js');
describe("AEC tokenizer", () =>
	{
		beforeEach(()=>{
			const zatvori = document.createElement("div");
			zatvori.id = "zatvori";
			document.body.appendChild(zatvori);
		});
		test("A smoke test", () => {
			const expression = `((abs(-(pow(sin(alpha),2)+pow(cos(alpha),2))-(-1))<1/1000)&((2+2=5)|(3+1>3.5))&(not(abs(arcsin(45)-mod(15/2,1))<1/1000)))+(2+2>5?3+3<7?1:-2:2+2-4<1?0:2+2<4?-1:-3)+('A'+2='C'?0:-1) ;This should always output '1' (However, because the 'pow' in i486 Assembly doesn't support negative bases, this works only for 0<alpha<90.).`;
			const array = compiler.tokenize(expression);
			expect(array.map((token)=>{return '\'' + token + '\'';}).join(', ')).toBe("'(', '(', 'abs(', '-', '(', 'pow(', 'sin(', 'alpha', ')', ',', '2', ')', '+', 'pow(', 'cos(', 'alpha', ')', ',', '2', ')', ')', '-', '(', '-', '1', ')', ')', '<', '1', '/', '1000', ')', '&', '(', '(', '2', '+', '2', '=', '5', ')', '|', '(', '3', '+', '1', '>', '3.5', ')', ')', '&', '(', 'not(', 'abs(', 'arcsin(', '45', ')', '-', 'mod(', '15', '/', '2', ',', '1', ')', ')', '<', '1', '/', '1000', ')', ')', ')', '+', '(', '2', '+', '2', '>', '5', '?', '3', '+', '3', '<', '7', '?', '1', ':', '(', '-', '2', ')', ':', '2', '+', '2', '-', '4', '<', '1', '?', '0', ':', '2', '+', '2', '<', '4', '?', '(', '-', '1', ')', ':', '(', '-', '3', ')', ')', '+', '(', '65', '+', '2', '=', '67', '?', '0', ':', '(', '-', '1', ')', ')'");
		});
	});
