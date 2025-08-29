import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets_admin/assets";
import { auth, db } from "../../config/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate } from "react-router";

const DietitianAddDetails = () => {
  const [dietImg, setDietImg] = useState(false);
  const [experience, setExperience] = useState("1 Year");
  const [address, setAddress] = useState("");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("Clinical Dietitian");
  const [degree, setDegree] = useState("");

  const navigate = useNavigate();

  const checkProfile = async () => {
    if (!auth.currentUser) return;
    const _id = auth.currentUser.uid;

    const userDoc = await getDoc(doc(db, "dietitians", _id));
    if (userDoc.exists() && userDoc.data().profileComplete) {
      navigate("/dietitian-dashboard");
    }
  };

  useEffect(() => {
    checkProfile();
  }, [navigate]);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const _id = auth.currentUser.uid;

      await updateDoc(doc(db, "dietitians", _id), {
        profileComplete: true,
        address,
        degree,
        fees,
        experience,
        speciality,
        about,
        updatedAt: new Date(),
      });

      navigate("/dietitian-dashboard");
    } catch (error) {
      console.error("Error saving details:", error);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <h2 className="mb-3 text-lg font-medium">Add Details</h2>

      <div className="bg-white px-8 py-8 border border-gray-300 rounded w-full max-w-4xl max-h-[80vh] overflow-y-scroll">
        <div className="flex items-center gap-4 mb-8 text-gray-500">
          <label htmlFor="diet-img">
            <img
              className="w-16 bg-gray-100 rounded-full cursor-pointer"
              src={dietImg ? URL.createObjectURL(dietImg) : assets.upload_area}
              alt=""
            />
          </label>
          <input
            onChange={(e) => setDietImg(e.target.files[0])}
            type="file"
            id="diet-img"
            hidden
          />
          <p>
            Upload your <br /> Picture
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="address">Address</label>
              <input
                onChange={(e) => setAddress(e.target.value)}
                value={address}
                className="border border-gray-300 rounded px-3 py-2"
                type="text"
                id="address"
                placeholder="Address"
                required
              />
            </div>

            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="education">Education</label>
              <input
                type="text"
                onChange={(e) => setDegree(e.target.value)}
                value={degree}
                id="education"
                className="border border-gray-300 rounded px-3 py-2"
                placeholder="Education"
                required
              />
            </div>

            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="fees">Fees</label>
              <input
                onChange={(e) => setFees(e.target.value)}
                value={fees}
                className="border border-gray-300 rounded px-3 py-2"
                type="number"
                id="fees"
                placeholder="Fees"
                required
              />
            </div>
          </div>

          <div className="w-full lg:flex-1 flex flex-col gap-4">
            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="experience">Experience</label>
              <select
                onChange={(e) => setExperience(e.target.value)}
                value={experience}
                className="border border-gray-300 rounded px-3 py-2"
                name="experience"
                id="experience"
              >
                <option value="1 Year">1 Year</option>
                <option value="2 Years">2 Years</option>
                <option value="3 Years">3 Years</option>
                <option value="4 Years">4 Years</option>
                <option value="5 Years">5 Years</option>
                <option value="6 Years">6 Years</option>
                <option value="7 Years">7 Years</option>
                <option value="8 Years">8 Years</option>
                <option value="9 Years">9 Years</option>
                <option value="10 Years">10 Years</option>
                <option value="10+ Years">10+ Years</option>
              </select>
            </div>

            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="speciality">Speciality</label>
              <select
                onChange={(e) => setSpeciality(e.target.value)}
                value={speciality}
                className="border border-gray-300 rounded px-3 py-2"
                name="speciality"
                id="speciality"
              >
                <option value="Clinical Dietitian">Clinical Dietitian</option>
                <option value="Pediatric Dietitian">Pediatric Dietitian</option>
                <option value="Sports Nutritionist">Sports Nutritionist</option>
                <option value="Renal Dietitian">Renal Dietitian</option>
                <option value="Oncology Dietitian">Oncology Dietitian</option>
                <option value="Weight Control">Weight Control</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-2 text-gray-600">
          <label className="mt-4 mb-2" htmlFor="about">
            About
          </label>
          <textarea
            onChange={(e) => setAbout(e.target.value)}
            value={about}
            id="about"
            className="w-full px-4 pt-2 border border-gray-300 rounded"
            placeholder="Write about you..."
            rows={5}
            required
          />
        </div>

        <button
          type="submit"
          className="bg-primary px-10 py-3 mt-4 text-white rounded"
        >
          Save Details
        </button>
      </div>
    </form>
  );
};

export default DietitianAddDetails;
