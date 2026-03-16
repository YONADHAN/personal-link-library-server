const { OAuth2Client } = require("google-auth-library");
const jwt = require("jsonwebtoken");
const User = require("../models/UserModel");

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

exports.googleLogin = async (token) => {

  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID
  });

  const payload = ticket.getPayload();

  const googleId = payload.sub;
  const name = payload.name;

  let user = await User.findOne({ GoogleId: googleId });

  if (!user) {
    user = await User.create({
      GoogleId: googleId,
      UserName: name
    });
  }

  const jwtToken = jwt.sign(
    {
      id: user._id,
      role: user.Role
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    user,
    token: jwtToken
  };
};