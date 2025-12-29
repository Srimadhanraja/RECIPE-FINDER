import React from 'react';

function extractYouTubeId(url: string): string | null {
  // Supports various YouTube URL formats
  const regexList = [
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/, // id capture
  ];
  for (const re of regexList) {
    const m = url.match(re);
    if (m && m[1]) return m[1];
  }
  return null;
}

export default function ResponsiveYouTube({ url, title = 'YouTube video' }: { url: string; title?: string }) {
  const id = extractYouTubeId(url);
  if (!id) return null;
  const embed = `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&playsinline=1`;

  return (
    <div className="w-full">
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        <iframe
          className="absolute top-0 left-0 w-full h-full rounded-xl shadow"
          src={embed}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    </div>
  );
}
