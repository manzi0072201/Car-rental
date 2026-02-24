import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/NavBar';
import AddCar from './Pages/AddCar';
import AdminDashboard from './Pages/AdminDashboard';
import Booking from './Pages/Booking';
import EditCar from './Pages/EditCar';
import Login from './Pages/Login';
import ViewCars from './Pages/ViewCars';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<ViewCars />} />
        <Route path="/view-cars" element={<ViewCars />} />
        <Route path="/book-car" element={<Booking />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/add-car" element={<AddCar />} />
        <Route path="/edit-car/:id" element={<EditCar />} />
      </Routes>
    </Router>
  );
}

export default App;
