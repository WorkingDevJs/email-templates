# ✅ **CHECKLIST PARA PASAR EMAIL TEMPLATES A PRODUCCIÓN**

*(Preparación, QA, compatibilidad, infraestructura y mantenimiento)*

---

# 1) **Arquitectura y dependencias**

✔ Verificar que todos los templates usan la **misma librería de renderizado** (React Email, MJML, Handlebars, lo que toque).
✔ Congelar versiones:

* `@react-email/*`
* Tailwind (si se usa)
* Motor de envío (SendGrid, Resend, Postmark, AWS SES, Mailgun).
  ✔ Asegurar **entorno server-side estable** para renderizar los emails.
  ✔ Si usas imágenes:
* URL absolutas, públicas y con HTTPS.
* Ideal: CDN (Cloudflare, Vercel Blob, Supabase Storage, S3).

---

# 2) **Diseño y compatibilidad cross-client**

Los emails NO son HTML normal. La compatibilidad importa.

### Verifica en:

✔ **Gmail Web**
✔ **Gmail App iOS/Android**
✔ **Outlook Desktop (Win/Mac)**
✔ **Outlook Web**
✔ **Apple Mail**
✔ **Yahoo! Mail**

### Controla:

✔ Layout basado en **tablas**, no divs.
✔ Evitar CSS complejo:

* position: absolute
* flex/grid → usar tablas híbridas si es necesario
  ✔ Inline styles o soportados por React Email.
  ✔ Tipografías fallbacks (Arial, Helvetica, sans-serif).
  ✔ Limitar media queries (algunas apps móviles las ignoran).
  ✔ Evitar border-radius exagerado (Outlook lo rompe).

---

# 3) **Accesibilidad**

✔ Texto alternativo en imágenes (`alt=""`).
✔ Texto suficientemente contrastado.
✔ Tamaño mínimo de fuente: **14px**.
✔ Espaciados correctos (touch targets de 44px).
✔ Links con texto descriptivo.
✔ Semántica simple (tablas + párrafos).

---

# 4) **Internacionalización & personalización**

✔ Variables marcadas claramente (`{{name}}`, `${user.name}`, etc.).
✔ Fallbacks de variables para evitar roturas.
✔ Traducciones completas para todos los idiomas necesarios.
✔ Formatos de fecha/moneda adaptados según locale.
✔ Verificar que el servicio de envío soporta las variables.

---

# 5) **Carga de recursos (Imágenes, logos, iconos)**

✔ Todas las imágenes deben estar en **HTTPS público**.
✔ Comprimir imágenes (< 100kb ideal).
✔ Formatos aceptados por clientes: PNG / JPG / GIF.
✔ No usar SVG inline en emails (Gmail móvil rompe).
✔ Si usas SVG como URL, testear en Outlook.
✔ Todas las imágenes deben tener ancho y alto definidos.

---

# 6) **Modo oscuro**

✔ Usar colores que funcionen en modo claro/oscuro.
✔ Evitar texto negro puro (`#000` → usar `#111` o `#141414`).
✔ Fondo blanco → usar ligeramente “off-white” (`#fdfdfd`).
✔ Añadir `<meta name="color-scheme" content="light dark">` si el motor lo admite.
✔ Probar en Apple Mail (modo oscuro más agresivo).

---

# 7) **Testing y QA**

### Funcional

✔ Renderizar el email localmente (React Email dev server o tu motor).
✔ Asegurar que el contenido dinámico sustituye correctamente.
✔ Verificar links y botones.

### Visual

✔ Probar con herramientas:

* Litmus
* Email on Acid
* MailTrap Inbox Preview
* Resend Preview
  ✔ Comparar en clientes reales (especialmente Outlook Desktop).

### Tecnología

✔ Validar HTML (cerrar etiquetas, unicidad de IDs, inline styles).
✔ Tamaño final del correo < **102kb** (Gmail corta).
✔ Evitar JS, formularios, `<video>`, inputs.

---

# 8) **Envío & Deliverability**

✔ SPF configurado.
✔ DKIM firmado.
✔ DMARC definido.
✔ Custom domain para el sender.
✔ Enviar desde email corporativo válido.
✔ Usar un unsubscribe link en newsletters (obligatorio).
✔ Añadir dirección física en el footer (requisitos CAN-SPAM/GDPR).

---

# 9) **Monitorización**

✔ Logs del motor de envío (SendGrid, Postmark, SES…).
✔ Notificaciones de hard/soft bounces.
✔ KPIs mínimos:

* Tasa de entrega
* Aperturas
* Click-through
* Fallos de envío
  ✔ Activar Webhooks si el proveedor los soporta.
  ✔ Guardar la plantilla final en tu sistema (versión congelada).

---

# 10) **Versión y control de calidad**

✔ Versionar cada template (v1.0.0 → v1.0.1).
✔ “Freeze” de contenido antes de producción.
✔ Revisión de QA + revisión legal (si aplica).
✔ Revisión de marketing / copywriting.
✔ Añadir snapshot visual (captura) por cada cambio.
✔ Documentar:

* variables disponibles
* ejemplo de payload
* preview en local
* reglas del template (longitud, colores permitidos, logos)

---

# 11) **Preparación para producción**

✔ Migrar las plantillas al servicio de envío definitivo.
✔ Probar un envío real a:

* Gmail personal
* Outlook corporativo
* Apple Mail
  ✔ Confirmar que no entra en SPAM.
  ✔ Confirmar que las imágenes cargan.
  ✔ Confirmar que la personalización no rompe nada.
  ✔ Confirmar que los enlaces funcionan.

---

# 12) **Publicación**

✔ Marcar versión como “stable / production”.
✔ Registrar la fecha y responsable del release.
✔ Desplegar en entorno live.
✔ Activar tracking.
✔ Configurar alarmas mínimas:

* caída de envíos
* % de bounces altos
* tasa de spam reports

---

# 13) **Mantenimiento**

✔ Revisar trimestralmente la compatibilidad (clientes cambian).
✔ Actualizar versiones de librerías con cuidado.
✔ Auditar URLs rotas o assets movidos.
✔ Mantener snapshots visuales.
✔ Supervisar tasas de apertura tras cambios.
✔ Revisar modo oscuro cada vez que cambies colores.

---

# ⚡ RESUMEN RÁPIDO (para imprimir en la pared)

* Diseño email-safe
* Cross-client testing
* Accesibilidad
* Modo oscuro
* Variables y traducciones
* Imágenes en CDN
* HTML < 102kb
* SPF / DKIM / DMARC OK
* Testing en clientes reales
* Aprobación + versionado
* Monitorización activa
