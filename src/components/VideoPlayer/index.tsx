import React, { useRef, useState } from "react";
import ReactPlayer from "react-player";

import "./video-player.scss";

interface VideoPlayerProps {
  url: string;
  poster: string;
}

const VideoPlayer = ({ url, poster }: VideoPlayerProps) => {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<ReactPlayer>(null);

  const handleVideoClick = () => {
    setPlaying(!playing);
  };

  return (
    <div className="video-player-container" onClick={handleVideoClick}>
      <ReactPlayer
        url={url}
        ref={playerRef}
        playing={playing}
        light={
          <img
            src={poster}
            alt="thumbnail"
            style={{ width: "100%", height: "100%", aspectRatio: "16 / 9" }}
          />
        }
        width="100%"
        height="100%"
        className="video-player"
        playsinline
      />
    </div>
  );
};

export default VideoPlayer;
