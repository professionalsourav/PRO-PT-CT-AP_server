import cookieParser from "cookie-parser";
import colors from "colors";
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/Connect.js";
import router from "./routes/authroutes.js";
import morgan from "morgan";
import cors from "cors";

const app = express();

dotenv.config();

connectDB();

//middleware
app.use(cookieParser());
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

//routes
app.use("/api/uth", router )





//error handler
app.use((err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || "Something went wrong!";
    return res.status(status).json({
      success: false,
      status,
      message,
    });
  });

const PORT = process.env.PORT;
app.get("/", (req, res) => {
  res.send("<h1>hello home</h1>");
});

app.listen(PORT, () => {
  console.log(`server running on ${PORT}`.bgCyan.white);
});
