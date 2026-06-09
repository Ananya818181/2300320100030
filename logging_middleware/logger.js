const axios = require("axios");

async function Log(
  stack,
  level,
  packageName,
  message
) {
  try {
    const response = await axios.post(
      "http://4.224.186.213/evaluation-service/logs",
      {
        stack,
        level,
        package: packageName,
        message
      },
      {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbmFueWEuMjNiMDEwMTEzOEBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTg3Njk5LCJpYXQiOjE3ODA5ODY3OTksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1YzE1YjMwYy0xYmFhLTQ1MmItYWE2Yy0yZjMxNDFmODhiNDciLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbmFueWEgc2luZ2giLCJzdWIiOiIzNDgwMjI4OC0zYWY5LTRkMzgtODNlZi1hZGNiNjUzODY4NmIifSwiZW1haWwiOiJhbmFueWEuMjNiMDEwMTEzOEBhYmVzLmFjLmluIiwibmFtZSI6ImFuYW55YSBzaW5naCIsInJvbGxObyI6IjIzMDAzMjAxMDAwMzAiLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiIzNDgwMjI4OC0zYWY5LTRkMzgtODNlZi1hZGNiNjUzODY4NmIiLCJjbGllbnRTZWNyZXQiOiJ4eWVOeHpjQkJhUHFSd0dyIn0.wX9TwE7qy_AYSyjnruBEDs0NEzA9QOuAO6zSoTlFrYo"
        }
      }
    );

    console.log(response.data);

  } catch (error) {
    console.log(error.message);
  }
}

module.exports = Log;