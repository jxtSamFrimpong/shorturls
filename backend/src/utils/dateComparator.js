/**
 * Compares a given date with the current date to determine if the current date
 * is greater than or equal to the provided date.
 *
 * @function dateComparator
 * @param {string | number | Date} my_date - The date to compare. Can be a string, 
 * a timestamp, or a Date object.
 * @returns {boolean} Returns `true` if the current date is greater than or equal 
 * to the provided date, otherwise `false`.
 * @throws {Error} Throws an error if the provided date is invalid or cannot be parsed.
 */
const dateComparator = (my_date)=> {
    
    //TODO: use typescript to check my_date is a Date
    try{
        const now = new Date()
        const parsed_my_date = new Date(my_date)
        if (isNaN(parsed_my_date.getTime())) {
            throw new Error(`Invalid date provided: ${my_date}`)
        }
        return now.getTime() >= parsed_my_date.getTime()
    }
    catch(e){
        console.log('error checking date', e)
        throw new Error(`Error checking date`)
    }
}

module.exports = dateComparator