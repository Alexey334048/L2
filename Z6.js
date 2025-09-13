function toWeirdCase(str) {
    let words = str.split(" ");
    let result = [];

    for (let w = 0; w < words.length; w++) {
        let word = words[w];
        let newWord = "";

        for (let i = 0; i < word.length; i++) {
            if (i % 2 === 0) {
                newWord += word[i].toUpperCase();
            } else {
                newWord += word[i].toLowerCase();
            }
        }

        result.push(newWord);
    }

    return result.join(" ");
}

describe('Tests', function() {

    const { assert } = require('chai');

    function doTest(input, expected) {
        const actual = toWeirdCase(input);
        const message = `for ${JSON.stringify(input)}\n`;
        assert.strictEqual(actual, expected, message);
    }

    it('Sample Tests', function() {
        doTest('This is a test', 'ThIs Is A TeSt');
        doTest('', '');
        doTest('unique', 'UnIqUe');
        doTest('UPPER CASE', 'UpPeR CaSe');
        doTest('lower case', 'LoWeR CaSe');
    });
});