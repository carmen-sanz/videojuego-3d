// // Importamos todas las funcionalidades de Three.js y las agrupamos bajo el nombre THREE para poder utilizarlas en el proyecto.
import * as THREE from 'three';

// Importamos PointerLockControls, un complemento de Three.js que permite controlar la cámara en primera persona mediante el movimiento del ratón.
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

console.log("El videojuego se ha iniciado correctamente");

//  Creamos la escena
const escena = new THREE.Scene();

//  Creamos la iluminación
const luzAmbiente = new THREE.AmbientLight(0xffffff, 1);
escena.add(luzAmbiente);

const luzDireccional = new THREE.DirectionalLight(0xffffff, 2);
luzDireccional.castShadow = true;
luzDireccional.position.set(3, 5, 5);
escena.add(luzDireccional);

// Añadimos luz azul, mas futurista
const luzAzul = new THREE.PointLight(0x168cff, 150, 20);
luzAzul.position.set(0, 2, 0);

// Añadimos luz a la escena
escena.add(luzAzul);

//  Creamos la cámara
const camara = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camara.position.set(0, 0.8, 3);


//  Creamos el suelo
const geometriaSuelo = new THREE.PlaneGeometry(10, 10);
const materialSuelo = new THREE.MeshStandardMaterial({
    color: 0x808080,
    roughness: 0.8
});
const suelo = new THREE.Mesh(geometriaSuelo, materialSuelo);
suelo.rotation.x = -Math.PI / 2;
suelo.position.y = -1;
suelo.receiveShadow = true;

// Creamos pared trasera
const geometriaPared = new THREE.BoxGeometry(10, 4, 0.2);
const materialPared = new THREE.MeshStandardMaterial({
    color: 0x303846,
    roughness: 0.9
});
const pared = new THREE.Mesh(geometriaPared, materialPared);
pared.position.set(0, 1, -4.9);

// Creamos pared frontal
// Creamos la pared frontal
const paredFrontal = new THREE.Mesh(
    geometriaPared,
    materialPared
);

paredFrontal.position.set(0, 1, 4.9);

// Creamos pared lateral derecha
const geometriaParedLateral = new THREE.BoxGeometry(0.2, 4, 10);
const paredLateral = new THREE.Mesh(
    geometriaParedLateral,
    materialPared
);
paredLateral.position.set(4.9, 1, 0);

// Creamos pared lateral izquierda
const paredLateralIzquierda = new THREE.Mesh(
    geometriaParedLateral,
    materialPared
);
paredLateralIzquierda.position.set(-4.9, 1, 0);

// Creamos el techo
// Creamos el techo
const geometriaTecho = new THREE.BoxGeometry(10, 0.2, 10);

const techo = new THREE.Mesh(
    geometriaTecho,
    materialPared
);
techo.position.set(0, 3.1, 0);



// Añadimos las paredes a la escena
escena.add(pared);
escena.add(paredLateral);
escena.add(paredLateralIzquierda);
escena.add(paredFrontal)

// Añadimos el techo
escena.add(techo);

// Añadimos el suelo a la escena
escena.add(suelo);

//  Creamos el renderer
const renderer = new THREE.WebGLRenderer();
renderer.shadowMap.enabled = true;
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controles = new PointerLockControls(camara, renderer.domElement);
renderer.domElement.addEventListener('click', () => {
    controles.lock();
});

// Guardamos el estado de las teclas de movimiento
const teclas = {
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false
};
// Definimos la velocidad de movimiento del jugador
const velocidad = 5;
const limiteHabitacion = 4.5;

// Variables para las físicas del jugador
const gravedad = 20;
const fuerzaSalto = 7;
const alturaSuelo = 0.8;

let velocidadVertical = 0;

// Creamos un reloj para medir el tiempo entre fotogramas
const reloj = new THREE.Timer();

// Detectamos cuando pulsamos una tecla
document.addEventListener('keydown', (evento) => {
    if (evento.code in teclas) {
        teclas[evento.code] = true;
    }
});

// Detectamos cuando soltamos una tecla
document.addEventListener('keyup', (evento) => {
    if (evento.code in teclas) {
        teclas[evento.code] = false;
    }
});

// Detectamos cuando el jugador pulsa la barra espaciadora
document.addEventListener('keydown', (evento) => {
    if (evento.code === 'Space' && !evento.repeat) {
        if (camara.position.y <= alturaSuelo) {
            velocidadVertical = fuerzaSalto;
        }
    }
});

// Creamos un bucle para actualizar y dibujar la escena continuamente
function animar() {
    requestAnimationFrame(animar);
    reloj.update();
    const deltaTime = reloj.getDelta();

    // Aplicamos la gravedad al jugador
    velocidadVertical -= gravedad * deltaTime;

    // Actualizamos la posición vertical
    camara.position.y += velocidadVertical * deltaTime;
    const desplazamiento = velocidad * deltaTime;

    // Añadimos movimiento con AWSD
    if (teclas.KeyW) {
        controles.moveForward(desplazamiento);
    }

    if (teclas.KeyS) {
        controles.moveForward(-desplazamiento);
    }

    if (teclas.KeyA) {
        controles.moveRight(-desplazamiento);
    }

    if (teclas.KeyD) {
        controles.moveRight(desplazamiento);
    }


    // Limitamos el movimiento del jugador dentro de la habitación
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
    // Comprobamos si el jugador ha llegado al suelo
    if (camara.position.y < alturaSuelo) {
        camara.position.y = alturaSuelo;
        velocidadVertical = 0;
    }

    renderer.render(escena, camara);
}
animar();