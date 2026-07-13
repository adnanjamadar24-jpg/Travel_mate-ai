console.log("script loaded");
function searchDestination() {

    let input = document.getElementById("searchInput").value.trim().toLowerCase();

    let result = document.getElementById("result");

    result.innerHTML = "";

    let place = destinations.find(function(d) {
        return d.name.toLowerCase() === input;
    });

    if (!place) {
        result.innerHTML = "<h2>❌ Destination not found.</h2>";
        return;
    }

    result.innerHTML = `
        <h2>${place.name}</h2>

        <p><strong>Category:</strong> ${place.category}</p>

        <p><strong>Rating:</strong> ⭐ ${place.rating}</p>

        <p><strong>Budget:</strong> ${place.budget}</p>

        <p><strong>Best Time:</strong> ${place.bestTime}</p>

        <h3>📍 Places to Visit</h3>
        <ul>
            ${place.places.map(place => `<li>${place}</li>`).join("")}
        </ul>

        <h3>🏨 Hotels</h3>
        <ul>
            ${place.hotels.map(hotel => `<li>${hotel}</li>`).join("")}
        </ul>

        <h3>🍽 Restaurants</h3>
        <ul>
            ${place.restaurants.map(restaurant => `<li>${restaurant}</li>`).join("")}
        </ul>
    `;
}
function generatePlan(){

    let destination = document.getElementById("destination").value;
    let days = document.getElementById("days").value;
    let budget = document.getElementById("budget").value;
    let interest = document.getElementById("interest").value;

    let result = document.getElementById("planResult");

    result.innerHTML = `
        <h2>Your Trip Plan</h2>

        <p><strong>Destination:</strong> ${destination}</p>

        <p><strong>Days:</strong> ${days}</p>

        <p><strong>Budget:</strong> ₹${budget}</p>

        <p><strong>Interest:</strong> ${interest}</p>

        <p>This is a sample itinerary. We'll connect it to the destination database in the next step.</p>
    `;
}
function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

    }else{

        localStorage.setItem("theme","light");

    }

}

window.onload=function(){

    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark-mode");

    }

}

