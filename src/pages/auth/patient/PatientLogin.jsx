import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../../config/firebase";
import { useDispatch } from "react-redux";
import { setToken, setUser } from "../../../redux/slices/authSlice";

const PatientLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      const userDoc = await getDoc(doc(db, "patients", user.uid));
      if (userDoc.exists()) {
        if (!userDoc.data().profileComplete) {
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
          <h3 className="text-2xl font-semibold">Patient Login</h3>
          <p>Please login to book or manage appointments</p>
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
            className="bg-primary text-white w-full py-2 rounded-md text-base"
          >
            Login
          </button>
          <p>
            Don’t have an account?{" "}
            <Link
              className="text-primary cursor-pointer underline"
              to={"/patient/signup"}
            >
              Create one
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

export default PatientLogin;
