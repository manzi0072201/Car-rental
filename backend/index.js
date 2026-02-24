const express = require('express')
const cors = require ('cors')
const mongoose = require('mongoose')
const connectDB = require('./config/db')

const authRoutes = require('./routes/authRoutes');
const carRoutes = require('./routes/carRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

connectDB ()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/bookings', bookingRoutes);


PORT = 1000
app.listen(PORT, ()=>console.log(`Application is running on http://localhost:${PORT}`))



