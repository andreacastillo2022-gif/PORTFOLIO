
import { useState } from "react";
import "./reproductor.css";

const songs = [
  {
    title: "Get Naked (I Got a Plan)",
    artist: "Britney Spears",
    videoId: "dgPoRi08pFk?si=Z-eeRH6L0eybUcf2",
    cover: "https://placehold.co/300x300/ead9ed/8c7095?text=♡",
  },
  {
    title: "Otra canción",
    artist: "Otro artista",
    videoId: "ID_DE_OTRO_VIDEO",
    cover: "https://placehold.co/300x300/f5dce5/aa8196?text=♫",
  },
];

export default function YoutubePlayer() {
  const [currentSong, setCurrentSong] = useState(0);

  const song = songs[currentSong];

  const changeSong = (direction) => {
    setCurrentSong(
      (prev) => (prev + direction + songs.length) % songs.length
    );
  };

  return (
    <div className="reproductor">

      {/* Encabezado */}
      <div className="reproductor-header">
        <span>NOW LISTENING!! </span>
        <img className="img-musica" src="https://media.thuvien.org/photo/16208/image/7a45043c3fbf4624c31d006cb53c60b1.gif" alt="" />
      </div>

      {/* Portada e información */}
      <div className="reproductor-song-info">
        <img
          src={song.cover}
          alt="Portada de la canción"
          className="reproductor-cover"
        />

        <div className="reproductor-song-details">
          <span className="reproductor-label">Ahora:</span>
          <strong>{song.title}</strong>
          <small>{song.artist}</small>
        </div>
      </div>

      {/* Video de YouTube */}
      <div className="reproductor-video">
        <iframe
          key={song.videoId}
          src={`https://www.youtube-nocookie.com/embed/${song.videoId}`}
          title={song.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      {/* Controles */}
      <div className="reproductor-controls">
        <button onClick={() => changeSong(-1)}>
          ◀
        </button>

        <span className="reproductor-playing">♡ </span>

        <button onClick={() => changeSong(1)}>
          ▶
        </button>
      </div>

      {/* Playlist */}
      <div className="reproductor-playlist">
        <div className="reproductor-playlist-title">
          MY PLAYLIST ♡
        </div>

        {songs.map((item, index) => (
          <button
            key={item.videoId}
            className={`reproductor-song-item ${
              currentSong === index ? "active-song" : ""
            }`}
            onClick={() => setCurrentSong(index)}
          >
            <span>{currentSong === index ? "♫" : "♪"}</span>
            <span>{item.title}</span>
            <span>♡</span>
          </button>
        ))}
      </div>

      <div className="reproductor-player-footer">
        made with love ♡
      </div>

    </div>
  );
}
