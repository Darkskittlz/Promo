import { useMemo } from "react";

export default function ProfileStarfield({
   id = "cosmate-demo-stars",
   accentColor = "#e879f9",
}) {
   const stars = useMemo(
      () =>
         Array.from({ length: 48 }, (_, i) => {
            const left = ((i * 37 + 13) % 97) + 1;
            const top = ((i * 53 + 29) % 94) + 2;
            const size = i % 6 === 0 ? 3 : i % 2 === 0 ? 2 : 1.5;
            const delay = `${((i * 19) % 10) * 0.25}s`;
            const duration = `${2.2 + (i % 5) * 0.6}s`;
            const tinted = i % 5 === 0;

            return {
               id: i,
               left: `${left}%`,
               top: `${top}%`,
               size,
               delay,
               duration,
               tinted,
            };
         }),
      [],
   );

   return (
      <div
         id={id}
         aria-hidden="true"
         className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#040406]"
      >
         <style>{`
            @keyframes cosmateStarTwinkle {
               0%, 100% { opacity: 0.2; transform: scale(0.8); }
               50% { opacity: 1; transform: scale(1.25); }
            }
         `}</style>

         {stars.map((star) => (
            <span
               key={star.id}
               className="absolute rounded-full"
               style={{
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: star.tinted ? accentColor : "#ffffff",
                  boxShadow: star.tinted
                     ? `0 0 6px ${accentColor}`
                     : "0 0 4px rgba(255, 255, 255, 0.8)",
                  animation: `cosmateStarTwinkle ${star.duration} ease-in-out ${star.delay} infinite`,
               }}
            />
         ))}
      </div>
   );
}
