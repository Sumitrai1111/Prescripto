import jwt from "jsonwebtoken";

//admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const { admintoken } = req.headers;
    if (!admintoken) {
      return res.status(500).json({
        success: false,
        message: "OOPS..Not Authorized Login Again..!!",
      });
    }

    const token_decode = jwt.verify(admintoken, process.env.JWT_SECRET_KEY);
    if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.status(500).json({
        success: false,
        message: "OOPS..Not Authorized Login Again..!!",
      });
    }
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default authAdmin;
