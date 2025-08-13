import "dotenv/config"
import nodemailer from "nodemailer"
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "babayaga11079@gmail.com",
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});