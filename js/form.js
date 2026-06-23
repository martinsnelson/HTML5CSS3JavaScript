/* ============================================================
   DevMartins — Validação do Formulário
   Arquivo: js/form.js
   Responsabilidades:
     - Validação de todos os campos com regex e regras lógicas
     - Máscara de telefone em tempo real
     - Contador de caracteres da mensagem
     - Envio via GET após validação bem-sucedida
   ============================================================ */
'use strict';

(function () {
  var form = document.getElementById('formContato');
  if (!form) return;

  /* ----------------------------------------------------------
     Regras de validação para cada campo
  ---------------------------------------------------------- */
  var validadores = {

    nome: {
      validar: function (v) {
        /* Apenas letras (incluindo acentuadas) e espaços, 3–80 chars */
        return /^[A-Za-zÀ-ÿ\s]{3,80}$/.test(v.trim());
      },
      msg: 'Nome deve ter entre 3 e 80 caracteres e conter apenas letras.'
    },

    email: {
      validar: function (v) {
        /* Formato básico de e-mail */
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
      },
      msg: 'Informe um e-mail válido (ex: usuario@email.com).'
    },

    telefone: {
      validar: function (v) {
        /* Aceita (XX) XXXX-XXXX ou (XX) XXXXX-XXXX */
        return /^\(\d{2}\)\s\d{4,5}-\d{4}$/.test(v.trim());
      },
      msg: 'Telefone inválido. Use o formato (XX) XXXXX-XXXX.'
    },

    dataNasc: {
      validar: function (v) {
        /* Valida formato DD/MM/AAAA com regex */
        if (!/^\d{2}\/\d{2}\/\d{4}$/.test(v)) return false;
        var partes = v.split('/');
        var d = new Date(partes[2] + '-' + partes[1] + '-' + partes[0] + 'T00:00:00');
        if (isNaN(d.getTime())) return false;
        var hoje = new Date();
        var minDate = new Date(hoje.getFullYear() - 120, hoje.getMonth(), hoje.getDate());
        var maxDate = new Date(hoje.getFullYear() - 10,  hoje.getMonth(), hoje.getDate());
        return d >= minDate && d <= maxDate;
      },
      msg: 'Data inválida. Use DD/MM/AAAA e idade entre 10 e 120 anos.'
    },

    genero: {
      validar: function () {
        return document.querySelector('input[name="genero"]:checked') !== null;
      },
      msg: 'Selecione um gênero.'
    },

    interesses: {
      validar: function () {
        return document.querySelectorAll('input[name="interesses"]:checked').length > 0;
      },
      msg: 'Selecione ao menos uma área de interesse.'
    },

    mensagem: {
      validar: function (v) {
        var len = v.trim().length;
        return len >= 20 && len <= 500;
      },
      msg: 'Mensagem deve ter entre 20 e 500 caracteres.'
    },

    termos: {
      validar: function () {
        var el = document.getElementById('termos');
        return el !== null && el.checked;
      },
      msg: 'Você deve aceitar os Termos de Uso para continuar.'
    }
  };

  /* ----------------------------------------------------------
     Exibir feedback de erro em um campo
  ---------------------------------------------------------- */
  function exibirErro(id, msg) {
    var campo  = document.getElementById(id);
    var erroEl = document.getElementById(id + 'Erro');

    /* Aplica classe de erro apenas a inputs de texto, email, tel, date e textarea */
    if (campo && campo.type !== 'radio' && campo.type !== 'checkbox') {
      campo.classList.add('erro');
      campo.classList.remove('valido');
    }

    if (erroEl) {
      erroEl.textContent = '⚠ ' + msg;
      erroEl.classList.add('visivel');
    }
  }

  /* ----------------------------------------------------------
     Exibir feedback de sucesso em um campo
  ---------------------------------------------------------- */
  function exibirSucesso(id) {
    var campo  = document.getElementById(id);
    var erroEl = document.getElementById(id + 'Erro');

    if (campo && campo.type !== 'radio' && campo.type !== 'checkbox') {
      campo.classList.remove('erro');
      campo.classList.add('valido');
    }

    if (erroEl) {
      erroEl.textContent = '';
      erroEl.classList.remove('visivel');
    }
  }

  /* ----------------------------------------------------------
     Validar um campo pelo seu id
  ---------------------------------------------------------- */
  function validarCampo(id) {
    var validador = validadores[id];
    if (!validador) return true;

    var campo = document.getElementById(id);
    var valor = campo ? campo.value : '';

    if (validador.validar(valor)) {
      exibirSucesso(id);
      return true;
    } else {
      exibirErro(id, validador.msg);
      return false;
    }
  }

  /* ----------------------------------------------------------
     Validação em tempo real: ao sair do campo (blur)
     e ao corrigir (input) após já ter um erro
  ---------------------------------------------------------- */
  ['nome', 'email', 'telefone', 'dataNasc', 'mensagem'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;

    el.addEventListener('blur', function () {
      validarCampo(id);
    });

    el.addEventListener('input', function () {
      /* Revalida somente se já foi marcado com erro */
      if (el.classList.contains('erro')) {
        validarCampo(id);
      }
    });
  });

  /* Validação dos radio buttons de gênero ao mudar seleção */
  document.querySelectorAll('input[name="genero"]').forEach(function (el) {
    el.addEventListener('change', function () { validarCampo('genero'); });
  });

  /* Validação dos checkboxes de interesses ao mudar seleção */
  document.querySelectorAll('input[name="interesses"]').forEach(function (el) {
    el.addEventListener('change', function () { validarCampo('interesses'); });
  });

  /* Validação do checkbox de termos ao mudar */
  var termosEl = document.getElementById('termos');
  if (termosEl) {
    termosEl.addEventListener('change', function () { validarCampo('termos'); });
  }

  /* ----------------------------------------------------------
     Máscara de telefone: formata (XX) XXXXX-XXXX em tempo real
  ---------------------------------------------------------- */
  var telefoneEl = document.getElementById('telefone');
  if (telefoneEl) {
    telefoneEl.addEventListener('input', function (e) {
      var v = e.target.value.replace(/\D/g, '');      /* remove não-dígitos */
      if (v.length > 11) v = v.slice(0, 11);          /* limita a 11 dígitos */

      if (v.length > 7) {
        v = '(' + v.slice(0, 2) + ') ' + v.slice(2, 7) + '-' + v.slice(7);
      } else if (v.length > 2) {
        v = '(' + v.slice(0, 2) + ') ' + v.slice(2);
      } else if (v.length > 0) {
        v = '(' + v;
      }

      e.target.value = v;
    });
  }

  /* ----------------------------------------------------------
     Máscara de data: formata DD/MM/AAAA em tempo real
  ---------------------------------------------------------- */
  var dataNascEl = document.getElementById('dataNasc');
  if (dataNascEl) {
    dataNascEl.addEventListener('input', function (e) {
      var v = e.target.value.replace(/\D/g, '');
      if (v.length > 8) v = v.slice(0, 8);

      if (v.length > 4) {
        v = v.slice(0, 2) + '/' + v.slice(2, 4) + '/' + v.slice(4);
      } else if (v.length > 2) {
        v = v.slice(0, 2) + '/' + v.slice(2);
      }

      e.target.value = v;
    });
  }

  /* ----------------------------------------------------------
     Contador de caracteres da mensagem
  ---------------------------------------------------------- */
  var mensagemEl   = document.getElementById('mensagem');
  var contagemEl   = document.getElementById('contagemChars');

  if (mensagemEl && contagemEl) {
    mensagemEl.addEventListener('input', function () {
      var len = mensagemEl.value.length;
      contagemEl.textContent = len + '/500 caracteres';

      if (len > 450) {
        contagemEl.style.color = '#ef4444';   /* vermelho próximo do limite */
      } else if (len >= 20) {
        contagemEl.style.color = '#10b981';   /* verde quando válido */
      } else {
        contagemEl.style.color = '#6b7280';   /* cinza padrão */
      }
    });
  }

  /* ----------------------------------------------------------
     Intercepta o envio do formulário para validação completa
  ---------------------------------------------------------- */
  form.addEventListener('submit', function (e) {
    e.preventDefault();  /* impede envio imediato */

    var campos  = ['nome', 'email', 'telefone', 'dataNasc',
                   'genero', 'interesses', 'mensagem', 'termos'];
    var valido  = true;

    /* Valida todos os campos e acumula resultado */
    campos.forEach(function (id) {
      if (!validarCampo(id)) {
        valido = false;
      }
    });

    if (valido) {
      /* Todos válidos → envia o formulário via GET normalmente */
      form.submit();
    } else {
      /* Rola até o primeiro campo com erro */
      var primeiroErro = form.querySelector('.form-controle.erro');
      if (primeiroErro) {
        primeiroErro.scrollIntoView({ behavior: 'smooth', block: 'center' });
        primeiroErro.focus();
      }
    }
  });

})();
