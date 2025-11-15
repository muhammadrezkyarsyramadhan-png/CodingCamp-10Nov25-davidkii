const todoInput = document.getElementById('todo-input');
const todoDate = document.getElementById('todo-date');
const todoList = document.getElementById('todo-list');
const addBtn = document.querySelector('.add');
const clearBtn = document.querySelector('.clear');
const filterBtn = document.querySelector('.filter');

let todos = [];

// ✅ Tambah todo
addBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  const date = todoDate.value;

  if (!text) {
    alert("Isi dulu todonya bre!");
    return;
  }

  const newTodo = { text, date };
  todos.push(newTodo);
  renderTodos();

  todoInput.value = '';
  todoDate.value = '';
});

// 🗑 Hapus semua todo
clearBtn.addEventListener('click', () => {
  if (confirm("Yakin mau hapus semua todo bre?")) {
    todos = [];
    renderTodos();
  }
});

// 🔍 (Opsional) Filter todos berdasarkan tanggal
filterBtn.addEventListener('click', () => {
  if (todos.length === 0) {
    alert("Belum ada todo bre!");
    return;
  }

  const dateToFilter = prompt("Masukkan tanggal (format: yyyy-mm-dd)");
  if (!dateToFilter) return;

  const filtered = todos.filter(t => t.date === dateToFilter);
  if (filtered.length === 0) {
    alert("Ga ada todo di tanggal itu bre!");
    return;
  }

  todoList.innerHTML = '';
  filtered.forEach(t => {
    const li = document.createElement('li');
    li.textContent = ${t.text} (${t.date || 'No date'});
    todoList.appendChild(li);
  });
});

// 🧱 Render todo list ke tampilan
function renderTodos() {
  todoList.innerHTML = '';

  if (todos.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = 'No todos available';
    todoList.appendChild(empty);
    return;
  }

  todos.forEach(t => {
    const li = document.createElement('li');
    li.textContent = ${t.text} (${t.date || 'No date'});
    todoList.appendChild(li);
  });
}