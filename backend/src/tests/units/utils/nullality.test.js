const assert = require('node:assert')
const { test, after, beforeEach, describe } = require('node:test')
const nullality = require('../../../utils/nullality');

describe('nullality', () => {
    test('should return fasle for no nulls', () => {
        const nullaled = nullality({
            email: "something",
            passwd: "another thing"
        })
        assert.strictEqual(nullaled.nullaled, false);
    });

    test('should return true for presence of null ', () => {
        const nullaled = nullality({
            email: "something",
            passwd: "another thing",
            account_num: null
        })
        assert.strictEqual(nullaled.nullaled, true);
    });

    test('should return a single length array as the only null', () => {
        const nullaled = nullality({
            email: "something",
            passwd: "another thing",
            account_num: null
        })

        console.log(nullaled.results);
        assert.strictEqual(nullaled.results.length, 1);
    });

    test('should return account_num as the only null', () => {
        const nullaled = nullality({
            email: "something",
            passwd: "another thing",
            account_num: null
        })

        console.log(nullaled.results);
        // expect(nullaled.results).toContain('account_num');
        assert.ok(
            nullaled.results.includes('account_num'),
            'Expected results to contain "account_num"'
        );
    });

    test('should return false for empty string', () => {
        const nullaled = nullality('')
        console.log(nullaled)
        assert.strictEqual(nullaled.nullaled, false);
    });

    test('should return false for non-null values', () => {
        assert.strictEqual(nullality(0).nullaled, false);
        assert.strictEqual(nullality(false).nullaled, false);
        assert.strictEqual(nullality({}).nullaled, false);
        assert.strictEqual(nullality([]).nullaled, false);
        assert.strictEqual(nullality('Hello').nullaled, false);
    });
}
);