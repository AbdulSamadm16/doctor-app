import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import appointmentRoutes from "./routes/AppointmentRoute.js";
import doctorRoutes from "./routes/DoctorRoute.js";

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Doctor appointment API is running" });
});

app.get("/api", (req, res) => {
  res.status(200).json({ message: "Doctor appointment API is running" });
});

app.use("/doctors", doctorRoutes);
app.use("/appointments", appointmentRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("mongodb connected");
    app.listen(PORT, () => {
      console.log(`server running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
