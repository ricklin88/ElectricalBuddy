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

const conductorResistance = [
    { size: '14', copper: 0, aluminum: 0 },
    { size: '12', copper: 0, aluminum: 0 },
    { size: '10', copper: 0, aluminum: 0 },
    { size: '8', copper: 0, aluminum: 0 }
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

    if (
    voltageInput.value === '' ||
    currentInput.value === '' ||
    lengthInput.value === '' ||
    conductorInput.value === ''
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
        !Number.isFinite(powerFactor) ||
        voltage <= 0 ||
        current <= 0 ||
        length <= 0 ||
        powerFactor <= 0 ||
        powerFactor > 1
    ) {
        voltageDropValue.textContent = 'Please enter valid numbers greater than zero.';
        return;
    }

    const sinPhi = Math.sqrt(1 - powerFactor * 22);
    const cosPhi = powerFactor;

    const selectedConductor = conductorResistance.find(function (conductor) {
        return conductor.size === size;
    });

    if (!selectedConductor) {
        voltageDropValue.textContent = 'Please select a valid conductor size.';
        return;
    }

    const resistance = selectedConductor[material];

    if (!Number.isFinite(resistance) || resistance <= 0) {
        voltageDropValue.textContent = 'Resistance data unavailable.';
        return;
    }

    const voltageDrop = (2 * length * current * resistance) / 1000;
    const voltageDropPercent = (voltageDrop / voltage) * 100;

    voltageDropValue.textContent = `Voltage Drop: ${voltageDrop.toFixed(2)} V`;
    voltageDropPercentage.textContent = `Voltage Drop: ${voltageDropPercent.toFixed(2)} %`;
});