// Last modified & footer year
const currentYear = document.querySelector("#currentyear");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

const lastModified = document.getElementById("lastModified");
if (lastModified) {
    lastModified.textContent = `Last Modified: ${document.lastModified}`;
}

// Navigation, filter buttons, and component cards
const menuButton = document.querySelector("#menu");
const navMenu = document.querySelector("nav");
const filterButtonsContainer = document.querySelector("#filter-buttons");
const componentsContainer = document.querySelector("#components-container");

const componentsData = [
    {
        id: "battery",
        name: "Battery",
        unit: "Volts (V)",
        category: "Volts",
        image: "images/battery.webp",
        alt: "Battery powering a simple basic circuit",
        kidTip: "Pushes electric charges around the circuit like a gentle water pump.",
        example: "A 9V battery or AA cell powers small toys and lights."
    },
    {
        id: "resistor",
        name: "Resistor",
        unit: "Ohms (Ω)",
        category: "Ohms",
        image: "images/resistor.webp",
        alt: "Resistor with color bands used to limit electric current",
        kidTip: "Slows down electric flow so delicate parts like LEDs stay safe.",
        example: "Color bands show how many ohms of resistance it gives."
    },
    {
        id: "led",
        name: "LED & Circuit Flow",
        unit: "Amps (A)",
        category: "Amps",
        image: "images/led.webp",
        alt: "Light-emitting diode glowing in a low-voltage circuit",
        kidTip: "Measures how much electric charge moves through the path each second.",
        example: "Small circuits often use milliamps (mA) to light up a mini bulb."
    },
    {
        id: "switch",
        name: "Switch",
        unit: "Volts (V)",
        category: "Volts",
        image: "images/switch.webp",
        alt: "Circuit switch used to open and close a path",
        kidTip: "Opens or closes the circuit path so electricity can start or stop.",
        example: "Flipping a light switch completes or breaks the loop."
    },
    {
        id: "potentiometer",
        name: "Potentiometer",
        unit: "Ohms (Ω)",
        category: "Ohms",
        image: "images/potentiometer.webp",
        alt: "Potentiometer knob used to adjust resistance",
        kidTip: "A knob resistor that lets you change resistance smoothly.",
        example: "Turning the dial can dim a light or change a volume level."
    },
    {
        id: "sensor-module",
        name: "Sensor Module",
        unit: "Amps (A)",
        category: "Amps",
        image: "images/sensor.webp",
        alt: "Electronic sensor module connected to a circuit board",
        kidTip: "Detects things like motion or distance and sends signals in a circuit.",
        example: "Needs steady power and safe current to read what happens nearby."
    }
];

function setupNavigation() {
    if (!menuButton || !navMenu) return;

    menuButton.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        menuButton.classList.toggle("open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}

function renderFilterButtons(selectedCategory) {
    if (!filterButtonsContainer) return;

    const categories = ["All", "Volts", "Ohms", "Amps"];

    filterButtonsContainer.innerHTML = categories
        .map((category) => {
            const isActive = category === selectedCategory ? "active" : "";
            return `<button type="button" class="filter-btn ${isActive}" data-category="${category}">${category}</button>`;
        })
        .join("");

    const buttons = filterButtonsContainer.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const chosenCategory = btn.dataset.category;
            renderFilterButtons(chosenCategory);
            renderComponents(chosenCategory);
        });
    });
}

function renderComponents(selectedCategory = "All") {
    if (!componentsContainer) return;

    const filteredItems =
        selectedCategory === "All"
            ? componentsData
            : componentsData.filter((item) => item.category === selectedCategory);

    componentsContainer.innerHTML = filteredItems
        .map(
            (item) => `
            <article class="component-card">
                <img src="${item.image}" alt="${item.alt}" loading="lazy" class="component-img">
                <span class="unit-badge">${item.unit}</span>
                <h3>${item.name}</h3>
                <p>${item.kidTip}</p>
                <p><strong>Example:</strong> ${item.example}</p>
            </article>
        `
        )
        .join("");
}

function init() {
    setupNavigation();

    const defaultCategory = "All";
    renderFilterButtons(defaultCategory);
    renderComponents(defaultCategory);
}

// Ohm's Law calculator
const circuitForm = document.querySelector("#circuit-form");
const calcModeSelect = document.querySelector("#calc-mode");
const firstInputLabel = document.querySelector("#first-input-label");
const secondInputLabel = document.querySelector("#second-input-label");
const firstValueInput = document.querySelector("#first-value");
const secondValueInput = document.querySelector("#second-value");
const resultOutput = document.querySelector("#result-output");
const resultExplanation = document.querySelector("#result-explanation");
const clearCalcButton = document.querySelector("#clear-calc");

const CALC_STORAGE_KEY = "electricFunLastCalc";

function updateCalculatorLabels() {
    if (!calcModeSelect || !firstInputLabel || !secondInputLabel || !firstValueInput || !secondValueInput) return;

    const mode = calcModeSelect.value;

    if (mode === "current") {
        firstInputLabel.textContent = "Voltage (Volts - V)";
        firstValueInput.placeholder = "Example: 9";
        secondInputLabel.textContent = "Resistance (Ohms - Ω)";
        secondValueInput.placeholder = "Example: 300";
    } else if (mode === "voltage") {
        firstInputLabel.textContent = "Current (Amps - A)";
        firstValueInput.placeholder = "Example: 0.03";
        secondInputLabel.textContent = "Resistance (Ohms - Ω)";
        secondValueInput.placeholder = "Example: 300";
    } else if (mode === "resistance") {
        firstInputLabel.textContent = "Voltage (Volts - V)";
        firstValueInput.placeholder = "Example: 9";
        secondInputLabel.textContent = "Current (Amps - A)";
        secondValueInput.placeholder = "Example: 0.03";
    }
}

function showCalculationResult(mode, val1, val2, answerText, explanationText) {
    if (!resultOutput || !resultExplanation) return;

    resultOutput.textContent = `Result: ${answerText}`;
    resultExplanation.textContent = explanationText;

    localStorage.setItem(
        CALC_STORAGE_KEY,
        JSON.stringify({ mode, val1, val2, answerText, explanationText })
    );
}

function setupCalculator() {
    if (!circuitForm) return;

    updateCalculatorLabels();

    calcModeSelect.addEventListener("change", updateCalculatorLabels);

    circuitForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const num1 = parseFloat(firstValueInput.value);
        const num2 = parseFloat(secondValueInput.value);
        const mode = calcModeSelect.value;

        if (Number.isNaN(num1) || Number.isNaN(num2) || num1 <= 0 || num2 <= 0) {
            resultOutput.textContent = "Please enter numbers greater than 0.";
            resultExplanation.textContent = "";
            return;
        }

        if (mode === "current") {
            const amps = num1 / num2;
            showCalculationResult(
                mode,
                num1,
                num2,
                `${amps.toFixed(3)} Amps (A)`,
                `${num1} V ÷ ${num2} Ω = ${amps.toFixed(3)} A of current flowing in the circuit.`
            );
        } else if (mode === "voltage") {
            const volts = num1 * num2;
            showCalculationResult(
                mode,
                num1,
                num2,
                `${volts.toFixed(2)} Volts (V)`,
                `${num1} A × ${num2} Ω = ${volts.toFixed(2)} V pushing charges around the circuit.`
            );
        } else if (mode === "resistance") {
            const ohms = num1 / num2;
            showCalculationResult(
                mode,
                num1,
                num2,
                `${ohms.toFixed(2)} Ohms (Ω)`,
                `${num1} V ÷ ${num2} A = ${ohms.toFixed(2)} Ω of resistance in the path.`
            );
        }
    });

    if (clearCalcButton) {
        clearCalcButton.addEventListener("click", () => {
            localStorage.removeItem(CALC_STORAGE_KEY);
            if (resultOutput) resultOutput.textContent = "Enter two values above and press Calculate to see your answer.";
            if (resultExplanation) resultExplanation.textContent = "";
        });
    }
}

init();
setupCalculator();