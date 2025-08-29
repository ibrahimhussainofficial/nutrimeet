import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../../config/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
// import { useDispatch } from "react-redux";
import { setToken, setUser } from "../../../redux/slices/authSlice";
import { useDispatch } from "react-redux";

const PatientSignup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      await setDoc(doc(db, "patients", user.uid), {
        uid: user.uid,
        name: name,
        email: email,
        role: "patient",
        profileComplete: false,
      });

      const userDoc = await getDoc(doc(db, "patients", user.uid));
      if (userDoc.exists()) {
        if (!userDoc.profileComplete) {
          navigate("/my-profile");
        } else {
          navigate("/");
        }
      }
      
      if (userDoc.data().role === "dietitian") {
        localStorage.setItem("role", "dietitian");
        dispatch(setUser("dietitian"));
      } else {
        localStorage.setItem("role", "patient");
        dispatch(setUser("patient"));
      }
      dispatch(setToken(true));

      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      console.log("Error", error);
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        className="min-h-[80vh] flex items-center"
      >
        <div className="flex flex-col items-start gap-3 m-auto p-8 min-w-[280px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg">
          <h3 className="text-2xl font-semibold">Create Patient Account</h3>
          <p>Please create account to book appointments</p>
          <div className="w-full">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="border border-zinc-300 rounded w-full p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>
          <div className="w-full">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="border border-zinc-300 rounded w-full p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>
          <div className="w-full">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="border border-zinc-300 rounded w-full p-2 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-primary text-white w-full py-2 rounded-md text-base shadow-md hover:bg-primary/90 transition duration-300"
          >
            Create Account
          </button>
          <p>
            Already have an account?{" "}
            <Link
              className="text-primary cursor-pointer underline"
              to={"/patient/login"}
            >
              Login here
            </Link>
          </p>
          <button
            onClick={() => navigate("/dietitian/signup")}
            className="bg-gray-200 w-full py-2 rounded-md text-base"
          >
            Join As Dietitian
          </button>
        </div>
      </form>
    </>
  );
};

export default PatientSignup;
