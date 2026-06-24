import { useEffect, useRef } from "react";

export default function Carousel() {
    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // @ts-ignore
        if (window.$ && carouselRef.current) {
            // @ts-ignore
            const $carousel = window.$(carouselRef.current);
            $carousel.owlCarousel({
                autoplay: true,
                animateOut: 'fadeOut',
                animateIn: 'fadeIn',
                items: 1,
                smartSpeed: 300,
                dots: false,
                loop: true,
                nav: false
            });

            return () => {
                $carousel.trigger('destroy.owl.carousel');
            };
        }
    }, []);

    return (
        <div className="carousel">
            <div className="container-fluid">
                <div className="owl-carousel" ref={carouselRef}>
                    <div className="carousel-item">
                        <div className="carousel-img">
                            <img src="img/carousel-1.jpg" alt="Image" />
                        </div>
                        <div className="carousel-text">
                            <h1>Best <span>Quality</span> Ingredients</h1>
                            <p>
                                Lorem ipsum dolor sit amet elit. Phasellus ut mollis mauris. Vivamus egestas eleifend dui ac consequat at lectus in malesuada
                            </p>
                            <div className="carousel-btn">
                                <a className="btn custom-btn" href="">View Menu</a>
                                <a className="btn custom-btn" href="">Book Table</a>
                            </div>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="carousel-img">
                            <img src="img/carousel-2.jpg" alt="Image" />
                        </div>
                        <div className="carousel-text">
                            <h1>World’s <span>Best</span> Chef</h1>
                            <p>
                                Morbi sagittis turpis id suscipit feugiat. Suspendisse eu augue urna. Morbi sagittis, orci sodales varius fermentum, tortor
                            </p>
                            <div className="carousel-btn">
                                <a className="btn custom-btn" href="">View Menu</a>
                                <a className="btn custom-btn" href="">Book Table</a>
                            </div>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <div className="carousel-img">
                            <img src="img/carousel-3.jpg" alt="Image" />
                        </div>
                        <div className="carousel-text">
                            <h1>Fastest Order <span>Delivery</span></h1>
                            <p>
                                Sed ultrices, est eget feugiat accumsan, dui nibh egestas tortor, ut rhoncus nibh ligula euismod quam. Proin pellentesque odio
                            </p>
                            <div className="carousel-btn">
                                <a className="btn custom-btn" href="">View Menu</a>
                                <a className="btn custom-btn" href="">Book Table</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}