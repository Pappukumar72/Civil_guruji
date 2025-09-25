import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const Update = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    salary: "",
  });

  useEffect(() => {
    axios.get(`http://localhost:3000/api/read/${id}`)
      .then((res) => {
        console.log("Fetched User:", res.data);
        if (res.data.success) {
          setFormData(res.data.data);
        }
      })
      .catch((err) => console.error("Error fetching user:", err));
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post(`http://localhost:3000/api/update/${id}`, formData)
      .then((res) => {
        if (res.data.success) {
          Swal.fire("Updated!", "User updated successfully", "success");
          navigate("/user-details");
        }
      })
      .catch((err) => {
        Swal.fire("Error!", "Failed to update user", "error");
        console.error("Update Error:", err);
      });
  };

  return (
    <div className="flex justify-center mt-15 ">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md space-y-4"
      >
        <h1 className="text-center text-3xl font-bold">Update User Details</h1>

        <div>
          <label htmlFor="name" className="block text-gray-700 font-medium">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter the Name"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-gray-700 font-medium">
            Email Id
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter the Email"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-gray-700 font-medium">
            Mobile
          </label>
          <input
            type="text"
            id="phone"
            maxLength={10} 
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter the Mobile"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="state" className="block text-gray-700 font-medium">
            State
          </label>
          <input
            type="text"
            id="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="Enter the State"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="salary" className="block text-gray-700 font-medium">
            Salary
          </label>
          <input
            type="text"
            id="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter the Salary"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-row gap-5 justify-center">
          <button
            type="submit"
            className="bg-blue-500 w-20 h-10 rounded-md font-medium hover:bg-blue-600 hover:text-white"
          >
            Update
          </button>
          <Link to="/user-details">
            <button
              type="button"
              className="bg-gray-400 w-20 h-10 rounded-md font-medium hover:bg-gray-600 hover:text-white"
            >
              Cancel
            </button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Update;
