const mongoose= require('mongoose');


const foodSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true,'Food Title is required']
        },
        description:{
            type:String,
            required:[true,'Food description is required'],
        },
        price:{
            type:Number,
            required:[true,'Food price is required'],
        },
        imageUrl:{
            type:String,
            default:"https://www.shutterstock.com/image-vector/vector-illustration-plastic-spoon-fork-600nw-1034233288.jpg",
        },
        foodTags:{
            type:String,
        },
        category:{
            type:String,
        },
        code:{
            type:String,
        },
        isAvailable:{
            type:Boolean,
            default:true,
        },
        resturant:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Resturant',
        },
        rating:{
            type:Number,
            default:5,
            min:1,
            max:5,
        },
        ratingCount:{
            type:String,
        },
    },
    {timestamps:true}
);


module.exports = mongoose.model('Foods',foodSchema);