const axios = require("axios");

async function getNotifications() {
  try {

    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbmFueWEuMjNiMDEwMTEzOEBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTkwODgyLCJpYXQiOjE3ODA5ODk5ODIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI3N2ZhNzE4Yi1iMWNjLTRmYTMtOGQxZS05NjdlMmFlNTY1OTIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbmFueWEgc2luZ2giLCJzdWIiOiIzNDgwMjI4OC0zYWY5LTRkMzgtODNlZi1hZGNiNjUzODY4NmIifSwiZW1haWwiOiJhbmFueWEuMjNiMDEwMTEzOEBhYmVzLmFjLmluIiwibmFtZSI6ImFuYW55YSBzaW5naCIsInJvbGxObyI6IjIzMDAzMjAxMDAwMzAiLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiIzNDgwMjI4OC0zYWY5LTRkMzgtODNlZi1hZGNiNjUzODY4NmIiLCJjbGllbnRTZWNyZXQiOiJ4eWVOeHpjQkJhUHFSd0dyIn0.8nRSHyG2hZ6Ms3sqi0umeJ1JlIxq9vFxE8n9jObzucM"
        }
      }
    );

    const notifications = response.data.notifications;

    const weights = {
      Placement: 3,
      Result: 2,
      Event: 1
    };

    notifications.sort((a, b) => {

      if (weights[b.Type] !== weights[a.Type]) {
        return weights[b.Type] - weights[a.Type];
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);

    });

    const top10 = notifications.slice(0, 10);

    console.log("Top 10 Notifications:\n");

    top10.forEach((item, index) => {
      console.log(
        `${index + 1}. ${item.Type} - ${item.Message}`
      );
    });

  } catch (error) {
    console.log(error.message);
  }
}

getNotifications();