
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const UserDetails = () => {
  const [userDetails, setUserDetails] = useState([]);

  const getAllUser = () => {
    axios.get("http://localhost:3000/api/read-data")
      .then((res) => {
        console.log("API Response:", res.data);

        if (Array.isArray(res.data.data)) {
          setUserDetails(res.data.data); 
        } else {
          setUserDetails([]);
        }
      })
      .catch((err) => console.error("Error fetching users:", err));
  };


  const deleteUser = (userId) => {
    Swal.fire({
      title: "Do you want to delete this user?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Yes",
      denyButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:3000/api/delete/${userId}`)
          .then(() => {
            Swal.fire("Deleted!", "User has been deleted.", "success");
            getAllUser(); 
          })
          .catch((err) => {
            console.log(err);
            Swal.fire("Error!", "Failed to delete user", "error");
          });
      } else if (result.isDenied) {
        Swal.fire("User is not deleted", "", "info");
      }
    });
  };

  useEffect(() => {
    getAllUser();
  }, []);

  return (
    <div className="container mx-auto mt-20 px-4">
      <Link to="/" className="inline-block">
        <h3 className="m-auto w-full hover:text-blue-600">Back to Home</h3> 
      </Link>

      <h1 className="text-2xl md:text-4xl font-bold text-center my-6">
        User Details
      </h1>

      
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="w-full bg-white text-sm md:text-base">
          <thead className="bg-gray-100">
            <tr className="border-b">
              <th className="p-2">Sr No.</th>
              <th className="p-2">Name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Mobile No.</th>
              <th className="p-2">State</th>
              <th className="p-2">Salary</th>
              <th className="p-2">Edit</th>
              <th className="p-2">Delete</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(userDetails) && userDetails.length > 0 ? (
              userDetails.map((item, index) => (
                <tr key={item._id} className="text-center border-b hover:bg-gray-50">
                  <td className="p-2">{index + 1}</td>
                  <td className="p-2">{item.name}</td>
                  <td className="p-2">{item.email}</td>
                  <td className="p-2">{item.phone}</td>
                  <td className="p-2">{item.state}</td>
                  <td className="p-2">{item.salary}</td>
                  <td className="p-2">
                    <Link to={`/update/${item._id}`}>
                      <button className="bg-green-400 px-3 py-1 md:px-4 md:py-2 rounded-md font-medium hover:bg-green-600 hover:text-white text-xs md:text-sm">
                        Edit
                      </button>
                    </Link>
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => deleteUser(item._id)}
                      className="bg-red-400 px-3 py-1 md:px-4 md:py-2 rounded-md font-medium hover:bg-red-600 hover:text-white text-xs md:text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={8} className="text-center p-4 text-gray-500">
                  No User Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserDetails;

