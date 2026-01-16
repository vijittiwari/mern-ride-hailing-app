// 📁 UserProtectedWrapper.jsx
import React, { useEffect, useContext, useState } from 'react'
import { UserDataContext } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios' // 👈 Import axios

const UserProtectedWrapper = ({ children }) => {
    const token = localStorage.getItem('user_token') // 👈 CHANGED to user_token
    const navigate = useNavigate()
    const { user, setUser } = useContext(UserDataContext)
    const [isLoading, setIsLoading] = useState(true) // 👈 Add loading state
    const [error, setError] = useState(null) // 👈 Add error state

    useEffect(() => {
        if (!token) {
            navigate('/login')
            return;
        }

        // --- THIS IS THE CRITICAL MISSING LOGIC ---
        // Fetch user profile just like you do for the captain
        axios
            .get(`${import.meta.env.VITE_BASE_URL}/users/profile`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                if (response.status === 200) {
                    setUser(response.data.user); // 👈 Set user in context
                    setIsLoading(false);
                }
            })
            .catch((err) => {
                console.error('Error fetching user profile:', err);
                localStorage.removeItem('user_token'); // 👈 CHANGED
                localStorage.removeItem('user');
                setError('Failed to load user profile.');
                navigate('/login');
            });
        // ---------------------------------------------

    }, [token, navigate, setUser])

    if (isLoading) {
        return <div>Loading...</div>; // 👈 Show loading screen
    }

    if (error) {
        return <div>{error}</div>; // 👈 Show error
    }

    return (
        <>
            {children}
        </>
    )
}

export default UserProtectedWrapper