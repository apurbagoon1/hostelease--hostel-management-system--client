import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useQuery } from "@tanstack/react-query";
import Loading from "../shared/Loading";

const fetchUsers = async (searchTerm) => {
  const res = await axios.get(`http://localhost:5000/users?search=${searchTerm}`);
  return res.data;
};

const ManageUsers = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: users = [], isLoading, refetch } = useQuery({
    queryKey: ['users', searchTerm],
    queryFn: () => fetchUsers(searchTerm),
    keepPreviousData: true,
  });

  const makeAdmin = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This user will be promoted to admin!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#6D28D9",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, promote!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.patch(`http://localhost:5000/users/admin/${id}`)
          .then(() => {
            Swal.fire({
              icon: 'success',
              title: 'Success!',
              text: 'User has been promoted to admin.',
              timer: 2000,
              showConfirmButton: false
            });
            refetch(); // re-fetch after update
          })
          .catch(() => {
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Failed to promote user.'
            });
          });
      }
    });
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case "Bronze": return "bg-amber-600 text-white";
      case "Silver": return "bg-gray-400 text-black";
      case "Gold": return "bg-yellow-400 text-black";
      case "Platinum": return "bg-teal-400 text-black";
      default: return "bg-gray-600 text-white";
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-200">Manage Users</h2>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="w-full px-4 py-3 rounded-md bg-gray-800 border border-gray-600 focus:outline-none focus:border-[#e4c590] text-gray-200 placeholder-gray-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {isLoading ? (
        <Loading></Loading>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <table className="w-full bg-gray-800 rounded overflow-hidden shadow-lg">
              <thead>
                <tr className="bg-gray-700 text-left text-gray-300 uppercase text-sm tracking-wider">
                  <th className="px-6 py-3">User</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Badge</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id} className="hover:bg-gray-700 transition">
                    <td className="flex items-center gap-3 px-6 py-4">
                      <img src={user.photoURL} alt="profile"
                        className="w-10 h-10 rounded-full object-cover border-2 border-[#e4c590]" />
                      <span className="font-semibold text-gray-200">{user.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-300">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                        ${user.role === 'admin' ? 'bg-[#e4c590] text-black' : 'bg-gray-600 text-white'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(user.badge)}`}>
                        {user.badge}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {user.role !== 'admin' && (
                        <button
                          onClick={() => makeAdmin(user._id)}
                          className="bg-[#e4c590] hover:scale-[1.03] text-black px-4 py-2 rounded font-semibold text-sm transition cursor-pointer">
                          Make Admin
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-4 md:hidden">
            {users.map(user => (
              <div key={user._id} className="bg-gray-800 rounded-md p-4 shadow-lg">
                <div className="flex items-center gap-4 mb-3">
                  <img src={user.photoURL} alt="profile"
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#e4c590]" />
                  <div>
                    <p className="text-gray-200 font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold 
                    ${user.role === 'admin' ? 'bg-[#e4c590] text-black' : 'bg-gray-600 text-white'}`}>
                    {user.role}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(user.badge)}`}>
                    {user.badge}
                  </span>
                </div>
                {user.role !== 'admin' && (
                  <button
                    onClick={() => makeAdmin(user._id)}
                    className="w-full bg-[#e4c590] px-4 py-2 rounded text-black font-semibold text-sm transition cursor-pointer">
                    Make Admin
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ManageUsers;
