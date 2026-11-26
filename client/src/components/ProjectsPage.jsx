// ProjectsPage.jsx - projects page with project cards loaded from the database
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

// render the projects page
export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  // load the projects when the page opens
  useEffect(() => {
    apiRequest("/api/projects").then(setProjects).catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <PageIntro eyebrow="Selected work" title="Projects with a point of view." copy="My current collection of games and interactive experiments." />
      {error && <p className="small-note">{error}</p>}
      <section className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project._id}>
            {project.image && <img src={project.image} alt={`${project.title} project screenshot`} />}
            <div className="project-card-body">
              <p className="eyebrow project-meta">
                <span>{project.type}</span>
                <span>
                  {/* show "Current" or the completion month and year */}
                  {project.current
                    ? "Current"
                    : new Date(project.completion).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
                </span>
              </p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
