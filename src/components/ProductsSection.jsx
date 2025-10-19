import React from 'react';
import products from '../data/products.json';
import ProductCard from './ProductCard';

const ProductsSection = () => {

    return (
        <section className="py-5">
            <div className="container">
                <h1 className="fw-bold mb-4">Trending Products</h1>
                <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">
                    {products.slice(0, 8).map((p) => (
                        <div className="col" key={p.id}>
                            <ProductCard product={p} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductsSection;