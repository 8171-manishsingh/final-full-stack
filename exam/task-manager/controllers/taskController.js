const Task = require("../models/Task");
const User = require("../models/User");

exports.getTasks = async (req,res)=>{
    let tasks;

    if(req.user.role === "admin"){
        tasks = await Task.find().populate("owner category");
    } else {
        tasks = await Task.find({owner:req.user.id}).populate("owner category");
    }

    res.render("taskList",{tasks,user:req.user});
};

exports.createTask = async (req,res)=>{
    const task = new Task({
        title:req.body.title,
        description:req.body.description,
        owner:req.user.id
    });

    await task.save();

    await User.findByIdAndUpdate(req.user.id,{
        $push:{tasks:task._id}
    });

    res.redirect("/tasks");
};

exports.deleteTask = async (req,res)=>{
    const task = await Task.findById(req.params.id);

    if(req.user.role !== "admin" && task.owner.toString() !== req.user.id)
        return res.send("Not Allowed");

    await task.deleteOne();
    res.redirect("/tasks");
};

exports.newTask = (req,res)=>{
    res.render("taskForm", {user:req.user});
};