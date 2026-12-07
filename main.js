// Shared JavaScript functions used by all pages.

// Keep the navigation menu in one place so it stays consistent.
const MENU = [
    ["index.html", "Dashboard"],
    ["residents.html", "Residents"],
    ["add-resident.html", "Add Resident"],
    ["clearance-request.html", "Request Document"],
    ["clearance-status.html", "Document Status"]
];

// Build the sidebar and page heading.
function layout() {
    const body = document.body;

    body.insertAdjacentHTML(
        "afterbegin",
        `
            <aside>
                <div class="brand">
                    <img
                        class="barangay-seal"
                        src="assets/barangay-seal.png"
                        alt="Official Lungsod ng Kabayanihan seal"
                    >

                    <h1>
                        Lungsod ng Kabayanihan
                        <small>Barangay Management System</small>
                    </h1>
                </div>

                <nav>
                    ${MENU.map(([file, label]) => `
                        <a
                            href="${file}"
                            class="${body.dataset.page === file ? "on" : ""}"
                        >
                            ${label}
                        </a>
                    `).join("")}
                </nav>

                <p class="who">
                    Logged in as<br>
                    <b>Staff: Ana Reyes</b>
                </p>
            </aside>
        `
    );

    document.querySelector("main").insertAdjacentHTML(
        "afterbegin",
        `<h2 class="title">${body.dataset.title}</h2>`
    );
}

layout();

// Create a circular avatar using the resident's initials.
function avatar(name) {
    const words = name.trim().split(/\s+/);
    const firstInitial = words[0]?.[0] || "";
    const lastInitial = words[words.length - 1]?.[0] || "";

    return `<span class="avatar">${firstInitial}${lastInitial}</span>`;
}

// Calculate a resident's age from their birthdate.
function age(birthdate) {
    return Math.floor((Date.now() - new Date(birthdate)) / 31557600000);
}

// Find a resident using the ID in the page URL.
function current() {
    const id = new URLSearchParams(location.search).get("id");

    return residents.find((resident) => resident.id === id) || residents[0];
}

// Display a short message at the bottom-right of the page.
function toast(message) {
    const messageBox = document.createElement("div");

    messageBox.className = "toast";
    messageBox.textContent = message;

    document.body.appendChild(messageBox);

    setTimeout(() => {
        messageBox.remove();
    }, 3000);
}

// Ask for confirmation before deleting a resident.
function askDelete(name, onYes) {
    const modal = document.createElement("div");

    modal.className = "modal show";
    modal.innerHTML = `
        <div class="box">
            <h3>Delete resident?</h3>
            <p>${name} will be removed from the list.</p>

            <div class="row">
                <button class="btn red" id="y">Delete</button>
                <button class="btn light" id="n">Cancel</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    modal.querySelector("#n").onclick = () => {
        modal.remove();
    };

    modal.querySelector("#y").onclick = () => {
        modal.remove();
        onYes();
    };
}

// Generate the fields shared by the Add Resident and Edit Resident forms.
function formFields(resident = {}) {
    const options = (items, selectedValue) => {
        return items
            .map((item) => `
                <option ${item === selectedValue ? "selected" : ""}>
                    ${item}
                </option>
            `)
            .join("");
    };

    return `
        <div>
            <label>Full name</label>
            <input
                name="name"
                required
                value="${resident.name || ""}"
                placeholder="e.g. Juan Dela Cruz"
            >
        </div>

        <div>
            <label>Birthdate</label>
            <input
                type="date"
                name="birth"
                required
                value="${resident.birth || ""}"
            >
        </div>

        <div>
            <label>Sex</label>
            <select name="sex">
                ${options(["Male", "Female"], resident.sex)}
            </select>
        </div>

        <div>
            <label>Civil status</label>
            <select name="civil">
                ${options(
                    ["Single", "Married", "Widowed", "Separated"],
                    resident.civil
                )}
            </select>
        </div>

        <div>
            <label>Zone</label>
            <select name="zone">
                ${options(
                    ["Zone 1", "Zone 2", "Zone 3", "Zone 4"],
                    resident.zone
                )}
            </select>
        </div>

        <div>
            <label>Contact number</label>
            <input
                name="contact"
                value="${resident.contact || ""}"
                placeholder="09XX-XXX-XXXX"
            >
        </div>

        <div class="full">
            <label>Street address</label>
            <input
                name="address"
                value="${resident.address || ""}"
                placeholder="e.g. 12 Sample St."
            >
        </div>

        <div>
            <label>Special group</label>
            <select name="group">
                ${options(
                    ["None", "Senior Citizen", "PWD"],
                    resident.group
                )}
            </select>
        </div>

        <div>
            <label>Status</label>
            <select name="status">
                ${options(["Active", "Moved Out"], resident.status)}
            </select>
        </div>
    `;
}

// Filipino greeting based on the time of day.
function greeting(hour = new Date().getHours()) {
    if (hour < 12) {
        return "Magandang umaga";
    }

    if (hour < 18) {
        return "Magandang hapon";
    }

    return "Magandang gabi";
}

// Today's date written out, e.g. "Monday, December 7, 2026".
function todayText() {
    return new Date().toLocaleDateString("en-PH", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

// Colored tag for a clearance status.
function statusTag(status) {
    const kind = {
        "Submitted": "info",
        "Under Review": "warn",
        "Ready for Pickup": "ok",
        "Released": "off"
    }[status] || "off";

    return `<span class="tag ${kind}">${status}</span>`;
}

// Look up a resident's name by ID.
function residentName(id) {
    const match = residents.find((resident) => resident.id === id);

    return match ? match.name : id;
}

// Colored label for a zone, e.g. chip("Zone 2")
function chip(zone) {
    return `<span class="chip c${zone.slice(-1)}">${zone}</span>`;
}
