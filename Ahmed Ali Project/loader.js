window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    // إنشاء Canvas للجزيئات
    const canvas = document.getElementById("particles");
    const ctx = canvas.getContext("2d");

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    const particles = [];

    function createExplosion() {

        particles.length = 0;

        for (let i = 0; i < 180; i++) {

            particles.push({

                x: canvas.width / 2,

                y: canvas.height / 2,

                vx: (Math.random() - 0.5) * 12,

                vy: (Math.random() - 0.5) * 12,

                r: Math.random() * 3 + 1,

                alpha: 1

            });

        }

    }

    function animateParticles() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {

            p.x += p.vx;
            p.y += p.vy;

            p.vx *= 0.985;
            p.vy *= 0.985;

            p.alpha -= 0.012;

            ctx.beginPath();

            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);

            ctx.fillStyle = `rgba(168,85,247,${p.alpha})`;

            ctx.fill();

        });

        for (let i = particles.length - 1; i >= 0; i--) {

            if (particles[i].alpha <= 0) {

                particles.splice(i, 1);

            }

        }

        requestAnimationFrame(animateParticles);

    }

    animateParticles();

    setTimeout(() => {

        createExplosion();

        loader.style.transition = "opacity .8s ease";

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.remove();

        }, 800);

    }, 2200);

});
window.addEventListener("load",()=>{

const loader=document.getElementById("loader");
const orb=document.querySelector(".orb");
const rings=document.querySelector(".rings");

setTimeout(()=>{

loader.classList.add("flash");

orb.classList.add("explode");

rings.classList.add("explode");

setTimeout(()=>{

loader.classList.add("hide");

},400);

setTimeout(()=>{

loader.remove();

},1300);

},2200);

});