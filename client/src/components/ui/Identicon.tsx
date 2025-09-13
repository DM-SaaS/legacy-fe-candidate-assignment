import React from 'react';

// Simple deterministic SVG identicon based on address hash
function hashToInts(str: string, count = 6) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  const arr: number[] = [];
  for (let i = 0; i < count; i++) {
    h = (h * 1664525 + 1013904223) >>> 0;
    arr.push(h);
  }
  return arr;
}

const Identicon: React.FC<{ address: string; size?: number; className?: string }> = ({
  address,
  size = 28,
  className,
}) => {
  const ints = hashToInts(address, 10);
  const hue = ints[0] % 360;
  const bg = `hsl(${(hue + 300) % 360} 65% 14%)`;
  const stroke = `hsl(${hue} 85% 60%)`;
  const cells: JSX.Element[] = [];
  const grid = 5;
  const cell = size / grid;
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < Math.ceil(grid / 2); x++) {
      const v = ints[(x + y * grid) % ints.length] % 2 === 0;
      if (v) {
        const rx = x * cell;
        const ry = y * cell;
        cells.push(
          <rect
            key={`l-${x}-${y}`}
            x={rx}
            y={ry}
            width={cell}
            height={cell}
            fill={stroke}
            rx={1}
          />,
        );
        const mx = (grid - 1 - x) * cell;
        if (mx !== rx)
          cells.push(
            <rect
              key={`r-${x}-${y}`}
              x={mx}
              y={ry}
              width={cell}
              height={cell}
              fill={stroke}
              rx={1}
            />,
          );
      }
    }
  }
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        background: bg,
        borderRadius: '8px',
        boxShadow: '0 0 0 1px hsl(var(--ring)/0.2)',
      }}
    >
      <svg width={size} height={size} shapeRendering="crispEdges">
        {cells}
      </svg>
    </div>
  );
};

export default Identicon;
