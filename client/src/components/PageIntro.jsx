// PageIntro.jsx - shared heading component used at the top of each page
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                         COMPONENT
//=============================================================

// render the eyebrow label, title, and intro copy for a page
export default function PageIntro({ eyebrow, title, copy }) {
  return (
    <section className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="intro-copy">{copy}</p>
    </section>
  );
}
