const conductorSizeInput = document.getElementById('conductorSizeInput');
const demandInput = document.getElementById('demandInput');
const result = document.getElementById('result');
const temperatureInput = document.getElementById('temperatureInput');
const tableBody = document.querySelector('tbody')

const conductors = [
    { size: '14', amp60: 15, amp75: 20, amp90: 25 },
    { size: '12', amp60: 20, amp75: 25, amp90: 30 },
    { size: '10', amp60: 30, amp75: 35, amp90: 40 },
    { size: '8', amp60: 40, amp75: 50, amp90: 55 }
];

conductors.forEach(function (conductor) {
    const option = document.createElement('option');
    option.value = conductor.size;
    option.textContent = conductor.size;
    conductorSizeInput.appendChild(option);

    const row = document.createElement('tr');
    row.dataset.size = conductor.size;
    row.dataset.amp60 = conductor.amp60;
    row.dataset.amp75 = conductor.amp75;
    row.dataset.amp90 = conductor.amp90;

    const sizeCell = document.createElement('td');
    sizeCell.textContent = conductor.size;
    row.appendChild(sizeCell);

    const cell60 = document.createElement('td');
    cell60.textContent = conductor.amp60 + ' A';
    row.appendChild(cell60);

    const cell75 = document.createElement('td');
    cell75.textContent = conductor.amp75 + ' A';
    row.appendChild(cell75);

    const cell90 = document.createElement('td');
    cell90.textContent = conductor.amp90 + ' A';
    row.appendChild(cell90);

    tableBody.appendChild(row);
})

const rows = document.querySelectorAll ('tr');
const toggleTable2 = document.getElementById('toggleTable2');
const resetTable2 = document.getElementById('resetTable2');
let showFullTable2 = false;

function updateTable() {
    let suitableRow = null;
    result.textContent = '';

    rows.forEach(function (row) {
        row.classList.remove('highlight');
        row.classList.remove('fade');
    });

    const demand = Number(demandInput.value);
    if (demandInput.value !== "" && demand < 0) {
        result.textContent = 'Demand cannot be negative';
        return;
    }

    const selectedSize = conductorSizeInput.value;
    if (demandInput.value === '' && selectedSize === '') {
        showFullTable2 = true;
        updateTableView();
        return;
    }

    if (selectedSize !=='') {
        rows.forEach(function (row) {
            if (row.dataset.size === selectedSize) {
                row.classList.add('highlight');
            }
            else {
                row.classList.add('fade');
            }
        })
        updateTableView();
        return;
    }

    rows.forEach(function (row) {
    const amp = Number(row.dataset[temperatureInput.value]);

    if (amp >= demand && suitableRow === null) {
            suitableRow = row;
        }
    });

    if (suitableRow === null) {
        result.textContent = 'No suitable conductor found.';
    }
    else {
        result.textContent = 'Recommended conductor size: ' + suitableRow.dataset.size + ' AWG';
    }

    rows.forEach(function (row) {
        if (row === suitableRow) {
            row.classList.add('highlight');
        }
        else {
            row.classList.add('fade');
        }
    }); 

    updateTableView();
}


/*Remember how findIndex() works:
- Returns 0, 1, 2, 3... when it finds a match.
- Returns -1 when it cannot find a match.*/
function updateTableView() {
    const selectedIndex = Array.from(rows).findIndex(function (row) {
        return row.classList.contains('highlight');
    });

    rows.forEach(function (row, index) {
        row.classList.remove('hidden-row');

        if (
            !showFullTable2 &&
            selectedIndex !== -1 &&
            Math.abs(index - selectedIndex) > 1
        ) {
            row.classList.add('hidden-row');
        }
    });

    toggleTable2.textContent = showFullTable2
        ? 'Show Selected Rows'
        : 'Show Full Table';
};

toggleTable2.addEventListener('click', function () {
    showFullTable2 = !showFullTable2;
    updateTableView();
});

conductorSizeInput.addEventListener ('input', function () {
    demandInput.value = '';
    updateTable();
});

demandInput.addEventListener ('input', function (){
    conductorSizeInput.value = '';
    updateTable();
});

temperatureInput.addEventListener('change', function() {
    updateTable();
});

resetTable2.addEventListener ('click', function () {
    conductorSizeInput.value = '';
    demandInput.value = '';
    temperatureInput.value = 'amp60';
    result.textContent = '';

    showFullTable2 = true;

    rows.forEach(function (row) {
        row.classList.remove('highlight', 'fade', 'hidden-row');
    });

    toggleTable2.textContent = 'Show Selected Rows';
});

const bondingConductors = [
    { ocpd: 15, copper: '14', aluminum: '12' },
    { ocpd: 20, copper: '12', aluminum: '10' },
    { ocpd: 30, copper: '10', aluminum: '8' },
    { ocpd: 60, copper: '10', aluminum: '8' }
];

const table16Body = document.getElementById('table16Body');

bondingConductors.forEach(function (conductor) {
    const row = document.createElement('tr');

    row.dataset.ocpd = conductor.ocpd;

    const ocpdCell = document.createElement('td');
    ocpdCell.textContent = conductor.ocpd + ' A';
    row.appendChild(ocpdCell);

    const copperCell = document.createElement('td');
    copperCell.textContent = conductor.copper + ' AWG';
    row.appendChild(copperCell);

    const aluminumCell = document.createElement('td');
    aluminumCell.textContent = conductor.aluminum + ' AWG';
    row.appendChild(aluminumCell);

    table16Body.appendChild(row);
});


const ocpdInput = document.getElementById('ocpdInput');
const bondingMaterialInput = document.getElementById('bondingMaterialInput');
const bondingResult = document.getElementById('bondingResult');

const table16Rows = table16Body.querySelectorAll('tr');

function updateBondingTable() {
    const ocpd = Number(ocpdInput.value);
    const material = bondingMaterialInput.value;

    bondingResult.textContent = '';

    table16Rows.forEach(function (row) {
        row.classList.remove('highlight');
        row.classList.remove('fade');
    });

    if (ocpdInput.value === '') {
        return;
    }

    let suitableRow = null;

    table16Rows.forEach(function (row) {
        if (Number(row.dataset.ocpd) >= ocpd &&
            suitableRow === null) {
            suitableRow = row;
        }
    });

    if (suitableRow === null) {
        bondingResult.textContent = 'No matching rating found.';
        return;
    }

    suitableRow.classList.add('highlight');

    table16Rows.forEach(function (row) {
        if (row !== suitableRow) {
            row.classList.add('fade');
        }
    });

    const size = suitableRow.querySelectorAll('td')[
        material === 'copper' ? 1 : 2
    ].textContent;

    bondingResult.textContent =
        'For ' + ocpd + ' A OCPD (' + material + '): ' + size;
}

ocpdInput.addEventListener('input', updateBondingTable);
bondingMaterialInput.addEventListener('change', updateBondingTable);

/* Voltage Drop Section Below */

const phaseInput = document.getElementById('phaseInput');
const voltageInput = document.getElementById('voltageInput');
const currentInput = document.getElementById('currentInput');
const lengthInput = document.getElementById('lengthInput');
const materialInput = document.getElementById('materialInput');
const conductorInput = document.getElementById('conductorInput');
const powerFactorInput = document.getElementById('powerFactorInput');


const calculateVoltageDrop = document.getElementById('calculateVoltageDrop');
const voltageDropValue = document.getElementById('voltageDropValue');
const voltageDropPercentage = document.getElementById('voltageDropPercentage');
const voltageAtLoad = document.getElementById('voltageAtLoad');
const dataSource = document.getElementById('dataSource');

function clearVoltageDropResults() {
    voltageDropValue.textContent = '';
    voltageDropPercentage.textContent = '';
    voltageAtLoad.textContent = '';
    dataSource.textContent = '';
}


const conductorResistance = [
    {
        size: '14',
        copper: { resistance: 10.711, reactance: 0.190 },
        aluminum: null,
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: null
    },
    {
        size: '12',
        copper: { resistance: 6.768, reactance: 0.177 },
        aluminum: null,
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: null
    },
    {
        size: '10',
        copper: { resistance: 4.236, reactance: 0.164 },
        aluminum: null,
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: null
    },
    {
        size: '8',
        copper: { resistance: 2.657, reactance: 0.171 },
        aluminum: { resistance: 4.377, reactance: 0.171 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '6',
        copper: { resistance: 1.673, reactance: 0.167 },
        aluminum: { resistance: 2.756, reactance: 0.167 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '4',
        copper: { resistance: 1.050, reactance: 0.157 },
        aluminum: { resistance: 1.732, reactance: 0.157 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '3',
        copper: { resistance: 0.833, reactance: 0.154 },
        aluminum: null,
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: null
    },
    {
        size: '2',
        copper: { resistance: 0.659, reactance: 0.148 },
        aluminum: { resistance: 1.086, reactance: 0.148 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '1',
        copper: { resistance: 0.522, reactance: 0.151 },
        aluminum: { resistance: 0.863, reactance: 0.151 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '1/0',
        copper: { resistance: 0.417, reactance: 0.144 },
        aluminum: { resistance: 0.682, reactance: 0.144 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '2/0',
        copper: { resistance: 0.331, reactance: 0.141 },
        aluminum: { resistance: 0.545, reactance: 0.141 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '3/0',
        copper: { resistance: 0.263, reactance: 0.138 },
        aluminum: { resistance: 0.430, reactance: 0.138 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '4/0',
        copper: { resistance: 0.209, reactance: 0.135 },
        aluminum: { resistance: 0.344, reactance: 0.135 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '250',
        copper: { resistance: 0.174, reactance: 0.135 },
        aluminum: { resistance: 0.285, reactance: 0.135 },
        copperSource: 'Southwire SPEC 10002',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '350',
        copper: { resistance: 0.128, reactance: 0.131 },
        aluminum: { resistance: 0.210, reactance: 0.131 },
        copperSource: 'Southwire SPEC 22060',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '500',
        copper: { resistance: 0.095, reactance: 0.128 },
        aluminum: { resistance: 0.148, reactance: 0.128 },
        copperSource: 'Southwire SPEC 10002',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '750',
        copper: { resistance: 0.075, reactance: 0.125 },
        aluminum: { resistance: 0.098, reactance: 0.125 },
        copperSource: 'Southwire SPEC 10002',
        aluminumSource: 'Southwire SPEC 10015'
    },
    {
        size: '1000',
        copper: { resistance: 0.062, reactance: 0.121 },
        aluminum: { resistance: 0.075, reactance: 0.121 },
        copperSource: 'Southwire SPEC 10002',
        aluminumSource: 'Southwire SPEC 10015'
    }
];

conductorResistance.forEach(function (conductor) {
    const option = document.createElement('option');

    option.value = conductor.size;
    option.textContent = conductor.size;

    conductorInput.appendChild(option);
});

calculateVoltageDrop.addEventListener('click', function () {

    voltageDropValue.textContent = '';
    voltageDropPercentage.textContent = '';
    dataSource.textContent = '';

    if (
    voltageInput.value === '' ||
    currentInput.value === '' ||
    lengthInput.value === '' ||
    conductorInput.value === '' ||
    powerFactorInput.value === ''
    ) {
    voltageDropValue.textContent = 'Please complete all fields.';
    return;
    }

    if (
        !['single', 'three'].includes(phaseInput.value) ||
        !['copper', 'aluminum'].includes(materialInput.value)
    ) {
        voltageDropValue.textContent = 'Invalid phase or material selection.';
        return;
    }

    const phase = phaseInput.value;
    const voltage = Number(voltageInput.value);
    const current = Number(currentInput.value);
    const length = Number(lengthInput.value);
    const material = materialInput.value;
    const size = conductorInput.value;
    const powerFactor = Number(powerFactorInput.value);
    

    if (
        !Number.isFinite(voltage) ||
        !Number.isFinite(current) ||
        !Number.isFinite(length) ||
        !Number.isFinite(powerFactor)
    ) {
        voltageDropValue.textContent = 'Please enter valid numeric values.';
        return;
    }

    if (voltage <= 0 || current <= 0 || length <= 0) {
        voltageDropValue.textContent = 'Voltage, current and length must be greater than zero.';
        return;
    }

    if (powerFactor <= 0 || powerFactor > 1) {
        voltageDropValue.textContent = 'Power factor must be greater than 0 and no greater than 1.';
        return;
    }

    const selectedConductor = conductorResistance.find(function (conductor) {
        return conductor.size === size;
    });

    if (!selectedConductor) {
        voltageDropValue.textContent = 'Please select a valid conductor size.';
        return;
    }

    const conductorData = selectedConductor[material];
    const selectedSource = material === 'copper' ? selectedConductor.copperSource : selectedConductor.aluminumSource;

    if (!conductorData) {
        voltageDropValue.textContent = 'Data unavailable for this material.';
        return;
    }

    const resistance = conductorData.resistance;
    const reactance = conductorData.reactance;

    if (
        !Number.isFinite(resistance) ||
        !Number.isFinite(reactance) ||
        resistance <= 0 ||
        reactance <= 0
    ) {
        voltageDropValue.textContent = 'Conductor data unavailable.';
        return;
    }

    dataSource.textContent = `Data source: ${selectedSource}`;
    const sinPhi = Math.sqrt(1 - powerFactor ** 2);
    const cosPhi = powerFactor;

    const selectedResistance = resistance * cosPhi;
    const selectedReactance = reactance * sinPhi;

    const impedanceComponent = selectedResistance + selectedReactance;

    const phaseMultiplier = phase === 'single' ? 2 : Math.sqrt(3);

    const voltageDrop = (phaseMultiplier * length * current * impedanceComponent) / 1000;
    const voltageDropPercent = (voltageDrop / voltage) * 100;
    const loadVoltage = voltage - voltageDrop;


    voltageDropValue.textContent = `Voltage Drop: ${voltageDrop.toFixed(2)} V`;
    voltageDropPercentage.textContent = `Voltage Drop Percentage: ${voltageDropPercent.toFixed(2)} %`;
    voltageAtLoad.textContent = `Estimated Voltage at Load: ${loadVoltage.toFixed(2)} V`;
});

[
    phaseInput,
    voltageInput,
    currentInput,
    lengthInput,
    materialInput,
    conductorInput,
    powerFactorInput
].forEach(function (input) {
    input.addEventListener('input', clearVoltageDropResults);
    input.addEventListener('change', clearVoltageDropResults);
});