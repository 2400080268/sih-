
'use client';

import Spline from '@splinetool/react-spline';
import { Application } from '@splinetool/runtime';
import { cn } from '@/lib/utils';
import { useState } from 'react';

export function SplineLogo({ className }: { className?: string }) {
    const [isLoading, setIsLoading] = useState(true);

    function onLoad(spline: Application) {
        setIsLoading(false);
    }

  return (
    <div className={cn("absolute inset-0", className)}>
        {isLoading && (
             <div className="absolute inset-0 flex items-center justify-center bg-background">
                <div className="h-16 w-16 animate-pulse rounded-full bg-muted"></div>
            </div>
        )}
        <Spline
            className="h-full w-full"
            scene="https://prod.spline.design/hMW9FBc71IGwe90n/scene.splinecode"
            onLoad={onLoad}
        />
    </div>
  );
}
