

const mongoose=require("mongoose");

const newSchema= new mongoose.Schema({
    "task":{
        type:String,
        required:true
    },
    "description":{
        type:String,
        required:true
    }

});

const TaskManager=new mongoose.Model("taskmanager",newSchema);

module.exports=TaskManager;