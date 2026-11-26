
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    username: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: false,
      select: false,
    },

    role: {
      type: String,
      enum: ["superadmin", "admin"],
      default: "admin",
    },

    isActive: {
      type: Boolean,
      default: false,
    },

    profileImage: {
      type: String,
      default: "/images/bienfait.png",
    },

    invitationTokenHash: {
      type: String,
      select: false,
    },

    invitationExpires: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// NORMALIZE EMAIL AND USERNAME
adminSchema.pre("validate", function () {
  if (this.email) {
    this.email = this.email.trim().toLowerCase();
  }

  if (this.username) {
    this.username = this.username.trim().toLowerCase();
  }
});

module.exports = mongoose.model("Admin", adminSchema);
