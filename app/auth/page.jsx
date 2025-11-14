/** @format */
"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Cookies from "js-cookie";

import { Eye, EyeOff } from "lucide-react";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formStatus, setFormStatus] = useState("login");
    const [showPassword, setShowPassword] = useState(false);
  const router = useRouter()

  const handleSignup = async () => {
   
   try {
 await createUserWithEmailAndPassword(
  auth,
  email,
  password
);

toast.success("Sign Up success Pleas log in");
setFormStatus('login')
   } catch (error) {
    toast.error(error.message);
   }
  };

  const handleLogin = async () => {
    try {
      const userCredential  = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      await updateProfile(user, { displayName: name.toLocaleUpperCase() });
      const token = await user.getIdToken();
      Cookies.set("auth_token", token, { expires: 7 });
      router.push('/')
      return user;

    } catch (error) {
       toast.error(error.message);
        
    }
  };

  return (
    <section className=" min-h-[86vh] flex flex-col items-center justify-center">
      <h3 className="text-4xl mb-5 text-blue-500">
        {formStatus === "login" ? "log in" : "Sign up"}
      </h3>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="bg-white  w-screen md:w-1/3   dark:bg-gray-900 rounded shadow-xl px-6 py-8 flex flex-col "
      >
        <label className="text-sm text-gray-500" htmlFor="name">
          Name
        </label>
        <input
          autoComplete="true"
          type="name"
          id="name"
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className=" px-3 py-2 rounded bg-gray-100 dark:bg-gray-800 mb-6 focus:outline-0 text-gray-950 dark:text-gray-50 text-md"
        />
        <label className="text-sm text-gray-500" htmlFor="email">
          Email
        </label>

        <input
          autoComplete="true"
          type="email"
          id="email"
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className=" px-3 py-2 rounded bg-gray-100 dark:bg-gray-800 mb-6 focus:outline-0 text-gray-950 dark:text-gray-50 text-md"
        />
        <label className="text-sm text-gray-500" htmlFor="password">
          Password
        </label>
        <div className="w-full relative  ">
          <input
            autoComplete="true"
            onChange={(e) => setPassword(e.target.value)}
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="Password"
            className="w-full px-3 py-2 rounded bg-gray-100 dark:bg-gray-800 mb-6 focus:outline-0 text-gray-950 dark:text-gray-50 text-md"
          />
          <button
            className="cursor-pointer absolute right-3 top-1/6  text-gray-500 "
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>
        <button
          onClick={formStatus === "login" ? handleLogin : handleSignup}
          className="   py-2 rounded bg-blue-500 text-white text-lg hover:bg-blue-600 cursor-pointer "
        >
          {formStatus === "login" ? "log in" : "Sign up"}
        </button>
        <div className="mt-4 text-sm text-gray-400 capitalize">
          {formStatus === "login" ? (
            <p>
              dont have account ?{" "}
              <button
                className="text-orange-500 cursor-pointer text-sm"
                onClick={() => setFormStatus("signup")}
              >
                please Sign Up
              </button>{" "}
            </p>
          ) : (
            <p>
              already have account ?{" "}
              <button
                className="text-orange-500 cursor-pointer text-sm"
                onClick={() => setFormStatus("login")}
              >
                please Log In
              </button>{" "}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}

export default Signup;
