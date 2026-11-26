// LoginPage.jsx - login page with a form that switches between sign in and sign up
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the state hook, the React Router redirect, the shared page heading & the auth context
import { useState } from "react";
import { Navigate } from "react-router-dom";
import PageIntro from "./PageIntro";
import { useAuth } from "../AuthContext";


//=============================================================
//                         COMPONENT
//=============================================================

// render the login page
export default function LoginPage() {
  const { user, login, signup } = useAuth();
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  // send a signed-in user to the home page
  if (user) return <Navigate to="/" replace />;

  // update the form field that changed
  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  // sign up or sign in with the form details and show any error
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (isSignup) await signup(form.name, form.email, form.password);
      else await login(form.email, form.password);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <PageIntro
        eyebrow="Account"
        title={isSignup ? "Sign up." : "Login."}
        copy={isSignup ? "Create an account to see my projects, education, and contact page." : "Welcome back."}
      />
      <section className="narrow-section">
        <form className="contact-form" onSubmit={handleSubmit}>
          {isSignup && (
            <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
          )}
          <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
          <label>Password<input name="password" type="password" value={form.password} onChange={handleChange} required /></label>
          <button className="button button-dark" type="submit">
            {isSignup ? "Sign up" : "Login"} <span>↗</span>
          </button>
          {error && <p className="form-note">{error}</p>}
        </form>

        <p className="small-note">
          {isSignup ? "Already have an account? " : "Need an account? "}
          <button className="link-button" type="button" onClick={() => { setIsSignup(!isSignup); setError(""); }}>
            {isSignup ? "Login" : "Sign up"}
          </button>
        </p>
      </section>
    </>
  );
}
