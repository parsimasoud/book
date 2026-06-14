

"use client";

import React, { useState, useEffect } from "react";

// ---- این توابع فقط برای مثال هستند ----
// لطفاً در پروژه واقعی از userProgressManager.js ایمپورت کن
const getUsers = () => {
  const data = localStorage.getItem("userProgressData");
  return data ? JSON.parse(data).users : [];
};
const addUser = (name) => {
  const data = localStorage.getItem("userProgressData") || '{"users": []}';
  const parsed = JSON.parse(data);
  const newUser = {
    id: Date.now().toString(),
    name,
    progress: {
      lastBookId: null,
      lastChapterId: null,
      lastPageNumber: 0,
      completedBooks: [],
    },
  };
  parsed.users.push(newUser);
  localStorage.setItem("userProgressData", JSON.stringify(parsed));
  return newUser;
};
const deleteUser = (id) => {
  const data = JSON.parse(localStorage.getItem("userProgressData"));
  data.users = data.users.filter((u) => u.id !== id);
  localStorage.setItem("userProgressData", JSON.stringify(data));
};

// ---- Context ساختگی ----
const ActiveUserContext = React.createContext({
  currentUser: null,
  setCurrentUser: () => {},
});
const useActiveUser = () => React.useContext(ActiveUserContext);

// -----------------------------------------

export default function Sidebar() {
  const [users, setUsers] = useState([]);
  const [newUserOpen, setNewUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState("");

  const { currentUser, setCurrentUser } = useActiveUser();

  useEffect(() => {
    setUsers(getUsers());
  }, []);

  const handleAdd = () => {
    if (!newUserName.trim()) return;

    const user = addUser(newUserName);
    setUsers([...users, user]);
    setNewUserName("");
    setNewUserOpen(false);

    if (!currentUser) setCurrentUser(user);
  };

  const handleDelete = (user) => {
    if (!confirm(`حذف ${user.name}؟`)) return;

    deleteUser(user.id);
    setUsers(users.filter((u) => u.id !== user.id));

    if (currentUser?.id === user.id) setCurrentUser(null);
  };

  return (
    <div className="sidebar w-64 min-h-screen bg-green-950 border-l border-gray-300 p-4 flex flex-col gap-4 overflow-y-auto">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-black">Book Mark</h3>
        <button
          onClick={() => setNewUserOpen(true)}
          className="bg-black text-white text-sm px-3 py-1 rounded-md hover:bg-blue-700"
        >
          + ADD
        </button>
      </div>

      {/* New User Input */}
      {newUserOpen && (
        <div className=" gap-2">
          <input
            className="flex-1 px-3 py-2 border border-gray-300 bg-black rounded-md focus:outline-none focus:ring focus:ring-blue-300"
            placeholder="نام کاربر جدید"
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
          />
          <button
            onClick={handleAdd}
            className="bg-green-600 text-white px-3 py-2 rounded-md hover:bg-green-700"
          >
            ذخیره
          </button>
        </div>
      )}

      {/* User List */}
      <ul className="flex flex-col gap-2">
        {users.length === 0 && (
          <p className="text-gray-500 text-sm">هنوز کاربری اضافه نشده است.</p>
        )}

        {users.map((user) => (
          <li
            key={user.id}
            onClick={() => setCurrentUser(user)}
            className={`flex justify-between items-center p-3 rounded-md cursor-pointer border transition
              ${
                currentUser?.id === user.id
                  ? "bg-blue-100 border-blue-500"
                  : "bg-green-300 border-gray-300 hover:bg-gray-50"
              }`}
          >
            <span className="text-gray-800">{user.name}</span>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(user);
              }}
              className="text-white text-xs bg-gray-600 hover:bg-red-700 px-2 py-1 rounded"
            >
              DELET
            </button>
          </li>
        ))}
      </ul>

      {/* Progress Box */}
      {currentUser && (
        <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
          <h4 className="font-bold text-gray-700 mb-2">
            پیشرفت {currentUser.name}
          </h4>

          <p className="text-sm text-gray-600">
            آخرین کتاب: {currentUser.progress.lastBookId || "—"}
          </p>
          <p className="text-sm text-gray-600">
            فصل: {currentUser.progress.lastChapterId || 0}
          </p>
          <p className="text-sm text-gray-600">
            صفحه: {currentUser.progress.lastPageNumber || 0}
          </p>
          <p className="text-sm text-gray-600">
            کتاب‌های کامل‌شده: {currentUser.progress.completedBooks.length}
          </p>
        </div>
      )}
    </div>
  );
}
