use cineverse_db;

db.users.drop();
db.media_catalog.drop();
db.playback_sessions.drop();

// 1. Colección users (10 documentos)
db.users.insertMany([
  { _id: "U1", name: "Carlos", country: "MX", plan: "Ultra 4K", recent_searches: ["Sci-Fi", "Elena Rostova", "Cyberpunk"] },
  { _id: "U2", name: "Ana", country: "MX", plan: "Ultra 4K", recent_searches: ["Odisea Interestelar", "Drama"] },
  { _id: "U3", name: "Mateo", country: "CO", plan: "Estándar", recent_searches: ["Sombras Cibernéticas"] },
  { _id: "U4", name: "Sofía", country: "MX", plan: "Ultra 4K", recent_searches: ["Ecos de Neón", "Sci-Fi"] },
  { _id: "U5", name: "Diego", country: "AR", plan: "Básico", recent_searches: ["Acción", "Thriller"] },
  { _id: "U6", name: "Valeria", country: "CL", plan: "Ultra 4K", recent_searches: ["Cyberpunk", "4K"] },
  { _id: "U7", name: "Andrés", country: "MX", plan: "Estándar", recent_searches: ["Horizonte Cero"] },
  { _id: "U8", name: "Camila", country: "PE", plan: "Ultra 4K", recent_searches: ["Misterio", "Sci-Fi"] },
  { _id: "U9", name: "Fernando", country: "MX", plan: "Estándar", recent_searches: ["Nexo Silencioso"] },
  { _id: "U10", name: "Lucía", country: "CO", plan: "Ultra 4K", recent_searches: ["Drama", "Documental"] }
]);

// 2. Colección media_catalog (10 documentos con reparto y specs embebidas)
db.media_catalog.insertMany([
  {
    _id: "M1", title: "Odisea Interestelar", release_year: 2024, critic_score: 8.9, avg_user_rating: 4.9,
    genres: ["Sci-Fi", "Drama"],
    director: { person_id: "P1", name: "Elena Rostova", award: "Oscar Mejor Dirección" },
    cast: [
      { actor: "Aarón Silva", role: "Comandante Vance", lead: true },
      { actor: "Clara Domínguez", role: "Dra. Lin", lead: false }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 148, audio_tracks: ["en-US", "es-MX"] }
  },
  {
    _id: "M2", title: "Sombras Cibernéticas", release_year: 2025, critic_score: 8.2, avg_user_rating: 4.5,
    genres: ["Sci-Fi", "Thriller"],
    director: { person_id: "P2", name: "Marcus Vance", award: "Cannes Palma de Oro" },
    cast: [
      { actor: "Renata Cruz", role: "Kira", lead: true },
      { actor: "Sebastián Ortiz", role: "Agente K", lead: true }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 132, audio_tracks: ["es-MX", "ja-JP"] }
  },
  {
    _id: "M3", title: "Horizonte Cero", release_year: 2023, critic_score: 7.8, avg_user_rating: 4.4,
    genres: ["Sci-Fi"],
    director: { person_id: "P1", name: "Elena Rostova", award: "Oscar Mejor Dirección" },
    cast: [
      { actor: "Aarón Silva", role: "Piloto Reyes", lead: true }
    ],
    technical_specs: { resolution: "1080p", duration_min: 118, audio_tracks: ["es-MX"] }
  },
  {
    _id: "M4", title: "El Último Algoritmo", release_year: 2025, critic_score: 7.2, avg_user_rating: 4.8,
    genres: ["Sci-Fi", "Misterio"],
    director: { person_id: "P3", name: "Julián Navarro" },
    cast: [
      { actor: "Daniela Mora", role: "Dra. Solís", lead: true }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 125, audio_tracks: ["en-US"] }
  },
  {
    _id: "M5", title: "Nexo Silencioso", release_year: 2024, critic_score: 8.5, avg_user_rating: 4.6,
    genres: ["Cyberpunk", "Acción"],
    director: { person_id: "P4", name: "Kenji Takahashi", award: "BAFTA Mejor Dirección" },
    cast: [
      { actor: "Kenji Sato", role: "Zero", lead: true },
      { actor: "Renata Cruz", role: "Nova", lead: false }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 140, audio_tracks: ["es-MX", "en-US"] }
  },
  {
    _id: "M6", title: "Ecos de Neón", release_year: 2026, critic_score: 9.1, avg_user_rating: 4.9,
    genres: ["Sci-Fi", "Cyberpunk"],
    director: { person_id: "P5", name: "Valeria Mendoza", award: "León de Oro Venecia" },
    cast: [
      { actor: "Aarón Silva", role: "Detective Mercer", lead: true }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 155, audio_tracks: ["es-MX", "es-ES"] }
  },
  {
    _id: "M7", title: "Marea Carmesí", release_year: 2022, critic_score: 7.6, avg_user_rating: 4.1,
    genres: ["Drama", "Thriller"],
    director: { person_id: "P6", name: "Héctor Salgado" },
    cast: [
      { actor: "Clara Domínguez", role: "Elena", lead: true }
    ],
    technical_specs: { resolution: "1080p", duration_min: 110, audio_tracks: ["es-MX"] }
  },
  {
    _id: "M8", title: "Protocolo Fantasma", release_year: 2025, critic_score: 8.0, avg_user_rating: 4.3,
    genres: ["Acción", "Thriller"],
    director: { person_id: "P2", name: "Marcus Vance", award: "Cannes Palma de Oro" },
    cast: [
      { actor: "Sebastián Ortiz", role: "Sombra", lead: true }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 128, audio_tracks: ["en-US", "es-MX"] }
  },
  {
    _id: "M9", title: "Crónicas de Kepler", release_year: 2026, critic_score: 8.7, avg_user_rating: 4.7,
    genres: ["Sci-Fi", "Aventura"],
    director: { person_id: "P1", name: "Elena Rostova", award: "Oscar Mejor Dirección" },
    cast: [
      { actor: "Daniela Mora", role: "Capitana Vega", lead: true }
    ],
    technical_specs: { resolution: "4K-HDR", duration_min: 162, audio_tracks: ["es-MX", "en-US"] }
  },
  {
    _id: "M10", title: "Código Ceniza", release_year: 2023, critic_score: 6.9, avg_user_rating: 3.8,
    genres: ["Misterio", "Drama"],
    director: { person_id: "P3", name: "Julián Navarro" },
    cast: [
      { actor: "Kenji Sato", role: "Inspector Tao", lead: false }
    ],
    technical_specs: { resolution: "1080p", duration_min: 105, audio_tracks: ["es-MX"] }
  }
]);

// 3. Colección playback_sessions (12 documentos referenciando users y media_catalog)
db.playback_sessions.insertMany([
  { session_id: "S01", user_id: "U2", movie_id: "M1", country: "MX", minutes_watched: 148, device: "SmartTV", started_at: ISODate("2026-12-01T20:00:00Z") },
  { session_id: "S02", user_id: "U2", movie_id: "M1", country: "MX", minutes_watched: 148, device: "Laptop", started_at: ISODate("2026-12-03T21:15:00Z") },
  { session_id: "S03", user_id: "U3", movie_id: "M2", country: "CO", minutes_watched: 132, device: "Mobile", started_at: ISODate("2026-12-02T19:00:00Z") },
  { session_id: "S04", user_id: "U4", movie_id: "M6", country: "MX", minutes_watched: 155, device: "SmartTV", started_at: ISODate("2026-12-04T22:00:00Z") },
  { session_id: "S05", user_id: "U1", movie_id: "M6", country: "MX", minutes_watched: 120, device: "Laptop", started_at: ISODate("2026-12-05T18:30:00Z") },
  { session_id: "S06", user_id: "U5", movie_id: "M5", country: "AR", minutes_watched: 140, device: "Console", started_at: ISODate("2026-12-05T23:00:00Z") },
  { session_id: "S07", user_id: "U6", movie_id: "M9", country: "CL", minutes_watched: 162, device: "SmartTV", started_at: ISODate("2026-12-06T20:10:00Z") },
  { session_id: "S08", user_id: "U7", movie_id: "M3", country: "MX", minutes_watched: 118, device: "Tablet", started_at: ISODate("2026-12-06T21:40:00Z") },
  { session_id: "S09", user_id: "U8", movie_id: "M1", country: "PE", minutes_watched: 148, device: "SmartTV", started_at: ISODate("2026-12-07T19:50:00Z") },
  { session_id: "S10", user_id: "U9", movie_id: "M5", country: "MX", minutes_watched: 95, device: "Mobile", started_at: ISODate("2026-12-08T14:20:00Z") },
  { session_id: "S11", user_id: "U10", movie_id: "M8", country: "CO", minutes_watched: 128, device: "Laptop", started_at: ISODate("2026-12-08T22:10:00Z") },
  { session_id: "S12", user_id: "U4", movie_id: "M4", country: "MX", minutes_watched: 125, device: "SmartTV", started_at: ISODate("2026-12-09T20:05:00Z") }
]);