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
