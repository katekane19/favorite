document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll("nav a");
    navLinks.forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll(".card, section h2").forEach(el => {
        observer.observe(el);
    });

    const cart = [];
    const buttons = document.querySelectorAll(".add-to-cart");
    const cartList = document.querySelector("#cart-items");
    const cartCount = document.querySelector("#cart-count");
    const cartTotal = document.querySelector("#cart-total");

    function updateCart() {
        cartList.innerHTML = "";
        let total = 0;
        cart.forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.name} - ${item.price} ₽`;
            cartList.appendChild(li);
            total += item.price;
        });
        cartCount.textContent = cart.length;
        cartTotal.textContent = total;
    }

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const name = btn.dataset.name;
            const price = parseInt(btn.dataset.price);
            cart.push({ name, price });
            updateCart();
        });
    });

    const canvas = document.createElement("canvas");
    canvas.id = "spiderCanvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    function drawWeb(x, y, radius, lines) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.2)";
        ctx.stroke();
        for (let i = 0; i < lines; i++) {
            const angle = (Math.PI * 2 / lines) * i;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + radius * Math.cos(angle), y + radius * Math.sin(angle));
            ctx.stroke();
        }
    }

    function animateWeb() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let r = 50; r < canvas.width / 2; r += 80) {
            drawWeb(canvas.width / 2, canvas.height / 2, r, 12);
        }
        requestAnimationFrame(animateWeb);
    }
    animateWeb();

    const spider = document.createElement("div");
    spider.classList.add("spider");
    document.body.appendChild(spider);

    let posY = 0;
    function dropSpider() {
        posY += 2;
        spider.style.top = posY + "px";
        if (posY < window.innerHeight - 50) {
            requestAnimationFrame(dropSpider);
        }
    }
    dropSpider();

    const phrases = [
        "With great power comes great responsibility.",
        "I am Spider-Man!",
        "The city needs me tonight.",
        "Web-slinging never gets old.",
        "Saving people is my job."
    ];
    const phraseBox = document.createElement("div");
    phraseBox.classList.add("wave-text");
    document.body.appendChild(phraseBox);

    function randomPhrase() {
        const phrase = phrases[Math.floor(Math.random() * phrases.length)];
        phraseBox.innerHTML = "";
        phrase.split("").forEach(ch => {
            const span = document.createElement("span");
            span.textContent = ch;
            phraseBox.appendChild(span);
        });
    }
    randomPhrase();
    setInterval(randomPhrase, 7000);

    const loader = document.createElement("div");
    loader.classList.add("loader");
    document.body.appendChild(loader);
    setTimeout(() => loader.style.display = "none", 4000);

    const btnTop = document.createElement("button");
    btnTop.textContent = "↑ Наверх";
    btnTop.style.position = "fixed";
    btnTop.style.bottom = "20px";
    btnTop.style.right = "20px";
    btnTop.style.display = "none";
    btnTop.classList.add("button");
    document.body.appendChild(btnTop);

    btnTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            btnTop.style.display = "block";
        } else {
            btnTop.style.display = "none";
        }
    });

    const textEls = document.querySelectorAll("h2, p");
    textEls.forEach(el => {
        el.addEventListener("mouseover", () => {
            el.classList.add("shake");
        });
        el.addEventListener("mouseout", () => {
            el.classList.remove("shake");
        });
    });

    const stars = [];
    for (let i = 0; i < 100; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 2
        });
    }

    function drawStars() {
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        stars.forEach(star => {
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function animateStars() {
        drawStars();
        stars.forEach(star => {
            star.y += 0.2;
            if (star.y > canvas.height) star.y = 0;
        });
        requestAnimationFrame(animateStars);
    }
    animateStars();

    window.addEventListener("resize", () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
});
