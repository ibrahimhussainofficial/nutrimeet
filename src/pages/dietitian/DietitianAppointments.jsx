import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets_admin/assets";
import { db, auth } from "../../config/firebase";
import {
  collection,
  getDocs,
  query,
  where,
  updateDoc,
  doc,
} from "firebase/firestore";

const DietitianAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const calculateAge = (dob) => {
    if (!dob) return "N/A";
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    return age;
  };

  const fetchAppointments = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, "appointments"),
        where("dietitian.uid", "==", user.uid) // match logged in dietitian
      );

      const querySnapshot = await getDocs(q);
      const fetchedAppointments = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setAppointments(fetchedAppointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Handle Accept/Reject Appointment
  const updateStatus = async (apptId, newStatus) => {
    try {
      await updateDoc(doc(db, "appointments", apptId), { status: newStatus });
      setAppointments((prev) =>
        prev.map((appt) =>
          appt.id === apptId ? { ...appt, status: newStatus } : appt
        )
      );
    } catch (error) {
      console.error("Error updating appointment:", error);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-12 text-gray-500">Loading appointments...</p>
    );

  return (
    <div className="w-full max-w-6xl m-5">
      <h2 className="mb-3 text-lg font-medium">All Appointments</h2>

      <div className="bg-white border border-gray-300 rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll">
        <div className="max-sm:hidden grid grid-cols-[0.5fr_2fr_1fr_3fr_1fr_1fr] gap-1 py-3 px-6 border-b border-gray-300">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {appointments.length > 0 ? (
          appointments.map((item, index) => (
            <div
              className="flex flex-wrap justify-between max-sm:gap-5 max-sm:text-base sm:grid grid-cols-[0.5fr_2fr_1fr_3fr_1fr_1fr] gap-1 items-center text-gray-500 py-3 px-6 border-b border-gray-300 hover:bg-gray-50"
              key={item.id}
            >
              <p className="max-sm:hidden">{index + 1}</p>
              <div className="flex items-center gap-2">
                <img
                  className="w-8 rounded-full"
                  src={item.patient?.image || "/default-patient.png"}
                  alt="patient"
                />
                <p>{item.patient?.name}</p>
              </div>
              <p className="max-sm:hidden">{calculateAge(item.patient?.dob)}</p>
              <p>
                {item.slotDate}, {item.slotTime}
              </p>
              <p>
                {'Rs.'} {item.dietitian?.fees || "0"}
              </p>
              {(item.status === 'pending') ?
              <div className="flex">
                <img
                  className="w-10 cursor-pointer"
                  src={assets.cancel_icon}
                  alt="cancel icon"
                  onClick={() => updateStatus(item.id, "cancelled")}
                />
                <img
                  className="w-10 cursor-pointer"
                  src={assets.tick_icon}
                  alt="tick icon"
                  onClick={() => updateStatus(item.id, "accepted")}
                />
              </div>
              : <div>{item.status}</div>}
              
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 mt-6">
            No appointments found.
          </p>
        )}
      </div>
    </div>
  );
};

export default DietitianAppointments;
