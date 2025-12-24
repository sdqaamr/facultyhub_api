import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (v) =>
          /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v),
        message: (props) => `${props.value} is not a valid email!`,
      },
    },

    role: {
      type: String,
      enum: ["admin", "coordinator", "faculty"],
      default: "faculty",
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    //   select: false, // security: hide password by default
    },

    otp: {
      type: Number,
      default: null,
    },

    otpExpiresIn: {
      type: Date,
      default: null,
    },

    // profilePicture: {
    //   type: String, // URL or file path
    //   default: "",
    // },

    gender: {
      type: String,
      enum: ["male", "female"],
    },

    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },

    address: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true, // adds createdAt & updatedAt
  }
);

export default model("User", userSchema);