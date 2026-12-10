const chave = 'arthur-portfolio-tarefas-v1';
let tarefas = [];
try { tarefas = JSON.parse(localStorage.getItem(chave) || '[]'); } catch {}
const lista = document.getElementById('lista');
const campo = document.getElementById('tarefa');

function salvar() {
  try { localStorage.setItem(chave, JSON.stringify(tarefas)); } catch {}
}
function atualizar(controle) {
  lista.replaceChildren();
  tarefas.forEach((tarefa, i) => {
    const item = document.createElement('li');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.id = 'item-' + i;
    check.checked = tarefa.feita;
    check.addEventListener('change', () => {
      tarefa.feita = check.checked;
      salvar();
      contar();
    });
    const rotulo = document.createElement('label');
    rotulo.htmlFor = check.id;
    rotulo.textContent = tarefa.texto;
    const excluir = document.createElement('button');
    excluir.className = 'botao secundario';
    excluir.textContent = 'Excluir';
    excluir.setAttribute('aria-label', 'Excluir tarefa: ' + tarefa.texto);
    excluir.addEventListener('click', () => {
      tarefas.splice(i, 1);
      salvar();
      atualizar();
      campo.focus();
    });
    item.append(check, rotulo, excluir);
    lista.append(item);
  });
  contar();
  if (controle) campo.focus();
}
function contar() {
  document.getElementById('resumo').textContent = tarefas.length
    ? tarefas.filter(t => t.feita).length + ' de ' + tarefas.length + ' concluídas'
    : 'Nenhuma tarefa adicionada.';
}
document.getElementById('nova-tarefa').addEventListener('submit', e => {
  e.preventDefault();
  const texto = campo.value.trim();
  if (!texto) { campo.focus(); return; }
  tarefas.push({texto, feita:false});
  salvar();
  campo.value = '';
  atualizar(true);
});
atualizar();
