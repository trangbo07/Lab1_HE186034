function FriendItem({ friend, hamthaydoi }) {
  const { id, name, age, address, isFollowing } = friend;
  return (
    <li className="friend-item">
      
        <b>{name} - </b>
        <b>
             {age} - {address}
        </b>
     
      <button
        className={isFollowing ? "btn following" : "btn"}
        onClick={() => hamthaydoi(id)}
      >
        {isFollowing ? "unfollow" : "Follow"}
      </button>
    </li>
  );
}

export default FriendItem;
