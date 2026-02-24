const Cars = require('../model/cars')

//GET ALL CARS BY ADMIN
exports.getAllCars = async (req, res) =>{
    try{
        console.log("Fetching all cars...");
        const cars = await Cars.find()
        console.log(`Found ${cars.length} cars.`);
        res.json(cars)
    }catch(error){
        console.error("Error fetching cars:", error);
        res.status(500).json ({message: error.message})
    }
}

//POST Cars
exports.addCars = async (req, res) => {
    try{
        console.log("Adding new car:", req.body);
        const {name, brand, pricePerDay, isAvailable} = req.body
        
        // Simple validation
        if(!name || !brand || !pricePerDay) {
            return res.status(400).json({message: "Name, brand and pricePerDay are required"});
        }

        const car = new Cars({
            name,
            brand,
            pricePerDay,
            isAvailable: isAvailable !== undefined ? isAvailable : true
        })
        await car.save()
        console.log("Car added successfully:", car._id);
        res.status(201).json(car)
    }catch(error){
        console.error("Error adding car:", error);
        // Check for duplicate key error (MongoDB code 11000)
        if (error.code === 11000) {
            return res.status(400).json({ message: "Car with this name already exists" });
        }
        res.status(400).json ({message: error.message})
    }
}

//PUT CARS
exports.updateCars = async (req, res) =>{
    try{
        console.log(`Updating car ${req.params.id} with`, req.body);
        const car = await Cars.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        )
        if(!car){
            console.log("Car not found for update");
            return res.status(404).json({message: "Car Not Found"})
        }
        res.json(car)
    }catch(error){
        console.error("Error updating car:", error);
        res.status(500).json({message: error.message})
    }
}

//DELETE CARS
exports.deleteCars = async (req, res) =>{
    try{
        console.log(`Attempting to delete car with ID: ${req.params.id}`);
        const car = await Cars.findByIdAndDelete(req.params.id)
        if(!car){
            console.log("Car not found or already deleted");
            return res.status(404).json({message: "Car Not Found"})
        }
        console.log("Car deleted successfully");
        res.json({message: "Car deleted successfully"})    
    }catch(error){
        console.error("Error deleting car:", error);
        res.status(500).json({message: error.message})
    }
}

//GET SINGLE CAR BY ID
exports.getCarById = async (req, res) =>{
    try{
        console.log(`Fetching car with ID: ${req.params.id}`);
        const car = await Cars.findById(req.params.id)
        if(!car){
             console.log("Car not found");
            return res.status(404).json({message: "Car Not Found"})
        }
        res.json(car)
    }catch(error){
        console.error("Error fetching car by ID:", error);
        res.status(500).json({message: error.message})
    }
}


    


