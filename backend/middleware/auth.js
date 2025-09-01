// import jwt from "jsonwebtoken"

// const authMiddleWare=async(req,res,next)=>{
//     const {token}=req.headers;
//     if(!token){
//         return res.json({sucess:false,message:"Not Authorized Login Again"})
//     }

//     try {
//         const token_decode=jwt.verify(token,process.env.JWT_SECRET);
//         req.body.userId=token_decode.id;
//         next();
//     } catch (error) {
//         console.log(error);
//         res.json({success:false,message:"Error"})
//     }
// }



import jwt from "jsonwebtoken";

const authMiddleWare = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: "Not Authorized, Login Again" });
        }

        const token = authHeader.split(" ")[1]; // Extract token from "Bearer <token>"
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.body.userId = decoded.id;
        next(); // Move to the next middleware

    } catch (error) {
        console.error("Auth Error:", error);
        return res.status(401).json({ success: false, message: "Invalid Token" });
    }
};
 export default authMiddleWare;
