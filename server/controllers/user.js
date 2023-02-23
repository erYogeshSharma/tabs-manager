const jwt = require("jsonwebtoken");
const { badRequest, authFailed } = require("../err/APIError");
const appCfg = require("../helpers/appConfig");
const mongoose = require("mongoose");
const moment = require("moment");
const User = require("../models/user");

const generateJWTToken = (user) => {
  const payload = {
    _id: user.id,
    key: user.key,
  };

  const token = jwt.sign(payload, appCfg.jwtSecret, {
    expiresIn: process.env.EXPIRES_IN,
  });

  return token;
};

exports.handleUser = async (req, res) => {
  const { name, code, isSignUp } = req.body;

  const session = await mongoose.startSession();

  const o_code = process.env.ONBOARD_CODE;
  session.startTransaction();

  try {
    //onboard key check
    if (code !== o_code) {
      throw badRequest("Invalid Code");
    }
    const userExists = await User.findOne({
      key: name,
    }).session(session);

    if (userExists) {
      if (isSignUp) {
        throw badRequest("User already exists");
      } else {
        let token = undefined;
        token = generateJWTToken(userExists);
        return res.json({ msg: { type: "Success", title: "User Created Successfully!" }, token });
      }
    } else {
      if (isSignUp) {
        const newUser = new User();
        newUser.key = name;
        newUser.createdAt = moment().toString();
        await newUser.save();
        let token = undefined;
        token = generateJWTToken(newUser);

        return res.json({ msg: { type: "Success", title: "register successfull" }, token });
      } else {
        throw badRequest("User Not Found");
      }
    }
  } catch (error) {
    await session.abortTransaction();
    throw badRequest(`Auth failed. ${error.message}`, error);
  }
};
