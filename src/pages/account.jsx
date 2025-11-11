import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const [userData, setUserData] = useState({
    username: "",
    email: "",
  });

  const [originalEmail, setOriginalEmail] = useState("");

  const navigate = useNavigate();

  // get users from localStorage
  const getUsers = () => {
    const usersJson = localStorage.getItem("users");
    return usersJson ? JSON.parse(usersJson) : [];
  };

  useEffect(() => {
    const currentUserEmail = localStorage.getItem("currentUserEmail");

    if (!currentUserEmail) {
      navigate("/login");
    } else {
      const users = getUsers();
      const currentUserData = users.find(
        (user) => user.email === currentUserEmail
      );

      if (currentUserData) {
        setUserData({
          username: currentUserData.username,
          email: currentUserData.email,
        });
        setOriginalEmail(currentUserData.email);
      } else {
        alert("Error: Could not find user data.");
        localStorage.removeItem("currentUserEmail");
        navigate("/login");
      }
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = getUsers();

    // Check email is unique
    const emailTaken = users.some(
      (user) => user.email === userData.email && user.email !== originalEmail
    );

    if (emailTaken) {
      alert("This email is already taken by another account.");
      return;
    }

    // Find and update the user data
    const updatedUsers = users.map((user) => {
      if (user.email === originalEmail) {
        return { ...user, username: userData.username, email: userData.email };
      }
      return user;
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem("currentUserEmail", userData.email);

    setOriginalEmail(userData.email);

    alert("Profile updated successfully!");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-lg border border-gray-200">
        <div>
          <h2 className="mt-6 text-center text-2xl font-semibold text-gray-900">
            Your Account
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700"
              >
                Username
              </label>
              <div className="mt-1">
                <input
                  type="text"
                  name="username"
                  id="username"
                  required
                  className="block w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm"
                  value={userData.username}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <div className="mt-1">
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="block w-full rounded-md border-gray-300 px-3 py-2 shadow-sm focus:border-gray-500 focus:ring-gray-500 sm:text-sm"
                  value={userData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gray-900 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
