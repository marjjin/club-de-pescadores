import { sectionPermissions } from './hooks/useAccess'

/** Text may mark button and field names with **double asterisks**. */
export type GuideShot = { image: string; caption: string }
export type GuideBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'text'; text: string }
  | { kind: 'steps'; items: readonly string[] }
  | { kind: 'list'; items: readonly string[] }
  | { kind: 'tip'; title: string; text: string; tone?: 'warning' }
  | { kind: 'shots'; items: readonly GuideShot[] }
  | {
      kind: 'table'
      head: readonly [string, string]
      rows: readonly (readonly [string, string])[]
    }
export type GuideChapter = {
  slug: string
  title: string
  summary: string
  /** Chapters about a section are shown only to people who can open it. */
  permission?: string
  blocks: readonly GuideBlock[]
}

export const guideChapters: readonly GuideChapter[] = [
  {
    slug: 'antes-de-empezar',
    title: 'Antes de empezar',
    summary: 'Qué se hace desde el panel y cómo se publica.',
    blocks: [
      {
        kind: 'text',
        text: 'El panel es la parte privada del sitio del club. Desde acá el equipo actualiza lo que ven los socios y visitantes en clubdepescadores.com.',
      },
      {
        kind: 'table',
        head: ['Sección', 'Para qué sirve'],
        rows: [
          ['Resumen', 'Ver lo publicado y los accesos más usados.'],
          ['Noticias', 'Escribir, programar y publicar noticias con foto.'],
          ['Eventos', 'Cargar actividades en la agenda del sitio.'],
          [
            'Tarifas de pileta',
            'Publicar los precios de la pileta por temporada.',
          ],
          [
            'Tarifas del club',
            'Actualizar cuotas sociales y precios de servicios.',
          ],
          [
            'Parte del muelle',
            'Informar la altura del río y el estado del muelle.',
          ],
          [
            'Torneos',
            'Organizar torneos, participantes, puntos y tablas anuales.',
          ],
          ['Instalaciones', 'Mostrar los espacios del club con foto.'],
          ['Usuarios', 'Invitar al equipo y activar o desactivar accesos.'],
          ['Roles y permisos', 'Definir qué puede hacer cada rol.'],
          ['Actividad', 'Consultar quién hizo cada cambio y cuándo.'],
          ['Mi cuenta', 'Cambiar tu correo o tu contraseña.'],
          ['Guía de uso', 'Esta guía, con los capítulos de tus secciones.'],
        ],
      },
      { kind: 'heading', text: 'Cada persona ve solo lo suyo' },
      {
        kind: 'text',
        text: 'Cada cuenta tiene uno o más roles, y cada rol habilita ciertas secciones. Si en tu menú falta una sección, es porque tu rol no la incluye. Esta guía también muestra solo los capítulos de tus secciones.',
      },
      { kind: 'heading', text: 'Borrador o publicado' },
      {
        kind: 'text',
        text: 'Casi todo lo que cargás puede quedar como **borrador** (solo se ve en el panel) o **publicado** (se ve en el sitio). Conviene guardar primero como borrador, revisar la vista previa y después publicar.',
      },
      {
        kind: 'tip',
        title: 'Todo queda registrado',
        text: 'Cada cambio queda anotado con quién lo hizo, la fecha y la hora. Así el equipo puede saber quién modificó algo si hay que corregirlo.',
      },
    ],
  },
  {
    slug: 'ingresar',
    title: 'Ingresar al panel',
    summary: 'Contraseña, código de verificación y recuperación.',
    blocks: [
      {
        kind: 'text',
        text: 'El panel está en **clubdepescadores.com/admin**. No hay registro abierto: solo entra quien recibió una invitación.',
      },
      { kind: 'heading', text: 'La primera vez' },
      {
        kind: 'steps',
        items: [
          'Abrí el correo de invitación del club y tocá el enlace.',
          'Elegí tu contraseña: entre 12 y 128 caracteres.',
          'Instalá en tu celular una aplicación autenticadora, por ejemplo Google Authenticator o Microsoft Authenticator.',
          'En el panel, tocá **Configurar autenticador** y escaneá el código QR con esa aplicación. Si no podés, tocá **Ingresar clave manualmente** y copiá la clave.',
          'Escribí el código de seis dígitos que muestra la aplicación y tocá **Verificar e ingresar**.',
        ],
      },
      { kind: 'heading', text: 'Las veces siguientes' },
      {
        kind: 'steps',
        items: [
          'Entrá a clubdepescadores.com/admin.',
          'Escribí tu correo y tu contraseña.',
          'Esperá a que la verificación de seguridad muestre el tilde verde y tocá **Ingresar**.',
          'Escribí el código de seis dígitos de la aplicación y tocá **Verificar e ingresar**.',
        ],
      },
      {
        kind: 'shots',
        items: [
          {
            image: '01-login',
            caption: 'Ingreso con la verificación de seguridad completa.',
          },
        ],
      },
      {
        kind: 'tip',
        title: 'Por qué se pide un código',
        text: 'El código cambia cada 30 segundos. Aunque alguien averigüe tu contraseña, sin tu celular no puede entrar.',
      },
      { kind: 'heading', text: 'Si te olvidaste la contraseña' },
      {
        kind: 'steps',
        items: [
          'En la pantalla de ingreso, tocá **Olvidé mi contraseña**.',
          'Escribí tu correo y tocá **Enviar instrucciones**.',
          'Abrí el correo que te llega y seguí el enlace para elegir una contraseña nueva.',
        ],
      },
      {
        kind: 'tip',
        tone: 'warning',
        title: 'Cuidá tu acceso',
        text: 'No compartas tu contraseña ni tu cuenta. Si otra persona necesita entrar, pedí que la inviten con su propio correo.',
      },
    ],
  },
  {
    slug: 'moverse',
    title: 'Moverse por el panel',
    summary: 'Resumen, menú y cierre de sesión.',
    blocks: [
      {
        kind: 'text',
        text: 'Al ingresar llegás al **Resumen del club**: los accesos más usados y el estado de lo publicado.',
      },
      {
        kind: 'list',
        items: [
          '**Botón de tres rayas** (arriba a la izquierda): abre el menú. En la computadora el menú se ve siempre a la izquierda.',
          '**Tu rol y tu correo**: así sabés con qué cuenta estás trabajando.',
          '**Botón de salida** (arriba a la derecha): cierra la sesión.',
          '**Estado del sitio**: tocá cualquier tarjeta del resumen para ir a esa sección.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '02-resumen', caption: 'Resumen del club.' },
          {
            image: '03-menu',
            caption: 'Menú abierto. Abajo está Ver sitio público.',
          },
        ],
      },
      {
        kind: 'tip',
        title: 'Al terminar',
        text: 'Cerrá sesión, sobre todo si usaste una computadora o un celular que no es tuyo.',
      },
    ],
  },
  {
    slug: 'noticias',
    title: 'Noticias',
    summary: 'Escribir, programar y publicar.',
    permission: sectionPermissions.noticias,
    blocks: [
      {
        kind: 'text',
        text: 'Arriba del listado hay pestañas para filtrar: **Activas**, **Borradores**, **Publicadas** y **Papelera**. Con el buscador encontrás una noticia por palabras del título.',
      },
      { kind: 'heading', text: 'Escribir una noticia' },
      {
        kind: 'steps',
        items: [
          'Tocá **Crear noticia**.',
          'Escribí el **Título**: claro y corto, hasta 180 caracteres.',
          'Escribí el **Texto de la noticia**: qué pasó, cuándo y por qué le importa al club.',
          'En **Imagen de portada**, tocá **Elegir una imagen** (JPG, PNG o WebP de hasta 25 MB). El panel la achica sola.',
          'Completá la **Descripción de la imagen**: una frase con lo que se ve en la foto.',
          'En **Publicación**, elegí **Guardar como borrador**, **Publicar ahora** o **Programar publicación**.',
          'Revisá **Así se verá tu noticia** y tocá el botón de la barra inferior.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '04-noticias', caption: 'Listado de noticias.' },
          { image: '05-noticia-nueva', caption: 'Título y texto.' },
          {
            image: '05b-noticia-portada',
            caption: 'Foto de portada y su descripción.',
          },
          {
            image: '05c-noticia-publicacion',
            caption: 'Publicación y vista previa.',
          },
        ],
      },
      { kind: 'heading', text: 'Editar, sacar o borrar' },
      {
        kind: 'list',
        items: [
          '**Editar** abre la noticia. Si ya estaba publicada, el botón dice **Guardar y publicar cambios**.',
          'El tacho la manda a la **Papelera**: deja de verse en el sitio.',
          'Desde la Papelera podés **Restaurar como borrador** o **Eliminar definitivamente** (se borra con su imagen y no se puede deshacer).',
        ],
      },
      {
        kind: 'tip',
        title: 'Si se corta la conexión',
        text: 'El panel guarda lo que estabas escribiendo en ese dispositivo. Al volver a abrir el formulario aparece el aviso **Recuperamos tu borrador**.',
      },
    ],
  },
  {
    slug: 'eventos',
    title: 'Eventos',
    summary: 'La agenda del sitio.',
    permission: sectionPermissions.eventos,
    blocks: [
      {
        kind: 'steps',
        items: [
          'Tocá **Crear evento**.',
          'Completá el **Título**, por ejemplo «Concurso de pesca de primavera».',
          'Elegí el **Día** y la **Hora de inicio** (hora de Argentina).',
          'Indicá el **Lugar**: el sector del club o la dirección.',
          'Si querés, sumá una **Descripción**: modalidad, inscripción, qué traer o a quién consultar.',
          'En **Publicación**, elegí **Guardar como borrador** o **Publicar en el sitio**.',
          'Revisá **Así se verá en la agenda** y tocá el botón de la barra inferior.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '06-eventos', caption: 'Listado de eventos.' },
          { image: '07-evento-nuevo', caption: 'Datos del evento.' },
          {
            image: '07b-evento-publicacion',
            caption: 'Publicación y vista previa.',
          },
        ],
      },
      {
        kind: 'tip',
        title: 'Eventos de torneos',
        text: 'Al publicar un torneo, aparece solo en la agenda con la etiqueta **Torneo**. Se edita desde Torneos con **Gestionar en Torneos**.',
      },
    ],
  },
  {
    slug: 'tarifas-de-pileta',
    title: 'Tarifas de pileta',
    summary: 'Precios por temporada y vigencia.',
    permission: sectionPermissions.tarifas,
    blocks: [
      {
        kind: 'steps',
        items: [
          'Tocá **Crear tarifa**.',
          'En **Temporada**, escribí el nombre, por ejemplo «Verano 2026/2027».',
          'En **Período**, indicá a qué corresponde el precio: día, mes o temporada.',
          'Cargá el **Precio familiar** y el **Precio individual** en pesos, sin puntos de miles. El 0 es válido.',
          'En **Condiciones del grupo familiar**, detallá quiénes integran el grupo y qué incluye.',
          'Si corresponde, sumá un **Descuento o aclaración**.',
          'Elegí **Vigente desde** y, si querés, **Vigente hasta**. Sin fecha final, sigue vigente hasta que la retires.',
          'Elegí borrador o **Publicar en el sitio**, revisá la vista previa y guardá.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '08-tarifas-pileta', caption: 'Tarifas publicadas.' },
          { image: '09-tarifa-nueva', caption: 'Temporada y período.' },
          { image: '09b-tarifa-precios', caption: 'Precios y condiciones.' },
          {
            image: '09c-tarifa-publicacion',
            caption: 'Publicación y vista previa.',
          },
        ],
      },
      {
        kind: 'tip',
        title: 'Las fechas mandan',
        text: 'Una tarifa publicada se ve solo dentro de su vigencia. Podés cargar la próxima temporada con anticipación y aparece sola el día que empieza.',
      },
    ],
  },
  {
    slug: 'tarifas-del-club',
    title: 'Tarifas del club',
    summary: 'Cuotas sociales y servicios.',
    permission: sectionPermissions.cuotas,
    blocks: [
      {
        kind: 'text',
        text: 'Son los valores de la sección «Cuotas y servicios» del inicio. Se edita una sola planilla y los cambios se publican al guardar.',
      },
      {
        kind: 'steps',
        items: [
          'En **Vigencia**, elegí el mes y el año desde los que rigen los valores.',
          'Si hace falta, escribí una **Aclaración**, por ejemplo cómo o cuándo se abonan.',
          'En **Cuotas** y **Servicios**, cambiá nombre, ícono o precio. Con **Agregar cuota** o **Agregar servicio** sumás renglones.',
          'Con **+ Aclaración** agregás un texto corto debajo de un valor, por ejemplo «Menores de 16 años».',
          'Las flechas cambian el orden y el tacho rojo quita el renglón.',
          'Revisá **Así se ve en el sitio** y tocá **Publicar valores**.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '10-tarifas-club', caption: 'Vigencia y cuotas.' },
          { image: '10b-tarifas-club-servicios', caption: 'Servicios.' },
          {
            image: '10c-tarifas-club-final',
            caption: 'Vista previa como en el sitio.',
          },
        ],
      },
      {
        kind: 'tip',
        title: 'Antes de publicar',
        text: 'Si te equivocaste, tocá **Descartar cambios** y todo vuelve a como estaba.',
      },
    ],
  },
  {
    slug: 'parte-del-muelle',
    title: 'Parte del muelle',
    summary: 'Altura del río y estado del muelle.',
    permission: sectionPermissions.muelle,
    blocks: [
      {
        kind: 'text',
        text: 'El último parte publicado se ve en el inicio del sitio.',
      },
      {
        kind: 'steps',
        items: [
          '**Altura del río**: arranca con la última publicada. Ajustala con **−** y **+** (de a 5 cm) o escribila en metros, por ejemplo 3,30.',
          '**Condiciones del muelle**: tocá una opción en Pesca, Camalotes, Viento y Pique.',
          'Si querés, contá con tus palabras **¿Cómo está el muelle?**',
          'Tocá **Sumar fotos o videos**: hasta 10 archivos y 3 videos de 60 segundos.',
          'Tocá **Publicar parte** y confirmá. La fecha y la hora se toman solas.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '11-muelle', caption: 'Altura del río.' },
          {
            image: '11b-muelle-condiciones',
            caption: 'Condiciones, texto y fotos.',
          },
          { image: '11d-muelle-historial', caption: 'Últimos partes.' },
        ],
      },
      { kind: 'heading', text: 'Partes anteriores' },
      {
        kind: 'list',
        items: [
          'El que dice **En el sitio ahora** es el que ven los socios.',
          '**Retirar del sitio** lo oculta. Después podés usar **Volver a mostrar**.',
          '**Borrar** elimina la medición, el texto y los archivos. No se puede deshacer.',
        ],
      },
      {
        kind: 'tip',
        title: 'Si la altura no cambió',
        text: 'El panel avisa **Igual que el último parte** y te pide confirmar. Si el río está igual, publicá de todas formas.',
      },
    ],
  },
  {
    slug: 'torneos',
    title: 'Torneos',
    summary: 'Participantes, puntos, QR y tablas anuales.',
    permission: sectionPermissions.torneos,
    blocks: [
      { kind: 'heading', text: 'Crear un torneo' },
      {
        kind: 'steps',
        items: [
          'Tocá **Nuevo torneo**.',
          'Completá el **Nombre del torneo** y, si querés, el **Lugar**.',
          'Elegí la **Fecha de inicio**, la **Hora de inicio** y, si corresponde, la **Fecha de cierre**.',
          'Elegí las categorías (por ejemplo, Mayores y Seniors). Cada una tiene su tabla.',
          'Agregá la descripción: modalidad, inscripción, premios y cómo anotarse.',
          'Guardá. El torneo se crea como **borrador**.',
        ],
      },
      {
        kind: 'table',
        head: ['Etapa', 'Qué pasa'],
        rows: [
          [
            'Borrador',
            'Solo se ve en el panel. Podés registrar participantes.',
          ],
          [
            'Publicado · en curso',
            'La tabla se ve en el sitio y se suman puntos.',
          ],
          [
            'Finalizado',
            'La tabla queda fija y cuenta para las tablas anuales. Se puede **Reabrir**.',
          ],
          ['Archivado', 'Deja de verse en el sitio. Los puntos se conservan.'],
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '13d-torneo-nuevo', caption: 'Nuevo torneo.' },
          { image: '12-torneos', caption: 'Listado de torneos.' },
          {
            image: '13-torneo-detalle',
            caption: 'Torneo abierto, con sus etapas.',
          },
        ],
      },
      { kind: 'heading', text: 'Participantes y puntos' },
      {
        kind: 'steps',
        items: [
          'Dentro del torneo, elegí la categoría y tocá **Registrar participante**.',
          'Buscá a la persona por nombre, apellido o DNI. Si no está, cargala con **Registrar persona**.',
          'Para sumar puntos, tocá **Sumar puntos**, elegí **+1**, **+5**, **+10** o **−1** o escribí la cantidad, y tocá **Sumar**.',
        ],
      },
      {
        kind: 'text',
        text: 'Debajo de cada participante también están **Cambiar persona**, **Categoría**, **Datos** y el tacho para quitarlo.',
      },
      {
        kind: 'shots',
        items: [
          {
            image: '13b-torneo-detalle-2',
            caption: 'Participantes por categoría.',
          },
          { image: '13c-sumar-puntos', caption: 'Sumar puntos.' },
          { image: '13g-qr', caption: 'Cartel con QR.' },
        ],
      },
      { kind: 'heading', text: 'QR, categorías y tablas anuales' },
      {
        kind: 'list',
        items: [
          '**QR para imprimir** arma un cartel: quien lo escanee abre la tabla en su celular. Podés **Imprimir**, **Descargar imagen** o **Copiar enlace**.',
          '**Categorías** crea o renombra categorías. Solo se eliminan las que ningún torneo usa; las demás se archivan.',
          '**Tablas anuales** suma los puntos de los torneos finalizados de las categorías que elijas.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '13f-categorias', caption: 'Categorías.' },
          { image: '13e-tablas-anuales', caption: 'Tablas anuales.' },
        ],
      },
    ],
  },
  {
    slug: 'instalaciones',
    title: 'Instalaciones',
    summary: 'Fotos y textos de los espacios del club.',
    permission: sectionPermissions.instalaciones,
    blocks: [
      {
        kind: 'steps',
        items: [
          'En **Encabezado**, cambiá el **Título de la sección** y la **Bajada** si hace falta.',
          'En **Tarjetas**, cada una es un espacio del club. Se muestran en este orden, hasta 8.',
          'Tocá **Cambiar foto** para reemplazar una foto. Las verticales quedan mejor.',
          'Completá el título, la descripción y la **Descripción de la foto**.',
          'Con **Agregar tarjeta** sumás un espacio nuevo.',
          'Tocá **Publicar cambios**, o **Descartar cambios** si te arrepentiste.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '14-instalaciones', caption: 'Encabezado de la sección.' },
          {
            image: '14b-instalaciones-tarjetas',
            caption: 'Tarjeta con su foto.',
          },
        ],
      },
      {
        kind: 'tip',
        title: 'Esperá a que suban las fotos',
        text: 'Mientras una foto se está subiendo, el botón para publicar queda bloqueado.',
      },
    ],
  },
  {
    slug: 'usuarios',
    title: 'Usuarios',
    summary: 'Invitar al equipo y gestionar accesos.',
    permission: sectionPermissions.usuarios,
    blocks: [
      { kind: 'heading', text: 'Invitar a una persona' },
      {
        kind: 'steps',
        items: [
          'Tocá **Invitar usuario**.',
          'Escribí su **Correo electrónico** personal. No hace falta crearle una contraseña.',
          'En **Roles asignados**, marcá entre 1 y 10 roles. Asigná solo lo que necesita.',
          'Tocá **Enviar invitación**. La persona recibe un enlace para configurar su cuenta.',
        ],
      },
      { kind: 'heading', text: 'Cambiar roles o quitar el acceso' },
      {
        kind: 'steps',
        items: [
          'En el listado, tocá **Gestionar acceso** en la persona.',
          'Elegí **Acceso activo** o **Acceso desactivado**. Desactivar bloquea el ingreso y conserva sus datos.',
          'Marcá o desmarcá roles y tocá **Guardar acceso**.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '15-usuarios', caption: 'Listado de usuarios.' },
          { image: '16-invitar', caption: 'Invitar: correo y roles.' },
          { image: '16c-gestionar-acceso', caption: 'Gestionar el acceso.' },
        ],
      },
      {
        kind: 'tip',
        title: 'Tu propia cuenta',
        text: 'Nadie puede cambiarse sus propios roles ni desactivarse: lo hace otra persona con permiso sobre usuarios.',
      },
    ],
  },
  {
    slug: 'roles-y-permisos',
    title: 'Roles y permisos',
    summary: 'Qué puede hacer cada persona.',
    permission: sectionPermissions.roles,
    blocks: [
      {
        kind: 'text',
        text: 'Un rol es un grupo de permisos con un nombre claro, por ejemplo «Empleado del muelle». El **Administrador general** tiene acceso completo; los demás roles los arma el club.',
      },
      {
        kind: 'steps',
        items: [
          'Tocá **Crear rol**, o **Editar** en uno existente.',
          'Escribí el **Nombre del rol** según la responsabilidad.',
          'En **Permisos del rol**, marcá lo que corresponda en cada módulo o usá **Seleccionar todos**.',
          'Tocá **Guardar rol**. El cambio aplica a todas las cuentas con ese rol.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '17-roles', caption: 'Roles del equipo.' },
          { image: '18-rol-nuevo', caption: 'Nombre del rol.' },
          { image: '18b-rol-permisos', caption: 'Permisos de un módulo.' },
        ],
      },
      {
        kind: 'table',
        head: ['Módulo', 'Permisos'],
        rows: [
          [
            'Noticias',
            'Ver · Editar · Publicar · Archivar y restaurar · Eliminar definitivamente',
          ],
          ['Eventos', 'Ver · Editar · Publicar · Archivar y restaurar'],
          [
            'Tarifas de pileta',
            'Ver · Editar · Publicar · Archivar y restaurar',
          ],
          ['Tarifas del club', 'Ver · Editar y publicar cuotas y servicios'],
          ['Parte del muelle', 'Publicar partes del muelle'],
          [
            'Torneos',
            'Ver · Registrar participantes · Sumar puntos · Gestionar torneos',
          ],
          ['Instalaciones', 'Ver · Editar instalaciones y sus fotos'],
          ['Usuarios', 'Ver · Dar de alta, modificar y dar de baja'],
          ['Roles', 'Gestionar roles'],
          ['Actividad', 'Consultar auditoría'],
        ],
      },
      {
        kind: 'tip',
        title: 'Permisos que van juntos',
        text: 'Para corregir una noticia ya publicada hacen falta Editar y Publicar. Cada permiso lo explica debajo de su nombre. Un rol solo se puede eliminar si no tiene usuarios.',
      },
    ],
  },
  {
    slug: 'actividad',
    title: 'Actividad',
    summary: 'Quién hizo cada cambio y cuándo.',
    permission: sectionPermissions.actividad,
    blocks: [
      {
        kind: 'text',
        text: 'El historial de lo que se hizo en el panel. Es de solo lectura: nadie puede editarlo ni borrarlo.',
      },
      {
        kind: 'steps',
        items: [
          'Con **Filtrar por sección** elegís qué ver.',
          'Cada registro muestra el tipo de cambio, la sección, la hora y la persona.',
          'Tocá **Ver detalle** para comparar el valor **Antes** y el **Después**.',
          'Tocá **Actualizar actividad** para ver lo más reciente.',
        ],
      },
      {
        kind: 'shots',
        items: [
          { image: '19-actividad', caption: 'Registro de actividad.' },
          {
            image: '19b-actividad-detalle',
            caption: 'Antes y después de un cambio.',
          },
        ],
      },
      {
        kind: 'text',
        text: 'Cuando un cambio lo hizo el propio sistema, por ejemplo una publicación programada, figura como **Sistema o servicio**.',
      },
    ],
  },
  {
    slug: 'mi-cuenta',
    title: 'Mi cuenta',
    summary: 'Correo, contraseña y sesiones.',
    blocks: [
      { kind: 'heading', text: 'Cambiar el correo' },
      {
        kind: 'steps',
        items: [
          'En **Cambiar correo de acceso**, escribí el nuevo correo dos veces.',
          'Tocá **Solicitar cambio de correo**.',
          'Confirmá el cambio desde el correo que te llega.',
        ],
      },
      { kind: 'heading', text: 'Cambiar la contraseña' },
      {
        kind: 'steps',
        items: [
          'Escribí la **Nueva contraseña** (entre 12 y 128 caracteres) y repetila.',
          'Cuando los dos controles estén en verde, tocá **Guardar contraseña**.',
        ],
      },
      { kind: 'heading', text: 'Otros dispositivos' },
      {
        kind: 'text',
        text: 'Si entraste desde otro celular o computadora y no cerraste sesión, tocá **Cerrar otras sesiones**. Este dispositivo sigue conectado.',
      },
      {
        kind: 'shots',
        items: [
          { image: '20-mi-cuenta', caption: 'Tu cuenta y cambio de correo.' },
          { image: '20b-contrasena', caption: 'Cambio de contraseña.' },
          { image: '20c-sesiones', caption: 'Cerrar otras sesiones.' },
        ],
      },
    ],
  },
  {
    slug: 'problemas-frecuentes',
    title: 'Problemas frecuentes',
    summary: 'Qué hacer si algo no funciona.',
    blocks: [
      {
        kind: 'table',
        head: ['Qué pasa', 'Qué hacer'],
        rows: [
          [
            '«No pudimos iniciar sesión»',
            'Revisá el correo y la contraseña. Si fallaste varias veces, esperá unos minutos.',
          ],
          [
            '«Verificando la conexión…» no avanza',
            'Recargá la página. Si sigue igual, probá con otra conexión o navegador.',
          ],
          [
            'El código de seis dígitos no funciona',
            'Usá el código que se ve en ese momento. Revisá que la hora del celular esté en automático.',
          ],
          [
            'Perdiste el autenticador',
            'Contactá al responsable del sitio para recuperar la cuenta. Antes de cambiar de celular, pasá las cuentas del autenticador al nuevo.',
          ],
          [
            '«Sin acceso a esta sección»',
            'Tu rol no la incluye. Pedile a un administrador que te asigne el permiso.',
          ],
          [
            'Publicaste algo y no se ve',
            'Revisá que no esté como borrador, programado o fuera de su vigencia. Después recargá el sitio.',
          ],
          ['Una foto no se sube', 'Usá JPG, PNG o WebP de hasta 25 MB.'],
        ],
      },
      {
        kind: 'tip',
        title: '¿Necesitás ayuda?',
        text: 'Consultá al administrador general del club.',
      },
    ],
  },
]
