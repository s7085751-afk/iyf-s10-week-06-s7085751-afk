// Search
searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    filteredUsers = allUsers.filter(user =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
    );
    displayUsers(filteredUsers);
});

// Sort
function sortUsers(order) {
    filteredUsers.sort((a, b) => {
        return order === 'asc' 
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name);
    });
}

// Filter by city
function filterByCity(city) {
    filteredUsers = city 
        ? allUsers.filter(user => user.address.city === city)
        : [...allUsers];
}