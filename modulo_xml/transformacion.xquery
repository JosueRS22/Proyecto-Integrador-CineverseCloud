xquery version "3.1";
declare option output:method "json";
declare option output:indent "yes";

array {
  for $m in doc("syndication_feed.xml")/catalog_feed/movie
  where xs:decimal($m/critic_score) > 7.5
  order by xs:integer($m/year) descending
  return map {
    "_id": string($m/@id),
    "title": string($m/title),
    "distributor": string($m/@distributor),
    "release_year": xs:integer($m/year),
    "critic_score": xs:decimal($m/critic_score),
    "genres": array { $m/genres/genre/string() },
    "director": map {
      "person_id": string($m/crew/director/@id),
      "name": string($m/crew/director),
      "award": if ($m/crew/director/@award) then string($m/crew/director/@award) else ()
    },
    "technical_specs": map {
      "resolution": string($m/technical_specs/resolution),
      "audio_tracks": array {
        for $t in $m/technical_specs/audio_tracks/track
        return map { "lang": string($t/@lang), "codec": string($t) }
      }
    }
  }
}