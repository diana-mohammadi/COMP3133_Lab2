const { expect } = require("chai");
const calc = require("../calculator"); 


describe("Calculator Tests (PASS + FAIL for each)", () => {

  // ADD
  it("ADD PASS: add(5,2) should be 7", () => {
    console.log("PASS expected: add(5,2) => 7");
    expect(calc.add(5, 2)).to.equal(7);
  });

  it("ADD FAIL: add(5,2) should be 8", () => {
    console.log("FAIL expected: add(5,2) => 8");
    expect(calc.add(5, 2)).to.equal(8); // intentionally wrong
  });

  // SUB
  it("SUB PASS: sub(5,2) should be 3", () => {
    console.log("PASS expected: sub(5,2) => 3");
    expect(calc.sub(5, 2)).to.equal(3);
  });

  it("SUB FAIL: sub(5,2) should be 5", () => {
    console.log("FAIL expected: sub(5,2) => 5");
    expect(calc.sub(5, 2)).to.equal(5); // intentionally wrong
  });

  // MUL
  it("MUL PASS: mul(5,2) should be 10", () => {
    console.log("PASS expected: mul(5,2) => 10");
    expect(calc.mul(5, 2)).to.equal(10);
  });

  it("MUL FAIL: mul(5,2) should be 12", () => {
    console.log("FAIL expected: mul(5,2) => 12");
    expect(calc.mul(5, 2)).to.equal(12); // intentionally wrong
  });

  // DIV
  it("DIV PASS: div(10,2) should be 5", () => {
    console.log("PASS expected: div(10,2) => 5");
    expect(calc.div(10, 2)).to.equal(5);
  });

  it("DIV FAIL: div(10,2) should be 2", () => {
    console.log("FAIL expected: div(10,2) => 2");
    expect(calc.div(10, 2)).to.equal(2); // intentionally wrong
  });

});
