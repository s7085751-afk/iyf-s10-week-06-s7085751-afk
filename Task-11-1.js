// Answer: A, C, E, B, D
// (Synchronous first, then async)
function loadUser(userId, callback) {
    setTimeout(() => {
        const user = { id: userId, name: "John Doe", email: "john@example.com" };
        callback(user);
    }, 1500);
}
