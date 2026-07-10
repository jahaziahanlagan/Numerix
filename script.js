// --- ALL-IN-ONE NAVIGATION CONTROLLER ---
function showPage(pageName) {
    // Hide EVERY section that has the 'page' class
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show ONLY the requested section
    const targetPage = document.getElementById(pageName + '-page');
    if (targetPage) targetPage.classList.add('active');

    // Remove active styles from all nav buttons
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Add active styling to the clicked nav button
    const activeLink = document.getElementById('link-' + pageName);
    if (activeLink) activeLink.classList.add('active');

    // Scroll back to top smoothly
    window.scrollTo(0, 0);
}

// ---Numerix Section ---
const about = document.getElementById("about-page");

function showHome(){
    homePage.style.display = "block";
    about.style.display = "block";
}

function showCalculator(){
    homePage.style.display = "none";
    about.style.display = "none";
}

// --- SCIENTIFIC CALCULATOR LOGIC ---
const calcDisplay = document.getElementById('calc-display');

function pressCalc(value) {
    if (calcDisplay) calcDisplay.value += value;
}

function clearCalc() {
    if (calcDisplay) calcDisplay.value = '';
}

function solveCalc() {
    try {
        let expression = calcDisplay.value;
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/');
        if (expression) {
            let result = eval(expression);
            calcDisplay.value = Number(result).toFixed(4).replace(/\.?0+$/, '');
        }
    } catch (error) {
        calcDisplay.value = 'Error';
    }
}

function calcSpecial(type) {
    try {
        if (type === 'sqrt') {
            calcDisplay.value = Math.sqrt(eval(calcDisplay.value || '0')).toFixed(4).replace(/\.?0+$/, '');
        }
    } catch (error) {
        calcDisplay.value = 'Error';
    }
}

// --- SHAPE FORMULA LOGIC ---
function getVal(id) { 
    const el = document.getElementById(id);
    return el ? parseFloat(el.value) : NaN; 
}

function setOut(id, val) { 
    const el = document.getElementById(id);
    if (el) {
        el.innerText = "Result: " + (isNaN(val) ? 'Invalid Input' : val.toFixed(4).replace(/\.?0+$/, '')); 
    }
}

// Diameter
function calcDiamFromRadius() { setOut('diam-r-out', 2 * getVal('diam-r-in')); }
function calcDiamFromCirc() { setOut('diam-c-out', getVal('diam-c-in') / Math.PI); }

// Area Solvers
function calcAreaRect() { setOut('area-rect-out', getVal('area-rect-l') * getVal('area-rect-w')); }
function calcAreaSquare() { setOut('area-sq-out', Math.pow(getVal('area-sq-s'), 2)); }
function calcAreaTri() { setOut('area-tri-out', 0.5 * getVal('area-tri-b') * getVal('area-tri-h')); }
function calcAreaCirc() { setOut('area-circ-out', Math.PI * Math.pow(getVal('area-circ-r'), 2)); }
function calcAreaParal() { setOut('area-paral-out', getVal('area-paral-b') * getVal('area-paral-h')); }
function calcAreaTrap() { setOut('area-trap-out', 0.5 * (getVal('area-trap-a') + getVal('area-trap-b')) * getVal('area-trap-h')); }

// Volume Solvers
function calcVolCube() { setOut('vol-cube-out', Math.pow(getVal('vol-cube-s'), 3)); }
function calcVolCyl() { setOut('vol-cyl-out', Math.PI * Math.pow(getVal('vol-cyl-r'), 2) * getVal('vol-cyl-h')); }
function calcVolCone() { setOut('vol-cone-out', (1/3) * Math.PI * Math.pow(getVal('vol-cone-r'), 2) * getVal('vol-cone-h')); }
function calcVolSph() { setOut('vol-sph-out', (4/3) * Math.PI * Math.pow(getVal('vol-sph-r'), 3)); }
function calcVolPrism() { setOut('vol-prism-out', getVal('vol-prism-l') * getVal('vol-prism-w') * getVal('vol-prism-h')); }

// Perimeter Solvers
function calcPerRect() { setOut('per-rect-out', 2 * (getVal('per-rect-l') + getVal('per-rect-w'))); }
function calcPerSq() { setOut('per-sq-out', 4 * getVal('per-sq-s')); }
function calcPerTri() { setOut('per-tri-out', getVal('per-tri-a') + getVal('per-tri-b') + getVal('per-tri-c')); }
function calcPerCirc() { setOut('per-circ-out', 2 * Math.PI * getVal('per-circ-r')); }
function calcPerParal() { setOut('per-paral-out', 2 * (getVal('per-paral-a') + getVal('per-paral-b'))); }