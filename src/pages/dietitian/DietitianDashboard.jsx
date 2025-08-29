import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets_admin/assets";
import { db, auth } from "../../config/firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const DietitianDashboard = () => {
  const [dietitianId, setDietitianId] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [earnings, setEarnings] = useState(0);
  const [patientsCount, setPatientsCount] = useState(0);

  // ✅ Get current dietitian ID
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setDietitianId(user.uid);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchAppointments = async () => {
    try {
      const q = query(
        collection(db, "appointments"),
        where("dietitian.id", "==", dietitianId)
      );

      const querySnapshot = await getDocs(q);
      let appts = [];
      let patientsSet = new Set();
      let completedEarnings = 0;

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        appts.push({ id: doc.id, ...data });
        patientsSet.add(data.patient.id); // unique patients

        if (data.status === "accepted") {
            completedEarnings += Number(data.dietitian?.fees) || 0;
          }
      });

      setAppointments(appts);
      setPatientsCount(patientsSet.size);
      setEarnings(completedEarnings);

      // ✅ Calculate earnings
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  // ✅ Fetch appointments for this dietitian
  useEffect(() => {
    if (!dietitianId) return;

    fetchAppointments();
  }, [dietitianId]);

  return (
    <div className="m-5">
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2 bg-white p-4 min-w-52 border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <img className="w-14" src={assets.earning_icon} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-600">
              {'Rs.'} {earnings}
            </p>
            <p className="text-gray-400">Earnings</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white p-4 min-w-52 border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <img className="w-14" src={assets.appointments_icon} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-600">{appointments.length}</p>
            <p className="text-gray-400">Appointments</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white p-4 min-w-52 border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all">
          <img className="w-14" src={assets.patients_icon} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-600">{patientsCount}</p>
            <p className="text-gray-400">Patients</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DietitianDashboard;
