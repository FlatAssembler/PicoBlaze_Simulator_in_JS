/*
 * This is some combination of a system testing, happy path testing,
 * and integration testing. It's not a true system testing since the
 * environment it's run in does not resemble the environment used in
 * production (in fact, this environment, be it BunJS or NodeJS, is by
 * orders of magnitude faster), but otherwise it resembles it.
*/

const fs = require('fs'); // Because we will read the
                          // `nQueensPuzzle.psm` file.

global.formatAsAddress =
    require("../headerScript.js").formatAsAddress; // referenced by simulator

const simulator = require("../simulator.js");

const clearGlobals = () => {
  global.registers = [ new Uint8Array(16), new Uint8Array(16) ];
  global.memory = new Uint8Array(256);
  global.PC = 0;
  global.machineCode = [ new Array(4096).fill({hex : "00000", line : 0}) ];
  global.regbank = 0;
  global.flagZ = [ 0, 0 ];
  global.flagC = [ 0, 0 ];
  global.callStack = [];

  global.breakpoints = [];
  global.playing = false;
  global.displayRegistersAndFlags = jest.fn();
  global.alert = (...args) => console.log(args);

  for (let i = 0; i < 4096; i++) {
    const td = document.createElement("td");
    td.setAttribute("id", "PC_label_" + formatAsAddress(i));
    if (!document.getElementById("PC_label_" + formatAsAddress(i)))
      document.body.appendChild(td);
  }

  for (let i = 0; i < 256; i++) {
    const td = document.createElement("td");
    td.setAttribute("id", "memory_" + formatAsByte(i));
    document.body.appendChild(td);
  }

  /* UART setup*/
  global.is_UART_enabled = false;
  global.currentlyReadCharacterInUART = 0;
  const uartInputEl = document.createElement("textarea");
  uartInputEl.setAttribute("id", "UART_INPUT");

  const uartOutputEl = document.createElement("pre");
  uartOutputEl.setAttribute("id", "UART_OUTPUT");
  uartOutputEl.innerText = "";
  if (document.getElementById("UART_OUTPUT"))
    document.getElementById("UART_OUTPUT").innerHTML = "";
  else
    document.body.appendChild(uartOutputEl);
  if (!document.getElementById("UART_INPUT"))
    document.body.appendChild(uartInputEl);
};

const tree = require("../TreeNode.js");
global.TreeNode = tree.TreeNode; // referenced by tokenizer

const tokenizer =
    require("../tokenizer.js"); // Parser depends on the tokenizer to work...

const list_of_directives = require(
    "../list_of_directives.js"); //...as well as on the list of directives.
global.mnemonics = list_of_directives.mnemonics;
global.preprocessor = list_of_directives.preprocessor;

const parser = require("../parser.js");

const preprocessor = require("../preprocessor.js");

const headerScript = require("../headerScript.js");
global.machineCode = headerScript.machineCode;
global.formatAsAddress =
    headerScript.formatAsAddress; // Or else labels won't work.

global.default_base_of_literals_in_assembly = 16;

const assembler = require("../assembler.js");
global.formatAsByte = assembler.formatAsByte; // referenced by simulator

describe("PicoBlaze MachineCode end-to-end tests", () => {
  beforeEach(clearGlobals);
  test("Eight-queens problem", () => {
    const assembly =
        fs.readFileSync(require.resolve("../nQueensPuzzle.psm"), "utf8")
            .replace(/\r\n/g, "\n");
    const abstract_syntax_tree = parser.parse(tokenizer.tokenize(assembly));
    const compilation_context =
        preprocessor.makeCompilationContext(abstract_syntax_tree);
    assembler.assemble(abstract_syntax_tree, compilation_context);
    global.is_UART_enabled = true;
    while (global.PC != compilation_context.labels.get("infinite_loop"))
      simulator.simulateOneInstruction();
    const output = document.getElementById(
        "UART_OUTPUT")[(typeof Bun !== "undefined") ? "innerHTML"
                                                    : "innerText"];
    let expectedOutput = fs.readFileSync(require.resolve("./nQueensPuzzle-expected-output.txt"), "utf8").replace(/\r\n/g, "\n");
    if (typeof Bun !== "undefined")
      expectedOutput = expectedOutput.replace(/\n/g, "<br>");
    expect(output).toBe(expectedOutput);
  })
});
