export default function Sponsors() {
  const logos = [
    "/assets/logo1.png",
    "/assets/logo2.png",
    "/assets/logo3.jpg",
    "/assets/logo4.jpg",
    "/assets/logo.png",
  ];

  return (
    <section className="bg-white py-6 sm:py-10 lg:py-12 overflow-hidden pb-14 mb-5">
      <div className="relative w-full">
        {/* Marquee Container */}
        <div className="relative flex overflow-x-hidden">
          {/* First Marquee Loop */}
          <div className="flex animate-marquee whitespace-nowrap py-3 sm:py-4">
            {[...logos, ...logos].map((logo, index) => (
              <div 
                key={`first-${index}`} 
                className="inline-flex items-center px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12"
              >
                <img
                  src={logo}
                  alt={`Sponsor ${index % logos.length + 1}`}
                  className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[140px] xl:max-w-[160px] object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>

          {/* Second Marquee Loop (for seamless animation) */}
          <div 
            className="flex absolute top-0 animate-marquee2 whitespace-nowrap py-3 sm:py-4" 
            aria-hidden="true"
          >
            {[...logos, ...logos].map((logo, index) => (
              <div 
                key={`second-${index}`} 
                className="inline-flex items-center px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12"
              >
                <img
                  src={logo}
                  alt={`Sponsor duplicate ${index % logos.length + 1}`}
                  className="h-8 sm:h-10 md:h-12 lg:h-14 w-auto max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[140px] xl:max-w-[160px] object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Animation Keyframes (add to your global CSS) */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee2 {
          animation: marquee2 30s linear infinite;
        }
        @media (max-width: 640px) {
          .animate-marquee, .animate-marquee2 {
            animation-duration: 20s;
          }
        }
      `}</style>
    </section>
  );
}