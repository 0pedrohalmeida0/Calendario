const monthSelect = document.getElementById('month-select');
const yearSelect = document.getElementById('year-select');
const prevButton = document.getElementById('prev-month');
const nextButton = document.getElementById('next-month');
const datesContainer = document.getElementById('calendar-dates');

const MONTHS_PT = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const MIN_YEAR = 1900; // ajuste se quiser outro limite inferior
const MAX_YEAR = 2100; // limite solicitado

// Preenche os selects de mês e ano
MONTHS_PT.forEach((mes, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = mes;
    monthSelect.appendChild(opt);
});

for (let ano = MIN_YEAR; ano <= MAX_YEAR; ano++) {
    const opt = document.createElement('option');
    opt.value = ano;
    opt.textContent = ano;
    yearSelect.appendChild(opt);
}

// Gera os dias do mês exibido
function renderCalendar(ano, mes) {
    datesContainer.innerHTML = '';

    const primeiroDia = new Date(ano, mes, 1).getDay();       // dia da semana do dia 1
    const diasNoMes = new Date(ano, mes + 1, 0).getDate();    // total de dias do mês

    // Células vazias antes do dia 1
    for (let i = 0; i < primeiroDia; i++) {
        datesContainer.appendChild(document.createElement('div'));
    }

    // Células dos dias
    const hoje = new Date();
    for (let dia = 1; dia <= diasNoMes; dia++) {
        const cell = document.createElement('div');
        cell.textContent = dia;

        if (dia === hoje.getDate() && mes === hoje.getMonth() && ano === hoje.getFullYear()) {
            cell.classList.add('today');
        }
        datesContainer.appendChild(cell);
    }

    // Sincroniza os selects
    monthSelect.value = mes;
    yearSelect.value = ano;
}

// Eventos de navegação
monthSelect.addEventListener('change', () => renderCalendar(+yearSelect.value, +monthSelect.value));
yearSelect.addEventListener('change', () => renderCalendar(+yearSelect.value, +monthSelect.value));

prevButton.addEventListener('click', () => {
    let mes = +monthSelect.value;
    let ano = +yearSelect.value;
    mes--;
    if (mes < 0) {
        if (ano > MIN_YEAR) { mes = 11; ano--; }
        else { mes = 0; } // não deixa passar do limite mínimo
    }
    renderCalendar(ano, mes);
});

nextButton.addEventListener('click', () => {
    let mes = +monthSelect.value;
    let ano = +yearSelect.value;
    mes++;
    if (mes > 11) {
        if (ano < MAX_YEAR) { mes = 0; ano++; }
        else { mes = 11; } // trava em Dezembro de 2100
    }
    renderCalendar(ano, mes);
});

// Renderiza o mês atual ao abrir a página
const agora = new Date();
renderCalendar(agora.getFullYear(), agora.getMonth());