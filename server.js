const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const cors = require('cors');

const connectDB = require("./config/db");

dotenv.config();
const app = express();

// Connect DB
connectDB();

// Middleware
app.use(express.json());

// Static files
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "home.html"));
});

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", require("./routes/auth-routes"));
app.use("/api/admin", require("./routes/admin-routes"));
app.use("/api/notes", require("./routes/note-routes"));


app.use(cors({
  origin: 'https://onss-frontend.vercel.app'
}));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
