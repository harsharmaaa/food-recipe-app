import React, { useEffect, useState } from "react";
import axios from "axios";

function MyRecipe() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null);
  const [editing, setEditing] = useState(null); // recipe being edited
  const [editForm, setEditForm] = useState({
    title: "",
    ingredients: "",
    instruction: "",
    time: "",
    coverimage: null,
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState("");

  // Fetch user's recipes on mount
  useEffect(() => {
    const fetchMyRecipes = async () => {
      setLoading(true);
      setError("");
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:4000/recipe/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setRecipes(res.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Failed to fetch your recipes."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchMyRecipes();
  }, []);

  // Delete recipe handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;
    setDeleting(id);
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:4000/recipe/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setRecipes((prev) => prev.filter((r) => r._id !== id));
    } catch (err) {
      alert(
        err.response?.data?.message || "Failed to delete the recipe."
      );
    } finally {
      setDeleting(null);
    }
  };

  // Open edit modal
  const handleEdit = (recipe) => {
    setEditing(recipe);
    setEditForm({
      title: recipe.title || "",
      ingredients: recipe.ingredients || "",
      instruction: recipe.instruction || recipe.description || "",
      time: recipe.time || "",
      coverimage: null, // for new upload
    });
    setEditError("");
  };

  // Handle edit form change
  const handleEditChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "coverimage") {
      setEditForm((prev) => ({ ...prev, coverimage: files[0] }));
    } else {
      setEditForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Submit edit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError("");
    try {
      const token = localStorage.getItem("token");
      const formData = new FormData();
      formData.append("title", editForm.title);
      formData.append("ingredients", editForm.ingredients);
      formData.append("instruction", editForm.instruction);
      formData.append("time", editForm.time);
      if (editForm.coverimage) {
        formData.append("coverimage", editForm.coverimage);
      }
      const res = await axios.put(
        `http://localhost:4000/recipe/${editing._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      // Update the recipe in the list
      setRecipes((prev) =>
        prev.map((r) => (r._id === editing._id ? { ...r, ...res.data } : r))
      );
      setEditing(null);
    } catch (err) {
      setEditError(
        err.response?.data?.message || "Failed to update the recipe."
      );
    } finally {
      setEditLoading(false);
    }
  };

  // Close modal
  const closeModal = () => {
    setEditing(null);
    setEditError("");
  };

  return (
    <div className="min-h-[80vh] bg-blue-100 py-8 px-2 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-blue-900 mb-6 text-center">My Recipes</h2>
        {loading ? (
          <div className="text-center text-blue-700">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-600 bg-red-50 border border-red-200 rounded p-2">{error}</div>
        ) : recipes.length === 0 ? (
          <div className="text-center text-gray-500">You have not added any recipes yet.</div>
        ) : (
          <div className="space-y-6">
            {recipes.map((recipe) => (
              <div
                key={recipe._id}
                className="bg-gray-200 shadow rounded-lg p-4 flex flex-col md:flex-row items-center gap-4"
              >
                {recipe.coverimage ? (
                  <img
                    src={`http://localhost:4000/uploads/${recipe.coverimage}`}
                    alt={recipe.title}
                    className="w-24 h-24 object-cover rounded-md border"
                  />
                ) : (
                  <div className="w-24 h-24 flex items-center justify-center bg-gray-200 rounded-md text-gray-400">
                    No Image
                  </div>
                )}
                <div className="flex-1 w-full">
                  <h3 className="text-xl font-semibold text-blue-800">{recipe.title}</h3>
                  <div className="text-gray-600 text-sm mb-1">
                    {recipe.time ? `Time: ${recipe.time}` : ""}
                  </div>
                  <div className="text-gray-500 text-sm line-clamp-2">
                    {recipe.instruction || recipe.description || "No description."}
                  </div>
                </div>
                <div className="flex flex-col gap-2 min-w-[90px]">
                  <button
                    onClick={() => handleEdit(recipe)}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-1 px-3 rounded shadow text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(recipe._id)}
                    className={`bg-red-600 hover:bg-red-700 text-white font-semibold py-1 px-3 rounded shadow text-sm ${deleting === recipe._id ? "opacity-50 cursor-not-allowed" : ""}`}
                    disabled={deleting === recipe._id}
                  >
                    {deleting === recipe._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold"
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-xl font-bold mb-4 text-blue-900 text-center">Edit Recipe</h3>
            <form onSubmit={handleEditSubmit} encType="multipart/form-data" className="space-y-4">
              <input
                name="title"
                value={editForm.title}
                onChange={handleEditChange}
                placeholder="Title"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="ingredients"
                value={editForm.ingredients}
                onChange={handleEditChange}
                placeholder="Ingredients"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                name="instruction"
                value={editForm.instruction}
                onChange={handleEditChange}
                placeholder="Instruction"
                required
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              />
              <input
                name="time"
                value={editForm.time}
                onChange={handleEditChange}
                placeholder="Time (optional)"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                name="coverimage"
                type="file"
                accept="image/*"
                onChange={handleEditChange}
                className="w-full text-gray-700"
              />
              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 rounded transition duration-200 shadow"
                disabled={editLoading}
              >
                {editLoading ? "Saving..." : "Save Changes"}
              </button>
              {editError && (
                <p className="text-center text-red-600 font-medium bg-red-50 border border-red-200 rounded p-2">{editError}</p>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyRecipe;
