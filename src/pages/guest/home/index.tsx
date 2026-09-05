import { useState, useEffect } from "react";
import api from "@/lib/axios";
import { Section } from "@/components/ui/section";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { RecipeCard } from "@/components/features/recipe/recipe-card";
import { AddNewRecipe } from "@/components/features/recipe/add-new-recipe";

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
  const [openModal, setOpenModal] = useState(false);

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
      alert(`Do you want to delete this recipe number ${id}?`);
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
    <Section>
      {/* Header */}
      <div className="mb-5 flex items-center justify-between">
        <h1 className="text-lg font-medium">Recipe List</h1>
        <Button onClick={() => setOpenModal(true)}>Add Recipe</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            id={recipe.id}
            image={recipe.image}
            name={recipe.name}
            cuisine={recipe.cuisine}
            mealType={recipe.mealType}
            tags={recipe.tags}
            difficulty={recipe.difficulty}
            cookTimeMinutes={recipe.cookTimeMinutes}
            onDelete={handleDeleteRecipe}
          />
        ))}
      </div>

      {/* Add Recipe Modal */}
      <Modal open={openModal} onClose={() => setOpenModal(false)} title="Add Recipe">
        <AddNewRecipe
          onSuccess={(newRecipe) => {
            setRecipes([
              {
                ...newRecipe,
                image: newRecipe.image || "",
                mealType: newRecipe.mealType || [],
                tags: newRecipe.tags || [],
              },
              ...recipes
            ]);
            setOpenModal(false);
          }}
        />
      </Modal>
    </Section>
  )
}