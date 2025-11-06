import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
const sizes = {
    width:window.innerWidth,
    height:window.innerHeight
}
const camera = new THREE.PerspectiveCamera( 75,sizes.width /sizes.height, 0.1, 1000 );
const canvas = document.getElementById("exp-canvas")
const renderer = new THREE.WebGLRenderer({canvas:canvas});
renderer.setSize( sizes.width, sizes.height );
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

camera.position.x = 25.873951804363028
camera.position.y = 6.173477219583796 
camera.position.z = 10.674672787831362

const controls = new OrbitControls( camera, canvas );
controls.update();

const loader = new GLTFLoader();

loader.load( './CatPortfolioFinal.glb', function ( gltf ) {

  scene.add( gltf.scene );
  console.log(gltf)

}, undefined, function ( error ) {
    
  console.error( error );
  
} );


const light = new THREE.DirectionalLight( 0x404040 ,10); // soft white light

scene.add( light );

function handleResize()
{
    sizes.height = window.innerHeight;
        sizes.width = window.innerWidth;
        
        camera.aspect = sizes.width/sizes.height 
        camera.updateProjectionMatrix();
        
        renderer.setSize(sizes.width,sizes.height);
    }
    function animate() {
        
        cube.rotation.x += 0.01;
        cube.rotation.y += 0.01;
        
        renderer.render( scene, camera );
        console.log(camera.position)
    }
    renderer.setAnimationLoop( animate );
    window.addEventListener('resize',handleResize)