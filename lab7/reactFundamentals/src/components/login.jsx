import { useState } from 'react';
import './Login.css';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();

        const trimmedUsername = username.trim();
        if (!trimmedUsername || !password) {
            setMessage('Please enter both username and password.');
            return;
        }

        setMessage(`Welcome, ${trimmedUsername}!`);
        setPassword('');
    };

    return (
        <div className="login-page">
            <section className="login-card" aria-labelledby="login-heading">
                <p className="login-card__eyebrow">WELCOME BACK</p>
                <h1 id="login-heading">Login</h1>
                <form className="login-form" onSubmit={handleSubmit}>
                    <label className="login-form__label" htmlFor="username">Username</label>
                    <input
                        id="username"
                        className="login-form__input"
                        type="text"
                        placeholder="Enter your username"
                        autoComplete="username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        required
                    />

                    <label className="login-form__label" htmlFor="password">Password</label>
                    <input
                        id="password"
                        className="login-form__input"
                        type="password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                    <button className="login-form__button" type="submit">Login</button>
                </form>
                {message && <p className="login-card__message" role="status">{message}</p>}
            </section>
        </div>
    );
};

export default Login;   