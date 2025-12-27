import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative w-full h-screen bg-black min-h-[500px] md:min-h-[600px] max-h-[1200px] mb-14"
    >
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "url('/assets/logo.png')",
          backgroundSize: "cover",
          backgroundPosition: "center center",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Gradient Overlay - Responsive opacity */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent md:from-black/70 md:via-black/40"></div>
        
        
      </div>
    </section>
  );
}