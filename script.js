const calendar = document.getElementById('calendar');
const monthSelector = document.getElementById('month-selector');

const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
    "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const daysOfWeek = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

// Preencher seletor de meses
monthNames.forEach((name, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = name;
    monthSelector.appendChild(option);
});
monthSelector.value = currentMonth;
monthSelector.addEventListener('change', () => {
    currentMonth = parseInt(monthSelector.value);
    renderCalendar(currentMonth, currentYear);
});

// Renderizar calendário
function renderCalendar(month, year) {
    calendar.innerHTML = "";

    // Cabeçalho dos dias
    for (let day of daysOfWeek) {
        const header = document.createElement('div');
        header.textContent = day;
        header.style.fontWeight = "bold";
        header.style.textAlign = "center";
        calendar.appendChild(header);
    }

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    // Espaços antes do primeiro dia
    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement('div');
        calendar.appendChild(empty);
    }

    // Dias do mês
    for (let day = 1; day <= lastDate; day++) {
        const dayCell = document.createElement('div');
        dayCell.classList.add('day');

        const header = document.createElement('header');
        header.textContent = day;
        dayCell.appendChild(header);

        const tasksContainer = document.createElement('div');
        tasksContainer.classList.add('tasks');
        dayCell.appendChild(tasksContainer);

        const addButton = document.createElement('button');
        addButton.textContent = "+ Adicionar";
        addButton.classList.add('add-task-btn');
        addButton.onclick = () => addTask(tasksContainer);
        dayCell.appendChild(addButton);

        calendar.appendChild(dayCell);
    }
}

// Adicionar tarefa
function addTask(container) {
    const taskText = prompt("Digite sua tarefa:");
    if (!taskText) return;

    const taskTime = prompt("Digite a hora (HH:MM) ou deixe vazio:");

    const taskElement = document.createElement('div');
    taskElement.classList.add('task');
    taskElement.innerHTML = `
        <span>${taskTime ? taskTime + " - " : ""}${taskText}</span>
        <div>
            <button class="complete-btn">✓</button>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    // Concluir tarefa
    taskElement.querySelector('.complete-btn').onclick = () => {
        taskElement.classList.toggle('completed');
    };

    // Excluir tarefa
    taskElement.querySelector('.delete-btn').onclick = () => {
        if (confirm("Deseja realmente excluir esta tarefa?")) {
            container.removeChild(taskElement);
        }
    };

    container.appendChild(taskElement);
}

// Inicializa calendário
renderCalendar(currentMonth, currentYear);

// Salvar uma informação
localStorage.setItem("minhaTarefa", "Estudar programação");

// Recuperar essa informação
let tarefa = localStorage.getItem("minhaTarefa");
console.log(tarefa); // vai mostrar: Estudar programação

localStorage.setItem("tarefas", JSON.stringify(listaDeTarefas));

let tarefasSalvas = JSON.parse(localStorage.getItem("tarefas")) || [];
