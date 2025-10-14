import React, { useState } from "react";
import "./login.css";

const Login = ({ onBackClick }) => {
  const [isSignup, setIsSignup] = useState(false);

  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [division, setDivision] = useState("");
  const [designation, setDesignation] = useState("");
  const [manager, setManager] = useState("");
  const [location, setLocation] = useState("");
  const [experience, setExperience] = useState("");
  const [qualification, setQualification] = useState("");
  const [university, setUniversity] = useState("");
  const [techSkills, setTechSkills] = useState("");
  const [softSkills, setSoftSkills] = useState("");
  const [performance, setPerformance] = useState("");
  const [adcScore, setAdcScore] = useState("");
  const [trainings, setTrainings] = useState("");
  const [careerGoal, setCareerGoal] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [certificatesFile, setCertificatesFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      alert(
        `Sign Up Details:\nFull Name: ${fullName}\nEmployee ID: ${employeeId}\nEmail: ${email}\nMobile: ${mobile}\nGender: ${gender}\nDOB: ${dob}\nDivision: ${division}\nDesignation: ${designation}\nManager: ${manager}\nLocation: ${location}\nExperience: ${experience}\nQualification: ${qualification}\nUniversity: ${university}\nTech Skills: ${techSkills}\nSoft Skills: ${softSkills}\nPerformance: ${performance}\nADC Score: ${adcScore}\nTrainings: ${trainings}\nCareer Goal: ${careerGoal}\nResume: ${resumeFile ? resumeFile.name : "None"}\nCertificates: ${certificatesFile ? certificatesFile.name : "None"}`
      );
    } else {
      alert(`Login clicked!\nEmail: ${email}\nPassword: ${password}`);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">{isSignup ? "Employee Sign Up" : "Employee Login"}</h2>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              {/* 🧾 Basic Info */}
              <h3 className="section-title">Basic Information</h3>
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Employee ID</label>
                <input type="text" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Mobile Number</label>
                <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Gender</label>
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="input-group">
                <label>Date of Birth</label>
                <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} required />
              </div>

              {/* 🏢 Organizational Details */}
              <h3 className="section-title">Organizational Details</h3>
              <div className="input-group">
                <label>Division / Department</label>
                <input type="text" value={division} onChange={(e) => setDivision(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Designation / Current Role</label>
                <input type="text" value={designation} onChange={(e) => setDesignation(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Reporting Manager</label>
                <input type="text" value={manager} onChange={(e) => setManager(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Location / Region</label>
                <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Years of Experience</label>
                <input type="number" value={experience} onChange={(e) => setExperience(e.target.value)} required />
              </div>

              {/* 🎓 Education & Skills */}
              <h3 className="section-title">Educational & Skill Details</h3>
              <div className="input-group">
                <label>Highest Qualification</label>
                <input type="text" value={qualification} onChange={(e) => setQualification(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>University / Institute</label>
                <input type="text" value={university} onChange={(e) => setUniversity(e.target.value)} required />
              </div>
              <div className="input-group">
                <label>Key Technical Skills</label>
                <input type="text" value={techSkills} onChange={(e) => setTechSkills(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Leadership / Soft Skills</label>
                <input type="text" value={softSkills} onChange={(e) => setSoftSkills(e.target.value)} />
              </div>

              {/* 📊 Performance & Development */}
              <h3 className="section-title">Performance & Development Data</h3>
              <div className="input-group">
                <label>Performance Rating (Last 3 years)</label>
                <input type="text" value={performance} onChange={(e) => setPerformance(e.target.value)} />
              </div>
              <div className="input-group">
                <label>ADC Score</label>
                <input type="text" value={adcScore} onChange={(e) => setAdcScore(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Completed Trainings</label>
                <input type="text" value={trainings} onChange={(e) => setTrainings(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Career Goal / Target Role</label>
                <input type="text" value={careerGoal} onChange={(e) => setCareerGoal(e.target.value)} />
              </div>

              {/* 📁 Optional Uploads */}
              <h3 className="section-title">Optional Uploads</h3>
              <div className="input-group">
                <label>Resume / Experience (PDF)</label>
                <input type="file" accept=".pdf" onChange={(e) => setResumeFile(e.target.files[0])} />
              </div>
              <div className="input-group">
                <label>Certificates / Awards</label>
                <input type="file" accept=".pdf" onChange={(e) => setCertificatesFile(e.target.files[0])} />
              </div>
            </>
          )}

          {/* Login common fields */}
          <div className="input-group">
            <label>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="login-button">
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="toggle-text">
          {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
          <span className="toggle-link" onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "Login here" : "Sign Up"}
          </span>
        </p>

        <button onClick={onBackClick} className="back-button">
          ← Back
        </button>
      </div>
    </div>
  );
};

export default Login;
