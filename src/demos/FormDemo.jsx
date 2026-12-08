import { useState } from "react";
import Card from "./Card";
import { useForm } from "../hooks";

const validate = (v) => {
  const e = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (v.password.length < 8) e.password = "Use at least 8 characters.";
  if (!v.terms) e.terms = "Accept the terms to continue.";
  return e;
};

export default function FormDemo() {
  const [done, setDone] = useState(null);
  const f = useForm({ name: "", email: "", password: "", terms: false }, validate);
  const submit = f.handleSubmit(async (values) => {
    await new Promise((r) => setTimeout(r, 600)); // fake request
    setDone(values.name);
    f.reset();
  });
  const err = (n) => f.touched[n] && f.errors[n] && <span className="error">{f.errors[n]}</span>;

  return (
    <Card title="Sign-up form" hook="useForm">
      <form onSubmit={submit} noValidate>
        <label>Name<input name="name" value={f.values.name} onChange={f.handleChange} onBlur={f.handleBlur} /></label>
        {err("name")}
        <label>Email<input name="email" type="email" value={f.values.email} onChange={f.handleChange} onBlur={f.handleBlur} /></label>
        {err("email")}
        <label>Password<input name="password" type="password" value={f.values.password} onChange={f.handleChange} onBlur={f.handleBlur} /></label>
        {err("password")}
        <label className="check"><input name="terms" type="checkbox" checked={f.values.terms} onChange={f.handleChange} onBlur={f.handleBlur} /> I accept the terms</label>
        {err("terms")}
        <div className="row">
          <button type="submit" disabled={f.isSubmitting}>{f.isSubmitting ? "Creating…" : "Create account"}</button>
          <button type="button" className="ghost" onClick={f.reset}>Reset</button>
        </div>
        {done && <p className="ok">Account created for {done}.</p>}
      </form>
    </Card>
  );
}
