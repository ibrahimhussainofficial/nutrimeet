import React from 'react'
import { Route, Routes } from 'react-router'
import DietitianDashboard from '../pages/dietitian/DietitianDashboard'
import DietitianAppointments from '../pages/dietitian/DietitianAppointments'
import DietitianProfile from '../pages/dietitian/DietitianProfile'
import DietitianAddDetails from '../pages/dietitian/DietitianAddDetails'

const DietitianRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<></>} />
        <Route path="/dietitian-dashboard" element={<DietitianDashboard />} />
        <Route path="/dietitian-appointments" element={<DietitianAppointments />} />
        <Route path="/dietitian-profile" element={<DietitianProfile />} />
        <Route path="/dietitian-details" element={<DietitianAddDetails />} />
    </Routes>
  );
};

export default DietitianRoutes