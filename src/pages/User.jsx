import { useEffect, useState } from "react";

const User = () => {
  const [employees, setEmployees] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  if (!employees) {
    return <p className="text-center mt-10 text-white bg-gray-900">Loading ...</p>;
  }

  return (
    <div className="bg-gray-900 py-10">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10 text-white p-4">
          Employee List
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {employees.map((emp) => (
            <div
              key={emp.id}
              className="bg-gray-800 shadow-md rounded-2xl p-6 hover:shadow-xl transition"
            >
              <h3 className="font-semibold text-white text-lg">{emp.name}</h3>
              <p className="text-sm text-gray-400">@{emp.username}</p>

              <div className="mt-3 text-sm text-gray-400 space-y-1">
                <p><span className="font-medium">Email:</span> {emp.email}</p>
                <p><span className="font-medium">Phone:</span> {emp.phone}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default User;
