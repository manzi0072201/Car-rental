import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';


const ViewCars = () => {
    const [cars, setCars] = useState([]);

    useEffect(() => {
        // Fetch cars from backend. Assuming backend API is at API_BASE_URL/cars
        axios.get(`${API_BASE_URL}/api/cars`)
            .then(res => setCars(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Available Cars</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {cars.map(car => (
                    <div key={car._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <div className="h-48 bg-gray-200 w-full object-cover flex items-center justify-center text-gray-400">
                             {/* Placeholder for Image */}
                             <span className="text-4xl">CAR</span>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{car.brand} {car.name}</h3>
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-2xl font-bold text-blue-600">${car.pricePerDay}<span className="text-sm text-gray-500 font-normal">/day</span></span>
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${car.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {car.isAvailable ? 'Available' : 'Unavailable'}
                                </span>
                            </div>
                            {car.isAvailable ? (
                                <Link 
                                    to={`/book-car?carId=${car._id}`}
                                    className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded transition"
                                >
                                    Book Now
                                </Link>
                            ) : (
                                <button disabled className="block w-full text-center bg-gray-300 text-gray-500 font-medium py-2 px-4 rounded cursor-not-allowed">
                                    Rented
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {cars.length === 0 && (
                <div className="text-center py-12">
                     <p className="text-gray-500 text-lg">No cars found at the moment.</p>
                </div>
            )}
        </div>
    );
};

export default ViewCars;
