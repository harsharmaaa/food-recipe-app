import React, { useEffect, useState } from 'react';
import RecipeItem from '../Component/RecipeItem/RecipeItem';

function Myfav() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(favs);
  }, []);

  return (
    <div className="min-h-[80vh] bg-blue-100 py-8 px-2 flex flex-col items-center">
      <div className="w-full max-w-4xl">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">My Favorite Recipes</h2>
        {favorites.length === 0 ? (
          <div className="text-center text-gray-500">You have not added any favorites yet.</div>
        ) : (
          <div className="flex flex-wrap gap-6 justify-center">
            {favorites.map((recipe) => (
              <RecipeItem
                key={recipe._id}
                title={recipe.title}
                instruction={recipe.instruction}
                ingredients={recipe.ingredients}
                time={recipe.time}
                coverimage={recipe.coverimage}
                onFavClick={null} // No heart icon in favorites
                isFav={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Myfav;
