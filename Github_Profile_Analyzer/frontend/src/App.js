import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  const getGithubProfile = async () => {
    setError("");
    setProfile(null);

    if (!username.trim()) {
      setError("Please enter a valid username");
      return;
    }

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        throw new Error("User not found");
      }

      const data = await response.json();
      setProfile(data);
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="container">
      <h1>Github Profile Viewer</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Enter Github username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button onClick={getGithubProfile}>Search</button>
      </div>

      {error && <div className="error">{error}</div>}

      {profile && (
        <div className="profile-container">
          <img src={profile.avatar_url} alt="Profile" className="profile-img" />
          <div className="profile-info">
            <h2>{profile.name || "No name available"}</h2>
            <p>{profile.bio || "No bio available"}</p>
            <p>
              <strong>Location:</strong> {profile.location || "Not Available"}
            </p>
            <p>
              <strong>Repositories:</strong> {profile.public_repos}
            </p>
            <p>
              <strong>Followers:</strong> {profile.followers}
            </p>
            <p>
              <strong>Following:</strong> {profile.following}
            </p>
            <a href={profile.html_url} target="_blank" rel="noopener noreferrer">
              View Github Profile
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
