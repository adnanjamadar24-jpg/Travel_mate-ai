function generatePlan() {

    const destination = document.getElementById("destination").value.trim().toLowerCase();
    const days = parseInt(document.getElementById("days").value);
    const budget = parseInt(document.getElementById("budget").value);
    const interest = document.getElementById("interest").value;

    const result = document.getElementById("planResult");

    const place = destinations.find(d => d.name.toLowerCase() === destination);

    if (!place) {
        result.innerHTML = "<h2>❌ Destination not found.</h2>";
        return;
    }

    if (isNaN(days) || days <= 0 || isNaN(budget) || budget <= 0) {
        result.innerHTML = "<h2>❌ Please enter valid days and budget.</h2>";
        return;
    }

    const hotelCost = days * 3000;
    const foodCost = days * 1000;
    const transportCost = days * 800;
    const sightseeingCost = days * 500;

    const total = hotelCost + foodCost + transportCost + sightseeingCost;

    let budgetMessage =
        budget >= total
            ? "✅ Your budget is sufficient."
            : "⚠️ Your budget is lower than the estimated cost.";

    let itinerary = "";

    for (let i = 0; i < days; i++) {
        itinerary += `
            <p><strong>Day ${i + 1}:</strong> Visit ${
                place.places[i % place.places.length]
            }</p>
        `;
    }

    let packing = [];

    switch (place.category) {

        case "Beach":
            packing = [
                "🕶 Sunglasses",
                "🧴 Sunscreen",
                "🩳 Swimwear",
                "🩴 Sandals"
            ];
            break;

        case "Hill Station":
            packing = [
                "🧥 Jacket",
                "🧤 Gloves",
                "🥾 Trekking Shoes",
                "🧣 Woollen Cap"
            ];
            break;

        case "Adventure":
            packing = [
                "🎒 Backpack",
                "🥾 Trekking Shoes",
                "🧥 Jacket",
                "💧 Water Bottle"
            ];
            break;

        default:
            packing = [
                "👕 Comfortable Clothes",
                "👟 Shoes",
                "💊 Medicines",
                "📱 Phone Charger"
            ];
    }

    result.innerHTML = `
    <h2>🌍 AI Trip Plan for ${place.name}</h2>

    <hr>

    <p><b>Category:</b> ${place.category}</p>
    <p><b>Interest:</b> ${interest}</p>
    <p><b>Best Time:</b> ${place.bestTime}</p>
    <p><b>Weather:</b> ${place.weather}</p>
    <p><b>Rating:</b> ⭐ ${place.rating}</p>

    <h3>📍 Places to Visit</h3>
    <ul>
        ${place.places.map(p => `<li>${p}</li>`).join("")}
    </ul>

    <h3>🏨 Recommended Hotels</h3>
    <ul>
        ${place.hotels.map(h => `<li>${h}</li>`).join("")}
    </ul>

    <h3>🍽 Restaurants</h3>
    <ul>
        ${place.restaurants.map(r => `<li>${r}</li>`).join("")}
    </ul>

    <h3>🍛 Famous Local Foods</h3>
    <ul>
        ${place.foods.map(f => `<li>${f}</li>`).join("")}
    </ul>

    <h3>🚆 Recommended Transport</h3>
    <p>${place.transport}</p>

    <h3>📅 Day-wise Itinerary</h3>
    ${itinerary}

    <h3>💰 Budget Estimation</h3>

    <p>🏨 Hotel : ₹${hotelCost}</p>
    <p>🍽 Food : ₹${foodCost}</p>
    <p>🚕 Transport : ₹${transportCost}</p>
    <p>🎟 Sightseeing : ₹${sightseeingCost}</p>

    <h2>Total Estimated Cost : ₹${total}</h2>

    <h3>${budgetMessage}</h3>

    <h3>🎒 Packing Checklist</h3>

    <ul>
        ${packing.map(item => `<li>${item}</li>`).join("")}
    </ul>

    <h3>🛡 Safety Tips</h3>

    <p>${place.safety}</p>
    `;
}
function downloadPlan() {

    const plan = document.getElementById("planResult");

    if (plan.innerHTML.trim() === "") {

        alert("Please generate a trip plan first.");

        return;

    }

    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
        <html>
        <head>
            <title>TravelMate AI - Trip Plan</title>
        </head>
        <body>
            <h1>TravelMate AI - Trip Plan</h1>
            ${plan.innerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();

    printWindow.print();

}