const searchButton = document.getElementById("search-btn");
const resultsDiv = document.getElementById("results");
const concerts = [
  {
    artist: "Milo J",
    city: "Buenos Aires",
    venue: "Movistar Arena",
    date: "2026-07-10",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
  },
  {
    artist: "Milo J",
    city: "Córdoba",
    venue: "Plaza de la Música",
    date: "2026-08-05",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
  },
  {
    artist: "Bad Bunny",
    city: "Miami",
    venue: "Kaseya Center",
    date: "2026-09-12",
    image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2"
  },
  {
    artist: "Karol G",
    city: "Medellín",
    venue: "Atanasio Girardot",
    date: "2026-10-02",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81"
  },
  {
    artist: "Feid",
    city: "Bogotá",
    venue: "Movistar Arena",
    date: "2026-11-04",
    image: "https://images.unsplash.com/photo-1503095396549-807759245b35"
  },
  {
    artist: "Taylor Swift",
    city: "New York",
    venue: "MetLife Stadium",
    date: "2026-06-18",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
  },
  {
    artist: "Olivia Rodrigo",
    city: "Chicago",
    venue: "United Center",
    date: "2026-05-15",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a"
  }
];
searchButton.addEventListener("click", function () {
  const artistInput = document.getElementById("artist").value.trim();
  const cityInput = document.getElementById("city").value.trim();
  const matches = concerts.filter(function (concert) {
    const artistMatch =
      artistInput === "" ||
      concert.artist.toLowerCase().includes(
        artistInput.toLowerCase()
      );
    const cityMatch =
      cityInput === "" ||
      concert.city.toLowerCase().includes(
        cityInput.toLowerCase()
      );
    return artistMatch && cityMatch;
  });
  if (matches.length === 0) {
    resultsDiv.innerHTML = `
      <p>No concerts found 😢</p>
    `;
    return;
  }
  resultsDiv.innerHTML = `
    <p>${matches.length} concert(s) found 🎵</p>
  `;
  matches.forEach(function (concert) {
    resultsDiv.innerHTML += `
      <div class="concert-card">
        <img
          src="${concert.image}"
          alt="${concert.artist}"
          style="
            width:100%;
            border-radius:10px;
            margin-bottom:10px;
          "
        >
        <h3>${concert.artist}</h3>
        <p>📍 ${concert.city}</p>
        <p>🏟️ ${concert.venue}</p>
        <p>📅 ${concert.date}</p>
        <button>
          Get Tickets 🎫
        </button>
      </div>
    `;
  });
});