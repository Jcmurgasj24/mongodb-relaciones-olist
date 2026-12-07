# Relaciones en MongoDB con el conjunto Olist

Proyecto académico correspondiente a la actividad **05.02. Actividad Relaciones en MongoDB** del Máster Universitario en Análisis de Datos Masivos (Big Data), Universidad Europea de Madrid.

## Objetivo

Practicar relaciones entre colecciones de MongoDB mediante agregaciones con `$lookup`, `$unwind`, `$match`, `$group` y otras etapas, usando el conjunto Brazilian E-Commerce Public Dataset by Olist.

## Contenido

- `docs/`: informe académico en PDF con el desarrollo, resultados, limitaciones y referencias.
- `queries/`: pipelines de agregación reproducibles. Se añadirán en el siguiente paso.
- `evidence/`: capturas seleccionadas de MongoDB Compass.
- `data/`: instrucciones para obtener los datos; los archivos de datos no se incluyen en este repositorio.

## Datos

El conjunto se obtiene desde [Kaggle: Brazilian E-Commerce Public Dataset by Olist](https://www.kaggle.com/olistbr/brazilian-ecommerce). Consulta y respeta la licencia indicada por el proveedor (**CC BY-NC-SA 4.0**). En esta actividad los archivos se importaron como CSV en MongoDB Compass.

## Requisitos

- MongoDB y MongoDB Compass.
- El conjunto Olist descargado localmente desde la fuente indicada.
- Base de datos `Brazilian_ECommerce_Public_Dataset_by_Olist` y las colecciones que se describen en el informe.

## Ejecución

Las instrucciones y los scripts de consulta se documentarán aquí al añadir las pipelines reproducibles.

## Consideraciones sobre los resultados

Las reseñas del conjunto se relacionan con pedidos, no con productos individuales. Por ello, las métricas que atribuyen una reseña a cada producto de un pedido son aproximaciones. Asimismo, contar documentos de líneas de pedido no equivale a contar unidades compradas.
