const express = require("express");
const tracker = require("./middleware/tracker");
const { rankNotifications } = require("./utils/rankingEngine");

const app = express();

app.use(express.json());
app.use(tracker);

let notifications = [];

app.post("/notifications", (req, res) => {

    const notification = {
        id: notifications.length + 1,
        ...req.body,
        timestamp: new Date()
    };

    notifications.push(notification);

    res.status(201).json({
        message: "Notification Added",
        notification
    });
});

app.get("/notifications", (req, res) => {

    const ranked = rankNotifications(notifications);

    res.json(ranked);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});