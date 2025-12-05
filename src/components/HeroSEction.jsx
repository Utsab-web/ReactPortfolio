import { useEffect } from "react";
import Typed from "typed.js";

function HeroSection() {
  useEffect(() => {
    const typed = new Typed("#element", {
      strings: ["Web Developer", "UI/UX Designer", "Full Stack Developer"],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      backDelay: 1000,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const image="relative border-r-5 shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:shadow-[20px_30px_50px_rgba(0,255,157,0.2)]"

  const withinImg="w-full h-full object-cover transition duration-700 ease-in-out hover:scale-[1.08]";

  return (
    <>
      <section
        id="Home"
        className="min-h-full pt-60 px-[5%] pb-8 grid grid-cols-2 gap-8 items-center max-w-[1400px] mx-auto my-0 "
      >
        <div id="hero-content" className="relative z-2">
          <h1 className="text-[3rem] leading-[1.1] font-bold mb-6 whitespace-nowrap">
            Hi,I'm
            <span className="text-[#0f9] inline-block ml-2">UTSAB</span>
          </h1>

          <div
            id="hero-text"
            className="flex flex-col gap-1 h-min-[120px] mb-4"
          >
            <p className="text-[1.5rem] leading-[1.3] font-medium h-8 flex items-center">
              An enthusiastic student aspiring to become
            </p>
            <p className="flex items-center">
              <span
                id="element"
                className="text-[2rem] font-semibold text-[#0f9] leading-none h-12 flex items-center"
              ></span>
            </p>
          </div>
        </div>
        <div id="hero-image"className={`${image}`}>
         <img className={`${withinImg}`} src="https://images.unsplash.com/photo-1498050108023-c5249f4df085" alt="Developer workspace"/>

        </div>
      </section>
    </>
  );
}

export { HeroSection };
