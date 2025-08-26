/**
 * Checks for null or undefined values in the properties of an object.
 *
 * @function
 * @param {Object} obj - The object to check for null or undefined values.
 * @returns {Object} An object containing:
 *   - `results` {Array<string>} - An array of keys whose values are null or undefined.
 *   - `nullaled` {boolean} - A boolean indicating whether any null or undefined values were found.
 *
 * @example
 * const data = { name: "John", age: null, city: undefined };
 * const result = checkNullalityOfNonNullableFields(data);
 * console.log(result);
 * // Output:
 * // {
 * //   results: ["age", "city"],
 * //   nullaled: true
 * // }
 */
const checkNullalityOfNonNullableFields = obj => {
    const results = Object.keys(obj).filter(item => {
      console.log(obj[`${item}`] === null || obj[`${item}`] === undefined);
      if (obj[`${item}`] === null || obj[`${item}`] === undefined) {
        return true;
      } else {
        return false;
      }
    });
  
    return {
      results,
      nullaled: results.length > 0,
    };
  };

module.exports = checkNullalityOfNonNullableFields;