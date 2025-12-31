// Dummy Data
const data = {
    tasks: ["Refine UI Mockups", "Write API Docs", "Update Progress Report"],
    classes: ["Intro to AI", "Design Thinking 101"]
};

function showSection(section) {
    const content = document.getElementById('content');
    
    if (section === 'dashboard') {
        content.innerHTML = `<h1>Dashboard</h1><div class="card">Overall Progress: 65%</div>`;
    } 
    else if (section === 'tasks') {
        let taskList = data.tasks.map(t => `<li>${t} <button>done</button></li>`).join('');
        content.innerHTML = `<h1>My Tasks</h1><div class="card"><ul>${taskList}</ul></div>`;
    } 
    else if (section === 'classes') {
        let classList = data.classes.map(c => `<div class="card">📺 ${c} <br> <small>Click to Watch</small></div>`).join('');
        content.innerHTML = `<h1>Master Classes</h1>${classList}`;
    }
    else if (section === 'community') {
        content.innerHTML = `<h1>Community</h1><div class="card"><p><b>User1:</b> Hello everyone!</p></div>`;
    }
}

