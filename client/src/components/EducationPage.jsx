// EducationPage.jsx - education page with a timeline loaded from the database
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the React hooks, the shared page heading & the API helper
import { useEffect, useState } from "react";
import PageIntro from "./PageIntro";
import { apiRequest } from "../AuthContext";


//=============================================================
//                         COMPONENT
//=============================================================

// build the timeline label: "Current", "Expected 2028" for a future date, otherwise the year
function yearLabel(education) {
  if (education.current) return "Current";
  const completion = new Date(education.completion);
  const year = completion.getUTCFullYear();
  return completion > new Date() ? `Expected ${year}` : year;
}

// render the education page
export default function EducationPage() {
  const [educations, setEducations] = useState([]);
  const [error, setError] = useState("");

  // load the education entries when the page opens
  useEffect(() => {
    apiRequest("/api/educations").then(setEducations).catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <PageIntro eyebrow="Education" title={<>Always learning.<br/>Always making.</>} copy="In pursuit of knowledge and the joy of creation." />
      {error && <p className="small-note">{error}</p>}
      <section className="timeline">
        {educations.map((education) => (
          <article key={education._id}>
            <span className="timeline-year">[ {yearLabel(education)} ]</span>
            <div>
              <h2>{education.title}</h2>
              <p>{education.place} · {education.credential}</p>
              <p className="muted keep-lines">{education.description}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
