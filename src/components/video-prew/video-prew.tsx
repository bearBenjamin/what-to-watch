import { useState, useRef, useEffect } from 'react';

type VideoPrewProps = {
  src: string;
  poster: string;
  isPlaying: boolean;
  muted: boolean;
}

export function VideoPrew({ src, poster, isPlaying, muted = true }:VideoPrewProps): JSX.Element {
  const [isLoading, setIsLoading] = useState(true);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  // eslint-disable-next-line no-console
  console.log('isLoading: ', isLoading);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (!videoElement) {
      return;
    }

    const handleDataLoaded = () => {
      setIsLoading(false);
    };

    videoElement.addEventListener('loadeddata', handleDataLoaded);

    if (isPlaying) {
      videoElement.play();
      return;
    }

    videoElement.load();

    return () => {
      videoElement.removeEventListener('loadeddata', handleDataLoaded);
    };
  }, [isPlaying]);

  return (
    <video width={280} height={175} src={src} poster={poster} ref={videoRef} muted={muted}></video>
  );
}
