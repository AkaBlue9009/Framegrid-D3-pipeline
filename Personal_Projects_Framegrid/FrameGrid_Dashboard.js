// =========================================
// 1. THEME TOGGLE
// =========================================
const themeToggleBtn = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

// Apply saved light theme on page load
if (localStorage.getItem("theme") === "light") {
  rootElement.setAttribute("data-theme", "light");
}

// Switch between dark and light theme and save preference
themeToggleBtn.addEventListener("click", function () {
  const isLight = rootElement.getAttribute("data-theme") === "light";

  if (isLight) {
    rootElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "dark");
    console.log("Dark Theme Set Up");
  } else {
    rootElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light");
    console.log("Light Theme Set Up");
  }
});

// =========================================
// 2. AUTHENTICATION
// =========================================
const authOverlay = document.getElementById("auth-overlay");
const openLoginBtn = document.getElementById("open-login-btn");
const openRegisterBtn = document.getElementById("open-register-btn");
const gateLoginBtn = document.getElementById("gate-login-btn");
const gateRegisterBtn = document.getElementById("gate-register-btn");
const logoutBtn = document.getElementById("logout-btn");
const userGreeting = document.getElementById("user-greeting");

const loginModal = document.getElementById("login_modal");
const registerModal = document.getElementById("register_modal");
const resetModal = document.getElementById("reset_modal");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const resetForm = document.getElementById("resetForm");
const loginError = document.getElementById("login_error");
const registerError = document.getElementById("register_error");
const resetError = document.getElementById("reset_error");

const usersList = [
  {
    firstName: "Mark",
    lastName: "Buffalo",
    name: "Mark Buffalo",
    phone: "+39 333 1112233",
    email: "marco@test.com",
    password: "1234",
    role: "Operator",
    avatar: "",
  },
  {
    firstName: "Sarah",
    lastName: "Serafini",
    name: "Sarah Serafini",
    phone: "+39 333 4445566",
    email: "sara@test.com",
    password: "1234",
    role: "Operator",
    avatar: "",
  },
  {
    firstName: "Claudia",
    lastName: "Chiapparicci",
    name: "Claudia Chiapparicci",
    phone: "+39 333 7778899",
    email: "claudia@test.com",
    password: "1234",
    role: "Operator",
    avatar: "",
  },
  {
    firstName: "Alessandro",
    lastName: "Pavone",
    name: "Alessandro Pavone",
    phone: "+39 333 0001122",
    email: "alessandro@test.com",
    password: "1234",
    role: "Operator",
    avatar: "",
  },
];

let currentUser = null;

// Open the login modal
function openLogin() {
  loginError.textContent = "";
  loginModal.showModal();
  console.log("Login Window Open");
}

// Open the registration modal
function openRegister() {
  registerError.textContent = "";
  registerModal.showModal();
  console.log("Register Window Open");
}

openLoginBtn.addEventListener("click", openLogin);
gateLoginBtn.addEventListener("click", openLogin);
openRegisterBtn.addEventListener("click", openRegister);
gateRegisterBtn.addEventListener("click", openRegister);

document.getElementById("login_btn-close").addEventListener("click", function () {
  loginModal.close();
  console.log("Login Window Closed");
});

document.getElementById("register_btn-close").addEventListener("click", function () {
  registerModal.close();
  console.log("Register Window Closed");
});

document.getElementById("open-reset-btn").addEventListener("click", function () {
  loginModal.close();
  resetError.textContent = "";
  resetModal.showModal();
  console.log("Reset Password Window Open");
});

document.getElementById("reset_btn-close").addEventListener("click", function () {
  resetModal.close();
  console.log("Reset Password Window Closed");
});

// Update UI visibility and permissions based on currentUser and role
function updateAuthUI() {
  if (currentUser) {
    document.body.classList.remove("app-locked");
    authOverlay.style.display = "none";
    userGreeting.textContent = "Hi, " + currentUser.name + " (" + currentUser.role + ")";
    userGreeting.style.display = "";
    logoutBtn.style.display = "";
    openLoginBtn.style.display = "none";
    openRegisterBtn.style.display = "none";
  } else {
    document.body.classList.add("app-locked");
    authOverlay.style.display = "flex";
    userGreeting.style.display = "none";
    logoutBtn.style.display = "none";
    openLoginBtn.style.display = "";
    openRegisterBtn.style.display = "";
  }

  const isSupervisor = currentUser && currentUser.role === "Supervisor";
  const isOperator = currentUser && currentUser.role === "Operator";

  addTaskBtn.style.display = isSupervisor ? "block" : "none";
  document.getElementById("department-filters").style.display = isOperator ? "none" : "flex";
  document.getElementById("tasks-section-title").textContent = isOperator ? "My Assigned Tasks" : "Tasks by Department";

  populateAssignedSelect();
  updateAll();
  renderTeamSection();
  renderProfileSection();
}

// Fill the "Assigned To" dropdown with all registered users
function populateAssignedSelect() {
  const assignedSelect = document.getElementById("task_assigned");
  assignedSelect.innerHTML = "";

  for (let i = 0; i < usersList.length; i++) {
    const user = usersList[i];
    const opt = document.createElement("option");
    opt.value = user.name + " (" + user.role + ")";
    opt.textContent = user.name + " (" + user.role + ")";
    assignedSelect.appendChild(opt);
  }
}

// Save the new user, log them in, and refresh the interface
function completeRegistration(newUser) {
  usersList.push(newUser);
  currentUser = newUser;

  updateAuthUI();
  addRecentActivity("New profile created: " + currentUser.name + " (" + currentUser.role + ")");
  registerModal.close();
  registerForm.reset();
}

// Handle new user registration with password and duplicate email checks
registerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const firstName = document.getElementById("reg_first_name").value.trim();
  const lastName = document.getElementById("reg_last_name").value.trim();
  const phone = document.getElementById("reg_phone").value.trim();
  const email = document.getElementById("reg_email").value.trim().toLowerCase();
  const password = document.getElementById("reg_password").value;
  const role = document.getElementById("reg_role").value;
  const avatarFile = document.getElementById("reg_avatar").files[0];

  if (password.length < 6) {
    registerError.textContent = "Password must be at least 6 characters.";
    console.warn("Validation warning: password must be at least 6 characters.");
    return;
  }

  if (!/[0-9]/.test(password)) {
    registerError.textContent = "Password must contain at least one number.";
    console.warn("Validation warning: password must contain at least one number.");
    return;
  }

  for (let i = 0; i < usersList.length; i++) {
    if (usersList[i].email === email) {
      registerError.textContent = "An account with this email already exists.";
      console.warn("Registration warning: email already exists (" + email + ")");
      return;
    }
  }

  const newUser = {
    firstName: firstName,
    lastName: lastName,
    name: firstName + " " + lastName,
    phone: phone,
    email: email,
    password: password,
    role: role,
    avatar: "",
  };
  console.log(firstName + " Registration complete!");

  if (avatarFile) {
    const reader = new FileReader();
    reader.onload = function (event) {
      newUser.avatar = event.target.result;
      completeRegistration(newUser);
    };
    reader.readAsDataURL(avatarFile);
  } else {
    completeRegistration(newUser);
  }
});

// Verify credentials and log the user in
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("login_email").value.trim().toLowerCase();
  const password = document.getElementById("login_password").value;

  let foundUser = null;
  for (let i = 0; i < usersList.length; i++) {
    if (usersList[i].email === email && usersList[i].password === password) {
      foundUser = usersList[i];
      break;
    }
  }

  if (!foundUser) {
    loginError.textContent = "Invalid email or password.";
    console.warn("Something failed in log-in");
    return;
  }

  currentUser = foundUser;
  console.log(currentUser.name + " Successfully logged in!");
  updateAuthUI();
  addRecentActivity("Logged in as " + currentUser.name + " (" + currentUser.role + ")");
  loginModal.close();
  loginForm.reset();
});

// Update password for an existing email account
resetForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("reset_email").value.trim().toLowerCase();
  const newPassword = document.getElementById("reset_password").value;

  if (newPassword.length < 6) {
    resetError.textContent = "Password must be at least 6 characters.";
    console.warn("Validation warning: new password must be at least 6 characters.");
    return;
  }

  if (!/[0-9]/.test(newPassword)) {
    resetError.textContent = "Password must contain at least one number.";
    console.warn("Validation warning: new password must contain at least one number.");
    return;
  }

  let foundUser = null;
  for (let i = 0; i < usersList.length; i++) {
    if (usersList[i].email === email) {
      foundUser = usersList[i];
      break;
    }
  }

  if (!foundUser) {
    resetError.textContent = "No account found with this email.";
    console.warn("Reset warning: email not found (" + email + ")");
    return;
  }

  foundUser.password = newPassword;
  console.log("Password updated for " + foundUser.email);
  resetModal.close();
  resetForm.reset();

  loginError.textContent = "";
  loginModal.showModal();
});

// Log out current user and lock the app
logoutBtn.addEventListener("click", function () {
  addRecentActivity("Logged out: " + currentUser.name);
  console.log(currentUser.name + " Logged Out");
  currentUser = null;
  updateAuthUI();
});

// =========================================
// 3. NAVIGATION AND SECTIONS
// =========================================
const navLinks = document.querySelectorAll(".nav-link");
const dashboardItems = document.querySelectorAll(".dashboard-item");
const extraSections = document.querySelectorAll(".extra-section");

// Switch visible section without reloading the page
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function (e) {
    e.preventDefault();

    for (let j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.remove("active");
    }
    this.classList.add("active");

    const page = this.getAttribute("data-section");
    console.log("Switched to section: " + page);

    for (let k = 0; k < extraSections.length; k++) {
      extraSections[k].style.display = "none";
    }

    if (page === "dashboard") {
      for (let d = 0; d < dashboardItems.length; d++) {
        dashboardItems[d].style.display = "";
      }
      renderDashboardTable();
    } else {
      for (let d = 0; d < dashboardItems.length; d++) {
        dashboardItems[d].style.display = "none";
      }

      const targetSection = document.getElementById("section-" + page);
      if (!targetSection) {
        console.error("Section not found: section-" + page);
        return;
      }

      targetSection.style.display = "";

      if (page === "tasks") renderTasksSection();
      if (page === "team") renderTeamSection();
      if (page === "profile") renderProfileSection();
    }
  });
}

// =========================================
// 4. TASK MODAL AND PROGRESS ANIMATIONS
// =========================================
const addTaskBtn = document.getElementById("button_plus_task");
const modal = document.getElementById("addTask_registration");
const closeTaskBtn = document.getElementById("task_btn-close");
const taskForm = document.getElementById("taskDetail");

addTaskBtn.addEventListener("click", function (e) {
  e.preventDefault();
  if (!currentUser || currentUser.role !== "Supervisor") return;

  populateAssignedSelect();
  modal.showModal();
  console.log("New Task window opened");
});

closeTaskBtn.addEventListener("click", function () {
  modal.close();
  console.log("New Task window closed");
});

const tasksList = [];
let selectedDepartment = "ALL";

const pipelineBody = document.getElementById("pipeline_body");
const tasksSectionBody = document.getElementById("tasks_section_body");
const activityList = document.getElementById("activity-list");

// Return progress percentage based on task status
function calculateProgress(status) {
  if (status === "In Progress") return 50;
  if (status === "Pending Review") return 85;
  if (status === "Approved") return 100;
  return 10;
}

// Return CSS color class based on task status
function getStatusColorClass(status) {
  if (status === "In Progress") return "status-progress";
  if (status === "Pending Review") return "status-review";
  if (status === "Approved") return "status-approved";
  return "status-active";
}

// Build progress bar HTML starting at 0% with target values stored in data-target
function createProgressBarHTML(status, progress) {
  const colorClass = getStatusColorClass(status);
  const displayPercent = status === "Active" ? 0 : progress;

  return `
    <div class="progress-wrapper">
      <div class="progress-track">
        <div class="progress-fill ${colorClass}" style="width: 0%;" data-target="${progress}"></div>
      </div>
      <span class="progress-text" data-target="${displayPercent}">0%</span>
    </div>
  `;
}

// Smoothly animate percentage text from start to end value
function animateNumber(element, start, end, duration) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const ratio = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - ratio, 3);
    const currentVal = Math.round(start + (end - start) * easeOut);

    element.textContent = currentVal + "%";

    if (ratio < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// Trigger width and number animations for all progress bars inside a container
function animateBarsInContainer(container) {
  requestAnimationFrame(function () {
    const wrappers = container.querySelectorAll(".progress-wrapper");
    for (let i = 0; i < wrappers.length; i++) {
      const fill = wrappers[i].querySelector(".progress-fill");
      const text = wrappers[i].querySelector(".progress-text");
      const targetWidth = fill.getAttribute("data-target");
      const targetNum = parseInt(text.getAttribute("data-target"), 10);

      fill.style.width = targetWidth + "%";
      animateNumber(text, 0, targetNum, 650);
    }
  });
}

// Create a new task and refresh all views
taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameInput = document.getElementById("task_name").value;
  const deptInput = document.getElementById("task_department").value;
  const assignedInput = document.getElementById("task_assigned").value;
  const projectInput = document.getElementById("task_project").value;
  const statusInput = document.getElementById("task_status").value;

  const newTask = {
    name: nameInput,
    department: deptInput,
    assigned_to: assignedInput,
    project: projectInput,
    status: statusInput,
    progress: calculateProgress(statusInput),
  };

  tasksList.push(newTask);
  updateAll();
  addRecentActivity("Added task: " + newTask.name + " (" + newTask.department + ")");
  console.log("Added task: " + newTask.name + " (" + newTask.department + ")");

  modal.close();
  taskForm.reset();
});

// =========================================
// 5. RENDERING, FILTERING, TEAM AND PROFILE
// =========================================
// Refresh dashboard table, KPI counters, and tasks section
function updateAll() {
  renderDashboardTable();
  updateCounters();
  renderTasksSection();
}

// Render all studio tasks in the Dashboard table
function renderDashboardTable() {
  pipelineBody.innerHTML = "";

  for (let i = 0; i < tasksList.length; i++) {
    const task = tasksList[i];
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${task.name}</td>
      <td>${task.department}</td>
      <td>${task.assigned_to}</td>
      <td>${task.project}</td>
      <td>${task.status}</td>
      <td>${createProgressBarHTML(task.status, task.progress)}</td>
    `;

    pipelineBody.appendChild(row);
  }

  animateBarsInContainer(pipelineBody);
}

const filterButtons = document.querySelectorAll(".dept-filter-btn[data-dept]");

// Handle department filter button clicks
for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("active");
    }
    this.classList.add("active");

    selectedDepartment = this.getAttribute("data-dept");
    renderTasksSection();
  });
}

// Render filtered tasks with interactive status dropdowns
function renderTasksSection() {
  tasksSectionBody.innerHTML = "";

  const isOperator = currentUser && currentUser.role === "Operator";
  const operatorLabel = isOperator ? currentUser.name + " (" + currentUser.role + ")" : "";

  for (let i = 0; i < tasksList.length; i++) {
    const task = tasksList[i];

    const shouldShow = isOperator ? task.assigned_to === operatorLabel : selectedDepartment === "ALL" || task.department === selectedDepartment;

    if (shouldShow) {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${task.name}</td>
        <td>${task.department}</td>
        <td>${task.assigned_to}</td>
        <td>${task.project}</td>
        <td class="status-cell"></td>
        <td>${createProgressBarHTML(task.status, task.progress)}</td>
      `;

      const statusSelect = document.createElement("select");
      const options = ["Active", "In Progress", "Pending Review", "Approved"];

      for (let k = 0; k < options.length; k++) {
        const opt = document.createElement("option");
        opt.value = options[k];
        opt.textContent = options[k];
        if (options[k] === task.status) opt.selected = true;
        statusSelect.appendChild(opt);
      }

      statusSelect.addEventListener("change", function () {
        const oldDisplayPercent = task.status === "Active" ? 0 : task.progress;

        task.status = this.value;
        task.progress = calculateProgress(this.value);

        const newDisplayPercent = task.status === "Active" ? 0 : task.progress;

        const progressFill = row.querySelector(".progress-fill");
        const progressText = row.querySelector(".progress-text");

        progressFill.style.width = task.progress + "%";
        progressFill.className = "progress-fill " + getStatusColorClass(task.status);
        animateNumber(progressText, oldDisplayPercent, newDisplayPercent, 650);

        renderDashboardTable();
        updateCounters();
        addRecentActivity("Updated " + task.name + " to " + task.status);
        console.log("Updated " + task.name + " to " + task.status);
      });

      row.querySelector(".status-cell").appendChild(statusSelect);
      tasksSectionBody.appendChild(row);
    }
  }

  animateBarsInContainer(tasksSectionBody);
}

// Count tasks per status and update the 4 KPI cards
function updateCounters() {
  let activeCount = 0;
  let progressCount = 0;
  let reviewCount = 0;
  let approvedCount = 0;

  for (let i = 0; i < tasksList.length; i++) {
    if (tasksList[i].status === "Active") activeCount++;
    else if (tasksList[i].status === "In Progress") progressCount++;
    else if (tasksList[i].status === "Pending Review") reviewCount++;
    else if (tasksList[i].status === "Approved") approvedCount++;
  }

  document.getElementById("active-shots-count").textContent = activeCount;
  document.getElementById("active-progress-count").textContent = progressCount;
  document.getElementById("active-pending-review-count").textContent = reviewCount;
  document.getElementById("active-approved-count").textContent = approvedCount;
}

// Return avatar image HTML or initials circle fallback
function getAvatarHTML(user, sizeClass) {
  if (user.avatar) {
    return `<img src="${user.avatar}" alt="${user.name}" class="avatar-circle ${sizeClass}" />`;
  }
  const initials = (user.firstName[0] + user.lastName[0]).toUpperCase();
  return `<div class="avatar-circle ${sizeClass}">${initials}</div>`;
}

// Render all team member cards in the Team section
function renderTeamSection() {
  const teamGrid = document.getElementById("team-grid");
  teamGrid.innerHTML = "";

  for (let i = 0; i < usersList.length; i++) {
    const user = usersList[i];
    const card = document.createElement("article");
    card.className = "team-card";
    card.innerHTML = `
      ${getAvatarHTML(user, "avatar-md")}
      <div class="profile-info">
        <h3>${user.name}</h3>
        <span class="role-badge">${user.role}</span>
        <p>${user.email}</p>
        <p>${user.phone}</p>
      </div>
    `;

    teamGrid.appendChild(card);
  }
}

// Render the logged-in user's details in the Profile section
function renderProfileSection() {
  const profileContainer = document.getElementById("profile-content");
  if (!currentUser) {
    profileContainer.innerHTML = "";
    return;
  }

  profileContainer.innerHTML = `
    <div class="profile-card">
      ${getAvatarHTML(currentUser, "avatar-lg")}
      <div class="profile-info">
        <h3>${currentUser.name}</h3>
        <span class="role-badge">${currentUser.role}</span>
        <p><strong>Email:</strong> ${currentUser.email}</p>
        <p><strong>Phone:</strong> ${currentUser.phone}</p>
      </div>
    </div>
  `;
}

// Append a new log entry to the Recent Activity list
function addRecentActivity(message) {
  const li = document.createElement("li");
  li.textContent = message;
  activityList.appendChild(li);
}

// =========================================
// 6. INITIALIZATION
// =========================================
updateAuthUI();

// Fetch external team members from public API (JSONPlaceholder)
function loadExternalTeamMembers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(function (data) {
      const externalUsers = data.slice(0, 3);

      for (let i = 0; i < externalUsers.length; i++) {
        const apiUser = externalUsers[i];
        const nameParts = apiUser.name.split(" ");

        usersList.push({
          firstName: nameParts[0],
          lastName: nameParts[1] || "Artist",
          name: apiUser.name,
          phone: apiUser.phone,
          email: apiUser.email.toLowerCase(),
          password: "1234",
          role: "Operator",
          avatar: "",
        });
      }

      populateAssignedSelect();
      renderTeamSection();
      console.log("External team members loaded via Fetch API:", externalUsers.length);
    })
    .catch(function (error) {
      console.error("Fetch API error:", error);
    });
}

loadExternalTeamMembers();

