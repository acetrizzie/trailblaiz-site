"use client";

import { useState } from "react";

import type { BlogVideo } from "@/lib/blog";

export function SocialVideoBlock({ video }: { video: BlogVideo }) {
  const [playing, setPlaying] = useState(false);
  const youtubeId = video.youtubeId?.trim();
  const src = video.src?.trim();

  if (!src && !youtubeId) return null;

  return (
    <figure className="my-10 overflow-hidden rounded-tb-card border border-border bg-surface shadow-tb-card">
      <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] bg-black sm:max-w-[360px]">
        {src ? (
          <video
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            className="h-full w-full object-cover"
          >
            <source src={src} type="video/mp4" />
          </video>
        ) : playing && youtubeId ? (
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1`}
            title={video.caption || "Trailblaiz video"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative h-full w-full"
            aria-label="Play video"
          >
            {video.poster ? (
              // Poster is a local or https image. No YouTube script loads until play.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={video.poster}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="absolute inset-0 bg-black" />
            )}
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-tb-pill border border-border-strong bg-black/60 px-4 py-2 text-sm font-semibold text-primary">
                Play
              </span>
            </span>
          </button>
        )}
      </div>
      {video.caption ? (
        <figcaption className="px-4 py-3 text-sm leading-relaxed text-secondary sm:px-5">
          {video.caption}
        </figcaption>
      ) : null}
      {video.transcript ? (
        <details className="border-t border-border px-4 py-3 sm:px-5">
          <summary className="cursor-pointer text-sm font-semibold text-primary">
            Read the transcript
          </summary>
          <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-secondary">
            {video.transcript}
          </p>
        </details>
      ) : null}
    </figure>
  );
}
