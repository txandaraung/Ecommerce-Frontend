import axios from 'axios';
import { useEffect, useState } from 'react';
import { FaSearch, FaBan, FaEdit } from 'react-icons/fa';
import ConfirmSubmit from '../../Utils/ConfirmSubmit';
import EditUserPopup from './EditUserPopup';
import { showToastError, showToastSuccess } from '../../Utils/alert';

interface Users {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
  profilePictureUrl?: string;
  phoneNumber: string;
}

const AdminUsersPage = () => {
  const [users, setUsers] = useState<Users[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const [editUserId, setEditUserId] = useState<number | null>(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const token = localStorage.getItem('token');
        const result = await axios.get('http://localhost:9090/api/v1/users', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(result.data);
      } catch (error: any) {
        console.error(error);
      }
    };
    fetchAll();
  }, []);

  const onDelete = async () => {
    if (confirmDelete === null) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:9090/api/v1/users/${confirmDelete}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      setUsers(users.filter((u) => u.id !== confirmDelete));
      showToastSuccess("User Deleted Successfully")
      setConfirmDelete(null);
    } catch (error:any) {
      showToastError(error)
      console.error(error);
    }
  };

  const onUpdate = (user: Users) => {
    setEditUserId(user.id);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">All Users</h2>
        <div className="flex items-center border border-gray-300 rounded-md px-3 py-1 bg-white">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            className="outline-none ml-2 text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full table-auto bg-white shadow rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-left text-sm text-gray-600">
            <tr>
              <th className="p-4">Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Date Joined</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t text-sm hover:bg-gray-50">
                <td className="p-4">{user.firstName} {user.lastName}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.createdAt}</td>
                <td className="p-4 capitalize">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'restricted'
                        ? 'bg-red-100 text-red-600'
                        : 'bg-green-100 text-green-600'
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
                <td className="p-4 flex gap-2 justify-center">
                  <button
                    className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1 rounded"
                    onClick={() => onUpdate(user)}
                  >
                    <FaEdit className="inline mr-1" /> Edit
                  </button>

                  <button
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded"
                    onClick={() => setConfirmDelete(user.id)}
                  >
                    <FaBan className="inline mr-1" /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirmDelete !== null && (
        <ConfirmSubmit
          closeModal={() => setConfirmDelete(null)}
          submit={onDelete}
        />
      )}

      {editUserId !== null && (
        <EditUserPopup
          user={users.find((u) => u.id === editUserId)!}
          onClose={() => setEditUserId(null)}
          onSave={(updatedUser) => {
            setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
            setEditUserId(null);
          }}
        />
      )}
    </div>
  );
};

export default AdminUsersPage;
