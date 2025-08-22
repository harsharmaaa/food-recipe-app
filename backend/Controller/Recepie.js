const Recepie = require("../module/Recipe");

const getReciepe = async (req, res) => {
  const recipe = await Recepie.find();
  return res.json(recipe);
};

const getReciepes = async (req, res) => {
  const recipe = await Recepie.findById(req.params.id);
  res.json(recipe);
};

const editRecipe = async (req, res) => {
  try {
    let recipe = await Recepie.findById(req.params.id);
    if (!recipe) {
      return res.status(404).json({ message: "Recipe not found" });
    }

    // Build update object only with provided fields
    const update = {};
    if (req.body.title) update.title = req.body.title;
    if (req.body.ingredients) update.ingredients = req.body.ingredients;
    if (req.body.instruction) update.instruction = req.body.instruction;
    if (req.body.time) update.time = req.body.time;
    if (req.file) update.coverimage = req.file.filename;

    const updatedRecipe = await Recepie.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true }
    );
    res.json(updatedRecipe);
  } catch (error) {
    console.error("Error updating recipe:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

const deleteRecipe = (req, res) => {
  res.json({ message: "router this is" });
};

const addRecipe = async (req, res) => {
  console.log("User from token:", req.user);

  if (!req.user || !req.user.id) {
    return res.status(401).json({ message: "Unauthorized - No user found" });
  }

  let { title, ingredients, instruction, time, description } = req.body;

  // Accept 'description' as 'instruction' if 'instruction' is missing
  if (!instruction && description) {
    instruction = description;
  }

  if (!title) {
    return res.status(400).json({ message: "Title is required." });
  }

  let coverimage = "";
  if (req.file) {
    coverimage = req.file.filename;
  }

  try {
    const newRecepie = await Recepie.create({
      title,
      ingredients: ingredients || '',
      instruction: instruction || '',
      time: time || '',
      coverimage,
      createdBy: req.user.id
    });

    return res.status(201).json(newRecepie);
  } catch (error) {
    console.error("Error creating recipe:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const getMyRecipes = async (req, res) => {
  try {
    const myRecipes = await Recepie.find({ createdBy: req.user.id });
    res.json(myRecipes);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch your recipes" });
  }
};

module.exports = { getReciepe, addRecipe, deleteRecipe, editRecipe, getReciepes, getMyRecipes };
