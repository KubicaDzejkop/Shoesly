import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { name, price, image, rating } = product;
    return (
        <div className="card h-100 border shadow-sm product-card">
            <div className="bg-white product-thumb">
                <img src={image} alt={name} className="img-fluid" />
            </div>
            <div className="card-body">
                <h6 className="mb-1 ">{name}</h6>
                <div className="small text-muted">Rating: {rating}/10</div>
                <div className="fw-semibold">{price}zł</div>
            </div>
        </div>
    );
};

export default ProductCard;