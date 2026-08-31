import React, { useEffect, useMemo, useState } from "react";

const API_BASE_URL = "http://localhost:8080";

function ProductStore({ onNavigate }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("default");

  const [cart, setCart] = useState([]);

  // ---------------------------------------------------------
  // LOAD PRODUCTS
  // ---------------------------------------------------------

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/products`);

      if (!response.ok) {
        throw new Error(
          `Backend returned ${response.status}`
        );
      }

      const data = await response.json();

      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
        setError("Product data received from backend is invalid.");
      }
    } catch (err) {
      console.error("Product Store loading error:", err);

      setProducts([]);

      setError(
        "Unable to load products. Make sure the Spring Boot backend is running on port 8080."
      );
    } finally {
      setLoading(false);
    }
  };

  // ---------------------------------------------------------
  // LOAD CART
  // ---------------------------------------------------------

  const loadCart = () => {
    try {
      const savedCart = localStorage.getItem(
        "paypilot_cart"
      );

      if (!savedCart) {
        setCart([]);
        return;
      }

      const parsedCart = JSON.parse(savedCart);

      setCart(
        Array.isArray(parsedCart)
          ? parsedCart
          : []
      );
    } catch (err) {
      console.error("Cart loading error:", err);
      setCart([]);
    }
  };

  // ---------------------------------------------------------
  // PRODUCT HELPERS
  // ---------------------------------------------------------

  const getProductName = (product) => {
    return (
      product?.name ||
      product?.productName ||
      product?.title ||
      "Unnamed Product"
    );
  };

  const getPrice = (product) => {
    const price =
      product?.price ??
      product?.productPrice ??
      product?.amount ??
      product?.cost ??
      0;

    const number = Number(price);

    return Number.isFinite(number)
      ? number
      : 0;
  };

  const getCategory = (product) => {
    return (
      product?.category ||
      product?.productCategory ||
      "Other"
    );
  };

  const getBrand = (product) => {
    return (
      product?.brand ||
      product?.manufacturer ||
      "PayPilot Store"
    );
  };

  const getRating = (product) => {
    const rating =
      product?.rating ??
      product?.productRating ??
      product?.averageRating ??
      0;

    const number = Number(rating);

    return Number.isFinite(number)
      ? number
      : 0;
  };

  const getDescription = (product) => {
    return (
      product?.description ||
      product?.shortDescription ||
      `${getBrand(product)} ${getProductName(product)}`
    );
  };

  const getImage = (product) => {
    return (
      product?.imageUrl ||
      product?.image ||
      product?.productImage ||
      product?.thumbnail ||
      ""
    );
  };

  // ---------------------------------------------------------
  // CATEGORIES
  // ---------------------------------------------------------

  const categories = useMemo(() => {
    const values = products
      .map((product) => getCategory(product))
      .filter(Boolean);

    return [
      "ALL",
      ...Array.from(new Set(values)),
    ];
  }, [products]);

  // ---------------------------------------------------------
  // FILTER + SEARCH + SORT
  // ---------------------------------------------------------

  const filteredProducts = useMemo(() => {
    let result = [...products];

    const searchText = search
      .trim()
      .toLowerCase();

    if (searchText) {
      result = result.filter((product) => {
        const name = getProductName(product)
          .toLowerCase();

        const brand = getBrand(product)
          .toLowerCase();

        const productCategory = getCategory(product)
          .toLowerCase();

        const description = getDescription(product)
          .toLowerCase();

        return (
          name.includes(searchText) ||
          brand.includes(searchText) ||
          productCategory.includes(searchText) ||
          description.includes(searchText)
        );
      });
    }

    if (category !== "ALL") {
      result = result.filter(
        (product) =>
          getCategory(product) === category
      );
    }

    if (sortBy === "price-low") {
      result.sort(
        (a, b) =>
          getPrice(a) - getPrice(b)
      );
    }

    if (sortBy === "price-high") {
      result.sort(
        (a, b) =>
          getPrice(b) - getPrice(a)
      );
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) =>
          getRating(b) - getRating(a)
      );
    }

    if (sortBy === "name") {
      result.sort((a, b) =>
        getProductName(a).localeCompare(
          getProductName(b)
        )
      );
    }

    return result;
  }, [
    products,
    search,
    category,
    sortBy,
  ]);

  // ---------------------------------------------------------
  // CART
  // ---------------------------------------------------------

  const getCartQuantity = (product) => {
    const productId =
      product?.id ??
      product?.productId;

    const item = cart.find((cartItem) => {
      const cartId =
        cartItem?.id ??
        cartItem?.productId;

      return (
        productId !== undefined &&
        cartId !== undefined &&
        String(productId) === String(cartId)
      );
    });

    return Number(item?.quantity || 0);
  };

  const addToCart = (product) => {
    try {
      const productId =
        product?.id ??
        product?.productId ??
        getProductName(product);

      const existingCart =
        JSON.parse(
          localStorage.getItem(
            "paypilot_cart"
          ) || "[]"
        );

      const safeCart = Array.isArray(
        existingCart
      )
        ? existingCart
        : [];

      const existingIndex =
        safeCart.findIndex((item) => {
          const itemId =
            item?.id ??
            item?.productId ??
            item?.name ??
            item?.productName;

          return (
            String(itemId) ===
            String(productId)
          );
        });

      let updatedCart;

      if (existingIndex !== -1) {
        updatedCart = [...safeCart];

        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity:
            Number(
              updatedCart[existingIndex]
                .quantity || 1
            ) + 1,
        };
      } else {
        updatedCart = [
          ...safeCart,
          {
            ...product,
            id:
              product?.id ??
              product?.productId ??
              productId,
            name: getProductName(product),
            price: getPrice(product),
            quantity: 1,
          },
        ];
      }

      localStorage.setItem(
        "paypilot_cart",
        JSON.stringify(updatedCart)
      );

      setCart(updatedCart);

      window.dispatchEvent(
        new Event(
          "paypilot-cart-updated"
        )
      );
    } catch (err) {
      console.error(
        "Add to cart error:",
        err
      );
    }
  };

  // ---------------------------------------------------------
  // REMOVE ONE ITEM
  // ---------------------------------------------------------

  const removeFromCart = (product) => {
    try {
      const productId =
        product?.id ??
        product?.productId ??
        getProductName(product);

      const existingCart =
        JSON.parse(
          localStorage.getItem(
            "paypilot_cart"
          ) || "[]"
        );

      if (!Array.isArray(existingCart)) {
        return;
      }

      const existingIndex =
        existingCart.findIndex((item) => {
          const itemId =
            item?.id ??
            item?.productId ??
            item?.name ??
            item?.productName;

          return (
            String(itemId) ===
            String(productId)
          );
        });

      if (existingIndex === -1) {
        return;
      }

      const updatedCart = [
        ...existingCart,
      ];

      const quantity =
        Number(
          updatedCart[existingIndex]
            .quantity || 1
        );

      if (quantity > 1) {
        updatedCart[existingIndex] = {
          ...updatedCart[existingIndex],
          quantity: quantity - 1,
        };
      } else {
        updatedCart.splice(
          existingIndex,
          1
        );
      }

      localStorage.setItem(
        "paypilot_cart",
        JSON.stringify(updatedCart)
      );

      setCart(updatedCart);

      window.dispatchEvent(
        new Event(
          "paypilot-cart-updated"
        )
      );
    } catch (err) {
      console.error(
        "Remove from cart error:",
        err
      );
    }
  };

  const cartCount = cart.reduce(
    (total, item) =>
      total +
      Number(item?.quantity || 1),
    0
  );

  // ---------------------------------------------------------
  // FORMAT PRICE
  // ---------------------------------------------------------

  const formatPrice = (price) => {
    return `₹${Number(price).toLocaleString(
      "en-IN"
    )}`;
  };

  // ---------------------------------------------------------
  // PRODUCT IMAGE FALLBACK
  // ---------------------------------------------------------

  const ProductVisual = ({ product }) => {
    const image = getImage(product);

    if (image) {
      return (
        <img
          src={image}
          alt={getProductName(product)}
          className="product-image"
          onError={(event) => {
            event.currentTarget.style.display =
              "none";

            const fallback =
              event.currentTarget
                .parentElement
                ?.querySelector(
                  ".product-image-fallback"
                );

            if (fallback) {
              fallback.style.display =
                "flex";
            }
          }}
        />
      );
    }

    return (
      <div className="product-image-fallback">
        {getProductName(product)
          .charAt(0)
          .toUpperCase()}
      </div>
    );
  };

  // ---------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------

  return (
    <div className="product-store">
      <style>{`

        .product-store {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* HEADER */

        .store-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 25px;
        }

        .store-heading h2 {
          margin: 0;
          color: #10213f;
          font-size: 30px;
          font-weight: 850;
          letter-spacing: -0.5px;
        }

        .store-heading p {
          margin: 8px 0 0;
          color: #718098;
          font-size: 14px;
        }

        .store-cart-button {
          border: 1px solid #dce4ef;
          background: white;
          color: #16325c;
          padding: 12px 17px;
          border-radius: 10px;
          font-size: 13px;
          font-weight: 750;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .store-cart-button:hover {
          border-color: #2563eb;
          color: #2563eb;
          transform: translateY(-1px);
        }

        .store-cart-count {
          min-width: 21px;
          height: 21px;
          padding: 0 6px;
          border-radius: 20px;
          background: #2563eb;
          color: white;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: 800;
        }

        /* AI BANNER */

        .store-banner {
          background:
            linear-gradient(
              135deg,
              #102a56,
              #2563eb
            );
          color: white;
          border-radius: 18px;
          padding: 25px 28px;
          margin-bottom: 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          box-shadow:
            0 12px 30px
            rgba(37,99,235,0.12);
        }

        .store-banner-content {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .ai-badge {
          width: 45px;
          height: 45px;
          border-radius: 12px;
          background: rgba(255,255,255,0.14);
          border: 1px solid
            rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          flex-shrink: 0;
        }

        .store-banner h3 {
          margin: 0 0 5px;
          font-size: 19px;
          font-weight: 800;
        }

        .store-banner p {
          margin: 0;
          color: #dbeafe;
          font-size: 12px;
        }

        .banner-status {
          background: rgba(255,255,255,0.12);
          border: 1px solid
            rgba(255,255,255,0.18);
          padding: 9px 13px;
          border-radius: 8px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.6px;
          white-space: nowrap;
        }

        /* CONTROLS */

        .store-controls {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 15px;
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 22px;
          box-shadow:
            0 4px 15px
            rgba(16,33,63,0.03);
        }

        .search-wrapper {
          flex: 1;
          position: relative;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #8b98aa;
          font-size: 15px;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          height: 43px;
          border: 1px solid #dfe6f0;
          border-radius: 9px;
          outline: none;
          padding: 0 14px 0 39px;
          color: #253d62;
          font-size: 13px;
          background: #fbfcfe;
        }

        .search-input:focus {
          border-color: #2563eb;
          background: white;
          box-shadow:
            0 0 0 3px
            rgba(37,99,235,0.08);
        }

        .filter-select {
          height: 43px;
          min-width: 155px;
          border: 1px solid #dfe6f0;
          border-radius: 9px;
          padding: 0 12px;
          background: #fbfcfe;
          color: #344968;
          outline: none;
          font-size: 12px;
          font-weight: 650;
        }

        .filter-select:focus {
          border-color: #2563eb;
        }

        /* STORE INFO */

        .store-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .store-result-count {
          color: #5e6f88;
          font-size: 12px;
          font-weight: 700;
        }

        .store-result-count strong {
          color: #10213f;
        }

        .catalog-status {
          color: #22a35a;
          font-size: 11px;
          font-weight: 750;
        }

        /* PRODUCTS */

        .products-grid {
          display: grid;
          grid-template-columns:
            repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .product-card {
          background: white;
          border: 1px solid #e3e8f0;
          border-radius: 15px;
          overflow: hidden;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            border-color 0.2s ease;
        }

        .product-card:hover {
          transform: translateY(-3px);
          border-color: #cfd9e8;
          box-shadow:
            0 12px 28px
            rgba(16,33,63,0.08);
        }

        .product-image-area {
          height: 205px;
          background:
            linear-gradient(
              145deg,
              #f3f6fb,
              #eaf0f8
            );
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 18px;
          transition: transform 0.25s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.04);
        }

        .product-image-fallback {
          width: 80px;
          height: 80px;
          border-radius: 20px;
          background: #2563eb;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 34px;
          font-weight: 850;
        }

        .product-category {
          position: absolute;
          top: 12px;
          left: 12px;
          background: white;
          color: #31557f;
          border: 1px solid #e0e7f0;
          border-radius: 7px;
          padding: 6px 9px;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.4px;
        }

        .product-content {
          padding: 17px;
        }

        .product-brand {
          color: #2563eb;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          margin-bottom: 6px;
        }

        .product-name {
          color: #10213f;
          font-size: 16px;
          font-weight: 800;
          line-height: 1.3;
          min-height: 42px;
          margin-bottom: 7px;
        }

        .product-description {
          color: #7b889c;
          font-size: 11px;
          line-height: 1.5;
          min-height: 33px;
          margin-bottom: 11px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 13px;
        }

        .stars {
          color: #f59e0b;
          font-size: 12px;
          letter-spacing: 1px;
        }

        .rating-number {
          color: #687892;
          font-size: 10px;
          font-weight: 700;
        }

        .product-bottom {
          border-top: 1px solid #edf0f5;
          padding-top: 13px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .product-price {
          color: #10213f;
          font-size: 18px;
          font-weight: 850;
          white-space: nowrap;
        }

        .cart-actions {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .quantity-button {
          width: 29px;
          height: 29px;
          border-radius: 7px;
          border: 1px solid #dce4ef;
          background: white;
          color: #2563eb;
          font-size: 16px;
          font-weight: 800;
        }

        .quantity-button:hover {
          background: #eff6ff;
          border-color: #2563eb;
        }

        .quantity-number {
          min-width: 23px;
          text-align: center;
          color: #253d62;
          font-size: 11px;
          font-weight: 800;
        }

        .add-button {
          border: 0;
          background: #2563eb;
          color: white;
          border-radius: 8px;
          height: 34px;
          padding: 0 12px;
          font-size: 10px;
          font-weight: 800;
          white-space: nowrap;
          transition: background 0.2s ease;
        }

        .add-button:hover {
          background: #1d4ed8;
        }

        /* EMPTY / ERROR */

        .store-message {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          padding: 50px 25px;
          text-align: center;
        }

        .store-message-icon {
          font-size: 32px;
          margin-bottom: 12px;
        }

        .store-message h3 {
          margin: 0 0 7px;
          color: #10213f;
          font-size: 17px;
        }

        .store-message p {
          margin: 0 auto 18px;
          max-width: 500px;
          color: #78869b;
          font-size: 12px;
          line-height: 1.6;
        }

        .retry-button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 10px 17px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 800;
        }

        /* LOADING */

        .loading-grid {
          display: grid;
          grid-template-columns:
            repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .loading-card {
          height: 360px;
          border-radius: 15px;
          background:
            linear-gradient(
              90deg,
              #f1f4f8 25%,
              #e8edf4 50%,
              #f1f4f8 75%
            );
          background-size: 200% 100%;
          animation:
            loading 1.4s infinite;
        }

        @keyframes loading {
          0% {
            background-position: 200% 0;
          }

          100% {
            background-position: -200% 0;
          }
        }

        /* RESPONSIVE */

        @media (max-width: 1150px) {

          .products-grid,
          .loading-grid {
            grid-template-columns:
              repeat(2, minmax(0, 1fr));
          }

        }

        @media (max-width: 800px) {

          .store-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .store-controls {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-select {
            width: 100%;
          }

          .store-banner {
            align-items: flex-start;
            flex-direction: column;
          }

        }

        @media (max-width: 600px) {

          .products-grid,
          .loading-grid {
            grid-template-columns: 1fr;
          }

          .store-heading h2 {
            font-size: 25px;
          }

          .product-image-area {
            height: 220px;
          }

          .store-info {
            align-items: flex-start;
            flex-direction: column;
            gap: 5px;
          }

        }

      `}</style>

      {/* ---------------------------------------------------
          HEADER
      --------------------------------------------------- */}

      <div className="store-header">

        <div className="store-heading">

          <h2>Product Store</h2>

          <p>
            Discover products and let PayPilot
            intelligently evaluate your purchase.
          </p>

        </div>

        <button
          type="button"
          className="store-cart-button"
          onClick={() => onNavigate("cart")}
        >
          🛒

          <span>
            View Cart
          </span>

          {cartCount > 0 && (
            <span className="store-cart-count">
              {cartCount}
            </span>
          )}
        </button>

      </div>

      {/* ---------------------------------------------------
          AI BANNER
      --------------------------------------------------- */}

      <div className="store-banner">

        <div className="store-banner-content">

          <div className="ai-badge">
            ✦
          </div>

          <div>

            <h3>
              AI-Powered Product Discovery
            </h3>

            <p>
              PayPilot helps you choose products
              while evaluating payment risk before checkout.
            </p>

          </div>

        </div>

        <div className="banner-status">
          AI ENGINE READY
        </div>

      </div>

      {/* ---------------------------------------------------
          SEARCH + FILTERS
      --------------------------------------------------- */}

      <div className="store-controls">

        <div className="search-wrapper">

          <span className="search-icon">
            🔍
          </span>

          <input
            type="text"
            className="search-input"
            placeholder="Search products, brands or categories..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

        <select
          className="filter-select"
          value={category}
          onChange={(event) =>
            setCategory(event.target.value)
          }
        >
          {categories.map(
            (item) => (
              <option
                key={item}
                value={item}
              >
                {item === "ALL"
                  ? "All Categories"
                  : item}
              </option>
            )
          )}
        </select>

        <select
          className="filter-select"
          value={sortBy}
          onChange={(event) =>
            setSortBy(event.target.value)
          }
        >
          <option value="default">
            Sort: Default
          </option>

          <option value="price-low">
            Price: Low to High
          </option>

          <option value="price-high">
            Price: High to Low
          </option>

          <option value="rating">
            Highest Rated
          </option>

          <option value="name">
            Name: A-Z
          </option>
        </select>

      </div>

      {/* ---------------------------------------------------
          STORE INFO
      --------------------------------------------------- */}

      <div className="store-info">

        <div className="store-result-count">

          Showing{" "}

          <strong>
            {filteredProducts.length}
          </strong>

          {" "}of{" "}

          <strong>
            {products.length}
          </strong>

          {" "}products

        </div>

        {!loading &&
          !error &&
          products.length > 0 && (
            <div className="catalog-status">
              ● LIVE CATALOG
            </div>
          )}

      </div>

      {/* ---------------------------------------------------
          LOADING
      --------------------------------------------------- */}

      {loading && (
        <div className="loading-grid">

          {Array.from({
            length: 6,
          }).map((_, index) => (
            <div
              key={index}
              className="loading-card"
            />
          ))}

        </div>
      )}

      {/* ---------------------------------------------------
          ERROR
      --------------------------------------------------- */}

      {!loading && error && (
        <div className="store-message">

          <div className="store-message-icon">
            ⚠️
          </div>

          <h3>
            Product catalog unavailable
          </h3>

          <p>
            {error}
          </p>

          <button
            type="button"
            className="retry-button"
            onClick={loadProducts}
          >
            Try Again
          </button>

        </div>
      )}

      {/* ---------------------------------------------------
          NO PRODUCTS
      --------------------------------------------------- */}

      {!loading &&
        !error &&
        products.length === 0 && (
          <div className="store-message">

            <div className="store-message-icon">
              📦
            </div>

            <h3>
              No products available
            </h3>

            <p>
              Your Spring Boot backend is responding,
              but there are currently no products in
              the catalog.
            </p>

            <button
              type="button"
              className="retry-button"
              onClick={loadProducts}
            >
              Refresh Catalog
            </button>

          </div>
        )}

      {/* ---------------------------------------------------
          NO SEARCH RESULTS
      --------------------------------------------------- */}

      {!loading &&
        !error &&
        products.length > 0 &&
        filteredProducts.length === 0 && (
          <div className="store-message">

            <div className="store-message-icon">
              🔎
            </div>

            <h3>
              No matching products
            </h3>

            <p>
              Try a different product name,
              brand or category.
            </p>

            <button
              type="button"
              className="retry-button"
              onClick={() => {
                setSearch("");
                setCategory("ALL");
              }}
            >
              Clear Filters
            </button>

          </div>
        )}

      {/* ---------------------------------------------------
          PRODUCT GRID
      --------------------------------------------------- */}

      {!loading &&
        !error &&
        filteredProducts.length > 0 && (
          <div className="products-grid">

            {filteredProducts.map(
              (product, index) => {

                const quantity =
                  getCartQuantity(
                    product
                  );

                const rating =
                  getRating(product);

                return (
                  <div
                    className="product-card"
                    key={
                      product?.id ??
                      product?.productId ??
                      index
                    }
                  >

                    {/* PRODUCT IMAGE */}

                    <div className="product-image-area">

                      <ProductVisual
                        product={product}
                      />

                      <div className="product-category">
                        {getCategory(product)}
                      </div>

                    </div>

                    {/* PRODUCT CONTENT */}

                    <div className="product-content">

                      <div className="product-brand">
                        {getBrand(product)}
                      </div>

                      <div className="product-name">
                        {getProductName(product)}
                      </div>

                      <div className="product-description">
                        {getDescription(product)}
                      </div>

                      {/* RATING */}

                      <div className="product-rating">

                        <span className="stars">
                          {rating > 0
                            ? "★★★★★"
                            : "☆☆☆☆☆"}
                        </span>

                        <span className="rating-number">
                          {rating > 0
                            ? rating.toFixed(1)
                            : "No rating"}
                        </span>

                      </div>

                      {/* PRICE + CART */}

                      <div className="product-bottom">

                        <div className="product-price">
                          {formatPrice(
                            getPrice(product)
                          )}
                        </div>

                        {quantity === 0 ? (

                          <button
                            type="button"
                            className="add-button"
                            onClick={() =>
                              addToCart(
                                product
                              )
                            }
                          >
                            + Add to Cart
                          </button>

                        ) : (

                          <div className="cart-actions">

                            <button
                              type="button"
                              className="quantity-button"
                              onClick={() =>
                                removeFromCart(
                                  product
                                )
                              }
                            >
                              −
                            </button>

                            <span className="quantity-number">
                              {quantity}
                            </span>

                            <button
                              type="button"
                              className="quantity-button"
                              onClick={() =>
                                addToCart(
                                  product
                                )
                              }
                            >
                              +
                            </button>

                          </div>

                        )}

                      </div>

                    </div>

                  </div>
                );
              }
            )}

          </div>
        )}

    </div>
  );
}

export default ProductStore;