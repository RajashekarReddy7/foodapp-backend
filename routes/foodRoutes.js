const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware');
const { createFoodController, getAllFoodsController, getSingleFoodController, getFoodByResturantController, updateFoodController, deleteFoodController, placeOrderController, orderStatusController } = require('../controllers/foodController');
const adminMiddleware = require('../middlewares/adminMiddleware');

const router = express.Router();

//routes
//create food
router.post('/create',authMiddleware,createFoodController);

//getAll foods
router.post('/getAll', getAllFoodsController);

//single food
router.get('/get/:id',getSingleFoodController);

//get food by restuarant
router.get('/getByResturant/:id',getFoodByResturantController);

//update food
router.put('/update/:id',authMiddleware,updateFoodController);

//delete food
router.delete('/delete/:id',authMiddleware,deleteFoodController);

//Place order
router.post('/placeorder',authMiddleware,placeOrderController);

//Order status
router.post('/orderStatus/:id',authMiddleware,adminMiddleware,orderStatusController);
module.exports = router;
