import { useEffect, useState } from "react";
import UserRegistrationForm from "./components/UserRegistrationForm";
function App() {
  // User Object
  const [users, setUser] = useState([]);

  console.log(users);

  const thStyle = {
    padding: "10px",
    border: "1px solid #ddd",
    fontWeight: "bold",
  };

  const handleDelete = (id) => {
    setUser((prevUsers) =>
      prevUsers.map((user) =>
        user.id == id ? { ...user, isActive: false } : user,
      ),
    );
  };

  const tdStyle = {
    padding: "10px",
    border: "1px solid #ddd",
  };

  useEffect(() => {}, [users, setUser]);

  return (
    <>
      <h2>User Dashboard</h2>
      <br />
      <UserRegistrationForm users={users} setUser={setUser} />
      <hr />

      <h2>All List users</h2>
      {users && users.length > 0 ? (
        <>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f4f4f4" }}>
                <th style={thStyle}>Name</th>
                <th style={thStyle}>UID</th>
                <th style={thStyle}>Email</th>
                <th style={thStyle}>Mobile</th>
                <th style={thStyle}>Active</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user) => {
                if (user?.isActive) {
                  return (
                    <>
                      <tr key={user.id} style={{ textAlign: "center" }}>
                        <td style={tdStyle}>{user.name}</td>
                        <td style={tdStyle}>{user.uid}</td>
                        <td style={tdStyle}>{user.email}</td>
                        <td style={tdStyle}>{user.mobile}</td>
                        <td style={tdStyle}>
                          <span
                            style={{
                              color: user.isActive ? "green" : "red",
                              fontWeight: "bold",
                            }}
                          >
                            {user.isActive ? "Yes" : "No"}
                          </span>
                        </td>
                        <td>
                          <button onClick={() => handleDelete(user.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    </>
                  );
                }
              })}
            </tbody>
          </table>
        </>
      ) : (
        <span>Not user avaible</span>
      )}
    </>
  );
}

export default App;
