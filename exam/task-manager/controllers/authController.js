const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req,res)=>{
    const {username,password,role} = req.body;

    const user = new User({username,password,role});
    await user.save();

    res.redirect("/login");
};

exports.login = async (req,res)=>{
    const {username,password} = req.body;

    const user = await User.findOne({username});
    if(!user) return res.send("User not found");

    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.send("Wrong password");

    const token = jwt.sign(
        {id:user._id, role:user.role},
        "secretkey",
        {expiresIn:"1d"}
    );

    res.cookie("token",token);
    res.redirect("/tasks");
};

exports.logout = (req,res)=>{
    res.clearCookie("token");
    res.redirect("/login");
};