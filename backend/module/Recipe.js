const mongoose = require("mongoose")
const Schema = mongoose.Schema({
    title:{
        type:String,
        required: true
    },  
      ingredients:{
        type:String,
        required: true
    },  
      instruction:{
        type:String,
        required: true
    },
      time:{
        type:String
    
    },
      coverimage:{
        type:String
      
    },   
    createdBy:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User"
    }
},{timestamps:true})

const Recipe = mongoose.model("Recipe", Schema);

module.exports = Recipe;