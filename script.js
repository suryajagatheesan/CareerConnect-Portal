
const API_URL = "http://localhost:5000/api";

// Load internships from backend
async function loadInternships() {
    const list = document.getElementById("internship-list");
    const loading = document.getElementById("loading");
    const error = document.getElementById("error");
    const select = document.getElementById("internship");

    loading.textContent = "Loading internships...";
    error.textContent = "";
    list.replaceChildren();

    try {
        const response = await fetch(`${API_URL}/internships`);

        if (!response.ok) {
            throw new Error("Unable to load internships.");
        }

        const result = await response.json();
        const internships = result.data;

        if (!Array.isArray(internships)) {
            throw new Error("Invalid internship data.");
        }

        loading.textContent = "";

        if (internships.length === 0) {
            loading.textContent = "No internships available.";
            return;
        }

        internships.forEach((item) => {
            const card = document.createElement("div");
            card.className = "internship-card";

            const title = document.createElement("h3");
            title.textContent = item.title;

            const company = document.createElement("p");
            company.textContent = "Company: " + item.company;

            const location = document.createElement("p");
            location.textContent = "Location: " + item.location;

            const stipend = document.createElement("p");
            stipend.textContent = "Stipend: " + item.stipend;

            card.append(title, company, location, stipend);
            list.appendChild(card);

            const option = document.createElement("option");
            option.value = item.id;
            option.textContent = item.title;
            select.appendChild(option);
        });

    } catch (err) {
        loading.textContent = "";
        error.textContent = err.message;
    }
}

// Submit application
document.getElementById("application-form")
    .addEventListener("submit", async function(event) {

    event.preventDefault();

    const button = document.getElementById("submit-btn");
    const message = document.getElementById("form-message");

    const application = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        internshipId: document.getElementById("internship").value,
        resumeUrl: document.getElementById("resume").value.trim()
    };

    message.textContent = "";
    button.disabled = true;
    button.textContent = "Submitting...";

    try {
        const response = await fetch(`${API_URL}/applications`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(application)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Application failed.");
        }

        message.textContent = "Application submitted successfully!";
        message.style.color = "green";
        this.reset();

    } catch (err) {
        message.textContent = err.message;
        message.style.color = "red";

    } finally {
        button.disabled = false;
        button.textContent = "Submit Application";
    }
});

// Start application
loadInternships();
