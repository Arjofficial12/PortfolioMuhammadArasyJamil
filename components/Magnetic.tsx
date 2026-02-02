import React, { useRef, useState } from 'react';

interface MagneticProps {
  children: React.ReactElement<any>;
  strength?: number; // How far it moves (default: 0.5)
  radius?: number;   // Distance to trigger (default: 100)
}

const Magnetic: React.FC<MagneticProps> = ({ children, strength = 0.5, radius = 100 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current?.getBoundingClientRect() || { height: 0, width: 0, left: 0, top: 0 };
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < radius) {
        // Apply magnetic pull
        setPosition({ x: distanceX * strength, y: distanceY * strength });
    } else {
        setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate(${x}px, ${y}px)`,
        transition: 'transform 0.2s cubic-bezier(0.33, 1, 0.68, 1)', // Smooth physics spring
        display: 'inline-block',
        touchAction: 'none'
      }}
    >
      {React.cloneElement(children, {
        style: {
           ...children.props.style,
        }
      })}
    </div>
  );
};

export default Magnetic;