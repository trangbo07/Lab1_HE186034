import studentProfile from "../datas/student";

function StudentsProfile() {
  const { avatar, fullName, studentId, className, subject, hobbies, isOnline } =
    studentProfile;
  return (
    <div className="profile">
     <div className="profile-item" > <img className="avatar" src={avatar} alt={fullName} />
       <span className="status">
          {isOnline ? "Online" : "Offline"}
        </span>
      <div className="profile-info">
        <h2>{fullName}</h2>
    <p>Student Profile Card</p>
       
        <p>
          <strong>Student ID:</strong> {studentId}
        </p>
       
      </div></div>
      <div className="profile-info2">
         <p>
          Information
        </p>
        <p>{fullName}( {studentId} ) - class {className} subject {subject}</p>
        <p>
          <strong>Subject:</strong> {subject}
        </p>
        <p>
          <strong>Hobbies:</strong>
        </p>
        <ul className="sothich">
          {hobbies.map((hobby) => (
            <li key={hobby}>{hobby}</li>
          ))}
        </ul>
         <p>
          <strong>Current Student Status</strong>
         
        </p>
        <p> {isOnline ? "Online - Student is available now" : "Offline - Student is not available now"}</p>
        <button className="button-thaydoi">{isOnline ? "Switch to OffLine" : "Switch to Online"}</button>
      </div>
    </div>
  );
}

export default StudentsProfile;
