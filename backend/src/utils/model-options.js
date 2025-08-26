const {NODE_ENV} = require('./config');
const modelOptionsGen = (tablename)=> {
    return {
        //schema: 'shorturls',
        schema: NODE_ENV === 'development' ? 'public' : NODE_ENV === 'public' ? 'test' : 'public',
        tableName: tablename,
        timestamps: false,
        freezeTableName: true
    }
}

module.exports = modelOptionsGen;