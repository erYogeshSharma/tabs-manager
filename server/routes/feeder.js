const express = require("express");
const { check } = require("express-validator");
const { validateFeeder, createTab, updateTab, removeTab } = require("../controllers/feeder");
const { requestValidator } = require("../validators/request-schema");

const router = express.Router();

router.post("/tab", requestValidator, validateFeeder, createTab);
router.patch("/tab", requestValidator, validateFeeder, updateTab);
router.delete("/tab/:tabId", requestValidator, validateFeeder, removeTab);
// router.post("/createPost", requestValidator, addLinkedin);

module.exports = router;
