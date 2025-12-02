import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const link =
    "relative py-2 px-4 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#0f9] after:transition-all hover:after:w-full hover:text-[#0f9]";

  const hamburger_spans = "w-[30px] h-[3px] bg-white transition-all block";

  const list = "w-full text-center md:w-auto md:text-left";

  return (
    <nav className="fixed top-0 py-4 px-[5%] w-full bg-[#121212fa] flex items-center justify-between z-50 border-b border-[#ffffff1a]">
      <div>
        <h1 className="text-[1.5rem] font-bold text-[#0f9]">
          UTSAB'S PORTFOLIO
        </h1>
      </div>

      {/* Hamburger */}
      <div
        className="md:hidden flex flex-col gap-1.5 cursor-pointer p-2.5 z-50"
        onClick={() => setOpen(!open)}
      >
        <span className={hamburger_spans}></span>
        <span className={hamburger_spans}></span>
        <span className={hamburger_spans}></span>
      </div>

      {/* Nav Links */}
      <ul
        className={`
          list-none flex flex-col gap-6 text-lg
          fixed top-[70px] ${
            open ? "right-0" : "-right-[300px]"
          } w-[300px] h-[calc(100vh-70px)]
          bg-[rgba(18,18,18,0.98)] p-8 border-l border-l-[rgba(255,255,255,0.1)]
          transition-all duration-300 shadow-lg
          md:flex-row md:static md:gap-8 md:bg-transparent md:border-none md:h-auto md:w-auto md:top-auto md:right-auto
        `}
      >
        <li className={list}>
          <a href="#Home" className={link}>
            Home
          </a>
        </li>
        <li className={list}>
          <a href="#About" className={link}>
            About
          </a>
        </li>
        <li className={list}>
          <a href="#Services" className={link}>
            Services
          </a>
        </li>
        <li className={list}>
          <a href="#Contact" className={link}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}

export { Navbar };
