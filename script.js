const taskInput = document.getElementById('taskInput');
const taskDateTime = document.getElementById('taskDateTime');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);

function addTask() {
  const taskValue = taskInput.value.trim();
  const dateTimeValue = taskDateTime.value;

  if (!taskValue) return;

  const li = document.createElement('li');
  li.classList.add('task-item');

  // Task text container
  const taskText = document.createElement('div');
  taskText.classList.add('task-text');

  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskValue;
  taskText.appendChild(taskSpan);

  if (dateTimeValue) {
    const dateSpan = document.createElement('span');
    dateSpan.classList.add('date-time');
    dateSpan.textContent = formatDateTime(dateTimeValue);
    taskText.appendChild(dateSpan);
  }

  // Buttons container
  const buttonsDiv = document.createElement('div');
  buttonsDiv.classList.add('task-buttons');

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.classList.add('complete-btn');
  completeBtn.textContent = '✔';
  completeBtn.addEventListener('click', () => {
    taskSpan.classList.toggle('completed');
  });

  // Inline edit button
  const editBtn = document.createElement('button');
  editBtn.classList.add('edit-btn');
  editBtn.textContent = '✎';
  editBtn.addEventListener('click', () => {
    const inlineInput = document.createElement('input');
    inlineInput.type = 'text';
    inlineInput.value = taskSpan.textContent;
    inlineInput.classList.add('task-input-inline');

    taskText.replaceChild(inlineInput, taskSpan);
    inlineInput.focus();

    // Save on Enter or blur
    inlineInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') saveEdit();
    });
    inlineInput.addEventListener('blur', saveEdit);

    function saveEdit() {
      taskSpan.textContent = inlineInput.value || taskSpan.textContent;
      taskText.replaceChild(taskSpan, inlineInput);
    }
  });

  // Delete button
  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = '🗑';
  deleteBtn.addEventListener('click', () => taskList.removeChild(li));

  buttonsDiv.append(completeBtn, editBtn, deleteBtn);
  li.append(taskText, buttonsDiv);
  taskList.appendChild(li);

  taskInput.value = '';
  taskDateTime.value = '';
}

// Format date-time nicely
function formatDateTime(dateTimeStr) {
  const options = { 
    year: 'numeric', month: 'short', day: 'numeric', 
    hour: '2-digit', minute: '2-digit' 
  };
  return new Date(dateTimeStr).toLocaleDateString('en-US', options);
}
