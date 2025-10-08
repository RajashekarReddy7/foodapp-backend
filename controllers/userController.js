const userModel = require("../models/userModel");
const router = require("../routes/testRoutes");
const bcrypt=require("bcryptjs");

// Get user info
const getUserController = async (req,res)=>{
    try {
        /// find user
        const user = await userModel.findById({
            _id:req.body.id
    });
    if(!user)
    {
        return res.status(404).send({
            success:false,
            message:'User not found',
        });
    }
    // hide pass
    user.password = undefined;
    //response send
    res.status(200).send({
        success:true,
        message:'User get successfully',
        user,
    });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in get user api",
            error,
        });
    }
};
//update user
const updateUserController = async(req,res) => {
    try {
        const user = await userModel.findById({_id: req.body.id});
        if(!user)
        {
            return res.status(404).send({
                success:false,
                message:'User not found',
            });
        }
        //update 
        const {userName,address,phone} = req.body;
        if(userName) user.userName = userName;
        if(address) user.address = address;
        if(phone) user.phone = phone;
        //save user
        await user.save();
        res.status(200).send({
            success:true,
            message:'User updated successfully',
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in update user',
            error,
        });
    }
};
//update user pass
const updatePasswordController = async(req,res)=>{
    try {
        //find user
        const user = await userModel.findById({
            _id: req.body.id
        });
        if(!user)
        {
            return res.status(404).send({
                success:false,
                message:'User not found',
            });
        }
        //get data from user
        const {oldPassword,newPassword} = req.body;
        if(!oldPassword || !newPassword)
        {
            return res.status(500).send({
                success:false,
                message:'Please provide old or new Password',
            });
        }
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if(!isMatch)
        {
            return res.status(500).send({
            success:false,
            message:'Invalid old password Credintials',
            });
        }
        //hashing password
        var salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password = hashedPassword;
        user.answer = user.answer || "dummy"; // ⚠️ Use this only if already exists
        await user.save();
        res.status(400).send({
            success:true,
            message:'Password updated',
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in Password Update API',
            error,
        });
    }

};
// reset pass
const resetPasswordController = async(req,res) =>{
    try {
        const {email,newPassword,answer} =req.body;
        if(!email || !newPassword || !answer)
        {
            return res.status(500).send({
                success:false,
                message:'Please provide all fields',
            });
        }
        const user = await userModel.findOne({email,answer});
        if(!user)
        {
            return res.status(500).send({
                success:false,
                message:"User not found or Invalid answer",
            });
        }
        //hashing 
        var salt = bcrypt.genSaltSync(10);
        const hashedPassword = await bcrypt.hash(newPassword, salt);
        user.password=hashedPassword;
        await user.save();
        res.status(200).send({
            success:true,
            message:'Password reset successfuly',
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'error in PASSWORD RESET API',
            error,
        });
    }
};

// delete account

const deleteProfileController = async(req,res) => {
    try {
        const userId = req.user.id;
        await userModel.findByIdAndDelete(userId);
        return res.status(200).send({
            success:true,
            message:'Ur account has been deleted',
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in Deleteprofile API',
            error,
        });
    }
};
module.exports={getUserController, updateUserController,updatePasswordController,resetPasswordController,deleteProfileController};