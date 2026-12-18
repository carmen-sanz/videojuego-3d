import * as THREE from 'three';

console.log("El videojuego se ha iniciado correctamente");

const escena = new THREE.Scene();
const camara = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camara.position.set(0, 0, 5);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.render(escena, camara);

console.log(escena);