import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";

const RelatedDietitians = ({ dietId, speciality }) => {
  const navigate = useNavigate();
  const [relDiets, setRelDiets] = useState([]);

  const fetchDietitians = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "dietitians"));
      const dietitiansData = querySnapshot.docs.map((doc) => ({
        _id: doc.id,
        ...doc.data(),
      }));

      // ✅ filter by speciality and exclude the current dietitian
      const filtered = dietitiansData.filter(
        (diet) => diet.speciality === speciality && diet._id !== dietId
      );

      setRelDiets(filtered);
    } catch (error) {
      console.error("Error fetching dietitians:", error);
    }
  };

  useEffect(() => {
    if (speciality) fetchDietitians();
  }, [dietId, speciality]);

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h2 className="text-3xl font-medium">Related Dietitians</h2>
      <p className="sm:w-1/3 text-center text-sm">
        Simply browse through our extensive list of trusted dietitians.
      </p>
      <div className="w-full grid grid-cols-[var(--grid-cols-auto)] gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {relDiets.slice(0, 5).map((item, index) => (
          <div
            onClick={() => {
              navigate(`/appointment/${item._id}`);
              scrollTo(0, 0);
            }}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            key={index}
          >
            <img
              className="bg-blue-50"
              src={item.image || "/default-dietitian.png"}
              alt="dietitian image"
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
      <button
        onClick={() => {
          scrollTo(0, 0);
          navigate("/dietitians");
        }}
        className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 cursor-pointer"
      >
        more
      </button>
    </div>
  );
};

export default RelatedDietitians;
