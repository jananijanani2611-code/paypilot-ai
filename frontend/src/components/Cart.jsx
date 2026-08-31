import React, { useEffect, useMemo, useState } from "react";

function Cart({ onNavigate }) {
  const [cart, setCart] = useState([]);

  // ---------------------------------------------------------
  // LOAD CART
  // ---------------------------------------------------------

  useEffect(() => {
    loadCart();

    const handleCartUpdate = () => {
      loadCart();
    };

    window.addEventListener(
      "paypilot-cart-updated",
      handleCartUpdate
    );

    window.addEventListener(
      "storage",
      handleCartUpdate
    );

    return () => {
      window.removeEventListener(
        "paypilot-cart-updated",
        handleCartUpdate
      );

      window.removeEventListener(
        "storage",
        handleCartUpdate
      );
    };
  }, []);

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
    } catch (error) {
      console.error(
        "Cart loading error:",
        error
      );

      setCart([]);
    }
  };

  // ---------------------------------------------------------
  // SAVE CART
  // ---------------------------------------------------------

  const saveCart = (updatedCart) => {
    setCart(updatedCart);

    localStorage.setItem(
      "paypilot_cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("paypilot-cart-updated")
    );
  };

  // ---------------------------------------------------------
  // PRODUCT HELPERS
  // ---------------------------------------------------------

  const getProductName = (item) => {
    return (
      item?.name ||
      item?.productName ||
      item?.title ||
      "Product"
    );
  };

  const getPrice = (item) => {
    const price =
      item?.price ??
      item?.productPrice ??
      item?.amount ??
      item?.cost ??
      0;

    const number = Number(price);

    return Number.isFinite(number)
      ? number
      : 0;
  };

  const getBrand = (item) => {
    return (
      item?.brand ||
      item?.manufacturer ||
      "PayPilot Store"
    );
  };

  const getCategory = (item) => {
    return (
      item?.category ||
      item?.productCategory ||
      "Product"
    );
  };

  const getImage = (item) => {
    return (
      item?.imageUrl ||
      item?.image ||
      item?.productImage ||
      item?.thumbnail ||
      ""
    );
  };

  const getQuantity = (item) => {
    const quantity = Number(
      item?.quantity || 1
    );

    return quantity > 0 ? quantity : 1;
  };

  // ---------------------------------------------------------
  // CALCULATIONS
  // ---------------------------------------------------------

  const itemCount = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total + getQuantity(item),
      0
    );
  }, [cart]);

  const subtotal = useMemo(() => {
    return cart.reduce(
      (total, item) =>
        total +
        getPrice(item) *
          getQuantity(item),
      0
    );
  }, [cart]);

  const shipping = 0;

  const total = subtotal + shipping;

  // ---------------------------------------------------------
  // FORMAT PRICE
  // ---------------------------------------------------------

  const formatPrice = (value) => {
    return `₹${Number(value).toLocaleString(
      "en-IN"
    )}`;
  };

  // ---------------------------------------------------------
  // UPDATE QUANTITY
  // ---------------------------------------------------------

  const increaseQuantity = (index) => {
    const updatedCart = [...cart];

    const currentQuantity =
      getQuantity(updatedCart[index]);

    updatedCart[index] = {
      ...updatedCart[index],
      quantity: currentQuantity + 1,
    };

    saveCart(updatedCart);
  };

  const decreaseQuantity = (index) => {
    const updatedCart = [...cart];

    const currentQuantity =
      getQuantity(updatedCart[index]);

    if (currentQuantity <= 1) {
      updatedCart.splice(index, 1);
    } else {
      updatedCart[index] = {
        ...updatedCart[index],
        quantity: currentQuantity - 1,
      };
    }

    saveCart(updatedCart);
  };

  // ---------------------------------------------------------
  // REMOVE ITEM
  // ---------------------------------------------------------

  const removeItem = (index) => {
    const updatedCart = [...cart];

    updatedCart.splice(index, 1);

    saveCart(updatedCart);
  };

  // ---------------------------------------------------------
  // CLEAR CART
  // ---------------------------------------------------------

  const clearCart = () => {
    saveCart([]);
  };

  // ---------------------------------------------------------
  // CHECKOUT
  // ---------------------------------------------------------

  const continueToPayment = () => {
    if (cart.length === 0) {
      return;
    }

    if (onNavigate) {
      onNavigate("payments");
    }
  };

  // ---------------------------------------------------------
  // PRODUCT IMAGE
  // ---------------------------------------------------------

  const ProductImage = ({ item }) => {
    const image = getImage(item);

    if (image) {
      return (
        <img
          src={image}
          alt={getProductName(item)}
          className="cart-product-image"
          onError={(event) => {
            event.currentTarget.style.display =
              "none";

            const fallback =
              event.currentTarget.parentElement?.querySelector(
                ".cart-image-fallback"
              );

            if (fallback) {
              fallback.style.display = "flex";
            }
          }}
        />
      );
    }

    return (
      <div className="cart-image-fallback">
        {getProductName(item)
          .charAt(0)
          .toUpperCase()}
      </div>
    );
  };

  // ---------------------------------------------------------
  // EMPTY CART
  // ---------------------------------------------------------

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <style>{`

          .cart-page {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
          }

          .cart-header {
            margin-bottom: 26px;
          }

          .cart-header h2 {
            margin: 0;
            color: #10213f;
            font-size: 30px;
            font-weight: 850;
            letter-spacing: -0.5px;
          }

          .cart-header p {
            margin: 8px 0 0;
            color: #718098;
            font-size: 13px;
          }

          .empty-cart {
            background: white;
            border: 1px solid #e5eaf2;
            border-radius: 18px;
            padding: 75px 30px;
            text-align: center;
            box-shadow:
              0 5px 20px
              rgba(16, 33, 63, 0.04);
          }

          .empty-cart-icon {
            width: 76px;
            height: 76px;
            margin: 0 auto 18px;
            border-radius: 20px;
            background: #eff6ff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 34px;
          }

          .empty-cart h3 {
            margin: 0 0 9px;
            color: #10213f;
            font-size: 20px;
            font-weight: 800;
          }

          .empty-cart p {
            max-width: 500px;
            margin: 0 auto 22px;
            color: #7c899d;
            font-size: 13px;
            line-height: 1.6;
          }

          .shop-button {
            border: 0;
            background: #2563eb;
            color: white;
            padding: 12px 20px;
            border-radius: 9px;
            font-size: 12px;
            font-weight: 800;
            cursor: pointer;
            transition: all 0.2s ease;
          }

          .shop-button:hover {
            background: #1d4ed8;
            transform: translateY(-1px);
          }

        `}</style>

        <div className="cart-header">
          <h2>Your Cart</h2>

          <p>
            Review your products before continuing
            to secure payment.
          </p>
        </div>

        <div className="empty-cart">
          <div className="empty-cart-icon">
            🛒
          </div>

          <h3>
            Your cart is empty
          </h3>

          <p>
            You haven't added anything yet.
            Browse the PayPilot Store and add
            products you want to purchase.
          </p>

          <button
            type="button"
            className="shop-button"
            onClick={() =>
              onNavigate("products")
            }
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------
  // CART PAGE
  // ---------------------------------------------------------

  return (
    <div className="cart-page">
      <style>{`

        .cart-page {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
        }

        /* HEADER */

        .cart-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 25px;
        }

        .cart-header h2 {
          margin: 0;
          color: #10213f;
          font-size: 30px;
          font-weight: 850;
          letter-spacing: -0.5px;
        }

        .cart-header p {
          margin: 8px 0 0;
          color: #718098;
          font-size: 13px;
        }

        .cart-count-badge {
          padding: 9px 13px;
          border-radius: 8px;
          background: #eff6ff;
          color: #2563eb;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
        }

        /* LAYOUT */

        .cart-layout {
          display: grid;
          grid-template-columns:
            minmax(0, 1fr) 340px;
          gap: 20px;
          align-items: start;
        }

        /* CART ITEMS */

        .cart-items-panel {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 16px;
          overflow: hidden;
        }

        .cart-items-header {
          padding: 18px 20px;
          border-bottom: 1px solid #edf0f5;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cart-items-header h3 {
          margin: 0;
          color: #10213f;
          font-size: 16px;
          font-weight: 800;
        }

        .cart-items-header span {
          color: #8290a7;
          font-size: 10px;
          font-weight: 700;
        }

        .cart-item {
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          border-bottom: 1px solid #edf0f5;
        }

        .cart-item:last-child {
          border-bottom: 0;
        }

        /* IMAGE */

        .cart-item-image {
          width: 90px;
          height: 90px;
          border-radius: 12px;
          background:
            linear-gradient(
              145deg,
              #f3f6fb,
              #eaf0f8
            );
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          flex-shrink: 0;
        }

        .cart-product-image {
          width: 100%;
          height: 100%;
          padding: 8px;
          object-fit: contain;
        }

        .cart-image-fallback {
          width: 55px;
          height: 55px;
          border-radius: 15px;
          background: #2563eb;
          color: white;
          display: none;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          font-weight: 850;
        }

        /* INFO */

        .cart-item-info {
          flex: 1;
          min-width: 0;
        }

        .cart-item-brand {
          margin-bottom: 5px;
          color: #2563eb;
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.6px;
        }

        .cart-item-name {
          color: #172b4d;
          font-size: 15px;
          font-weight: 800;
          line-height: 1.35;
        }

        .cart-item-category {
          margin-top: 5px;
          color: #8a97ab;
          font-size: 10px;
        }

        /* QUANTITY */

        .quantity-control {
          display: flex;
          align-items: center;
          border: 1px solid #dce4ef;
          border-radius: 8px;
          overflow: hidden;
          flex-shrink: 0;
        }

        .quantity-control button {
          width: 31px;
          height: 31px;
          border: 0;
          background: #f8fafc;
          color: #2563eb;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
        }

        .quantity-control button:hover {
          background: #eff6ff;
        }

        .quantity-control span {
          width: 32px;
          text-align: center;
          color: #253d62;
          font-size: 11px;
          font-weight: 800;
        }

        /* PRICE */

        .cart-item-price {
          width: 105px;
          text-align: right;
          flex-shrink: 0;
        }

        .cart-item-price strong {
          display: block;
          color: #10213f;
          font-size: 15px;
          font-weight: 850;
        }

        .cart-item-price span {
          display: block;
          margin-top: 4px;
          color: #8a97ab;
          font-size: 9px;
        }

        /* REMOVE */

        .remove-button {
          border: 0;
          background: transparent;
          color: #ef4444;
          font-size: 10px;
          font-weight: 750;
          cursor: pointer;
          flex-shrink: 0;
        }

        .remove-button:hover {
          text-decoration: underline;
        }

        /* CONTINUE SHOPPING */

        .continue-shopping {
          padding: 16px 20px;
          border-top: 1px solid #edf0f5;
        }

        .continue-shopping button {
          border: 0;
          background: transparent;
          color: #2563eb;
          padding: 0;
          font-size: 11px;
          font-weight: 750;
          cursor: pointer;
        }

        /* SUMMARY */

        .cart-summary {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 16px;
          padding: 22px;
          position: sticky;
          top: 100px;
          box-shadow:
            0 5px 20px
            rgba(16, 33, 63, 0.04);
        }

        .summary-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .summary-header h3 {
          margin: 0;
          color: #10213f;
          font-size: 18px;
          font-weight: 800;
        }

        .secure-badge {
          padding: 5px 7px;
          border-radius: 6px;
          background: #ecfdf3;
          color: #16803c;
          font-size: 8px;
          font-weight: 800;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          margin: 13px 0;
          color: #728099;
          font-size: 12px;
        }

        .summary-row strong {
          color: #344968;
        }

        .summary-divider {
          height: 1px;
          background: #e5eaf2;
          margin: 18px 0;
        }

        .summary-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .summary-total span {
          color: #10213f;
          font-size: 15px;
          font-weight: 800;
        }

        .summary-total strong {
          color: #10213f;
          font-size: 21px;
          font-weight: 850;
        }

        /* AI CHECK */

        .ai-check {
          margin-top: 18px;
          padding: 12px;
          border-radius: 9px;
          background: #f5f8ff;
          border: 1px solid #e2eaff;
        }

        .ai-check-title {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #2563eb;
          font-size: 10px;
          font-weight: 800;
        }

        .ai-check-text {
          margin-top: 5px;
          color: #718098;
          font-size: 9px;
          line-height: 1.5;
        }

        /* CHECKOUT */

        .checkout-button {
          width: 100%;
          height: 46px;
          margin-top: 18px;
          border: 0;
          border-radius: 9px;
          background: #2563eb;
          color: white;
          font-size: 12px;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .checkout-button:hover {
          background: #1d4ed8;
          transform: translateY(-1px);
        }

        /* CLEAR */

        .clear-button {
          width: 100%;
          height: 40px;
          margin-top: 9px;
          border: 1px solid #e0e6ef;
          border-radius: 9px;
          background: white;
          color: #ef4444;
          font-size: 10px;
          font-weight: 750;
          cursor: pointer;
        }

        .clear-button:hover {
          background: #fff7f7;
          border-color: #fecaca;
        }

        /* TRUST */

        .trust-text {
          margin-top: 15px;
          text-align: center;
          color: #98a3b4;
          font-size: 9px;
          line-height: 1.5;
        }

        /* RESPONSIVE */

        @media (max-width: 950px) {

          .cart-layout {
            grid-template-columns: 1fr;
          }

          .cart-summary {
            position: static;
          }

        }

        @media (max-width: 700px) {

          .cart-header {
            align-items: flex-start;
            flex-direction: column;
          }

          .cart-item {
            flex-wrap: wrap;
          }

          .cart-item-info {
            min-width:
              calc(100% - 110px);
          }

          .quantity-control {
            margin-left: 106px;
          }

          .cart-item-price {
            margin-left: auto;
          }

          .remove-button {
            margin-left: auto;
          }

        }

        @media (max-width: 480px) {

          .cart-header h2 {
            font-size: 25px;
          }

          .cart-item {
            padding: 15px;
          }

          .cart-item-image {
            width: 70px;
            height: 70px;
          }

          .quantity-control {
            margin-left: 0;
          }

          .cart-item-price {
            width: auto;
          }

        }

      `}</style>

      {/* ---------------------------------------------------
          HEADER
      --------------------------------------------------- */}

      <div className="cart-header">

        <div>
          <h2>Your Cart</h2>

          <p>
            Review your products before continuing
            to secure payment.
          </p>
        </div>

        <div className="cart-count-badge">
          {itemCount} ITEM
          {itemCount !== 1 ? "S" : ""}
        </div>

      </div>

      {/* ---------------------------------------------------
          MAIN CART
      --------------------------------------------------- */}

      <div className="cart-layout">

        {/* CART ITEMS */}

        <div className="cart-items-panel">

          <div className="cart-items-header">

            <h3>
              Cart Items
            </h3>

            <span>
              {cart.length} PRODUCT
              {cart.length !== 1 ? "S" : ""}
            </span>

          </div>

          {cart.map((item, index) => {

            const quantity =
              getQuantity(item);

            const price =
              getPrice(item);

            const itemTotal =
              price * quantity;

            return (
              <div
                className="cart-item"
                key={
                  item?.id ??
                  item?.productId ??
                  `${getProductName(item)}-${index}`
                }
              >

                {/* IMAGE */}

                <div className="cart-item-image">

                  <ProductImage
                    item={item}
                  />

                </div>

                {/* INFO */}

                <div className="cart-item-info">

                  <div className="cart-item-brand">
                    {getBrand(item)}
                  </div>

                  <div className="cart-item-name">
                    {getProductName(item)}
                  </div>

                  <div className="cart-item-category">
                    {getCategory(item)}
                  </div>

                </div>

                {/* QUANTITY */}

                <div className="quantity-control">

                  <button
                    type="button"
                    onClick={() =>
                      decreaseQuantity(index)
                    }
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      increaseQuantity(index)
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>

                </div>

                {/* PRICE */}

                <div className="cart-item-price">

                  <strong>
                    {formatPrice(itemTotal)}
                  </strong>

                  <span>
                    {formatPrice(price)} each
                  </span>

                </div>

                {/* REMOVE */}

                <button
                  type="button"
                  className="remove-button"
                  onClick={() =>
                    removeItem(index)
                  }
                >
                  Remove
                </button>

              </div>
            );
          })}

          {/* CONTINUE SHOPPING */}

          <div className="continue-shopping">

            <button
              type="button"
              onClick={() =>
                onNavigate("products")
              }
            >
              ← Continue Shopping
            </button>

          </div>

        </div>

        {/* -------------------------------------------------
            ORDER SUMMARY
        ------------------------------------------------- */}

        <div className="cart-summary">

          <div className="summary-header">

            <h3>
              Order Summary
            </h3>

            <div className="secure-badge">
              🔒 SECURE
            </div>

          </div>

          <div className="summary-row">

            <span>
              Items
            </span>

            <strong>
              {itemCount}
            </strong>

          </div>

          <div className="summary-row">

            <span>
              Subtotal
            </span>

            <strong>
              {formatPrice(subtotal)}
            </strong>

          </div>

          <div className="summary-row">

            <span>
              Shipping
            </span>

            <strong>
              FREE
            </strong>

          </div>

          <div className="summary-divider" />

          <div className="summary-total">

            <span>
              Total
            </span>

            <strong>
              {formatPrice(total)}
            </strong>

          </div>

          {/* AI CHECK */}

          <div className="ai-check">

            <div className="ai-check-title">
              ✦ PayPilot AI Risk Check
            </div>

            <div className="ai-check-text">
              Your transaction will be evaluated
              by PayPilot's payment intelligence
              before execution.
            </div>

          </div>

          {/* CHECKOUT */}

          <button
            type="button"
            className="checkout-button"
            onClick={continueToPayment}
          >
            Continue to Secure Payment →
          </button>

          {/* CLEAR */}

          <button
            type="button"
            className="clear-button"
            onClick={clearCart}
          >
            Clear Cart
          </button>

          <div className="trust-text">
            Your payment is protected by PayPilot's
            intelligent risk and transaction
            verification system.
          </div>

        </div>

      </div>

    </div>
  );
}

export default Cart;