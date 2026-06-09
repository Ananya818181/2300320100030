import {
 Container,
 Typography,
 Select,
 MenuItem
}
from "@mui/material";

import axios from "axios";

import {
 useState,
 useEffect
}
from "react";

import NotificationCard
from "./components/NotificationCard";

import PriorityNotifications
from "./components/PriorityNotifications";

function App(){

 const [notifications,
 setNotifications]
 =
 useState([]);

 const [filter,
 setFilter]
 =
 useState("");

 const TOKEN =
 "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbmFueWEuMjNiMDEwMTEzOEBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTkwODgyLCJpYXQiOjE3ODA5ODk5ODIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI3N2ZhNzE4Yi1iMWNjLTRmYTMtOGQxZS05NjdlMmFlNTY1OTIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbmFueWEgc2luZ2giLCJzdWIiOiIzNDgwMjI4OC0zYWY5LTRkMzgtODNlZi1hZGNiNjUzODY4NmIifSwiZW1haWwiOiJhbmFueWEuMjNiMDEwMTEzOEBhYmVzLmFjLmluIiwibmFtZSI6ImFuYW55YSBzaW5naCIsInJvbGxObyI6IjIzMDAzMjAxMDAwMzAiLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiIzNDgwMjI4OC0zYWY5LTRkMzgtODNlZi1hZGNiNjUzODY4NmIiLCJjbGllbnRTZWNyZXQiOiJ4eWVOeHpjQkJhUHFSd0dyIn0.8nRSHyG2hZ6Ms3sqi0umeJ1JlIxq9vFxE8n9jObzucM";

 useEffect(()=>{
   fetchNotifications();
 },[filter]);

 async function
 fetchNotifications(){

  try{

   const response =
   await axios.get(
    "http://4.224.186.213/evaluation-service/notifications",
    {
      params:{
       notification_type:
       filter
      },
      headers:{
       Authorization:
       `Bearer ${TOKEN}`
      }
    }
   );

   setNotifications(
    response.data.notifications
   );

  }
  catch(error){
   console.log(error);
  }
 }

 return(

  <Container>

   <Typography
    variant="h3"
    sx={{mt:2}}
   >
    Campus Notifications
   </Typography>

   <Typography
    variant="h5"
    sx={{mt:3}}
   >
    Priority Notifications
   </Typography>

   <PriorityNotifications
    notifications={
     notifications
    }
   />

   <Typography
    variant="h5"
    sx={{mt:4}}
   >
    All Notifications
   </Typography>

   <Select
    value={filter}
    onChange={(e)=>
      setFilter(
       e.target.value
      )
    }
   >

    <MenuItem value="">
      All
    </MenuItem>

    <MenuItem value="Event">
      Event
    </MenuItem>

    <MenuItem value="Result">
      Result
    </MenuItem>

    <MenuItem value="Placement">
      Placement
    </MenuItem>

   </Select>

   {notifications.map(
    item=>(
      <NotificationCard
       key={item.ID}
       notification={item}
      />
    )
   )}

  </Container>
 );
}

export default App;