const mongoose= require('mongoose');


const ordersSchema = new mongoose.Schema(
    {
        foods:[
            {type: mongoose.Schema.Types.ObjectId,
            ref:'Foods',}
        ],
        payments:{

        },
        buyer:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
        },
        status:{
            type:String,
            enum: ['preparing','prepare','on thw way','deleiverd'],
            default:'preparing',
        },  
    },
    {timestamps:true}
);

//orders schema
module.exports = mongoose.model('Orders',ordersSchema);