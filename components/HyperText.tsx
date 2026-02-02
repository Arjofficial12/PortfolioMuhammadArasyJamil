import React, { useEffect, useRef, useState } from "react";

interface HyperTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  triggerOnHover?: boolean;
}

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;':\",./<>?";

const HyperText: React.FC<HyperTextProps> = ({ 
  text, 
  className = "", 
  duration = 800,
  delay = 0,
  triggerOnHover = true
}) => {
  const [displayText, setDisplayText] = useState(text.split(""));
  const [isAnimating, setIsAnimating] = useState(false);
  const iteration = useRef(0);

  const startAnimation = () => {
    setIsAnimating(true);
    iteration.current = 0;
    
    let interval: any;

    interval = setInterval(() => {
        setDisplayText((prev) => 
        text.split("").map((letter, index) => {
            if (index < iteration.current) {
            return text[index];
            }
            return alphabets[Math.floor(Math.random() * alphabets.length)];
        })
        );

        if (iteration.current >= text.length) {
        clearInterval(interval);
        setIsAnimating(false);
        }

        iteration.current += 1 / 2; // Controls speed of decoding
    }, 30);

    return () => clearInterval(interval);
  };

  useEffect(() => {
    if (!triggerOnHover) {
        const timeout = setTimeout(startAnimation, delay);
        return () => clearTimeout(timeout);
    }
  }, [text, duration, delay, triggerOnHover]);

  return (
    <span 
        className={`font-mono inline-block ${className}`}
        onMouseEnter={triggerOnHover ? startAnimation : undefined}
    >
      {displayText.join("")}
    </span>
  );
};

export default HyperText;