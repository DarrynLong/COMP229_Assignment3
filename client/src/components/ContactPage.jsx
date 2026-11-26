// ContactPage.jsx - contact page with contact details and a form that saves messages to the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the state hook, the shared page heading & the API helper
import { useState } from "react";
import PageIntro from "./PageIntro";
import { apiRequest } from "../AuthContext";


//=============================================================
//                         COMPONENT
//=============================================================

// starting values for the contact form
const emptyForm = { firstname: "", lastname: "", email: "", phone: "", message: "" };

// render the contact page
export default function ContactPage() {
  const [form, setForm] = useState(emptyForm);
  const [submissionStatus, setSubmissionStatus] = useState("idle");

  // update the form field that changed
  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  // send the message to the backend and show the result
  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmissionStatus("sending");
    try {
      await apiRequest("/api/contacts", "POST", form);
      setForm(emptyForm);
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  };

  return (
    <>
      <PageIntro eyebrow="Contact me" title="Have a good project in mind?" copy="Let's connect, create, and build together. Fill out the form below to get in touch." />
      <section className="contact-layout">
        <div className="contact-panel-wrapper">
          <aside className="contact-panel">
            <p className="eyebrow">Find me here</p>
            <a href="mailto:darrynl.business@gmail.com">darrynl.business@gmail.com</a>
            <a href="tel:+1 437 808 2137">[+1 437 808 2137]</a>
            <p>[Toronto, Ontario]</p>
            <div className="social-links">
              <a className="button button-outline-white" href="https://github.com/DarrynLong" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a className="button button-outline-white" href="https://www.linkedin.com/in/a-darryn-long/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </aside>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
                <label>First name<input name="firstname" value={form.firstname} onChange={handleChange} required placeholder="Your First Name" /></label>
                <label>Last name<input name="lastname" value={form.lastname} onChange={handleChange} required placeholder="Your Last Name" /></label>
            </div>
          <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="yourEmail@example.com" /></label>
          <label>Contact number<input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="(000) 000-0000" /></label>
          <label>Message<textarea name="message" value={form.message} onChange={handleChange} required rows="5" placeholder="Tell me a little about your project..." /></label>
          <button className="button button-dark" type="submit" disabled={submissionStatus === "sending"}>
            {submissionStatus === "sending" ? "Sending..." : "Send message"} <span>↗</span>
          </button>
          {submissionStatus === "success" && <p className="form-note" aria-live="polite">Thanks. Your message was sent!</p>}
          {submissionStatus === "error" && <p className="form-note" aria-live="polite">Something went wrong. Please try again or email me directly.</p>}
        </form>
      </section>
    </>
  );
}
