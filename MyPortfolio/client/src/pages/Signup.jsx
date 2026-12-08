import { useState } from "react";
import { Link } from "react-router-dom";
import { create } from "../lib/api-user.js";

export default function Signup() {
  const [values, setValues] = useState({
    name: "",
    password: "",
    email: "",
    error: "",
  });
  const [open, setOpen] = useState(false);

  const handleChange = (name) => (event) => {
    setValues({ ...values, [name]: event.target.value });
  };

  const clickSubmit = (e) => {
    e.preventDefault();
    const user = {
      name: values.name || undefined,
      email: values.email || undefined,
      password: values.password || undefined,
    };
    create(user).then((data) => {
      if (data && data.error) {
        setValues({ ...values, error: data.error });
      } else {
        setValues({ name: "", password: "", email: "", error: "" });
        setOpen(true);
      }
    });
  };

  return (
    <section className="page">
      <h1>Sign Up</h1>

      <form className="contact-form" onSubmit={clickSubmit}>
        <label>
          Name
          <input
            type="text"
            value={values.name}
            onChange={handleChange("name")}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={values.password}
            onChange={handleChange("password")}
            required
          />
        </label>

        {values.error && <p className="error">{values.error}</p>}

        <button type="submit" className="btn">
          Submit
        </button>
      </form>

      {open && (
        <div className="item-form" style={{ marginTop: "1rem" }}>
          <p className="success">New account successfully created.</p>
          <Link to="/signin" className="btn btn-small">
            Sign In
          </Link>
        </div>
      )}
    </section>
  );
}
