/** @format */

function DeleteUserModal({ user, onClose, onConfirm }) {
  if (!user) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Delete User</h2>
          <button type="button" className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <p className="modal-text">
          <strong>{user.name}</strong> ni ro'yxatdan o'chirishni xohlaysizmi?
        </p>

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Bekor qilish
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Ha, o'chirish
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteUserModal;
