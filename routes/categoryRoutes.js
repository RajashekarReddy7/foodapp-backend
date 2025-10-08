const express = require('express');

const authMiddleware = require('../middlewares/authMiddleware');
const { createCatController, getAllController, updateCatController, deleteCatController } = require('../controllers/categoryController');

const router = express.Router();

//CReate categories
router.post('/create',authMiddleware,createCatController);

//get all categories
router.get('/getAll',getAllController);

//Update cat
router.put('/update/:id',authMiddleware,updateCatController);

//delete cat
router.delete('/delete/:id',authMiddleware,deleteCatController);
module.exports = router;
