import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const userData = { email, password };
    const url = isLogin
      ? 'http://localhost:4000/login'
      : 'http://localhost:4000/signup';

    try {
      const response = await axios.post(url, userData);

      if (isLogin) {
        // Login: Save token and redirect to home
        const { token, user } = response.data;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setSuccess('Login successful!');
        setTimeout(() => {
          navigate('/');
        }, 1000);
      } else {
        // Signup: Just show success message, don't login automatically
        setSuccess('Signup successful! Please login with your credentials.');
        setIsLogin(true); // Switch to login form
      }
      
      setEmail('');
      setPassword('');
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Something went wrong.');
      }
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setEmail('');
    setPassword('');
    setError('');
    setSuccess('');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-80">
        <h1 className="text-2xl font-bold text-center mb-6 text-blue-800">
          {isLogin ? 'Login Page' : 'Signup Page'}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 p-2 rounded"
            required
          />
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-2 rounded"
            required
          />
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        {success && <p className="text-green-600 text-sm mt-3 text-center">{success}</p>}
        {error && <p className="text-red-600 text-sm mt-3 text-center">{error}</p>}

        <p className="mt-4 text-center text-sm text-gray-700">
          {isLogin ? (
            <>
              Don't have an account?{' '}
              <span className="text-blue-600 cursor-pointer underline" onClick={toggleForm}>
                Create one
              </span>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <span className="text-blue-600 cursor-pointer underline" onClick={toggleForm}>
                Login
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default Login;