/** @format */

import { useEffect, useState } from "react";
import "./App.css";
import { initialUsers, STORAGE_KEY } from "./data/users";
import UsersTable from "./components/UsersTable";
import AddUserModal from "./components/AddUserModal";
import DeleteUserModal from "./components/DeleteUserModal";

function loadUsers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return initialUsers;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialUsers;
  } catch {
    return initialUsers;
  }
}

function App() {
  const [users, setUsers] = useState(loadUsers);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch {
      // storage quota / private mode fallback
    }
  }, [users]);

  const handleAddUser = ({ name, role, age }) => {
    const nextId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;

    setUsers((prev) => [...prev, { id: nextId, name, role, age }]);
  };

  const handleConfirmDelete = () => {
    if (!userToDelete) return;
    setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
    setUserToDelete(null);
  };

  return (
    <div className="page">
      <div className="container">
        <div className="header">
          <h1>Foydalanuvchilar ro'yxati</h1>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsAddOpen(true)}
          >
            + Add User
          </button>
        </div>

        <UsersTable
          users={users}
          onDeleteClick={(user) => setUserToDelete(user)}
        />
      </div>

      <AddUserModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddUser={handleAddUser}
      />

      <DeleteUserModal
        user={userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

export default App;
