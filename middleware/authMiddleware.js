const JWT = require('jsonwebtoken')

module.exports = async(req,res,next) =>{
    try {
         const authheader = req.headers["authorization"];
         console.log("authorization header",authheader);
         if(!authheader || !authheader.startsWith("Bearer")){
            console.log("Missing Bad Header");
            return res.status(401).send({
                success:false,
                message:"NO Token Provided"
            });
         }
        const token = authheader.split(" ")[1]; 
        console.log("Exact Token",token)
        
         JWT.verify(token,process.env.JWT_SECRET,(error,decode)=>{
            if(error)
            {
                console.log("jwt verification Error",error.message);
                return res.status(401).send({
                    success:false,
                    message:"Un-Authorized User"
                });
            }
            console.log("Decoded Token",decode);
                req.user = decode;
                next();
         });

    } catch (error) {
        console.log("caught error",error);
        res.status(500).send({
            success:false,
            message:"Error In Auth API",
            error:error.message,
        });
    }
};