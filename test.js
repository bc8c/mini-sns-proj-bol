const express = require("express");
const app = express();

const mongoose = require("mongoose");
const { Schema } = mongoose;

const studentSchema = new Schema(
  {
    name: { type: String, required: true },
    studentId: { type: String, required: true },
    age: Number,
    major: String,
    enrolled: Boolean,
    courses: [
      {
        code: String, // Course code
        name: String, // Course name
        grade: String, // Grade received
      },
    ],
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "student" }
);

const Student = mongoose.model("MyStudent", studentSchema);

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

mongoose
  .connect("mongodb://localhost:27017/my_first_db_bol")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Connection Error:", err));

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
