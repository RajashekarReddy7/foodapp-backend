const mongoose= require('mongoose');
const userSchema = new mongoose.Schema({
    userName:{
        type: String,
        required:[true,'user name is required']
    },
    email:{
        type:String,
        required:[true,'email is required'],
        unique:true
    },
    password:{
        type:String,
        required:[true,'password is required']
    },
    address:{
        type:Array,
    },
    phone:{
        type:String,
        required:[true,'phone number is required']
    },
    usertype:{
        type:String,
        required:[true,'user type is required'],
        default:'client',
        enum:['client','admin','vendor','driver']
    },
    profile:{
        type:String,
        default:"https://www.google.com/imgres?q=user%20profile&imgurl=https%3A%2F%2Fcdn.vectorstock.com%2Fi%2F1000v%2F66%2F13%2Fdefault-avatar-profile-icon-social-media-user-vector-49816613.jpg&imgrefurl=https%3A%2F%2Fwww.vectorstock.com%2Froyalty-free-vector%2Fdefault-avatar-profile-icon-social-media-user-vector-49816613&docid=2K2GlNmvG6SdMM&tbnid=BmfU2cw-r3Cw8M&vet=12ahUKEwjdo9rnv7KOAxXDS3ADHRHzLOcQM3oECBgQAA..i&w=1000&h=1080&hcb=2&ved=2ahUKEwjdo9rnv7KOAxXDS3ADHRHzLOcQM3oECBgQAA"
    },
    answer:{
        type:String,
        required:[true,'Answer is required'],
    },
},{timestamps:true});

module.exports = mongoose.model('User',userSchema);