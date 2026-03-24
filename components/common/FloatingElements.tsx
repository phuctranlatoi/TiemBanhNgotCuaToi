'use client';

export function FloatingElements() {
  const elements = [
    { emoji: '🧁', size: 'text-6xl', delay: '0s', duration: '8s', left: '10%', top: '20%' },
    { emoji: '🍰', size: 'text-5xl', delay: '1s', duration: '10s', left: '80%', top: '30%' },
    { emoji: '🥐', size: 'text-4xl', delay: '2s', duration: '12s', left: '15%', top: '70%' },
    { emoji: '🎂', size: 'text-5xl', delay: '0.5s', duration: '9s', left: '85%', top: '60%' },
    { emoji: '🍪', size: 'text-4xl', delay: '1.5s', duration: '11s', left: '50%', top: '80%' },
    { emoji: '🥖', size: 'text-5xl', delay: '2.5s', duration: '10s', left: '70%', top: '15%' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((element, index) => (
        <div
          key={index}
          className={`absolute ${element.size} opacity-10`}
          style={{
            left: element.left,
            top: element.top,
            animation: `float ${element.duration} ease-in-out infinite`,
            animationDelay: element.delay,
          }}
        >
          {element.emoji}
        </div>
      ))}
    </div>
  );
}
