import React, { useMemo } from 'react';

const AmbientStars = () => {
  // Generate 40 static randomized stars that don't shift on re-render
  const stars = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 1.5 + 0.5, // Tiny, 0.5px to 2px
      delay: Math.random() * 5, // Twinkle delay offset
      duration: Math.random() * 4 + 3, // Very slow twinkling 3-7s
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-screen">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full opacity-0"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `ambientTwinkle ${star.duration}s ease-in-out infinite`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      {/* Global inject the keyframe for this component */}
      <style>{`
        @keyframes ambientTwinkle {
          0%, 100% { opacity: 0.1; transform: scale(0.8); }
          50% { opacity: 0.6; transform: scale(1.2); box-shadow: 0 0 6px 1px rgba(255,255,255,0.4); }
        }
      `}</style>
    </div>
  );
};

export default AmbientStars;
