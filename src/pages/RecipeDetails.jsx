
import { Link, useParams } from "react-router-dom";

import recipes from "../data/recipes";
import products from "../data/products";

function RecipeDetails() {
    const { slug } = useParams();

    const recipe = recipes.find(
        (item) => item.slug === slug
    );

    if (!recipe) {
        return (
            <main className="recipe-not-found">
                <h1>Recipe Not Found</h1>
                <p>The recipe you are looking for does not exist.</p>
                <Link to="/recipes">Back to Recipes</Link>
            </main>
        );
    }

    const relatedProducts = products.filter((product) =>
        recipe.productIds.includes(product.id)
    );

    return (
        <main className="recipe-details-page">

            <div className="recipe-breadcrumb">
                <Link to="/">Home</Link>
                {" / "}
                <Link to="/recipes">Recipes</Link>
                {" / "}
                {recipe.title}
            </div>

            <section className="recipe-details-main">

                <div className="recipe-details-image">
                    <img
                        src={recipe.image}
                        alt={recipe.title}
                        onError={(event) => {
                            event.currentTarget.style.display = "none";
                        }}
                    />
                    <span>RECIPE PHOTO</span>
                </div>

                <div className="recipe-details-information">

                    <p className="recipe-details-category">
                        {recipe.category}
                    </p>

                    <h1>{recipe.title}</h1>

                    <p>{recipe.description}</p>

                    {recipe.instagramUrl && (
                        <a
                            href={recipe.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="instagram-recipe-link"
                        >
                            <span>Watch Recipe on Instagram</span>
                            <span>↗</span>
                        </a>
                    )}

                    <div className="recipe-meta">
                        <div>
                            <strong>Cooking Time</strong>
                            <span>{recipe.cookingTime}</span>
                        </div>

                        <div>
                            <strong>Servings</strong>
                            <span>{recipe.servings}</span>
                        </div>
                    </div>

                </div>

            </section>

            <section className="recipe-instructions-layout">

                <div className="recipe-ingredients">

                    <h2>Ingredients</h2>

                    <ul>
                        {recipe.ingredients.map((ingredient, index) => (
                            <li key={index}>{ingredient}</li>
                        ))}
                    </ul>

                </div>

                <div className="recipe-method">

                    <h2>Cooking Instructions</h2>

                    <ol>
                        {recipe.instructions.map((instruction, index) => (
                            <li key={index}>{instruction}</li>
                        ))}
                    </ol>

                </div>

            </section>

            <section className="recipe-used-products">

                <h2>KCT Products Used in This Recipe</h2>

                <p>
                    Explore the KCT products used to prepare this recipe.
                </p>

                {relatedProducts.length > 0 ? (
                    <div className="recipe-used-products-grid">

                        {relatedProducts.map((product) => (
                            <article
                                className="recipe-used-product-card"
                                key={product.id}
                            >

                                <Link to={`/product/${product.slug}`}>
                                    <div className="recipe-used-product-image">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            onError={(event) => {
                                                event.currentTarget.style.display = "none";
                                            }}
                                        />
                                        <span>PRODUCT PHOTO</span>
                                    </div>
                                </Link>

                                <h3>{product.name}</h3>

                                <Link to={`/product/${product.slug}`}>
                                    View Product &gt;
                                </Link>

                            </article>
                        ))}

                    </div>
                ) : (
                    <p>No KCT products are currently linked to this recipe.</p>
                )}

            </section>

        </main>
    );
}

export default RecipeDetails;
