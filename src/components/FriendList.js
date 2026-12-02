import { useState } from "react";
import friendsData from "../datas/friends";
import FriendItem from "./FriendItem";

function FriendList() {
  const [friends, setFriends] = useState(friendsData);
 const setFollow = (id) => {setFriends((list) =>
      list.map((f) => (f.id === id ? { ...f, isFollowing: !f.isFollowing } : f))
    );
  };
  return (
<>
      <h3>
       My Friends
      </h3>
      <p>Total Friends: {friends.length}</p>
      <ul>
        {friends.map((friend) => (
          <FriendItem
            friend={friend}
            hamthaydoi={setFollow}
          />
        ))}
      </ul>
   </>
  );
}

export default FriendList;
