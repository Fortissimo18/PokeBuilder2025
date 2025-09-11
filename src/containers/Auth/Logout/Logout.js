import React, { useEffect } from 'react';
import * as actions from '../../../store/actions/index';
import { Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const Logout = () => {
    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(actions.logout());
    }, [dispatch]);
    
    return <Navigate to="/" replace />;
};

export default Logout;