import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

const Dietitians = () => {
  const { speciality } = useParams();
  const [allDietitians, setAllDietitians] = useState([]);
  const [filterDiet, setFilterDiet] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const fetchDietitians = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "dietitians"));
      const dietitianList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setAllDietitians(dietitianList);
    } catch (err) {
      console.error("Error fetching dietitians:", err);
    }
  };

  useEffect(() => {
    fetchDietitians();
  }, []);

  useEffect(() => {
    if (speciality) {
      setFilterDiet(
        allDietitians.filter((diet) => diet.speciality === speciality)
      );
    } else {
      setFilterDiet(allDietitians);
    }
  }, [allDietitians, speciality]);

  return (
    <div>
      <p className="text-gray-600">Browse through the dietitians specialist.</p>
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        {/* Filters */}
        <button
          onClick={() => setShowFilter((prev) => !prev)}
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
            showFilter ? "bg-primary text-white" : ""
          }`}
        >
          Filters
        </button>

        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}
        >
          {[
            "Clinical Dietitian",
            "Pediatric Dietitian",
            "Sports Nutritionist",
            "Renal Dietitian",
            "Oncology Dietitian",
            "Weight Control",
          ].map((cat) => (
            <p
              key={cat}
              onClick={() =>
                speciality === cat
                  ? navigate("/dietitians")
                  : navigate(`/dietitians/${cat}`)
              }
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
                speciality === cat ? "bg-indigo-100 text-black" : ""
              }`}
            >
              {cat}
            </p>
          ))}
        </div>

        {/* Dietitian Cards */}

        <div className="w-full grid grid-cols-[var(--grid-cols-auto)] gap-4 gap-y-6">
          {filterDiet.map((item) => (
            <div
              onClick={() => navigate(`/appointment/${item.id}`)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
              key={item.id}
            >
              <img
                className="bg-blue-50"
                src={item.image || "/default-dietitian.png"}
                alt="dietitian"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dietitians;
