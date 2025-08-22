const User = require('../module/User')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userSignup = async(req,res)=>{
   const {email,password} = req.body;
   if(!email || !password)
   {
     res.status(400).json({message:"Email and password are incorrect"})
   }
   let user = await User.findOne({email})
   if(user)
   {
     res.status(400).json({message:"Email already exists"})
   }
   const hashpas = await bcrypt.hash(password, 10)
   const newuser = await User.create({
    email,password:hashpas,
   })
   let token = jwt.sign({ email: newuser.email, id: newuser._id}, process.env.JWT_SECRET || 'yoursecret', {expiresIn:"1m"})
   return res.status(200).json({token,user:newuser})
}
const userlogin = async(req,res)=>{
   const {email,password} = req.body
   if(!email || !password)
   {
    return res.status(400).json({message:"Email and password are incorrect"})

   }
   let user = await User.findOne({email})
   if(user && await bcrypt.compare(password,user.password))
   {
    let token = jwt.sign({email,id:user._id}, process.env.JWT_SECRET || 'yoursecret')
    return res.status(200).json({token,user})

   }
   else{
    return res.status(400).json({message:"Invalid credential"})
   }
}
const getuser = async(req,res)=>{
    const  user = await User.findById(req.params.id)
    {
        res.json({email:user.email})
    }
 
}
module.exports = {userSignup,userlogin,getuser}