var citiesByState = {
    "Delhi": ["Delhi", "New Delhi"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Salem"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"]
};

function populateCities() {
    var stateDropdown = document.getElementById("state-dropdown");
    var cityDropdown = document.getElementById("city-dropdown");
    var selectedState = stateDropdown.value;

    cityDropdown.innerHTML = "<option value=''>Select a city</option>";

    if (selectedState !== "" && citiesByState[selectedState]) {
        var cities = citiesByState[selectedState];
        for (var i = 0; i < cities.length; i++) {
            var option = document.createElement("option");
            option.text = cities[i];
            option.value = cities[i];
            cityDropdown.appendChild(option);
        }
    }
}