const counterValue = document.getElementById('counterValue');
const plusBtn = document.getElementById('plusBtn');
const minusBtn = document.getElementById('minusBtn');
const colorPicker = document.getElementById('colorPicker');
const colorPreview = document.getElementById('colorPreview');
const numberInput = document.getElementById('numberInput');
const sendBtn = document.getElementById('sendBtn');

let count = 19;

// Counter Logic
plusBtn.addEventListener('click', () => {
    count++;
    updateUI();
});

minusBtn.addEventListener('click', () => {
    count--;
    updateUI();
});

// Color Logic
colorPicker.addEventListener('input', (e) => {
    const newColor = e.target.value;
    counterValue.style.color = newColor;
    colorPreview.style.backgroundColor = newColor;
});

// Input Sync Logic
sendBtn.addEventListener('click', () => {
    const val = parseInt(numberInput.value);
    if (!isNaN(val)) {
        count = val;
        updateUI();
        numberInput.value = '';
    }
});

function updateUI() {
    counterValue.textContent = count;
}