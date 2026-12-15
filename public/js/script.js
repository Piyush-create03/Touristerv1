
(() => {
    'use strict';

    const forms = document.querySelectorAll('form[data-bs-validate]');

    for (const form of forms) {

        form.addEventListener('submit', event => {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            // Activate Bootstrap validation styling
            form.classList.add('was-validated');

        });

    }

})();
