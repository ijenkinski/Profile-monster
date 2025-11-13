import React, { useState, useEffect, useRef } from 'react';

const PeekingCharacter: React.FC<{ className?: string }> = ({ className }) => {
  const [pupilOffset, setPupilOffset] = useState(0);
  const [rotation, setRotation] = useState(0);
  // Fix: Initialize useRef with null to satisfy the requirement of providing an initial value.
  const animationLoopRef = useRef<number | null>(null);
  const oneOffTimeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const animate = () => {
      const action = Math.random();

      if (action < 0.35) { // Look left/right
        const direction = Math.random() > 0.5 ? 2 : -2;
        setPupilOffset(direction);
        const timeoutId = window.setTimeout(() => setPupilOffset(0), 1000 + Math.random() * 500);
        oneOffTimeoutsRef.current.push(timeoutId);
      } else if (action < 0.5) { // Wiggle
        const direction = Math.random() > 0.5 ? 5 : -5;
        setRotation(direction);
        const timeoutId = window.setTimeout(() => setRotation(0), 500);
        oneOffTimeoutsRef.current.push(timeoutId);
      }

      const nextDelay = 2500 + Math.random() * 3000;
      animationLoopRef.current = window.setTimeout(animate, nextDelay);
    };

    const initialDelay = Math.random() * 3000;
    const startTimeout = window.setTimeout(animate, initialDelay);
    oneOffTimeoutsRef.current.push(startTimeout);

    return () => {
      if (animationLoopRef.current) {
        clearTimeout(animationLoopRef.current);
      }
      oneOffTimeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <svg
      viewBox="0 0 80 40"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }}
    >
      <g>
        <path d="M 0,40 C 0,15 80,15 80,40 Z" />
        <path d="M 10,18 C 10,8 20,8 20,18 Z" />
        <path d="M 60,18 C 60,8 70,8 70,18 Z" />
        <circle cx="30" cy="25" r="5" fill="white" />
        <circle cx="50" cy="25" r="5" fill="white" />
        <circle
          cx={32 + pupilOffset}
          cy="25"
          r="2"
          fill="black"
          style={{ transition: 'cx 0.2s ease-in-out' }}
        />
        <circle
          cx={52 + pupilOffset}
          cy="25"
          r="2"
          fill="black"
          style={{ transition: 'cx 0.2s ease-in-out' }}
        />
      </g>
    </svg>
  );
};

export default PeekingCharacter;