function whatCentury(year) {
    let century = Math.ceil(Number(year) / 100);

    if (century % 100 >= 11 && century % 100 <= 13) {
        return century + "th";
    }

    switch (century % 10) {
        case 1:
            return century + "st";
        case 2:
            return century + "nd";
        case 3:
            return century + "rd";
        default:
            return century + "th";
    }
}
const chai = require("chai");
const assert = chai.assert;

describe("Tests", () => {
    it("test", () => {
        assert.strictEqual(whatCentury("1999"), "20th", "With input '1999' solution produced wrong output");
        assert.strictEqual(whatCentury("2011"), "21st", "With input '2011' solution produced wrong output");
        assert.strictEqual(whatCentury("2154"), "22nd", "With input '2154' solution produced wrong output");
        assert.strictEqual(whatCentury("2259"), "23rd", "With input '2259' solution produced wrong output");
        assert.strictEqual(whatCentury("1234"), "13th", "With input '1234' solution produced wrong output");
        assert.strictEqual(whatCentury("1023"), "11th", "With input '1023' solution produced wrong output");
        assert.strictEqual(whatCentury("2000"), "20th", "With input '2000' solution produced wrong output");
    });
});