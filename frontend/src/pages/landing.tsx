import { useNavigate } from "react-router-dom";

export default function LandingPage() {
    const navigate = useNavigate();
    return (
      <div className="relative h-screen w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            // backgroundImage: "url('https://images.unsplash.com/photo-1606594914767-d6bfbde9a0e9')",
            backgroundImage: "url(landing_image.png)",

          }}
        />
  
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/60" />
  
        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-between px-4 py-10">
          {/* Huge Title */}
          <h1 className="mt-24 text-center text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Let&apos;s Play Chess on <span className="text-amber-500">Chessio</span>
          </h1>
  
          {/* Bottom Center Button */}
          <button onClick={()=>{navigate('/game')}} className="mb-10 rounded-full bg-amber-500 px-10 py-4 text-lg font-semibold text-black transition-all hover:scale-105 hover:bg-emerald-400 active:scale-95">
            Start Playing
          </button>
        </div>
      </div>
    );
  }
  