/* ============================================================
   DevMartins — Recepção de Dados via GET
   Arquivo: js/formAction.js
   Responsabilidades:
     - Ler os parâmetros da URL com URLSearchParams
     - Montar dinamicamente a tabela com os dados recebidos
     - Exibir mensagem caso não haja dados na URL
   ============================================================ */
'use strict';

(function () {
  /* Elementos da página */
  var semDados       = document.getElementById('semDados');
  var conteudoDados  = document.getElementById('conteudoDados');
  var alertaSucesso  = document.getElementById('alertaSucesso');
  var corpoResultado = document.getElementById('corpoResultado');
  var tabelaResult   = document.getElementById('tabelaResultado');

  /* Lê os parâmetros da query string */
  var params = new URLSearchParams(window.location.search);

  /* ----------------------------------------------------------
     Se não há dados do formulário na URL, mostra aviso
  ---------------------------------------------------------- */
  if (!params.has('nome') && !params.has('email')) {
    if (semDados)      semDados.style.display      = 'block';
    if (conteudoDados) conteudoDados.style.display = 'none';
    return;
  }

  /* Há dados: mostra o conteúdo */
  if (semDados)      semDados.style.display      = 'none';
  if (conteudoDados) conteudoDados.style.display = 'block';
  if (alertaSucesso) alertaSucesso.style.display = 'flex';
  if (tabelaResult)  tabelaResult.style.display  = 'table';

  /* ----------------------------------------------------------
     Mapeamentos de labels e valores legíveis
  ---------------------------------------------------------- */
  var labelsNomes = {
    nome:       'Nome Completo',
    email:      'E-mail',
    telefone:   'Telefone',
    dataNasc:   'Data de Nascimento',
    genero:     'Gênero',
    interesses: 'Áreas de Interesse',
    mensagem:   'Mensagem'
  };

  var mapaGenero = {
    masculino:    'Masculino',
    feminino:     'Feminino',
    outro:        'Outro',
    'nao-informar': 'Prefiro não informar'
  };

  var mapaInteresse = {
    html:       'HTML',
    css:        'CSS',
    javascript: 'JavaScript',
    python:     'Python',
    design:     'Design UI/UX',
    outro:      'Outro'
  };

  /* ----------------------------------------------------------
     Utilitários
  ---------------------------------------------------------- */

  /* Escapa HTML para evitar XSS ao inserir dados no DOM */
  function escaparHTML(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(String(str || '')));
    return div.innerHTML;
  }

  /* Formata data de AAAA-MM-DD para DD/MM/AAAA */
  function formatarData(str) {
    if (!str) return '';
    var p = str.split('-');
    if (p.length === 3) return p[2] + '/' + p[1] + '/' + p[0];
    return escaparHTML(str);
  }

  /* Adiciona uma linha <tr> à tabela */
  function adicionarLinha(label, valorHtml) {
    if (!corpoResultado || !valorHtml) return;
    var tr = document.createElement('tr');
    tr.innerHTML = '<th>' + escaparHTML(label) + '</th><td>' + valorHtml + '</td>';
    corpoResultado.appendChild(tr);
  }

  /* ----------------------------------------------------------
     Constrói as linhas da tabela com os dados recebidos
  ---------------------------------------------------------- */

  /* Nome */
  adicionarLinha(labelsNomes.nome, escaparHTML(params.get('nome')));

  /* E-mail */
  adicionarLinha(labelsNomes.email, escaparHTML(params.get('email')));

  /* Telefone */
  adicionarLinha(labelsNomes.telefone, escaparHTML(params.get('telefone')));

  /* Data de nascimento */
  adicionarLinha(labelsNomes.dataNasc, formatarData(params.get('dataNasc')));

  /* Gênero */
  var generoVal = params.get('genero') || '';
  adicionarLinha(labelsNomes.genero, escaparHTML(mapaGenero[generoVal] || generoVal));

  /* Interesses — podem haver múltiplos valores com o mesmo nome */
  var listaInteresses = params.getAll('interesses');
  if (listaInteresses.length > 0) {
    var interessesStr = listaInteresses
      .map(function (i) { return escaparHTML(mapaInteresse[i] || i); })
      .join(', ');
    adicionarLinha(labelsNomes.interesses, interessesStr);
  }

  /* Mensagem */
  adicionarLinha(labelsNomes.mensagem, escaparHTML(params.get('mensagem')));

  /* Linha extra: timestamp de recebimento */
  if (corpoResultado) {
    var trData = document.createElement('tr');
    trData.innerHTML =
      '<th>Recebido em</th><td>' +
      new Date().toLocaleString('pt-BR') +
      '</td>';
    corpoResultado.appendChild(trData);
  }

})();
