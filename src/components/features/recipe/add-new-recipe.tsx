import { useState, type SubmitEvent } from "react";
import api from "@/lib/axios";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { TextArea } from "@/components/ui/textarea";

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

type AddRecipeForm = {
  onSuccess: (newRecipe: Recipe) => void;
}

type FormErrors = {
  image?: string;
  name?: string;
  cuisine?: string;
  mealType?: string;
  tags?: string;
  difficulty?: string;
  cookTimeMinutes?: string;
  ingredients?: string;
  instructions?: string;
}

const requiredErrorMessages: FormErrors = {
  image: "Image URL is required",
  name: "Name is required",
  cuisine: "Cuisine is required",
  mealType: "Meal type is required",
  tags: "Tags are required",
  difficulty: "Difficulty is required",
  cookTimeMinutes: "Cook time minutes is required",
  ingredients: "Ingredients are required",
  instructions: "Instructions are required",
}

export function AddNewRecipe({ onSuccess }: AddRecipeForm) {
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [mealType, setMealType] = useState("");
  const [tags, setTags] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [cookTimeMinutes, setCookTimeMinutes] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  // Check Field if have errors
  const checkField = (field: keyof FormErrors, value: string) => {
    setErrors({
      ...errors,
      [field]: value.trim() === "" ? requiredErrorMessages[field] : undefined,
    });
  }

  // Handle Recipe Submission
  const handleAddRecipe = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const values = { image, name, cuisine, mealType, tags, difficulty, cookTimeMinutes, ingredients, instructions };
    const newErrors: FormErrors = {};
    let hasError = false;

    // Check each required field validation
    for (const field in values) {
      const key = field as keyof FormErrors;

      if (values[key].trim() === "") {
        newErrors[key] === requiredErrorMessages[key];
        hasError = true;
      }
    }

    setErrors(newErrors);

    if (hasError === true) {
      return;
    }

    try {
      const response = await api.post("/recipes/add", {
        name,
        image,
        cuisine,
        difficulty,
        cookTimeMinutes: Number(cookTimeMinutes),
        mealType: mealType.split("\n").filter((item) => item.trim() !== ""),
        tags: tags.split("\n").filter((item) => item.trim() !== ""),
        ingredients: ingredients.split("\n").filter((item) => item.trim() !== ""),
        instructions: instructions.split("\n").filter((item) => item.trim() !== ""),
      });

      onSuccess(response.data);
      alert("Added New Recipe!");
    } catch (error) {
      console.error("Error Adding New Recipe: ", error);
    }
  };

  return (
    <form onSubmit={handleAddRecipe} className="grid grid-cols-1 md:grid-cols-2 gap-3">
      <div>
        <Label error={errors.name}>Name</Label>
        <Input type="text" value={name}
          onChange={(e) => { setName(e.target.value); checkField("name", e.target.value); }}
          onBlur={() => checkField("name", name)}
          error={errors.name}
        />
      </div>

      <div>
        <Label error={errors.image}>Image</Label>
        <Input type="text" value={image}
          onChange={(e) => { setImage(e.target.value); checkField("image", e.target.value); }}
          onBlur={() => checkField("image", image)}
          error={errors.image}
        />
      </div>

      <div>
        <Label error={errors.cuisine}>Cuisine</Label>
        <Input type="text" value={cuisine}
          onChange={(e) => { setCuisine(e.target.value); checkField("cuisine", e.target.value); }}
          onBlur={() => checkField("cuisine", cuisine)}
          error={errors.cuisine}
        />
      </div>

      <div>
        <Label error={errors.difficulty}>Difficulty</Label>
        <Input type="text" value={difficulty}
          onChange={(e) => { setDifficulty(e.target.value); checkField("difficulty", e.target.value); }}
          onBlur={() => checkField("difficulty", difficulty)}
          error={errors.difficulty}
        />
      </div>

      <div className="md:col-span-2">
        <Label error={errors.cookTimeMinutes}>Cook Time (minutes)</Label>
        <Input type="text" value={cookTimeMinutes}
          onChange={(e) => { setCookTimeMinutes(e.target.value); checkField("cookTimeMinutes", e.target.value); }}
          onBlur={() => checkField("cookTimeMinutes", cookTimeMinutes)}
          error={errors.cookTimeMinutes}
        />
      </div>

      <div className="md:col-span-2">
        <Label error={errors.mealType}>Meal Type (one per line)</Label>
        <TextArea rows={3} value={mealType} placeholder={"Breakfast\nLunch\nDinner"}
          onChange={(e) => { setMealType(e.target.value); checkField("mealType", e.target.value); }}
          onBlur={() => checkField("mealType", mealType)}
          error={errors.mealType}
        />
      </div>

      <div className="md:col-span-2">
        <Label error={errors.tags}>Tags (one per line)</Label>
        <TextArea rows={3} value={tags} placeholder={"Italian\nPizza"}
          onChange={(e) => { setTags(e.target.value); checkField("tags", e.target.value); }}
          onBlur={() => checkField("tags", tags)}
          error={errors.tags}
        />
      </div>

      <div className="md:col-span-2">
        <Label error={errors.ingredients}>Ingredients (one per line)</Label>
        <TextArea rows={3} value={ingredients} placeholder={"Ingredient 1\nIngredient 2\nIngredient 3"}
          onChange={(e) => { setIngredients(e.target.value); checkField("ingredients", e.target.value); }}
          onBlur={() => checkField("ingredients", ingredients)}
          error={errors.ingredients}
        />
      </div>

      <div className="md:col-span-2">
        <Label error={errors.instructions}>Instructions (one per line)</Label>
        <TextArea rows={3} value={instructions} placeholder={"Instruction 1\nInstruction 2\nInstruction 3"}
          onChange={(e) => { setInstructions(e.target.value); checkField("instructions", e.target.value); }}
          onBlur={() => checkField("instructions", instructions)}
          error={errors.instructions}
        />
      </div>

      <Button type="submit" className="w-full md:col-span-2">
        Add Recipe
      </Button>
    </form>
  )
}