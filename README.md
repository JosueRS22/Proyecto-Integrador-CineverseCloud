# CineVerse Cloud 

Prototipo funcional basado en **Persistencia Políglota NoSQL** que resuelve los cuatro cuellos de botella de una arquitectura relacional monolítica: ingesta de metadatos semiestructurados en XML, catálogo documental de baja latencia, telemetría escalable y motor de recomendaciones sociales sobre grafos.

---

## Arquitectura Políglota

| Dominio Funcional | Motor / Tecnología | Justificación Arquitectónica |
| :--- | :--- | :--- |
| **Ingesta y Sindicación** | XML, XPath 3.1, XQuery FLWOR | Normaliza esquemas heterogéneos de distribuidoras y filtra contenido antes de la ingesta documental. |
| **Catálogo y Telemetría** | MongoDB (BSON) | Embebe especificaciones técnicas y reparto en `media_catalog` (evitando `JOIN` múltiples) y referencia sesiones de reproducción ilimitadas en `playback_sessions`. |
| **Grafo Social y Recomendación** | Neo4j (Cypher) | Resuelve recomendaciones colaborativas y caminos mínimos (`shortestPath`) en tiempo real mediante recorridos de grafos indexados. |
| **Distribución y Consistencia** | Sharding + Replica Set + CAP | Escala horizontalmente mediante *Shard Key* compuesta zonal `{ country: 1, user_id: "hashed" }` y separa cargas **AP-BASE** (catálogo/streaming) de **CP-ACID** (facturación/licencias). |

---

## Estructura del Repositorio

```text
CineverseCloud/
├── modulo_xml/
│   ├── syndication_feed.xml          # Feed XML con 6 películas de distintas distribuidoras
│   ├── consultas.xpath               # Consultas XPath (4K-HDR/es-MX y directores premiados Sci-Fi)
│   └── transformacion.xquery         # Transformación FLWOR hacia formato JSON limpio
├── modulo_mongo/
│   ├── cineverse_db.js               # Script de creación y poblado (users, media_catalog, playback_sessions)
│   └── consultas_mql.js              # CRUD avanzado ($elemMatch, $slice), Aggregation Framework e índice
├── modulo_neo4j/
│   └── cineverse_graph.cypher        # DDL (constraints/índices), carga MERGE, recomendación y shortestPath
└── README.md
```

---

## Requisitos Previos

* **BaseX** (o procesador compatible con XPath 3.1 / XQuery 3.1) para el Módulo 1.
* **MongoDB Community Server** (local en `mongodb://localhost:27017/`) o **MongoDB Atlas**, junto con `mongosh`.
* **Neo4j AuraDB** (instancia gratuita en la nube) o **Neo4j Desktop** local.
* **Python 3.10+** con los conectores oficiales:
  ```bash
  pip install pymongo neo4j
  ```

---

## Guía de Ejecución por Módulo

### Módulo 1: Datos Semiestructurados (XML, XPath y XQuery)
1. Abre **BaseX GUI** y crea una base de datos cargando `modulo_xml/syndication_feed.xml`.
2. Ejecuta las expresiones contenidas en `modulo_xml/consultas.xpath` para filtrar títulos `4K-HDR` con audio `es-MX` y directores premiados en el género `Sci-Fi`.
3. Abre y ejecuta `modulo_xml/transformacion.xquery` para generar la salida JSON limpia de películas con calificación crítica superior a `7.5` ordenadas descendentemente por año.

### Módulo 2: Base de Datos Documental (MongoDB)
1. Asegúrate de que el servicio de MongoDB esté activo.
2. Ejecuta el script de carga inicial para poblar la base `cineverse_db`:
   ```bash
   cd modulo_mongodb
   mongosh < cineverse_db.js
   ```
3. Abre `mongosh` (`use cineverse_db`) y ejecuta las consultas de `consultas_mql.js` para validar las operaciones CRUD (`$elemMatch` y `$push/$each/$slice`), los pipelines de agregación (`$lookup` y `$unwind`) y la mejora de rendimiento (`COLLSCAN` a `IXSCAN`) mediante `explain("executionStats")`.

### Módulo 3: Base de Datos de Grafos (Neo4j)
1. Abre **Neo4j Browser** (en AuraDB o Neo4j Desktop).
2. Copia y ejecuta el contenido de `modulo_neo4j/cineverse_graph.cypher` para crear las restricciones de unicidad (`CONSTRAINT`), cargar los nodos y relaciones con `MERGE` y ejecutar las consultas de recomendación social (con `PROFILE`) y `shortestPath()`.

### Distribución, Escalabilidad y Teorema CAP
* Consulta el documento técnico para revisar el análisis comparativo de *Shard Key*, la topología de *Replica Set* de 3 nodos con `writeConcern: { w: "majority" }` y la matriz CAP del sistema.

### Integración Funcional End-to-End
1. Edita las variables `MONGO_URI`, `NEO4J_URI` y `NEO4J_AUTH` en `integracion_cineverse.py` con las credenciales de tu entorno.
2. Ejecuta el script integrador:
   ```bash
   python integracion_cineverse.py
   ```
3. El flujo extraerá la película `M6` (*Ecos de Neón*) desde `syndication_feed.xml`, realizará un *upsert* en `cineverse_db.media_catalog`, sincronizará sus nodos y relaciones en Neo4j e imprimirá en consola las recomendaciones sociales personalizadas para el usuario `U1`.