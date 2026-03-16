import { useEffect, useState } from "react"
import axios from "axios";
import { Link } from "react-router-dom";

const Homepage = () => {

    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get("http://localhost:3002/api/users");
            setUsers(res.data);
        }
        catch (err) {
            console.log(err?.response?.data?.message || err.message)
        }
    };

    const deleteUser = async (id) => {
        try {
            await axios.delete(`http://localhost:3002/api/user/${id}`);
        }
        catch (err) {
            console.log(err?.response?.data?.message || err.message)
        }
    }

    useEffect(() => {
        fetchUsers();
    }, [users])

    return (
        <div className='container flex justify-center mx-auto px-6 py-4'>
            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                <table className="w-250 border-collapse bg-white text-left text-sm text-gray-700">
                    <thead className="bg-gray-50 font-semibold text-gray-900 uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-4 border-b border-gray-200">Name</th>
                            <th className="px-6 py-4 border-b border-gray-200">Email</th>
                            <th className="px-6 py-4 border-b border-gray-200">Age</th>
                            <th className="px-6 py-4 border-b border-gray-200 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {
                            users?.map((user) => {
                                return (
                                    <tr key={user._id} className="hover:bg-gray-50 transition-all duration-200">
                                        <td className="px-6 py-4 font-medium text-gray-900">{user.name}</td>
                                        <td className="px-6 py-4 text-gray-600">{user.email}</td>
                                        <td className="px-6 py-4 text-gray-600">{user.age}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-3">
                                                <Link to={`/update/${user._id}`} className="flex items-center px-3 py-1.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-md font-medium hover:bg-blue-600 hover:text-white transition-all">
                                                    Edit
                                                </Link>
                                                <button onClick={() => deleteUser(user._id)} className="flex items-center px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-md font-medium hover:bg-red-600 hover:text-white transition-all">
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Homepage