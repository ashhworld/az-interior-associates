import React from 'react';

interface AZLogoProps {
  className?: string;
  showTagline?: boolean;
  variant?: 'full' | 'compact' | 'monogram';
  bg?: string;
}

export const AZLogo: React.FC<AZLogoProps> = ({
  className = 'w-full h-auto',
  showTagline = true,
  variant = 'full',
  bg = 'bg-white'
}) => {
  return (
    <div className={`relative inline-flex items-center justify-center ${bg} p-1 ${className}`}>
      <svg
        viewBox="0 0 500 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-full max-h-full"
      >
        {/* Background Rect */}
        <rect width="500" height="500" fill="#FFFFFF" rx="16" />

        <g transform="translate(25, 20)">
          {/* TOP MONOGRAM SECTION: AZ & INTERIOR */}
          
          {/* 'A' - Left letter in Maroon */}
          <path
            d="M 120 280 L 175 100 L 195 100 L 225 280 L 190 280 L 180 220 L 138 220 L 128 280 Z M 145 190 L 173 190 L 159 130 Z"
            fill="#7D1217"
          />
          {/* Serif base left extension for A */}
          <path
            d="M 85 280 L 130 280 L 130 260 L 95 260 L 95 270 Z"
            fill="#7D1217"
          />

          {/* 'Z' - Main bold black letter */}
          <path
            d="M 180 90 L 325 90 L 325 125 L 235 245 L 330 245 L 330 280 L 180 280 L 180 245 L 270 125 L 180 125 Z"
            fill="#0A0A0A"
          />

          {/* Angled 'INTERIOR' maroon badge along Z diagonal */}
          <g transform="translate(215, 95) rotate(52)">
            <rect x="0" y="0" width="165" height="32" fill="#7D1217" rx="3" />
            <text
              x="82.5"
              y="21"
              fill="#FFFFFF"
              fontSize="18"
              fontWeight="900"
              fontFamily="Impact, Arial Black, sans-serif"
              textAnchor="middle"
              letterSpacing="2.5"
            >
              INTERIOR
            </text>
          </g>

          {/* '&' - Black Ampersand on right */}
          <text
            x="345"
            y="275"
            fill="#0A0A0A"
            fontSize="100"
            fontWeight="900"
            fontFamily="Georgia, serif"
          >
            &amp;
          </text>

          {/* 'ASSOCIATES' - Bold Black Text */}
          <text
            x="225"
            y="345"
            fill="#0A0A0A"
            fontSize="54"
            fontWeight="900"
            fontFamily="Impact, 'Arial Black', Trebuchet MS, sans-serif"
            textAnchor="middle"
            letterSpacing="3"
          >
            ASSOCIATES
          </text>

          {/* Maroon Accent Divider Line */}
          <rect x="40" y="360" width="370" height="12" fill="#7D1217" />

          {/* Black Banner with Tagline */}
          {showTagline && (
            <g transform="translate(40, 376)">
              <rect x="0" y="0" width="370" height="38" fill="#0A0A0A" rx="2" />
              <text
                x="185"
                y="25"
                fill="#FFFFFF"
                fontSize="15"
                fontWeight="900"
                fontFamily="Impact, 'Arial Black', sans-serif"
                textAnchor="middle"
                letterSpacing="1.2"
              >
                YOU THINK IMPOSSIBLE, WE MAKE POSSIBLE
              </text>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};
