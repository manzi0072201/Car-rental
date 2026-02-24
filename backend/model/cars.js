const mongoose = require('mongoose')

const carSchema = new mongoose.Schema({
    name:{type:String, required: true, unique: true},
    brand:{type:String, required:true}, // Removed unique constraint
    pricePerDay:{type:String, required:true},
    isAvailable:{type:Boolean, default: true},
    // Adding optional carId reference if needed, but schema seems simple for now. 
    // The previous code had a reference to 'carId' in booking so ensuring consistency.

}, {timestamps: true})
const Cars = mongoose.model('cars', carSchema)
module.exports = Cars
