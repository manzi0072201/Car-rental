const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
    customerName:{type:String, required: true},
    carId:{type:mongoose.Schema.Types.ObjectId, ref: 'cars', required:true}, // Adjusted ref to match 'cars' model name
    startDate:{type:Date, required:true},
    endDate:{type:Date, required: true},
    totalPrice:{type:String, required: true}

}, {timestamps: true})

const Booking = mongoose.model('booking', bookingSchema)
module.exports = Booking


