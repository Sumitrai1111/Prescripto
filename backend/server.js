import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/connectDB.js";
import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";

//App Config
const app = express();
const port = process.env.PORT || 4000;

//middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Default Route
app.get("/", (req, res) => {
  res.send("Hello Prescripto App.");
});

//Api endpoint
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/user", userRouter);

//Database Connection Started
connectDB();
connectCloudinary();

//Start the Server
app.listen(port, () => {
  console.log(`Server Listening on PORT : ${port}`);
});

//dummy card number :- 4000003560000008
