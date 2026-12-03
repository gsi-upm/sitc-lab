# NeuralNetworkLab

Laboratorio bilingüe y estático de redes neuronales para SITC · UPM. La portada lo sitúa en **Modelos**, antes de GeneticLab.

## Recorrido

1. Perceptrón y perceptrón multicapa con reglas Y y XOR. El perceptrón muestra entradas, pesos, sesgo, suma, activación y salida. Ambos modelos se entrenan localmente con descenso del gradiente.
2. CNN completa para una escena de seguridad: un esquema interactivo muestra de una vez la entrada, los mapas de características, la agrupación, el aplanado, la capa densa y las probabilidades de salida. Después se recorren las capas con detalle; las vistas son ilustrativas y el cálculo de un filtro puede inspeccionarse dentro de la primera convolución.
3. RNN para una serie temporal: procesa cuatro lecturas, muestra el estado que pasa entre pasos y clasifica la tendencia. Usa pesos fijos y explica cada término de la cuenta.
4. RNN de texto y secuencia a secuencia: muestra cómo el orden de las palabras cambia emisor y destinatario. La salida y la traducción son ejemplos preparados; se explica cómo se aprenderían con frases etiquetadas.
5. Autoencoder: recorre codificador, código comprimido, decodificador y comparación. Permite elegir una imagen normal o anómala; la reconstrucción es fija y se distingue de una red entrenada.
6. Aprendizaje profundo: compara ML tradicional y redes de varias capas, resume las arquitecturas y conecta Transformers con los LLM.

El laboratorio distingue explícitamente los cálculos ejecutados de los esquemas didácticos. Funciona sin dependencias ni servicios externos.
