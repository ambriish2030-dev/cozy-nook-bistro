
import React, { useEffect, useState } from 'react';

export const Preloader: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const startTime = Date.now();
    let hideTimer: ReturnType<typeof setTimeout>;
    let fallbackTimer: ReturnType<typeof setTimeout>;
    let exitTimer: ReturnType<typeof setTimeout>;

    const finishLoading = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 800 - elapsed);

      hideTimer = setTimeout(() => {
        setExiting(true);

        exitTimer = setTimeout(() => {
          setVisible(false);
        }, 650);
      }, remaining);
    };

    const handleLoad = () => {
      clearTimeout(fallbackTimer);
      finishLoading();
    };

    document.body.style.overflow = 'hidden';

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', handleLoad);
      fallbackTimer = setTimeout(finishLoading, 4500);
    }

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(hideTimer);
      clearTimeout(fallbackTimer);
      clearTimeout(exitTimer);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`preloader-screen ${exiting ? 'preloader-exit' : ''}`}
      role="status"
      aria-label="Loading Cozy Nook Bistro"
      aria-live="polite"
    >
      <div className="preloader-content">
        <span className="preloader-eyebrow">
          A PLACE TO SLOW DOWN
        </span>

        <h1 className="preloader-title">
          Cozy Nook
          <span>Bistro</span>
        </h1>

        <div className="preloader-divider">
          <span />
        </div>

        <span className="preloader-location">
          SHIMLA · HIMACHAL PRADESH
        </span>
      </div>
    </div>
  );
};
