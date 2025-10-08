const userModel = require('../models/userModel');

module.exports = async (req, res, next) => {
  try {
    // Check if auth middleware has set req.user
    if (!req.user || !req.user.id) {
      return res.status(401).send({
        success: false,
        message: 'Unauthorized: No user info found',
      });
    }

    const user = await userModel.findById(req.user.id);
    if (!user || user.usertype !== 'admin') {
      return res.status(403).send({
        success: false,
        message: 'Access denied: Admins only',
      });
    }

    next();
  } catch (error) {
    console.error("Admin middleware error:", error);
    res.status(500).send({
      success: false,
      message: 'Internal server error in admin middleware',
      error,
    });
  }
};
