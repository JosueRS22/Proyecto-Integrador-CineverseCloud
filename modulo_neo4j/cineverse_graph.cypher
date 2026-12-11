// 1. Restricciones de unicidad e índices (DDL)
CREATE CONSTRAINT user_id_unique IF NOT EXISTS FOR (u:User) REQUIRE u.id IS UNIQUE;
CREATE CONSTRAINT movie_id_unique IF NOT EXISTS FOR (m:Movie) REQUIRE m.id IS UNIQUE;
CREATE CONSTRAINT person_id_unique IF NOT EXISTS FOR (p:Person) REQUIRE p.id IS UNIQUE;
CREATE CONSTRAINT genre_name_unique IF NOT EXISTS FOR (g:Genre) REQUIRE g.name IS UNIQUE;
CREATE INDEX movie_title_idx IF NOT EXISTS FOR (m:Movie) ON (m.title);

// 2. Carga de Nodos (:User), (:Movie), (:Person) y (:Genre)
MERGE (u1:User {id: 'U1'}) ON CREATE SET u1.name = 'Carlos', u1.country = 'MX'
MERGE (u2:User {id: 'U2'}) ON CREATE SET u2.name = 'Ana', u2.country = 'MX'
MERGE (u3:User {id: 'U3'}) ON CREATE SET u3.name = 'Mateo', u3.country = 'CO'
MERGE (u4:User {id: 'U4'}) ON CREATE SET u4.name = 'Sofía', u4.country = 'MX'
MERGE (u5:User {id: 'U5'}) ON CREATE SET u5.name = 'Diego', u5.country = 'AR'
MERGE (u6:User {id: 'U6'}) ON CREATE SET u6.name = 'Valeria', u6.country = 'CL'

MERGE (m1:Movie {id: 'M1'}) ON CREATE SET m1.title = 'Odisea Interestelar', m1.year = 2024
MERGE (m2:Movie {id: 'M2'}) ON CREATE SET m2.title = 'Sombras Cibernéticas', m2.year = 2025
MERGE (m3:Movie {id: 'M3'}) ON CREATE SET m3.title = 'Horizonte Cero', m3.year = 2023
MERGE (m4:Movie {id: 'M4'}) ON CREATE SET m4.title = 'El Último Algoritmo', m4.year = 2025
MERGE (m5:Movie {id: 'M5'}) ON CREATE SET m5.title = 'Nexo Silencioso', m5.year = 2024
MERGE (m6:Movie {id: 'M6'}) ON CREATE SET m6.title = 'Ecos de Neón', m6.year = 2026

MERGE (p1:Person {id: 'P1'}) ON CREATE SET p1.name = 'Elena Rostova'
MERGE (p2:Person {id: 'P2'}) ON CREATE SET p2.name = 'Marcus Vance'
MERGE (p3:Person {id: 'P3'}) ON CREATE SET p3.name = 'Julián Navarro'
MERGE (p4:Person {id: 'P4'}) ON CREATE SET p4.name = 'Kenji Takahashi'
MERGE (p5:Person {id: 'P5'}) ON CREATE SET p5.name = 'Valeria Mendoza'

MERGE (g1:Genre {name: 'Sci-Fi'})
MERGE (g2:Genre {name: 'Cyberpunk'})
MERGE (g3:Genre {name: 'Thriller'})
MERGE (g4:Genre {name: 'Drama'})

// 3. Relaciones de Dirección y Clasificación
MERGE (p1)-[:DIRECTED]->(m1)
MERGE (p1)-[:DIRECTED]->(m3)
MERGE (p2)-[:DIRECTED]->(m2)
MERGE (p3)-[:DIRECTED]->(m4)
MERGE (p4)-[:DIRECTED]->(m5)
MERGE (p5)-[:DIRECTED]->(m6)

MERGE (m1)-[:BELONGS_TO]->(g1)
MERGE (m1)-[:BELONGS_TO]->(g4)
MERGE (m2)-[:BELONGS_TO]->(g1)
MERGE (m2)-[:BELONGS_TO]->(g3)
MERGE (m3)-[:BELONGS_TO]->(g1)
MERGE (m4)-[:BELONGS_TO]->(g1)
MERGE (m5)-[:BELONGS_TO]->(g2)
MERGE (m6)-[:BELONGS_TO]->(g1)
MERGE (m6)-[:BELONGS_TO]->(g2)

// 4. Red Social [:FOLLOWS]
MERGE (u1)-[:FOLLOWS {since: '2025-01-10'}]->(u2)
MERGE (u1)-[:FOLLOWS {since: '2025-03-01'}]->(u4)
MERGE (u2)-[:FOLLOWS {since: '2025-02-15'}]->(u3)
MERGE (u4)-[:FOLLOWS {since: '2025-04-12'}]->(u5)
MERGE (u5)-[:FOLLOWS {since: '2025-05-20'}]->(u6)

// 5. Interacciones [:WATCHED] y [:RATED]
MERGE (u1)-[:WATCHED {times: 1}]->(m3)
MERGE (u1)-[:RATED {score: 4.2}]->(m3)

MERGE (u2)-[:WATCHED {times: 2}]->(m1)
MERGE (u2)-[:RATED {score: 5.0}]->(m1)

MERGE (u3)-[:WATCHED {times: 1}]->(m2)
MERGE (u3)-[:RATED {score: 4.5}]->(m2)

MERGE (u4)-[:WATCHED {times: 1}]->(m6)
MERGE (u4)-[:RATED {score: 4.9}]->(m6)
MERGE (u4)-[:WATCHED {times: 1}]->(m4)
MERGE (u4)-[:RATED {score: 4.8}]->(m4)

MERGE (u5)-[:WATCHED {times: 1}]->(m5)
MERGE (u5)-[:RATED {score: 4.6}]->(m5);