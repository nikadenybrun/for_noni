document.addEventListener("DOMContentLoaded", function () {

    const coordDisplay = document.getElementById('coordDisplay');

    function formatCoordinate(value, maxDigits = 2) {
        return value.toString().slice(0, maxDigits);
    }

    function getColorForX(x) {
        if (x > 500) return '#ff6b6b';
        return '#1dd1a1';
    }

    document.addEventListener('mousemove', (event) => {
        const x = event.clientX;
        const y = event.clientY;

        coordDisplay.textContent = `X: ${x}, Y: ${y}`;

        const formattedX = formatCoordinate(x, 2);
        const formattedY = formatCoordinate(y, 2);
        coordDisplay.textContent = `X: ${formattedX}, Y: ${formattedY}`;

        coordDisplay.textContent = `X: ${x}, Y: ${y}`;
        coordDisplay.style.color = getColorForX(x);
        coordDisplay.style.borderColor = getColorForX(x);


    });

    document.addEventListener('mouseenter', () => {
        coordDisplay.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        coordDisplay.style.opacity = '0.5';
        coordDisplay.textContent = 'Мышь не на странице';
    });


});