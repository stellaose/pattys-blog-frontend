/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export const RouteProgress = () => {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  // one run per route change: grow to 90%, jump to 100%, then hide and stop.
  // Every timer is cleared, so the bar stops re-rendering once it's hidden
  useEffect(() => {
    let value = 20;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;

    setVisible(true);
    setProgress(value);

    const interval = setInterval(() => {
      value = Math.min(value + Math.random() * 10, 90);

      if (value < 90) {
        setProgress(value);
        return;
      }

      clearInterval(interval);
      setProgress(100);
      hideTimeout = setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 300);
    }, 200);

    return () => {
      clearInterval(interval);
      clearTimeout(hideTimeout);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 z-[9999] h-[4px] w-full bg-transparent">
      <div
        className="h-full bg-yellow transition-all duration-300 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
