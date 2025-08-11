const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

const corsOptions = {
  origin: "https://nalam.netlify.app/",
  optionsSuccessStatus: 200,
};

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
app.get("/", (req, res) => {
  res.send("Welcome to the Email Sending Service");
});

app.post("/send", (req, res) => {
  console.log("Received request to send email"); // Add this log
  const { name, email, contact, subject, message } = req.body;

  const mailOptionsOwner = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: subject,
    text: `Name: ${name}\nContact: ${contact}\nMessage: ${message}`,
  };

  const mailOptionsUser = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Registration Successful",
    text: `Dear ${name},\n\nYou have successfully registered.\n\nBest regards,\nYour Team`,
  };

  // Send email to the owner
  transporter.sendMail(mailOptionsOwner, (error, info) => {
    if (error) {
      console.error("Error sending email to owner:", error);
      return res.status(500).send("Error sending email to owner");
    }

    // Send confirmation email to the user
    transporter.sendMail(mailOptionsUser, (error, info) => {
      if (error) {
        console.error("Error sending confirmation email to user:", error);
        return res.status(500).send("Error sending confirmation email to user");
      }
      res.status(200).send("Message and confirmation sent successfully");
    });
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`); // Add this log
});
