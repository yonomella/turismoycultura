import type { Municipio } from '../types';

/*
 * Contenido de partida. Los textos y, sobre todo, las coordenadas de los
 * lugares son aproximados: conviene revisarlos con fuentes locales
 * (ayuntamientos, oficinas de turismo) antes de publicar.
 */

export const municipios: Municipio[] = [
  {
    id: 'caravaca',
    nombre: 'Caravaca de la Cruz',
    sena: 'Ciudad santa de la Vera Cruz y de los Caballos del Vino.',
    intro:
      'Caravaca crece a los pies del cerro donde se levanta la Basílica de la Vera Cruz, dentro del antiguo castillo. Es una de las pocas ciudades del mundo con Año Jubilar perpetuo, que se celebra cada siete años.',
    centro: [38.1045, -1.8635],
    zoom: 15,
    historia: [
      'El cerro del castillo estuvo fortificado en época andalusí. Tras la incorporación a Castilla en el siglo XIII, la fortaleza pasó a la Orden del Temple y, tras su disolución, a la Orden de Santiago, que la mantuvo como plaza de frontera frente al reino nazarí de Granada hasta 1492.',
      'La devoción a la Vera Cruz convirtió la villa en lugar de peregrinación desde la Edad Media. En 1998 la Santa Sede le concedió el Año Jubilar perpetuo, que se celebra cada siete años. El último fue en 2024 y el próximo será en 2031.',
    ],
    leyendas: [
      {
        titulo: 'La aparición de la Cruz',
        texto:
          'Cuenta la tradición que en 1232 el sacerdote Ginés Pérez Chirinos, preso del rey almohade Ceyt Abu Ceyt, iba a celebrar misa ante él cuando se dio cuenta de que faltaba la cruz en el altar. Dos ángeles la trajeron por la ventana, y el rey, conmovido, se convirtió al cristianismo.',
      },
      {
        titulo: 'Los Caballos del Vino',
        texto:
          'Durante un asedio, los defensores del castillo se quedaron sin agua potable. Unos caballeros salieron a buscarla y solo encontraron vino, que subieron en odres a lomos de sus caballos. Bendecido con la Cruz, el vino curó a los enfermos. La carrera del 2 de mayo recuerda aquella subida.',
      },
    ],
    fiestas: [
      {
        nombre: 'Fiestas de la Santísima y Vera Cruz',
        cuando: 'Del 1 al 5 de mayo',
        descripcion:
          'Moros y Cristianos, desfiles y actos religiosos llenan la ciudad durante cinco días. Están declaradas de Interés Turístico Internacional.',
      },
      {
        nombre: 'Caballos del Vino',
        cuando: '2 de mayo',
        descripcion:
          'Caballos enjaezados con mantos bordados suben la cuesta del castillo a la carrera, sujetos por cuatro mozos cada uno. La UNESCO los declaró Patrimonio Cultural Inmaterial de la Humanidad en 2020.',
      },
      {
        nombre: 'Baño de la Cruz',
        cuando: '3 de mayo',
        descripcion:
          'La Cruz se baña en el agua del Templete para bendecirla, un rito ligado a la fertilidad de los campos.',
      },
    ],
    sabores: [
      'Yemas de Caravaca, el dulce más conocido de la ciudad.',
      'Cocina de interior: migas, arroz con conejo y caracoles, embutidos.',
    ],
    lugares: [
      {
        id: 'basilica',
        nombre: 'Basílica-Santuario de la Vera Cruz',
        categoria: 'religioso',
        coordenadas: [38.1063, -1.8626],
        descripcion:
          'Templo barroco dentro del recinto amurallado del castillo. Guarda la reliquia de la Vera Cruz y un museo de arte sacro.',
      },
      {
        id: 'castillo',
        nombre: 'Murallas del castillo',
        categoria: 'patrimonio',
        coordenadas: [38.1068, -1.8633],
        descripcion:
          'Recinto fortificado con torreones desde el que se ve toda la vega y la sierra.',
      },
      {
        id: 'templete',
        nombre: 'Templete del Bañadero',
        categoria: 'religioso',
        coordenadas: [38.1029, -1.8676],
        descripcion:
          'Pequeño templo junto al agua donde se celebra el Baño de la Cruz cada 3 de mayo.',
      },
      {
        id: 'salvador',
        nombre: 'Iglesia de El Salvador',
        categoria: 'patrimonio',
        coordenadas: [38.1046, -1.8603],
        descripcion: 'Iglesia renacentista del siglo XVI en el centro histórico.',
      },
      {
        id: 'museo-caballos',
        nombre: 'Museo de los Caballos del Vino',
        categoria: 'museo',
        coordenadas: [38.1041, -1.8619],
        descripcion:
          'Mantos bordados, enjaezamientos y la historia de la fiesta del 2 de mayo.',
      },
      {
        id: 'fuentes-marques',
        nombre: 'Fuentes del Marqués',
        categoria: 'naturaleza',
        coordenadas: [38.0977, -1.8783],
        descripcion:
          'Paraje de manantiales y arboleda a las afueras, con el Torreón de los Templarios y un centro de interpretación.',
      },
    ],
  },
  {
    id: 'moratalla',
    nombre: 'Moratalla',
    sena: 'La sierra más alta de Murcia y el redoble de la Tamborada.',
    intro:
      'Moratalla es el municipio más montañoso de la región. Su casco antiguo sube en calles estrechas hasta el castillo, y su término se extiende por pinares, ríos y abrigos con pinturas prehistóricas.',
    centro: [38.1903, -1.8922],
    zoom: 15,
    historia: [
      'Los abrigos de la sierra conservan pinturas rupestres de estilo levantino, incluidas en el Arte Rupestre del Arco Mediterráneo, Patrimonio Mundial de la UNESCO desde 1998.',
      'Tras la conquista castellana, Moratalla quedó en manos de la Orden de Santiago como villa de frontera con el reino de Granada. De esa época es la torre del homenaje del castillo, del siglo XV.',
    ],
    leyendas: [],
    fiestas: [
      {
        nombre: 'Tamborada',
        cuando: 'Semana Santa',
        descripcion:
          'Miles de tambores suenan sin parar por las calles durante los días santos, en uno de los ritos más intensos de la región.',
      },
      {
        nombre: 'Fiestas del Santísimo Cristo del Rayo',
        cuando: 'Julio',
        descripcion: 'Fiestas patronales con encierros de toros por el casco urbano.',
      },
    ],
    sabores: [],
    lugares: [
      {
        id: 'castillo',
        nombre: 'Castillo de Moratalla',
        categoria: 'patrimonio',
        coordenadas: [38.1907, -1.8918],
        descripcion:
          'Torre del homenaje del siglo XV en lo alto del casco antiguo, con vistas a la vega del Alhárabe.',
      },
      {
        id: 'asuncion',
        nombre: 'Iglesia de Nuestra Señora de la Asunción',
        categoria: 'religioso',
        coordenadas: [38.1898, -1.8926],
        descripcion: 'Iglesia renacentista junto al castillo.',
      },
      {
        id: 'arte-rupestre',
        nombre: 'Abrigos con arte rupestre',
        categoria: 'arqueologia',
        coordenadas: [38.205, -2.11],
        descripcion:
          'Pinturas prehistóricas de estilo levantino, Patrimonio Mundial. Muchos abrigos solo se visitan con guía: consulta en la oficina de turismo.',
      },
      {
        id: 'revolcadores',
        nombre: 'Sierra de Revolcadores',
        categoria: 'naturaleza',
        coordenadas: [38.078, -2.235],
        descripcion:
          'La cumbre más alta de la Región de Murcia, de unos 2.000 metros, entre pinares y sabinas.',
      },
    ],
  },
  {
    id: 'cehegin',
    nombre: 'Cehegín',
    sena: 'Un casco histórico entero en lo alto de la colina.',
    intro:
      'El casco antiguo de Cehegín, con sus casonas blasonadas e iglesias, está declarado Conjunto Histórico-Artístico. A pocos kilómetros se excava Begastri, una ciudad que fue sede episcopal en época visigoda.',
    centro: [38.0925, -1.7985],
    zoom: 15,
    historia: [
      'En el Cabezo de Roenas se asentó Begastri, ciudad ibérica, romana y visigoda. Sus obispos asistieron a los concilios de Toledo, y hoy es uno de los yacimientos más importantes del sureste.',
      'En la Edad Moderna, Cehegín creció en lo alto de la colina con casas señoriales y templos que hoy forman su conjunto histórico.',
    ],
    leyendas: [],
    fiestas: [
      {
        nombre: 'Fiestas de la Virgen de las Maravillas',
        cuando: 'Septiembre',
        descripcion: 'Fiestas patronales en honor de la patrona de Cehegín.',
      },
    ],
    sabores: [],
    lugares: [
      {
        id: 'magdalena',
        nombre: 'Iglesia de Santa María Magdalena',
        categoria: 'religioso',
        coordenadas: [38.0925, -1.7985],
        descripcion: 'El gran templo del casco histórico.',
      },
      {
        id: 'concepcion',
        nombre: 'Ermita de la Concepción',
        categoria: 'religioso',
        coordenadas: [38.0919, -1.7993],
        descripcion: 'Ermita con un notable artesonado mudéjar.',
      },
      {
        id: 'museo-arqueologico',
        nombre: 'Museo Arqueológico',
        categoria: 'museo',
        coordenadas: [38.0929, -1.7978],
        descripcion: 'Piezas de Begastri y de otros yacimientos del municipio.',
      },
      {
        id: 'begastri',
        nombre: 'Yacimiento de Begastri',
        categoria: 'arqueologia',
        coordenadas: [38.0718, -1.7623],
        descripcion:
          'Restos de la ciudad ibérica, romana y visigoda en el Cabezo de Roenas.',
      },
    ],
  },
  {
    id: 'calasparra',
    nombre: 'Calasparra',
    sena: 'Arrozales junto al Segura y un santuario dentro de la roca.',
    intro:
      'Calasparra cultiva arroz a orillas del Segura, algo poco habitual tan lejos del mar. Su arroz fue el primero del mundo con denominación de origen.',
    centro: [38.2315, -1.6995],
    zoom: 13,
    historia: [
      'Durante siglos, Calasparra perteneció a la Orden de San Juan de Jerusalén. Sus vegas regadas por el Segura y el Argos permitieron un cultivo de arroz de montaña que dio fama al municipio.',
      'En 1986 el Arroz de Calasparra obtuvo la primera denominación de origen para arroz del mundo.',
    ],
    leyendas: [
      {
        titulo: 'La Virgen de la Cueva',
        texto:
          'Según la tradición, un pastor encontró en el siglo XVII una imagen de la Virgen en una cueva junto al río Segura. Allí se levantó el Santuario de la Virgen de la Esperanza, excavado en la propia roca.',
      },
    ],
    fiestas: [
      {
        nombre: 'Feria del Arroz y fiestas patronales',
        cuando: 'Septiembre',
        descripcion: 'Encierros, feria taurina y romerías en torno a la Virgen de la Esperanza.',
      },
    ],
    sabores: ['Arroz de Calasparra, con denominación de origen.'],
    lugares: [
      {
        id: 'santuario',
        nombre: 'Santuario de la Virgen de la Esperanza',
        categoria: 'religioso',
        coordenadas: [38.2615, -1.6717],
        descripcion: 'Santuario construido dentro de una cueva junto al río Segura.',
      },
      {
        id: 'canaverosa',
        nombre: 'Reserva Natural de Cañaverosa',
        categoria: 'naturaleza',
        coordenadas: [38.2425, -1.7855],
        descripcion:
          'Bosque de ribera del Segura, con sendas y uno de los tramos de río mejor conservados de la región.',
      },
      {
        id: 'cueva-puerto',
        nombre: 'Cueva del Puerto',
        categoria: 'naturaleza',
        coordenadas: [38.2205, -1.7548],
        descripcion: 'Cueva visitable con galerías y formaciones kársticas.',
      },
      {
        id: 'arrozales',
        nombre: 'Arrozales del Segura',
        categoria: 'gastronomia',
        coordenadas: [38.2705, -1.6905],
        descripcion:
          'Campos de arroz en terrazas junto al río. Lucen más verdes en verano, antes de la siega.',
      },
    ],
  },
  {
    id: 'bullas',
    nombre: 'Bullas',
    sena: 'Viñedos de Monastrell y vino con denominación de origen.',
    intro:
      'Bullas vive del vino. Sus viñedos de Monastrell dan nombre a la Denominación de Origen Bullas, y la historia de las bodegas del pueblo se cuenta en su Museo del Vino.',
    centro: [38.0465, -1.6705],
    zoom: 14,
    historia: [
      'En la zona se cultiva vid desde la Antigüedad, y las bodegas tradicionales formaban parte de muchas casas del pueblo.',
      'La Denominación de Origen Bullas protege desde los años noventa los vinos de la zona, hechos sobre todo con uva Monastrell.',
    ],
    leyendas: [],
    fiestas: [
      {
        nombre: 'Fiesta de la Vendimia',
        cuando: 'Principios de octubre',
        descripcion:
          'Celebración del fin de la cosecha junto a las fiestas de la Virgen del Rosario.',
      },
    ],
    sabores: ['Vinos de la DOP Bullas, de uva Monastrell.'],
    lugares: [
      {
        id: 'museo-vino',
        nombre: 'Museo del Vino',
        categoria: 'museo',
        coordenadas: [38.0464, -1.6708],
        descripcion:
          'Antigua bodega convertida en museo, con tinajas y aperos de la elaboración tradicional.',
      },
      {
        id: 'salto-usero',
        nombre: 'Salto del Usero',
        categoria: 'naturaleza',
        coordenadas: [38.0589, -1.6995],
        descripcion:
          'Poza natural del río Mula rodeada de roca, muy concurrida en verano.',
      },
      {
        id: 'rosario',
        nombre: 'Iglesia de Nuestra Señora del Rosario',
        categoria: 'religioso',
        coordenadas: [38.0469, -1.6716],
        descripcion: 'Templo principal del pueblo, dedicado a la patrona.',
      },
    ],
  },
];

export function buscarMunicipio(id: string | undefined): Municipio | undefined {
  return municipios.find((m) => m.id === id);
}
