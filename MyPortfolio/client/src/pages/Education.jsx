import { useState, useEffect } from "react";
import auth from "../lib/auth-helper.js";
import { create, list, update, remove } from "../lib/api-qualification.js";

export default function Education() {
  const [qualifications, setQualifications] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [values, setValues] = useState({
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
    error: "",
  });

  const jwt = auth.isAuthenticated();
  const isAdmin = jwt && jwt.user && jwt.user.role === "admin";

  const loadQualifications = (signal) => {
    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else if (Array.isArray(data)) {
        setQualifications(data);
      }
    });
  };

  useEffect(() => {
    const abortController = new AbortController();
    loadQualifications(abortController.signal);
    return () => abortController.abort();
  }, []);

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  const resetForm = () => {
    setEditingId(null);
    setValues({
      title: "",
      firstname: "",
      lastname: "",
      email: "",
      completion: "",
      description: "",
      error: "",
    });
  };

  const clickSubmit = (e) => {
    e.preventDefault();
    const item = {
      title: values.title,
      firstname: values.firstname,
      lastname: values.lastname,
      email: values.email,
      completion: values.completion,
      description: values.description,
    };

    const action = editingId
      ? update({ id: editingId }, { t: jwt.token }, item)
      : create({ t: jwt.token }, item);

    action.then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        resetForm();
        loadQualifications();
      }
    });
  };

  const startEdit = (q) => {
    setEditingId(q._id);
    setValues({
      title: q.title || "",
      firstname: q.firstname || "",
      lastname: q.lastname || "",
      email: q.email || "",
      completion: q.completion ? q.completion.slice(0, 10) : "",
      description: q.description || "",
      error: "",
    });
  };

  const handleDelete = (id) => {
    remove({ id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        loadQualifications();
      }
    });
  };

  return (
    <section className="page education-page">
      <h1>Education / Qualifications</h1>

      {isAdmin && (
        <form className="contact-form item-form" onSubmit={clickSubmit}>
          <h3>{editingId ? "Edit Qualification" : "Add Qualification"}</h3>

          <label>
            Title
            <input value={values.title} onChange={handleChange("title")} required />
          </label>

          <label>
            First Name
            <input value={values.firstname} onChange={handleChange("firstname")} required />
          </label>

          <label>
            Last Name
            <input value={values.lastname} onChange={handleChange("lastname")} required />
          </label>

          <label>
            Email
            <input type="email" value={values.email} onChange={handleChange("email")} required />
          </label>

          <label>
            Completion Date
            <input type="date" value={values.completion} onChange={handleChange("completion")} required />
          </label>

          <label>
            Description
            <textarea rows="3" value={values.description} onChange={handleChange("description")} />
          </label>

          {values.error && <p className="error">{values.error}</p>}

          <div className="form-actions">
            <button type="submit" className="btn">
              {editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      <ul className="education-list">
        {qualifications.map((q) => (
          <li key={q._id} className="education-item">
            <h3>{q.title}</h3>
            <p>{q.description}</p>
            <p className="years">
              {q.firstname} {q.lastname} ({q.email}) —{" "}
              {q.completion ? q.completion.slice(0, 10) : ""}
            </p>

            {isAdmin && (
              <div className="form-actions">
                <button className="btn btn-small" onClick={() => startEdit(q)}>
                  Edit
                </button>
                <button className="btn btn-small btn-danger" onClick={() => handleDelete(q._id)}>
                  Delete
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
