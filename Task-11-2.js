const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        success ? resolve("✅ It worked!") : reject("❌ Error");
    }, 1000);
});
function getUserData(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            userId > 0 ? resolve({ id: userId, name: "John" }) 
                       : reject("❌ Invalid user ID");
        }, 1000);
    });
}
// Same for getUserPosts() and getPostComments()