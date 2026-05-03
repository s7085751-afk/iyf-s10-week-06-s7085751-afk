getUserData(1)
    .then(user => { console.log(user); return getUserPosts(user.id); })
    .then(posts => { console.log(posts); return getPostComments(posts[0].id); })
    .then(comments => console.log(comments))
    .catch(error => console.error(error));
  Promise.all([getUserData(1), getUserData(2), getUserData(3)])
    .then(results => console.log(results));  // All 3 users
 Promise.race([fastPromise, slowPromise])
    .then(winner => console.log(winner)); 
  async function fetchThreeUsers() {
    const [u1, u2, u3] = await Promise.all([
        getUserData(1), getUserData(2), getUserData(3)
    ]);
    return [u1, u2, u3];
}      