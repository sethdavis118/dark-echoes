import { episodeList } from "./data";

import { useState } from "react";

export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();

  function DisplayEpisodes() {
    return (
      <ul className="list">
        {episodes.map((element) => {
          return (
            <li key={element.id} onClick={() => setSelectedEpisode(element)}>
              {element.title}
            </li>
          );
        })}
      </ul>
    );
  }

  function DisplayEpisode() {
    if (!selectedEpisode) {
      return (
        <section className="details">
          <h2>Episode Details</h2>
          <p>Select an episode for more information</p>
        </section>
      );
    }

    return (
      <section className="details">
        <h2>{selectedEpisode.title}</h2>
        <h4>Episode #{selectedEpisode.id}</h4>
        <p>{selectedEpisode.description}</p>
        <button onClick={() => console.log("You clicked a button!")}>
          Watch Now
        </button>
      </section>
    );
  }

  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <DisplayEpisodes />
        <DisplayEpisode />
      </main>
    </>
  );
}
