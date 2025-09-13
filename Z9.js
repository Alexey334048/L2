function solution(str) {
    if (str.length % 2 !== 0) {
        str += "_";
    }
    let result = [];
    for (let i = 0; i < str.length; i += 2) {
        result.push(str[i] + str[i + 1]);
    }
    return result;
}

const { assert } = require('chai');

describe("Split Strings", () => {
    it("Basic tests", () => {
        assert.deepEqual(solution("abcdef"), ["ab", "cd", "ef"]);
        assert.deepEqual(solution("abcdefg"), ["ab", "cd", "ef", "g_"]);
        assert.deepEqual(solution(""), []);
    });
});