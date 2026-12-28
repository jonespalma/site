// Guia da semana na página da bio (/instagram). Acompanha o post principal de segunda.
// Para mudar: edite a lista. Vale a última linha com data já alcançada, no horário de Brasília.
// O texto do index.html (checklist) é o que aparece antes da primeira data.
const guias = {
  checklist: 'Checklist de revisão de carteira',
  dolar: '3 caminhos para ter dólar',
  selic: 'Selic alta: 5 checagens na sua carteira',
  erros: '3 erros que vejo em carteira de cliente novo',
  imposto: 'Imposto mínimo em 2027: faça a conta'
};
const semanas = [
  ['2027-01-04', 'dolar'],
  ['2027-01-18', 'selic'],
  ['2027-02-08', 'checklist'],
  ['2027-02-15', 'erros'],
  ['2027-02-22', 'imposto']
];
const hoje = new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
const atual = semanas.filter(([inicio]) => inicio <= hoje).pop();
const link = document.getElementById('guia-semana');
if (atual && link) {
  link.href = `/${atual[1]}/`;
  link.querySelector('b').textContent = guias[atual[1]];
}
