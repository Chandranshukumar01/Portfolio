import React from 'react';
import { motion } from 'framer-motion';

/**
 * BentoGrid - A modular grid layout inspired by Japanese bento boxes
 * Supports various tile sizes for visual hierarchy
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - BentoTile children
 * @param {string} props.className - Additional CSS classes
 * @param {number} props.columns - Number of columns (default: 4)
 * @param {string} props.gap - Gap between tiles (default: '1.5rem')
 */
const BentoGrid = ({
  children,
  className = '',
  columns = 4,
  gap = '1.5rem',
  ...props
}) => {
  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: `repeat(${columns}, 1fr)`,
    gap,
  };

  return (
    <div
      className={`bento-grid ${className}`}
      style={gridStyle}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * BentoTile - Individual tile for the BentoGrid
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Tile content
 * @param {string} props.className - Additional CSS classes
 * @param {'large'|'wide'|'tall'|'standard'} props.size - Tile size variant
 * @param {string} props.background - Background color/gradient
 * @param {boolean} props.interactive - Enable hover effects
 */
export const BentoTile = ({
  children,
  className = '',
  size = 'standard',
  background = '',
  interactive = true,
  ...props
}) => {
  // Size mappings for grid span
  const sizeClasses = {
    large: 'col-span-2 row-span-2',      // 2x2
    wide: 'col-span-2 row-span-1',        // 2x1
    tall: 'col-span-1 row-span-2',        // 1x2
    standard: 'col-span-1 row-span-1',    // 1x1
  };

  // Responsive size overrides
  const responsiveClasses = {
    large: 'md:col-span-2 md:row-span-2',
    wide: 'md:col-span-2',
    tall: 'md:row-span-2',
    standard: '',
  };

  // Enhanced hover animation with spring physics and improved micro-interactions
  const hoverVariants = interactive ? {
    hover: {
      scale: 1.03,
      y: -6,
      boxShadow: "0 25px 50px rgba(0,0,0,0.15), 0 0 0 1px rgba(59, 130, 246, 0.1)",
      borderColor: "rgba(59, 130, 246, 0.3)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    },
    rest: {
      scale: 1,
      y: 0,
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      borderColor: undefined,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  } : {};

  return (
    <motion.div
      className={`
        bento-tile
        col-span-1 row-span-1
        ${sizeClasses[size]}
        ${responsiveClasses[size]}
        rounded-2xl
        bg-white dark:bg-slate-800
        border border-slate-200 dark:border-slate-700
        shadow-sm dark:shadow-none
        overflow-hidden
        transition-all duration-300 ease-out
        ${interactive ? 'cursor-pointer hover:border-blue-300 dark:hover:border-blue-600' : ''}
        ${className}
      `}
      style={{
        background: background || undefined,
        willChange: interactive ? 'transform, box-shadow' : undefined,
      }}
      variants={hoverVariants}
      initial="rest"
      whileHover={interactive ? "hover" : "rest"}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * BentoContent - Content wrapper with consistent padding
 */
export const BentoContent = ({
  children,
  className = '',
  padding = 'p-6',
  ...props
}) => {
  return (
    <div className={`bento-content h-full ${padding} ${className}`} {...props}>
      {children}
    </div>
  );
};

/**
 * Pre-built Bento Grid Layouts
 */

// 4-column asymmetric layout
export const BentoGridFour = ({ children, className = '', ...props }) => (
  <div
    className={`
      grid gap-6
      grid-cols-1 
      sm:grid-cols-2 
      lg:grid-cols-4
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

// 3-column layout for pathways/features
export const BentoGridThree = ({ children, className = '', ...props }) => (
  <div
    className={`
      grid gap-6
      grid-cols-1 
      md:grid-cols-3
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

// 2-column layout with optional large tile
export const BentoGridTwo = ({ children, className = '', ...props }) => (
  <div
    className={`
      grid gap-6
      grid-cols-1 
      md:grid-cols-2
      ${className}
    `}
    {...props}
  >
    {children}
  </div>
);

// CSS Module for advanced grid layouts
export const BentoGridStyles = `
/* Bento Grid Responsive Styles */
.bento-grid {
  container-type: inline-size;
}

/* Mobile: single column */
@container (max-width: 640px) {
  .bento-tile {
    grid-column: span 1 !important;
    grid-row: span 1 !important;
  }
}

/* Tablet: 2 columns */
@container (min-width: 641px) and (max-width: 1024px) {
  .bento-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .bento-tile[data-size="large"] {
    grid-column: span 2;
    grid-row: span 2;
  }
  
  .bento-tile[data-size="wide"] {
    grid-column: span 2;
  }
}

/* Desktop: full columns */
@container (min-width: 1025px) {
  .bento-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Hover animations */
.bento-tile {
  transform: translateZ(0);
  backface-visibility: hidden;
}

.bento-tile::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1) 0%,
    transparent 50%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
  z-index: 1;
}

.bento-tile:hover::before {
  opacity: 1;
}
`;

export default BentoGrid;
