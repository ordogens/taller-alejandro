//# Práctico

/*### 1. Gestor de tareas con estados
Crea una interfaz `Tarea` que tenga las propiedades: id, descripción, si está completada, y un estado que solo puede ser "pendiente", "en_progreso" o "finalizada".
Implementa una función que reciba una lista de tareas y devuelva solo aquellas que estén en progreso o pendientes.*/

console.log('1. Gestor de tareas con estados');

type EstadoTarea = 'pendiente' | 'en_progreso' | 'finalizada';

interface Tarea {
  id: number;
  descripcion: string;
  completada: boolean;
  estado: EstadoTarea
}
function filtrarTareas(tareas: Tarea[]): Tarea[] {
  return tareas.filter(tarea => tarea.estado === 'en_progreso' || tarea.estado === 'pendiente');
};

const tareas: Tarea[] = [
  { id: 1, descripcion: 'Estudiar TypeScript', completada: false, estado: 'pendiente' },
  { id: 2, descripcion: 'Hacer ejercicio', completada: true, estado: 'finalizada' },
  { id: 3, descripcion: 'Leer un libro', completada: false, estado: 'en_progreso' },
];

console.log(filtrarTareas(tareas));

/*### 2. Agrupación por tipo de transacción
Define un tipo `Transacción` que contenga el monto, el tipo ("ingreso" o "egreso") y la categoría.
Crea una función que reciba un arreglo de transacciones y retorne un objeto que contenga la suma total agrupada por tipo.
Ejemplo de salida esperada:
```json
{ ingreso: 350000, egreso: 180000 }
```*/

console.log('2. Agrupación por tipo de transacción');

type TypeTransaccion = 'ingreso' | 'egreso';

type Transaccion = {
  monto: number;
  tipo: TypeTransaccion;
  categoria: string;
};

function agruparTransacciones(transacciones: Transaccion[]): { ingreso: number; egreso: number } {
  const resultado = {
    ingreso: 0,
    egreso: 0,
  };

  transacciones.forEach((transaccion) => {
    if (transaccion.tipo === 'ingreso') {
      resultado.ingreso += transaccion.monto;
    } else if (transaccion.tipo === 'egreso') {
      resultado.egreso += transaccion.monto;
    } else {
      throw new Error(`Tipo de transacción desconocido: ${transaccion.tipo}`);
    }
  });

  return resultado;
};

console.log(agruparTransacciones([
  { monto: 200000, tipo: 'ingreso', categoria: 'salario' },
  { monto: 150000, tipo: 'egreso', categoria: 'alquiler' },
    { monto: 150000, tipo: 'ingreso', categoria: 'venta' },
    { monto: 30000, tipo: 'egreso', categoria: 'comida' },
]));

/*### 3. Sistema de notificaciones
Define una unión de tipos para representar notificaciones por email, SMS y push. Cada una debe tener propiedades distintas.
Implementa una función `enviarNotificacion` que reciba una notificación y ejecute una lógica distinta dependiendo del tipo (usando type narrowing).*/

console.log('3. Sistema de notificaciones');

type NotificacionEmail = {
  tipo: 'email';           
  destinatario: string;   
  asunto: string;
  mensaje: string;
};

type NotificacionSMS = {
  tipo: 'sms';
  numero: string;         
  mensaje: string;
};

type NotificacionPush = {
  tipo: 'push';
  dispositivoId: string;   
  mensaje: string;
};

type Notificacion = NotificacionEmail | NotificacionSMS | NotificacionPush;

const historialNotificaciones: Notificacion[] = [];

function enviarNotificacion(notificacion: Notificacion): void {
  historialNotificaciones.push(notificacion);

  switch (notificacion.tipo) {
    
    case 'email':
    
      console.log(`Enviando EMAIL a ${notificacion.destinatario}`);
      console.log(`Asunto: ${notificacion.asunto}`);
      console.log(`Mensaje: ${notificacion.mensaje}`);
      break;

    case 'sms':
      
      console.log(`Enviando SMS al número ${notificacion.numero}`);
      console.log(`Mensaje: ${notificacion.mensaje}`);
      break;

    case 'push':
     
      console.log(`Enviando PUSH al dispositivo ${notificacion.dispositivoId}`);
      console.log(`Mensaje: ${notificacion.mensaje}`);
      break;

    default:
   
      throw new Error('Tipo de notificación desconocido');
  }
}


enviarNotificacion({
  tipo: 'email',
  destinatario: 'usuario@correo.com',
  asunto: 'Bienvenido',
  mensaje: 'Gracias por registrarte en nuestro servicio.',
});


enviarNotificacion({
  tipo: 'sms',
  numero: '1234567890',
  mensaje: 'Tu código de verificación es 123456.',
});


enviarNotificacion({
  tipo: 'push',
  dispositivoId: 'abc123',
  mensaje: 'Tienes una nueva notificación.',
});

console.log('\nHistorial de notificaciones enviadas:');
console.log(historialNotificaciones);

/*### 4. Validación de formularios dinámicos
Crea una interfaz `CampoFormulario` con las propiedades: nombre, tipo ("texto", "numero", "email") y valor (que puede ser string o number).
Desarrolla una función que valide una lista de campos y devuelva los nombres de los campos inválidos según su tipo.*/

console.log('4. Validación de formularios dinámicos');

type CampoTipo = 'texto' | 'numero' | 'email';
type CampoValor = string | number;

interface CampoFormulario {
  nombre: string;
  tipo: CampoTipo;
  valor: CampoValor;
}


function validarCamposFormulario(campos: CampoFormulario[]): string[] {

  const camposInvalidos: string[] = [];

  campos.forEach(({ nombre, tipo, valor }) => {
    if (tipo === 'texto') {
      
      if (typeof valor !== 'string') {
        camposInvalidos.push(nombre);
      }
    } else if (tipo === 'numero') {
   
      if (typeof valor !== 'number') {
        camposInvalidos.push(nombre); 
      }
    } else if (tipo === 'email') {
      
      if (typeof valor !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
        camposInvalidos.push(nombre);
      }
    }
  });
  return camposInvalidos; 
}


const campos: CampoFormulario[] = [
  { nombre: 'nombre', tipo: 'texto', valor: 'Juan' },                 
  { nombre: 'edad', tipo: 'numero', valor: 30 },                      
  { nombre: 'email', tipo: 'email', valor: 'correo@ejemplo.com' },    
  { nombre: 'telefono', tipo: 'texto', valor: 1234567890 },           
];


const resultado = validarCamposFormulario(campos);

// Mostramos los campos inválidos en consola
console.log('Campos inválidos:', resultado);

//---

/*### 5. Historial de cambios de usuario
Modela un historial de cambios de un usuario, donde cada cambio puede ser de nombre, correo o contraseña.
Escribe una función que reciba una lista de estos cambios y devuelva un resumen con el número de veces que se cambió cada uno.*/

console.log('5. Historial de cambios de usuario');

type CambioTipo = 'nombre' | 'correo' | 'contraseña';

interface CambioUsuario {
  tipo: CambioTipo;
  fecha: Date;
}


function resumirCambiosUsuario(cambios: CambioUsuario[]): { nombre: number; correo: number; contraseña: number } {

  const resumen = {
    nombre: 0,
    correo: 0,
    contraseña: 0,
  };

  
  for (const cambio of cambios) {
 
    resumen[cambio.tipo]++;
  }
  return resumen;
}

const cambios: CambioUsuario[] = [
  { tipo: 'nombre', fecha: new Date('2023-01-01') },      
  { tipo: 'correo', fecha: new Date('2023-02-01') },     
  { tipo: 'contraseña', fecha: new Date('2023-03-01') },  
  { tipo: 'nombre', fecha: new Date('2023-04-01') },      
];


const resumen = resumirCambiosUsuario(cambios);

console.log(resumen); // { nombre: 2, correo: 1, contraseña: 1 }

/*### 6. Sistema de calificaciones por categoría
Crea una interfaz `Calificación` con estudianteId, materia, categoría ("tareas", "quices", "examen") y nota.
Escribe una función que calcule el promedio por categoría para un estudiante específico.*/

console.log('6. Sistema de calificaciones por categoría');

type CategoriaCalificacion = 'tareas' | 'quices' | 'examen';

interface Calificacion {
  estudianteId: number;
  materia: string;
  categoria: CategoriaCalificacion;
  nota: number;
}

function calcularPromedioPorCategoria(calificaciones: Calificacion[], estudianteId: number, categoria: CategoriaCalificacion): number {

  const calificacionesFiltradas = calificaciones.filter(
    (calificacion) => calificacion.estudianteId === estudianteId && calificacion.categoria === categoria
  );
  
    if (calificacionesFiltradas.length === 0) {
    return NaN;
    }
    
    const sumaNotas = calificacionesFiltradas.reduce((acumulador, calificacion) => acumulador + calificacion.nota, 0);
    
    const promedio = sumaNotas / calificacionesFiltradas.length;
   
    return promedio;
}

const calificaciones: Calificacion[] = [
    { estudianteId: 1, materia: 'Matemáticas', categoria: 'tareas', nota: 8 },
    { estudianteId: 2, materia: 'Matemáticas', categoria: 'tareas', nota: 6 },
    { estudianteId: 1, materia: 'Ciencias', categoria: 'tareas', nota: 10 },
    { estudianteId: 2, materia: 'Ciencias', categoria: 'tareas', nota: 7 },
    { estudianteId: 1, materia: 'Matemáticas', categoria: 'quices', nota: 7 },
    { estudianteId: 2, materia: 'Matemáticas', categoria: 'quices', nota: 5 },
    { estudianteId: 1, materia: 'Ciencias', categoria: 'quices', nota: 8 },
    { estudianteId: 2, materia: 'Ciencias', categoria: 'quices', nota: 6 },
    { estudianteId: 1, materia: 'Matemáticas', categoria: 'examen', nota: 9 },
    { estudianteId: 2, materia: 'Ciencias', categoria: 'examen', nota: 4 },
    { estudianteId: 1, materia: 'Ciencias', categoria: 'examen', nota: 9 },
    { estudianteId: 2, materia: 'Ciencias', categoria: 'examen', nota: 8 },
];

console.log(`Promedio de tareas del estudiante 1: ${calcularPromedioPorCategoria(calificaciones, 1, 'tareas')}`);
console.log(`Promedio de quices del estudiante 1: ${calcularPromedioPorCategoria(calificaciones, 1, 'quices')}`);
console.log(`Promedio de examen del estudiante 1: ${calcularPromedioPorCategoria(calificaciones, 1, 'examen')}`);
console.log(`Promedio de tareas del estudiante 2: ${calcularPromedioPorCategoria(calificaciones, 2, 'tareas')}`);
console.log(`Promedio de quices del estudiante 2: ${calcularPromedioPorCategoria(calificaciones, 2, 'quices')}`);
console.log(`Promedio de examen del estudiante 2: ${calcularPromedioPorCategoria(calificaciones, 2, 'examen')}`);

/*### 7. Control de stock con reglas personalizadas
Define una interfaz `Producto` que incluya id, nombre, cantidad y categoría ("alimentos", "tecnología", "papelería").
Crea una función que evalúe si un producto tiene bajo stock dependiendo de la categoría:
- alimentos: menos de 20 unidades
- tecnología: menos de 5 unidades
- papelería: menos de 50 unidades*/

console.log('7. Control de stock con reglas personalizadas');

type Categoria = 'alimentos' | 'tecnología' | 'papelería';

interface Producto {
  id: number;
  nombre: string;
  cantidad: number;
  categoria: Categoria;
}

// Función que determina si un producto tiene bajo stock según su categoría
function tieneBajoStock(producto: Producto): boolean {
  switch (producto.categoria) {
    case 'alimentos':
      return producto.cantidad < 20;

    case 'tecnología':
      return producto.cantidad < 5;

    case 'papelería':
      return producto.cantidad < 50;

    default:
      throw new Error(`Categoría no reconocida: ${producto.categoria}`);
  }
}

const productos: Producto[] = [
  { id: 1, nombre: 'Manzanas', cantidad: 15, categoria: 'alimentos' },
  { id: 2, nombre: 'Laptop', cantidad: 2, categoria: 'tecnología' },
  { id: 3, nombre: 'Cuadernos', cantidad: 60, categoria: 'papelería' },
  { id: 4, nombre: 'Galletas', cantidad: 25, categoria: 'alimentos' },
];

productos.forEach(producto => {
  if (tieneBajoStock(producto)) {
    console.log(`Bajo stock: ${producto.nombre} (${producto.categoria}) - ${producto.cantidad} unidades`);
  } else {
    console.log(`Stock suficiente: ${producto.nombre} - ${producto.cantidad} unidades`);
  }
});

/*### 8. Filtro avanzado de usuarios
Crea una interfaz `Usuario` con nombre, edad, estado activo y rol ("admin", "editor", "visitante").
Implementa una función que devuelva únicamente los usuarios que sean mayores de edad, estén activos y no tengan el rol de visitante.*/

console.log('8. Filtro avanzado de usuarios');

type RolUsuario = 'admin' | 'editor' | 'visitante';

interface Usuario {
  nombre: string;
  edad: number;
  activo: boolean;
  rol: RolUsuario;
}

function filtrarUsuarios(usuarios: Usuario[]): Usuario[] {
  return usuarios.filter(usuario =>
    usuario.edad >= 18 &&
    usuario.activo &&
    usuario.rol !== 'visitante'
  );
}

const listaUsuarios: Usuario[] = [
  { nombre: 'Carlos', edad: 25, activo: true, rol: 'admin' },
  { nombre: 'Lucía', edad: 17, activo: true, rol: 'editor' },       
  { nombre: 'Ana', edad: 30, activo: false, rol: 'editor' },        
  { nombre: 'Mario', edad: 22, activo: true, rol: 'visitante' },    
  { nombre: 'Elena', edad: 19, activo: true, rol: 'editor' },
];

// Obtenemos solo los usuarios que cumplen las condiciones
const usuariosFiltrados = filtrarUsuarios(listaUsuarios);

console.log('Usuarios válidos:', usuariosFiltrados);

/*### 9. Conversor de unidades tipado
Diseña una función que permita convertir entre distintas unidades de medida: "cm", "m", "km", "in" y "ft".
Usa un tipo unión para representar las unidades posibles y asegúrate de validar correctamente los valores de entrada y salida.*/

console.log('9. Conversor de unidades tipado');

type Unidad = 'cm' | 'm' | 'km' | 'in' | 'ft';

const aMetros: Record<Unidad, number> = {
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
};




function convertirUnidades(valor: number, desde: Unidad, hacia: Unidad): number {
  if (valor < 0) {
    throw new Error('El valor no puede ser negativo.');
  }
  if (!(desde in aMetros) || !(hacia in aMetros)) {
    throw new Error('Unidad no soportada.');
  }

  const enMetros = valor * aMetros[desde];    
  const convertido = enMetros / aMetros[hacia]; 

  return convertido;
}

const valor1 = convertirUnidades(100, 'cm', 'm');
console.log(`100 cm = ${valor1} m`);

const valor2 = convertirUnidades(2, 'km', 'm');
console.log(`2 km = ${valor2} m`);

const valor3 = convertirUnidades(10, 'ft', 'cm');     
console.log(`10 ft = ${valor3.toFixed(2)} cm`);

const valor4 = convertirUnidades(25.4, 'in', 'cm');   
console.log(`25.4 in = ${valor4.toFixed(2)} cm`);

/*### 10. Sistema de pagos con métodos variados
Modela un tipo `Pago` que tenga una propiedad `método`, que puede ser "tarjeta", "efectivo" o "transferencia".
Cada método requiere distintos campos:
- "tarjeta": número de tarjeta y CVV
- "transferencia": banco y número de cuenta
- "efectivo": no requiere datos adicionales
Crea una función que reciba un pago y valide que se hayan ingresado los datos obligatorios dependiendo del método.*/

console.log('10. Sistema de pagos con métodos variados');

interface PagoTarjeta {
  metodo: 'tarjeta';
  numeroTarjeta: string;
  cvv: string;
}

interface PagoTransferencia {
  metodo: 'transferencia';
  banco: string;
  numeroCuenta: string;
}


interface PagoEfectivo {
  metodo: 'efectivo';
}

type Pago = PagoTarjeta | PagoTransferencia | PagoEfectivo;

function validarPago(pago: Pago): boolean {
  switch (pago.metodo) {
    case 'tarjeta':
      return (
        typeof pago.numeroTarjeta === 'string' &&
        pago.numeroTarjeta.length >= 12 &&
        typeof pago.cvv === 'string' &&
        pago.cvv.length === 3
      );

    case 'transferencia':
      return (
        typeof pago.banco === 'string' &&
        pago.banco.length > 0 &&
        typeof pago.numeroCuenta === 'string' &&
        pago.numeroCuenta.length > 0
      );

    case 'efectivo':
      return true; // no requiere datos adicionales

    default:
      return false;
  }
}

const pagos: Pago[] = [
  { metodo: 'tarjeta', numeroTarjeta: '123456789012', cvv: '123' },
  { metodo: 'transferencia', banco: 'Banco XYZ', numeroCuenta: '9876543210' },
  { metodo: 'efectivo' },
  { metodo: 'tarjeta', numeroTarjeta: '', cvv: '12' }, // inválido
];

pagos.forEach((pago, i) => {
  const esValido = validarPago(pago);
  console.log(`Pago ${i + 1}: ${esValido ? 'Válido' : 'Inválido'}`);
});