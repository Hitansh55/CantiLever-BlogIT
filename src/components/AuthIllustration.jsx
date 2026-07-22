import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AuthIllustration() {
  // Use springs for smooth buttery tracking
  const mouseX = useSpring(0, { stiffness: 60, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates from -1 (top/left) to 1 (bottom/right)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      
      // We amplify the normalized values to create the movement radius
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Derived transforms for different depths/layers
  const headMoveX = useTransform(mouseX, [-1, 1], [-12, 12]);
  const headMoveY = useTransform(mouseY, [-1, 1], [-6, 6]);
  
  const eyeMoveX = useTransform(mouseX, [-1, 1], [-4, 4]);
  const eyeMoveY = useTransform(mouseY, [-1, 1], [-3, 3]);

  const hairMoveX = useTransform(mouseX, [-1, 1], [-2, 2]);

  return (
    <div className="w-full h-full flex items-center justify-center p-8 bg-[#FDFDFD]">
      <svg 
        width="600" 
        height="500" 
        viewBox="0 0 600 500" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="w-full h-auto max-w-xl drop-shadow-xl"
      >
        {/* Background Decorative Elements */}
        <circle cx="150" cy="200" r="140" fill="#FBC38D" opacity="0.15" />
        <rect x="350" y="80" width="180" height="260" rx="30" fill="#F3F4F6" opacity="0.6" />
        
        {/* Dotted pattern block */}
        <g opacity="0.4">
          <circle cx="400" cy="120" r="4" fill="#333" />
          <circle cx="430" cy="120" r="4" fill="#333" />
          <circle cx="460" cy="120" r="4" fill="#333" />
          <circle cx="490" cy="120" r="4" fill="#333" />
          <circle cx="400" cy="150" r="4" fill="#333" />
          <circle cx="430" cy="150" r="4" fill="#333" />
          <circle cx="460" cy="150" r="4" fill="#333" />
          <circle cx="490" cy="150" r="4" fill="#333" />
          <circle cx="400" cy="180" r="4" fill="#333" />
          <circle cx="430" cy="180" r="4" fill="#333" />
          <circle cx="460" cy="180" r="4" fill="#333" />
          <circle cx="490" cy="180" r="4" fill="#333" />
        </g>

        {/* Abstract Squiggles */}
        <path d="M 80 100 Q 110 70 140 100 T 200 100" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8"/>
        <path d="M 450 350 Q 480 380 510 350 T 570 350" stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8"/>

        {/* Floating elements */}
        <circle cx="480" cy="80" r="6" stroke="#333" strokeWidth="2" fill="none" />
        <circle cx="100" cy="300" r="10" stroke="#333" strokeWidth="3" fill="none" />

        {/* Desk and Ground */}
        <line x1="50" y1="420" x2="550" y2="420" stroke="#333" strokeWidth="2" />
        <rect x="120" y="280" width="360" height="12" fill="#333" rx="6" />
        
        {/* Table Legs */}
        <line x1="160" y1="292" x2="140" y2="420" stroke="#333" strokeWidth="8" strokeLinecap="round" />
        <line x1="440" y1="292" x2="460" y2="420" stroke="#333" strokeWidth="8" strokeLinecap="round" />

        {/* Plant on Desk */}
        <path d="M 400 280 Q 420 220 440 280" fill="#A7F3D0" stroke="#333" strokeWidth="4" strokeLinejoin="round" />
        <path d="M 420 280 Q 430 240 460 260" fill="#A7F3D0" stroke="#333" strokeWidth="4" strokeLinejoin="round" />
        <rect x="410" y="270" width="30" height="20" fill="#FBC38D" stroke="#333" strokeWidth="4" />


        {/* LEFT PERSON (Sitting) */}
        {/* Stool */}
        <rect x="140" y="340" width="60" height="80" fill="white" stroke="#333" strokeWidth="4" />
        
        {/* Body (Legs and Torso) */}
        <path d="M 210 370 L 170 370 L 170 420" fill="none" stroke="#333" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 190 350 L 160 350 L 160 420" fill="none" stroke="#333" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 170 360 C 170 280, 230 250, 240 280" fill="#FBC38D" stroke="#333" strokeWidth="4" />
        
        {/* Laptop */}
        <polygon points="210,280 270,280 250,240 190,240" fill="#E5E7EB" stroke="#333" strokeWidth="4" strokeLinejoin="round" />
        <line x1="210" y1="280" x2="270" y2="280" stroke="#333" strokeWidth="8" strokeLinecap="round" />


        {/* RIGHT PERSON (Standing) */}
        {/* Legs */}
        <path d="M 330 320 L 330 420" fill="none" stroke="#333" strokeWidth="20" strokeLinecap="round" />
        <path d="M 360 320 L 370 420" fill="none" stroke="#333" strokeWidth="20" strokeLinecap="round" />
        {/* Torso */}
        <path d="M 310 280 C 310 200, 380 200, 380 280 Z" fill="#333" />
        <path d="M 310 250 L 260 270" stroke="#333" strokeWidth="16" strokeLinecap="round" />
        
        {/* Coffee Cup */}
        <rect x="270" y="250" width="16" height="24" fill="white" stroke="#333" strokeWidth="4" />
        <rect x="268" y="246" width="20" height="4" fill="#333" />


        {/* --- ANIMATED HEADS --- */}

        {/* Left Person Head */}
        <motion.g style={{ x: headMoveX, y: headMoveY }}>
          {/* Hair back */}
          <motion.path d="M 170 240 C 170 170, 250 170, 250 240 Z" fill="#333" style={{ x: hairMoveX }} />
          {/* Face */}
          <circle cx="210" cy="210" r="30" fill="#FFF" stroke="#333" strokeWidth="4" />
          
          {/* Eyes tracking cursor more intensely */}
          <motion.g style={{ x: eyeMoveX, y: eyeMoveY }}>
            <circle cx="220" cy="205" r="4" fill="#333" />
            <circle cx="200" cy="205" r="4" fill="#333" />
            {/* Blushing cheeks */}
            <circle cx="232" cy="215" r="6" fill="#FBC38D" opacity="0.5" />
            <circle cx="188" cy="215" r="6" fill="#FBC38D" opacity="0.5" />
            {/* Smile */}
            <path d="M 205 220 Q 210 225 215 220" stroke="#333" strokeWidth="3" strokeLinecap="round" fill="none" />
          </motion.g>

          {/* Hair front/bangs */}
          <motion.path d="M 180 200 C 190 180, 230 180, 240 200" stroke="#333" strokeWidth="12" strokeLinecap="round" fill="none" style={{ x: hairMoveX }} />
        </motion.g>


        {/* Right Person Head */}
        <motion.g style={{ x: headMoveX, y: headMoveY }}>
          <circle cx="345" cy="180" r="28" fill="#FFF" stroke="#333" strokeWidth="4" />
          
          <motion.g style={{ x: eyeMoveX, y: eyeMoveY }}>
            {/* Glasses */}
            <circle cx="335" cy="175" r="10" fill="none" stroke="#333" strokeWidth="3" />
            <circle cx="360" cy="175" r="10" fill="none" stroke="#333" strokeWidth="3" />
            <line x1="345" y1="175" x2="350" y2="175" stroke="#333" strokeWidth="3" />
            
            {/* Pupils */}
            <circle cx="335" cy="175" r="3" fill="#333" />
            <circle cx="360" cy="175" r="3" fill="#333" />

            {/* Expression */}
            <path d="M 342 195 L 352 195" stroke="#333" strokeWidth="3" strokeLinecap="round" />
          </motion.g>

          {/* Hair */}
          <motion.path d="M 315 180 C 315 130, 375 130, 375 180" stroke="#333" strokeWidth="16" strokeLinecap="round" fill="none" style={{ x: hairMoveX }} />
          <motion.path d="M 330 150 L 340 140" stroke="#333" strokeWidth="6" strokeLinecap="round" style={{ x: hairMoveX }} />
        </motion.g>

      </svg>
    </div>
  );
}
