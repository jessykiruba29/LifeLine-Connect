import React, { useState } from "react";
import axios from "axios";
import "./finddonor.css";
import { MapContainer, TileLayer, Marker, Popup as MapPopup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
});

function FindDonor() {
  const [formData, setFormData] = useState({ name: "", place: "", blood: "" });
  const [donors, setDonors] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedDonor, setSelectedDonor] = useState(null);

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
      setShowPopup(true);
    } catch (error) {
      console.error(error);
      setDonors([]);
      setShowPopup(true);
    }
  };

  const closePopup = () => {
    setShowPopup(false);
    setShowMap(false);
    setSelectedDonor(null);
  };

  const handleDonorClick = (donor) => {
    setSelectedDonor(donor);
    setShowMap(true);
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

      {showPopup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closePopup}>✖</button>
            {donors.length > 0 ? (
              <>
                <h3>Matched Donors:</h3>
                <div className="donor-list">
                  {donors.map((d, index) => (
                    <div
                      key={index}
                      className="donor-card"
                      onClick={() => handleDonorClick(d)}
                    >
                      <h4>{d.name}</h4>
                      <p>📍 {d.place}</p>
                      <p>🩸 Blood Group: <b>{d.blood}</b></p>
                      <p>📞 {d.phone}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="no-results">
                <h4>No donors found 😔</h4>
              </div>
            )}
          </div>
        </div>
      )}

      {showMap && (
        <div className="map-popup-overlay" onClick={() => setShowMap(false)}>
          <div className="map-popup" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowMap(false)}>✖</button>
            <h3>{selectedDonor?.name}</h3>
            <p>📍 {selectedDonor?.place}</p>
            <MapContainer
              center={[13.0827, 80.2707]}  
              zoom={12}
              className="map-box"
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a>'
              />
              <Marker position={[13.0827, 80.2707]}>
                <MapPopup>{selectedDonor?.name}</MapPopup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      )}
    </div>
  );
}

export default FindDonor;
