function bingo(ticket, win) {
    let Win = 0;

    for (let i = 0; i < ticket.length; i++) {
        let [str, num] = ticket[i];

        for (let j = 0; j < str.length; j++) {
            if (str.charCodeAt(j) == num) {
                Win++;
                break;
            }
        }
    }
    return Win >= win ? 'Winner!' : 'Loser!';
}
const assert = require('chai').assert

describe("Tests", () => {
    it('Fixed tests', () => {
        assert.strictEqual(bingo([
            ['ABC', 65],
            ['HGR', 74],
            ['BYHT', 74]
        ], 2), 'Loser!');
        assert.strictEqual(bingo([
            ['ABC', 65],
            ['HGR', 74],
            ['BYHT', 74]
        ], 1), 'Winner!');
        assert.strictEqual(bingo([
            ['HGTYRE', 74],
            ['BE', 66],
            ['JKTY', 74]
        ], 3), 'Loser!');
    });
});