import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const isHoveringRef = useRef(false);
  const isHiddenRef = useRef(false);

  useEffect(() => {
    const updateCursor = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      
      // Update CSS custom properties directly for instant response
      if (dotRef.current) {
        dotRef.current.style.setProperty('--x', `${x}px`);
        dotRef.current.style.setProperty('--y', `${y}px`);
      }
      
      if (ringRef.current) {
        ringRef.current.style.setProperty('--x', `${x}px`);
        ringRef.current.style.setProperty('--y', `${y}px`);
      }
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = target.tagName === 'BUTTON' || 
                          target.tagName === 'A' || 
                          target.closest('button') || 
                          target.closest('a') ||
                          target.tagName === 'INPUT' ||
                          target.tagName === 'TEXTAREA';
      
      isHoveringRef.current = isInteractive;
      
      if (ringRef.current) {
        ringRef.current.style.setProperty('--scale', isInteractive ? '1.5' : '1');
        ringRef.current.style.setProperty('--border-color', isInteractive ? '#007DB8' : '#C9A84C');
      }
    };

    const handleMouseEnter = () => {
      isHiddenRef.current = false;
      if (dotRef.current) dotRef.current.style.display = 'block';
      if (ringRef.current) ringRef.current.style.display = 'block';
    };

    const handleMouseLeave = () => {
      isHiddenRef.current = true;
      if (dotRef.current) dotRef.current.style.display = 'none';
      if (ringRef.current) ringRef.current.style.display = 'none';
    };

    // Add event listeners directly to window
    window.addEventListener('mousemove', updateCursor);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Clean up
    return () => {
      window.removeEventListener('mousemove', updateCursor);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor-dot"
        style={{
          '--x': '0px',
          '--y': '0px',
          transform: 'translate(calc(var(--x) - 50%), calc(var(--y) - 50%))',
          transition: 'none',
        }}
      />
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        style={{
          '--x': '0px',
          '--y': '0px',
          '--scale': '1',
          '--border-color': '#C9A84C',
          transform: 'translate(calc(var(--x) - 50%), calc(var(--y) - 50%)) scale(var(--scale))',
          borderColor: 'var(--border-color)',
          transition: 'transform 0.08s ease, border-color 0.15s ease',
        }}
      />
    </>
  );
};

export default CustomCursor;
