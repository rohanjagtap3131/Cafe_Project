import express from "express"
import cors from "cors"
import  {connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config.js'
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import path from "path";



// app Config
const app=express();

const port=8080;


//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "*", // Allow all origins (for testing)
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);


//db connection
connectDB();


//api endpoints
app.use("/api/food",foodRouter);
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));
app.use("/api/user",userRouter);
app.use("/api/cart",cartRouter);
app.use("/api/order",orderRouter);

app.get("/",(req,res)=>{
    res.send("backend");
     
});

app.listen(port,()=>{
      console.log(`server startedon http://localhost:${port}`);
})

//mongodb+srv://khedekartanmay75:cxUrbUzOH22QCRbj@cluster0.jqilz.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0