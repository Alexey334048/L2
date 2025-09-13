function ipv4Parser(ip, mask) {
    const ipParts = ip.split('.').map(Number);
    const maskParts = mask.split('.').map(Number);

    const network = ipParts.map((octet, i) => octet & maskParts[i]);

    const host = ipParts.map((octet, i) => octet - network[i]);

    return [network.join('.'), host.join('.')];
}
const { assert } = require('chai');

const test = (input, expected) => {
    assert.deepEqual(ipv4Parser(...input), expected, `Test failed for\nip = '${input[0]}',\nmask = '${input[1]}'`);
};

describe('Tests', () => {
    it('Sample Tests', () => {
        test(['192.168.50.1', '255.255.255.0'], ['192.168.50.0', '0.0.0.1']);
        test(['192.168.50.129', '255.255.255.192'], ['192.168.50.128', '0.0.0.1']);
        test(['192.168.50.153', '255.255.255.224'], ['192.168.50.128', '0.0.0.25']);
        test(['65.196.188.53', '255.255.240.0'], ['65.196.176.0', '0.0.12.53']);
        test(['65.196.188.53', '0.0.0.0'], ['0.0.0.0', '65.196.188.53']);
    });
});