import { useEffect, useState } from "react";
import API from "../services/api";

function Sidebar({ onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem("userInfo"));
       

        if (!userInfo) {
          setError("User not logged in");
          setLoading(false);
          return;
        }

        const { data } = await API.get("/users", {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        });

        setUsers(data);

        // ✅ Auto select first user
        if (data.length > 0) {
          setActiveUser(data[0]);
          onSelectUser(data[0]);
        }

      } catch (err) {
        console.error(err);
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [onSelectUser]);

  const handleClick = (user) => {
    setActiveUser(user);
    onSelectUser(user);
  };
console.log("Users:", users);
  return (
    <div className="sidebar">

      {/* Header */}
      <div className="p-4 border-b font-bold text-lg bg-gray-100">
        Chats
      </div>

      {/* Loading */}
      {loading && (
        <div className="p-4 text-gray-500">Loading users...</div>
      )}

      {/* Error */}
      {error && (
        <div className="p-4 text-red-500">{error}</div>
      )}

      {/* No Users */}
      {!loading && users.length === 0 && (
        <div className="p-4 text-gray-500">
          No users available
        </div>
      )}

      {/* Users List */}
      <div className="flex-1 overflow-y-auto">

      {users.map((u, i) => (
  <div
    key={u._id} // ✅ FIXED
    className={`user ${activeUser?._id === u._id ? "active" : ""}`}
    onClick={() => handleClick(u)}
  >
    <img src={`https://i.pravatar.cc/40?img=${i}`} alt="" />
    <span>{u.name}</span>
  </div>
))}

      </div>

    </div>
  );
}

export default Sidebar;

