import React, { useState, useMemo } from "react";
import SearchInput from "./SearchInput";
import ProductList from "./ProductList";
import productsData from "../data/products";
import useDebounce from "../hooks/useDebounce";

const ProductSearch = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const debouncedSearch = useDebounce(searchTerm, 300);

    const filteredProducts = useMemo(() => {
        if (!debouncedSearch) return productsData;

        const lowerCaseSearch = debouncedSearch.toLowerCase();

        return productsData.filter((product) =>
            product.name.toLowerCase().includes(lowerCaseSearch) ||
            product.category.toLowerCase().includes(lowerCaseSearch)
        );
    }, [debouncedSearch]);

    return (
        <div className="container">
            <h2>Product Search</h2>
            <SearchInput value={searchTerm} onChange={setSearchTerm} />
            <ProductList products={filteredProducts} searchTerm={debouncedSearch} />
        </div>
    );
};

export default ProductSearch;