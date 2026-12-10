import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/API.js";
import apiURL from "../api/apiURL.js";
import currentUser from "../auth/currentUser.js";
import BackLink from "../UI/BackLink.jsx";
import RecipeForm from "../entity/recipe/RecipeForm.jsx";
import "./Recipes.scss";

function NewRecipe() {
  //Initialisation--------------------------------------
  const navigate = useNavigate();
  //State---------------------------------------------
  const [serverError, setServerError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  //Handlers-----------------------------------------
  const handleSubmit = async (newRecipe) => {
    setIsSaving(true);
    setServerError(null); // clear the message from an earlier try

    // API.post never throws, so no try/catch is needed here
    const response = await API.post(`${apiURL}/recipes`, {
      ...newRecipe, // recipeName and ingredients from RecipeForm
      recipeCreatedBy: currentUser.userID,
    });

    if (response.isSuccess) {
      navigate("/recipes");
      return;
    }

    setServerError(response.message); // 400, 403, 409, 500 or server down
    setIsSaving(false);
  };
  const handleCancel = () => navigate("/recipes");
  //View---------------------------------------------
  return (
    <section className="recipes">
      <div className="recipes__header">
        <BackLink to="/recipes">Back to recipes</BackLink>
        <h1 className="recipes__title">New Recipe</h1>
        <p className="recipes__subtitle">Add one row for each ingredient.</p>
      </div>
      <RecipeForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        serverError={serverError}
        isSaving={isSaving}
      />
    </section>
  );
}

export default NewRecipe;
