import { HeroSection } from "./components/HeroSEction"
import { Navbar } from "./components/Navbar"

function App() {
  return (
    <>
    <body className=" scroll-smooth text-[16px] leading-[1.6] bg-[#121212] text-white font-poppins ">
      <Navbar/>
      <HeroSection/>
    </body>
    </>
  )
}

export default App
