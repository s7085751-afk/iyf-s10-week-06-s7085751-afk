fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => console.log(data));
 async function getUser(id) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
}
// 1. Single user
const user = await getUser(1);

// 2. All users
const users = await fetch("https://jsonplaceholder.typicode.com/users").then(r => r.json());

// 3. User's posts
const posts = await fetch("https://jsonplaceholder.typicode.com/users/1/posts").then(r => r.json()); 
  