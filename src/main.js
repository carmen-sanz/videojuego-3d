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

const geometria = new THREE.BoxGeometry(1, 1, 1);

const material = new THREE.MeshBasicMaterial({
    color: 0x00ff00
});

const cubo = new THREE.Mesh(geometria, material);

cubo.rotation.y = Math.PI / 4;
cubo.rotation.x = Math.PI / 6;

const aristas = new THREE.EdgesGeometry(geometria);
const lineas = new THREE.LineBasicMaterial({ color: 0x000000 });
const bordes = new THREE.LineSegments(aristas, lineas);

cubo.add(bordes);

escena.add(cubo);

const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);

document.body.appendChild(renderer.domElement);

renderer.render(escena, camara);

console.log(escena);