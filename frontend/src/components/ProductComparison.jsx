import React from "react";

function ProductComparison({ products = [] }) {
  if (!products.length) {
    return (
      <div className="comparison-empty">
        Select products to compare.
      </div>
    );
  }

  return (
    <div className="comparison">
      <style>{`
        .comparison {
          background: white;
          border: 1px solid #e5eaf2;
          border-radius: 14px;
          overflow-x: auto;
        }

        .comparison table {
          width: 100%;
          border-collapse: collapse;
          min-width: 650px;
        }

        .comparison th,
        .comparison td {
          padding: 14px;
          border-bottom: 1px solid #edf0f5;
          text-align: left;
          font-size: 12px;
        }

        .comparison th {
          color: #10213f;
          background: #f8fafc;
        }

        .comparison td {
          color: #60708a;
        }

        .comparison-price {
          color: #10213f !important;
          font-weight: 850;
        }

        .comparison-empty {
          padding: 25px;
          color: #8290a7;
          text-align: center;
        }
      `}</style>

      <table>
        <thead>
          <tr>
            <th>Feature</th>

            {products.map((product, index) => (
              <th key={index}>
                {product?.name ||
                  product?.productName ||
                  product?.title ||
                  "Product"}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Brand</td>

            {products.map((product, index) => (
              <td key={index}>
                {product?.brand || "—"}
              </td>
            ))}
          </tr>

          <tr>
            <td>Category</td>

            {products.map((product, index) => (
              <td key={index}>
                {product?.category || "—"}
              </td>
            ))}
          </tr>

          <tr>
            <td>Price</td>

            {products.map((product, index) => (
              <td
                key={index}
                className="comparison-price"
              >
                ₹
                {Number(
                  product?.price ||
                    product?.productPrice ||
                    0
                ).toLocaleString("en-IN")}
              </td>
            ))}
          </tr>

          <tr>
            <td>Rating</td>

            {products.map((product, index) => (
              <td key={index}>
                {product?.rating || "—"}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default ProductComparison;