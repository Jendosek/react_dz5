import React, { useState } from "react";

export default function DreamShop() {
    const [showInStock, setShowInStock] = useState(false)

    const products = [
        { id: 1, name: 'Ноутбук', price: 25000, inStock: true },
        { id: 2, name: 'Смартфон', price: 15000, inStock: false },
        { id: 3, name: 'Навушники', price: 2000, inStock: true },
    ];

    const countProducts = products.filter(product => product.inStock).length

    const displayProducts = showInStock ? (products.filter(product => product.inStock)) : products

    return (
        <div>
            <h1>Магазин мрій</h1>
            {displayProducts.length > 0 ? (
                <ul>{displayProducts.map(product => (
                    <li key={product.id}>
                        {product.name} - {product.inStock ? `${product.price}` : 'Товару немає у наявності'}
                    </li>
                ))}
                </ul>) : (
                <p>Наразі немає товарів</p>
            )}

            {countProducts > 0 ?
                (<p>Загальна кількість товарів у наявності: {countProducts}</p>) :
                (<p style={{ color: 'red' }}>Склад порожній</p>)}

            <button onClick={() => setShowInStock(!showInStock)}>
                {showInStock ? 'Показати всі товари' : 'показати відфільтровані'}
            </button>
        </div>
    )
}