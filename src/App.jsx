import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
  // TODO

  const [episodes, setEpisodes] = useState(episodeList);

  const [selectedEpisode, setSelectedEpisode] = useState(null);

  function Header() {
    return (
      <header className="header">
        <h1>Dark Echoes</h1>
      </header>
    );
  }

  function EpisodeList() {
    const handleClick = (episode) => {
      setSelectedEpisode(episode);
    };
    return (
      <section className="card">
        <h2>Episodes</h2>
        <ul className="episode-list">
          {episodes.map((episode) => {
            return (
              <li
                className="episode-item"
                key={episode.id}
                onClick={() => handleClick(episode)}
              >
                <h4>{episode.title}</h4>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="card-details">
          <h2>Episode Details</h2>
          <p>Select a episode to see its details</p>
        </section>
      );
    }

    return (
      <section className="card-details" key={selectedEpisode.id}>
        <h2>Episode {selectedEpisode.id}</h2>
        <h3>{selectedEpisode.title}</h3>
        <p>{selectedEpisode.description}</p>
        <button>Watch Episode</button>
      </section>
    );
  }

  return (
    <main className="app">
      <section className="sidebar">
        <Header />
        <EpisodeList />
      </section>

      <EpisodeDetails />
    </main>
  );
}
