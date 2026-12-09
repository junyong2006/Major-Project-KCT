
import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";

function ProductListing() {

  const categoryGroups = {
    "soy-sauces": (product) =>
      /soy|soya/i.test(product.category || ""),

    "cooking-sauces": (product) =>
      /cooking/i.test(product.category || ""),

    condiments: (product) =>
      /condiment|chilli|chili/i.test(product.category || ""),

    "other-products": (product) =>
      !/soy|soya|cooking|condiment|chilli|chili/i.test(
        product.category || ""
      ),
  };

  const [searchTerm, setSearchTerm] = useState("");
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "All Products"
  );
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortOption, setSortOption] = useState("featured");

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(products.map((product) => product.category))
    ];

    return ["All Products", ...uniqueCategories];
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      result = result.filter((product) =>
        [
          product.name,
          product.nameZh,
          product.category,
          product.id
        ].some((field) =>
          String(field || "").toLowerCase().includes(search)
        )
      );
    }

    if (selectedCategory !== "All Products") {
      if (categoryGroups[selectedCategory]) {
        result = result.filter(categoryGroups[selectedCategory]);
      } else {
        result = result.filter(
          (product) => product.category === selectedCategory
        );
      }
    }

    if (availableOnly) {
      result = result.filter(
        (product) => product.available === true
      );
    }

    if (sortOption === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOption === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [searchTerm, selectedCategory, availableOnly, sortOption]);

  return (
    <main className="products-page">

      <section className="products-heading">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <span>Products</span>
        </div>

        <h1>Our Products</h1>

        <p>
          Explore our range of quality products from Kwong Cheong Thye.
        </p>
      </section>

      <section className="products-toolbar">
        <input
          type="text"
          className="product-search"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="product-sort"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </section>

      <section className="products-layout">

        <aside className="products-sidebar">
          <h3>Categories</h3>

          <ul className="category-list">
            {categories.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className={`category-filter ${selectedCategory === category ? "active" : ""
                    }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              </li>
            ))}
          </ul>

          <div className="availability-filter">
            <label>
              <input
                type="checkbox"
                checked={availableOnly}
                onChange={(e) => setAvailableOnly(e.target.checked)}
              />
              Available products only
            </label>
          </div>
        </aside>

        <div className="products-results">

          <div className="results-count">
            Showing {filteredProducts.length} products
          </div>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <article
                  className="catalogue-product-card"
                  key={product.id}
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="catalogue-product-image"
                  >
                    {product.previewImage ? (
                      <img
                        src={product.previewImage}
                        alt={product.name}
                      />
                    ) : (
                      <div className="product-image-placeholder">
                        <span>Product Image</span>
                      </div>
                    )}
                  </Link>

                  <div className="catalogue-product-info">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    {product.nameZh && (
                      <p className="product-chinese-name">
                        {product.nameZh}
                      </p>
                    )}

                    <Link
                      to={`/product/${product.slug}`}
                      className="view-details-button"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-products">
              <h3>No products found</h3>
              <p>
                Try changing your search term or category filters.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("All Products");
                  setAvailableOnly(false);
                  setSortOption("featured");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ProductListing;
