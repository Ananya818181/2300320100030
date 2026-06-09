import {
 Card,
 CardContent,
 Typography,
 Chip
} from "@mui/material";

function NotificationCard({
 notification
}) {

 const isRead =
 localStorage.getItem(notification.ID);

 return (
  <Card sx={{ mb: 2 }}>

   <CardContent>

    <Typography variant="h6">
      {notification.Message}
    </Typography>

    <Chip
      label={notification.Type}
      sx={{ mr:1 }}
    />

    <Chip
      color={
       isRead
       ? "success"
       : "error"
      }
      label={
       isRead
       ? "Read"
       : "Unread"
      }
    />

    <Typography sx={{ mt:1 }}>
      {notification.Timestamp}
    </Typography>

   </CardContent>

  </Card>
 );
}

export default NotificationCard;