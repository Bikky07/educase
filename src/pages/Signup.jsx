import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "Yes",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    localStorage.setItem(
      "user",
      JSON.stringify(formData)
    );

    navigate("/profile");
  };

  return (
    <div className="app-container">
      <div className="mobile-screen signup-screen">

        <div className="signup-content">

          <h1>
            Create your
            <br />
            PopX account
          </h1>

          <div className="input-group">
            <label>Full Name*</label>

            <input
              type="text"
              name="fullName"
              placeholder="Marry Doe"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Phone Number*</label>

            <input
              type="text"
              name="phone"
              placeholder="9876543210"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Email Address*</label>

            <input
              type="email"
              name="email"
              placeholder="marry@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Password*</label>

            <input
              type="password"
              name="password"
              placeholder="********"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label>Company Name</label>

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="agency-group">

            <p>Are you an Agency?*</p>

            <label>
              <input
                type="radio"
                name="agency"
                value="Yes"
                checked={formData.agency === "Yes"}
                onChange={handleChange}
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
                value="No"
                checked={formData.agency === "No"}
                onChange={handleChange}
              />
              No
            </label>

          </div>

          <button
            className="primary-btn signup-btn"
            onClick={handleSubmit}
          >
            Create Account
          </button>

        </div>

      </div>
    </div>
  );
}

export default Signup;