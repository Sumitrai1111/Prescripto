import jwt from "jsonwebtoken";

//doctor authentication middleware
const authDoctor = async (req, res, next) => {
  try {
    const { doctortoken } = req.headers;
    if (!doctortoken) {
      return res.status(500).json({
        success: false,
        message: "OOPS..Not Authorized Login Again..!!",
      });
    }

    const token_decode = jwt.verify(doctortoken, process.env.JWT_SECRET_KEY);
    req.docId = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default authDoctor;
