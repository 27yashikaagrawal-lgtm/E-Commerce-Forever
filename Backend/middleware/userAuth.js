import jwt from 'jsonwebtoken'

const userAuth = async (req,res,next) =>{
    const {token} = req.headers;
     if(!token){
        return res.json({success:false,message:"Unauthorized Access Login Again!"});
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.body.userId = decoded.id;
        next();
    }
    catch(err){
        console.log(err);
        res.json({success:false,message:err.message});
    }
}

export default userAuth;