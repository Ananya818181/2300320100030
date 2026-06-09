import NotificationCard
from "./NotificationCard";

function PriorityNotifications({
 notifications
}) {

 const weights = {
   Placement:3,
   Result:2,
   Event:1
 };

 const top10 =
 [...notifications]
 .sort((a,b)=>{

   if(
    weights[b.Type]
    !==
    weights[a.Type]
   ){
     return (
      weights[b.Type]
      -
      weights[a.Type]
     );
   }

   return (
     new Date(b.Timestamp)
     -
     new Date(a.Timestamp)
   );
 })
 .slice(0,10);

 return (
  <>
   {top10.map(item=>(
    <NotificationCard
      key={item.ID}
      notification={item}
    />
   ))}
  </>
 );
}

export default PriorityNotifications;