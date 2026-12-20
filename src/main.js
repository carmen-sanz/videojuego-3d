
import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

console.log("El videojuego se ha iniciado correctamente");

// Creamos la escena
const escena = new THREE.Scene();

// Cielo azul para representar un día despejado
escena.background = new THREE.Color(0x87CEEB);

// Creamos la iluminación
const luzAmbiente = new THREE.AmbientLight(0xffffff, 1.35);
escena.add(luzAmbiente);

const luzDireccional = new THREE.DirectionalLight(0xffffff, 2.2);
luzDireccional.castShadow = true;
luzDireccional.position.set(10, 12, 5);
escena.add(luzDireccional);

// Creamos la cámara
const camara = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camara.position.set(0, 0.8, 3);

// Detector de objetos a los que apunta el jugador
const raycaster = new THREE.Raycaster();

// Objetos con los que el jugador puede interactuar
const objetosInteractuables = [];

// Objetos que impedirán que el jugador pueda atravesarlos
const objetosColision = [];

// Radio de colisión del jugador
const radioJugador = 0.3;

// Indica si el jugador tiene la llave
let tieneLlave = false;

// Creamos el suelo
const geometriaSuelo = new THREE.PlaneGeometry(10, 10);

const materialSuelo = new THREE.MeshStandardMaterial({
    color: 0x79502f,
    roughness: 0.8
});

const suelo = new THREE.Mesh(geometriaSuelo, materialSuelo);
suelo.rotation.x = -Math.PI / 2;
suelo.position.y = -1;
suelo.receiveShadow = true;

// Creamos la geometría de las paredes frontal y trasera
const geometriaPared = new THREE.BoxGeometry(10, 4, 0.2);

// Creamos el material de las paredes
const materialPared = new THREE.MeshStandardMaterial({
    color: 0xA4774E,
    roughness: 0.9
});

// Creamos el lado izquierdo de la pared trasera
const paredTraseraIzquierda = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 4, 0.2),
    materialPared
);

paredTraseraIzquierda.position.set(-2.9, 1, -4.9);

// Creamos el lado derecho de la pared trasera
const paredTraseraDerecha = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 4, 0.2),
    materialPared
);

paredTraseraDerecha.position.set(2.9, 1, -4.9);

// Creamos la parte superior de la puerta
const parteSuperiorPuerta = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 1.6, 0.2),
    materialPared
);

parteSuperiorPuerta.position.set(0, 2.2, -4.9);

// Creamos un material de madera oscura para el marco
const materialMarco = new THREE.MeshStandardMaterial({
    color: 0x59351f,
    roughness: 0.9
});

// Creamos el lateral izquierdo del marco
const marcoIzquierdo = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 2.4, 0.25),
    materialMarco
);

marcoIzquierdo.position.set(-0.85, 0.2, -4.75);

// Creamos el lateral derecho del marco
const marcoDerecho = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 2.4, 0.25),
    materialMarco
);

marcoDerecho.position.set(0.85, 0.2, -4.75);

// Creamos la parte superior del marco
const marcoSuperior = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.15, 0.25),
    materialMarco
);

marcoSuperior.position.set(0, 1.4, -4.75);

// Creamos un grupo que funcionará como punto de giro de la puerta
const grupoPuerta = new THREE.Group();

// Colocamos el punto de giro en el lateral derecho
grupoPuerta.position.set(0.75, 0, -4.75);

// Creamos la geometría de la puerta
const geometriaPuerta = new THREE.BoxGeometry(1.5, 2.4, 0.12);

// Creamos la puerta
const puerta = new THREE.Mesh(
    geometriaPuerta,
    materialMarco
);

// Colocamos la puerta respecto al punto de giro
puerta.position.set(-0.75, 0.2, 0);

// Añadimos la puerta al grupo
grupoPuerta.add(puerta);

// Añadimos el grupo a la escena
escena.add(grupoPuerta);
objetosInteractuables.push(grupoPuerta);

// ==========================================
// COMODA DE MADERA
// ==========================================

// Grupo que contiene todas las piezas de la cómoda
const grupoComoda = new THREE.Group();

// Material de madera
const materialComoda = new THREE.MeshStandardMaterial({
    color: 0x59351f,
    roughness: 0.9
});

// Material interior oscuro
const materialInteriorComoda = new THREE.MeshStandardMaterial({
    color: 0x24150e,
    roughness: 1
});

// Material de los pomos
const materialPomosComoda = new THREE.MeshStandardMaterial({
    color: 0x242424,
    metalness: 0.7,
    roughness: 0.85
});

// Estructura principal de la cómoda
const piezasComoda = [
    { geometria: [0.12, 1.5, 0.7], posicion: [-0.84, 0, 0] },
    { geometria: [0.12, 1.5, 0.7], posicion: [0.84, 0, 0] },
    { geometria: [1.8, 0.12, 0.7], posicion: [0, 0.69, 0] },
    { geometria: [1.8, 0.12, 0.7], posicion: [0, -0.69, 0] },
    { geometria: [1.56, 1.38, 0.08], posicion: [0, 0, 0.31] }
];

piezasComoda.forEach((pieza) => {
    const geometria = new THREE.BoxGeometry(...pieza.geometria);
    const mueble = new THREE.Mesh(geometria, materialComoda);

    mueble.position.set(...pieza.posicion);
    grupoComoda.add(mueble);
});

// Interior oscuro de la cómoda
const interiorComoda = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 1.38, 0.08),
    materialInteriorComoda
);

interiorComoda.position.set(0, 0, 0.25);
grupoComoda.add(interiorComoda);

// Dimensiones de los cajones
const anchoCajon = 1.48;
const altoCajon = 0.36;
const profundidadCajon = 0.55;

// Posiciones verticales de los tres cajones
const posicionesCajones = [0.45, 0, -0.45];

// Array que almacena los grupos de los cajones
const gruposCajones = [];

posicionesCajones.forEach((altura) => {

    const grupoCajon = new THREE.Group();

    // Frente del cajón
    const frente = new THREE.Mesh(
        new THREE.BoxGeometry(anchoCajon, altoCajon, 0.08),
        materialComoda
    );

    frente.position.set(0, 0, -0.34);
    grupoCajon.add(frente);

    // Suelo del cajón
    const sueloCajon = new THREE.Mesh(
        new THREE.BoxGeometry(
            anchoCajon - 0.12,
            0.06,
            profundidadCajon
        ),
        materialInteriorComoda
    );

    sueloCajon.position.set(
        0,
        -altoCajon / 2 + 0.03,
        -0.04
    );

    grupoCajon.add(sueloCajon);

    // Pared izquierda
    const paredIzquierdaCajon = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.06,
            altoCajon,
            profundidadCajon
        ),
        materialInteriorComoda
    );

    paredIzquierdaCajon.position.set(
        -anchoCajon / 2 + 0.03,
        0,
        -0.04
    );

    grupoCajon.add(paredIzquierdaCajon);

    // Pared derecha
    const paredDerechaCajon = new THREE.Mesh(
        new THREE.BoxGeometry(
            0.06,
            altoCajon,
            profundidadCajon
        ),
        materialInteriorComoda
    );

    paredDerechaCajon.position.set(
        anchoCajon / 2 - 0.03,
        0,
        -0.04
    );

    grupoCajon.add(paredDerechaCajon);

    // Pared trasera
    const paredTraseraCajon = new THREE.Mesh(
        new THREE.BoxGeometry(
            anchoCajon,
            altoCajon,
            0.06
        ),
        materialInteriorComoda
    );

    paredTraseraCajon.position.set(
        0,
        0,
        profundidadCajon / 2 - 0.04
    );

    grupoCajon.add(paredTraseraCajon);

    // Pomo metálico
    const geometriaPomoComoda = new THREE.SphereGeometry(0.055, 16, 16);
    const pomoCajon = new THREE.Mesh(
        geometriaPomoComoda,
        materialPomosComoda
    );

    pomoCajon.position.set(0, 0, -0.41);
    grupoCajon.add(pomoCajon);

    // Posición del cajón dentro de la cómoda
    grupoCajon.position.y = altura;

    grupoComoda.add(grupoCajon);

    gruposCajones.push(grupoCajon);
});

// ==========================================
// LLAVE ESCONDIDA EN EL PRIMER CAJÓN
// ==========================================

const grupoLlave = new THREE.Group();

const materialLlave = new THREE.MeshStandardMaterial({
    color: 0xe0b52f,
    metalness: 0.8,
    roughness: 0.25
});

// Aro de la llave
const aroLlave = new THREE.Mesh(
    new THREE.TorusGeometry(0.09, 0.025, 10, 20),
    materialLlave
);

aroLlave.position.set(-0.08, 0, 0);
grupoLlave.add(aroLlave);

// Cuerpo alargado de la llave
const cuerpoLlave = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.035, 0.035),
    materialLlave
);

cuerpoLlave.position.set(0.12, 0, 0);
grupoLlave.add(cuerpoLlave);

// Dientes de la llave
const dienteLlave = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.07, 0.035),
    materialLlave
);

dienteLlave.position.set(0.2, -0.035, 0);
grupoLlave.add(dienteLlave);

// La llave descansa en el fondo del cajón superior
grupoLlave.position.set(0, -0.04, -0.02);
grupoLlave.rotation.z = -0.15;
gruposCajones[0].add(grupoLlave);

// Registramos los cajones como objetos interactuables
gruposCajones.forEach((cajon) => {
    objetosInteractuables.push(cajon);
});

// Guardamos el estado de apertura de cada cajón
// La posición 0 corresponde al superior, 1 al central y 2 al inferior
const cajonesAbiertos = [false, false, false];

// Distancia que se desplazará cada cajón al abrirse
const distanciaAperturaCajon = -0.45;

// Animamos la apertura y el cierre de los tres cajones
function animarCajones(deltaTime) {

    gruposCajones.forEach((cajon, indice) => {

        const posicionObjetivo = cajonesAbiertos[indice]
            ? distanciaAperturaCajon
            : 0;

        cajon.position.z = THREE.MathUtils.damp(
            cajon.position.z,
            posicionObjetivo,
            2,
            deltaTime
        );

    });
}

// Colocamos la cómoda en la esquina izquierda
grupoComoda.position.set(-3.5, -0.25, 4.5);

escena.add(grupoComoda);

// Registramos la cómoda como obstáculo
objetosColision.push(grupoComoda);


// ==========================================
// NUEVOS MUEBLES Y DECORACIÓN DE LA CABAÑA
// ==========================================

// Materiales reutilizados para los nuevos muebles
const materialMaderaMuebles = new THREE.MeshStandardMaterial({
    color: 0x684329,
    roughness: 0.9
});

const materialMaderaClara = new THREE.MeshStandardMaterial({
    color: 0x98704a,
    roughness: 0.85
});

const materialTela = new THREE.MeshStandardMaterial({
    color: 0x8b3430,
    roughness: 1
});

const materialTelaClara = new THREE.MeshStandardMaterial({
    color: 0xd8c6a5,
    roughness: 1
});

const materialVerdePlanta = new THREE.MeshStandardMaterial({
    color: 0x39733b,
    roughness: 1
});

const materialMaceta = new THREE.MeshStandardMaterial({
    color: 0x9a5738,
    roughness: 0.9
});

// ------------------------------------------
// ESTANTERÍA CON LIBROS Y PLANTAS
// ------------------------------------------

const grupoEstanteria = new THREE.Group();

// Laterales de la estantería
[-0.8, 0.8].forEach((x) => {
    const lateral = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 2.2, 0.45),
        materialMaderaMuebles
    );

    lateral.position.set(x, 1.1, 0);
    grupoEstanteria.add(lateral);
});

// Tablas horizontales
[0.08, 0.75, 1.42, 2.12].forEach((y) => {
    const balda = new THREE.Mesh(
        new THREE.BoxGeometry(1.72, 0.12, 0.5),
        materialMaderaClara
    );

    balda.position.set(0, y, 0);
    grupoEstanteria.add(balda);
});

// Libros decorativos en la balda inferior y central
const coloresLibros = [0x6e3028, 0x344c3a, 0x9b7845, 0x35445b, 0x8a583b];

for (let i = 0; i < 5; i++) {
    const libro = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.48 + (i % 2) * 0.08, 0.28),
        new THREE.MeshStandardMaterial({
            color: coloresLibros[i],
            roughness: 1
        })
    );

    libro.position.set(-0.58 + i * 0.2, 0.38, 0);
    grupoEstanteria.add(libro);
}

// Maceta decorativa en la balda superior
const macetaEstanteria = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.14, 0.22, 12),
    materialMaceta
);

macetaEstanteria.position.set(-0.35, 1.62, 0);
grupoEstanteria.add(macetaEstanteria);

// Hojas de la planta
for (let i = 0; i < 5; i++) {
    const hoja = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 10, 8),
        materialVerdePlanta
    );

    hoja.scale.set(0.65, 1.5, 0.65);
    hoja.position.set(
        -0.35 + Math.cos(i * 1.25) * 0.16,
        1.85 + (i % 2) * 0.08,
        Math.sin(i * 1.25) * 0.16
    );

    grupoEstanteria.add(hoja);
}

// Colocamos la estantería junto a la pared trasera izquierda
grupoEstanteria.position.set(3.75, -1, -3.9);
escena.add(grupoEstanteria);
objetosColision.push(grupoEstanteria);

// ------------------------------------------
// CAMA CON CABECERO, COLCHÓN Y MANTA
// ------------------------------------------

const grupoCama = new THREE.Group();

// Estructura de la cama
const baseCama = new THREE.Mesh(
    new THREE.BoxGeometry(1.8, 0.35, 2.8),
    materialMaderaMuebles
);

baseCama.position.set(0, 0.35, 0);
grupoCama.add(baseCama);

// Colchón
const colchon = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.28, 2.65),
    materialTelaClara
);

colchon.position.set(0, 0.65, 0);
grupoCama.add(colchon);

// Manta a los pies
const manta = new THREE.Mesh(
    new THREE.BoxGeometry(1.74, 0.12, 1.05),
    materialTela
);

manta.position.set(0, 0.84, 0.75);
grupoCama.add(manta);

// Almohada
const almohada = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.18, 0.45),
    materialTelaClara
);

almohada.position.set(0, 0.86, -0.95);
grupoCama.add(almohada);

// Cabecero
const cabecero = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.15, 0.16),
    materialMaderaClara
);

cabecero.position.set(0, 0.85, -1.38);
grupoCama.add(cabecero);

// Patas de la cama
for (const x of [-0.78, 0.78]) {
    for (const z of [-1.22, 1.22]) {
        const pata = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.45, 0.14),
            materialMaderaMuebles
        );

        pata.position.set(x, 0.15, z);
        grupoCama.add(pata);
    }
}

// La cama queda pegada a la pared izquierda
grupoCama.position.set(-3.65, -1, -3.15);
escena.add(grupoCama);
objetosColision.push(grupoCama);

// ------------------------------------------
// MESA DE MADERA
// ------------------------------------------

const grupoMesa = new THREE.Group();

// Tablero
const tableroMesa = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.14, 1.35),
    materialMaderaClara
);

tableroMesa.position.set(0, 1, 0);
grupoMesa.add(tableroMesa);

// Cuatro patas
for (const x of [-0.78, 0.78]) {
    for (const z of [-0.5, 0.5]) {
        const pataMesa = new THREE.Mesh(
            new THREE.BoxGeometry(0.14, 0.95, 0.14),
            materialMaderaMuebles
        );

        pataMesa.position.set(x, 0.48, z);
        grupoMesa.add(pataMesa);
    }
}

grupoMesa.position.set(1.45, -1, 0.7);
escena.add(grupoMesa);
objetosColision.push(grupoMesa);

// ------------------------------------------
// CUATRO SILLAS ALREDEDOR DE LA MESA
// ------------------------------------------

function crearSilla() {

    const silla = new THREE.Group();

    // Asiento
    const asiento = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.12, 0.65),
        materialMaderaClara
    );

    asiento.position.y = 0.55;
    silla.add(asiento);

    // Patas
    for (const x of [-0.24, 0.24]) {
        for (const z of [-0.24, 0.24]) {
            const pataSilla = new THREE.Mesh(
                new THREE.BoxGeometry(0.09, 0.55, 0.09),
                materialMaderaMuebles
            );

            pataSilla.position.set(x, 0.28, z);
            silla.add(pataSilla);
        }
    }

    // Respaldo
    const respaldo = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.75, 0.1),
        materialMaderaMuebles
    );

    respaldo.position.set(0, 1.0, -0.28);
    silla.add(respaldo);

    return silla;
}

// Dos sillas a cada lado de la mesa
const posicionesSillas = [
    [0.15, 0.7, Math.PI / 2],
    [2.75, 0.7, -Math.PI / 2],
    [1.45, -0.35, 0],
    [1.45, 1.75, Math.PI]
];

posicionesSillas.forEach((datos) => {

    const silla = crearSilla();

    silla.position.set(datos[0], -1, datos[1]);
    silla.rotation.y = datos[2];

    escena.add(silla);
    objetosColision.push(silla);

});


// Comprueba si el jugador está apuntando a un objeto interactuable
function comprobarInteraccion() {

    const centroPantalla = new THREE.Vector2(0, 0);
    raycaster.setFromCamera(centroPantalla, camara);

    const intersecciones = raycaster.intersectObjects(
        objetosInteractuables,
        true
    );

    const puntoMira = document.getElementById('punto-mira');
    const cursorInteraccion = document.getElementById('cursor-interaccion');
    const mensajeInteraccion = document.getElementById('mensaje-interaccion');

    if (intersecciones.length > 0) {

        puntoMira.style.display = 'none';
        cursorInteraccion.style.display = 'block';

        const objetoDetectado = intersecciones[0].object;
        const esPuerta = grupoPuerta.getObjectById(objetoDetectado.id);
        const esLlave = grupoLlave.getObjectById(objetoDetectado.id);

        const indiceCajon = gruposCajones.findIndex((cajon) =>
            cajon.getObjectById(objetoDetectado.id)
        );

        if (esLlave && !tieneLlave && cajonesAbiertos[0]) {

            mensajeInteraccion.textContent = 'Pulsa E para coger la llave';
            mensajeInteraccion.style.display = 'block';

        } else if (esPuerta && !tieneLlave) {

            mensajeInteraccion.textContent =
                'Puerta bloqueada, necesitas una llave para abrirla.';
            mensajeInteraccion.style.display = 'block';

        } else if (esPuerta && tieneLlave && !puertaAbierta) {

            mensajeInteraccion.textContent = 'Pulsa E para abrir la puerta';
            mensajeInteraccion.style.display = 'block';

        } else if (esPuerta && puertaAbierta) {

            mensajeInteraccion.textContent = 'La puerta está abierta. ¡Puedes salir!';
            mensajeInteraccion.style.display = 'block';

        } else if (indiceCajon !== -1) {

            mensajeInteraccion.textContent = cajonesAbiertos[indiceCajon]
                ? 'Pulsa E para cerrar'
                : 'Pulsa E para abrir';
            mensajeInteraccion.style.display = 'block';

        } else {

            mensajeInteraccion.style.display = 'none';

        }

    } else {

        puntoMira.style.display = 'block';
        cursorInteraccion.style.display = 'none';
        mensajeInteraccion.style.display = 'none';

    }
}


// Comprobamos si el jugador está chocando con alguno de los muebles
function comprobarColision() {

    // Revisamos todos los objetos registrados como obstáculos
    for (const objeto of objetosColision) {

        // Calculamos la caja que ocupa el objeto en el mundo 3D
        const cajaObjeto = new THREE.Box3().setFromObject(objeto);

        // Buscamos el punto más cercano al jugador en el plano horizontal
        const puntoMasCercano = new THREE.Vector3(
            THREE.MathUtils.clamp(
                camara.position.x,
                cajaObjeto.min.x,
                cajaObjeto.max.x
            ),
            camara.position.y,
            THREE.MathUtils.clamp(
                camara.position.z,
                cajaObjeto.min.z,
                cajaObjeto.max.z
            )
        );

        // Calculamos la distancia horizontal entre el jugador y el objeto
        const diferenciaX = camara.position.x - puntoMasCercano.x;
        const diferenciaZ = camara.position.z - puntoMasCercano.z;
        const distancia = Math.hypot(diferenciaX, diferenciaZ);

        // Si estamos demasiado cerca, existe una colisión
        if (distancia < radioJugador) {
            return true;
        }

    }

    return false;
}

// Material del pomo de la puerta
const materialPomo = new THREE.MeshStandardMaterial({
    color: 0x242424,
    metalness: 0.7,
    roughness: 0.85
});

// Material de las bisagras
const materialBisagras = new THREE.MeshStandardMaterial({
    color: 0x242424,
    metalness: 0.7,
    roughness: 0.85
});

// Geometría de las bisagras
const geometriaBisagra = new THREE.BoxGeometry(0.12, 0.3, 0.08);

// Alturas de las tres bisagras
const alturasBisagras = [1.1, 0.2, -0.7];

alturasBisagras.forEach((altura) => {
    const bisagra = new THREE.Mesh(
        geometriaBisagra,
        materialBisagras
    );

    bisagra.position.set(0.75, altura, -4.60);
    escena.add(bisagra);
});

// Geometría redonda del pomo
const geometriaPomo = new THREE.SphereGeometry(0.09, 16, 16);

// Creamos el pomo
const pomo = new THREE.Mesh(geometriaPomo, materialPomo);

// Colocamos el pomo
pomo.position.set(-1.25, 0.2, 0.15);

// Creamos la pared frontal
const paredFrontal = new THREE.Mesh(geometriaPared, materialPared);
paredFrontal.position.set(0, 1, 4.9);

// ==========================================
// PAREDES LATERALES Y VENTANAS
// ==========================================

// La pared lateral derecha se divide en varias piezas
// para dejar dos huecos donde colocaremos las ventanas.
const paredLateral = new THREE.Group();

// Tramos de pared entre las dos ventanas
const tramosParedDerecha = [
    { ancho: 2.2, z: -3.9 },
    { ancho: 2.4, z: 0 },
    { ancho: 2.2, z: 3.9 }
];

tramosParedDerecha.forEach((tramo) => {
    const piezaPared = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 4, tramo.ancho),
        materialPared
    );

    piezaPared.position.set(4.9, 1, tramo.z);
    paredLateral.add(piezaPared);
});

// Partes superiores e inferiores que forman los huecos de las ventanas
[-2, 2].forEach((posicionZ) => {

    const parteInferior = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 1, 1.6),
        materialPared
    );

    parteInferior.position.set(4.9, -0.5, posicionZ);
    paredLateral.add(parteInferior);

    const parteSuperior = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 1.5, 1.6),
        materialPared
    );

    parteSuperior.position.set(4.9, 2.25, posicionZ);
    paredLateral.add(parteSuperior);

});

// La pared lateral izquierda permanece completa
const geometriaParedLateral = new THREE.BoxGeometry(0.2, 4, 10);

const paredLateralIzquierda = new THREE.Mesh(
    geometriaParedLateral,
    materialPared
);

paredLateralIzquierda.position.set(-4.9, 1, 0);

// Material de los cristales
const materialCristal = new THREE.MeshStandardMaterial({
    color: 0x9bc7d8,
    transparent: true,
    opacity: 0.22,
    roughness: 0.15,
    metalness: 0.1
});

// Material de los marcos de las ventanas
const materialMarcoVentana = new THREE.MeshStandardMaterial({
    color: 0x59351f,
    roughness: 0.85
});

// Creamos las dos ventanas en los huecos de la pared
[-2, 2].forEach((posicionZ) => {

    const ventana = new THREE.Group();

    // Cristal
    const cristal = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 1.5, 1.6),
        materialCristal
    );

    cristal.position.set(4.78, 0.75, posicionZ);
    ventana.add(cristal);

    // Marco superior e inferior
    [-0.75, 0.75].forEach((desplazamientoY) => {
        const travesano = new THREE.Mesh(
            new THREE.BoxGeometry(0.16, 0.12, 1.8),
            materialMarcoVentana
        );

        travesano.position.set(
            4.78,
            0.75 + desplazamientoY,
            posicionZ
        );

        ventana.add(travesano);
    });

    // Marco vertical izquierdo y derecho
    [-0.85, 0.85].forEach((desplazamientoZ) => {
        const montante = new THREE.Mesh(
            new THREE.BoxGeometry(0.16, 1.6, 0.12),
            materialMarcoVentana
        );

        montante.position.set(
            4.78,
            0.75,
            posicionZ + desplazamientoZ
        );

        ventana.add(montante);
    });

    // Separador vertical central
    const separador = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.5, 0.08),
        materialMarcoVentana
    );

    separador.position.set(4.78, 0.75, posicionZ);
    ventana.add(separador);

    escena.add(ventana);

});

// ==========================================
// BOSQUE VISIBLE DESDE LAS VENTANAS
// ==========================================

// Suelo exterior amplio para poder caminar fuera de la cabaña
const materialSueloBosque = new THREE.MeshStandardMaterial({
    color: 0x527b38,
    roughness: 1
});

const sueloBosque = new THREE.Mesh(
    new THREE.PlaneGeometry(50, 50),
    materialSueloBosque
);

sueloBosque.rotation.x = -Math.PI / 2;
sueloBosque.position.set(10, -0.98, 0);
escena.add(sueloBosque);

// Sol visible desde las ventanas y al salir de la cabaña
const sol = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0xffe58a })
);

sol.position.set(13, 7, -8);
escena.add(sol);

// Creamos nubes blancas con varias esferas agrupadas
const materialNube = new THREE.MeshBasicMaterial({ color: 0xffffff });

function crearNube(x, y, z, escala = 1) {

    const nube = new THREE.Group();
    const partes = [
        [-0.55, 0, 0, 0.42],
        [-0.15, 0.18, 0, 0.52],
        [0.35, 0.05, 0, 0.45],
        [0.65, -0.02, 0, 0.32]
    ];

    partes.forEach((parte) => {
        const esfera = new THREE.Mesh(
            new THREE.SphereGeometry(parte[3], 16, 12),
            materialNube
        );
        esfera.position.set(parte[0], parte[1], parte[2]);
        nube.add(esfera);
    });

    nube.scale.setScalar(escala);
    nube.position.set(x, y, z);
    escena.add(nube);
}

crearNube(9, 6, -2, 1.1);
crearNube(14, 7, 2, 1.35);
crearNube(11, 8, -9, 0.95);
crearNube(17, 5.5, -5, 1.1);

// Materiales de los árboles
const materialTronco = new THREE.MeshStandardMaterial({
    color: 0x4b3020,
    roughness: 1
});

const materialesCopas = [
    new THREE.MeshStandardMaterial({ color: 0x173b25, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x24502d, roughness: 1 }),
    new THREE.MeshStandardMaterial({ color: 0x304f2b, roughness: 1 })
];

// Creamos varios árboles fuera de la cabaña
const posicionesArboles = [
    [7, -5, 3.5], [8, -2, 4.5], [10, 1, 3.8],
    [7, 4, 4.2], [11, 6, 5], [9, -7, 4.8],
    [12, -3, 5.5], [12, 3, 4.5], [6.5, 7, 3.8],
    [10, -9, 4.5], [13, 8, 5.2], [8, 0, 5.5]
];

posicionesArboles.forEach((datos, indice) => {

    const [x, z, altura] = datos;
    const arbol = new THREE.Group();

    const tronco = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.2, altura, 8),
        materialTronco
    );

    tronco.position.y = altura / 2;
    arbol.add(tronco);

    const copa = new THREE.Mesh(
        new THREE.ConeGeometry(1.05, 2.8, 8),
        materialesCopas[indice % materialesCopas.length]
    );

    copa.position.y = altura + 0.7;
    arbol.add(copa);

    arbol.position.set(x, -1, z);
    escena.add(arbol);

});

// Creamos el techo
const geometriaTecho = new THREE.BoxGeometry(10, 0.2, 10);

const materialTecho = new THREE.MeshStandardMaterial({
    color: 0x8B6545,
    roughness: 0.9
});

const techo = new THREE.Mesh(geometriaTecho, materialTecho);
techo.position.set(0, 3.1, 0);

// Creamos las bombillas del techo
const geometriaBombilla = new THREE.SphereGeometry(0.12, 16, 16);

const materialBombilla = new THREE.MeshStandardMaterial({
    color: 0xffa64d,
    emissive: 0xff8c32,
    emissiveIntensity: 2
});

// Posiciones de las cuatro bombillas
const posicionesBombillas = [
    [-2.5, 2.85, -2.5],
    [2.5, 2.85, -2.5],
    [-2.5, 2.85, 2.5],
    [2.5, 2.85, 2.5]
];

// Creamos las cuatro bombillas
posicionesBombillas.forEach((posicion) => {
    const bombilla = new THREE.Mesh(
        geometriaBombilla,
        materialBombilla
    );

    bombilla.position.set(
        posicion[0],
        posicion[1],
        posicion[2]
    );

    escena.add(bombilla);

    // Creamos la luz real de la bombilla
    const luzBombilla = new THREE.PointLight(0xffa64d, 25, 10);

    luzBombilla.position.set(
        posicion[0],
        posicion[1],
        posicion[2]
    );

    escena.add(luzBombilla);
});

// Añadimos los elementos a la escena
escena.add(paredTraseraIzquierda);
escena.add(paredTraseraDerecha);
escena.add(parteSuperiorPuerta);
escena.add(marcoIzquierdo);
escena.add(marcoDerecho);
escena.add(marcoSuperior);
escena.add(paredLateral);
escena.add(paredLateralIzquierda);
escena.add(paredFrontal);
escena.add(techo);
escena.add(suelo);
grupoPuerta.add(pomo);

// Controlamos el estado de la puerta
let puertaAbierta = false;
let rotacionPuertaObjetivo = 0;

// Creamos el renderer
const renderer = new THREE.WebGLRenderer();

renderer.shadowMap.enabled = true;
renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

// Adaptamos el juego cuando cambia el tamaño de la ventana
window.addEventListener('resize', () => {

    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});

// Configuramos los controles en primera persona
const controles = new PointerLockControls(camara, renderer.domElement);

renderer.domElement.addEventListener('click', () => {
    controles.lock();
});

// Guardamos el estado de las teclas
const teclas = {
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false
};

// Definimos la velocidad y los límites
const velocidad = 5;
const limiteHabitacion = 4.5;

// Variables de las físicas
const gravedad = 20;
const fuerzaSalto = 7;
const alturaSuelo = 0.8;

let velocidadVertical = 0;

// Creamos el reloj
const reloj = new THREE.Timer();

// Detectamos cuando pulsamos una tecla
document.addEventListener('keydown', (evento) => {
    if (evento.code in teclas) {
        teclas[evento.code] = true;
    }
});

// Detectamos cuándo el jugador pulsa la tecla E
document.addEventListener('keydown', (evento) => {

    if (evento.code === 'KeyE' && !evento.repeat) {

        raycaster.setFromCamera(new THREE.Vector2(0, 0), camara);

        const intersecciones = raycaster.intersectObjects(
            objetosInteractuables,
            true
        );

        if (intersecciones.length > 0) {

            const objetoDetectado = intersecciones[0].object;
            const esPuerta = grupoPuerta.getObjectById(objetoDetectado.id);
            const esLlave = grupoLlave.getObjectById(objetoDetectado.id);

            const indiceCajon = gruposCajones.findIndex((cajon) =>
                cajon.getObjectById(objetoDetectado.id)
            );

            // Recogemos la llave solo cuando el primer cajón está abierto
            if (esLlave && !tieneLlave && cajonesAbiertos[0]) {

                tieneLlave = true;
                grupoLlave.visible = false;
                console.log('Has recogido la llave.');

            } else if (esPuerta && tieneLlave && !puertaAbierta) {

                // Desbloqueamos y abrimos la puerta
                puertaAbierta = true;
                rotacionPuertaObjetivo = Math.PI / 2;
                console.log('Has abierto la puerta. ¡Puedes salir!');

            } else if (indiceCajon !== -1) {

                cajonesAbiertos[indiceCajon] = !cajonesAbiertos[indiceCajon];

            }

        }

    }

});

// Detectamos cuando soltamos una tecla
document.addEventListener('keyup', (evento) => {
    if (evento.code in teclas) {
        teclas[evento.code] = false;
    }
});

// Detectamos el salto
document.addEventListener('keydown', (evento) => {
    if (evento.code === 'Space' && !evento.repeat) {
        if (camara.position.y <= alturaSuelo) {
            velocidadVertical = fuerzaSalto;
        }
    }
});

// Bucle principal del videojuego
function animar() {
    requestAnimationFrame(animar);

    reloj.update();
    const deltaTime = reloj.getDelta();

    // Aplicamos la gravedad
    velocidadVertical -= gravedad * deltaTime;

    // Actualizamos la posición vertical
    camara.position.y += velocidadVertical * deltaTime;

    // Comprobamos si el jugador ha llegado al suelo
    if (camara.position.y < alturaSuelo) {
        camara.position.y = alturaSuelo;
        velocidadVertical = 0;
    }

    // Calculamos la dirección del movimiento
    const direccion = new THREE.Vector2(
        Number(teclas.KeyD) - Number(teclas.KeyA),
        Number(teclas.KeyW) - Number(teclas.KeyS)
    );

    // Normalizamos para mantener la misma velocidad en diagonal
    if (direccion.lengthSq() > 0) {
        direccion.normalize();
    }

    // Guardamos la posición completa antes de movernos lateralmente
    const posicionAnteriorLateral = camara.position.clone();

    // Aplicamos el movimiento lateral
    controles.moveRight(direccion.x * velocidad * deltaTime);

    // Si chocamos, restauramos X y Z para deshacer todo el movimiento
    if (comprobarColision()) {
        camara.position.copy(posicionAnteriorLateral);
    }

    // Guardamos la posición completa antes de avanzar o retroceder
    const posicionAnteriorProfundidad = camara.position.clone();

    // Aplicamos el movimiento hacia delante o atrás
    controles.moveForward(direccion.y * velocidad * deltaTime);

    // Si chocamos, restauramos X y Z para deshacer todo el movimiento
    if (comprobarColision()) {
        camara.position.copy(posicionAnteriorProfundidad);
    }

    // Limitamos el movimiento dentro de la habitación
    camara.position.x = THREE.MathUtils.clamp(
        camara.position.x,
        -limiteHabitacion,
        limiteHabitacion
    );

    // Solo podemos atravesar la pared trasera cuando la puerta está abierta
    const puedeSalirPorPuerta = puertaAbierta && Math.abs(camara.position.x) < 0.65;
    const limiteExterior = puedeSalirPorPuerta ? -24 : -limiteHabitacion;

    camara.position.z = THREE.MathUtils.clamp(
        camara.position.z,
        limiteExterior,
        limiteHabitacion
    );

    // La puerta gira suavemente hasta quedar abierta
    grupoPuerta.rotation.y = THREE.MathUtils.damp(
        grupoPuerta.rotation.y,
        rotacionPuertaObjetivo,
        5,
        deltaTime
    );

    comprobarInteraccion();
    animarCajones(deltaTime);

    // Dibujamos la escena
    renderer.render(escena, camara);
}

animar();
