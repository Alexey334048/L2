function expandedForm(num) {
    let str = String(num);
    let result = [];

    for (let i = 0; i < str.length; i++) {
        let digit = +str[i];
        if (digit !== 0) {
            let z = str.length - i - 1;
            result.push(digit + "0".repeat(z));
        }
    }

    return result.join(" + ");
}

const { assert } = require('chai');

describe("Tests", () => {
    it("test", () => {
        assert.strictEqual(expandedForm(12), '10 + 2');
        assert.strictEqual(expandedForm(42), '40 + 2');
        assert.strictEqual(expandedForm(70304), '70000 + 300 + 4');
    });
});