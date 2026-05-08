const consoleData = [
    {
        id: "ps1",
        name: "PlayStation 1",
        image: "images/ps1.jfif",
        overview: "Launched in 1994, the original PlayStation was the first home console to ship 100 million units. It revolutionized the industry by moving from 2D sprites to real-time 3D polygons, changing gaming forever.",
        date: "December 3, 1994",
        sales: "102.49 Million Units",
        games: "Gran Turismo, Final Fantasy VII, Tekken 3, Crash Bandicoot, Resident Evil, Spyro the Dragon, Metal Gear Solid.",
        tech: "CPU: 32-bit RISC (33.9 MHz) | RAM: 2 MB Main, 1 MB Video | Media: CD-ROM (650MB) | Graphics: 360,000 polygons per second."
    },
    {
        id: "ps2",
        name: "PlayStation 2",
        image: "images/ps2.jfif",
        overview: "The best-selling console of all time. It wasn't just a gaming machine; it was a DVD player that brought home cinema to millions. Its library of over 3,800 titles remains legendary.",
        date: "March 4, 2000",
        sales: "155 Million Units (Record Holder)",
        games: "GTA: San Andreas, God of War I & II, Metal Gear Solid 3, Shadow of the Colossus, Kingdom Hearts, Final Fantasy X.",
        tech: "CPU: Emotion Engine (294.9 MHz) | RAM: 32 MB RDRAM | Media: DVD/CD | Graphics: 75 million polygons/sec (untextured)."
    },
    {
        id: "ps3",
        name: "PlayStation 3",
        image: "images/ps3.webp",
        overview: "The PS3 introduced the powerful 'Cell' processor and Blu-ray technology. Despite a difficult launch, it became a powerhouse for cinematic storytelling and HD gaming through the PSN service.",
        date: "November 11, 2006",
        sales: "87.4 Million Units",
        games: "The Last of Us, Uncharted 2 & 3, Metal Gear Solid 4, LittleBigPlanet, Journey, Infamous, Killzone 2.",
        tech: "CPU: Cell Broadband Engine (3.2 GHz) | GPU: RSX Reality Synthesizer | RAM: 256MB XDR, 256MB GDDR3 | Storage: Built-in HDD."
    },
    {
        id: "ps4",
        name: "PlayStation 4",
        image: "images/ps4.jfif",
        overview: "Focused on 'The Best Place to Play,' the PS4 dominated its generation with incredible exclusives and a player-centric design. It introduced the Share button, making social gaming a reality.",
        date: "November 15, 2013",
        sales: "117.2 Million Units",
        games: "God of War (2018), Spider-Man, Horizon Zero Dawn, Bloodborne, Ghost of Tsushima, The Last of Us Part II.",
        tech: "CPU: 8-core AMD Jaguar (1.6 GHz) | GPU: 1.84 TFLOPS AMD Radeon | RAM: 8GB GDDR5 | Feature: DualShock 4 with Touchpad."
    },
    {
        id: "ps5",
        name: "PlayStation 5",
        image: "images/ps5.jfif",
        overview: "The current generation of gaming. Featuring lightning-fast loading thanks to its custom SSD, 4K resolution at up to 120fps, and the DualSense controller that lets you 'feel' the game.",
        date: "November 12, 2020",
        sales: "54+ Million Units (Ongoing)",
        games: "Spider-Man 2, Ratchet & Clank: Rift Apart, Demon's Souls, Returnal, Final Fantasy XVI, God of War Ragnarök.",
        tech: "CPU: 8-core AMD Zen 2 (3.5 GHz) | GPU: 10.28 TFLOPS RDNA 2 | RAM: 16GB GDDR6 | SSD: 825GB (5.5GB/s raw throughput)."
    },
    {
        id: "history",
        name: "Sony Interactive Entertainment",
        image: "images/history.jfif",
        overview: "Born from a failed partnership with Nintendo, Sony's gaming division (SIE) was established in 1993. Under the leadership of Ken Kutaragi, Sony challenged the industry giants and became the leader in home entertainment. Today, SIE operates global studios producing world-class content.",
        date: "Established: Nov 16, 1993",
        sales: "Over 550 Million Consoles Sold Lifetime",
        games: "Innovation Milestones: EyeToy, PSP, PS Vita, PS VR, PlayStation Plus, and Cloud Gaming.",
        tech: "Global Headquarters: San Mateo, California | Major Studios: Naughty Dog, Santa Monica Studio, Guerrilla Games, Insomniac."
    }
];

// التأكد من عمل السكرين شوت والتبديل
window.onload = () => {
    setTimeout(() => {
        document.getElementById('splash-screen').style.display = 'none';
        document.getElementById('app').classList.remove('hidden');
        renderCards();
    }, 2500);
};

function renderCards() {
    const grid = document.getElementById('main-grid');
    grid.innerHTML = ''; 
    consoleData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-title">${item.name}</div>
        `;
        card.onclick = () => showDetails(item);
        grid.appendChild(card);
    });
}

function showDetails(item) {
    document.getElementById('home-grid').classList.add('hidden');
    document.getElementById('details-view').classList.remove('hidden');

    document.getElementById('detail-title').innerText = item.name;
    document.getElementById('detail-img').src = item.image;
    document.getElementById('detail-overview').innerText = item.overview;
    document.getElementById('spec-date').innerText = item.date;
    document.getElementById('spec-sales').innerText = item.sales;
    document.getElementById('spec-games').innerText = item.games;
    document.getElementById('detail-tech').innerText = item.tech;
    
    window.scrollTo(0, 0);
}

function showHome() {
    document.getElementById('details-view').classList.add('hidden');
    document.getElementById('home-grid').classList.remove('hidden');
}