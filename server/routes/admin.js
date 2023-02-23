const express = require("express");
const { check } = require("express-validator");
const { login, validateAdmin, getUsers, getUser } = require("../controllers/admin");
const { requestValidator } = require("../validators/request-schema");

const router = express.Router();

router.post("/login", requestValidator, login);
router.get("/users", requestValidator, validateAdmin, getUsers);
// router.get("/users/:id", requestValidator, validateAdmin, getUser);
// router.post("/createPost", requestValidator, addLinkedin);

module.exports = router;
