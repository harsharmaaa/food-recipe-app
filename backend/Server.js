const express = require("express")
const app = express()
const dotenv = require("dotenv").config()    
const PORT  = process.env.PORT || 4000
const cors = require('cors')
const fs = require("fs");

const dbcon = require("./Databasae/DataCon")
dbcon()
app.use(express.json())

app.use(cors())
// Ensure uploads directory exists
if (!fs.existsSync("uploads")) {
    fs.mkdirSync("uploads");
}
app.listen(PORT,(err)=>{
    console.log(`App is Running on PORT : ${PORT}`);
    

})
app.use("/recipe",require("./Router/Recepie"))
app.use('/',require('./Router/User'))
app.use("/uploads", express.static("uploads"));
