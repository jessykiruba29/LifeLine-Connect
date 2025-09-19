import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  place: { type: String, required: true },
  blood: { type: String, required: true },
});
const Hospital = mongoose.model("Hospital", hospitalSchema);

export default Hospital;
