document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('todo-input');
  const addBtn = document.getElementById('add-btn');
  const list = document.getElementById('todo-list');

  let todos = JSON.parse(localStorage.getItem('todos') || '[]');

  // 如果旧数据是字符串数组，转换为对象数组
  if (todos.length > 0 && typeof todos[0] === 'string') {
    todos = todos.map(text => ({ text, completed: false }));
    save();
  }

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
      if (t.completed) {
        li.classList.add('completed');
      }

      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = t.text;
      span.title = t.text;
      span.dataset.index = i;

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.textContent = '删除';
      del.setAttribute('aria-label', `删除任务 ${t.text}`);
      del.dataset.index = i;

      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  function addTodo() {
    const value = input.value.trim();
    if (!value) return;
    todos.push({ text: value, completed: false });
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

  // 事件委托处理删除和完成状态切换
  list.addEventListener('click', (e) => {
    if (e.target.matches('.delete-btn')) {
      const idx = Number(e.target.dataset.index);
      if (!Number.isNaN(idx)) {
        todos.splice(idx, 1);
        save();
        render();
      }
    } else if (e.target.matches('.todo-text')) {
      const idx = Number(e.target.dataset.index);
      if (!Number.isNaN(idx)) {
        todos[idx].completed = !todos[idx].completed;
        save();
        render();
      }
    }
  });

  // 初始渲染
  render();
});