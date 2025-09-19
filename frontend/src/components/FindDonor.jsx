import React, { useState } from "react";
import axios from "axios";
import "./finddonor.css";

function FindDonor() {
  const [formData, setFormData] = useState({
    name: "",
    place: "",
    blood: ""
  });

  const [donors, setDonors] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get("http://localhost:5000/api/donor/find", {
        params: {
          place: formData.place,
          blood: formData.blood
        }
      });
      setDonors(res.data);
      console.log(res.data);
    } catch (error) {
      console.error(error);
      setDonors([]);
    }
  };

  return (
    <div className="find-container">
      <form onSubmit={handleSubmit} className="find-form">
        <h2>Find a Donor</h2>

        <input
          type="text"
          name="name"
          placeholder="Hospital Name"
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="place"
          placeholder="Location"
          onChange={handleChange}
          required
        />

        <select
          name="blood"
          value={formData.blood}
          onChange={handleChange}
          required
        >
          <option value="">Select Blood Group</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
        </select>

        <button type="submit">Find Donors</button>
      </form>

      {/* Results */}
      <div className="results">
        {donors.length > 0 ? (
          <div>
            <h3>Matched Donors:</h3>
            <div className="donor-list">
              {donors.map((d, index) => (
                <div key={index} className="donor-card">
                  <h4>{d.name}</h4>
                  <p>📍 {d.place}</p>
                  <p>🩸 Blood Group: <b>{d.blood}</b></p>
                  <p>📞 {d.phone}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="no-results">No donors found yet.</p>
        )}
      </div>
    </div>
  );
}

export default FindDonor;
