/**
 * contacto.js — Validación del formulario de contacto
 * Validación completa con JavaScript + jQuery
 */

$(document).ready(function () {

  /* =========================================
     VALIDACIONES INDIVIDUALES
  ========================================= */

  function validarNombre(valor) {
    if (valor.trim() === '') return 'El nombre es obligatorio.';
    if (valor.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(valor.trim()))
      return 'El nombre solo puede contener letras.';
    return null;
  }

  function validarApellido(valor) {
    if (valor.trim() === '') return 'El apellido es obligatorio.';
    if (valor.trim().length < 2) return 'El apellido debe tener al menos 2 caracteres.';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(valor.trim()))
      return 'El apellido solo puede contener letras.';
    return null;
  }

  function validarEmail(valor) {
    if (valor.trim() === '') return 'El correo electrónico es obligatorio.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(valor.trim())) return 'Ingresa un correo electrónico válido.';
    return null;
  }

  function validarTelefono(valor) {
    if (valor.trim() === '') return null; // Opcional
    const telRegex = /^[\+]?[\d\s\-\(\)]{7,15}$/;
    if (!telRegex.test(valor.trim())) return 'Ingresa un número de teléfono válido.';
    return null;
  }

  function validarAsunto(valor) {
    if (valor === '') return 'Por favor selecciona un asunto.';
    return null;
  }

  function validarMensaje(valor) {
    if (valor.trim() === '') return 'El mensaje es obligatorio.';
    if (valor.trim().length < 20) return 'El mensaje debe tener al menos 20 caracteres.';
    if (valor.trim().length > 500) return 'El mensaje no puede superar los 500 caracteres.';
    return null;
  }

  /* =========================================
     HELPERS: mostrar / limpiar errores
  ========================================= */

  function mostrarError(inputId, errorId, mensaje) {
    $('#' + inputId).addClass('is-invalid').removeClass('is-valid');
    $('#' + errorId).text(mensaje).css('display', 'block');
  }

  function mostrarValido(inputId, errorId) {
    $('#' + inputId).addClass('is-valid').removeClass('is-invalid');
    $('#' + errorId).text('').css('display', 'none');
  }

  function limpiarEstado(inputId, errorId) {
    $('#' + inputId).removeClass('is-invalid is-valid');
    $('#' + errorId).text('').css('display', 'none');
  }

  /* =========================================
     VALIDACIÓN EN TIEMPO REAL (blur)
  ========================================= */

  $('#inputNombre').on('blur', function () {
    const err = validarNombre($(this).val());
    err ? mostrarError('inputNombre', 'errorNombre', err)
        : mostrarValido('inputNombre', 'errorNombre');
  });

  $('#inputApellido').on('blur', function () {
    const err = validarApellido($(this).val());
    err ? mostrarError('inputApellido', 'errorApellido', err)
        : mostrarValido('inputApellido', 'errorApellido');
  });

  $('#inputEmail').on('blur', function () {
    const err = validarEmail($(this).val());
    err ? mostrarError('inputEmail', 'errorEmail', err)
        : mostrarValido('inputEmail', 'errorEmail');
  });

  $('#inputTelefono').on('blur', function () {
    const err = validarTelefono($(this).val());
    if ($(this).val().trim() !== '') {
      err ? mostrarError('inputTelefono', 'errorTelefono', err)
          : mostrarValido('inputTelefono', 'errorTelefono');
    } else {
      limpiarEstado('inputTelefono', 'errorTelefono');
    }
  });

  $('#inputAsunto').on('change', function () {
    const err = validarAsunto($(this).val());
    err ? mostrarError('inputAsunto', 'errorAsunto', err)
        : mostrarValido('inputAsunto', 'errorAsunto');
  });

  $('#inputMensaje').on('blur', function () {
    const err = validarMensaje($(this).val());
    err ? mostrarError('inputMensaje', 'errorMensaje', err)
        : mostrarValido('inputMensaje', 'errorMensaje');
  });

  $('#checkPrivacidad').on('change', function () {
    if ($(this).is(':checked')) {
      $('#checkPrivacidad').removeClass('is-invalid');
      $('#errorPrivacidad').text('').css('display', 'none');
    }
  });

  /* =========================================
     VALIDACIÓN COMPLETA AL ENVIAR
  ========================================= */

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();

    let esValido = true;

    // --- Nombre ---
    const errNombre = validarNombre($('#inputNombre').val());
    if (errNombre) { mostrarError('inputNombre', 'errorNombre', errNombre); esValido = false; }
    else { mostrarValido('inputNombre', 'errorNombre'); }

    // --- Apellido ---
    const errApellido = validarApellido($('#inputApellido').val());
    if (errApellido) { mostrarError('inputApellido', 'errorApellido', errApellido); esValido = false; }
    else { mostrarValido('inputApellido', 'errorApellido'); }

    // --- Email ---
    const errEmail = validarEmail($('#inputEmail').val());
    if (errEmail) { mostrarError('inputEmail', 'errorEmail', errEmail); esValido = false; }
    else { mostrarValido('inputEmail', 'errorEmail'); }

    // --- Teléfono (opcional) ---
    if ($('#inputTelefono').val().trim() !== '') {
      const errTel = validarTelefono($('#inputTelefono').val());
      if (errTel) { mostrarError('inputTelefono', 'errorTelefono', errTel); esValido = false; }
      else { mostrarValido('inputTelefono', 'errorTelefono'); }
    }

    // --- Asunto ---
    const errAsunto = validarAsunto($('#inputAsunto').val());
    if (errAsunto) { mostrarError('inputAsunto', 'errorAsunto', errAsunto); esValido = false; }
    else { mostrarValido('inputAsunto', 'errorAsunto'); }

    // --- Mensaje ---
    const errMensaje = validarMensaje($('#inputMensaje').val());
    if (errMensaje) { mostrarError('inputMensaje', 'errorMensaje', errMensaje); esValido = false; }
    else { mostrarValido('inputMensaje', 'errorMensaje'); }

    // --- Privacidad ---
    if (!$('#checkPrivacidad').is(':checked')) {
      $('#checkPrivacidad').addClass('is-invalid');
      $('#errorPrivacidad').text('Debes aceptar la política de privacidad.').css('display', 'block');
      esValido = false;
    } else {
      $('#checkPrivacidad').removeClass('is-invalid');
      $('#errorPrivacidad').text('').css('display', 'none');
    }

    /* ---- Si todo es válido, simular envío ---- */
    if (esValido) {
      // Mostrar spinner
      $('#btnText').addClass('d-none');
      $('#btnLoading').removeClass('d-none');
      $('#btnSubmit').prop('disabled', true);

      // Simular llamada async (1.5s)
      setTimeout(function () {
        // Ocultar spinner
        $('#btnText').removeClass('d-none');
        $('#btnLoading').addClass('d-none');
        $('#btnSubmit').prop('disabled', false);

        // Mostrar mensaje de éxito con animación jQuery
        $('#successMsg').removeClass('d-none').hide().slideDown(400);

        // Resetear formulario
        $('#contactForm')[0].reset();
        $('#contactForm input, #contactForm select, #contactForm textarea')
          .removeClass('is-valid is-invalid');
        $('#charCount').text('0');

        // Scroll al mensaje de éxito
        $('html, body').animate({
          scrollTop: $('#successMsg').offset().top - 100
        }, 500);

        // Ocultar mensaje después de 6 segundos
        setTimeout(function () {
          $('#successMsg').slideUp(400);
        }, 6000);

      }, 1500);

    } else {
      // Scroll al primer error
      const $firstError = $('#contactForm .is-invalid').first();
      if ($firstError.length) {
        $('html, body').animate({
          scrollTop: $firstError.offset().top - 120
        }, 400);
        $firstError.focus();
      }
    }
  });

  /* =========================================
     LIMPIAR validación al escribir
  ========================================= */
  $('#inputNombre, #inputApellido, #inputEmail, #inputTelefono, #inputMensaje').on('input', function () {
    if ($(this).hasClass('is-invalid')) {
      const id = $(this).attr('id');
      // mapa input → error
      const errorMap = {
        inputNombre: 'errorNombre',
        inputApellido: 'errorApellido',
        inputEmail: 'errorEmail',
        inputTelefono: 'errorTelefono',
        inputMensaje: 'errorMensaje'
      };
      $('#' + id).removeClass('is-invalid');
      $('#' + errorMap[id]).text('').css('display', 'none');
    }
  });

});
