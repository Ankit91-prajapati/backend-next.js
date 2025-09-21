import mongoose, { Schema } from "mongoose";
const UserSchema = new Schema({
  firstName: { type: String, required: true, maxlength: 50 },
  lastName: { type: String, required: [true, "Please enter last name"] },
  age: { type: Number, required: true },
});

export default mongoose.models.User || mongoose.model("User" ,UserSchema)
