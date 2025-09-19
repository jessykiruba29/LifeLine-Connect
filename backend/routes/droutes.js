import express from "express";
import Donor from "../models/Donor.js";

const router = express.Router();

// Register donor
router.post("/register", async (req, res) => {
  try {
    const { name, phone, blood, place } = req.body;

    const newDonor = new Donor({
      name: name || "Anonymous Donor", 
      phone,
      blood,
      place,
    });

    await newDonor.save();
    res.status(201).json({ message: "Donor registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "❌ Error registering donor" });
  }
});

router.get("/find", async (req, res) => {
  try {
    const { place, blood } = req.query;

    const donors = await Donor.find({
      place: new RegExp(place, "i"),
      blood: blood.toUpperCase(),
    });

    res.json(donors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "❌ Error fetching donors" });
  }
});

export default router;
