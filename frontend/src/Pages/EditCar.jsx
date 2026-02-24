import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../api/config';

const EditCar = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [car, setCar] = useState({ name: '', brand: '', pricePerDay: '', isAvailable: true });

    useEffect(() => {
        // Fetch car data
        axios.get(`${API_BASE_URL}/api/cars/${id}`)
            .then(res => setCar(res.data))
            .catch(err => console.error(err));
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`${API_BASE_URL}/api/cars/${id}`, car);
            navigate('/view-cars');
        } catch (err) {
            console.error(err);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setCar({ ...car, [name]: type === 'checkbox' ? checked : value });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Edit Car</h2>
            <div className="bg-white shadow sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Car Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    value={car.name} 
                                    onChange={handleChange} 
                                    className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500" 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Brand</label>
                                <input 
                                    type="text" 
                                    name="brand" 
                                    value={car.brand} 
                                    onChange={handleChange} 
                                    className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500"
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Price Per Day ($)</label>
                                <input 
                                    type="number" 
                                    name="pricePerDay" 
                                    value={car.pricePerDay} 
                                    onChange={handleChange} 
                                    className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md p-2 border focus:ring-blue-500 focus:border-blue-500"
                                    required 
                                />
                            </div>
                            <div className="flex items-center pt-6">
                                <input 
                                    id="isAvailable" 
                                    name="isAvailable" 
                                    type="checkbox" 
                                    checked={car.isAvailable} 
                                    onChange={handleChange} 
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" 
                                />
                                <label htmlFor="isAvailable" className="ml-2 block text-sm text-gray-900">
                                    Is Available?
                                </label>
                            </div>
                        </div>
                        <div className="flex justify-end">
                             <button
                                type="button"
                                onClick={() => navigate('/admin')}
                                className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-3"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                            >
                                Update Car
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EditCar;
