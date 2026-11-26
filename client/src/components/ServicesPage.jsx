// ServicesPage.jsx - services page with the list of offered services
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the shared page heading & the service data
import PageIntro from "./PageIntro";
import { services } from "../data/portfolioData";


//=============================================================
//                         COMPONENT
//=============================================================

// render the services page with one entry for each service in portfolioData.js
export default function ServicesPage() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Useful skills, thoughtfully applied." copy="Helping people bring their ideas to life." />
      <section className="services-list">
        {services.map(([number, title, description]) => (
        <article key={number}>
            <div className="service-content">
                <span className="service-number">{number}</span>
                <div>
                    <h2>{title}</h2>
                    <p>{description}</p>
                </div>
            </div>
        </article>
        ))}
      </section>
    </>
  );
}
