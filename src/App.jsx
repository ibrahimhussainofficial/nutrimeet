// import React from "react";
// import AppRoutes from "./routes/AppRoutes";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import DietitianNavbar from "./components/DietitianNavbar";
// import DietitianRoutes from "./routes/DietitianRoutes";
// import DietitianSidebar from "./components/DietitianSidebar";
// import { useSelector } from "react-redux";

// const App = () => {
//   const user = useSelector((state) => state.auth.user);

//   return (user === 'dietitian') ? (
//     <div className="bg-[#F8F9FD]">
//       <DietitianNavbar />
//       <div className="flex items-start">
//       <DietitianSidebar />
//       <DietitianRoutes />
//       </div>
//     </div>
//   ) : (
//     <div className="mx-4 sm:mx-[10%]">
//       <Navbar />
//       <AppRoutes />
//       <Footer />
//     </div>
//   );
// };

// export default App;

// App.js
import React, { useEffect, useState } from "react";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DietitianNavbar from "./components/DietitianNavbar";
import DietitianRoutes from "./routes/DietitianRoutes";
import DietitianSidebar from "./components/DietitianSidebar";
import { useSelector, useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./config/firebase";
import { setUser, clearUser, setToken } from "./redux/slices/authSlice";

const App = () => {
  const userRole = useSelector((state) => state.auth.user); // 'dietitian' or 'patient'
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  // ✅ Restore user from Firebase when app starts
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(setToken(true));
        dispatch(setUser(localStorage.getItem("role")));
      } else {
        dispatch(clearUser());
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [dispatch]);

  if (loading) return <p>Loading...</p>; // 👈 prevents flicker

  return userRole === "dietitian" ? (
    <div className="bg-[#F8F9FD]">
      <DietitianNavbar />
      <div className="flex items-start">
        <DietitianSidebar />
        <DietitianRoutes />
      </div>
    </div>
  ) : (
    <div className="mx-4 sm:mx-[10%]">
      <Navbar />
      <AppRoutes />
      <Footer />
    </div>
  );
};

export default App;
