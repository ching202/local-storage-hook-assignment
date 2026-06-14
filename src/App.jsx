import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);
  const [username, setUsername] = useLocalStorage("username", "");

  return (
    <main className={darkMode ? "app dark" : "app light"}>
      <section className="card">
        <h1>LocalStorage Custom Hook</h1>

        <p>
          This app saves your theme and username using a reusable custom hook.
        </p>

        <div className="field">
          <label>Username</label>
          <input
            type="text"
            value={username}
            placeholder="Enter your name"
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>

        <button onClick={() => setDarkMode(!darkMode)}>
          Switch to {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <div className="status">
          <p>
            <strong>Saved Username:</strong>{" "}
            {username ? username : "No username saved yet"}
          </p>

          <p>
            <strong>Current Theme:</strong>{" "}
            {darkMode ? "Dark Mode" : "Light Mode"}
          </p>
        </div>

        <p className="note">
          Refresh the page. Your settings will stay saved.
        </p>
      </section>
    </main>
  );
}

export default App;