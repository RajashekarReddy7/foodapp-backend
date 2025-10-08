const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware');
const { createResturantController, getAllResturantController, getResturantByIdController, deleteResturantController } = require('../controllers/resturantController');
const router = express.Router();

//CREATE RESTUARANT
router.post('/create',authMiddleware,createResturantController);

//Get all restuarants

router.get('/getAll',getAllResturantController);

//get restuarant by id || get
router.get('/get/:id',getResturantByIdController);

//Delete restuarant || delete
router.delete('/delete/:id',authMiddleware,deleteResturantController);
module.exports = router;
