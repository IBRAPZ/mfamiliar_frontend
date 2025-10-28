# Historias de Usuario - Módulo Familiar

1. **Como familiar, quiero ver los datos personales y el resumen académico de mi estudiante, para estar informado sobre su progreso.**
   - Crear componente `TarjetaPerfilEstudiante.jsx`
   - Diseñar estructura visual con nombre, documento, grado y resumen académico
   - Conectar con `servicioEstudiante.js` para obtener datos reales
   - Mostrar spinner mientras se cargan los datos (useEffect + useState)
   - Manejar errores con mensaje visual si falla la carga
   - Aplicar estilos desde `familiar.module.css`

2. **Como familiar, quiero recibir alertas visuales con íconos y colores si mi estudiante tiene bajo rendimiento, para poder intervenir a tiempo.**
   - Crear componente `AlertaRendimiento.jsx`
   - Definir niveles de alerta (ej. bajo, crítico) en `alertLevels.js`
   - Mostrar íconos y colores según el rendimiento del estudiante
   - Integrar con datos del backend (`servicioEstudiante.js`)
   - Validar que se renderice solo si hay bajo rendimiento
   - Testear visualmente en móvil y escritorio

3. **Como familiar, quiero ver mensajes específicos si mi estudiante ha reprobado materias, para conocer los puntos críticos.**
   - Crear componente `MensajeMateriasReprobadas.jsx`
   - Obtener lista de materias reprobadas desde el servicio
   - Mostrar mensajes personalizados por materia
   - Aplicar estilos diferenciados para materias críticas
   - Validar que no se muestre si no hay materias reprobadas

4. **Como familiar, quiero que el acceso al perfil del estudiante sea una ruta protegida, para garantizar la privacidad de los datos.**
   - Crear componente `RutaProtegida.jsx`
   - Validar token o sesión activa antes de mostrar contenido
   - Redirigir a login si el usuario no está autenticado
   - Integrar con `rutasFamiliar.js` para proteger la vista
   - Testear comportamiento en navegador y consola

Notas adicionales:
- El frontend usa Vite + React + TailwindCSS.
- Endpoints backend esperados: POST /usuarios, POST /usuarios/login, GET /usuarios, GET /usuarios/{id}, GET /familiares
- Base URL del API: http://localhost:8080
