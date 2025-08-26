const getFormattedDate = ()=> {
    const now = new Date(); 
    console.log('date generated: ', now.toISOString().replace("T"," ").substring(0, 19))
    return now.toISOString().replace("T"," ").substring(0, 19);
  }

const validateAndFormatDate = (givenDate) => {
    const given_date = new Date(givenDate)
    try{
        console.log('given date: ', given_date.toISOString().replace("T", " ").substring(0, 19), "Error: test error")

        const regex = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/;
        if (regex.test(givenDate)){
            if (givenDate instanceof Date){
                return givenDate
            }
            else{
                return new Date(givenDate).toISOString().replace("T"," ").substring(0, 19)
            }
            
        }
        else {
            return given_date.toISOString().replace("T"," ").substring(0, 19);
        }
    }
    catch(e){
        console.log('error checking date', e, given_date)
        if (isNaN(given_date.getTime()) || given_date === undefined || given_date === null) {
            console.log('invalid 1')
            throw new Error('InvalidDateError')
        }
        console.log('invalid 2')
        throw new Error('InvalidDateError')
    }
}


module.exports = {
    validateAndFormatDate,
    getFormattedDate
}
