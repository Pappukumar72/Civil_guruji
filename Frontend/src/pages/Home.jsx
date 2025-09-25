import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const Home = () => {
  const [userDetails, setUserDetails] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    salary: "",
  });

  const saveDetails = (e) => {
    e.preventDefault();

    const { name, email, phone, state, salary } = formData;
    if (!name || !email || !phone || !state || !salary) {
      alert("Please fill all fields before submitting!");
      return;
    }

    axios
      .post("http://localhost:3000/api/add-user", formData)
      .then(() => {
        alert(`${name} You Are Most WelCome`);
        toast.success(`${name} Your are Successfully Add in Our Details`);
        getAllUser();

        setFormData({
          name: "",
          email: "",
          phone: "",
          state: "",
          salary: "",
          _id: "",
        });
      })
      .catch((error) => {
        console.log("Bhai User Ko Add Karne Me Error Aa Raha Hai", error);
      });
  };

  const getAllUser = () => {
    axios
      .get("http://localhost:3000/api/read-data")
      .then((res) => res.data)
      .then((finalData) => {
        if (finalData.status) {
          setUserDetails(finalData.userDetails);
        }
      });
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  useEffect(() => {
    getAllUser();
  }, []);

  return (
    <div className="flex justify-center items-center mt-20 px-4">
      <form
        onSubmit={saveDetails}
        className="bg-white p-6 rounded-lg shadow-md w-full sm:max-w-sm md:max-w-md lg:max-w-lg space-y-4"
      >
        <h1 className="text-center text-2xl md:text-3xl font-bold">Add User</h1>

        <div>
          <label htmlFor="name" className="block text-gray-700 font-medium">
            Full Name
          </label>
          <input
            onChange={handleChange}
            type="text"
            id="name"
            value={formData.name}
            placeholder="Enter the Name"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-gray-700 font-medium">
            Email Id
          </label>
          <input
            onChange={handleChange}
            type="email"
            id="email"
            value={formData.email}
            placeholder="Enter the Email"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-gray-700 font-medium">
            Mobile
          </label>
          <input
            onChange={handleChange}
            type="text"
            id="phone"
            maxLength={10} 
            value={formData.phone}
            placeholder="Enter the Mobile Number"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="state" className="block text-gray-700 font-medium">
            State
          </label>
          <input
            onChange={handleChange}
            type="text"
            id="state"
            value={formData.state}
            placeholder="Enter the State"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label htmlFor="salary" className="block text-gray-700 font-medium">
            Salary
          </label>
          <input
            onChange={handleChange}
            type="text"
            id="salary"
            value={formData.salary}
            placeholder="Enter the Salary"
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex flex-row gap-5 justify-center">
          <button className="bg-blue-500 w-24 h-10 rounded-md font-medium hover:bg-blue-600 hover:text-white">
            Submit
          </button>
        </div>

        <ToastContainer />
      </form>

      <userDetails data={userDetails} setFormData={setFormData} />
    </div>
  );
};

export default Home;
