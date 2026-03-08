import React from "react";

const Header = ({ data, handleLogout }) => {
  const username = data?.username || "User"; 

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between text-white gap-4 sm:gap-0 bg-gray-900 p-4 rounded-2xl shadow-md">
      {/* Greeting */}
      <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
        Hello <br />
        <span className="text-4xl sm:text-5xl font-extrabold text-emerald-500">
          {username} 👋
        </span>
      </h1>

      {/* Logout Button */}
      <button
        onClick={handleLogout} // use the function passed from App
        className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;