function isCircleSorted(arr) {
    let drops = 0;
    for (let i = 0; i < arr.length; i++) {
        let next = arr[(i + 1) % arr.length];
        if (arr[i] > next) drops++;
        if (drops > 1) return false;
    }
    return true;
}
describe("Circularly Sorted Array", () => {
    it("example tests", () => {
        assert.strictEqual(isCircleSorted([2, 3, 4, 5, 6]), true);
        assert.strictEqual(isCircleSorted([6, 2, 3, 4, 5]), true);
        assert.strictEqual(isCircleSorted([3, 2, 4, 5, 6]), false);
    });
});