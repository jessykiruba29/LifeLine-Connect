import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import Hospital from '../models/Hospital.js'

const router = express.Router();

// Register hospital
router.post("/register", async (req, res) => {
  try {
    const { name, place,  } = req.body;
    const newHospital = new Hospital({ name, place, email, password });
    await newHospital.save();
    res.status(201).json({ message: "✅ Hospital registered successfully" });
  } catch (error) {
    res.status(500).json({ error: "❌ Error registering hospital" });
  }
});




export default router;
