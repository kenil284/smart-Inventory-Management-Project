import React, { useContext, useEffect, useState } from "react";
import { Mycontext } from "../../App";
import { Trash2 } from "lucide-react";


const Employee = () => {
  const { role, openalert } = useContext(Mycontext);

  const [form, setForm] = useState({
    name: "",
    password: ""
  });

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  //  Fetch Employees
  const fetchEmployees = async () => {
    try {
      const res = await fetch(`${process.env.REACT_APP_API_URL}/admin/getemployees`, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });
      const data = await res.json();
      if (data.success) {
        setEmployees(data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  //  Handle Input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ➕ Create Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.password) {
      openalert("Error", "All fields required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${process.env.REACT_APP_API_URL}/admin/createemployee`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("token")
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        openalert("Success", data.message);
        setForm({ name: "", password: "" });
        fetchEmployees(); // refresh table
      } else {
        openalert("Error", data.message);
      }
    } catch (err) {
      setLoading(false);
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
  const confirmDelete = window.confirm("Delete this employee?");

  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem("token");

    const res = await fetch(
      `${process.env.REACT_APP_API_URL}/admin/deleteemployee/${id}`,
      {
        method: "DELETE",
        headers: {
          "Authorization": token, 
        },
      }
    );

    const data = await res.json();

    if (data.success) {
      openalert("Success", data.message);

      
      fetchEmployees();
    } else {
      openalert("Error", data.message);
    }

  } catch (error) {
    console.error(error);
    openalert("Error", "Server error");
  }
};

  return (
    <div className="p-6">
      {/*  Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Employee Management</h1>
      </div>

      {/*  Form (Admin Only) */}
      {role === "admin" && (
        <div className="bg-white shadow-md rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">
            Create Employee
          </h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Employee Name"
              value={form.name}
              onChange={handleChange}
              className="border p-3 rounded-md"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="border p-3 rounded-md"
            />

            <button
              type="submit"
              className="col-span-2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
            >
              {loading ? "Creating..." : "Create Employee"}
            </button>
          </form>
        </div>
      )}

      {/*  Employee Table */}
      <div className="bg-white shadow-md rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Employee List</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Employee ID</th>
              <th>Name</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-b hover:bg-gray-50">
                <td className="py-2">{emp.employeeId}</td>
                <td>{emp.name}</td>
                <td>
                  {new Date(emp.createdAt).toLocaleDateString()}
                </td>
                <td>
                  <button
                    onClick={() => handleDelete(emp._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                        </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {employees.length === 0 && (
          <p className="text-gray-500 text-center py-4">
            No employees found
          </p>
        )}
      </div>
    </div>
  );
};

export default Employee;