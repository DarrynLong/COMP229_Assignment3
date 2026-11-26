// UpdatePage.jsx - admin-only page for adding, updating, and deleting projects and education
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
//                        FORM FIELDS
//=============================================================

// the form fields for each type of entry
const fields = {
  projects: [
    { name: "title", label: "Title" },
    { name: "type", label: "Type (e.g. Team Game Project)", optional: true },
    { name: "image", label: "Image path (e.g. /project-images/Bom.png)", optional: true },
    { name: "completion", label: "Completion date (expected date if current)", type: "date" },
    { name: "current", label: "Current (still in progress)", type: "checkbox" },
    { name: "firstname", label: "First name" },
    { name: "lastname", label: "Last name" },
    { name: "email", label: "Email", type: "email" },
    { name: "description", label: "Description", type: "textarea" },
  ],
  educations: [
    { name: "title", label: "Program" },
    { name: "place", label: "Place (e.g. Centennial College)" },
    { name: "credential", label: "Credential (e.g. Advanced Diploma)" },
    { name: "completion", label: "Completion date (expected date if current)", type: "date" },
    { name: "current", label: "Current (still in progress)", type: "checkbox" },
    { name: "email", label: "Email", type: "email" },
    { name: "description", label: "Description", type: "textarea" },
  ],
};

// build an empty form, or one filled in from an existing entry
const makeForm = (kind, entry = {}) =>
  Object.fromEntries(
    fields[kind].map((field) => {
      if (field.type === "checkbox") return [field.name, Boolean(entry[field.name])];
      if (field.type === "date") return [field.name, (entry[field.name] || "").slice(0, 10)];
      return [field.name, entry[field.name] || ""];
    }),
  );


//=============================================================
//                         COMPONENT
//=============================================================

// render the update page
export default function UpdatePage() {
  const [kind, setKind] = useState("projects"); // "projects" or "educations"
  const [mode, setMode] = useState("add"); // "add" or "update"
  const [entries, setEntries] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState(makeForm("projects"));
  const [message, setMessage] = useState("");

  // reload the entries for the selected type
  const loadEntries = () => apiRequest(`/api/${kind}`).then(setEntries).catch((err) => setMessage(err.message));

  // load the list for the dropdown whenever the type changes
  useEffect(() => {
    apiRequest(`/api/${kind}`).then(setEntries).catch((err) => setMessage(err.message));
  }, [kind]);

  // switch the type or action and clear the form
  const resetForm = (newKind, newMode) => {
    setKind(newKind);
    setMode(newMode);
    setSelectedId("");
    setForm(makeForm(newKind));
    setMessage("");
  };

  // fill in the form from the selected entry
  const handleSelect = (event) => {
    const id = event.target.value;
    setSelectedId(id);
    setForm(makeForm(kind, entries.find((entry) => entry._id === id)));
    setMessage("");
  };

  // update the form field that changed (checkboxes use their checked value)
  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // add a new entry or save changes to the selected one, then reload the list
  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      if (mode === "add") {
        await apiRequest(`/api/${kind}`, "POST", form);
        setForm(makeForm(kind));
        setMessage("Added!");
      } else {
        await apiRequest(`/api/${kind}/${selectedId}`, "PUT", form);
        setMessage("Changes saved!");
      }
      loadEntries();
    } catch (err) {
      setMessage(err.message);
    }
  };

  // delete the selected entry after confirming, then reload the list
  const handleDelete = async () => {
    if (!window.confirm(`Delete "${form.title}"?`)) return;
    try {
      await apiRequest(`/api/${kind}/${selectedId}`, "DELETE");
      resetForm(kind, "update");
      setMessage("Deleted.");
      loadEntries();
    } catch (err) {
      setMessage(err.message);
    }
  };

  // show the form when adding, or once an entry is selected for updating
  const showForm = mode === "add" || selectedId;

  return (
    <>
      <PageIntro eyebrow="Admin" title="Update." copy="Add, edit, or delete projects and education." />
      <section className="narrow-section">
        <div className="contact-form">
          <div className="form-row">
            <label>
              What
              <select value={kind} onChange={(event) => resetForm(event.target.value, mode)}>
                <option value="projects">Project</option>
                <option value="educations">Education</option>
              </select>
            </label>
            <label>
              Action
              <select value={mode} onChange={(event) => resetForm(kind, event.target.value)}>
                <option value="add">Add new</option>
                <option value="update">Update existing</option>
              </select>
            </label>
          </div>

          {mode === "update" && (
            <label>
              Choose one
              <select value={selectedId} onChange={handleSelect}>
                <option value="">-- Select --</option>
                {entries.map((entry) => (
                  <option key={entry._id} value={entry._id}>{entry.title}</option>
                ))}
              </select>
            </label>
          )}
        </div>

        {showForm && (
          <form className="contact-form update-form" onSubmit={handleSubmit}>
            {fields[kind].map((field) => field.type === "checkbox" ? (
              <label key={field.name} className="checkbox-label">
                <input name={field.name} type="checkbox" checked={form[field.name]} onChange={handleChange} />
                {field.label}
              </label>
            ) : (
              <label key={field.name}>
                {field.label}
                {field.type === "textarea" ? (
                  <textarea name={field.name} rows="6" value={form[field.name]} onChange={handleChange} required />
                ) : (
                  <input
                    name={field.name}
                    type={field.type || "text"}
                    value={form[field.name]}
                    onChange={handleChange}
                    required={!field.optional}
                  />
                )}
              </label>
            ))}

            <div className="button-row">
              <button className="button button-dark" type="submit">
                {mode === "add" ? "Add" : "Save changes"} <span>↗</span>
              </button>
              {mode === "update" && (
                <button className="button button-ghost" type="button" onClick={handleDelete}>Delete</button>
              )}
            </div>
          </form>
        )}

        {message && <p className="small-note">{message}</p>}
      </section>
    </>
  );
}
