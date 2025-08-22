const express = require("express");
const { getReciepe, getReciepes, addRecipe, deleteRecipe, editRecipe } = require("../Controller/Recepie");
const router = express.Router();
const upload = require("../middle/upload");
const verifytoken = require('../middle/auth');

// ✅ Token verification first, then file upload, then controller
router.get("/", getReciepe);
router.get("/my", verifytoken, require("../Controller/Recepie").getMyRecipes);
router.get("/:id", getReciepes);
router.post("/", verifytoken, upload.single("coverimage"), addRecipe);
router.delete("/:id", deleteRecipe);
router.put("/:id", verifytoken, upload.single("coverimage"), editRecipe);

module.exports = router;
