import { useState, useEffect, useRef } from "react";

const Hero = () => {
  const slides = [
    "https://images.pexels.com/photos/590044/pexels-photo-590044.jpeg",
    "https://images.pexels.com/photos/5439148/pexels-photo-5439148.jpeg",
    "https://images.pexels.com/photos/5598290/pexels-photo-5598290.jpeg",
    "https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg",
    "https://images.pexels.com/photos/5439379/pexels-photo-5439379.jpeg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef(null);
  const slideIntervalRef = useRef(null);

  const totalSlides = slides.length;

  const goToSlide = (index) => {
    if (sliderRef.current) {
      const slideWidth = sliderRef.current.children[0].clientWidth;
      sliderRef.current.style.transform = `translateX(-${index * slideWidth}px)`;
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const resetAutoSlide = () => {
    if (slideIntervalRef.current) clearInterval(slideIntervalRef.current);
    slideIntervalRef.current = setInterval(nextSlide, 3000);
  };

  useEffect(() => {
    resetAutoSlide();

    const handleResize = () => goToSlide(currentSlide);
    window.addEventListener("resize", handleResize);

    return () => {
      clearInterval(slideIntervalRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [currentSlide]);

  useEffect(() => {
    goToSlide(currentSlide);
  }, [currentSlide]);

  return (
    <div className="relative w-screen h-screen flex items-center justify-between overflow-hidden">
      <button
        onClick={() => {
          prevSlide();
          resetAutoSlide();
        }}
        className="md:p-2 p-1 bg-black/30 md:mr-6 mr-2 rounded-full hover:bg-black/50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <div className="w-screen h-screen overflow-hidden relative">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          ref={sliderRef}
        >
          {slides.map((src, index) => (
            <img
              key={index}
              src={src}
              className="w-full flex-shrink-0"
              alt={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <button
        onClick={() => {
          nextSlide();
          resetAutoSlide();
        }}
        className="p-1 md:p-2 bg-black/30 md:ml-6 ml-2 rounded-full hover:bg-black/50"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default Hero;
