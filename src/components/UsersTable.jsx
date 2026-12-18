/** @format */

function UsersTable({ users, onDeleteClick }) {
  return (
    <div className="table-wrap">
      <table className="users-table">
        <thead>
          <tr>
            <th>#</th>
            <th>FOYDALANUVCHI</th>
            <th>LAVOZIM</th>
            <th>YOSH</th>
            <th className="actions-col">AMAL</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id}>
              <td className="muted">{index + 1}</td>
              <td className="user-name">{user.name}</td>
              <td>{user.role}</td>
              <td>{user.age} yosh</td>
              <td className="actions-col">
                <button
                  type="button"
                  className="btn btn-danger-ghost"
                  onClick={() => onDeleteClick(user)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan="5" className="empty-state">
                Foydalanuvchilar yo'q. "+ Add User" tugmasi bilan qo'shing.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UsersTable;
