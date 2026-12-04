// Menu mobile e envio do formulário (demonstração, sem backend).
document.getElementById('btn-menu').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('aberto');
});

document.getElementById('form-contato').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('mensagem-sucesso').hidden = false;
  e.target.reset();
});
