// ==== Example API endpoint ====
const apiUrl = "api.json";  
// Replace with your real API or localhost file


async function loadHeroData() {
    try {
        let response = await fetch(apiUrl);
        let data = await response.json();

        // Update hero title
        document.getElementById("heroTitle").textContent = data.title;

        // Update search placeholder
        document.getElementById("searchInput").placeholder = data.placeholder;

        // Update search button
        document.getElementById("searchBtn").textContent = data.buttonText;

        // Update video source (if provided)
        if (data.videoUrl) {
            document.getElementById("videoSource").src = data.videoUrl;
            document.getElementById("heroVideo").load();
        }

    } catch (error) {
        console.error("Error loading API data:", error);
        document.getElementById("heroTitle").textContent = "Error Loading Data!";
    }
}

// Load API data on page load
loadHeroData();


// === SEARCH ACTION ===
document.getElementById("searchBtn").addEventListener("click", () => {
    const query = document.getElementById("searchInput").value;

    if (!query.trim()) {
        alert("Please type something to search!");
    } else {
        alert("You searched for: " + query);
    }
});
