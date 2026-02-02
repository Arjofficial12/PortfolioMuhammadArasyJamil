import React, { useEffect, useRef } from 'react';

// Candle data structure
interface Candle {
  open: number;
  close: number;
  high: number;
  low: number;
  x: number;
}

const FinancialChartBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.parentElement?.offsetWidth || window.innerWidth;
    let height = canvas.height = canvas.parentElement?.offsetHeight || window.innerHeight;

    // Configuration
    const candleWidth = 6;
    const candleSpacing = 10;
    const maxCandles = Math.ceil(width / candleSpacing) + 2;
    const candles: Candle[] = [];
    
    // Initial Price
    let lastClose = height / 2;

    // Function to generate a new candle based on previous
    const generateCandle = (prevClose: number, xPos: number): Candle => {
        const volatility = 15;
        const trend = (Math.random() - 0.5) * 2; // Slight random trend
        
        const open = prevClose;
        const change = (Math.random() - 0.5 + trend * 0.1) * volatility;
        const close = open + change;
        
        // Wicks
        const high = Math.max(open, close) + Math.random() * volatility * 0.5;
        const low = Math.min(open, close) - Math.random() * volatility * 0.5;
        
        return {
            open,
            close,
            high,
            low,
            x: xPos
        };
    };

    // Initialize historical data
    for (let i = 0; i < maxCandles; i++) {
        const x = i * candleSpacing;
        const newCandle = generateCandle(lastClose, x);
        
        // Keep within bounds roughly
        if (newCandle.close < height * 0.2) newCandle.close += 20;
        if (newCandle.close > height * 0.8) newCandle.close -= 20;

        candles.push(newCandle);
        lastClose = newCandle.close;
    }

    let offset = 0;
    const speed = 0.5; // Scroll speed

    const draw = () => {
        // Fade background slightly instead of clearRect for trailing effect (optional, but clean looks better here)
        ctx.clearRect(0, 0, width, height);

        // --- 1. Draw Grid ---
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = 1;
        
        // Horizontal lines (Price levels)
        for(let y = 0; y < height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        // Vertical lines (Time)
        for(let x = 0; x < width; x += 100) {
            ctx.beginPath();
            ctx.moveTo(x - (offset % 100), 0);
            ctx.lineTo(x - (offset % 100), height);
            ctx.stroke();
        }

        // --- 2. Update Animation ---
        offset += speed;
        
        // If first candle moves off screen, remove it and add new one
        if (candles[0].x - offset < -candleSpacing) {
            candles.shift(); // Remove first
            // Adjust all x's relative to shift or just add new one at end
            const lastCandle = candles[candles.length - 1];
            
            // Re-normalize positions? No, just track virtual X.
            // Simpler: Just shift x values of all candles? 
            // Better: Keep candles static in array, update a "viewOffset".
            // Implementation here: Infinite scroll logic.
            
            const newX = lastCandle.x + candleSpacing;
            const newCandle = generateCandle(lastCandle.close, newX);
            candles.push(newCandle);
        }

        // --- 3. Draw Candles ---
        candles.forEach(candle => {
            const renderX = candle.x - offset;
            
            // Skip if off screen
            if (renderX < -candleSpacing || renderX > width) return;

            const isUp = candle.close < candle.open; // Canvas Y is inverted (0 is top)
            // Green for Up (Price increased, so Close Y < Open Y), Red for Down
            const color = isUp ? '#10B981' : '#EF4444'; 
            const shadowColor = isUp ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)';

            ctx.fillStyle = color;
            ctx.strokeStyle = color;
            ctx.shadowColor = shadowColor;
            ctx.shadowBlur = 10;

            // Draw Wick
            ctx.beginPath();
            ctx.lineWidth = 1;
            ctx.moveTo(renderX + candleWidth/2, candle.high);
            ctx.lineTo(renderX + candleWidth/2, candle.low);
            ctx.stroke();

            // Draw Body
            const bodyTop = Math.min(candle.open, candle.close);
            const bodyHeight = Math.abs(candle.close - candle.open);
            // Ensure at least 1px height
            const h = Math.max(1, bodyHeight);
            
            ctx.fillRect(renderX, bodyTop, candleWidth, h);
            
            ctx.shadowBlur = 0; // Reset for next elements
        });

        // --- 4. Draw Current Price Line ---
        const lastCandle = candles[candles.length - 1];
        const currentY = lastCandle.close;
        
        ctx.beginPath();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 1;
        ctx.moveTo(0, currentY);
        ctx.lineTo(width, currentY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Price Label
        ctx.fillStyle = '#1e293b'; // Slate 800
        ctx.fillRect(width - 60, currentY - 10, 60, 20);
        ctx.fillStyle = '#fff';
        ctx.font = '10px monospace';
        ctx.fillText(currentY.toFixed(2), width - 50, currentY + 4);

        requestAnimationFrame(draw);
    };

    const animId = requestAnimationFrame(draw);

    const handleResize = () => {
        if (!canvas.parentElement) return;
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full opacity-80" />; // Increased opacity for clarity
};

export default FinancialChartBackground;