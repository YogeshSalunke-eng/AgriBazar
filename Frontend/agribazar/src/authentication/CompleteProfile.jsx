import React, { useState } from "react";
import API from "../services/API";
import styles from "./CompletePofile.module.css";
import { useNavigate, useLocation } from "react-router-dom";

const CompleteProfile = () => {
  const [name, setName] = useState("");
  const[shopAddress,setShopAddress]=useState(" ");
  const[shopName,setShopName]=useState(" ");
  const [role, setRole] = useState("ROLE_USER"); 
  const [villageName, setVillageName] = useState("");
  const [selectedShops, setSelectedShops] = useState([]); 
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

const seller = role === "ROLE_SELLER";
 
  const villages = [
    "Takli dhokeshwar",
    "Wasunde",
    "Wadagaon sawtal",
    "Vankute",
    "Dhotre",
    "kanhur pathar",
    "karjule"
  ];

  const availableShops = [
    "Shree Dhokeshwar Krushi Udyog",
    "Bhumiputra Krushi Seva",
    "Balaji Krushi Seva",
    "Natha Farming",
    "JADHAV Krushi Kendra",
    "Ujjwal Krushi Udyog"
  ];

  const handleShopClick = (shop) => {
  setSelectedShops((prev) =>
    prev.includes(shop)
      ? prev.filter((s) => s !== shop)
      : [...prev, shop]
  );
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put("/auth/complete-profile", {
        email,
        name,
        role, 
        villageName,
      name : shopName,
      shopAddress
   });


      if (response.status === 200) {
        navigate("/login");
      }
    } catch (err) {
      setError(err.response?.data || "Error saving profile");
    }
  };

  return (
    <div className={styles.profileContainer}>
      <form className={styles.profileForm} onSubmit={handleSubmit}>
        <h2>Complete Your Profile 🌾</h2>

        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.inputGroup}>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>Role</label>
          <select value={role} onChange={(e) => 
            setRole(e.target.value)}>
            <option value="ROLE_USER">User</option>
            <option value="ROLE_SELLER">Shop Owner</option>
          </select>
        </div>

        <div className={styles.inputGroup}>
          <label>Select Village</label>
          <select
            value={villageName}
            onChange={(e) => setVillageName(e.target.value)}
            required
          >
            <option value="">-- Select Village --</option>
            {villages.map((v, index) => (
              <option key={index} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

       {!seller && <div className={styles.inputGroup}>
          <label>Select Favourite Shops</label>
          <div className={styles.shopGrid}>
            {availableShops.map((shop) => (
              <div
                key={shop}
                className={`${styles.shopCard} ${
  selectedShops.includes(shop)
    ? styles.shopCardSelected
    : ""
}`}
                onClick={() => handleShopClick(shop)} 
              >
                {shop}
              </div>
            ))}
          </div>
        </div>}

{
  seller &&
  <>
  <div className={styles.inputGroup}>
          <label> shopname</label>
          <input
            type="text"
            placeholder="Enter your shopname"
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            required
          />
        </div>

        <div className={styles.inputGroup}>
          <label>ShopAddress</label>
          <input
            type="text"
            placeholder="Enter your shop address"
            value={shopAddress}
            onChange={(e) => setShopAddress(e.target.value)}
            required
          />
        </div>


       </> 
}


          <button type="submit" className={styles.submitBtn}>
          Save Profile
        </button>
      </form>
    </div>
  );
};

export default CompleteProfile;