// Splash Screen
setTimeout(() => {

    document.getElementById("splash").style.display = "none";

    document.getElementById("login-page")
        .classList.remove("hidden");

}, 2000);


// Login
function login() {

    const nama =
        document.getElementById("nama").value.trim();

    const password =
        document.getElementById("password").value;

    if (nama === "") {
        alert("Nama tidak boleh kosong!");
        return;
    }

    if (password !== "campus123") {
        alert("Password salah!");
        return;
    }

    localStorage.setItem(
        "namaMahasiswa",
        nama
    );

    document.getElementById("login-page")
        .style.display = "none";

    document.getElementById("app")
        .classList.remove("hidden");

        showPage(
            "dashboard",
            document.querySelector(".bottom-nav button")
        );
}


// Dashboard
function tampilDashboard() {

    const nama =
        localStorage.getItem("namaMahasiswa")
        || "Mahasiswa";

    document.getElementById("content")
        .innerHTML = `

        <div class="header">
            <h2>Halo ${nama} 👋</h2>
            <p>Selamat datang di My Smart Campus</p>
        </div>

        <div class="card-grid">

            <div class="feature-card">
                <h3>📚</h3>
                <p>Jadwal</p>
            </div>

            <div class="feature-card">
                <h3>📝</h3>
                <p>Tugas</p>
            </div>

            <div class="feature-card">
                <h3>🔔</h3>
                <p>Notifikasi</p>
            </div>

            <div class="feature-card">
                <h3>👤</h3>
                <p>Profil</p>
            </div>

        </div>

    `;
}

function showPage(page, element) {

    document
        .querySelectorAll(".bottom-nav button")
        .forEach(btn => {
            btn.classList.remove("active");
        });

    if (element) {
        element.classList.add("active");
    }

    const nama =
        localStorage.getItem("namaMahasiswa")
        || "Mahasiswa";

    let content = "";

    switch (page) {

        case "dashboard":

            content = `
                <div class="header">
                    <h2>Halo ${nama} 👋</h2>
                    <p>Selamat datang di My Smart Campus</p>
                </div>

                <div class="card-grid">

                    <div class="feature-card">
                        <h3>📚</h3>
                        <p>Jadwal</p>
                    </div>

                    <div class="feature-card">
                        <h3>📝</h3>
                        <p>Tugas</p>
                    </div>

                    <div class="feature-card">
                        <h3>🔔</h3>
                        <p>Notifikasi</p>
                    </div>

                    <div class="feature-card">
                        <h3>👤</h3>
                        <p>Profil</p>
                    </div>

                </div>
            `;
            break;

        case "jadwal":

        loadSchedule();

        return;

        case "tugas":

            content = `
                <div class="header">
                    <h2>📝 Tugas</h2>
                </div>

                <div style="padding:20px">

                    <div class="feature-card">
                        <h3>UAS Web Mobile</h3>
                        <p>Status : Belum Selesai</p>
                    </div>

                </div>
            `;
            break;

        case "notif":

            content = `
                <div class="header">
                    <h2>🔔 Notifikasi</h2>
                </div>

                <div style="padding:20px">

                    <div class="feature-card">
                        <p>📢 Tidak ada notifikasi terbaru</p>
                    </div>

                </div>
            `;
            break;

        case "mission":

            loadMission();

            return;

        case "profil":

            content = `
                <div class="header">
                    <h2>👤 Profil Mahasiswa</h2>
                </div>

                <div style="padding:20px">

                    <div class="feature-card">
                        <h3>${nama}</h3>
                        <p>Sistem Informasi</p>
                        <p>Universitas Ma'soem</p>
                    </div>

                </div>
            `;
            break;
    }

    document.getElementById("content").innerHTML = content;
}

async function loadSchedule() {

    const response =
        await fetch("schedule.json");

    const data =
        await response.json();

    const hariMap = [
        "Minggu",
        "Senin",
        "Selasa",
        "Rabu",
        "Kamis",
        "Jumat",
        "Sabtu"
    ];

    const hariIni =
        hariMap[new Date().getDay()];

    let html = `
        <div class="header">
            <h2>📚 Jadwal Kuliah</h2>
            <p>Smart Schedule System</p>
        </div>

        <div style="padding:20px">
    `;

    data.forEach(item => {

        const isToday =
            item.hari === hariIni;

        html += `
            <div class="schedule-card ${isToday ? "today" : ""}">

                ${
                    isToday
                    ? '<span class="badge-today">Hari Ini</span>'
                    : ''
                }

                <h3>${item.mataKuliah}</h3>

                <p>📅 ${item.hari}</p>

                <p>⏰ ${item.jam}</p>

                <p>🏫 ${item.ruangan}</p>

            </div>
        `;
    });

    html += `</div>`;

    document.getElementById("content")
        .innerHTML = html;
}

function loadMission() {

    let missions =
        JSON.parse(
            localStorage.getItem("missions")
        );

    if (!missions) {

        missions = [

            {
                nama: "Mengerjakan Tugas Basis Data",
                done: false
            },

            {
                nama: "Membuat Proposal UAS",
                done: false
            },

            {
                nama: "Presentasi Sistem Informasi",
                done: false
            }

        ];

        localStorage.setItem(
            "missions",
            JSON.stringify(missions)
        );
    }

    const selesai =
        missions.filter(
            m => m.done
        ).length;

    const persen =
        Math.round(
            (selesai / missions.length) * 100
        );

    let html = `

        <div class="header">

            <h2>🎯 Mission Board</h2>

            <p>
                Progress Akademik Mahasiswa
            </p>

        </div>

        <div style="padding:20px">

            <div class="progress-box">

                <h3>
                    Progress ${persen}%
                </h3>

                <div class="progress-bar">

                    <div
                        class="progress-fill"
                        style="width:${persen}%">
                    </div>

                </div>

            </div>

    `;

    missions.forEach((mission, index) => {

        html += `

            <div
                class="feature-card mission-card">

                <label>

                    <input
                        type="checkbox"

                        ${mission.done
                            ? "checked"
                            : ""}

                        onchange="
                            toggleMission(
                                ${index}
                            )
                        "
                    >

                    ${mission.nama}

                </label>

            </div>

        `;
    });

    html += `

        </div>

    `;

    document.getElementById("content")
        .innerHTML = html;
}

function toggleMission(index) {

    let missions =
        JSON.parse(
            localStorage.getItem("missions")
        );

    missions[index].done =
        !missions[index].done;

    localStorage.setItem(
        "missions",
        JSON.stringify(missions)
    );

    loadMission();
}