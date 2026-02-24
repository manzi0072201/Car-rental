const mongoose = require ('mongoose')
const connectDB = async () => {
    try{
        await mongoose.connect("mongodb://localhost:27017/Renting")
        console.log('Your Database is connected')
    }catch(error){
        console.log('Error Connecting to database', error.message)
    }
}

module.exports = connectDB
