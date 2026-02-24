const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const User = require('./model/user');
const Cars = require('./model/cars');

const seedData = async () => {
    try {
        await connectDB();
        console.log('Database Connected for Seeding');

        // Check if admin exists
        const adminUser = await User.findOne({ username: 'admin' });
        if (!adminUser) {
            const hashedPassword = await bcrypt.hash('admin123', 10);
            await User.create({
                username: 'admin',
                password: hashedPassword
            });
            console.log('Admin created: username=admin, password=admin123');
        } else {
            console.log('Admin user already exists');
        }

        // Seed sample cars
        const carsData = [
            { name: 'Camry', brand: 'Toyota', pricePerDay: '45', isAvailable: true },
            { name: 'Civic', brand: 'Honda', pricePerDay: '40', isAvailable: true },
            { name: 'Accord', brand: 'Honda', pricePerDay: '50', isAvailable: true },
            { name: 'Corolla', brand: 'Toyota', pricePerDay: '38', isAvailable: true },
            { name: 'Altima', brand: 'Nissan', pricePerDay: '42', isAvailable: true }
        ];

        /*
           Note: The schema for Cars uses 'isAvailable' instead of 'available'
           and 'pricePerDay' as a String. I've adapted the data accordingly.
        */

        // Using loop to handle unique constraints gracefully
         for (const car of carsData) {
            const existingCar = await Cars.findOne({ name: car.name });
            if (!existingCar) {
                await Cars.create(car);
                console.log(`Car seeded: ${car.name}`);
            } else {
                console.log(`Car already exists: ${car.name}`);
            }
        }

        console.log('Seeding process completed');
        process.exit();

    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
