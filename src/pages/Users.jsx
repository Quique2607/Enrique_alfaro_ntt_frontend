import React, { useState, useEffect } from "react";
import { getRandomUsers } from "../services/UserService.js";

export const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getRandomUsers().then((data) => {
      setUsers(data?.results || []);
    });
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Usuarios Random</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {users.map((user, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg p-4 flex flex-col items-center text-center"
          >
            <img
              src={user.picture.large}
              alt={`${user.name.first} ${user.name.last}`}
              className="w-24 h-24 rounded-full mb-3"
            />
            <h2 className="font-semibold text-lg">
              {user.name.first} {user.name.last}
            </h2>
            <p className="text-gray-500 text-sm">{user.gender}</p>
            <p className="text-gray-500 text-sm">{user.email}</p>
            <p className="text-gray-400 text-xs">
              {user.location.city}, {user.location.country}
            </p>
            <p className="text-gray-400 text-xs">
              {user.dob.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
