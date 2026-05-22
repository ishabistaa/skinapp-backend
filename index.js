const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // bodyParser.json() replaced by express.json()

// Connect to MongoDB
mongoose.connect(
  "mongodb+srv://ibingrails_db_user:hDoO62IcNueHj0Gw@login.9kvzyun.mongodb.net/skinapp?appName=login"
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
