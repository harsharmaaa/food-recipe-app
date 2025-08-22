import React from 'react';

function RecipeItem({ title, instruction, ingredients, time, coverimage, onFavClick, isFav }) {
  return (
    <div className="bg-gray-200 shadow-md rounded-lg p-4 w-full sm:w-72 relative flex flex-col">
      <img
        src={`http://localhost:4000/uploads/${coverimage}`}
        alt={title}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-xl font-bold text-center py-2 text-blue-900 mb-2">{title}</h2>
      <div className="flex items-center justify-between mb-2">
        {/* Timer icon and time */}
        <span className="flex items-center text-gray-700">
          <svg className="w-5 h-5 mr-1 text-blue-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="13" r="7" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M12 10v3l2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 3v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M19.4 7.34l-1.42 1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          {time || 'N/A'}
        </span>
        {/* Heart icon */}
        <button
          type="button"
          onClick={onFavClick}
          className="focus:outline-none"
          aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFav ? (
            <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" /></svg>
          ) : (
            <svg className="w-6 h-6 text-gray-400 hover:text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z" /></svg>
          )}
        </button>
      </div>
      <p className="text-gray-600 mb-2">
        <strong>Ingredients:</strong><br />
        {ingredients}
      </p>
      <p className="text-gray-600 text-sm">
        <strong>Instructions:</strong><br />
        {instruction}
      </p>
    </div>
  );
}

export default RecipeItem;
