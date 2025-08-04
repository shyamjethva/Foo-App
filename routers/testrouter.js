const express = require("express");
const { testUserController } = require("../controllers/testctrl");

const router = express.Router()

router.get("/test-user",testUserController)


module.exports = router 