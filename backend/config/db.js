import mongoose from "mongoose";

 export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://khedekartanmay75:suzGkSiQgcBJyhQ5@cluster0.jqilz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
    .then(()=>{
        console.log("db connected..")
    })
}

