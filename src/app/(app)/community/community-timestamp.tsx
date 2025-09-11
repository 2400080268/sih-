
'use client';

import { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';

export function CommunityTimestamp({ timestamp }: { timestamp: string }) {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    // This code runs only on the client, after the initial render.
    setTimeAgo(formatDistanceToNow(new Date(timestamp), { addSuffix: true }));
  }, [timestamp]);

  if (!timeAgo) {
    // Render nothing on the server and during the initial client render
    return null;
  }

  return (
    <span className="text-xs text-muted-foreground/80">
      &bull; {timeAgo}
    </span>
  );
}
