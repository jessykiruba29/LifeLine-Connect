import mongoose from "mongoose";

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  blood: { type: String, required: true },
  place: { type: String, required: true },
});
const Donor= mongoose.model("Donor", donorSchema);

export default Donor;
