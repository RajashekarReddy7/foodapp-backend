const express = require('express');
const { getUserController, updateUserController, resetPasswordController, updatePasswordController, deleteProfileController } = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();
//get user data
router.get('/getUser',authMiddleware ,getUserController);
//update profile 
router.put('/updateUser',authMiddleware,updateUserController);
//update pass
router.post('/updatePassword',authMiddleware,updatePasswordController);
//reset pass
router.post('/resetPassword',authMiddleware,resetPasswordController);
//delete user
router.delete('/deleteUser/:id',authMiddleware,deleteProfileController);
module.exports = router;
