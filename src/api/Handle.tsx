import { useEffect, useState } from "react";

type ApiResponse = {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  image: string;
};

const Handle = () => {
  const [userData, setUserData] = useState<ApiResponse[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [err, setErr] = useState<string | null>(null);

  async function fetchUsers() {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/users?limit=8");
      const data = await res.json();
      setUserData(data.users);
    } catch (error) {
      setErr((error as Error).message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h1>User Details</h1>

      {loading && <div className="loader"></div>}

      {err && <p className="error">{err}</p>}

      <div className="grid">
        {userData.map((user) => (
          <div className="user-card" key={user.id}>
            <img src={user.image} alt={user.firstName} />

            <h3>
              {user.firstName} {user.lastName}
            </h3>

            <p className="username">@{user.username}</p>

            <p>{user.email}</p>
            <p>{user.phone}</p>

            <span className="badge">{user.gender}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Handle;
