import { useState, useEffect } from 'react';
import eventBg from '../assets/event.png';

export default function Events() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Set the initial countdown time (3 days, 17 hours, 10 minutes)
    const initialDays = 3;
    const initialHours = 17;
    const initialMinutes = 10;
    
    // Calculate total milliseconds for the countdown
    const totalMilliseconds = 
      (initialDays * 24 * 60 * 60 * 1000) + 
      (initialHours * 60 * 60 * 1000) + 
      (initialMinutes * 60 * 1000);
    
    const endTime = new Date().getTime() + totalMilliseconds;

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        });
        return;
      }

      // Calculate time units
      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="events" className="pb-14 mb-5">
      <div 
        className="inset-0 h-[60vh] sm:h-[70vh] bg-cover bg-center bg-opacity-60 flex flex-col justify-center items-center text-white text-center p-4 sm:p-6"
        style={{ 
          backgroundImage: `url(${eventBg})`, 
          backgroundColor: "rgba(0,0,0,0.5)",
          backgroundBlendMode: "darken" 
        }}
      >
        {/* Glassy container - responsive sizing */}
        <div className="w-full max-w-4xl p-4 sm:p-6 md:p-8 rounded-xl backdrop-blur-md" style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
        }}>
          {/* Main Heading - responsive text sizing */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 uppercase tracking-wider" style={{
            textShadow: '0 2px 4px rgba(0,0,0,0.5)',
            letterSpacing: '0.1em sm:0.2em',
            color: '#FFD700'
          }}>
            NEXT EVENT
          </h2>

          {/* Subheading - responsive sizing */}
          <h3 className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 md:mb-8 uppercase tracking-widest" style={{
            color: '#FFFFFF',
            letterSpacing: '0.2em sm:0.3em',
            textShadow: '0 1px 2px rgba(0,0,0,0.5)'
          }}>
            25th HEATING
          </h3>
          
          {/* Countdown Timer - responsive layout */}
          <div className="flex justify-center items-center gap-1 sm:gap-2">
            {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
              <div key={unit} className="flex items-center">
                <div className="text-center mx-1">
                  <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold px-2 sm:px-3 md:px-4 py-1 sm:py-2 rounded" style={{
                    background: 'rgba(0,0,0,0.4)',
                    color: '#FFFFFF',
                    minWidth: '60px sm:70px md:80px',
                    textShadow: '0 0 10px rgba(255,255,255,0.5)'
                  }}>
                    {timeLeft[unit]}
                  </div>
                  <div className="text-xs sm:text-sm mt-1 sm:mt-2 uppercase tracking-wider">
                    {unit}
                  </div>
                </div>
                {unit !== 'seconds' && (
                  <div className="text-2xl sm:text-3xl md:text-4xl" style={{ color: '#FFD700' }}>:</div>
                )}
              </div>
            ))}
          </div>

          {/* Description - responsive text */}
          <div className="mt-4 sm:mt-6 md:mt-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg px-2 sm:px-4">
            <p>Keep an eye on our next events. Dance, mingle, and create memories that sparkle long after the masks come off.</p>
          </div>
        </div>
      </div>
    </section>
  );
}