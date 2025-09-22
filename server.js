const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Contact form endpoint
app.post("/contact", async (req, res) => {
  const { name, email, phone, message } = req.body;

  // Configure email transporter (use Gmail or custom domain)
  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "youremail@gmail.com",   // replace with your email
      pass: "yourpassword"           // replace with your app password
    },
  });

  let mailOptions = {
    from: email,
    to: "electricaltalon@gmail.com",  // your business email
    subject: `New Contact from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Message sent successfully!" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error sending message." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
