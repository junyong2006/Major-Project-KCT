
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import products from "../data/products";
import recipes from "../data/recipes";

function ProductDetails() {
  const { slug } = useParams();

  const product = products.find((item) => item.slug === slug);

  const [selectedImage, setSelectedImage] = useState(
    product?.image || ""
  );

  const [activeTab, setActiveTab] = useState("Description");

  if (!product) {
    return (
      <main className="product-not-found">
        <h1>Product not found</h1>
        <p>The product you are looking for does not exist.</p>
        <Link to="/products">Back to Products</Link>
      </main>
    );
  }


  const productImages =
    product.images?.length > 0
      ? product.images
      : [product.image].filter(Boolean);


  const relatedRecipes = recipes.filter((recipe) =>
    (recipe.productIds || []).includes(product.id)
  );

  const tabs = [
    "Description",
    "Ingredients",
    "Storage",
    "Nutrition",
  ];

  function renderTabContent() {
    switch (activeTab) {
      case "Description":
        return (
          <div>
            <p>
              {product.description ||
                "Product information and specifications to be confirmed with KCT."}
            </p>

            {product.halal && (
              <p className="additional-product-info">
                <strong>Halal:</strong> {String(product.halal)}
              </p>
            )}

            {product.nutriGrade && (
              <p className="additional-product-info">
                <strong>Nutri-Grade:</strong> {product.nutriGrade}
              </p>
            )}

            {product.healthierChoice && (
              <p className="additional-product-info">
                <strong>Healthier Choice:</strong>{" "}
                {String(product.healthierChoice)}
              </p>
            )}
          </div>
        );

      case "Ingredients":
        return (
          <div>
            <p>
              {product.ingredients ||
                "Ingredients information to be confirmed with KCT."}
            </p>

            {product.allergens && (
              <p className="additional-product-info">
                <strong>Allergens:</strong> {product.allergens}
              </p>
            )}
          </div>
        );

      case "Storage":
        return (
          <p>
            {product.storage ||
              "Storage instructions to be confirmed with KCT."}
          </p>
        );

      case "Nutrition":
        if (!product.nutrition || product.nutrition.length === 0) {
          return (
            <p>
              Information to be confirmed.
            </p>
          );
        }

        return (
          <table className="nutrition-table">
            <thead>
              <tr>
                <th>Nutritional Information</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              {product.nutrition.map((item, index) => (
                <tr key={index}>
                  <td>
                    {item.name || item.label || item.nutrient}
                  </td>
                  <td>
                    {item.value || item.amount || item.quantity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        );

      default:
        return null;
    }
  }

  return (
    <main className="product-details-page">

      <div className="product-breadcrumb">
        <Link to="/">Home</Link>
        {" / "}
        <Link to="/products">Products</Link>
        {" / "}
        {product.name}
      </div>

      <section className="product-main-section">

        <div className="product-gallery">

          <div className="main-product-image">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : null}

            {!selectedImage && (
              <span>PRODUCT IMAGE</span>
            )}
          </div>

          <div className="product-thumbnails">

            {[0, 1, 2, 3].map((index) => {
              const image = productImages[index];

              return (
                <button
                  key={index}
                  className={
                    selectedImage === image
                      ? "product-thumbnail active"
                      : "product-thumbnail"
                  }
                  onClick={() => {
                    if (image) {
                      setSelectedImage(image);
                    }
                  }}
                  disabled={!image}
                  aria-label={`View product image ${index + 1}`}
                >
                  {image ? (
                    <img src={image} alt="" />
                  ) : (
                    <span>IMAGE</span>
                  )}
                </button>
              );
            })}

          </div>

        </div>

        <div className="product-information">

          <h1>{product.name}</h1>

          {product.nameZh && (
            <p className="product-chinese-name">
              {product.nameZh}
            </p>
          )}

          <p className="product-category">
            {product.category || "Category"} / Product code /{" "}
            {product.id}
          </p>

          <p className="product-description">
            {product.description ||
              "Product overview and description. Include packaging, taste profile and suggested uses."}
          </p>

          <a
            href="https://kct.sg/"
            target="_blank"
            rel="noopener noreferrer"
            className="product-buy-now-button"
          >
            Buy Now
          </a>

        </div>

      </section>

      <section className="product-extra-section">

        <div className="product-tabs">

          {tabs.map((tab) => (
            <button
              key={tab}
              className={
                activeTab === tab
                  ? "product-tab active"
                  : "product-tab"
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}

        </div>

        <div className="product-tab-content">
          {renderTabContent()}
        </div>

      </section>

      <section className="product-related-recipes">

        <h2>Recipes Using This Product</h2>

        <p className="related-recipes-description">
          Discover recipes that use this KCT product.
        </p>

        {relatedRecipes.length > 0 ? (
          <div className="related-recipes-grid">

            {relatedRecipes.map((recipe) => (
              <article
                className="related-recipe-card"
                key={recipe.id}
              >

                <Link to={`/recipe/${recipe.slug}`}>
                  <div className="related-recipe-image">

                    {recipe.image && (
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}

                    <span>RECIPE PHOTO</span>

                  </div>
                </Link>

                <div className="related-recipe-info">

                  <h3>{recipe.title}</h3>

                  <p>{recipe.category}</p>

                  <Link
                    to={`/recipe/${recipe.slug}`}
                    className="related-recipe-link"
                  >
                    View Recipe &gt;
                  </Link>

                </div>

              </article>
            ))}

          </div>
        ) : (
          <p className="no-related-recipes">
            No recipes are currently linked to this product.
          </p>
        )}

        <Link to="/recipes" className="all-recipes-link">
          View All Recipes &gt;
        </Link>

      </section>

    </main>
  );
}

export default ProductDetails;
