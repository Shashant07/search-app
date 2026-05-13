import React from "react";

const highlightText = (text, searchTerm) => {
    if (!searchTerm) return text;

    const regex = new RegExp(`(${searchTerm})`, "gi");
    return text.split(regex).map((part, index) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
            <mark key={index}>{part}</mark>
        ) : (
            part
        )
    );
};

const ProductList = ({ products, searchTerm }) => {
    if (!products.length) {
        return <p>No products found.</p>;
    }

    return (
        <ul className="product-list">
            {products.map((product) => (
                <li key={product.id} className="product-item">
                    <h4>{highlightText(product.name, searchTerm)}</h4>
                    <p>Category: {product.category}</p>
                    <p>₹ {product.price}</p>
                </li>
            ))}
        </ul>
    );
};

export default React.memo(ProductList);