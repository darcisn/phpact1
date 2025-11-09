document.addEventListener('DOMContentLoaded', function() {
    const options = document.querySelectorAll('.option');
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('result-text');
    
    // Respuesta correcta
    const correctAnswer = 'b';
    
    options.forEach(option => {
        option.addEventListener('click', function() {
            // Remover selección previa
            options.forEach(opt => opt.classList.remove('selected'));
            
            // Seleccionar la opción actual
            this.classList.add('selected');
            
            // Obtener el valor de la opción seleccionada
            const selectedValue = this.getAttribute('data-value');
            
            // Mostrar resultado
            resultDiv.classList.remove('hidden');
            
            if (selectedValue === correctAnswer) {
                resultDiv.className = 'result correct';
                resultText.textContent = '¡Correcto! PHP significa "PHP: Hypertext Preprocessor". Es un acrónimo recursivo.';
            } else {
                resultDiv.className = 'result incorrect';
                resultText.textContent = 'Incorrecto. La respuesta correcta es "PHP: Hypertext Preprocessor".';
            }
        });
    });
});