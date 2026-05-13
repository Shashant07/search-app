import React from 'react'

const SearchInput = React.memo(({ value, onChange }) => {
    return (
        <input
            type="text"
            placeholder="Search products..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="search-input"
        />
    )
})

export default SearchInput;