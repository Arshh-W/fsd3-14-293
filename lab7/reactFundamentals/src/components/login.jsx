const login = () => {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    return (
        <div>
            <h1>Login</h1>
            <form>
                <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />

                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}