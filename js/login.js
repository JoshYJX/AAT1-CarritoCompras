'use strict';

// =====================================
// CREDENCIALES
// =====================================

const USER = 'yonajosue';
const PASS = '@Intecap';

// =====================================
// LOGIN
// =====================================

$('#btnLogin').on('click', function () {

    const usuario = $('#usuario').val().trim();
    const password = $('#password').val().trim();

    const mensaje = $('#mensajeLogin');

    if (usuario === '' || password === '') {

        mensaje
            .text('⚠️ Complete todos los campos')
            .css('color', '#dc2626')
            .hide()
            .fadeIn(300);

        return;
    }

    if (
        usuario === USER &&
        password === PASS
    ) {

        localStorage.setItem(
            'usuario',
            usuario
        );

        mensaje
            .text('✅ Bienvenido')
            .css('color', '#16a34a')
            .hide()
            .fadeIn(300);

        setTimeout(() => {

            window.location.href =
                'index.html';

        }, 800);

    } else {

        mensaje
            .text(
                '❌ Usuario o contraseña incorrectos'
            )
            .css('color', '#dc2626')
            .hide()
            .fadeIn(300);

    }

});