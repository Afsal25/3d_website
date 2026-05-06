import React, { useEffect, useRef } from 'react';

const PhoneAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();

    const frameCount = 240;
    const currentFrame = index => (
      `/ezgif-46b80585dff96c7f-jpg/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
    );

    const images = [];
    const phone = { frame: 0 };

    // Preload images
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    const render = () => {
      if (images[phone.frame] && images[phone.frame].complete) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        
        const img = images[phone.frame];
        // scale to cover the screen
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;
        
        context.drawImage(img, x, y, img.width * scale, img.height * scale);
      }
    };

    images[0].onload = render;

    const handleScroll = () => {
      const html = document.documentElement;
      // Scroll fraction across the whole page
      const scrollFraction = window.scrollY / (html.scrollHeight - window.innerHeight);
      
      const frameIndex = Math.min(
        frameCount - 1,
        Math.max(0, Math.floor(scrollFraction * frameCount))
      );
      
      requestAnimationFrame(() => {
        phone.frame = frameIndex;
        render();
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', () => {
      updateCanvasSize();
      render();
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -5 }}>
      <canvas ref={canvasRef} />
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
    </div>
  );
};

export default PhoneAnimation;
