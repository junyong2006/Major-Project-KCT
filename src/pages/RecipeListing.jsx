
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import recipes from "../data/recipes";

function RecipeListing() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Stir-Fry",
    "Steamed",
    "Claypot",
    "Noodles",
    "Rice",
    "Family",
  ];

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesSearch =
        recipe.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recipe.ingredients.some((ingredient) =>
          ingredient.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "All" ||
        recipe.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <main className="recipes-page">

      <section className="recipes-heading">
        <h1>Recipes &amp; Inspiration</h1>
        <p>
          Discover meal ideas and cooking inspiration using KCT sauces
          and condiments.
        </p>
      </section>

      <section className="recipes-toolbar">

        <input
          type="text"
          className="recipe-search"
          placeholder="Search by recipe or ingredient..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="recipe-category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All"
                ? "All recipe categories"
                : category}
            </option>
          ))}
        </select>

      </section>

      <section className="featured-recipes">

        <h2>Featured Recipes</h2>

        {filteredRecipes.length > 0 ? (
          <div className="recipes-grid">

            {filteredRecipes.map((recipe) => (
              <article className="recipe-card" key={recipe.id}>

                <Link
                  to={`/recipe/${recipe.slug}`}
                  className="recipe-image-link"
                >
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="recipe-card-image"
                  />
                </Link>

                <div className="recipe-card-content">

                  <h3>{recipe.title}</h3>

                  <p className="recipe-card-meta">
                    Ingredients • Instructions • KCT product
                  </p>

                  <Link
                    to={`/recipe/${recipe.slug}`}
                    className="recipe-view-link"
                  >
                    View Recipe &gt;
                  </Link>

                </div>

              </article>
            ))}

          </div>
        ) : (
          <div className="recipes-empty">
            <p>No recipes found.</p>
            <span>Try another recipe name or ingredient.</span>
          </div>
        )}

      </section>

      <p className="recipes-disclaimer">
        Recipe content and photographs are examples; KCT will confirm
        final content.
      </p>

    </main>
  );
}

export default RecipeListing;
