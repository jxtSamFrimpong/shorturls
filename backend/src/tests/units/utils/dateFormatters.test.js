const assert = require('node:assert')
const { test, after, beforeEach, describe } = require('node:test')
const {validateAndFormatDate, getFormattedDate} = require('../../../utils/dateFormatters');


describe('Date Formatters', () => {
    test('should return a value that can be converted to a valid date string', () => {
        const formattedDate = getFormattedDate();
        const date = new Date(formattedDate);
        assert.strictEqual(formattedDate, validateAndFormatDate(date));
    });

    test('should return the current date even when arguments are passed to getFormattedDate', () => {
        const formattedDate = getFormattedDate('2023-10-01');
        const now = new Date();
        const expectedDate = now.toISOString().replace("T", " ").substring(0, 19);
        assert.strictEqual(formattedDate.toString(), expectedDate.toString());
    });

    test('should return the current date even if the input is not a valid date', () => {
        const formattedDate = getFormattedDate('🚀');
        const now = new Date();
        const expectedDate = now.toISOString().replace("T", " ").substring(0, 19);
        assert.strictEqual(formattedDate, expectedDate);
    });

    test('should throw an error for invalid date strings in validateAndFormatDate', () => {
        assert.throws(() => validateAndFormatDate('invalid-date'), {
            name: 'Error',
            message: 'InvalidDateError'
        });
    });

    test('should format a valid date string correctly in validateAndFormatDate', () => {
        const formattedDate = validateAndFormatDate('2023-10-01T12:34:56Z');
        assert.strictEqual(formattedDate, '2023-10-01 12:34:56');
    });

    test('should format a Date object correctly in validateAndFormatDate', () => {
        const date = new Date('2023-10-01T12:34:56Z');
        const formattedDate = validateAndFormatDate(date);
        assert.strictEqual(formattedDate, '2023-10-01 12:34:56');
    });

    test('should throw an error for non-date inputs in validateAndFormatDate', () => {
        assert.throws(() => validateAndFormatDate("2020-15-15"), {
            name: 'Error',
            message: 'InvalidDateError'
        });
    });
});