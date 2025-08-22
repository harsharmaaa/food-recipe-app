const mongoose= require("mongoose")
const dbcon = async()=>{
    await mongoose.connect(process.env.CONNECTION)
    .then(()=>console.log("your database is connected")
    )
}
module.exports= dbcon