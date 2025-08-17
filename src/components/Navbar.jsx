export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="relative h-10 md:h-16 bg-transparent  ">
        {/* Header layout: left brand, centered nav, right locale */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center h-full px-5 md:px-8 text-[13px] md:text-sm leading-none">
          <div className="justify-self-start flex items-center gap-5">
            <div className="flex items-center gap-2 font-semibold text-gray-900">
              <span className="text-base md:text-lg">⚙️</span>
              <span className="tracking-wide">Forge</span>
            </div>
            <div className="hidden sm:flex items-center text-gray-700">
              <span className="mr-1.5">📍</span>
              <span>Canada, Montreal</span>
            </div>
          </div>
 
          <div className="hidden md:flex justify-self-center items-center gap-8 font-medium text-gray-900">
            <a href="#manufacture" className="underline underline-offset-[6px] decoration-black/30 hover:decoration-current hover:text-blue-600 transition-[color,decoration-color]">Manufacture</a>
            <a href="#tools" className="underline underline-offset-[6px] decoration-black/30 hover:decoration-current hover:text-blue-600 transition-[color,decoration-color]">Tool library</a>
            <a href="#contact" className="underline underline-offset-[6px] decoration-black/30 hover:decoration-current hover:text-blue-600 transition-[color,decoration-color]">Get in touch</a>
          </div>
 
          <div className="justify-self-end flex items-center gap-2 md:gap-3 font-medium text-gray-900">
            <button className="hover:text-blue-600 transition-colors">Eng</button>
            <span className="text-black/40" aria-hidden="true">/</span>
            <button className="hover:text-blue-600 transition-colors">Fra</button>
          </div>
        </div>
      </div>
    </nav>
  )
}
