function ProfileCard({ name, age, course }) {
  return (
    <div className="profile-card flex bg-blue-500 text-white p-8 text-3xl">
      <h2 className="text-2xl font-bold">{name}</h2>
      <p className="text-lg">Age: {age}</p>
      <p className="text-lg">Course: {course}</p>
    </div>
  );
}

export default ProfileCard;