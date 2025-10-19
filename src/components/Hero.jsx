import Carousel from 'react-bootstrap/Carousel';
import "./Hero.css";

export default function Hero() {
    const banners = ['/images/imageBanner1.png', '/images/imageBanner2.png', '/images/imageBanner3.png', '/images/imageBanner4.png']
    return (
        <Carousel>
            <Carousel.Item>
                <img src={banners[0]} className='d-block w-100'
                    alt="first slide"
                    style={{ maxHeight: "600px", objectFit: "cover" }}></img>

                <Carousel.Caption className="text-end text-caption-first-photo hero-caption">
                    <h1 className="display-2 fw-bolder">Casual Shoes</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
                <img src={banners[1]} className="d-block w-100"
                    alt="Second slide"
                    style={{ maxHeight: "600px", objectFit: "cover" }}></img>

                <Carousel.Caption className="text-end text-caption-second-photo hero-caption">
                    <h1 className="display-2 fw-bolder">Running Collection</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
                <img src={banners[2]} className="d-block w-100"
                    alt="Third slide"
                    style={{ maxHeight: "600px", objectFit: "cover" }}></img>

                <Carousel.Caption className="text-end text-caption-third-photo hero-caption">
                    <h1 className="display-2 fw-bolder">Woman Collection</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>

            <Carousel.Item>
                <img src={banners[3]} className="d-block w-100"
                    alt="Fourth slide"
                    style={{ maxHeight: "600px", objectFit: "cover" }}></img>

                <Carousel.Caption className="text-end text-caption-fourth-photo hero-caption">
                    <h1 className="display-2 fw-bolder">Hiking Collection</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
        </Carousel>
    );
}