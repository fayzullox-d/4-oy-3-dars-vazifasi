/** @format */

import { useState } from "react";

const emptyForm = {
  name: "",
  role: "",
  age: "",
};

function AddUserModal({ isOpen, onClose, onAddUser }) {
  const [form, setForm] = useState(emptyForm);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const role = form.role.trim();
    const age = Number(form.age);

    if (!name || !role || !age) return;

    onAddUser({ name, role, age });
    setForm(emptyForm);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add User</h2>
          <button type="button" className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <label>
            Ism familiya
            <input
              type="text"
              required
              placeholder="Masalan: Javohir Yusupov"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>

          <label>
            Lavozim
            <input
              type="text"
              required
              placeholder="Masalan: Frontend Developer"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </label>

          <label>
            Yosh
            <input
              type="number"
              min="1"
              max="120"
              required
              placeholder="24"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
            />
          </label>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Bekor qilish
            </button>
            <button type="submit" className="btn btn-primary">
              Saqlash
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddUserModal;
