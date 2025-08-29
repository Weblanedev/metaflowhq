import "./App.css";

function App() {
  return (
    <div className="maintenance-wrapper">
      <div className="maintenance-content">
        <div className="maintenance-icon">
          <svg
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
              fill="currentColor"
            />
            <path
              d="M19 15L18.5 16.5L17 17L18.5 17.5L19 19L19.5 17.5L21 17L19.5 16.5L19 15Z"
              fill="currentColor"
            />
            <path
              d="M5 15L4.5 16.5L3 17L4.5 17.5L5 19L5.5 17.5L7 17L5.5 16.5L5 15Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <h1 className="maintenance-title">Under Maintenance</h1>

        <p className="maintenance-description">
          We're currently performing some maintenance on our site. We'll be back
          shortly. Thank you for your patience.
        </p>

        <div className="maintenance-status">
          <div className="status-item">
            <span className="status-label">Status:</span>
            <span className="status-value active">In Progress</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
