const jwt = require("jsonwebtoken");
const { badRequest, authFailed } = require("../err/APIError");
const appCfg = require("../helpers/appConfig");
const mongoose = require("mongoose");
const moment = require("moment");
const User = require("../models/user");
const Window = require("../models/window");
const Tab = require("../models/tab");
const URL = require("../models/url");

exports.validateFeeder = async (req, res, next) => {
  const token = req.headers.authorization;
  console.log(token);
  if (token) {
    const user = parseToken(token);
    const found = await User.findById(user._id);
    if (found) {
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

exports.createTab = async (req, res) => {
  const user = req.user;
  const { tabId, windowId, index, title } = req.body;

  try {
    const windowExists = await Window.findOne({ key: windowId });
    if (windowExists) {
      const newTab = new Tab();
      newTab.key = tabId;
      newTab.window = windowExists._id;
      newTab.user = user._id;
      newTab.title = title;
      newTab.index = index;
      await newTab.save();
      return res.json({ msg: { type: "Success", title: "Tab added!" } });
    } else {
      const newWindow = new Window();
      newWindow.key = windowId;
      newWindow.user = user?._id;
      await newWindow.save();
      return res.json({ msg: { type: "Success", title: "Windows created" } });
    }
    //onboard key
  } catch (error) {
    await session.abortTransaction();
    throw badRequest(`failed. ${error.message}`, error);
  }
};

exports.updateTab = async (req, res) => {
  const user = req.user;
  const { tabId, url, title } = req.body;
  try {
    const tab = await Tab.findOne({ key: tabId });
    if (tab) {
      const newUrl = new URL();
      newUrl.url = url;
      newUrl.tab = tab._id;
      newUrl.user = user._id;
      newUrl.title = title;
      await newUrl.save();
      tab.URLs = tab.URLs.concat(newUrl);
      await tab.save();
      return res.json({ msg: { type: "Success", title: "Tab Updated" } });
    }
  } catch (error) {
    throw badRequest(` failed. ${error.message}`, error);
  }
};

exports.removeTab = async (req, res) => {
  //   const user = req.user;
  const { tabId } = req.params;
  console.log(tabId);

  try {
    const tabExists = await Tab.findOne({ key: tabId });
    if (tabExists) {
      tabExists.closedAt = Date.now();
      tabExists.save();
      return res.json({ msg: { type: "Success", title: "Tab Updated" } });
    } else {
      throw badRequest("Tab not found");
    }
  } catch (error) {
    throw badRequest(`Tab not found. ${error.message}`, error);
  }
};
