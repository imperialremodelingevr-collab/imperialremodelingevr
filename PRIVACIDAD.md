# Privacidad, consentimiento y seguridad — Imperial Remodeling EVR (28-nov-2026)

> No soy abogado y esto no es asesoría legal. Está hecho con las prácticas habituales de RGPD/ePrivacy y de las leyes de privacidad de EE. UU. (incluida la de Texas). Que un abogado lo revise antes de depender de ello: nadie puede prometer «cero errores» en materia legal.

## Qué quedó hecho en el código (y probado)
| Pedido | Estado |
|---|---|
| Bloquear rastreadores hasta que digan que sí | **Hecho.** Sin aceptar, no se carga Google, no se guarda la atribución (UTM) y `window.gtag` no existe. Probado: cero peticiones a Google antes de elegir. |
| Rechazar tan fácil como aceptar | **Hecho.** «Rechazar todo» y «Aceptar todo» están en la primera capa, mismo tamaño, color y tipografía. |
| No marcar nunca una casilla por defecto | **Hecho.** Analítica, marketing, mayoría de edad y marketing del formulario vienen sin marcar (probado). |
| Política de privacidad | **Hecha:** `/privacy` (inglés y español). |
| Recoger solo lo necesario | **Hecho.** Formulario: nombre, teléfono, correo, servicio, mensaje. El comprobante de consentimiento no lleva nombre, correo ni teléfono; la IP se guarda solo como huella con sal. Se quitó la IP en claro de los logs. |
| Marketing por separado | **Hecho.** Casilla opcional propia en el formulario, y «Marketing» separado de «Analítica» en el aviso de cookies. |
| Registrar quién aceptó y cuándo | **Hecho.** Guarda ID aleatorio, fecha/hora, elecciones, versión del aviso y huella de IP. En el navegador, en los logs de Vercel (`[consent]`) y —si activas Upstash— en almacenamiento duradero. El opt-in de marketing del formulario también se registra (huella del correo, no el correo) y llega en el correo al dueño con la fecha. |
| Permiso de un padre para menores | **Hecho a medias, a propósito:** el sitio es para adultos; el formulario exige marcar «Tengo 18 años o más, o un padre/tutor envía este formulario» y el servidor rechaza el envío sin ese dato. No se puede verificar la identidad de un padre por internet sin pedir más datos personales, lo que sería peor. |
| Descargar sus datos | **Hecho** para lo guardado en el navegador (botón «Descargar mis datos») y para lo guardado en el servidor mediante la solicitud de `/privacy#request` (respuesta en 30 días, confirmando identidad). |
| Borrarlo todo cuando lo pidan | **Hecho** el botón «Borrar todo lo guardado aquí» (instantáneo) y la solicitud de borrado (manual, ver abajo). |
| Borrado automático de datos viejos | **En el navegador:** la atribución caduca a los 30 días y la elección de consentimiento a los 12 meses. **En el servidor:** los registros de consentimiento se borran solos a los 3 años **si activas Upstash** (usa `EX`). Los correos del formulario no se borran solos: ver «Lo que debes hacer tú». |
| Lista de subencargados | **Hecha** en `/privacy`: Vercel, Resend, Google (solo con consentimiento) y Upstash (opcional). |
| Cifrado | HTTPS con HSTS en todo. El cifrado en reposo lo hacen Vercel, Resend y Upstash; este sitio no guarda bases de datos propias. |
| Avisar de brechas en 72 horas | Está en la política. Procedimiento abajo. |

## Lo que debes hacer tú (no se puede hacer desde el código)
1. **Contratos de tratamiento de datos (DPA):** acepta/firma el de **Vercel** (se incorpora desde su panel/términos y trae las Cláusulas Contractuales Tipo), el de **Resend** (se pide desde su sitio) y los **Términos de Tratamiento de Datos de Google** (Analytics → Administrar → Configuración de datos → Recopilación de datos → aceptar). Si activas Upstash, el suyo también. Yo no puedo firmar contratos por ti.
2. **Google Analytics:** pon la retención de datos en **14 meses o menos** (Administrar → Configuración de datos → Retención de datos) y desactiva las señales de Google si aparecen.
3. **Registro duradero del consentimiento:** en Vercel agrega `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN` (base gratuita de Upstash) y `CONSENT_SALT` (texto largo y secreto). Sin eso el registro vive solo en los logs de Vercel, que se borran en poco tiempo.
4. **Datos en tu correo:** los formularios llegan a tu buzón. Borra contactos a los 24 meses (o configura una regla de retención en el correo) y atiende las solicitudes de `/privacy` en 30 días.
5. **Datos de la torre:** el repositorio es **público** y contiene `torre-de-control…/base-de-datos/respaldo-db.json` con direcciones de propiedades. Ponlo **privado** en GitHub (Settings → Danger zone) y borra ese archivo del historial si no debe verse.
6. **Revisión legal:** un abogado de Texas debe confirmar que la política refleja tu negocio (razón social, dirección postal, plazos).

## Si hay una brecha de datos (procedimiento)
1. **Contener** (hora 0): revocar claves en Vercel/Resend/Google, rotar `RESEND_API_KEY`, `CONSENT_SALT` y tokens.
2. **Evaluar** (primeras horas): qué datos, de quién, desde cuándo. Guardar los logs de Vercel.
3. **Avisar a la autoridad en menos de 72 horas** si hay afectados en la UE/Reino Unido y riesgo para ellos.
4. **Texas:** avisar a las personas afectadas sin demora y a más tardar en **60 días**; si afecta a **250 o más** residentes de Texas, avisar también a la Procuraduría General **en un máximo de 30 días** (Tex. Bus. & Com. Code §521.053; confirma plazos vigentes con tu abogado).
5. Documentar todo: qué pasó, qué datos, qué hiciste.

## Lista de seguridad: qué aplica a este sitio
El sitio es estático (React) con dos funciones de servidor (`/api/contact`, `/api/consent`, `/api/privacy-request`). **No tiene cuentas de usuario, contraseñas, panel de administración, base de datos propia, pagos ni subida de archivos**, así que varios puntos de la lista no aplican (no se inventa seguridad donde no hay nada que proteger).

| Punto | Resultado |
|---|---|
| Claves API fuera del navegador | ✔ Ninguna en el código del navegador (`VITE_GA_ID` es público por diseño). Búsqueda en todo el historial de Git: **0** secretos (Resend, OpenAI, Google, Telegram, GitHub, Slack, Stripe, claves privadas, JWT). |
| Proteger la base de datos / consultas parametrizadas | N/A: el sitio no tiene base de datos. Upstash (opcional) se usa por REST con token en variable de entorno, nunca en el navegador. |
| Forzar HTTPS | ✔ HSTS 2 años con preload + `upgrade-insecure-requests`. |
| Contraseñas con hash, enlaces de recuperación, cookies de sesión, CSRF | N/A: no hay sesiones ni contraseñas. Las funciones solo aceptan `POST` JSON desde el propio origen (CORS restringido) y no usan cookies, por lo que CSRF no aplica. |
| Validar formularios en el servidor | ✔ Longitudes, formato de correo y teléfono, lista cerrada de servicios, booleanos estrictos, honeypot. 17 pruebas automáticas. |
| XSS | ✔ React escapa por defecto, el HTML de los correos se escapa a mano y la CSP no permite scripts en línea. |
| Registrar y vigilar actividad sospechosa | ✔ Logs de `[security]` (honeypot, límites, validaciones) con IP como huella, no en claro. Vigila los logs de Vercel y activa alertas. |
| Rutas de administración | N/A: no existen. |
| Variables de entorno | ✔ Solo en Vercel; `.env*` ignorado por Git. Revisa que `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` y `CONSENT_SALT` estén en Production y no en Preview público. |
| Límite de peticiones | ✔ Por IP en las tres funciones (consentimiento 30/10 min, privacidad 4/h, contacto 5/10 min). Es por instancia: añade **Vercel Firewall → Rate limiting** para un límite global. |
| CORS | ✔ Solo `https://www.imperialremodelingevr.com`, el dominio sin www y subdominios `*.vercel.app` de vista previa. |
| Cabeceras de seguridad | ✔ HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP. |
| Límite de tipo y tamaño de archivos | N/A: no hay subida de archivos. |
| Verificar precios y pagos en el servidor | N/A: el sitio no cobra. |
| Modo depuración en producción | ✔ Los errores devuelven mensajes genéricos; solo se registra el nombre del error. |
| Dependencias vulnerables y paquetes sin uso | ✔ `npm audit`: **0** vulnerabilidades; las 5 dependencias se usan. |
| Archivos expuestos | ⚠ `respaldo-db.json` en el repositorio público (ver punto 5 arriba). Nada sensible en `public/`. |
| Claves comprometidas | ⚠ Del trabajo anterior: **revoca** el token de Telegram expuesto y la clave de Bland.ai que sigue escrita en el prompt de la tarea programada deshabilitada «Ili calls to calendar». Se revocan desde el panel de cada servicio; yo no puedo hacerlo. |

## Pruebas que se corrieron
- `api.test.mjs`: 17 comprobaciones de las funciones de servidor (origen ajeno, tipo de contenido, límite, validaciones, honeypot, mayoría de edad, opt-in de marketing sin correo ni IP en claro).
- `consent.test.js` (Playwright): 27 comprobaciones del aviso: cero peticiones a Google antes de elegir, mismo peso visual de aceptar y rechazar, casillas sin marcar, registro de quién/cuándo/versión, reabrir desde el pie, retirar el permiso, descarga y borrado de datos, formulario con casillas sin marcar.
