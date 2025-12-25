document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('todo-input');
  const addBtn = document.getElementById('add-btn');
  const list = document.getElementById('todo-list');

  let todos = JSON.parse(localStorage.getItem('todos') || '[]');

  function save() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  function render() {
    list.innerHTML = '';
    if (todos.length === 0) {
      const empty = document.createElement('li');
      empty.className = 'todo-item';
      empty.textContent = '暂无任务，先添加一个吧～';
      list.appendChild(empty);
      return;
    }

    todos.forEach((t, i) => {
      const li = document.createElement('li');
      li.className = 'todo-item';

      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = t;
      span.title = t;

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.textContent = '删除';
      del.setAttribute('aria-label', `删除任务 ${t}`);
      del.dataset.index = i;

      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  function addTodo() {
    const value = input.value.trim();
    if (!value) return;
    todos.push(value);
    save();
    render();
    input.value = '';
    input.focus();
  }

  // 添加事件
  addBtn.addEventListener('click', addTodo);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTodo();
  });

  // 事件委托处理删除
  list.addEventListener('click', (e) => {
    if (e.target.matches('.delete-btn')) {
      const idx = Number(e.target.dataset.index);
      if (!Number.isNaN(idx)) {
        todos.splice(idx, 1);
        save();
        render();
      }
    }
  });

  // 初始渲染
  render();
});