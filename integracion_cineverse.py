import xml.etree.ElementTree as ET
from pathlib import Path
from pymongo import MongoClient
from neo4j import GraphDatabase

# --- CONFIGURACIÓN DE CONEXIONES ---
XML_PATH = Path(__file__).resolve().parent / "modulo_xml" / "syndication_feed.xml"
MONGO_URI = "mongodb://localhost:27017/"
NEO4J_URI = "neo4j+ssc://TuINSTANCIA.databases.neo4j.io"
NEO4J_AUTH = ("usuario", "contraseña")  # Reemplaza con tus credenciales de Neo4j


def leer_pelicula_xml(xml_file: Path, movie_id: str) -> dict:
    """Extrae y transforma una película específica desde syndication_feed.xml."""
    tree = ET.parse(xml_file)
    root = tree.getroot()

    movie_el = root.find(f"./movie[@id='{movie_id}']")
    if movie_el is None:
        raise ValueError(f"No se encontró la película con id={movie_id} en el XML.")

    director_el = movie_el.find("crew/director")
    genres = [g.text for g in movie_el.findall("genres/genre")]
    audio_tracks = [t.attrib["lang"] for t in movie_el.findall("technical_specs/audio_tracks/track")]

    return {
        "_id": movie_el.attrib["id"],
        "title": movie_el.findtext("title"),
        "distributor": movie_el.attrib["distributor"],
        "release_year": int(movie_el.findtext("year")),
        "critic_score": float(movie_el.findtext("critic_score")),
        "genres": genres,
        "director": {
            "person_id": director_el.attrib["id"],
            "name": director_el.text,
            "award": director_el.attrib.get("award")
        },
        "technical_specs": {
            "resolution": movie_el.findtext("technical_specs/resolution"),
            "audio_tracks": audio_tracks
        }
    }


def ingestar_mongodb(movie_doc: dict):
    """Inserta o actualiza el documento BSON en cineverse_db.media_catalog."""
    client = MongoClient(MONGO_URI)
    db = client["cineverse_db"]
    result = db.media_catalog.update_one(
        {"_id": movie_doc["_id"]},
        {"$set": movie_doc},
        upsert=True
    )
    estado = "actualizado" if result.matched_count else "insertado"
    print(f"[MongoDB] Documento '{movie_doc['title']}' ({movie_doc['_id']}) {estado} en media_catalog.")
    client.close()


def sincronizar_y_recomendar_neo4j(movie_doc: dict, user_id: str = "U1"):
    """Crea/actualiza nodo Movie, director y géneros en Neo4j y ejecuta recomendación social."""
    driver = GraphDatabase.driver(NEO4J_URI, auth=NEO4J_AUTH)
    driver.verify_connectivity()

    cypher_upsert = """
    MERGE (m:Movie {id: $movie_id})
    SET m.title = $title, m.year = $year
    MERGE (p:Person {id: $person_id})
    SET p.name = $director_name
    MERGE (p)-[:DIRECTED]->(m)
    WITH m
    UNWIND $genres AS genre_name
    MERGE (g:Genre {name: genre_name})
    MERGE (m)-[:BELONGS_TO]->(g)
    """

    cypher_recomendacion = """
    MATCH (me:User {id: $user_id})-[:FOLLOWS]->(amigo:User)-[r:RATED]->(rec:Movie)
    WHERE r.score >= 4.0 AND NOT (me)-[:WATCHED]->(rec)
    RETURN rec.title AS titulo, amigo.name AS amigo, r.score AS score
    ORDER BY r.score DESC
    """

    with driver.session() as session:
        session.run(
            cypher_upsert,
            movie_id=movie_doc["_id"],
            title=movie_doc["title"],
            year=movie_doc["release_year"],
            person_id=movie_doc["director"]["person_id"],
            director_name=movie_doc["director"]["name"],
            genres=movie_doc["genres"]
        )
        print(f"[Neo4j] Nodo (:Movie '{movie_doc['title']}') y relaciones [:DIRECTED]/[:BELONGS_TO] sincronizados.")

        records = session.run(cypher_recomendacion, user_id=user_id).data()
        print(f"\n[Neo4j] Recomendaciones sociales para {user_id} (score >= 4.0):")
        for idx, row in enumerate(records, start=1):
            print(f"  {idx}. {row['titulo']} (Recomendada por {row['amigo']} — Score: {row['score']})")

    driver.close()


if __name__ == "__main__":
    print("=== Ejecutando Flujo Políglota CineVerse Cloud ===")
    pelicula = leer_pelicula_xml(XML_PATH, movie_id="M6")
    print(f"[XML] Película leída: {pelicula['title']} ({pelicula['release_year']}) - Dir. {pelicula['director']['name']}")
    ingestar_mongodb(pelicula)
    sincronizar_y_recomendar_neo4j(pelicula, user_id="U1")