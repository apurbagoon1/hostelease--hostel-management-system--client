import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';

const useAuth = () => {
    const authData = useContext(AuthContext);
    const { user } = authData;
    const [isAdmin, setIsAdmin] = useState(null);  
    const [roleLoading, setRoleLoading] = useState(true);

    useEffect(() => {
        if (user?.email) {
            setRoleLoading(true);
            axios.get(`http://localhost:5000/users/${user.email}`)
                .then(res => {
                    setIsAdmin(res.data?.role === 'admin');
                    setRoleLoading(false);
                })
                .catch(() => {
                    setIsAdmin(false);
                    setRoleLoading(false);
                });
        } else {
            setIsAdmin(null);
            setRoleLoading(false);
        }
    }, [user]);

    return { ...authData, isAdmin, roleLoading };
};

export default useAuth;
