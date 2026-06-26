const mongoose = require("mongoose");
const teachersModel = require("./teacher");
const commentsModel = require("./comment");
const { schema: teacherSchema } = require("./teacher");

const schema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 8,
      maxLength: 100,
      index: true,
      unique: true,
      // match: /email/g
      // lowercase: true,
      // uppercase: true,
    },

    price: {
      type: Number,
      default: 0,
      min: 0,
      max: 5000000,
    },

    teacher: {
      type: teacherSchema,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

schema.virtual("comments", {
  ref: "Comment",
  localField: "_id",
  foreignField: "course",
});

// Reference
// Embedded

const model = mongoose.models.Course || mongoose.model("Course", schema);

export default model;
