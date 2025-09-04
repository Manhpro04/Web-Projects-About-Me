const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// === Thông tin cá nhân từ CV ===
const profile = {
  name: "Nguyễn Đức Mạnh",
  title: "Backend Developer – Node.js",
  birthday: "24/08/2004",
  gender: "Nam",
  phone: "0376539092",
  email: "Mouchaman1811@gmail.com",
  address: "229/25 Di Trạch, Hoài Đức, Hà Nội",
  bio: "Mục tiêu của tôi là tích lũy kinh nghiệm làm việc thực tế với Node.js và các công nghệ backend hiện đại, đồng thời học hỏi quy trình phát triển phần mềm chuyên nghiệp để phát triển bản thân trong lĩnh vực này.",
};

// === Học vấn ===
const education = [
  {
    school: "FPT BTEC International College",
    start: "10/2022",
    end: "08/2025",
    major: "Kĩ thuật phần mềm",
    degree: "Tốt nghiệp loại Distinction",
  },
];

// === Dự án cá nhân ===
const projects = [
  {
    id: 1,
    name: "Project_Summary_And_Translation",
    period: "12/2024 - 4/2025",
    description:
      "Dự án xây dựng nền tảng web sử dụng AI để tóm tắt và dịch nội dung từ 3 nguồn: văn bản, tài liệu và liên kết.",
    github: "https://github.com/BuiTienDat04/Project_Summary_And_Translation.git",
    team: "5 người",
    role: "Backend Developer",
    responsibility: [
      "Xây dựng backend với Node.js và Express.js",
      "Tích hợp Gemini AI API",
      "Thiết kế hệ thống xử lý đa đầu vào",
      "Kết nối frontend qua REST API",
    ],
    technologies: [
      "Node.js",
      "Express.js",
      "Gemini AI API",
      "Multer",
      "Axios",
      "Postman",
      "MongoDB",
      "GitHub",
    ],
  },
];

// === Tin nhắn liên hệ (Contact) ===
const messages = [];

// API routes
app.get("/api/profile", (req, res) => res.json(profile));
app.get("/api/education", (req, res) => res.json(education));
app.get("/api/projects", (req, res) => res.json(projects));

// Gửi tin nhắn liên hệ
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Thiếu thông tin" });
  }
  messages.push({ name, email, message, date: new Date() });
  res.json({ success: true, msg: "Tin nhắn đã được gửi!" });
});

// Xem tất cả tin nhắn
app.get("/api/messages", (req, res) => res.json(messages));

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Backend chạy tại http://localhost:${PORT}`));
