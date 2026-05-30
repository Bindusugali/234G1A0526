const { PRIORITY } = require("./constants");

function calculateScore(notification) {
    const categoryScore = PRIORITY[notification.category] || 1;

    const currentTime = new Date().getTime();
    const notificationTime = new Date(notification.timestamp).getTime();

    const ageInHours =
        (currentTime - notificationTime) / (1000 * 60 * 60);

    const recencyScore = Math.max(0, 24 - ageInHours);

    return categoryScore * 10 + recencyScore;
}

function rankNotifications(notifications) {
    return notifications.sort(
        (a, b) => calculateScore(b) - calculateScore(a)
    );
}

module.exports = { rankNotifications };