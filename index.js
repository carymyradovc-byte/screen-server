const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

// 📁 uploads papkani static qilamiz
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 📦 Multer sozlash (rasm saqlash)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + ".jpg");
  },
});

const upload = multer({ storage });

// 📸 Upload endpoint
app.post("/upload", upload.single("image"), (req, res) => {
  console.log("Rasm keldi:", req.file.filename);
  res.send("OK");
});

// 🧪 Test endpoint (ixtiyoriy)
app.get("/", (req, res) => {
  res.send("Server ishlayapti 🚀");
});

// 🔥 Railway uchun PORT
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server ishlayapti");
});
