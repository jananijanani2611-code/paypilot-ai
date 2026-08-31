import React from "react";

function ProductCard({
  product,
  onAddToCart,
  onSelect,
}) {
  const name =
    product?.name ||
    product?.productName ||
    product?.title ||
    "Product";

  const price = Number(
    product?.price ??
      product?.productPrice ??
      product?.amount ??
      0
  );

  const brand =
    product?.brand ||
    product?.manufacturer ||
    "PayPilot";

  return (
    <div className="product-card-component">
      <style>{`
        .product-card-component {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          overflow: hidden;
        }

        .pcc-image {
          height: 160px;
          background: #f4f7fb;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pcc-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .pcc-content {
          padding: 16px;
        }

        .pcc-brand {
          color: #2563eb;
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
        }

        .pcc-name {
          color: #10213f;
          font-size: 14px;
          font-weight: 750;
          margin: 7px 0 13px;
        }

        .pcc-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pcc-price {
          color: #10213f;
          font-weight: 850;
        }

        .pcc-button {
          border: 0;
          background: #2563eb;
          color: white;
          padding: 8px 11px;
          border-radius: 7px;
          font-size: 10px;
          font-weight: 750;
        }
      `}</style>

      <div className="pcc-image">
        {product?.image || product?.imageUrl ? (
          <img
            src={product.image || product.imageUrl}
            alt={name}
          />
        ) : (
          "▣"
        )}
      </div>

      <div className="pcc-content">
        <div className="pcc-brand">{brand}</div>

        <div className="pcc-name">{name}</div>

        <div className="pcc-footer">
          <span className="pcc-price">
            ₹{price.toLocaleString("en-IN")}
          </span>

          <button
            className="pcc-button"
            onClick={() => {
              if (onSelect) onSelect(product);
              if (onAddToCart) onAddToCart(product);
            }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;