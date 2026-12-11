// CRUD
// Consulta con $elemMatch sobre el arreglo embebido cast
/*
db.media_catalog.find(
  {
    cast: {
      $elemMatch: { actor: "Aarón Silva", lead: true }
    }
  },
  { title: 1, release_year: 1, "cast.$": 1 }
);
*/


// Actualización controlada con $push, $each y $slice (Historial de últimas 5 búsquedas)
/*
db.users.updateOne(
  { _id: "U1" },
  {
    $push: {
      recent_searches: {
        $each: ["Ecos de Neón", "Crónicas de Kepler", "4K-HDR"],
        $position: 0,
        $slice: 5
      }
    }
  }
);
/*




// Pipelines
// Top 5 de contenidos por minutos totales reproducidos ($lookup)
/*
db.playback_sessions.aggregate([
  {
    $group: {
      _id: "$movie_id",
      total_minutes: { $sum: "$minutes_watched" },
      total_sessions: { $sum: 1 }
    }
  },
  { $sort: { total_minutes: -1 } },
  { $limit: 5 },
  {
    $lookup: {
      from: "media_catalog",
      localField: "_id",
      foreignField: "_id",
      as: "movie_info"
    }
  },
  { $unwind: "$movie_info" },
  {
    $project: {
      _id: 0,
      movie_id: "$_id",
      title: "$movie_info.title",
      total_minutes: 1,
      total_sessions: 1
    }
  }
]);
/*


// Conteo y calificación promedio por género desarmando arreglos con $unwind:
/*
db.media_catalog.aggregate([
  { $unwind: "$genres" },
  {
    $group: {
      _id: "$genres",
      movie_count: { $sum: 1 },
      avg_critic_score: { $avg: "$critic_score" },
      avg_user_rating: { $avg: "$avg_user_rating" }
    }
  },
  {
    $project: {
      _id: 0,
      genre: "$_id",
      movie_count: 1,
      avg_critic_score: { $round: ["$avg_critic_score", 2] },
      avg_user_rating: { $round: ["$avg_user_rating", 2] }
    }
  },
  { $sort: { movie_count: -1, avg_critic_score: -1 } }
]);
*/




// Indice Compuesto
// Paso A: Ejecución ANTES del índice (genera stage: "COLLSCAN", totalDocsExamined: 12)
db.playback_sessions.find({ country: "MX", user_id: "U2" })
  .sort({ started_at: -1 })
  .explain("executionStats");

// Paso B: Creación del índice compuesto
db.playback_sessions.createIndex(
  { country: 1, user_id: 1, started_at: -1 },
  { name: "idx_country_user_started" }
);

// Paso C: Ejecución DESPUÉS del índice (genera stage: "IXSCAN", totalDocsExamined: 2)
db.playback_sessions.find({ country: "MX", user_id: "U2" })
  .sort({ started_at: -1 })
  .explain("executionStats");