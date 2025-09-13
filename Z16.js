function howManyTimes(time1, time2) {
    const start = new Date(time1);
    const end = new Date(time2);
    let count = 0;

    for (let t = new Date(start); t < end; t.setSeconds(t.getSeconds() + 1)) {
        const h = t.getHours();
        const m = t.getMinutes();
        const s = t.getSeconds();

        if (m === 0 && s < (h % 12 || 12)) {
            count++;
        }

        if (m === 30 && s === 0) {
            count++;
        }
    }

    return count;
}

const chai = require('chai');
const assert = chai.assert;

describe("Tests", () => {
    it("test", () => {
        assert.strictEqual(howManyTimes("2016-08-14 11:35:00", "2016-08-14 12:05:00"), 12);
        assert.strictEqual(howManyTimes("2016-08-14 11:35:00", "2016-08-14 12:00:01"), 1);
        assert.strictEqual(howManyTimes("2016-08-14 12:00:00", "2016-08-14 12:00:01"), 1);
        assert.strictEqual(howManyTimes("2016-08-14 12:00:00", "2016-08-14 12:00:11"), 11);
        assert.strictEqual(howManyTimes("2016-08-14 12:00:00", "2016-08-14 12:01:00"), 12);
        assert.strictEqual(howManyTimes("2016-08-14 12:00:00", "2016-08-14 12:30:00"), 12);
        assert.strictEqual(howManyTimes("2016-08-14 12:00:00", "2016-08-14 12:31:00"), 13);
        assert.strictEqual(howManyTimes("2016-08-14 12:00:00", "2016-08-14 13:01:00"), 14);
        assert.strictEqual(howManyTimes("2016-08-14 11:35:00", "2016-08-14 23:35:00"), 90);
        assert.strictEqual(howManyTimes("2016-08-14 11:35:00", "2016-08-15 11:35:00"), 180);
    });
});