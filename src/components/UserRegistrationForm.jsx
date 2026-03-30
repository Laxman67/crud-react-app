import { useEffect, useState } from "react";

const UserRegistrationForm = ({ users, setUser }) => {
  const [newUser, setNewUser] = useState({
    id: "",
    name: "",
    uid: "",
    mobile: "",
    email: "",
    isActive: "",
    createdAt: "",
    createdBy: "",
    modifiedData: "",
    modifiedBy: "",
  });
  useEffect(() => {}, [users, setUser, setNewUser]);

  const handleUserRegistarion = (e) => {
    e.preventDefault();
    setUser((users) => [
      ...users,
      {
        ...newUser,
        id: Date.now(),
        isActive: true,
        createdAt: new Date().toLocaleDateString(),
      },
    ]);
    setNewUser({
      id: "",
      name: "",
      uid: "",
      mobile: "",
      email: "",
      isActive: "",
      createdAt: "",
      createdBy: "",
      modifiedData: "",
      modifiedBy: "",
    });
  };

  const handleonChange = (e) => {
    setNewUser((user) => ({ ...user, [e.target.name]: e.target.value }));
  };

  return (
    <form onSubmit={handleUserRegistarion}>
      <fieldset>
        <legend>Basic Info</legend>
        <br />
        <label htmlFor="name">Name:</label>
        <input
          required
          value={newUser.name}
          type="text"
          placeholder="Enter you name"
          id="name"
          name="name"
          onChange={(e) => handleonChange(e)}
        />
        <br />
        <label htmlFor="uid">UID (Adhaar):</label>
        <input
          required
          value={newUser.uid}
          type="text"
          placeholder="Enter your UID"
          id="uid"
          minLength={5}
          maxLength={12}
          name="uid"
          onChange={(e) => handleonChange(e)}
        />
        <br />
        <label htmlFor="mobile">Mobile:</label>
        <input
          required
          value={newUser.mobile}
          type="text"
          placeholder="Mobile Number"
          id="mobile"
          minLength={10}
          maxLength={10}
          name="mobile"
          onChange={(e) => handleonChange(e)}
        />
        <br />
        <label htmlFor="email">email:</label>
        <input
          required
          value={newUser.email}
          type="email"
          placeholder="Enter you email"
          id="email"
          name="email"
          onChange={(e) => handleonChange(e)}
        />
        <br />
        <button type="submite">Submit</button>
      </fieldset>
    </form>
  );
};

export default UserRegistrationForm;
