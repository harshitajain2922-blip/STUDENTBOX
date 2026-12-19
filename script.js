
// ===================================
// STUDENTFIX - JAVASCRIPT
// ===================================

// 1. STUDENT PROBLEMS DATA

const problems = [
  {
    id: 1,
    icon: "⏰",
    title: "Difficulty Managing Study Time",
    category: "study",
    description: "Students often struggle to balance school, homework, self-study and personal activities. Poor time management can affect academic performance.",
    solutions: [
      "Create a daily study timetable.",
      "Prioritize important subjects and assignments.",
      "Set realistic study goals.",
      "Take short breaks between study sessions.",
      "Review your progress every evening."
    ]
  },
  {
    id: 2,
    icon: "📝",
    title: "Forgetting Homework & Assignments",
    category: "study",
    description: "Students sometimes forget homework, project submissions and important deadlines because they do not organize their tasks.",
    solutions: [
      "Maintain a daily homework diary.",
      "Write down every assignment.",
      "Set reminders for deadlines.",
      "Complete urgent tasks first.",
      "Check your task list before sleeping."
    ]
  },
  {
    id: 3,
    icon: "😟",
    title: "Exam Stress & Anxiety",
    category: "mental",
    description: "Exam pressure can make students feel nervous, worried and less confident about their preparation.",
    solutions: [
      "Start preparing well before exams.",
      "Practice previous question papers.",
      "Divide large chapters into small topics.",
      "Take regular breaks and sleep well.",
      "Talk to a trusted teacher or adult if stress feels overwhelming."
    ]
  },
  {
    id: 4,
    icon: "📱",
    title: "Lack of Concentration",
    category: "habits",
    description: "Mobile phones, social media, noise and other distractions can make it difficult for students to focus on their studies.",
    solutions: [
      "Keep your phone away while studying.",
      "Choose a quiet study environment.",
      "Try the Pomodoro study technique.",
      "Study one subject at a time.",
      "Take short breaks to refresh your mind."
    ]
  },
  {
    id: 5,
    icon: "📚",
    title: "Difficulty Understanding Subjects",
    category: "study",
    description: "Some students find certain subjects or topics difficult because of unclear concepts or insufficient practice.",
    solutions: [
      "Break difficult topics into smaller parts.",
      "Watch educational video tutorials.",
      "Ask teachers or classmates for help.",
      "Practice questions regularly.",
      "Revise concepts using your own notes."
    ]
  },
  {
    id: 6,
    icon: "🚀",
    title: "Procrastination",
    category: "habits",
    description: "Procrastination means delaying important tasks even when students know that they need to complete them.",
    solutions: [
      "Start with a small and easy task.",
      "Set achievable daily goals.",
      "Avoid unnecessary distractions.",
      "Use a timer to begin studying.",
      "Reward yourself after completing tasks."
    ]
  }
];

// 2. DISPLAY PROBLEM CARDS

const problemGrid = document.getElementById("problemGrid");
const emptyMessage = document.getElementById("emptyMessage");

function displayProblems(list) {
  problemGrid.innerHTML = "";

  emptyMessage.hidden = list.length !== 0;

  list.forEach(problem => {
    const card = document.createElement("article");
    card.className = "problem-card";

    const icon = document.createElement("div");
    icon.className = "problem-icon";
    icon.textContent = problem.icon;

    const heading = document.createElement("h3");
    heading.textContent = problem.title;

    const description = document.createElement("p");
    description.textContent = problem.description;

    const button = document.createElement("button");
    button.className = "read-more";
    button.textContent = "Read Solution →";
    button.addEventListener("click", () => openProblem(problem.id));

    card.append(icon, heading, description, button);
    problemGrid.appendChild(card);
  });
}

// 3. OPEN PROBLEM DETAILS

const modal = document.getElementById("problemModal");

function openProblem(id) {
  const problem = problems.find(item => item.id === id);

  if (!problem) return;

  document.getElementById("modalIcon").textContent = problem.icon;
  document.getElementById("modalTitle").textContent = problem.title;
  document.getElementById("modalDescription").textContent =
    problem.description;

  const solutionList = document.getElementById("modalSolutions");
  solutionList.innerHTML = "";

  problem.solutions.forEach(solution => {
    const li = document.createElement("li");
    li.textContent = solution;
    solutionList.appendChild(li);
  });

  modal.hidden = false;
  document.getElementById("closeModal").focus();
}

function closeProblem() {
  modal.hidden = true;
}

document.getElementById("closeModal").addEventListener("click", closeProblem);
document.getElementById("modalDone").addEventListener("click", closeProblem);

modal.addEventListener("click", event => {
  if (event.target === modal) closeProblem();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !modal.hidden) {
    closeProblem();
  }
});

// 4. SEARCH AND CATEGORY FILTER

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function filterProblems() {
  const searchText = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  const filtered = problems.filter(problem => {
    const matchesSearch =
      problem.title.toLowerCase().includes(searchText) ||
      problem.description.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "all" ||
      problem.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  displayProblems(filtered);
}

searchInput.addEventListener("input", filterProblems);
categoryFilter.addEventListener("change", filterProblems);

// 5. STUDY PLANNER WITH LOCAL STORAGE

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = [];

try {
  const savedTasks = JSON.parse(localStorage.getItem("studentFixTasks"));
  tasks = Array.isArray(savedTasks) ? savedTasks : [];
} catch {
  tasks = [];
}

function saveTasks() {
  localStorage.setItem("studentFixTasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  const remaining = tasks.filter(task => !task.completed).length;
  taskCount.textContent = `${remaining} tasks remaining`;

  if (tasks.length === 0) {
    const message = document.createElement("p");
    message.className = "empty-message";
    message.textContent = "No tasks yet. Add your first study task! 📖";
    taskList.appendChild(message);
    return;
  }

  tasks.forEach(task => {
    const item = document.createElement("div");
    item.className = `task-item ${task.completed ? "completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Complete ${task.text}`);

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const date = document.createElement("small");
    date.textContent = task.date || "No deadline";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.setAttribute("aria-label", `Delete ${task.text}`);

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, text, date, deleteBtn);
    taskList.appendChild(item);
  });
}

// Add task

function addTask() {
  const text = taskInput.value.trim();
  const date = taskDate.value;

  if (!text) {
    alert("Please enter your study task!");
    taskInput.focus();
    return;
  }

  if (date && date < getToday()) {
    alert("Please select today or a future date.");
    return;
  }

  tasks.push({
    id: Date.now(),
    text: text,
    date: date,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskDate.value = "";
  taskInput.focus();
}

function getToday() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().split("T")[0];
}

document.getElementById("addTaskBtn")
  .addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
  if (event.key === "Enter") addTask();
});

// Clear completed tasks

document.getElementById("clearCompleted")
  .addEventListener("click", () => {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
  });

// 6. MOTIVATIONAL QUOTES

const quotes = [
  "Success is the sum of small efforts repeated day in and day out.",
  "Believe in yourself and you are halfway there.",
  "Your future is created by what you do today.",
  "Don't stop when you are tired. Stop when you are done.",
  "Great things never come from comfort zones.",
  "Every expert was once a beginner.",
  "Small progress is still progress. Keep going!"
];

let lastQuoteIndex = 0;

document.getElementById("quoteBtn").addEventListener("click", () => {
  let index;

  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (quotes.length > 1 && index === lastQuoteIndex);

  lastQuoteIndex = index;

  document.getElementById("quoteText").textContent =
    `"${quotes[index]}"`;
});

// 7. DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

let darkMode = localStorage.getItem("studentFixTheme") === "dark";

function applyTheme() {
  document.body.classList.toggle("dark", darkMode);
  themeBtn.textContent = darkMode ? "☀️" : "🌙";
  localStorage.setItem("studentFixTheme", darkMode ? "dark" : "light");
}

themeBtn.addEventListener("click", () => {
  darkMode = !darkMode;
  applyTheme();
});

applyTheme();

// 8. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 9. INITIALIZE WEBSITE

displayProblems(problems);
renderTasks();
