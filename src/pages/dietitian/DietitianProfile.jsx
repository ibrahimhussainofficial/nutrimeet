import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets_admin/assets";
import { db, auth } from "../../config/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";


const DietitianProfile = () => {
  const [isEdit, setIsEdit] = useState(false);

  const [dietImg, setDietImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [address, setAddress] = useState("");
  const [fees, setFees] = useState("");
  const [about, setAbout] = useState("");
  const [speciality, setSpeciality] = useState("Clinical Dietitian");
  const [degree, setDegree] = useState("");

  const fetchData = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const docRef = doc(db, "dietitians", user.uid);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        const data = snap.data();
        setName(data.name || "");
        setEmail(data.email || user.email); // fallback to Firebase Auth email
        setExperience(data.experience || "1 Year");
        setAddress(data.address || "");
        setFees(data.fees || "");
        setAbout(data.about || "");
        setSpeciality(data.speciality || "Clinical Dietitian");
        setDegree(data.degree || "");
        setDietImg(data.image || null); // store image URL if uploaded
      }
    };

  const onSubmitHandler = (e) => {
    e.preventDefault();
  };

  // ✅ save/update dietitian data
  const onSaveHandler = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const docRef = doc(db, "dietitians", user.uid);
    await setDoc(
      docRef,
      {
        name,
        email,
        experience,
        address,
        fees,
        about,
        speciality,
        degree,
        image: dietImg ? (typeof dietImg === "string" ? dietImg : URL.createObjectURL(dietImg)) : null,
        profileComplete: true,
      },
      { merge: true } // merge so we don’t overwrite everything
    );

    setIsEdit(false);
  };


  useEffect(() => {
    fetchData();
  }, []);

  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
      <h2 className="mb-3 text-lg font-medium">Your Details</h2>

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
            disabled={!isEdit}
          />
          <p>
            Upload your <br /> Picture
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start gap-10 text-gray-600">
          <div className="w-full lg:flex-1 flex flex-col gap-4">

            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="name">Name</label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                className="border border-gray-300 rounded px-3 py-2"
                type="text"
                id="name"
                placeholder="Name"
                required
                readOnly={!isEdit}
              />
            </div>

            <div className="flex flex-col flex-1 gap-1">
              <label htmlFor="email">Email</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                className="border border-gray-300 rounded px-3 py-2"
                type="text"
                id="email"
                placeholder="Email"
                required
                readOnly='true'
              />
            </div>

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
                readOnly={!isEdit}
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
                readOnly={!isEdit}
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
                disabled={!isEdit}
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
                disabled={!isEdit}
              >
                <option value="Clinical Dietitian">Clinical Dietitian</option>
                <option value="Pediatric Dietitian">Pediatric Dietitian</option>
                <option value="Sports Nutritionist">Sports Nutritionist</option>
                <option value="Renal Dietitian">Renal Dietitian</option>
                <option value="Oncology Dietitian">Oncology Dietitian</option>
                <option value="Weight Control">Weight Control</option>
              </select>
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
                readOnly={!isEdit}
              />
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
            readOnly={!isEdit}
          />
        </div>

        {isEdit ? <button
          type="submit"
          onClick={()=>{setIsEdit(false); onSaveHandler()}}
          className="bg-primary px-10 py-3 mt-4 text-white rounded"
        >
          Save Details
        </button> : <button
          type="submit"
          onClick={()=>setIsEdit(true)}
          className="bg-primary px-10 py-3 mt-4 text-white rounded"
        >
          Edit Details
        </button>}

      </div>
    </form>
  );
};

export default DietitianProfile;
