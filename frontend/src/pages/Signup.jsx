import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    employeeId: "",
    email: "",
    password: "",
    designation: "",
    department: "",
    education: "",
    experienceYears: "",
    location: "",
    performanceRating: "3",
    adcScore: "",
    completedTrainings: "",
    targetRole: ""
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const departments = ["Technical", "HR", "Finance", "Operations"];

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Required";
    if (!form.employeeId.trim()) e.employeeId = "Required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Invalid email";
    if (form.password.length < 6) e.password = "Min 6 chars";
    if (!form.designation) e.designation = "Required";
    if (!form.department) e.department = "Select department";
    return e;
  };

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFile = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const eobj = validate();
    setErrors(eobj);
    if (Object.keys(eobj).length) return;

    setSubmitting(true);
    try {
      const fd = new FormData();
      for (const key in form) fd.append(key, form[key]);
      if (resumeFile) fd.append("resume", resumeFile);

      // Replace endpoint with your backend route
      await api.post("/employees", fd, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Registered successfully. Please login.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Signup failed. See console.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      <h2>Employee Sign Up</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <label>Full Name</label>
        <input name="fullName" value={form.fullName} onChange={handleChange} />
        {errors.fullName && <small className="err">{errors.fullName}</small>}

        <label>Employee ID</label>
        <input name="employeeId" value={form.employeeId} onChange={handleChange} />
        {errors.employeeId && <small className="err">{errors.employeeId}</small>}

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />
        {errors.email && <small className="err">{errors.email}</small>}

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} />
        {errors.password && <small className="err">{errors.password}</small>}

        <label>Designation</label>
        <input name="designation" value={form.designation} onChange={handleChange} />
        {errors.designation && <small className="err">{errors.designation}</small>}

        <label>Department</label>
        <select name="department" value={form.department} onChange={handleChange}>
          <option value="">-- Select --</option>
          {departments.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        {errors.department && <small className="err">{errors.department}</small>}

        <label>Education</label>
        <input name="education" value={form.education} onChange={handleChange} />

        <label>Years of Experience</label>
        <input type="number" name="experienceYears" value={form.experienceYears} onChange={handleChange} />

        <label>Location</label>
        <input name="location" value={form.location} onChange={handleChange} />

        <label>Performance Rating (last year)</label>
        <select name="performanceRating" value={form.performanceRating} onChange={handleChange}>
          <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
        </select>

        <label>ADC Score (%)</label>
        <input type="number" name="adcScore" value={form.adcScore} onChange={handleChange} />

        <label>Completed Trainings (comma separated)</label>
        <textarea name="completedTrainings" value={form.completedTrainings} onChange={handleChange} />

        <label>Target Role</label>
        <input name="targetRole" value={form.targetRole} onChange={handleChange} />

        <label>Upload Resume (PDF)</label>
        <input type="file" accept=".pdf,.doc,.docx" onChange={handleFile} />

        <button className="btn" disabled={submitting} type="submit">
          {submitting ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
