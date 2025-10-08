const mongoose= require('mongoose');


const categorySchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:[true,'category title is required'],
        },
        imageUrl:{
            type:String,
            default:"https://www.shutterstock.com/image-vector/vector-illustration-plastic-spoon-fork-600nw-1034233288.jpg",
        },
    },
    {timestamps:true}
);


module.exports = mongoose.model('Category',categorySchema);