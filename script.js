let floorData = JSON.parse(localStorage.getItem("floorData")) || {};

function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    if (id === "floors") renderFloors();
}

function renderFloors() {
    const container = document.getElementById("floorContainer");
    container.innerHTML = "";

    for (let i = 1; i <= 9; i++) {
        const data = floorData[i];
        const div = document.createElement("div");
        div.className = "floor-card";

        div.innerHTML = `
            <h3>Floor ${i}</h3>
            <p><strong>Rooms:</strong> 5</p>
            <p><strong>In-Charge:</strong> ${data?.name || "Not Assigned"}</p>
            <p><strong>Room:</strong> ${data?.room || "-"}</p>
        `;

        container.appendChild(div);
    }
}

document.getElementById("dataForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const floor = document.getElementById("floor").value;
    const name = document.getElementById("name").value;
    const room = document.getElementById("room").value;

    floorData[floor] = { name, room };
    localStorage.setItem("floorData", JSON.stringify(floorData));

    alert("Data Saved Successfully");
    this.reset();
});
