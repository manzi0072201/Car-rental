const Booking = require('../model/booking')
const Cars = require('../model/cars')

//GET ALL BOOKING
exports.getAllBooking = async (req, res) =>{
    try{
        const booking = await Booking.find().populate('carId')
        res.json(booking)
    }catch(error){
        res.status(500).json({message: error.message})
    }
}

//POST BOOKING
exports.addBooking = async (req, res) =>{
    try{
        const {customerName, carId, startDate, endDate} = req.body
        const car = await Cars.findById(carId)
        if(!car || !car.isAvailable){
            return res.status(400).json({message: "Car Not Available"})
        }
        const totalPrice = calculateTotalPrice(car.pricePerDay, startDate, endDate)
        const booking = new Booking({
            customerName,
            carId,
            startDate,
            endDate,
            totalPrice
        })
        await booking.save()
        car.isAvailable = false
        await car.save()
        res.status(201).json(booking)
    }catch(error){
        res.status(400).json({message: error.message})
    }
}

function calculateTotalPrice(pricePerDay, startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error("Invalid start or end date");
    }
    if (end < start) {
        throw new Error("End date must be after start date");
    }

    const timeDiff = Math.abs(end - start);
    const diffDays = Math.ceil(timeDiff / (1000 * 60 * 60 * 24)); 
    // Ensure at least 1 day counts if same day, or handle as per logic (assuming 1 day min)
    const days = diffDays === 0 ? 1 : diffDays;
    return days * parseFloat(pricePerDay);
}