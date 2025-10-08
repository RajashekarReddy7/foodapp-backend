const resturantModel = require("../models/resturantModel");

//CREATE RESTUARANT
const createResturantController = async(req,res) =>{
    try {
        const {title,imageUrl,foods,time,
            pickup,delivery,isOpen,logoUrl
            ,rating,ratingCount,
            code,coords,} = req.body;
        //validation
        if(!title || !coords.address)
        {
            return res.status(500).send({
                success:false,
                message:'Please provide the title and the address',
            });
        }
        const newResturant=new resturantModel(
            {title,imageUrl,foods,time,
            pickup,delivery,isOpen,logoUrl
            ,rating,ratingCount,
            code,coords,
        });
        await newResturant.save();
        res.status(201).send({
            success:true,
            message:'New restuarant created successfully',
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in creating RestuarantAPI',
            error,
        });
    }
};

//get all restuarants

const getAllResturantController =async(req,res)=>{
    try {
        const resturants = await resturantModel.find({

        });
        if(!resturants)
        {
            return res.status(404).send({
                success:false,
                message:'No restuarant found',
            });
        }
        res.status(200).send({
            success:true,
            totalCount:resturants.length,
            resturants
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in get api resturant key',
            error,
        });
    }
};
//get restuarant by id
const getResturantByIdController = async(req,res) =>
{
    try {
        const resturantId=req.params.id;
        if(!resturantId)
        {
            return res.status(404).send({
                success:false,
                message:'Please provide the restuarant Id',
            });
        }
        const resturant = await resturantModel.findById(resturantId);
        if(!resturant)
        {
            return res.status(404).send({
                success:false,
                message:'No restuarant found',
            });
        }
        res.status(200).send({
            success:true,
            resturant,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in getting restuarant call by id api',
            error,
        });
    }
};

//delete restuarant
const deleteResturantController = async(req,res) =>
{
    try {
        const resturantId = req.params.id;
        if(!resturantId)
        {
            return res.status(404).send({
                success:false,
                message:'No Resturant found or Please provide resturant id',
            });
        }
        await resturantModel.findByIdAndDelete(resturantId);
        res.status(200).send({
            success:true,
            message:'Resturant Deleted successfully',
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in deleting the restuarant API',
            error,
        });
    }
};
module.exports = {createResturantController,getAllResturantController,getResturantByIdController,deleteResturantController};