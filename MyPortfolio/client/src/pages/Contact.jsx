import { useState, useEffect } from "react";
import auth from "../lib/auth-helper.js";
import { create, list, update, remove } from "../lib/api-contact.js";

export default function Contact() {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [success, setSuccess] = useState("");
  const [values, setValues] = useState({
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    message: "",
    error: "",
  });

  const jwt = auth.isAuthenticated();
  const isAdmin = jwt && jwt.user && jwt.user.role === "admin";

  const loadContacts = (signal) => {
    if (!jwt) return;
    list({ t: jwt.token }, signal).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else if (Array.isArray(data)) {
        setContacts(data);
      }
    });
  };

  useEffect(() => {
    const abortController = new AbortController();
    loadContacts(abortController.signal);
    return () => abortController.abort();
  }, [jwt?.token]);

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  const resetForm = () => {
    setEditingId(null);
    setValues({
      firstname: "",
      lastname: "",
      phone: "",
      email: "",
      message: "",
      error: "",
    });
  };

  const clickSubmit = (e) => {
    e.preventDefault();
    setSuccess("");
    const contact = {
      firstname: values.firstname,
      lastname: values.lastname,
      phone: values.phone,
      email: values.email,
      message: values.message,
    };

    const action = editingId
      ? update({ id: editingId }, { t: jwt.token }, contact)
      : create(contact);

    action.then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setSuccess(editingId ? "Contact updated!" : "Message sent and saved!");
        resetForm();
        loadContacts();
      }
    });
  };

  const startEdit = (c) => {
    setEditingId(c._id);
    setSuccess("");
    setValues({
      firstname: c.firstname || "",
      lastname: c.lastname || "",
      phone: c.phone || "",
      email: c.email || "",
      message: c.message || "",
      error: "",
    });
  };

  const handleDelete = (id) => {
    remove({ id }, { t: jwt.token }).then((data) => {
      if (data && data.error) {
        console.log(data.error);
      } else {
        loadContacts();
      }
    });
  };

  return (
    <section className="page contact-page">
      <h1>Contact Me</h1>

      <div className="contact-info">
        <p>Email: Fahir.Sarvar@gmail.com</p>
        <p>Phone: (437) 4632552</p>
        <p>Location: Toronto, Ontario</p>
      </div>

      <form className="contact-form item-form" onSubmit={clickSubmit}>
        <h3>{editingId ? "Edit Contact" : "Send a Message"}</h3>

        <label>
          First Name
          <input value={values.firstname} onChange={handleChange("firstname")} required />
        </label>

        <label>
          Last Name
          <input value={values.lastname} onChange={handleChange("lastname")} required />
        </label>

        <label>
          Contact Number
          <input type="tel" value={values.phone} onChange={handleChange("phone")} />
        </label>

        <label>
          Email Address
          <input type="email" value={values.email} onChange={handleChange("email")} required />
        </label>

        <label>
          Message
          <textarea rows="4" value={values.message} onChange={handleChange("message")} required />
        </label>

        {values.error && <p className="error">{values.error}</p>}
        {success && <p className="success">{success}</p>}

        <div className="form-actions">
          <button type="submit" className="btn">
            {editingId ? "Update Contact" : "Send Message"}
          </button>
          {editingId && (
            <button type="button" className="btn btn-secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      {jwt && (
        <div style={{ marginTop: "2rem" }}>
          <h2>Saved Contacts</h2>
          {contacts.length === 0 && <p>No contacts saved yet.</p>}
          <ul className="education-list">
            {contacts.map((c) => (
              <li key={c._id} className="education-item">
                <h3>
                  {c.firstname} {c.lastname}
                </h3>
                <p className="years">
                  {c.email} {c.phone ? `— ${c.phone}` : ""}
                </p>
                <p>{c.message}</p>

                {isAdmin && (
                  <div className="form-actions">
                    <button className="btn btn-small" onClick={() => startEdit(c)}>
                      Edit
                    </button>
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(c._id)}
                    >
                      Delete
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
