"use client";
import { useState } from "react";

// Thumbnail + play button until clicked, so YouTube's ~1 MB player only loads on demand.
// .yt-facade has the same box as `.video-container iframe` (.hx-video in HomeNew.css).
export default function YouTubeFacade({ embedUrl, title }) {
  const [playing, setPlaying] = useState(false);
  const id = embedUrl.split("/embed/")[1];
  if (playing)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  return (
    <button
      type="button"
      className="yt-facade"
      aria-label={`Phát video: ${title}`}
      onClick={() => setPlaying(true)}
      style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}
    >
      <span className="yt-facade-play" aria-hidden="true" />
    </button>
  );
}
