import React from 'react';
import useAuth from '../../hooks/useAuth';
import { FcGoogle } from 'react-icons/fc';

const SocialLogin = () => {
    const { signInWithGoogle } = useAuth();

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(result => {
                console.log(result.user)
            })
            .catch(error => {
                console.error(error);
            })
    }

    return (
        <div>
            <button                
                onClick={handleGoogleSignIn}
                className="w-full mt-2 border border-gray-300 font-medium text-[var(--gold-crayola)] py-2 rounded flex items-center justify-center transition hover:bg-[var(--gold-crayola)] hover:text-black cursor-pointer"
            >
                <FcGoogle />
                <span className="ml-2">Continue with Google</span>
            </button>
        </div>
    );
};

export default SocialLogin;