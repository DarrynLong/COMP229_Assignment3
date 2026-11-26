// MessagesPage.jsx - admin-only page that shows the messages sent from the contact form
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

// render the messages page
export default function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  // load the messages when the page opens
  useEffect(() => {
    apiRequest("/api/contacts").then(setMessages).catch((err) => setError(err.message));
  }, []);

  // delete a message after confirming, then remove it from the list
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await apiRequest(`/api/contacts/${id}`, "DELETE");
      setMessages(messages.filter((message) => message._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <PageIntro eyebrow="Admin" title="Messages." copy="Messages sent through the contact form." />
      <section className="timeline">
        {error && <p className="small-note">{error}</p>}
        {!error && messages.length === 0 && <p className="small-note">No messages yet.</p>}
        {messages.map((message) => (
          <article key={message._id}>
            <span className="timeline-year">[ {new Date(message.createdAt).toLocaleDateString()} ]</span>
            <div>
              <h2>{message.firstname} {message.lastname}</h2>
              <p>
                <a href={`mailto:${message.email}`}>{message.email}</a>
                {message.phone && ` · ${message.phone}`}
              </p>
              <p className="muted keep-lines">{message.message}</p>
              <button className="button button-ghost" type="button" onClick={() => handleDelete(message._id)}>Delete</button>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
