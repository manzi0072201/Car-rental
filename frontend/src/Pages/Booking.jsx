import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../api/config';

const Booking = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const queryParams = new URLSearchParams(location.search);
    const carId = queryParams.get('carId');

    const [car, setCar] = useState(null);
    const [booking, setBooking] = useState({
        customerName: '',
        startDate: '',
        endDate: '',
        totalPrice: 0
    });

    useEffect(() => {
        if (carId) {
            axios.get(`${API_BASE_URL}/api/cars/${carId}`)
                .then(res => setCar(res.data))
                .catch(err => console.error(err));
        }
    }, [carId]);

    if (!carId) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Select a Car to Book</h2>
                <p className="text-gray-600 mb-8">Please browse our available cars and select one to proceed with booking.</p>
                <Link to="/view-cars" className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                    Browse Cars
                </Link>
            </div>
        );
    }



    const calculatePrice = (start, end, pricePerDay) => {
        if (start && end && pricePerDay) {
            const startDate = new Date(start);
            const endDate = new Date(end);
            const timeDiff = endDate.getTime() - startDate.getTime();
            const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
            return daysDiff > 0 ? daysDiff * pricePerDay : 0;
        }
        return 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBooking(prev => {
            const temp = { ...prev, [name]: value };
            if (name === 'startDate' || name === 'endDate') {
                const start = name === 'startDate' ? value : prev.startDate;
                const end = name === 'endDate' ? value : prev.endDate;
                temp.totalPrice = calculatePrice(start, end, car?.pricePerDay);
            }
            return temp;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_BASE_URL}/api/bookings`, { ...booking, carId });
            alert('Booking Successful!');
            navigate('/');
        } catch (err) {
            console.error(err);
            alert('Booking Failed: ' + (err.response?.data?.message || err.message));
        }
    };

    if (!car) return <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-600">Loading car details...</div>;

    return (
        <div className="max-w-md mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Checkout</h2>
            
            <div className="bg-white shadow-lg sm:rounded-lg overflow-hidden">
                <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                     <h3 className="text-lg leading-6 font-medium text-gray-900">{car.brand} {car.name}</h3>
                     <p className="mt-1 max-w-2xl text-sm text-gray-500">${car.pricePerDay} / day</p>
                </div>
                <div className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Customer Name</label>
                            <input 
                                type="text" 
                                name="customerName" 
                                value={booking.customerName} 
                                onChange={handleChange} 
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" 
                                required 
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                <input 
                                    type="date" 
                                    name="startDate" 
                                    value={booking.startDate} 
                                    onChange={handleChange} 
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" 
                                    required 
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">End Date</label>
                                <input 
                                    type="date" 
                                    name="endDate" 
                                    value={booking.endDate} 
                                    onChange={handleChange} 
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border" 
                                    required 
                                />
                            </div>
                        </div>
                        
                        <div className="bg-gray-50 p-4 rounded-md">
                            <div className="flex justify-between items-center text-lg font-semibold text-gray-900">
                                <span>Total Price:</span>
                                <span>${booking.totalPrice}</span>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
                        >
                            Confirm Booking
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Booking;
