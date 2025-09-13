function primeFactors(n) {
    let result = [];
    for (let f = 2; f <= n; f++) {
        let k = 0;
        while (n % f == 0) {
            n /= f;
            k++;
        }
        if (k > 0) {
            if (k == 1) {
                result.push("(" + f + ")");
            } else {
                result.push("(" + f + "**" + k + ")");
            }
        }
    }
    return result.join('');
}

const { assert, config } = require('chai');
config.truncateThreshold = 0;

describe("Tests", () => {
    it("test", () => {
        assert.strictEqual(primeFactors(7775460), "(2**2)(3**3)(5)(7)(11**2)(17)")
    });
});