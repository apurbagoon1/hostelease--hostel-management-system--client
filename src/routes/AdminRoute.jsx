import React from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuth from '../hooks/useAuth';
import Loading from '../pages/shared/Loading';

const AdminRoute = ({ children }) => {
    const { user, loading, isAdmin, roleLoading } = useAuth();
    const location = useLocation();

    if (loading || roleLoading || isAdmin === null) {
        return <Loading />;
    }

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (!isAdmin) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default AdminRoute;
