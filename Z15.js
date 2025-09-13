function howManyTimes(time1, time2) {
    const start = new Date(time1);
    const end = new Date(time2);

    let total = 0;
    let cur = new Date(start);

    function addStrikes(time) {
        if (time >= end) return;
        const h = time.getHours() % 12 || 12;
        if (time.getMinutes() === 0 && time.getSeconds() === 0) {
            for (let i = 0; i < h; i++) {
                let strikeTime = new Date(time.getTime() + i * 1000);
                if (strikeTime >= start && strikeTime < end) total++;
            }
        }
        if (time.getMinutes() === 30 && time.getSeconds() === 0) {
            if (time >= start && time < end) total++;
        }
    }

    let next = new Date(cur);
    next.setSeconds(0, 0);

    while (next < end) {
        addStrikes(next);
        if (next.getMinutes() === 0) {
            next.setMinutes(30);
        } else {
            next.setHours(next.getHours() + 1, 0, 0, 0);
        }
    }

    return total;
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