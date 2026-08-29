import { useState, useEffect } from "react";
import { Link } from "react-router";
import api from "@/lib/axios";

type Recipe = {
  id: number;
  image: string;
  name: string;
  cuisine: string;
  mealType: string[];
  difficulty: string;
  cookTimeMinutes: number;
  tags: string[];
}

export default function HomePage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  // Handle Fetching All Recipes
  useEffect(() => {
    const getAllRecipes = async () => {
      try {
        const response = await api.get("/recipes");
        setRecipes(response.data.recipes);
        console.log(response.data.recipes);
      } catch (error) {
        console.error(error);
      }
    }

    getAllRecipes();
  }, [])

  // Handle Deletion of Recipe
  const handleDeleteRecipe = async (id: number) => {
    try {
      // alert(`Do you want to delete this recipe number ${id}?`);
      const confirmed = confirm(`Do you want to delete this recipe number ${id}?`);
      if (!confirmed) {
        return;
      }

      // Handle Removal of Recipe
      await api.delete(`/recipes/${id}`);
      setRecipes(recipes.filter((recipe) => recipe.id !== id));
      alert("Successfully deleted recipe!");

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="font-medium text-xl mb-6">Recipes List</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="border border-gray-200 rounded-md overflow-hidden">
            <div className="aspect-[4/3] bg-gray-100">
              <img src={recipe.image} alt={recipe.name} />
            </div>

            <div className="space-y-3 p-4">
              <h2 className="font-medium">{recipe.name}</h2>

              <div className="space-y-1 text-sm text-gray-600">
                <p>Cuisine: {recipe.cuisine}</p>
                <p>Meal Type: {recipe.mealType.join(" , ")}</p>
                <p>Difficulty: {recipe.difficulty}</p>
                <p>Cook Time (minutes): {recipe.cookTimeMinutes} mins</p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {recipe.tags.map((tag) => (
                  <span key={tag} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-600">{tag}</span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="grid lg:grid-cols-2 gap-2">
                <Link to={`/recipe/${recipe.id}`}>
                  <button className="rounded bg-gray-700 hover:bg-gray-800 px-3 py-2 text-white text-sm cursor-pointer transition-all w-full">
                    View
                  </button>
                </Link>
                <button onClick={() => handleDeleteRecipe(recipe.id)}
                  className="rounded bg-red-700 hover:bg-red-800 px-3 py-2 text-white text-sm cursor-pointer transition-all">
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}