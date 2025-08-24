const nodemailer=require("nodemailer")

const transporter=nodemailer.createTransport({
    host:'###',
    port:111,
    auth:{
        user:process.env.SMTP_USER,
        pass:process.env.SMTP_PSWD  
    }
});

module.exports=transporter;