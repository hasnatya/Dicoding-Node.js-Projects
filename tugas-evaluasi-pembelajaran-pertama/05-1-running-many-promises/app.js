const { getUserInfo, getUserOrders, getUserCartItems } = require('./utils');

function getUserData(userId) {
  return Promise.all([
    getUserInfo(userId),
    getUserOrders(userId),
    getUserCartItems(userId),
  ])
    .then(([userInfo, userOrders, userCartItems]) => ({
      userInfo,
      userOrders,
      userCartItems,
    }))
    .catch(() => null);
}

function main() {
  getUserData(1).then(console.log);
  getUserData(-1).then(console.log); // seharusnya mencetak "null"
}

main();
