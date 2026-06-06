// GSAP

gsap.from("h1",{

opacity:0,
y:-100,
duration:1.5

});

gsap.from(".content p",{

opacity:0,
y:100,
duration:1.5,
delay:.5

});

gsap.from("#enterStore",{

scale:0,
duration:1,
delay:1

});

// BUTTON

function buyItem(item){

alert(
"Congratulations!\n\nYou now own:\n\n" +
item
);

}

// THREE JS

const scene =
new THREE.Scene();

const camera =
new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
);

const renderer =
new THREE.WebGLRenderer({
alpha:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

document.body.appendChild(
renderer.domElement
);

renderer.domElement.style.position =
"fixed";

renderer.domElement.style.top =
"0";

renderer.domElement.style.zIndex =
"-1";

const geometry =
new THREE.SphereGeometry(
1.5,
32,
32
);

const material =
new THREE.MeshBasicMaterial({
wireframe:true,
color:0xffd700
});

const moon =
new THREE.Mesh(
geometry,
material
);

scene.add(moon);

camera.position.z=5;

function animate(){

requestAnimationFrame(
animate
);

moon.rotation.y+=0.01;
moon.rotation.x+=0.005;

renderer.render(
scene,
camera
);

}

animate();