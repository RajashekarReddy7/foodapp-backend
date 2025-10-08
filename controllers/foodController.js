const foodModel = require("../models/foodModel");
const orderModel = require("../models/orderModel");

//create food
const createFoodController = async(req,res) =>
{
    try {
        const {title,description,price,
            imageUrl,foodTags,category,
            code,isAvailable,resturant,
            rating,ratingCount} = req.body;
            if(!title || !description || !price || !resturant)
            {
                return res.status(500).send({
                    success:false,
                    message:'Please provide all the fields',
                });
            }
            const newFood = new foodModel({
                title,description,price,
                imageUrl,foodTags,category,
                code,isAvailable,resturant,
                rating,ratingCount,
            });
            await newFood.save();
            res.status(201).send({
                success:true,
                message:'New food item created',
                data: newFood,
            });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in create food api',
            error,
        });
    }
};

//getAll food
const getAllFoodsController = async(req,res) =>
{
    try {
        const foods = await foodModel.find({});
        if(!foods)
        {
            return res.status(404).send({
                success:false,
                message:'No food item was found',
            });
        }
        res.status(200).send({
            success:true,
            totalfoods: foods.length,
            foods,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in get all food api',
            error,
        });
    }
};

//get single food
const getSingleFoodController = async(req,res) =>{
    try {
        const foodId = req.params.id;
        if(!foodId)
        {
            return res.status(404).send({
                success:false,
                message:'please provide id',
            });
        }
        const food = await foodModel.findById(foodId);
        if(!food)
        {
            return res.status(404).send({
                success:false,
                message:'No foods found with this id',
            });
        }
        res.status(200).send({
            success:true,
            food,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in get singlefood api',
            error,
        });
    }
};

//get food by resturant id
const getFoodByResturantController = async(req,res) =>{
    try {
        const resturantId = req.params.id;
        if(!resturantId)
        {
            return res.status(404).send({
                success:false,
                message:'please provide id',
            });
        }
        const foods = await foodModel.find({ resturant: resturantId });
        if (!foods || foods.length === 0) {
            return res.status(404).send({
            success: false,
            message: 'No foods found with this restaurant ID',
        });
        }
        res.status(200).send({
            success:true,
            message:'Food based on resturant',
            foods,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in get food by resturant id api',
            error,
        });
    }
};
//update food item
const updateFoodController = async(req,res) =>
{
    try {
        const foodID = req.params.id;
        if(!foodID)
        {
            return res.status(404).send({
                success:false,
                message:'No food Id found',
            });
        }
        const food = await foodModel.findById(foodID);
        if(!food)
        {
            return res.status(404).send({
                success:false,
                message:'No food was found',
            });
        }
        const {title,description,price,
            imageUrl,foodTags,category,
            code,isAvailable,resturant,
            rating,ratingCount} = req.body;
        const updatedFood = await foodModel.findByIdAndUpdate(foodID,{title,description,price,
            imageUrl,foodTags,category,
            code,isAvailable,resturant,
            rating,ratingCount},{new:true});
        res.status(200).send({
            success:true,
            message:'Food item was updated',
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            success:false,
            message:'Error in updateFood api',
            error,
        });
    }
};
//delete food
const deleteFoodController = async(req,res) =>
{
    try {
       const foodId = req.params.id;
       if(!foodId)
       {
        return res.status(404).send({
            success:false,
            message:"provide food id",
        });
       }
       const food = await foodModel.findById(foodId);
       if(!food)
       {
          return res.status(404).send({
            success:false,
            message:'No food found',
          });
       }
       await foodModel.findByIdAndDelete(foodId);
       res.status(200).send({
        success:true,
        message:'Food item is deleted',
       });
    } catch (error) {  
        console.log(error);
        res.status(500).send({
            success:false,
            message:'Error in delete food api',
            error,
        });
    }
};

//place order
const placeOrderController = async (req, res) => {
  try {
    const { cart } = req.body;
    if (!cart) {
      return res.status(500).send({
        success: false,
        message: "please food cart or payemnt method",
      });
    }
    let total = 0;
    //cal
    cart.map((i) => {
      total += i.price;
    });

    const newOrder = new orderModel({
      foods: cart,
      payment: total,
      buyer: req.body.id,
    });
    await newOrder.save();
    res.status(201).send({
      success: true,
      message: "Order Placed successfully",
      newOrder,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Erorr In Place Order API",
      error,
    });
  }
};

//Change Order status
const orderStatusController = async(req,res) => {
    try {
    const orderId = req.params.id;
    if (!orderId) {
      return res.status(404).send({
        success: false,
        message: "Please Provide valid order id",
      });
    }
    const { status } = req.body;
    const order = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    res.status(200).send({
      success: true,
      message: "Order Status Updated",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error In Order Status API",
      error,
    });
  }
};

module.exports = {createFoodController,getAllFoodsController,getSingleFoodController,getFoodByResturantController,updateFoodController,deleteFoodController,placeOrderController,orderStatusController};