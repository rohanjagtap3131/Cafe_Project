// import foodModel from "../models/foodModel.js";
// import fs from 'fs'



// //add food item

// const addFood = async (req,res)=>{
//        const image_filename=req.file.filename;

//        const food=new foodModel({
//          name:req.body.name,
//          description:req.body.description,
//          price:req.body.price,
//          category:req.body.category,
//          image:image_filename,

//        })
//        try {
//         await food.save();
//         res.json({success:true,message:"Food Added"})
//        } catch (error) {
//         console.log(error);
//         res.json({sucesss:false,message:"Error"})
//        }

// }

// //all food list
// const listFood=async(req,res)=>{
//      try { 
//         const foods=await foodModel.find({});
//         res.json({success:true,data:foods})
        
//      } catch (error) {
//         console.log(error);
//         res.json({success:false,message:error});
//      }
       
// }
// const removeFood=async(req,res)=>{
//              try {
//                 const food= await foodModel.findById(req.body._id);
                
//                 //to delete an image use unlink
//                 fs.unlink(`uploads/${food.image}`, (err) => {
//                     if (err) {
//                         console.error(`Error deleting file: ${err.message}`);
//                     } else {
//                         console.log("File deleted successfully.");
//                     }
//                 });        
//                 //find and delete data
//                 await foodModel.findByIdAndDelete(req.body._id);
//                 res.json({success:true,message:"food removed"});
//              } catch (error) {
//                 console.log(error);
//                 res.json({success:false,message:"Error"})
//              }
//             }
 
// export {addFood,listFood,removeFood}



// export {addFood,listFood,removeFood}
import foodModel from "../models/foodModel.js";
import fs from 'fs';

// Add food item
const addFood = async (req, res) => {
   try {
       const imageUrl = req.file.path; // Cloudinary provides the full URL
       const food = new foodModel({
           name: req.body.name,
           description: req.body.description,
           price: req.body.price,
           category: req.body.category,
           image: imageUrl, // Store full Cloudinary URL
       });

       await food.save();
       res.json({ success: true, message: "Food added!", food });
   } catch (error) {
       res.status(500).json({ success: false, message: error.message });
   }
};




// Get all food items
const listFood = async (req, res) => {
   try {
       const foods = await foodModel.find({});
       console.log("Sending Food Data:", foods); // Debugging
       res.json({ success: true, data: foods });
   } catch (error) {
       console.log(error);
       res.json({ success: false, message: "Error fetching food items" });
   }
};


// Remove food item
const removeFood = async (req, res) => {
    try {
        const food = await foodModel.findById(req.body._id);
        if (!food) {
            return res.status(404).json({ success: false, message: "Food item not found" });
        }

        // Delete image from Cloudinary (optional - requires cloudinary SDK)
        // const publicId = food.image.split("/").pop().split(".")[0];
        // await cloudinary.uploader.destroy(`food_images/${publicId}`);

        // Find and delete food item
        await foodModel.findByIdAndDelete(req.body._id);
        res.json({ success: true, message: "Food removed" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Error removing food item" });
    }
};

export { addFood, listFood, removeFood };
