const copy={
  es:{
    topicBasics:'Fundamentos',topicModels:'Modelos',topicApplications:'Aplicaciones',topicAll:'Ver todos',
    topicBasicsIntro:'Empieza por las ideas esenciales: instrucciones, clasificación, regresión y fronteras de decisión.',
    topicModelsIntro:'Explora cómo aprenden árboles, conjuntos de modelos, redes neuronales, algoritmos genéticos y agentes.',
    topicApplicationsIntro:'Aplica lo aprendido a la explicabilidad, el lenguaje natural, los LLM y los datos enlazados.',
    topicAllIntro:'Todos los laboratorios, en el orden recomendado.',
    nnTitle:'Redes neuronales en acción',nnText:'Explora perceptrón, CNN, RNN y autoencoders, y conecta el aprendizaje profundo con los LLM.',
    linkedTitle:'Del texto al grafo',linkedText:'Extrae un grafo de conocimiento, modélalo con RDF y consulta sus patrones con SPARQL.',
    llmTitle:'Construir contexto con atención',llmText:'Sigue las unidades (tokens), explora Q, K y V y recorre visualmente un bloque de transformador.',
    nlpTitle:'Del texto al significado',nlpText:'Explora palabras, construye TF-IDF y compara búsqueda semántica y análisis de sentimiento.',
    xaiTitle:'Entender una predicción',xaiText:'Explica el precio de una vivienda con ejemplos, regiones, LIME, SHAP y contrafactuales.',
    rlTitle:'Aprender de cada acción',rlText:'Guía un robot, observa cómo aprende con Q-learning y prueba su política en un tablero con recompensas.',
    gaTitle:'Evolucionar soluciones',gaText:'Aprende paso a paso con números reales y bits. Experimenta con operadores, resuelve rutas y compara configuraciones con cinco semillas.',
    ensTitle:'Combinar para aprender',ensText:'Compara bagging, AdaBoost, Gradient Boosting y stacking en clasificación y regresión. Explora animaciones y predicciones OOF.',
    treeTitle:'Aprender pregunta a pregunta',treeText:'Construye árboles, explora sus particiones y compara cómo generalizan.',
    navLabs:'Laboratorios',navAbout:'Acerca de',eyebrow:'Laboratorios interactivos · UPM',title:'Aprende experimentando',
    lede:'Una colección breve de laboratorios para entender cómo aprenden los modelos y cómo evaluamos sus predicciones.',
    cta:'Explorar laboratorios ↓',heroNote:'Datos → modelo → evidencia',sectionEyebrow:'Elige un laboratorio',
    sectionTitle:'Elige un tema y experimenta',
    sectionText:'Sigue la ruta recomendada o abre directamente el laboratorio que te interese.',
    promptKicker:'01 · PromptLab',promptTitle:'Diseñar mejores instrucciones',promptText:'Descubre cómo una instrucción cambia la respuesta de un modelo de lenguaje.',
    classifierKicker:'02 · ClassifierLab',classifierTitle:'Cuando la exactitud no basta',classifierText:'Explora matrices de confusión, precisión, recall, F1 y curvas ROC con datos desbalanceados.',
    geoKicker:'04 · GeometricLab',geoTitle:'Modelos y fronteras',geoText:'Compara algoritmos, hiperparámetros y el efecto del ruido en la frontera de decisión.',
    regKicker:'03 · RegressionLab',regTitle:'Medir una predicción numérica',regText:'Entiende residuos y compara RMSE, MSE, MAE y R² con ejemplos visuales.',
    open:'Abrir laboratorio →',aboutEyebrow:'Una ruta de aprendizaje',aboutText:'Observa → cambia una cosa → compara → piensa. Los laboratorios están pensados para sesiones cortas y para aprender haciendo.'
  },
  en:{
    topicBasics:'Foundations',topicModels:'Models',topicApplications:'Applications',topicAll:'View all',
    topicBasicsIntro:'Start with the essentials: prompts, classification, regression and decision boundaries.',
    topicModelsIntro:'Explore how trees, ensembles, neural networks, genetic algorithms and agents learn.',
    topicApplicationsIntro:'Apply what you learned to explainability, natural language, LLMs and linked data.',
    topicAllIntro:'All laboratories in the recommended order.',
    nnTitle:'Neural networks in action',nnText:'Explore perceptrons, CNNs, RNNs and autoencoders, then connect deep learning to LLMs.',
    linkedTitle:'From text to graph',linkedText:'Extract a knowledge graph, model it with RDF and query its patterns with SPARQL.',
    llmTitle:'Build context with attention',llmText:'Follow the tokens, explore Q, K and V, and travel visually through a Transformer block.',
    nlpTitle:'From text to meaning',nlpText:'Explore words, build TF-IDF and compare semantic search and sentiment analysis.',
    xaiTitle:'Understand a prediction',xaiText:'Explain a home price with examples, regions, LIME, SHAP and counterfactuals.',
    rlTitle:'Learn from every action',rlText:'Guide a robot, watch Q-learning in action and test its policy on a grid with rewards.',
    gaTitle:'Evolve solutions',gaText:'Learn step by step with real numbers and bits. Explore operators, solve tours and compare configurations across five seeds.',
    ensTitle:'Combine to learn',ensText:'Compare bagging, AdaBoost, Gradient Boosting and stacking for classification and regression. Explore animations and OOF predictions.',
    treeTitle:'Learn one question at a time',treeText:'Build trees, explore their partitions and compare how they generalize.',
    navLabs:'Laboratories',navAbout:'About',eyebrow:'Interactive laboratories · UPM',title:'Learn by experimenting',
    lede:'A short collection of laboratories to understand how models learn and how we evaluate their predictions.',
    cta:'Explore laboratories ↓',heroNote:'Data → model → evidence',sectionEyebrow:'Choose a laboratory',
    sectionTitle:'Choose a topic and experiment',
    sectionText:'Follow the suggested path or open any laboratory directly.',
    promptKicker:'01 · PromptLab',promptTitle:'Design better instructions',promptText:'Discover how an instruction changes a language model’s response.',
    classifierKicker:'02 · ClassifierLab',classifierTitle:'When accuracy is not enough',classifierText:'Explore confusion matrices, precision, recall, F1 and ROC curves with imbalanced data.',
    geoKicker:'04 · GeometricLab',geoTitle:'Models and boundaries',geoText:'Compare algorithms, hyperparameters and the effect of noise on the decision boundary.',
    regKicker:'03 · RegressionLab',regTitle:'Measure a numerical prediction',regText:'Understand residuals and compare RMSE, MSE, MAE and R² with visual examples.',
    open:'Open laboratory →',aboutEyebrow:'A learning path',aboutText:'Observe → change one thing → compare → think. These laboratories are designed for short, hands-on sessions.'
  }
};
const lang=document.querySelector('#language');let topic='basics';
function filterTopics(){document.querySelectorAll('[data-topic-button]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topicButton===topic)));document.querySelectorAll('.cards .card').forEach(card=>{card.hidden=topic!=='all'&&card.dataset.topic!==topic});const key={basics:'topicBasicsIntro',models:'topicModelsIntro',applications:'topicApplicationsIntro',all:'topicAllIntro'}[topic];document.querySelector('#topicIntro').textContent=copy[lang.value][key]}
document.querySelectorAll('[data-topic-button]').forEach(b=>b.addEventListener('click',()=>{topic=b.dataset.topicButton;filterTopics()}));
function render(){
  const l=copy[lang.value];
  document.documentElement.lang=lang.value;
  document.title=`SITC Lab · ${lang.value==='es'?'Laboratorios interactivos':'Interactive laboratories'}`;
  document.querySelectorAll('[data-i18n]').forEach(e=>{const value=l[e.dataset.i18n]??copy.es[e.dataset.i18n];if(typeof value==='string')e.textContent=value;});filterTopics();
}
lang.addEventListener('change',render);
render();
