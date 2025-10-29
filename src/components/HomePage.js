import React from "react";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="container text-center mt-5">
      <h1>WELLCARE MEDICAL STORE</h1>
      <p className="lead mt-3 mb-2 ps-3 pe-3">
        Welcome to Wellcare Medical Store Management System</p>
    <div className="text-center mt-4">
      <p className="mt-3">
        Please <b>Register</b>  or  <b>Login</b>  to continue.
      </p>
      <div className="mt-4">
        <Link to="/register" className="btn btn-primary mx-2">
          Register
        </Link>
        <Link to="/login" className="btn btn-success mx-2">
          Login
        </Link>
      </div>
     </div>
    </div>
  );
}

export default HomePage;
