import React from 'react';
import { getGrade } from '../utils/carbon.js';

/**
 * The signature "breath" orb — pulses slowly like respiration,
 * grows and shifts colour as footprint increases.
 */
export function BreathOrb({ tonnes }) {
  const grade = getGrade(tonnes);

  // Size: 130px at 0t, grows to 240px at 12t
  const rawSize = 130 + (tonnes / 12) * 110;
  const size = Math.min(Math.max(rawSize, 130), 240);

  return (
    <div
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}
      role="img"
      aria-label={`Your carbon footprint is ${tonnes.toFixed(1)} tonnes CO₂e per year — ${grade.label}`}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: `radial-gradient(circle at 38% 38%, ${grade.color}cc, ${grade.color}33)`,
          boxShadow: `0 0 ${size * 0.35}px ${grade.color}44, 0 0 ${size * 0.12}px ${grade.color}88`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          animation: 'breathe 4s ease-in-out infinite',
          transition: 'width 0.6s cubic-bezier(.34,1.56,.64,1), height 0.6s cubic-bezier(.34,1.56,.64,1), background 0.6s ease, box-shadow 0.6s ease',
          willChange: 'transform',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: size * 0.27,
            color: 'var(--chalk)',
            lineHeight: 1,
            transition: 'font-size 0.3s ease',
          }}
          aria-hidden="true"
        >
          {tonnes.toFixed(1)}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: size * 0.09,
            color: 'rgba(212,236,200,0.7)',
            marginTop: 2,
          }}
          aria-hidden="true"
        >
          t CO₂e / yr
        </span>
      </div>

      {/* Grade label */}
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 600,
          fontSize: 12,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: grade.color,
          transition: 'color 0.4s ease',
        }}
      >
        {grade.label}
      </span>
    </div>
  );
}
