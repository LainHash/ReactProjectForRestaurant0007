import { useEffect, useRef } from "react";

export default function Testimonial() {
    const carouselRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // @ts-ignore
        if (window.$ && carouselRef.current) {
            // @ts-ignore
            const $carousel = window.$(carouselRef.current);
            $carousel.owlCarousel({
                center: true,
                autoplay: true,
                dots: true,
                loop: true,
                responsive: {
                    0: { items: 1 },
                    576: { items: 1 },
                    768: { items: 2 },
                    992: { items: 3 }
                }
            });

            return () => {
                $carousel.trigger('destroy.owl.carousel');
            };
        }
    }, []);

    return (
        <div className="testimonial">
            <div className="container">
                <div className="owl-carousel testimonials-carousel" ref={carouselRef}>
                    <div className="testimonial-item">
                        <div className="testimonial-img">
                            <img src="img/testimonial-1.jpg" alt="Image" />
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput
                        </p>
                        <h2>Client Name</h2>
                        <h3>Profession</h3>
                    </div>
                    <div className="testimonial-item">
                        <div className="testimonial-img">
                            <img src="img/testimonial-2.jpg" alt="Image" />
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput
                        </p>
                        <h2>Client Name</h2>
                        <h3>Profession</h3>
                    </div>
                    <div className="testimonial-item">
                        <div className="testimonial-img">
                            <img src="img/testimonial-3.jpg" alt="Image" />
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput
                        </p>
                        <h2>Client Name</h2>
                        <h3>Profession</h3>
                    </div>
                    <div className="testimonial-item">
                        <div className="testimonial-img">
                            <img src="img/testimonial-4.jpg" alt="Image" />
                        </div>
                        <p>
                            Lorem ipsum dolor sit amet elit. Phasel nec preti mi. Curabit facilis ornare velit non vulput
                        </p>
                        <h2>Client Name</h2>
                        <h3>Profession</h3>
                    </div>
                </div>
            </div>
        </div>
    )
}