import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="centered">
      <h1>Empowering Future Leaders (AI)</h1>
      <p>Personalized IDPs, Gap Analysis, Readiness Dashboard for PSUs.</p>
      <div style={{marginTop:16}}>
        <Link to="/login" className="btn">Login</Link>
        <Link to="/signup" className="btn btn-outline" style={{marginLeft:8}}>Sign Up</Link>
      </div>
    </div>
  );
}
