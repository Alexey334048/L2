function longest(arr, n) {
    let sorted = arr.slice().sort((a, b) => {
        if (b.length !== a.length) {
            return b.length - a.length;
        }
        return arr.indexOf(a) - arr.indexOf(b);
    });

    return sorted[n - 1];
}

describe("Tests", () => {
    it("test", () => {
        Test.assertEquals(longest(['Hello', 'World', 'Codewars', 'Katas'], 3), 'World');
        Test.assertEquals(longest(['Hello', 'World', 'Codewars', 'Katas'], 4), 'Katas');
        Test.assertEquals(longest(['aa', 'bb', 'cc', 'dd', 'eee', 'b', 'f', 'ff', 'hhh', 'gggg'], 4), 'aa');
        Test.assertEquals(longest(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'k'], 1), 'a');
        Test.assertEquals(longest(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'k', 'l'], 1), 'a');
    });
});