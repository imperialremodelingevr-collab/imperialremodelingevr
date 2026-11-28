# Pendientes — Torre de Control de Agentes

## Lo que depende de ti (pagos / cuentas)
- [ ] Bot de Telegram (@BotFather, gratis) → guardar `TELEGRAM_TOKEN` y `TELEGRAM_CHAT_ID` como variables del entorno (menú del entorno en la nube → Editar). Nunca pegarlos en el chat.
- [ ] Escribirle /start al bot desde tu Telegram (si no, el bot no puede escribirte).
- [ ] Cuentas de las plataformas reales que quieras conectar (correo, QuickBooks, calendario, redes) y sus planes de pago si aplican.
- [ ] Confirmar zona horaria para el reporte diario (hoy: Nueva York).

## Lo que sigue (trabajo mío)
- [ ] Prueba de alertas por Telegram: ejecutar `python3 integraciones/ejemplos_alertas.py --enviar` cuando existan token, chat y red permitida (5 ejemplos listos).
- [ ] Telegram de dos vías: `integraciones/telegram_bandeja.py` ya está (enviar avisos con botones Aprobar/Corregir/Rechazar y leer tus respuestas). Falta crear la rutina que revisa tus respuestas y las aplica a la bandeja de la torre, cuando existan el token y el chat.
- [ ] Conectar agentes reales, uno por uno: Correo → Cotizaciones → Atención al cliente → Publicaciones.
- [ ] Reemplazar los agentes de ejemplo por estados reales en la base de datos (colección `agents`).
- [ ] Probar que la notificación llega al teléfono.
- [ ] Detalles de perfección visual (cielo, robots, tarjetas, encuadre inicial).
- [ ] Compartir la torre con el equipo (menú Compartir del Artifact).

## Hecho
- [x] Pantalla negra corregida, calidad adaptable, vista de respaldo.
- [x] Alarmas en página + vigilante cada hora + reporte diario.
- [x] Cielo con espacio y planetas siempre visibles.
- [x] Meteoritos de alerta: caen sobre el piso del agente en rojo (falla) o ámbar (lento) con onda de choque.
- [x] Ciudad con puentes futuristas (pasarelas de cristal, arcos de luz, anillos maglev, calzadas elevadas con cápsulas) y torre rediseñada (aletas, hélices de energía, anillos orbitales, partículas).
- [x] Auditoría de seguridad (26-oct): arreglada inyección de código desde datos de la base; protocolo de verificación en SEGURIDAD.md.
- [x] Agentes humanoides (cabeza amable, ropa de color, piernas que caminan), naves voladoras grandes, ascensores de cristal interactivos, planetas con texturas y bordes uniformes.
- [x] Vista interior: al acercarse (o con el botón) los agentes se sientan en escritorios futuristas con pantallas holográficas; alta definición (más detalle en robots, naves, planetas, ventanas, pisos).
- [x] Uniformes con logo EVR (gorra, pecho, espalda, cinturón de herramientas), mensajeros en los ascensores que entregan recados reales (alertas y bandeja), escritorios con placa de nombre y café.
- [x] Ropa de oficina (saco con solapas, camisa y corbata, gafete con logo, pañuelo, gemelos, zapatos, peinados, lentes) y voz: los agentes piden ayuda hablando («Voz») y la torre te escucha («Hablar»: estado, reinicia X, abre bandeja…). Nada se envía afuera sin tu «sí».
- [x] Jarvis, agente principal (piso Reportes): al entrar abre el informe (todo bien / requiere atención / por mejorar), lo lee en voz alta si la Voz está activa, y recibe órdenes escritas (cuadro de texto) cuando el micrófono está bloqueado. Preguntas libres van a Claude solo como sugerencias.
- [x] Agente Oportunidades (piso 12) sin llaves: tarea programada diaria (lun–sáb 11:23 Chicago) busca fixer-upper en McKinney/Plano/Frisco con búsqueda web y deja propuestas en la bandeja. Primeras 3 propiedades reales cargadas (verificar disponibilidad). Limitación: los portales (Redfin, Zillow) no se pueden abrir desde la nube; se usan resultados de búsqueda.
- [x] Torre de cristal rectangular con oficinas por agente y tablero de recados; Jarvis acoplado a un costado, habla solo al abrir (voz activa por defecto) con agentes trabajando y cambios desde la última visita; cada agente dice su avance al tocarlo; taxis y barcazas aéreas con pasajeros y puertos aéreos; ciudad con edificios futuristas.
- [x] Jarvis conversacional (Claude con herramientas: enfoca agentes, reinicia/pausa, crea tareas, anota memoria y mejoras; micrófono y manos libres), pestaña Sistema y mejoras (salud, reparar datos, respaldo, lista de mejoras por sección), voz de agentes corregida (una voz local con reintento; el recorrido de Jarvis se detiene al elegir un agente), guía SETUP.md y verificación setup/verificar_setup.py.
- [x] Micrófono dentro de la barra de Jarvis (escribe lo que dices; «enviar al hablar» lo manda directo), botón de Jarvis animado con ilusión óptica que reacciona (habla, escucha, alerta) y modo «Siempre atento» (di «Jarvis…» mientras estés en la torre).
- [x] Defensa: drones y barcazas aéreas disparan láser y destruyen en el aire parte de los meteoritos de alerta (el piso afectado sigue marcado); cada agente trae su equipo de especialista (casco, audífonos, cámara, binoculares, etc.) y props en su escritorio; los agentes te llaman solos con silbido, «Hey, jefe», globo, señal sobre la cabeza y parpadeo en el directorio (botón «Llamados» en Más herramientas).
- [x] Telegram vía Composio (sin pegar tokens en el chat): enlace de conexión creado; falta que Ernesto lo abra, pegue el token del bot SOLO ahí y escriba /start al bot. WhatsApp: requiere cuenta de WhatsApp Business (API de Meta).
- [x] 90/90 pruebas de botones y clics 3D + móvil.

- Teléfono: las naves/drones se ven en todos los niveles de calidad, los meteoros y las intercepciones ya no se apagan en calidad baja o con "reducir movimiento", el automático en móvil no baja de nivel 2, el directorio de pisos arranca cerrado en pantallas chicas y la cámara inicial es más abierta (se ve el cielo).

- Oportunidades: botón «Propiedades y mapa» en su tarjeta (dirección exacta, datos, mapa de Google embebido + «Abrir en Google Maps» / «Cómo llegar», estados, agregar dirección, preguntar por cada casa). Jarvis: list_properties y show_property_map. Todos los agentes: campo «Enséñale una skill» (se guarda en memoria con tag skill:<agente> y se usa en sus respuestas; la búsqueda diaria de Oportunidades también las lee). La búsqueda diaria ahora guarda cada casa en la colección `properties`.
- Por verificar en tu pantalla: que el mapa embebido cargue dentro de claude.ai (en mi prueba sin internet no se pudo ver); si no carga, el botón «Abrir en Google Maps» siempre funciona.

- Voz en teléfono: el navegador del móvil solo deja hablar tras un toque real (click/touchend, no pointerdown). Ahora la torre desbloquea la voz con el primer toque, guarda el saludo pendiente y lo dice en ese toque; si la voz en español no existe prueba con la voz por defecto; si el navegador no tiene voz lo avisa en pantalla.

- Control con las manos: botón «Cámara de manos» (Más herramientas). Mano abierta = alejar, cerrada = acercar, mover la mano del centro = girar, dos manos arriba/abajo = altura. Usa MediaPipe Hands desde jsDelivr; si no carga, modo básico por movimiento. La imagen no se guarda ni se envía. Por verificar en tu equipo real: permiso de cámara dentro de claude.ai y carga de MediaPipe (en mis pruebas no hay internet a jsDelivr ni cámara real).
- Holograma: anillos, haz de escaneo y rayos de datos alrededor de la torre + líneas de escaneo en pantalla (botón «Holograma»).

- Jarvis es el logo de arriba de la torre: al hablar se pone más dorado y brillante; tocar el logo abre/cierra a Jarvis.

- Alertas por importancia y por agente: cada agente tiene nivel (🔴 CRÍTICA: Facturación y cobros, Atención al cliente · 🟠 ALTA: Cotizaciones, Prospectos, Correo, Calendario · 🟡 MEDIA: Proyectos, Comunidad, Reseñas · 🔵 INFO: Reportes, Publicaciones, Oportunidades), emoji, color, tono y vibración propios. La barra, la bandeja y los avisos del navegador salen ordenados por importancia, sin repetirse (una etiqueta por agente). El Vigilante (cada hora, aviso al teléfono) usa el mismo orden y emoji.
- Corregido: la tarjeta del agente perdía los botones Pausar/Reiniciar/Corregir (un «+ +» de más); la tarjeta ahora se desplaza y deja los botones fijos abajo.

- Botón redondo de Jarvis: cara animada (corona, ojos que parpadean, boca que se abre con el ritmo de la voz). Dorada al hablar, ojos abiertos al escuchar, cejas y color rojizo con alertas.

- Tráfico en la ciudad: ~130 autos autónomos con luces (delanteras blancas, traseras rojas, brillo inferior cian) por las calles; trenes maglev de 4 vagones en el anillo alto; autos en dos carriles (uno por sentido) en el anillo bajo y en las 4 calzadas elevadas; tranvías modernos de 3 vagones en 4 líneas de la ciudad. Instanciado (barato); en calidad media/baja se reduce la cantidad y en calidad mínima vuelven los puntos de luz.

- Anexo EVR · Propiedades: torre futurista aparte (cuerpo helicoidal de 9 niveles, anillos giroscópicos, corona con antena, letrero), unida por una pasarela de cristal al piso 12. El robot de Oportunidades trabaja ahora ahí, de pie junto a una mesa holográfica con el mapa de Plano, Frisco y McKinney: cada casa es un pin con su dirección. Dorado = real y off-market, cian = sin confirmar, violeta = real pero en el MLS, rojo = no es real. Tocar un pin abre su ficha; tocar el piso 12 o al robot lleva la cámara al anexo.
- Confirmación obligatoria: toda casa nueva nace «SIN CONFIRMAR». Solo Ernesto la pasa a «real y off-market» (botones en la ficha, o por Jarvis diciéndolo él). Oportunidades lo pregunta en voz alta, en el informe de Jarvis y en las respuestas. La ficha trae enlaces para verificar (Google, Zillow, registro del condado), revisión de criterios (Plano/Frisco/McKinney, 1,300–1,700 pies², hasta $300,000) y calculadora de oferta máxima (70% del ARV − reparaciones) con los números que él pone.

- Personas y robots: 10 agentes son personas (piel, pelo, ojos, ropa de oficina, manos con dedos; gestos al hablar, sorbos de café, balanceo al caminar). Solo Correo y Proyectos siguen siendo robots, y los robots mensajeros/técnicos de los ascensores llevan recados y REPARAN: cuando un agente cae o pulsas «Corregir ahora», un robot técnico sube con su caja de herramientas, martillea con chispas en su escritorio y regresa.
- Anexo EVR rediseñado: torre rectangular de cristal como la principal (11 pisos desfasados en zigzag, ventanas encendidas, estructura exterior dorada con cruces, corona tipo plato con la cubierta y la mesa holográfica).
- Oficinas por dentro: botón «Entrar a la oficina» (tarjeta del agente y «Vista interior»), con barra ◀ ▶ para pasar de oficina en oficina y «Salir» (o Esc). Escritorio con 3 monitores con pantallas propias de su rol, teclado, ratón, lámpara, teléfono, plantas; estante con libros, archiveros, perchero, bebedero, sofá con mesa, pizarra con notas, reloj, luces de techo. Jarvis: «entra a la oficina de Cotizaciones» / «sal de la oficina».
- Voz en el teléfono: botón «Probar voz» (pestaña Sistema) y aviso «Toca aquí para activar la voz» en pantallas táctiles; si el navegador no deja hablar dice el motivo (sin voces, modo silencio, otra app) y a dónde abrirla.
- [x] La torre ahora es una nave lista para despegar: cono de proa, 4 propulsores en las esquinas con aletas, bandas doradas y llamas encendidas, torre de lanzamiento con brazos y luz de aviso, y vapor en la base. A través del cristal se siguen viendo los trabajadores en sus oficinas.
- [x] Uniforme de la compañía para las personas: chaqueta oscura con cuello y cierre dorados, franja del color de su área, logo EVR en el pecho, la espalda y los hombros.
- [x] El anexo de Propiedades es una nave pequeña conectada al piso 12 (ventanillas iluminadas, aletas, motor, cúpula de cristal sobre la mesa holográfica del mapa).
- [x] Plataformas en las 4 esquinas de la ciudad: cada 20–40 s despega una nave rumbo a la Tierra con estela de fuego y vuelve a cargarse.
- [ ] Revisar en tu teléfono que la nave y los despegues se vean fluidos (en teléfono la calidad baja automáticamente).
- [x] Modo «🚶 Caminar»: entras a pie a cualquier piso de la torre y a la nave anexo, en primera persona.
  - Computadora: W A S D o flechas para caminar, arrastrar para mirar, clic en el piso para ir ahí, E para hablar, R / F para subir o bajar de piso, Esc para salir.
  - Teléfono: círculo (joystick) para caminar, arrastrar para mirar, tocar el piso para ir ahí, tocar a una persona para hablar.
  - Plano del piso en vivo (dónde estás tú, el escritorio y cada persona por color de estado), ▲ ▼ para cambiar de piso como elevador, «Ir al anexo» y la pasarela de cristal del piso 12 se pueden caminar.
  - Al acercarte a alguien aparece «Hablar con …»: te saluda, dice lo que está haciendo y abre su ficha con sus tareas.
  - Ni las paredes ni las personas se atraviesan. El tablero de propiedades del anexo se lee bien desde adentro.
  - También por voz o texto a Jarvis: «camina por el piso de Correo», «recorre la nave», «deja de caminar».
- [x] Entrar a cada piso es una habilidad de todos los agentes (guardada en la memoria de la torre como «Recorrido 3D con GPS interior»):
  - Tocar exactamente a la persona o robot en la torre te mete a su piso, frente a él, y abre su pantalla.
  - GPS interior: «¿a quién visitas?» + «Llévame». Flechas doradas en el piso, elevador de cristal en el centro de cada piso que sube o baja solo, y también te lleva por la pasarela a la nave anexo.
  - Pantalla holográfica de cada agente: qué está haciendo (con barra de avance), por qué, próximas tareas, cómo mejorar, habilidades, y un cuadro para preguntarle lo que quieras (responde con Claude si está disponible).
  - Jarvis: «llévame con Cobros», «guíame al anexo».
- [x] Jarvis siempre responde al abrirlo (te saluda y te dice lo más importante) y pide permiso del micrófono para escucharte enseguida. Si el micrófono está bloqueado, te lo dice y puedes escribirle.
- [x] Al tocar a una persona se detecta su cuerpo real, no el de la persona del piso de arriba.
- [x] Oportunidades busca y descarta solo (lun–sáb 8:23 y 15:23, hora de Chicago):
  - Busca en Zillow, Redfin, Realtor, Homes.com, HAR, subastas, HUD, HomePath, FSBO, etc., y verifica cada dirección en qué plataformas aparece y con qué estado.
  - Guarda en cada casa: días en el mercado, estado (activa / pendiente / vendida / fuera del mercado), fuentes con enlace, puntaje de posibilidad de compra (0–100), ARV / reparación / oferta máxima estimados con comparables, posibilidades de compra y estrategias de valor.
  - Descarta solo las vendidas o fuera de criterio (con el motivo), y las puedes ver con «Ver descartadas por el agente».
  - Solo te avisa en la bandeja las de puntaje 60 o más. Confirmar «real y off-market» sigue siendo solo tuyo.
  - Red de la nube: se permitieron www.redfin.com y www.hudhomestore.gov, pero Redfin bloquea el acceso automático, así que el agente usa la búsqueda web.
- [x] La torre te llama «Nesty» (bienvenida, saludos y Jarvis) y los robots que necesitan ayuda te llaman «Hey bro».
- [x] Reactor de fusión IA en una isla industrial flotante a la orilla de la ciudad (zona de bots, separada de la comunidad de agentes):
  - Cúpula de cristal con tokamak, bobinas doradas y plasma cuya potencia sube con los agentes que están trabajando.
  - Dos torres de enfriamiento con vapor, y un conducto de energía elevado con pulsos de luz hasta la torre.
  - Zona de obra con andamios, grúa y 4 bots soldando. Cada módulo que terminan enciende un nodo más de la red de energía en las azoteas, así que la ciudad va creciendo.
  - Se toca en 3D o con «☢ Reactor de energía» en Más herramientas, y Jarvis responde a «estado del reactor».
- [x] Oportunidades busca casas ANTES del MLS cada 4 horas, todos los días:
  - Lee los avisos públicos de remate del Condado de Collin (`integraciones/collin_foreclosures.cjs`). Hoy hay 353 avisos, 77 de ellos en McKinney, Plano y Frisco.
  - Revisa también remates por impuestos y del condestable, HUD, HomePath, subastas, FSBO, «coming soon» y herencias.
  - Calcula la mejor oferta por casa y deja en la bandeja un borrador de carta al dueño. La carta NO se envía sin tu «sí».
  - Cada casa antes del MLS muestra «🔔 Antes del MLS · subasta <fecha> (en N días)».
  - «⬆ Importar lista CSV» sirve para las listas de PropStream u otras; el agente las investiga primero.
  - PropStream es de pago ($99, $199 o $699 al mes). El agente no entra con contraseñas: si te suscribes, exportas el CSV y lo subes a la torre.
- [x] Zona de bienestar en cada piso: caminadora con cinta animada y consola «EVR FIT», banco de pesas con rack, barra y mancuernas, estera de yoga con pelota, dos sillones, mesa, planta y EVR TV con el estado de la torre en vivo.
  - En modo Caminar te acercas y usas «🏃 Usar la caminadora / 🏋 Pesas / 🧘 Estirarte / 🪑 Sentarte» (o la tecla Q). Cuenta tiempo, km, repeticiones y kcal; para salir, «⏹ Terminar» o caminas.
  - Tocar el equipo desde la torre te lleva a ese piso a usarlo. Jarvis: «quiero hacer pesas», «a correr», «siéntate».
  - Los agentes «en espera» toman descansos solos: corren, hacen pesas, se estiran o se sientan a ver la TV.
- [x] Frase motivacional de crecimiento:
  - Una frase del día cambia cada día; Jarvis la dice al darte la bienvenida y aparece en una tarjeta dorada.
  - Cada vez que abres a Jarvis te dice otra frase.
  - El agente de Oportunidades agrega una frase de bienes raíces al saludarte.
  - La EVR TV de cada piso muestra la frase del día.
- [x] Gimnasio EVR en la planta baja de la nave anexo, con el **Coach EVR** (instructor con uniforme, banda y silbato) que hace jumping jacks y sentadillas y explica en su pantalla la rutina del día.
  - El panel «🏋 Coach» tiene tus datos y tres objetivos: ganar músculo, recuperación e hidratación (bajar retención de líquidos), o quemar grasa. Arma:
    - calorías, proteína, carbohidratos, grasa y agua;
    - rutina semanal de 3 a 6 días con series;
    - menú del día de 5 comidas (7 menús que rotan);
    - checklist (entrenamiento, comidas, sueño), vasos de agua y racha;
    - preguntas al coach.
  - Recordatorios: tarea diaria 5:55 a. m. (Chicago) con rutina, menú y agua al teléfono; con la torre abierta, aviso de agua cada 90 min y el resumen del coach al entrar.
  - Jarvis: «cuál es mi rutina», «coach», «dieta».
- [x] **Torre Bio-Fit** (tercera torre): el Coach se mudó del anexo a su propia torre futurista en una isla con puente de luz. Tiene niveles hexagonales que giran, doble hélice de ADN, corona con pulso cardiaco y planta baja con gimnasio y zona de recuperación (cápsulas, camilla, estación de hidratación y escáner corporal).
  - El Coach ahora viste ropa deportiva: playera técnica turquesa, pants negros, tenis blancos, banda y muñequeras.
  - Panel «🧬 Coach»: nuevo **Seguimiento** (registro de peso, gráfica, tendencia semanal y ajuste automático de calorías; IMC y grasa estimada), botón **Escaneo corporal** que anima el escáner en la torre, y **Tratamiento de recuperación** según tu objetivo, con casilla diaria.
  - Tarea diaria 5:55 a. m.: ahora lee tu peso, sugiere ajustes y los domingos da un balance semanal.
  - Es guía general de ejercicio, no consejo médico.
- [x] **Dron EVR**: botón «🚁 Dron», tocar el dron estacionado junto a la torre o decirle a Jarvis «súbete al dron». Nesty va montado y la cámara lo sigue por detrás.
  - Computadora: W S avanzar, A D girar, E Q subir y bajar, Shift turbo, arrastrar para apuntar, clic o Espacio para disparar, Esc para bajar.
  - Teléfono: círculo para volar, ▲ ▼ altura, 🔥 Disparar, ⚡ Turbo; tocar la pantalla también dispara.
  - Blancos: 14 drones de práctica rojos (hologramas) que explotan y reaparecen; marcador, altura y velocidad en pantalla; asistencia de puntería cerca de la mira. No choca con edificios ni la torre.
- [x] **Guerra entre dos planetas** en el fondo Espacio: planeta rojo contra planeta azul, con escudos que destellan, naves en órbita, misiles con estela, intercepciones, rayos láser entre naves y explosiones. Botón «⚔ Guerra» en el dron apunta hacia allá; Jarvis: «muéstrame la guerra».
- [x] **Laboratorio EVR · Fábrica de agentes** (isla propia con puente): línea de ensamblaje con brazos robóticos que arman robots (piernas, torso, cabeza, pintura y prueba), chispas de soldadura, bahía de reparación, cámara de pruebas, ingeniero con bata y goggles, y pantalla gigante con las noticias del día.
  - Panel «🧪 Lab»: noticias de IA y de economía con enlace a la fuente y qué significan para el negocio; taller de robots (los que tienen falla primero, con diagnóstico); fábrica de agentes («¿Qué necesitamos automatizar?» propone solo lo que hace falta, con conexiones de solo lectura y pruebas antes de activar; tú apruebas o descartas); pregúntale al ingeniero.
  - Tarea diaria 6:20 a. m. (Chicago): busca 5 noticias de IA y 5 de economía, las guarda en el laboratorio y te manda el resumen al teléfono. Los lunes revisa si hace falta un agente nuevo (máximo 1 propuesta; nada se activa sin tu «sí»).
  - Jarvis: «abre el laboratorio», «cuáles son las noticias».
- [x] **Voz de hombre más natural**: Jarvis elige la mejor voz de hombre en español (prefiere las «Natural/Online/Mejorada»); cada especialidad tiene su propia voz cuando el equipo trae varias, y su propio ritmo y tono. Selector «Voz de Jarvis» en Sistema y comando «cambia la voz».
  - Las palabras se marcan mientras habla, en la burbuja de voz y en el recuadro donde aparece la respuesta (Jarvis, pantallas de agentes, Coach y Laboratorio).
  - Las voces dependen del navegador: en la computadora, Microsoft Edge trae voces naturales de hombre (Jorge, Gerardo, Alonso); en iPhone se descarga «Jorge (mejorada)» en Ajustes › Accesibilidad › Contenido leído › Voces.
- [x] **Oficina Postal** (piso 13 de la torre): agente nuevo que recibe el correo y lo filtra. Botón «📮 Postal», tocar la oficina o decirle a Jarvis «oficina postal» / «dónde está mi NEO».
  - En 3D: pared de casilleros con cartas de colores (rojo urgente, dorado clientes, azul informativo), mesa de clasificación con cajas urgente/clientes/basura, la caja del robot NEO sobre una tarima, y un tablero con los contadores del día y el estado de NEO (se lee dentro y desde afuera).
  - Panel: seguimiento diario del robot NEO (estado, fecha de entrega, último correo de 1X, borrador para preguntar la fecha); lo que llegó; «Para atender primero» con resumen, por qué está arriba y borrador de respuesta (copiar, reescribir con tu tono, abrir en Gmail, marcar atendido); lo que se tiró para que lo revises; reglas y objetivos que le enseñas.
  - Solo lectura: Gmail se lee, nunca se envía, borra, archiva ni etiqueta; los borradores viven en la Torre y los envías tú.
  - Corre solo a las 6:40 a. m. y 3:40 p. m. (Chicago) dentro de esta sesión de Claude Code, que es la que tiene Gmail conectado. Las rutinas que crea Claude no pueden llevar Gmail; si quieres que corra aparte, créala en Rutinas de claude.ai con Gmail conectado y pega el texto de la tarea «Oficina Postal EVR».
  - Primera revisión real (15-nov): 50 correos, 2 asuntos urgentes (cierre de 3112 Parkside Dr a más tardar el 24-nov y un 2º aviso de biBERK), 3 posibles trabajos de Nextdoor, NEO sin fecha de entrega.
- [x] **Jarvis: logo de partículas.** El círculo con cara se cambió por una nube de mini partículas (esfera con anillo orbital) en la esquina, en el encabezado del informe y sobre la torre (el emblema de la corona y el techo hecho de ~2,600 partículas que siempre mira a la cámara). Al hablar las partículas se agitan con cada palabra y cambian a dorado; al escuchar se contraen; con alerta se ponen rojas.
- [x] **Jarvis: motor, conectores e integridad** (Sistema › «Jarvis · motor, conectores e integridad»):
  - Motor: Claude (rápido, y sube a más profundo solo cuando la pregunta es de análisis), Claude profundo, o solo local (reglas y datos de la torre, sin Claude). Un modelo de código abierto no se puede ejecutar dentro de una página (pesa gigas y no hay dónde bajarlo); el respaldo es el motor local.
  - Conectores de solo lectura: Gmail (buscar y leer), Google Calendar (ver citas) y Google Drive (buscar nombres de archivos). Cada uno hace una lectura mínima de prueba antes de usarse; la lista de herramientas permitidas está fija en la torre y no incluye enviar, crear, cambiar ni borrar. Jarvis: «busca correos de 1X», «qué citas tengo esta semana», «busca en Drive permisos».
  - Respuestas basadas en datos: Jarvis ahora recibe fecha y hora, tareas, recados, propiedades, correo filtrado, NEO, noticias del laboratorio, coach y estado de los conectores, y tiene 16 herramientas nuevas de lectura (detalle de agente, tareas, recados, memoria, noticias, Oficina Postal, Laboratorio, dron, guerra, voz, conectores, integridad, correo, calendario, Drive).
  - Integridad: botón «Revisar la integridad de Jarvis» y comando de voz «revisa tu integridad»: herramientas sin repetir ni incompletas, ninguna que envíe, apruebe, toque cobros o borre, cada agente con piso 3D, voz, alerta y ficha, lectura de datos y estado de base de datos, motor y conectores.
  - Conectores de tu cuenta que NO se activaron en Jarvis: Canva, HubSpot, Slack, Instagram, Metricool, Windsor.ai, Higgsfield y Credit Karma (pueden publicar, enviar o mover datos); Stripe necesita reconectarse; Microsoft 365 y Square sin terminar. Se pueden agregar solo para leer, uno por uno.
  - Mover tu computadora no se puede desde una página: hace falta la app de escritorio de Claude con la skill computer-use.

  - Es guía general, no consejo médico.
- [ ] REVISAR: la tarea «Ili calls to calendar» (desactivada) tiene una llave de Bland.ai escrita en sus instrucciones. Revocarla en Bland.ai y quitarla de la tarea.
- [ ] Probar el modo Caminar en tu teléfono y decirme si la velocidad y el joystick se sienten cómodos.

## «Hola Jarvis» · micrófono siempre atento · solo dueño · candado
- Micrófono atento por defecto (botón «Atento: sí/no» en el panel de voz). Basta decir «Hola Jarvis» (acepta variantes: yarvis, jarbis…) y luego la orden; durante ~15 s de conversación no hace falta repetir el nombre.
- Pantalla de Jarvis (`#jvScreen`): muestra lo que pediste y la respuesta con karaoke, y abre el piso/panel correspondiente.
- Aviso «Toca aquí una vez» si el navegador aún no dio permiso de micrófono.
- Solo el dueño: capacidad `user` (`isOwner()`); si no es el dueño, Jarvis y el micrófono quedan apagados.
- Candado opcional en el dispositivo (Sistema › Seguridad): código 4–8 dígitos (solo huella SHA-256 con sal), bloqueo por inactividad, 5 intentos y espera de 30 s, voz «bloquea la torre».
- Acceso real = menú Compartir de claude.ai en «Solo yo». El candado no lo reemplaza.
- Probado con wake.js (23 comprobaciones) + regresión.

## «Hey Jarvis» · recorrido paso a paso
- Palabra clave cambiada a **«Hey Jarvis»** (también acepta «Hola Jarvis», «Oye Jarvis» y variantes de pronunciación).
- Decir solo «Hey Jarvis» inicia una conversación: Jarvis saluda y narra, paso a paso, todo lo que ha pasado en la torre (panorama de agentes, desde tu última visita, alertas, Oficina Postal y NEO, Laboratorio y noticias, tareas y bandeja, oportunidades). Cada paso se muestra en la pantalla de Jarvis con karaoke.
- Durante el recorrido: «siguiente» salta, «repite» repite el paso, «para» lo detiene; cualquier otra pregunta lo detiene y se responde. También se activa con «qué ha pasado», «ponme al día», «paso a paso».
- Probado con wake.js (recorrido completo, siguiente, repite, para, reinicio) + regresión.

## DUET · el agente que resume y entrega toda la ciudad
- Tarea programada «DUET EVR» (8:27 a. m. y 5:27 p. m., hora de Chicago): lee la base de la torre (agentes, correo y NEO, obras, tareas y recados, oportunidades, Lab y Coach), escribe un solo documento `duet/today` y manda un resumen corto al teléfono.
- En la torre: caja «DUET · resumen de la ciudad» en Sistema; Jarvis lo lee por voz con «dime lo de DUET» o «resumen del día»; y el recorrido de «Hey Jarvis» empieza con el resumen de DUET.
- Solo lee y escribe `duet/today`; no envía nada a nadie. Probado con `pruebas`-equivalente duet.js (caja, XSS, voz, recorrido).

## Agentic OS · todo lo de Claude y los agentes en un solo lugar
- Botón **🧠 Agentic OS** (y voz: «Hey Jarvis, abre Agentic OS»): panel con salud del sistema, los 13 pisos (estado, última acción, tareas y recados), rutinas de Claude (horario, modelo, última y próxima corrida, en pausa o con falla), conexiones MCP (solo lectura), motor de Jarvis y modelos, consumo de tokens, skills enseñadas y el último resumen de DUET.
- El inventario de rutinas (`os/inventory`) lo mantiene el **Latido de la torre** (cada hora): lee la lista de tareas programadas (solo metadatos, sin prompts ni claves). Una tarea nueva con su propia sesión no puede leer las tareas porque no tiene la conexión de Claude Code Remote; por eso se reutilizó el Latido, que ya la tiene.
- Campo `notes` (observaciones de Claude: llaves expuestas, rutinas duplicadas, horarios en UTC, etc.) se escribe a mano y el Latido no lo toca.
- El recorrido de «Hey Jarvis» incluye un paso de Agentic OS; Jarvis tiene la herramienta `open_agentic_os`.
- Probado con `os.js` (13 comprobaciones: panel, rutinas con falla y en pausa, XSS, voz, cierre al abrir otro panel, recorrido).
- Pendiente por decidir: hacerlo un piso 14 en 3D (hoy es un panel; un piso nuevo toca el conteo de 13 agentes en todo el código y las pruebas).

## Energía → Agentes: la línea ya no vuela por el aire
- Se quitó el conducto aéreo (82 m de alto). Ahora la energía va por una **línea superconductora subterránea bajo vidrio**: sale del núcleo del reactor, cruza la calzada, rodea la ciudad por fuera y entra por la avenida más cercana (363 m en la ciudad actual), con abrazaderas doradas cada 9 m, estaciones de empalme con baliza y pulsos de energía y de datos.
- **Subestación criogénica** junto a la torre (transformadores, tanques criogénicos con vapor y 8 celdas de estado sólido que se encienden según la potencia) y un **riser** vertical con un **breaker por piso**: cada punto cambia de color según el estado del agente (cian trabajando, ámbar atención, rojo falla).
- Botón **⚡ Energía → Agentes**: panel con la producción simulada (MW) y el consumo por piso (kW), el camino de la energía en 5 pasos con botones «Ver» que acercan la cámara (reactor, línea, subestación, riser, cima; el panel se esconde y aparece «Volver al panel de energía») y las **suposiciones del futuro** (hoy, 2030, 2035–2040, 2045, 2050+, cada una marcada como tendencia, suposición o especulación).
- Voz: «Hey Jarvis, cómo llega la energía a los agentes», «futuro de la energía»; herramienta `open_energy`; el recorrido de «Hey Jarvis» tiene un paso de energía.
- Probado con `energy.js` (18 comprobaciones) + regresión. Las cifras de MW y kW son simuladas.

## Bitácora de propiedades · edificio redondo en el centro de la ciudad
- Edificio redondo de vidrio (3 pisos, cúpula y una casa holográfica que gira) en la ciudad, con una casita por propiedad y su dirección; se toca para abrir la bitácora. Botón **📒 Bitácora** y voz.
- Propiedades iniciales: **2405 Landership** (Remodelada) y **3112 Parkside Dr** (Comprada; dictada como «Park Slate», anotada como Parkside Dr como en los correos del título).
- Por propiedad: **Resumen** (gastado, días de trabajo, personas, materiales, presupuesto vs gastado, compra + remodelación y ganancia estimada), **Bitácora** (paso a paso; se escribe, se dicta con 🎙 o se dice a Jarvis), **Hoja** (tabla editable tipo Excel con total; descargar `.csv` para Excel, copiar/pegar desde Excel), **Croquis** (dibujo a mano con dedo/ratón y plano automático desde «Cocina 12x14») y **Datos** (estado, fecha y precio de compra, presupuesto, valor después de remodelar).
- Voz: «Hey Jarvis, anota en la bitácora de Landership que pagué 300 dólares a Juan por 6 horas de plomería»; «resumen de Parkside»; «borra lo último de la bitácora».
- Guardado en la base de la torre: colecciones `bit_props` y `bit_log`. Solo el dueño escribe.
- Probado con `bit.js` (19 comprobaciones).

### Bitácora · verificación de todos los botones (v62)
- Se probaron los 36 puntos de `bitall.js`: abrir/cerrar, ver el edificio, elegir casa, 5 pestañas, ＋ Propiedad, guardar datos, escribir/dictar/guardar pasos, **✎ modificar** y cancelar, × borrar, **＋ Marcar hoy como día de trabajo**, hoja (filtro, ＋ Fila, editar celdas, × fila, descargar `.csv`, todas las casas, copiar, pegar desde Excel), croquis (colores, borrador, guardar, limpiar, cuartos y plano), resumen con varios días, voz, borrar propiedad con confirmación, volver a abrir (persistencia) e invitado sin permiso de escribir.
- **Fallo real encontrado y arreglado:** con Jarvis en modo «atento», el botón 🎙 de dictado no hacía nada (el texto se ignoraba). Ahora detiene la escucha atenta, dicta y la devuelve.
- Nuevo: ✎ para modificar cualquier paso en la Bitácora, botón de «día de trabajo de hoy», y límite de tamaño del croquis para que quepa en la base.

## Dron en modo Sport y comandos en vivo en los planetas (v71)
- **🏎 Modo Sport del dron** (botón en la barra del dron, tecla **F**, o «modo sport» por voz): vuelas hacia donde miras (también subes y bajas con la mira), hasta ~380 km/h (~610 con turbo), giro más ágil, alabeo marcado, cámara que se aleja, campo de visión que se abre con la velocidad, vibración y líneas de velocidad. El modo normal no cambia.
- **Comandos en vivo en los planetas**: al tocar un planeta (Tierra, Marte, Saturno, Júpiter, Neptuno, Venus, Sol) aparece una consola «● EN VIVO» con los comandos que los agentes le mandan a la ciudad (notas de memoria, alertas, tareas, obras, publicaciones, energía y el estado de cada agente), y un rayo de paquetes de datos viaja del planeta a la torre. Se arma con los datos reales de la torre.
- Probado con Playwright (Chromium con renderizado por software): consola, rayo, Sport on/off con F y con el botón, velocidad y efectos.
- **Gráficos**: no se usó KitBash3D. Su sitio no es accesible desde este entorno y sus modelos de calidad son de pago o con licencia que no permite redistribuirlos dentro de una página; además pesan demasiado para una sola página. Todo lo nuevo es procedural y gratis. Si quieres modelos reales, las fuentes gratuitas con licencia CC0 son Quaternius, Kenney y Poly Haven.

## Intro con Jarvis, calidad ultra y toma del universo (v72)
- Al abrir la torre ya **no aparecen todos los carteles**: se ve una **toma de todo el universo** (la ciudad como un disco con los planetas alrededor) y **Jarvis cuenta el resumen** con subtítulos. Solo aparece, uno por uno, lo que **hay que arreglar o revisar** (la cámara se acerca a ese agente y se abre su ficha). Al terminar vuelve la vista normal y Jarvis queda minimizado.
- Botones **Saltar intro** y **No volver a mostrar**; **🎬 Intro** la repite cuando quieras. Sin voz, avanza sola con subtítulos.
- La niebla se adapta a la distancia para que la ciudad se vea desde lejos.
- **Calidad: ultra (nítida)** en el botón de calidad: dibuja a 2.5–3x de resolución en pantallas potentes (más nitidez, más consumo).
- Probado con Playwright: la intro corre y termina, saltar, repetir, no volver a mostrar, y la toma del universo. No se probó la fluidez en una tarjeta gráfica real.
- Nitidez «tipo KitBash3D»: esos modelos no se pueden incrustar (el sitio no es accesible desde este entorno y la licencia no permite redistribuirlos). Para ese nivel habría que bajar un kit gratuito, convertirlo a un archivo ligero y cargarlo aparte.
