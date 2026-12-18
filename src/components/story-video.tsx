"use client";

import { useEffect, useRef, useState } from "react";

export function StoryVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !window.IntersectionObserver) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let manuallyPaused = false;
    let disposed = false;
    let restoreSound = true;

    async function updatePlayback() {
      if (!video) return;
      if (document.hidden) {
        video.pause();
        return;
      }
      if (!inView) {
        video.muted = true;
        return;
      }
      if (reducedMotion.matches || manuallyPaused || video.ended) return;
      video.muted = !restoreSound;
      if (!video.paused) return;
      try {
        await video.play();
      } catch {
        if (disposed || !inView || document.hidden) return;
        // A browser may reject sound, but still allow the video to start muted.
        video.muted = true;
        restoreSound = false;
        try {
          await video.play();
        } catch {
          // Retain the play button if the browser blocks all autoplay.
        }
      }
      if (disposed || document.hidden) video.pause();
      else if (!inView) video.muted = true;
    }

    function onPause() {
      if (in¶»§q«^