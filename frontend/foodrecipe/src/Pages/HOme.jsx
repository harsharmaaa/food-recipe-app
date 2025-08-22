// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RecipeItem from '../Component/RecipeItem/RecipeItem';
import axios from 'axios';
import homelogo from '../assets/homelogo.png';

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // Load recipes
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get('http://localhost:4000/recipe');
        setRecipes(res.data);
      } catch (error) {
        console.error('Error fetching recipes:', error);
      }
    };
    fetchRecipes();
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(favs);
  }, []);

  // Add/remove favorite
  const toggleFavorite = (recipe) => {
    let favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    const exists = favs.find((r) => r._id === recipe._id);
    if (exists) {
      favs = favs.filter((r) => r._id !== recipe._id);
    } else {
      favs.push(recipe);
    }
    setFavorites(favs);
    localStorage.setItem('favorites', JSON.stringify(favs));
  };

  return (
    <div className="bg-blue-100 min-h-screen px-10 py-16">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 mb-12">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold text-blue-900 mb-4">Discover Delicious Recipes</h1>
          <p className="text-xl text-gray-700 mb-6 max-w-xl">
            Find easy-to-cook and tasty recipes from all around the world. Share your favorite dishes with the community!
          </p>
          <Link to="/AddFoodRecipe">
            <button className="bg-yellow-400 text-blue-900 px-5 py-2 rounded shadow-md hover:bg-yellow-300 transition">
              Share a Recipe
            </button>
          </Link>
        </div>
        <div className="w-1/3">
          <img
            className="rounded-2xl shadow-md"
            src={homelogo}
            alt="home"
          />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-blue-900 mb-6">Explore Recipes</h2>
      <div className="flex flex-wrap gap-6 justify-center">
        {recipes.map((recipe) => (
          <RecipeItem
            key={recipe._id}
            title={recipe.title}
            instruction={recipe.instruction}
            ingredients={recipe.ingredients}
            time={recipe.time}
            coverimage={recipe.coverimage}
            onFavClick={() => toggleFavorite(recipe)}
            isFav={favorites.some((r) => r._id === recipe._id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;