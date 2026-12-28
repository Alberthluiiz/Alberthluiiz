// Todo el contenido de los gráficos. Cambia algo aquí y ejecuta: node generador/generar.mjs
export const USUARIO = 'Alberthluiiz';

export const PORTADA = {
  nombre: 'Luis Guillén',
  cargo: 'Desarrollador de Software | Java · Web',
  frases: ['Tecnólogo Superior en Desarrollo de Software', 'Java · MVC · DAO · Maven', 'React · JavaScript · HTML · CSS', 'Buscando mi primera oportunidad laboral', 'Aprendiendo algo nuevo cada día'],
  celulares: ['yausig-churikuna', 'catalogo-ropa'],
};

// La versión de celular parte las líneas largas.
export const CODIGO = [
  'public class LuisGuillen {',
  '    String titulo      = "Tecnólogo Superior en Desarrollo de Software";',
  '    String ubicacion   = "Quito, Ecuador";',
  '    String[] stack     = {"Java", "JavaScript", "React", "HTML", "CSS", "PHP / Laravel"};',
  '    String[] conceptos = {"POO", "MVC", "DAO", "Concurrencia", "Clean Code"};',
  '    String buscando    = "Mi primera oportunidad como Desarrollador Junior";',
  '    String hobbies     = "Fútbol · Música · Series y anime";',
  '}',
];
export const CODIGO_MOVIL = [
  'public class LuisGuillen {',
  '  String titulo =',
  '    "Tecnólogo en Desarrollo de Software";',
  '  String ubicacion = "Quito, Ecuador";',
  '  String[] stack = {',
  '    "Java", "JavaScript", "React",',
  '    "HTML", "CSS", "PHP / Laravel"};',
  '  String[] conceptos = {',
  '    "POO", "MVC", "DAO", "Clean Code"};',
  '  String buscando =',
  '    "Mi primera oportunidad Junior";',
  '  String hobbies =',
  '    "Fútbol · Música · Series y anime";',
  '}',
];

// Capturas: generador/capturas/<id>.webp, tomadas a 390 px de ancho. `barra` es el color de la barra de estado.
export const APPS = [
  { id: 'yausig-churikuna', barra: '#F8F3EA', titulo: 'Yausig Churikuna', tipo: 'Cliente real', color: '#FF3B30', texto: ['Tienda de ropa indígena en', 'Quito, con pedido por WhatsApp', 'y panel propio para la dueña.'], tec: ['React', 'Supabase', 'Zustand'] },
  { id: 'compras-notas', barra: '#E8EDF8', titulo: 'Compras y Notas', tipo: 'App a medida', color: '#34C759', texto: ['Suma la compra del súper', 'mientras la haces y calcula', 'cuánto dinero llevar.'], tec: ['React', 'Vite', 'node:test'] },
  { id: 'catalogo-ropa', barra: '#F7F6F3', titulo: 'Catálogo de ropa', tipo: 'Plantilla', color: '#5856D6', texto: ['Filtros por talla, color y', 'precio, tallas agotadas y', 'pedido por WhatsApp.'], tec: ['React', 'Vite', 'CSS'] },
  { id: 'barberia', barra: '#F7F5F3', titulo: 'Página de barbería', tipo: 'Plantilla con turnos', color: '#FF9500', texto: ['Servicios, equipo y turnos que', 'respetan el horario del local.', 'Aviso por WhatsApp.'], tec: ['React', 'Vite', 'JSON-LD'] },
];

export const VERSIONES = [
  ['MainContactApp', 'Versión base del gestor'],
  ['GestionDeContacto', 'Mejor interfaz gráfica'],
  ['MVC · DAO', 'Arquitectura y concurrencia'],
  ['Maven', 'Dependencias y compilación'],
];

// Filas al estilo de Ajustes del iPhone. `logo` es una clave de logos.mjs.
export const FILAS = [
  { id: 'blackjack', titulo: 'BlackJack', texto: 'Juega contra la computadora', logo: 'JavaScript', color: '#FF3B30' },
  { id: 'buscaminas', titulo: 'Buscaminas', texto: 'El clásico, en consola', logo: 'Java', color: '#FF9500' },
  { id: 'tareas', titulo: 'Gestión de Tareas', texto: 'Con pilas y colas', logo: 'Java', color: '#34C759' },
  { id: 'liga', titulo: 'Sorteo de Liga', texto: 'Emparejamientos con recursividad', logo: 'Java', color: '#007AFF' },
  { id: 'inventario', titulo: 'Inventario y Ventas', texto: 'Sistema web de integración', logo: 'PHP', color: '#5856D6' },
  { id: 'javascript', titulo: 'Aprendiendo JavaScript', texto: 'DOM, asincronía y proyectos', logo: 'JavaScript', color: '#AF52DE' },
];

export const TECNOLOGIAS = [
  { titulo: 'Lenguajes', lista: ['Java', 'JavaScript', 'HTML', 'CSS', 'PHP', 'Python'] },
  { titulo: 'Frameworks y datos', lista: ['React', 'Laravel', 'Node.js', 'Bootstrap', 'Sass', 'Vite', 'Supabase', 'MySQL'] },
  { titulo: 'Herramientas', lista: ['Git', 'GitHub', 'Maven', 'Visual Studio Code', 'IntelliJ'] },
];

export const PILDORAS = [
  { id: 'disponible', texto: 'Disponible para trabajar', punto: '#34C759' },
  { id: 'quito', texto: 'Quito, Ecuador', punto: '#FF9500' },
  { id: 'portafolio', texto: 'Portafolio', principal: true },
  { id: 'correo', texto: 'Correo' },
  { id: 'linkedin', texto: 'LinkedIn' },
  { id: 'x', texto: 'X' },
];
