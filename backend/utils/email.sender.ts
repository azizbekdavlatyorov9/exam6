import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config()

async function sendEmail(email:string, code:string) {
  try{
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "davlatyorovazizbek9@gmail.com",
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      subject: "marketplace",
      text: `Your verification code is ${code}`,
      from: "davlatyorovazizbek9@gmail.com",
      to:email,
     html: `<h1 style="color:blue; font-size:36px;">${code}</h1>`, 
    })
  }catch(error:any){
    console.log(error.message)
  }
}
export default sendEmail;