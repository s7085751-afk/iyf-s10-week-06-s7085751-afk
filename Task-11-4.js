// Before (Promises):
function getDataWithPromises() {
    return getUserData(1)
        .then(user => getUserPosts(user.id))
        .then(posts => getPostComments(posts[0].id));
}

// After (Async/Await):
async function getDataWithAsync() {
    const user = await getUserData(1);
    const posts = await getUserPosts(user.id);
    const comments = await getPostComments(posts[0].id);
    return comments;
}
async function fetchUserData(userId) {
    try {
        const user = await getUserData(userId);
        const posts = await getUserPosts(user.id);
        return { user, posts };
    } catch (error) {
        console.error("Failed:", error);
        throw error;
    }
}
async function getAllUsersParallel() {
    // Fast way (1 second total):
    const [u1, u2, u3] = await Promise.all([
        getUserData(1), getUserData(2), getUserData(3)
    ]);
    return [u1, u2, u3];
}
async function getCompleteUserData(userId) {
    const user = await getUserData(userId);
    const posts = await getUserPosts(user.id);
    const comments = await getPostComments(posts[0].id);
    return { user, posts, comments };
}