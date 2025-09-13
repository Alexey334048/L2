function findMissing(arr) {
    let n = arr.length + 1;
    let d = (arr[arr.length - 1] - arr[0]) / (n - 1);

    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i + 1] - arr[i] !== d) {
            return arr[i] + d;
        }
    }
}
const { assert } = require('chai');

describe('Example tests', function() {
    it('Testing with [1, 3, 4]', function() {
        assert.strictEqual(findMissing([1, 3, 4]), 2);
    });
});