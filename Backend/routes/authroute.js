const express = require('express')
const router = express.Router()
const signupmodel = require('../models/signupmodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const adminmodel = require('../models/adminmodel')
const nodemailer = require("nodemailer");
const dotenv = require('dotenv')

dotenv.config()


const secretkey = process.env.JWT_SECRET;
const refreshSecret = process.env.JWT_REFRESH_SECRET || (process.env.JWT_SECRET + '_refresh');
const accessTokenExpiry = process.env.JWT_ACCESS_EXPIRES_IN || '15m';
const refreshTokenExpiry = process.env.JWT_REFRESH_EXPIRES_IN || '7d';
const nodefromemail = process.env.NODEFROMEMAIL;
const nodepassword = process.env.NODEPASSWORD;



router.post("/signup", async (req, res) => {
    const data = req.body;
    const values = await signupmodel.findOne({ email: data.email });
    if (values) {
        return res.json({ message: "Email already exist", id: 1 });
    }
    // hashing password
    const hashedpassword = await bcrypt.hash(data.password, 10);
    const insertdata = new signupmodel({
        name: data.name,
        email: data.email,
        password: hashedpassword
    });
    await insertdata.save();
    const accessToken = jwt.sign({ email: data.email, role: 'user' }, secretkey, { expiresIn: accessTokenExpiry });
    const refreshToken = jwt.sign({ email: data.email, role: 'user' }, refreshSecret, { expiresIn: refreshTokenExpiry });
    res.json({
        message: "Data added successfully",
        role: 'user',
        id: 2,
        accessToken,
        refreshToken
    });
});


async function createDefaultAdmin() {
  const adminExists = await adminmodel.findOne({ email: "kavinchakravarthi2934@gmail.com" });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("123456789", 10);
    const admin = new adminmodel({
      name: "Super Admin",
      email: "kavinchakravarthi2934@gmail.com",
      password: hashedPassword,
      role: "admin"
    });
    await admin.save();
    console.log("✅ Admin account created.");
  } else {
    console.log("ℹ️ Admin already exists.");
  }

}



router.post("/login", async (req, res) => {
    createDefaultAdmin();
    const data = req.body;

    // 🔍 Check admin first
    const admin = await adminmodel.findOne({ email: data.email });
    if (admin) {
        const valid = await bcrypt.compare(data.password, admin.password);
        if (!valid) return res.json({ message: "Invalid password", id: 2 });

        const accessToken = jwt.sign({ email: admin.email, role: "admin" }, secretkey, { expiresIn: accessTokenExpiry });
        const refreshToken = jwt.sign({ email: admin.email, role: "admin" }, refreshSecret, { expiresIn: refreshTokenExpiry });
        return res.json({ message: "Admin login successful", accessToken, refreshToken, role: "admin", id: 3 });
    }

    // 🔍 Else check regular user
    const user = await signupmodel.findOne({ email: data.email });
    if (!user) return res.json({ message: "No email matches", id: 1 });

    const valid = await bcrypt.compare(data.password, user.password);
    if (!valid) return res.json({ message: "Invalid password", id: 2 });

    const accessToken = jwt.sign({ email: user.email, role: "user" }, secretkey, { expiresIn: accessTokenExpiry });
    const refreshToken = jwt.sign({ email: user.email, role: "user" }, refreshSecret, { expiresIn: refreshTokenExpiry });
    return res.json({ message: "User login successful", accessToken, refreshToken, role: "user", id: 3 });
});


// Refresh token endpoint
router.post("/refresh-token", (req, res) => {
    const { refreshToken } = req.body;
    if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token required" });
    }
    jwt.verify(refreshToken, refreshSecret, (err, decoded) => {
        if (err) {
            return res.status(403).json({ message: "Invalid or expired refresh token" });
        }
        const { email, role } = decoded;
        const newAccessToken = jwt.sign({ email, role }, secretkey, { expiresIn: accessTokenExpiry });
        res.json({ accessToken: newAccessToken });
    });
});


//nodemailer
// router.post("/sendmail",(req,res)=>{
//     const data = req.body;
// var transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: nodetoemail,
//     pass: nodepassword,
//   }
// });

// var mailOptions = {
//   from: nodetoemail,
//   to: nodetoemail,
//   subject: data.emails,
//   text: data.text,
// };

// transporter.sendMail(mailOptions, function(error, info){
//   if (error) {
//     console.log(error);
//   } else {
//     console.log('Email sent: ' + info.response);
//     res.json({message:"email send"});
//   }
// });
// })

router.post("/forgot-password",async(req,res)=>{
    const data = req.body;
    console.log(data.email);
    console.log("kavin");
    const token = await jwt.sign({email:data.email},secretkey,{expiresIn:"1h"});
var transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: nodefromemail,
    pass: nodepassword,
  }
});

var mailOptions = {
  from: nodefromemail,
  to: data.email,
  subject: 'Sending Link to Reset Password',
  text: `http://localhost:4200/reset-password/${token}`,
};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
res.json({data});
  }
});
})

router.post("/reset-password",(req,res)=>{
    const data = req.body;
    jwt.verify(data.token,secretkey,async(err,decoded)=>{
        if(err)
        {
            return res.json({err});
        }
        const hashedpassword =await bcrypt.hash(data.newPassword,10);
        await signupmodel.updateOne({email:decoded.email},{password:hashedpassword});
        res.json({decoded});
    })

})





module.exports=router