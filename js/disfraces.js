const costumes = [
    {
        name: "Payaso Plim Plim",
        image: "images/disfraces/plim-plim.jpg",
        tags: ["dibujitos", "clasicos", "payaso"]
    },
    {
        name: "Abejita",
        image: "images/disfraces/abejita.jpg",
        tags: ["animales", "payaso plim plim"]
    },
    {
        name: "Alegría",
        image: "images/disfraces/alegria-N.jpg",
        tags: ["intensamente", "inside out", "pixar", "disney", "tendencias"]
    },

    {
        name: "Ana",
        image: "images/disfraces/ana-cabezon.jpg",
        tags: ["frozen","anna","disney","princesas","tendencias"]
    },

    {
        name: "Ana",
        image: "images/disfraces/ana.jpg",
        tags: ["frozen","anna","disney","princesas","tendencias"]
    },
    {
        name: "Elsa",
        image: "images/disfraces/elsa.jpg",
        tags: ["frozen", "disney", "princesas"]
    },
    {
        name: "Elsa",
        image: "images/disfraces/elsa-cabezon.jpg",
        tags: ["frozen", "disney", "princesas"]
    },
    {
        name: "Olaf",
        image: "images/disfraces/olaf.jpg",
        tags: ["frozen", "disney"]
    },
    {
        name: "Axel",
        image: "images/disfraces/axel-madagascar.jpg",
        tags: ["madagascar","animales"]
    },
    {
        name: "Zenón",
        image: "images/disfraces/zenon.jpg",
        tags: ["granja zenon", "dibujitos", "clasicos"]
    },
    {
        name: "Bartolito",
        image: "images/disfraces/bartolito.jpg",
        tags: ["granja zenon","dibujitos","animales"]
    },
    {
        name: "Vaca Lola",
        image: "images/disfraces/vaca-lola.jpg",
        tags: ["granja zenon", "dibujitos", "animales", "clasicos"]
    },
    {
        name: "Superman",
        image: "images/disfraces/superman.jpg",
        tags: ["dc", "superheroes", "liga de la justicia", "clasicos", "tendencias"]
    },
    {
        name: "Batman",
        image: "images/disfraces/batman.jpg",
        tags: ["dc", "liga de la justicia", "dibujitos", "superheroes", "clasicos"]
    },
    {
        name: "Mujer Maravilla",
        image: "images/disfraces/mujer-maravilla.jpg",
        tags: ["dc", "superheroes", "liga de la justicia", "wonder woman"]
    },
    {
        name: "Flash",
        image: "images/disfraces/flash.jpg",
        tags: ["dc", "superheroes", "liga de la justicia"]
    },
    {
        name: "Iron Man",
        image: "images/disfraces/iron-man.jpg",
        tags: ["marvel","superheroes","avenger", "clasicos"]
    },
    {
        name: "Capitán América",
        image: "images/disfraces/capitan-america.png",
        tags: ["marvel","superheroes", "vengador", "clasicos"]
    },
    {
        name: "Hulk",
        image: "images/disfraces/hulk.jpg",
        tags: ["marvel","superheroes","avenger", "clasicos"]
    },
    {
        name: "Spiderman",
        image: "images/disfraces/spiderman.jpg",
        tags: ["marvel", "superheroes", "avenger", "clasicos"]
    },
    {
        name: "Bella",
        image: "images/disfraces/bella.jpg",
        tags: ["bella y la bestia", "disney", "princesas", "clasicos"]
    },
    {
        name: "Bestia",
        image: "images/disfraces/bestia.jpg",
        tags: ["bella y la bestia","disney","clasicos"]
    },
    {
        name: "Blancanieves",
        image: "images/disfraces/blancanieves.jpg",
        tags: ["disney","princesas","clasicos"]
    },
    {
        name: "Maléfica",
        image: "images/disfraces/malefica.jpg",
        tags: ["la bella durmiente", "disney", "villano"]
    },
    {
        name: "Jazmín",
        image: "images/disfraces/jazmin.jpg",
        tags: ["aladdin", "aladin", "disney", "princesas"]
    },
    {
        name: "Mirabel",
        image: "images/disfraces/mirabel.jpg",
        tags: ["encanto", "disney", "princesas"]
    },
    {
        name: "Moana",
        image: "images/disfraces/moana.jpg",
        tags: ["moana", "disney", "princesas"]
    },
    {
        name: "Princesa Sofía",
        image: "images/disfraces/princesa-sofia.jpg",
        tags: ["disney", "princesas", "dibujitos"]
    },
    {
        name: "Rapunzel",
        image: "images/disfraces/rapunzel-cabezon.jpg",
        tags: ["enredados", "disney", "princesas", "tendencias"]
    },
    {
        name: "Rapunzel",
        image: "images/disfraces/rapunzel.jpg",
        tags: ["enredados", "disney", "princesas", "tendencias"]
    },
    {
        name: "Sirenita",
        image: "images/disfraces/sirenita.jpg",
        tags: ["disney", "princesas", "clasicos"]
    },
    {
        name: "Ben 10",
        image: "images/disfraces/ben-10.jpg",
        tags: ["cartoon network","dibujitos","superheroes","accion","clasicos"]
    },
    {
        name: "Power Ranger",
        image: "images/disfraces/power-ranger.jpg",
        tags: ["superheroes", "clasicos"]
    },
    {
        name: "Tortuga Ninja",
        image: "images/disfraces/tortuga-ninja.jpg",
        tags: ["tortuga ninja", "superheroes", "clasicos"]
    },
    {
        name: "Sonic",
        image: "images/disfraces/sonic.jpg",
        tags: ["sonic", "juego", "superheroes"]
    },
    {
        name: "Stitch",
        image: "images/disfraces/stitch.jpg",
        tags: ["lilo y stitch", "disney", "tendencias"]
    },
    {
        name: "Blue Rainbow",
        image: "images/disfraces/blue-rainbow.jpg",
        tags: ["rainbow friends","roblox","juego","dibujitos","tendencias"]
    },
    {
        name: "Bluey",
        image: "images/disfraces/bluey.jpg",
        tags: ["dibujitos","animales","perro"]
    },
    {
        name: "Bob Esponja",
        image: "images/disfraces/bob-esponja.jpg",
        tags: ["dibujitos", "nickelodeon", "clasicos"]
    },
    {
        name: "Woody",
        image: "images/disfraces/woody.jpg",
        tags: ["toy story", "disney", "pixar", "clasicos"]
    },
    {
        name: "Buzz Lightyear",
        image: "images/disfraces/buzz-lightyear.png",
        tags: ["toy story", "disney", "pixar"]
    },
    {
        name: "Jessie",
        image: "images/disfraces/jessie-N.jpg",
        tags: ["toy story", "disney", "pixar"]
    },
    {
        name: "Campanita",
        image: "images/disfraces/campanita.jpg",
        tags: ["peter pan", "disney", "princesas", "hada"]
    },
    {
        name: "Caperucita Roja",
        image: "images/disfraces/caperucita.png",
        tags: ["clasicos"]
    },
    {
        name: "Catboy",
        image: "images/disfraces/catboy.jpg",
        tags: ["pj masks", "heroes en pijama", "dibujitos", "superheroes", "disney", "tendencias"]
    },
    {
        name: "Owlette",
        image: "images/disfraces/owlette.jpg",
        tags: ["pj masks", "heroes en pijama", "dibujitos", "superheroes", "disney", "tendencias"]
    },
    {
        name: "Gekko",
        image: "images/disfraces/gekko.jpg",
        tags: ["pj masks", "heroes en pijama", "dibujitos", "superheroes", "disney", "tendencias"]
    },
    {
        name: "Chase",
        image: "images/disfraces/chase.jpg",
        tags: ["paw patrol", "patrulla canina", "dibujitos", "animales", "perro", "tendencias"]
    },
    {
        name: "Marshall",
        image: "images/disfraces/marshall.jpg",
        tags: ["paw patrol","patrulla canina","dibujitos","animales","perro", "tendencias"]
    },
    {
        name: "Skye",
        image: "images/disfraces/skye.jpg",
        tags: ["paw patrol", "patrulla canina", "dibujitos", "animales", "tendencias"]
    },
    {
        name: "Darth Vader",
        image: "images/disfraces/darth-vader.jpg",
        tags: ["star wars","villano"]
    },
    {
        name: "Deriva",
        image: "images/disfraces/deriva.jpg",
        tags: ["fortnite", "juego", "tendencias"]
    },
    {
        name: "Messi",
        image: "images/disfraces/messi.jpg",
        tags: ["seleccion argentina", "futbol", "tendencias", "dibu"]
    },
    {
        name: "Dibu",
        image: "images/disfraces/dibu.jpg",
        tags: ["seleccion argentina", "futbol", "tendencias", "messi"]
    },
    {
        name: "Dinosaurio",
        image: "images/disfraces/dinosaurio.jpg",
        tags: ["animales"]
    },
    {
        name: "Capibara",
        image: "images/disfraces/capibara.jpg",
        tags: ["animales"]
    },
    {
        name: "Oso (Masha y el Oso)",
        image: "images/disfraces/oso.jpg",
        tags: ["masha y el oso", "dibujitos", "animales"]
    },
    {
        name: "Unicornio",
        image: "images/disfraces/unicornio.jpg",
        tags: ["animales"]
    },
    {
        name: "Dra Juguetes",
        image: "images/disfraces/dra-juguetes.jpg",
        tags: ["doctora juguetes", "disney", "dibujitos"]
    },
    {
        name: "Goku",
        image: "images/disfraces/goku.jpg",
        tags: ["dragon ball", "superheroes", "clasicos", "juego"]
    },
    {
        name: "Jake el Pirata",
        image: "images/disfraces/jake-el-pirata.jpg",
        tags: ["disney","dibujitos"]
    },
    {
        name: "Kitty (clásica)",
        image: "images/disfraces/kitty-clasica.jpg",
        tags: ["hello kitty", "clasicos", "dibujitos", "animales"]
    },
    {
        name: "Kitty (nueva)",
        image: "images/disfraces/kitty-nueva.jpg",
        tags: ["hello kitty", "clasicos", "dibujitos", "animales"]
    },
    {
        name: "Kuromi",
        image: "images/disfraces/kuromi.jpg",
        tags: ["hello kitty", "dibujitos", "animales"]
    },
    {
        name: "Ladybug",
        image: "images/disfraces/ladybug.jpg",
        tags: ["miraculous", "miraculus", "superheroes", "tendencias", "dibujitos"]
    },
    {
        name: "Mario",
        image: "images/disfraces/mario.jpg",
        tags: ["mario bros","nintendo","juego","clasicos", "luigi"]
    },
    {
        name: "Luigi",
        image: "images/disfraces/luigi.jpg",
        tags: ["mario bros", "nintendo", "juego", "clasicos"]
    },
    {
        name: "Merlín",
        image: "images/disfraces/merlin.jpg",
        tags: ["mago", "disney"]
    },
    {
        name: "Merlina",
        image: "images/disfraces/merlina.jpg",
        tags: ["wednesday", "tendencias"]
    },
    {
        name: "Mickey (clásico)",
        image: "images/disfraces/mickey-clasico.jpg",
        tags: ["disney", "clasicos", "raton", "mouse", "minnie"]
    },
    {
        name: "Mickey (gala)",
        image: "images/disfraces/mickey-gala.jpg",
        tags: ["disney", "clasicos", "raton", "mouse", "minnie"]
    },
    {
        name: "Minnie",
        image: "images/disfraces/minnie.jpg",
        tags: ["disney", "clasicos"]
    },
    {
        name: "Minion",
        image: "images/disfraces/minion.jpg",
        tags: ["mi villano favorito", "tendencias"]
    },
    {
        name: "Muñeca Lol",
        image: "images/disfraces/muñeca-lol.jpg",
        tags: ["lol surprise"]
    },
    {
        name: "Papá Noel",
        image: "images/disfraces/papa-noel.png",
        tags: ["navidad", "clasicos"]
    },
    {
        name: "Payaso",
        image: "images/disfraces/payaso-1.jpg",
        tags: ["circo", "clasicos"]
    },
    {
        name: "Payaso",
        image: "images/disfraces/payaso-2.jpg",
        tags: ["circo", "clasicos"]
    },
    {
        name: "Peppa Pig",
        image: "images/disfraces/peppa-pig.jpg",
        tags: ["peppa pig", "dibujitos", "animales", "clasicos"]
    },
    {
        name: "Pocoyó",
        image: "images/disfraces/pocoyo.jpg",
        tags: ["dibujitos"]
    },
    {
        name: "Sapo Pepe",
        image: "images/disfraces/sapo-pepe.jpg",
        tags: ["animales", "clasicos"]
    },
    {
        name: "Sullivan",
        image: "images/disfraces/sullivan.jpg",
        tags: ["monster inc", "disney", "pixar"]
    },
    {
        name: "Vampirina",
        image: "images/disfraces/vampirina.jpg",
        tags: ["disney", "dibujitos"]
    },
    {
        name: "Zombie",
        image: "images/disfraces/zombie.jpg",
        tags: []
    }
];

const popupOverlay =
    document.querySelector(".popup-overlay");

const popupImage =
    document.querySelector(".popup-image img");

const popupTitle =
    document.querySelector(".popup-title");

const relatedGrid =
    document.querySelector(".related-grid");

const cardsGrid = document.querySelector(".cards-grid");


// =========================
// CREAR CARDS
// =========================

costumes.forEach(costume => {

    // crear card
    const card = document.createElement("article");
    card.classList.add("card");

    // guardar tags ocultas
    card.dataset.tags = costume.tags.join(" ");

    // contenido
    card.innerHTML = `
        <div class="card-image">
            <img src="${costume.image}" alt="${costume.name}" loading="lazy">
        </div>

        <div class="card-content">
            <h3 class="card-title">${costume.name}</h3>
        </div>
    `;

    // guardar referencia del elemento
    costume.element = card;

    // agregar card
    cardsGrid.appendChild(card);

    // click en card
    card.addEventListener("click", () => {

    openPopup(costume);
    });
});


// =========================
// SEARCH BAR
// =========================

const noResults = document.querySelector(".no-results");

const searchInput = document.querySelector(".search-bar input");

// =========================
// QUICK CATEGORIES (buttons that fill the search bar with their text)
// =========================

const categoryButtons =
    document.querySelectorAll(".category");

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

    const rawCategory = button.childNodes[0].textContent.trim();

    // Si ya está activa, deseleccionar
    if (button.classList.contains("active")) {
        searchInput.value = "";
        searchInput.dispatchEvent(new Event("input"));
        return;
    }

    searchInput.value = rawCategory;
    searchInput.dispatchEvent(new Event("input"));
    });
});

function updateActiveCategories(query){

    categoryButtons.forEach(button => {

        const category =
            normalize(button.childNodes[0].textContent.trim());

        const isActive =
            query.includes(category);

        button.classList.toggle(
            "active",
            isActive
        );
    });
}

searchInput.addEventListener("input", () => {

    const query = normalize(searchInput.value);

    const queryWords = query
        .split(" ")
        .filter(word => word.trim() !== "");

    updateActiveCategories(query);

    const visible = [];

    costumes.forEach(costume => {

        const searchableText = normalize([
            costume.name,
            ...costume.tags
        ].join(" "));

        const matches = queryWords.length === 0 || queryWords.every(word =>
            searchableText.includes(word)
        );

        if (matches) {
            visible.push(costume);
        } else {
            costume.element.style.display = "none";
        }
    });

    // Ordenar: nombre primero, tags después
    if (queryWords.length > 0) {
        visible.sort((a, b) => {
            const aName = queryWords.every(w => normalize(a.name).includes(w));
            const bName = queryWords.every(w => normalize(b.name).includes(w));
            if (aName && !bName) return -1;
            if (!aName && bName) return 1;
            return 0;
        });
    }

    // Reordenar en el DOM y mostrar
    visible.forEach(costume => {
        costume.element.style.display = "";
        cardsGrid.appendChild(costume.element);
    });

    if (visible.length === 0) {
        cardsGrid.classList.add("hidden");
        noResults.classList.remove("hidden");
    } else {
        cardsGrid.classList.remove("hidden");
        noResults.classList.add("hidden");
    }
});


// =========================
// NORMALIZE
// =========================

function normalize(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function openPopup(costume){

    // imagen
    popupImage.src = costume.image;

    // título
    popupTitle.textContent = costume.name;

    // limpiar relacionados
    relatedGrid.innerHTML = "";

    // buscar relacionados
    const related = costumes.filter(other => {

        // evitar mismo personaje
        if(other === costume) return false;

        // tags compartidos
        const sharedTags =
            other.tags.filter(tag =>
                costume.tags.includes(tag)
            );

        return sharedTags.length >= 2;
    });

    // crear relacionados
    related.forEach(other => {

        const relatedCard =
            document.createElement("div");

        relatedCard.classList.add(
            "related-card"
        );

        relatedCard.innerHTML = `
            <img src="${other.image}">
            <p>${other.name}</p>
        `;

        // abrir relacionado
        relatedCard.addEventListener(
            "click",
            () => openPopup(other)
        );

        relatedGrid.appendChild(
            relatedCard
        );
    });

    // mostrar popup
    popupOverlay.classList.remove(
        "hidden"
    );
    // evitar scroll del fondo
    document.body.style.overflow = "hidden";
    // ocultar nav
    document.querySelector("header").classList.add("nav-hidden");
}

const popupClose =
    document.querySelector(".popup-close");

popupClose.addEventListener("click", () => {

    popupOverlay.classList.add("hidden");
    // permitir scroll del fondo
    document.body.style.overflow = "auto";
    // mostrar nav
    document.querySelector("header").classList.remove("nav-hidden");
});

// cerrar popup al hacer click fuera del contenido
popupOverlay.addEventListener("click", (e) => {

    if(e.target === popupOverlay){

        popupOverlay.classList.add("hidden");
        // permitir scroll del fondo
        document.body.style.overflow = "auto";
        // mostrar nav
        document.querySelector("header").classList.remove("nav-hidden");
    }
});