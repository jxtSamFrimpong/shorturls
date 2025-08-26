const assert = require('node:assert')
const { test, after, beforeEach, describe } = require('node:test')
const dateComparator = require('../../../utils/dateComparator');
// const { describe, it, expect } = require('@jest/globals');

describe('dateComparator', () => {
    test('should return true if the provided date is in the past', () => {
        const pastDate = new Date();
        pastDate.setDate(pastDate.getDate() - 1); // 1 day in the past
        assert.strictEqual(dateComparator(pastDate), true);
    });

    test('should return false if the provided date is in the future', () => {
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 1); // 1 day in the future
        assert.strictEqual(dateComparator(futureDate), false);
    });

    test('should return true if the provided date is the current date', () => {
        const currentDate = new Date();
        assert.strictEqual(dateComparator(currentDate), true);
    });

    test('should throw an error if the provided date is invalid', () => {
        const invalidDate = 'invalid-date';
        assert.throws(() => dateComparator(invalidDate), {
            name: 'Error',
            message: 'Error checking date'
        })
    });

    test('should handle string representations of valid dates', () => {
        const validDateString = new Date().toISOString();
        assert.strictEqual(dateComparator(validDateString), true);
    });
});