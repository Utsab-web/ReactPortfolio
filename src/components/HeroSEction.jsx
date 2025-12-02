import { useEffect } from "react";
import Typed from "typed.js";

function HeroSection() {

  useEffect(() => {
    const typed = new Typed("#element", {
      strings: ["Web Developer", "UI/UX Designer", "Full Stack Developer"],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      backDelay: 1000
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <>
      <section
        id="Home"
        className="min-h-full pt-[120px] px-[5%] pb-8 grid grid-cols-2 gap-8 items-center max-w-[1400px] mx-auto my-0"
      >
        <div id="hero-content" className="relative z-2">
          <h1 className="text-[3rem] leading-[1.1] font-bold mb-6 whitespace-nowrap">
            Hi,I'm 
            <span className="text-[#0f9] inline-block ml-2">UTSAB</span>
          </h1>

          <div id="hero-text">
            <p>An enthusiastic student aspiring to become</p>
            <p><span id="element"></span></p>
          </div>
        </div>
      </section>
    </>
  );
}

export { HeroSection };
