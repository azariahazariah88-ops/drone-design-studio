function displayForm() {
    // Hide all forms initially
    document.querySelectorAll('.form-section').forEach(function (form) {
        form.classList.add('hidden');
    });

    // Display the form based on the selected purpose
    var selectedPurpose = document.getElementById('drone-purpose').value;
    document.getElementById(selectedPurpose + '-form').classList.remove('hidden');
}

function displayFrameOptions() {
    const dronePurpose = document.getElementById("drone-purpose").value;
    const frameSelection = document.getElementById("frame-selection");
    const frameType = document.getElementById("frame-type");

    frameType.innerHTML = '<option value="">--Select Frame--</option>';

    const options = {
        'surveillance': ["Quadcopter", "Hexacopter"],
        'photography': ["Quadcopter", "Hexacopter"],
        'freestyle': ["Quadcopter"],
        'fpv': ["Quadcopter"],
        'delivery': ["Hexacopter", "Octocopter"],
        'rescue': ["Hexacopter", "Octocopter"],
        'agriculture': ["Quadcopter", "Hexacopter"],
        'inspection': ["Quadcopter", "Hexacopter"]
    };

    if (options[dronePurpose]) {
        options[dronePurpose].forEach(option => {
            const newOption = document.createElement("option");
            newOption.value = option;
            newOption.textContent = option;
            frameType.appendChild(newOption);
        });
        frameSelection.classList.remove("hidden");
    } else {
        frameSelection.classList.add("hidden");
    }

    displayFormSection();
}

function displayFormSection() {
    document.querySelectorAll('.form-section').forEach(section => section.classList.add("hidden"));

    const dronePurpose = document.getElementById("drone-purpose").value;
    const formSectionId = `${dronePurpose}-form`;

    if (document.getElementById(formSectionId)) {
        document.getElementById(formSectionId).classList.remove("hidden");
    }
}

function generateOutput() {
    const dronePurpose = document.getElementById("drone-purpose").value;
    const frameType = document.getElementById("frame-type") ? document.getElementById('frame-type').value : '';
    
    if (!frameType && (dronePurpose === 'delivery' || dronePurpose === 'rescue')) {
        document.getElementById("output").innerHTML = "Please select a frame type.";
        document.getElementById("output-section").classList.remove("hidden");
        return;
    }
    
    let outputContent = "";

    const generateOutputFunctions = {
        'surveillance': generateSurveillanceOutput,
        'photography': generatePhotographyOutput,
        'freestyle': generateFreestyleOutput,
        'fpv': generateFPVOutput,
        'delivery': generateDeliveryOutput,
        'agriculture': generateAgricultureOutput,
        'inspection': generateInspectionOutput,
        'rescue': generateRescueOutput
    };

    if (generateOutputFunctions[dronePurpose]) {
        outputContent = generateOutputFunctions[dronePurpose](frameType);
    } else {
        outputContent = "Please select a valid drone purpose.";
    }

    document.getElementById("output").innerHTML = outputContent;
    document.getElementById("output-section").classList.remove("hidden");
}


function generateSurveillanceOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
    1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
    2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
    3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
    4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
    5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
    6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
    7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
    8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
    9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];

// Function to find the nearest available battery capacity
function findNearestBatteryCapacity(batteryCapacity) {
    let nearest = batteryCapacities[0];
    let minDiff = Math.abs(batteryCapacity - nearest);

    for (let i = 1; i < batteryCapacities.length; i++) {
        const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
        if (diff < minDiff) {
            minDiff = diff;
            nearest = batteryCapacities[i];
        }
    }

    return nearest;
}

    const cameraWeight = parseInt(document.getElementById("camera-weight").value || 0);
    const flightDuration = parseInt(document.getElementById("flight-duration").value || 0) / 60; // Convert to hours

    const numberOfMotors = frameType === "Hexacopter" ? 6 : 4;
    const totalWeight = cameraWeight + 1200; // Assuming 1200 grams for other components
    const thrustRequired = Math.round((totalWeight * 1.3) / numberOfMotors);
    const calculatedBatteryCapacity = thrustRequired * flightDuration * 25; // Adjust discharge rate if needed
    const nearestBatteryCapacity = findNearestBatteryCapacity(calculatedBatteryCapacity); // Find nearest mAh value
    const frameModel = "X-Type"; 
    const cellCount = Math.ceil(nearestBatteryCapacity / 1000);
    const motorKV = frameType === "Hexacopter" ? 700 : 850;
    const voltageRating = (cellCount * 3.7); 
    const frameMaterial = frameType === "Hexacopter" ? "Carbon Fiber" : "Aluminum Alloy";
    const propellerSize = frameType === "Hexacopter" ? "13 inches" : "10 inches";

    return `
        <strong>Surveillance Drone Configuration:</strong><br>
        - Recommended Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${thrustRequired} grams<br>
        - Calculated Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
        - Propeller Size: ${propellerSize}<br>
    `;
}


function generatePhotographyOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const cameraWeight = parseInt(document.getElementById("camera-weight-photo").value || 0);
    const flightDuration = parseInt(document.getElementById("flight-duration-photo").value || 0);

    const totalWeight = cameraWeight + 1000; // Assuming 1000 grams for other components
    const thrustPerMotor = frameType === "Hexacopter" ? 1400 : 1000; // in grams
    const numberOfMotors = frameType === "Hexacopter" ? 6 : 4;
    const frameModel = "X-Type"; 
    const totalThrustRequired = (totalWeight * 1.2) * 1.3; // Adjust for safety factor
    const motorKV = frameType === "Hexacopter" ? 750 : 900;
    const batteryCapacity = calculateBatteryCapacity(flightDuration, totalWeight);
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const cRating = 30; // Default C-Rating
    const chargeRate = 2.5; // 2.5C
    const voltageRating = cellCount * 3.7;
    const frameMaterial = frameType === "Hexacopter" ? "Carbon Fiber" : "Aluminum Alloy";
    const propellerSize = frameType === "Hexacopter" ? "12 inches" : "9 inches";

    return `
        <strong>Photography Drone Configuration:</strong><br>
        - Recommended Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${totalThrustRequired} grams<br>
        - Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Battery C-Rating: ${cRating} C<br>
        - Charge Rate: ${chargeRate} C<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
        - Propeller Size: ${propellerSize}<br>
    `;
}

function generateFreestyleOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const droneWeight = parseInt(document.getElementById("weight-freestyle").value || 0);
    const flightDuration = parseInt(document.getElementById("flight-time-freestyle").value || 0);

    const totalWeight = droneWeight + 1000; // Assuming base weight
    const thrustRequired = (totalWeight * 1.2) * 1.3; // Adjust for safety factor
    const motorKV = 2300; // Adjusted KV rating
    const batteryCapacity = calculateBatteryCapacity(flightDuration, totalWeight);
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const cRating = 30; // Default C-Rating
    const chargeRate = 2; // 2C
    const voltageRating = cellCount * 3.7; // Voltage rating based on cell count
    const frameModel = "X-Type";
    const frameMaterial = "Carbon Fiber"; // Default frame material

    return `
        <strong>Freestyle/Racing Drone Configuration:</strong><br>
        - Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${thrustRequired.toFixed(2)} grams<br>
        - Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Battery C-Rating: ${cRating} C<br>
        - Charge Rate: ${chargeRate} C<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
    `;
}

function generateFPVOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const flightDuration = parseInt(document.getElementById("flight-duration-fpv").value || 0);

    const totalWeight = 900; // Base weight for FPV
    const numberOfMotors = 4;

    const totalThrustRequired = (totalWeight * 1.2) * 1.3; // Adjust for safety factor
    const motorKV = 2400;
    const batteryCapacity = calculateBatteryCapacity(flightDuration, totalWeight);
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const cRating = 30; // Default C-Rating
    const chargeRate = 2; // 2C
    const voltageRating = cellCount * 3.7;
    const frameModel = "X-Type";
    const frameMaterial = "Carbon Fiber";

    return `
        <strong>FPV Drone Configuration:</strong><br>
        - Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${totalThrustRequired} grams<br>
        - Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Battery C-Rating: ${cRating} C<br>
        - Charge Rate: ${chargeRate} C<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
    `;
}

function generateDeliveryOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const payloadWeight = parseInt(document.getElementById('payload-weight').value || 0);
    const flightDuration = parseInt(document.getElementById('flight-time-delivery').value || 0);

    const totalWeight = payloadWeight + 3000; // Base weight for delivery
    const thrustPerMotor = 3000; // in grams
    const numberOfMotors = frameType === "Hexacopter" ? 6 : 4;
    const frameModel = "V-Type,X8 Frame,X-type Hybrid"; 
    const totalThrustRequired = (totalWeight * 1.3); // Adjust for safety factor
    const motorKV = 650;
    const batteryCapacity = calculateBatteryCapacity(flightDuration, totalWeight);
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const cRating = 25; // Default C-Rating
    const chargeRate = 2; // 2C
    const voltageRating = cellCount * 3.7;
    const frameMaterial = "Carbon Fiber";

    return `
        <strong>Delivery/Cargo Drone Configuration:</strong><br>
        - Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${totalThrustRequired} grams<br>
        - Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Battery C-Rating: ${cRating} C<br>
        - Charge Rate: ${chargeRate} C<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
    `;
}

function generateAgricultureOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const sprayCapacity = parseInt(document.getElementById("spray-capacity").value || 0);
    const flightDuration = parseInt(document.getElementById("flight-duration-agriculture").value || 0);
    const payloadWeight = sprayCapacity * 1000;
    const baseWeight = 3000; // Base weight in grams
    const totalWeight =  payloadWeight + baseWeight; // Base weight for agriculture
    const thrustPerMotor = 3000; // in grams
    const numberOfMotors = 4;
    const frameModel = "X-Type"; 
    const totalThrustRequired = (totalWeight * 1.3); // Adjust for safety factor
    const motorKV = 600;
    const batteryCapacity = calculateBatteryCapacity(flightDuration, totalWeight);
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const cRating = 25; // Default C-Rating
    const chargeRate = 2; // 2C
    const voltageRating = cellCount * 3.7;
    const frameMaterial = "Carbon Fiber";

    return `
        <strong>Agriculture Drone Configuration:</strong><br>
        - Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${totalThrustRequired} grams<br>
        - Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Battery C-Rating: ${cRating} C<br>
        - Charge Rate: ${chargeRate} C<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
    `;
}


function generateInspectionOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const payloadWeight = parseInt(document.getElementById("payload-weight-inspection").value || 0);
    const flightDuration = parseInt(document.getElementById("flight-time-inspection").value || 0);

    const totalWeight = payloadWeight + 1500; // Assuming base weight
    const thrustRequired = (totalWeight * 1.5) / 4; // Adjust for quadcopter
    const motorKV = 600; // Example KV rating
    const batteryCapacity = thrustRequired * flightDuration * 25; // Adjust discharge rate if needed
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const voltageRating = cellCount * 3.7; // 6 cells assumed
    const frameModel = "X-Type or H-Frame";

    return `
        <strong>Inspection Drone Configuration:</strong><br>
        - Recommended Motor KV: ${motorKV} KV<br>
        - Total Thrust Required: ${thrustRequired} grams<br>
        - Battery Capacity: ${batteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Frame Type: ${frameType}<br>
        - Frame Model: ${frameModel}<br>
        - Propeller Size: 10 inches<br>
    `;
}



function generateRescueOutput(frameType) {
    const batteryCapacities = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
        1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000, 
        2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800, 2900, 3000, 
        3100, 3200, 3300, 3400, 3500, 3600, 3700, 3800, 3900, 4000, 
        4100, 4200, 4300, 4400, 4500, 4600, 4700, 4800, 4900, 5000, 
        5100, 5200, 5300, 5400, 5500, 5600, 5700, 5800, 5900, 6000, 
        6100, 6200, 6300, 6400, 6500, 6600, 6700, 6800, 6900, 7000, 
        7100, 7200, 7300, 7400, 7500, 7600, 7700, 7800, 7900, 8000, 
        8100, 8200, 8300, 8400, 8500, 8600, 8700, 8800, 8900, 9000, 
        9100, 9200, 9300, 9400, 9500, 9600, 9700, 9800, 9900, 10000];
    
    // Function to find the nearest available battery capacity
    function findNearestBatteryCapacity(batteryCapacity) {
        let nearest = batteryCapacities[0];
        let minDiff = Math.abs(batteryCapacity - nearest);
    
        for (let i = 1; i < batteryCapacities.length; i++) {
            const diff = Math.abs(batteryCapacity - batteryCapacities[i]);
            if (diff < minDiff) {
                minDiff = diff;
                nearest = batteryCapacities[i];
            }
        }
    
        return nearest;
    }
    const searchArea = parseInt(document.getElementById('search-area').value || 0);
    const flightTime = parseInt(document.getElementById('flight-time-rescue').value || 0);
    const payloadCapacity = parseInt(document.getElementById('payload-capacity-rescue').value || 0);
    const totalWeight = payloadCapacity + 1500;
    const frameModel = "X-Type"; 
    const motorKV = 600;
    const thrustPerMotor = 2500; // in grams
    const batteryCapacity = calculateBatteryCapacity(flightTime, totalWeight); // in mAh
    const nearestBatteryCapacity = findNearestBatteryCapacity(batteryCapacity); // Find nearest mAh value
    const cellCount = Math.ceil(batteryCapacity / 1000); // Example calculation for cell count
    const cRating = 25;
    const chargeRate = 2; // 2C
    const voltageRating = cellCount * 3.7;
    const frameMaterial = "Carbon Fiber";

    return `
        <strong>Search and Rescue Drone Configuration:</strong><br>
        - Motor KV: ${motorKV} KV<br>
        - Thrust Per Motor: ${thrustPerMotor} grams<br>
        - Battery Capacity: ${nearestBatteryCapacity} mAh<br>
        - Battery Cell Count: ${cellCount} cells<br>
        - Voltage Rating: ${voltageRating.toFixed(1)} V<br>
        - Battery C-Rating: ${cRating} C<br>
        - Charge Rate: ${chargeRate} C<br>
        - Frame Model: ${frameModel}<br>
        - Frame Type: ${frameType}<br>
        - Frame Material: ${frameMaterial}<br>
        - Propeller Size: 14 inches<br>
    `;
}
function calculateBatteryCapacity(flightDuration, totalWeight) {
    const thrustRequired = totalWeight * 1.3; // Adjust for safety factor
    return (thrustRequired * flightDuration * 60) / 1000; // Convert to mAh
}
