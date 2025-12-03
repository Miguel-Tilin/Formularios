document.addEventListener('DOMContentLoaded', () => {
    
    // Reglas de Validación
    const patterns = {
        nombre: /^[a-zA-Záéíóúñ\s]{2,50}$/,
        apellido: /^[a-zA-Záéíóúñ\s]{2,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        telefono: /^[0-9]{10}$/, // Exactamente 10 dígitos
        edad: (value) => { 
            const age = parseInt(value);
            return age >= 18 && age <= 99; // Entre 18 y 99
        },
        pais: (value) => value !== "" // Que no esté vacío
    };

    const inputs = document.querySelectorAll('input:not([type="radio"]), select');

    // Función que valida un campo individual
    function validateField(field) {
        const value = field.value.trim();
        const type = field.id;
        let isValid = false;

        // Verificar regla
        if (patterns[type]) {
            if (typeof patterns[type] === 'function') {
                isValid = patterns[type](value);
            } else {
                isValid = patterns[type].test(value);
            }
        }

        const iconSpan = field.parentElement.querySelector('.status-icon');
        
        // Si está vacío, resetear (o marcar error si prefieres que sea obligatorio estricto)
        if (value === "") {
            field.classList.remove('valid-field', 'invalid-field');
            if(iconSpan) iconSpan.innerHTML = "";
            return false;
        }

        // Aplicar estilos Visuales
        if (isValid) {
            field.classList.add('valid-field');
            field.classList.remove('invalid-field');
            if(iconSpan) iconSpan.innerHTML = '<i class="fas fa-check"></i>';
        } else {
            field.classList.add('invalid-field');
            field.classList.remove('valid-field');
            if(iconSpan) iconSpan.innerHTML = '<i class="fas fa-times"></i>';
        }
        return isValid;
    }

    // Eventos: Validar al salir del campo (blur) y al escribir (input)
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            // Si tiene error, re-validar mientras escribe para quitar el rojo rápido
            if(input.classList.contains('invalid-field')) {
                validateField(input);
            }
        });
    });

    // Envío del Formulario
    const form = document.getElementById('registroForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let formIsValid = true;
        
        // Validar todos los campos
        inputs.forEach(input => {
            if (!validateField(input)) {
                formIsValid = false;
            }
        });

        // Validar radio buttons (Membresía)
        const membresia = document.querySelector('input[name="membresia"]:checked');
        if (!membresia) formIsValid = false;

        if (formIsValid) {
            // Animación de Éxito Hacker
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '<span>ENCRIPTANDO DATOS...</span> <i class="fas fa-cog fa-spin"></i>';
            btn.style.background = "#39ff14"; // Verde Neón
            
            setTimeout(() => {
                alert(">> ACCESO CONCEDIDO <<\n\nBienvenido a la red, " + document.getElementById('nombre').value);
                form.reset();
                // Limpiar estilos
                inputs.forEach(i => i.classList.remove('valid-field'));
                document.querySelectorAll('.status-icon').forEach(s => s.innerHTML = "");
                
                // Reset botón
                btn.innerHTML = originalText;
                btn.style.background = "";
            }, 1500);
        } else {
            // Error
            alert(">> ERROR DE SISTEMA <<\nVerifica los campos en rojo o selecciona una membresía.");
        }
    });
});