import React from "react";
import imageBanner from "../assets/images/imageBanner.png";
import "./Hero.css";

export default function Hero() {
    return (
        <div className="container my-5 main ">
            <div className="row align-items-center">
                <div className="col-md-6">
                    <h1 className="display-4 fw-bold">Sports collection</h1>
                    <p className="lead">The best shoes collection store</p>
                </div>
                <div className="col-md-6 text-center">
                    <img src={imageBanner} alt="imageBanner" className="img-fluid rounded"></img>
                </div>
            </div>
        </div>
    );
}