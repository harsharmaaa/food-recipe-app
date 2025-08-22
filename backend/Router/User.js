const express = require('express')
const router = express.Router();
const {userSignup,userlogin,getuser} = require('../Controller/User')

router.post("/signup",userSignup)
router.post("/login",userlogin)
router.get("/user/:id",getuser)

module.exports = router;