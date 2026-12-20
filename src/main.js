
import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

console.log("El videojuego se ha iniciado correctamente");

// Creamos la escena
const escena = new THREE.Scene();

// Creamos la iluminación
const luzAmbiente = new THREE.AmbientLight(0xffffff, 1);
escena.add(luzAmbiente);

const luzDireccional = new THREE.DirectionalLight(0xffffff, 0);
luzDireccional.castShadow = true;
luzDireccional.position.set(3, 5, 5);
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

        const indiceCajon = gruposCajones.findIndex((cajon) =>
            cajon.getObjectById(objetoDetectado.id)
        );

        if (esPuerta && !tieneLlave) {

            mensajeInteraccion.textContent =
                'Puerta bloqueada, necesitas una llave para abrirla.';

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

// Creamos la pared lateral derecha
const geometriaParedLateral = new THREE.BoxGeometry(0.2, 4, 10);

const paredLateral = new THREE.Mesh(
    geometriaParedLateral,
    materialPared
);

paredLateral.position.set(4.9, 1, 0);

// Creamos la pared lateral izquierda
const paredLateralIzquierda = new THREE.Mesh(
    geometriaParedLateral,
    materialPared
);

paredLateralIzquierda.position.set(-4.9, 1, 0);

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
let animandoPuerta = false;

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

            const indiceCajon = gruposCajones.findIndex((cajon) =>
                cajon.getObjectById(objetoDetectado.id)
            );

            if (indiceCajon !== -1) {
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

    // Aplicamos el movimiento
    controles.moveRight(direccion.x * velocidad * deltaTime);
    controles.moveForward(direccion.y * velocidad * deltaTime);

    // Limitamos el movimiento dentro de la habitación
    camara.position.x = THREE.MathUtils.clamp(
        camara.position.x,
        -limiteHabitacion,
        limiteHabitacion
    );

    camara.position.z = THREE.MathUtils.clamp(
        camara.position.z,
        -limiteHabitacion,
        limiteHabitacion
    );

    comprobarInteraccion();
    animarCajones(deltaTime);

    // Dibujamos la escena
    renderer.render(escena, camara);
}

animar();
