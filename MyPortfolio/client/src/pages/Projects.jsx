import { useState, useEffect } from "react";
import auth from "../lib/auth-helper.js";
import { create, list, update, remove } from "../lib/api-project.js";

const projectImages = [
  "/images/WebLoadBalancer.jpg",
  "/images/MultiPageWebsite.jpg",
  "/images/RelationalDatabase.jpg",
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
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

  const loadProjects = (signal) => {
    list(signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else if (Array.isArray(data)) {
        setProjects(data);
      }
    });
  };

  useEffect(() => {
    const abortController = new AbortController();
    loadProjects(abortController.signal);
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
        loadProjects();
      }
    });
  };

  const startEdit = (p) => {
    setEditingId(p._id);
    setValues({
      title: p.title || "",
      firstname: p.firstname || "",
      lastname: p.lastname || "",
      email: p.email || "",
      completion: p.completion ? p.completion.slice(0, 10) : "",
      description: p.description || "",
      error: "",
    });
  };

  const handleDelete = (id) => {
    remove({ id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        loadProjects();
      }
    });
  };

  return (
    <section className="page projects-page">
      <h1>Projects</h1>

      {isAdmin && (
        <form className="contact-form item-form" onSubmit={clickSubmit}>
          <h3>{editingId ? "Edit Project" : "Add Project"}</h3>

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

      <div className="projects-grid">
        {projects.map((p, index) => (
          <div key={p._id} className="project-card">
            {projectImages[index] && (
              <img src={projectImages[index]} alt={p.title} />
            )}
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <p className="years">
              {p.firstname} {p.lastname} ({p.email}) —{" "}
              {p.completion ? p.completion.slice(0, 10) : ""}
            </p>

            {isAdmin && (
              <div className="form-actions">
                <button className="btn btn-small" onClick={() => startEdit(p)}>
                  Edit
                </button>
                <button className="btn btn-small btn-danger" onClick={() => handleDelete(p._id)}>
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
