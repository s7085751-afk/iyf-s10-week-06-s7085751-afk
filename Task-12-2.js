async function loadUsers() {
    showLoading();
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();
        displayUsers(users);
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

function displayUsers(users) {
    container.innerHTML = users.map(user => `
        <div class="user-card">
            <h2>${user.name}</h2>
            <p>📧 ${user.email}</p>
        </div>
    `).join("");
}