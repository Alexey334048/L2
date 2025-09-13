function hasTwoCubeSums(n) {
    const pairs = [];
    const limit = Math.cbrt(n) | 0;

    for (let a = 1; a <= limit; a++) {
        for (let b = a + 1; b <= limit; b++) {
            if (a ** 3 + b ** 3 === n) {
                pairs.push([a, b]);
            }
        }
    }

    for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
            const [a, b] = pairs[i];
            const [c, d] = pairs[j];
            if (new Set([a, b, c, d]).size === 4) {
                return true;
            }
        }
    }
    return false;
}

const { assert } = require('chai');

describe("Tests", () => {
    it("test", () => {
        assert.strictEqual(hasTwoCubeSums(1729), true); // 9³+10³ = 1³+12³
        assert.strictEqual(hasTwoCubeSums(42), false);
    });
});