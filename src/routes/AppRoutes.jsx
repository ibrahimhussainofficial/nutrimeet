import React from "react";
import { Route, Routes } from "react-router";
import Home from "../pages/Home";
import Dietitians from "../pages/Dietitians";
import About from "../pages/About";
import Contact from "../pages/Contact";
import MyProfile from "../pages/MyProfile";
import MyAppointments from "../pages/MyAppointments";
import Appointment from "../pages/Appointment";
import PatientSignup from "../pages/auth/patient/PatientSignup";
import DietitianSignup from "../pages/auth/dietitian/DietitianSignup";
import PatientLogin from "../pages/auth/patient/PatientLogin";
import DietitianLogin from "../pages/auth/dietitian/DietitianLogin";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dietitians" element={<Dietitians />} />
      <Route path="/dietitians/:speciality" element={<Dietitians />} />
      <Route path="/patient/signup" element={<PatientSignup />} />
      <Route path="/dietitian/signup" element={<DietitianSignup />} />
      <Route path="/patient/login" element={<PatientLogin />} />
      <Route path="/dietitian/login" element={<DietitianLogin />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/my-profile" element={<MyProfile />} />
      <Route path="/my-appointments" element={<MyAppointments />} />
      <Route path="/appointment/:dietId" element={<Appointment />} />
    </Routes>
  );
};

export default AppRoutes;
