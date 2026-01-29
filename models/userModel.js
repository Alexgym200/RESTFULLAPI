const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Please provide username"]
  },
  email: {
    type: String,
    required: [true, "Please provide email"],
    unique: true
  },
  password: {
    type: String,
    required: [true, "Please provide password"],
    minlength: 6,
    select: false // δεν επιστρέφεται από default σε queries
  }
});


userSchema.pre("save", async function () {
  // Αν το password δεν έχει αλλάξει, κάνουμε skip
  if (!this.isModified("password")) return;
  

  this.password = await bcrypt.hash(this.password, 12);
});

const User = mongoose.model("User", userSchema);
module.exports = User;
