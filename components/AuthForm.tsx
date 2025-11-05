
import React, { useState, FormEvent } from 'react';
import { UserIcon, MailIcon, LockIcon } from './icons';

type AuthMode = 'login' | 'signup';

interface AuthFormProps {
  mode: AuthMode;
  onSubmit: (email: string, password: string, name?: string) => void;
  onSwitchMode: () => void;
  error?: string | null;
  loading: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({ mode, onSubmit, onSwitchMode, error, loading }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isSignup = mode === 'signup';
  
  const title = isSignup ? 'Create an Account' : 'Welcome Back!';
  const subtitle = isSignup ? 'Join our community.' : 'Sign in to continue.';
  const buttonText = isSignup ? 'Sign Up' : 'Login';
  const switchText = isSignup ? 'Already have an account?' : "Don't have an account?";
  const switchLinkText = isSignup ? 'Login' : 'Sign Up';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSignup) {
      onSubmit(email, password, name);
    } else {
      onSubmit(email, password);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-64px)] bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">{title}</h2>
            <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
        </div>
        <div className="bg-white shadow-xl rounded-lg p-8 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
                {isSignup && (
                    <div>
                        <label htmlFor="name" className="sr-only">Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <UserIcon className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                                placeholder="Full Name"
                            />
                        </div>
                    </div>
                )}
                <div>
                    <label htmlFor="email" className="sr-only">Email address</label>
                     <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MailIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                            placeholder="Email address"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="password" className="sr-only">Password</label>
                    <div className="relative">
                         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LockIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="appearance-none rounded-md relative block w-full px-3 py-3 pl-10 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                            placeholder="Password"
                        />
                    </div>
                </div>
                
                {error && <p className="text-sm text-red-600 text-center">{error}</p>}

                <div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Processing...' : buttonText}
                    </button>
                </div>
            </form>
             <div className="text-sm text-center">
                <p className="text-gray-600">
                    {switchText}{' '}
                    <button onClick={onSwitchMode} className="font-medium text-blue-600 hover:text-blue-500">
                        {switchLinkText}
                    </button>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
