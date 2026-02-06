// Temporary storage for todo items
let todos = [];

// Add new todo
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value.trim() === '' || todoDate.value === '') {
        alert('Please enter both a todo item and a due date.');
        return;
    }

    const newTodo = {
        todo: todoInput.value.trim(),
        date: todoDate.value,
        status: 'pending'
    };

    todos.push(newTodo);
    todoInput.value = '';
    todoDate.value = '';

    renderTodos();
}

// Render todos
function renderTodos(list = todos) {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    if (list.length === 0) {
        todoList.innerHTML = `
            <tr>
                <td colspan="4" class="text-center py-4 text-slate-500">
                    No task found
                </td>
            </tr>`;
        return;
    }

    list.forEach((item, index) => {
        todoList.innerHTML += `
            <tr class="border-b border-slate-700">
                <td>${item.todo}</td>
                <td class="text-slate-400">${item.date}</td>
                <td>
                    <span class="${
                        item.status === 'done'
                            ? 'text-green-400'
                            : 'text-yellow-400'
                    }">
                        ${item.status.toUpperCase()}
                    </span>
                </td>
                <td class="flex gap-2 py-2">
                    <button
                        onclick="toggleStatus(${index})"
                        class="px-2 py-1 bg-slate-600 rounded text-xs hover:bg-slate-700"
                    >
                        DONE
                    </button>
                    <button
                        onclick="deleteTodo(${index})"
                        class="px-2 py-1 bg-red-600 rounded text-xs hover:bg-red-700"
                    >
                        DELETE
                    </button>
                </td>
            </tr>`;
    });
}

// Toggle status
function toggleStatus(index) {
    todos[index].status =
        todos[index].status === 'pending' ? 'done' : 'pending';
    renderTodos();
}

// Delete one todo
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Delete all todos
function deleteAllTodos() {
    todos = [];
    renderTodos();
}

// Filter by status
function filterTodos() {
    const filter = document.getElementById('status-filter').value;

    if (filter === 'all') {
        renderTodos(todos);
        return;
    }

    const filtered = todos.filter(todo => todo.status === filter);
    renderTodos(filtered);
}
