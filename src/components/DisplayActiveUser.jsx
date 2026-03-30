import React from "react";

const DisplayActiveUser = ({ activeUsers, handleDelete }) => {
  const tdStyle = {
    padding: "10px",
    border: "1px solid #ddd",
  };
  return (
    <div>
      {activeUsers?.map((user) => {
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
                <button onClick={() => handleDelete(user.id)}>Delete</button>
              </td>
            </tr>
          </>
        );
      })}
    </div>
  );
};

export default DisplayActiveUser;
