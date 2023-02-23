const jwt = require("jsonwebtoken");
const { badRequest, authFailed } = require("../err/APIError");
const appCfg = require("../helpers/appConfig");
const mongoose = require("mongoose");
const moment = require("moment");
const User = require("../models/user");

/*------------------------------------------------------------------
 *  Pagination Helper
 *------------------------------------------------------------------*/
const getPagination = (page, size) => {
  const limit = size ? +size : 1;
  const offset = page > 1 ? (page - 1) * limit : 0;

  return { limit, offset };
};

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

exports.validateAdmin = async (req, res, next) => {
  const token = req.headers.authorization;
  if (token) {
    const user = parseToken(token);
    const found = await User.findById(user._id);
    if (found && found.isAdmin) {
      //add this to request
      req.user = found;
    } else {
      throw badRequest("Access denied");
    }
    next();
  } else {
    throw badRequest("Token not found");
  }

  //Function to Parse JWT Token
  function parseToken(token) {
    try {
      return jwt.verify(token.split(" ")[1], appCfg.jwtSecret);
    } catch (err) {
      throw badRequest("Token Parser Error", err);
    }
  }
};
exports.login = async (req, res) => {
  const { name, code } = req.body;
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
      console.log(userExists);
      if (userExists.isAdmin) {
        let token = undefined;
        token = generateJWTToken(userExists);
        return res.json({ msg: { type: "Success", title: "login Successfull" }, user: userExists, token });
      } else {
        throw badRequest(`Not a admin User`);
      }
    } else {
      throw badRequest(`No user found. `);
    }
  } catch (error) {
    await session.abortTransaction();
    throw badRequest(`Auth failed. ${error.message}`, error);
  }
};

exports.getUsers = async (req, res) => {
  const user = req.user;

  try {
    const users = await User.find({});
    console.log(users);
    return res.json(users);
  } catch (error) {
    throw badRequest(`Auth failed. ${error.message}`, error);
  }
};

// exports.getUser = async (req, res) => {
//   const user = req.body;
//   try {
//     const windows = await user?.find({ user: user?._id });
//     const w  = windows.map((w)=>{
//         const tabs = await Tab.find({windows :w._id})
//     })
//   } catch (error) {}
// };
