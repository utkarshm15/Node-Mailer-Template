import { transporter } from "./utils/nodemailer";

export async function sendMail(email:string,username:string){
    var message = {
  from: "Utkarsh Mishra <babayaga11079@gmail.com>",
  to: email,
  subject: "Test Mail",
  html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Email Verification</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f9f9f9;
      margin: 0;
      padding: 20px;
    }
    .container {
      background: #ffffff;
      max-width: 600px;
      margin: auto;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    }
    .btn {
      background: #4CAF50;
      color: white;
      padding: 12px 20px;
      text-decoration: none;
      display: inline-block;
      margin-top: 20px;
      border-radius: 5px;
    }
    .footer {
      margin-top: 30px;
      font-size: 12px;
      color: #999;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="container">
    <h2>Welcome to NoteVault!</h2>
    <p>Hi ${username},</p>
    <p>Thank you for registering. Please verify your email address by clicking the button below:</p>
    <a href="niet.co.in" class="btn">Verify Email</a>
    <p>If you didn’t create this account, you can safely ignore this email.</p>
    <div class="footer">
      &copy; 2025 NoteVault. All rights reserved.
    </div>
  </div>
</body>
</html>
`,
};
    try{
        const res = await transporter.sendMail(message)
        console.log(res)

    }catch(e:any){
        console.log(e)
    }
}