import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserDataContext } from '../context/UserContext';
import axios from 'axios';

const UserLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setUser } = useContext(UserDataContext);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    const userData = { email, password };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/users/login`,
        userData
      );
    console.log("Backend response:", response.data);
      if (response.status === 200) {
        const data = response.data;
        console.log("✅ User before setUser:", data.user); 

        setUser(data.user);
        localStorage.setItem('user_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/home');
      }
    } catch (error) {
      alert('Login failed. Please check your credentials.');
      console.error(error);
    }

    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <div className="flex justify-center mb-6">
          {/* <img
            className="w-24"
            src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"
            alt="Uber Logo"
          /> */}
        </div>
        <h2 className="text-2xl font-bold text-center mb-6">User Login</h2>
        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email
            </label>
            <input
              required
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Password
            </label>
            <input
              required
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-4">
          New here?{' '}
          <Link to="/signup" className="text-blue-600 font-medium hover:underline">
            Create an account
          </Link>
        </p>

        <Link
          to="/captain-login"
          className="mt-6 block w-full text-center bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-xl transition"
        >
          Sign In as Captain
        </Link>
      </div>
    </div>
  );
};

export default UserLogin;
