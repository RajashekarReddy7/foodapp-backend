const categoryModel = require("../models/categoryModel");

//Create category
const createCatController = async(req,res) =>
{
    try {
        const { title, imageUrl } = req.body;
    //valdn
    if (!title) {
      return res.status(500).send({
        success: false,
        message: "please provide category title or image",
      });
    }
        const newCategory = new categoryModel({title,imageUrl});
        await newCategory.save();
        res.status(201).send({
            success:true,
            message:'Category is created',
            newCategory,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in creating category api',
            error,
        });
    }
};

//get all cat
const getAllController = async(req,res) =>
{
    try {
        const categories = await categoryModel.find({});
        if(!categories)
        {
            return res.status(404).send({
                success:false,
                message:'No category is found',
            });
        }
        res.status(200).send({
            success:true,
            totalCat: categories.length,
            categories,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Failed to fetch getAll api',
            error,
        });
    }
};

//Update cat
const updateCatController = async(req,res) =>
{
    try {
       const {id} = req.params;
       const {title,imageUrl} = req.body;
       const updatedCategory = await categoryModel.findByIdAndUpdate(id,{title,imageUrl}, {new :true});
       if(!updatedCategory)
       {
            return res.status(500).send({
                success:false,
                message:'No Category found',
            });
       }
       res.status(200).send({
        success:true,
        message:'Category Updated successfully',
       });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'updateCatController api issue',
            error,
        });
    }
};

//DELETE CATEGORY
const deleteCatController = async(req,res) =>
{
    try {
        const {id} = req.params;
        if(!id)
            {
                return res.status(500).send({
                    success:false,
                    message:'Please provide category id',
                });
            } 
            const category=await categoryModel.findById(id);
            if(!category)
            {
                return res.status(500).send({
                    success:false,
                    message:'No category found',
                });
            }
            await categoryModel.findByIdAndDelete(id);
            return res.status(200).send({
                success:true,
                message:'Category deleted successfully',
            });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'ERROR In deleting api',
            error,
        });
    }
};
module.exports = {createCatController,getAllController,updateCatController,deleteCatController};