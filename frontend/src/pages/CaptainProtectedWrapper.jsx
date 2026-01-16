import React, { useContext, useEffect, useState } from 'react';
import {CaptainDataContext} from '../context/CaptainContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CaptainProtectedWrapper = ({ children }) => {
    const token = localStorage.getItem('captain_token'); // 👈 CHANGED
    const navigate = useNavigate();
    const { captain, setCaptain } = useContext(CaptainDataContext);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!token) {
            navigate('/captain-login');
            return;
        }
  console.log("Token being sent:", token);
        axios
            .get(`${import.meta.env.VITE_BASE_URL}/captains/profile`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            .then((response) => {
                if (response.status === 200) {
                    setCaptain(response.data.captain);
                    setIsLoading(false);
                }
            })
            .catch((err) => {
                console.error('Error fetching captain profile:', err);
                localStorage.removeItem('captain_token'); // 👈 CHANGED
                setError('Failed to load captain profile. Please try again later.');
                navigate('/captain-login');
            });
    }, [token, navigate, setCaptain]);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return <>{children}</>;
};

export default CaptainProtectedWrapper;