// NotFoundPage.jsx - 404 page shown for any unknown URL
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the React Router link component
import { Link } from "react-router-dom";


//=============================================================
//                         COMPONENT
//=============================================================

// render the 404 page with a link back home
export default function NotFoundPage() {
  return <section className="empty-state"><p className="eyebrow">404</p><h1>That page wandered off.</h1><Link className="button button-dark" to="/">Return home <span>→</span></Link></section>;
}
