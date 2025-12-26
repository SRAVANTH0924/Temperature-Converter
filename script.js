// Get DOM elements
const tempInput = document.getElementById('temp-input');
const unitSelect = document.getElementById('unit-select');
const celsiusResult = document.getElementById('celsius-result');
const fahrenheitResult = document.getElementById('fahrenheit-result');
const kelvinResult = document.getElementById('kelvin-result');

// Conversion functions
function celsiusToFahrenheit(c) {
    return (c * 9/5) + 32;
}

function celsiusToKelvin(c) {
    return c + 273.15;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5/9;
}

function fahrenheitToKelvin(f) {
    return (f - 32) * 5/9 + 273.15;
}

function kelvinToCelsius(k) {
    return k - 273.15;
}

function kelvinToFahrenheit(k) {
    return (k - 273.15) * 9/5 + 32;
}

// Update results based on input
function updateResults() {
    const value = parseFloat(tempInput.value);
    if (isNaN(value)) {
        celsiusResult.textContent = '0 °C';
        fahrenheitResult.textContent = '32 °F';
        kelvinResult.textContent = '298.15 K';
        return;
    }

    let celsius, fahrenheit, kelvin;

    switch (unitSelect.value) {
        case 'celsius':
            celsius = value;
            fahrenheit = celsiusToFahrenheit(value);
            kelvin = celsiusToKelvin(value);
            break;
        case 'fahrenheit':
            celsius = fahrenheitToCelsius(value);
            fahrenheit = value;
            kelvin = fahrenheitToKelvin(value);
            break;
        case 'kelvin':
            celsius = kelvinToCelsius(value);
            fahrenheit = kelvinToFahrenheit(value);
            kelvin = value;
            break;
    }

    celsiusResult.textContent = celsius.toFixed(2) + ' °C';
    fahrenheitResult.textContent = fahrenheit.toFixed(2) + ' °F';
    kelvinResult.textContent = kelvin.toFixed(2) + ' K';
}

// Event listeners
tempInput.addEventListener('input', updateResults);
unitSelect.addEventListener('change', updateResults);

// Initial update
updateResults();