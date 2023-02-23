const express = require("express");
const { check } = require("express-validator");
const { handleUser } = require("../controllers/user");
const { requestValidator } = require("../validators/request-schema");

const router = express.Router();

router.post("/", requestValidator, handleUser);
// router.post("/createPost", requestValidator, addLinkedin);

module.exports = router;
