import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { assets } from "../assets/assets_frontend/assets";
import RelatedDietitians from "../components/RelatedDietitians";
import { db, auth } from "../config/firebase"; // firebase imports
import { doc, getDoc, addDoc, collection } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

const Appointment = () => {
  const { dietId } = useParams();

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [dietInfo, setDietInfo] = useState(null);
  const [dietSlots, setDietSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [patient, setPatient] = useState(null);

  // ✅ Get current logged-in user details from Firebase Auth + Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const patientDoc = await getDoc(doc(db, "patients", user.uid));
        if (patientDoc.exists()) {
          setPatient({ id: user.uid, ...patientDoc.data() });
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // ✅ Fetch single dietitian from Firestore
  const fetchDietitian = async () => {
    try {
      const docRef = doc(db, "dietitians", dietId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setDietInfo({ id: docSnap.id, ...docSnap.data() });
      }
    } catch (error) {
      console.error("Error fetching dietitian:", error);
    }
  };
  useEffect(() => {
    fetchDietitian();
  }, [dietId]);

  // ✅ Generate available slots
  const getAvailableSlots = () => {
    setDietSlots([]);

    let today = new Date();
    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime,
        });

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDietSlots((prev) => [...prev, timeSlots]);
    }
  };

  // ✅ Book Appointment in Firestore
  const bookAppointment = async () => {
    if (!slotTime) return alert("Please select a time slot!");
    if (!patient) return alert("Please login as a patient to book!");

    try {
      await addDoc(collection(db, "appointments"), {
        dietitian: dietInfo,
        patient: patient,
        slotDate: dietSlots[slotIndex][0].datetime.toDateString(),
        slotTime: slotTime,
        createdAt: new Date(),
        status: "pending", // you can change this later to confirmed/cancelled
      });

      setSlotTime(""); // reset
    } catch (error) {
      console.error("Error booking appointment:", error);
    }
  };

  useEffect(() => {
    if (dietInfo) getAvailableSlots();
  }, [dietInfo]);

  return (
    dietInfo && (
      <div>
        {/* ----------------- Dietitian Details ---------------------- */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div>
            <img
              className="bg-primary w-full sm:max-w-72 rounded-lg"
              src={dietInfo.image || "/default-dietitian.png"}
              alt="dietitian image"
            />
          </div>
          <div className="flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0">
            {/* ------------ Diet Info: name, degree, speciality ---------- */}
            <p className="flex items-center gap-2 text-2xl font-medium text-gray-900">
              {dietInfo.name}
              <img
                className="w-5"
                src={assets.verified_icon}
                alt="verified icon"
              />
            </p>
            <div className="flex items-center gap-2 text-sm mt-1 text-gray-600">
              <p>
                {dietInfo.degree} - {dietInfo.speciality}
              </p>
              <button className="py-0.5 px-2 border text-xs rounded-full">
                {dietInfo.experience}
              </button>
            </div>

            {/* ------------------ Diet About --------------------- */}
            <div>
              <p className="flex items-center gap-1 text-sm font-medium text-gray-900 mt-3">
                About <img src={assets.info_icon} alt="info icon" />
              </p>
              <p className="text-sm text-gray-500 max-w-[700px] mt-1">
                {dietInfo.about}
              </p>
            </div>
            <p className="text-gray-500 font-medium mt-4">
              Appointment fee:{" "}
              <span className="text-gray-700">
                {'Rs.'} {dietInfo.fees}
              </span>
            </p>
          </div>
        </div>

        {/* ------------------- Booking Slots ------------------------- */}
        <div className="sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700">
          <p>Booking Slots</p>
          <div className="flex gap-3 items-center w-full overflow-x-scroll mt-4">
            {dietSlots.length &&
              dietSlots.map((item, index) => (
                <div
                  onClick={() => setSlotIndex(index)}
                  className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                    slotIndex === index
                      ? "bg-primary text-white"
                      : "border border-gray-200"
                  }`}
                  key={index}
                >
                  <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
                </div>
              ))}
          </div>

          <div className="flex items-center gap-3 w-full overflow-x-scroll mt-4">
            {dietSlots.length &&
              dietSlots[slotIndex].map((item, index) => (
                <p
                  onClick={() => setSlotTime(item.time)}
                  className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${
                    item.time === slotTime
                      ? "bg-primary text-white"
                      : "text-gray-500 border border-gray-300"
                  }`}
                  key={index}
                >
                  {item.time.toLowerCase()}
                </p>
              ))}
          </div>
          <button onClick={bookAppointment} className="bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6 hover:scale-105 tansition-all duration-300 cursor-pointer">
            Book an appointment
          </button>
        </div>

        {/* ---------------- Listing Related Dietitians ---------------- */}
        <RelatedDietitians dietId={dietId} speciality={dietInfo.speciality} />
      </div>
    )
  );
};

export default Appointment;
