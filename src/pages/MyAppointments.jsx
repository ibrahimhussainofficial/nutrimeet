import React, { useEffect, useState } from "react";
import { db, auth } from "../config/firebase";
import { collection, getDocs, query, where, deleteDoc, doc } from "firebase/firestore";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch current patient's appointments
  const fetchAppointments = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const q = query(
          collection(db, "appointments"),
          where("patient.uid", "==", user.uid) // match embedded patient.uid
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
  useEffect(() => {
    fetchAppointments();
  }, []);

  // 🔹 Cancel Appointment (delete from Firestore)
  const handleCancel = async (apptId) => {
    try {
      await deleteDoc(doc(db, "appointments", apptId));
      setAppointments((prev) => prev.filter((appt) => appt.id !== apptId));
    } catch (error) {
      console.error("Error canceling appointment:", error);
    }
  };

  if (loading) return <p className="mt-12 text-center text-gray-500">Loading appointments...</p>;

  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">
        My Appointments
      </p>

      <div>
        {appointments.length > 0 ? (
          appointments.map((item) => (
            <div
              className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b"
              key={item.id}
            >
              {/* Dietitian Image */}
              <div>
                <img
                  className="w-32 bg-indigo-50"
                  src={item.dietitian?.image || "/default-dietitian.png"}
                  alt="dietitian"
                />
              </div>

              {/* Appointment Info */}
              <div className="flex-1 text-sm text-zinc-600">
                <p className="text-neutral-800 font-semibold">
                  {item.dietitian?.name}
                </p>
                <p>{item.dietitian?.speciality}</p>

                <p className="text-zinc-700 font-medium mt-1">Address:</p>
                <p className="text-xs">{item.dietitian?.address || "N/A"}</p>

                <p className="text-xs mt-1">
                  <span className="text-sm text-neutral-700 font-medium">
                    Date & Time:
                  </span>{" "}
                  {item.slotDate} | {item.slotTime}
                </p>

                <p className="text-xs mt-1">
                  <span className="text-sm text-neutral-700 font-medium">
                    Status:
                  </span>{" "}
                  {item.status}
                </p>
              </div>

              {/* Cancel Button */}
              <div className="flex flex-col gap-2 justify-end">
                <button
                  onClick={() => handleCancel(item.id)}
                  className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300"
                >
                  Cancel Appointment
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 mt-6">You have no appointments yet.</p>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
