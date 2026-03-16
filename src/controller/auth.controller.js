const authService = require("../services/authService");

exports.googleLogin = async (req, res) => {
  try {

    const { credential } = req.body;

    const data = await authService.googleLogin(credential);

    return res.status(200).json(data);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: error.message
    });
  }
};