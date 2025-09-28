const getGithubProfile = async () => {
    const username = document.getElementById('username').value.trim();
    const profileContainer = document.getElementById('profile-container');
    const errorMessage = document.getElementById('error-message');

    profileContainer.innerHTML = '';
    errorMessage.classList.add('hidden');

    if (!username) {
        errorMessage.textContent = "Please enter a valid username";
        errorMessage.classList.remove('hidden');
        return;
    }

    try {
        // Backend se data fetch karna
        const response = await fetch(`http://localhost:5000/api/github/${username}`);
        if (!response.ok) {
            throw new Error("User not found");
        }

        const { user, repositories, followers } = await response.json();

        profileContainer.innerHTML = `
            <img src="${user.avatar_url}" alt="Profile image" class="profile-img">
            <div class="profile-info">
                <h2>${user.name || "No name available"}</h2>
                <p>${user.bio || "No bio available"}</p>
                <p><strong>Location: </strong> ${user.location || "Not Available"}</p>
                <p><strong>Repositories: </strong> ${user.public_repos}</p>
                <p><strong>Followers: </strong> ${user.followers}</p>
                <p><strong>Following: </strong> ${user.following}</p>
                <a href="${user.html_url}" target="_blank">View GitHub Profile</a>
            </div>
            <h3>Repositories:</h3>
            <ul>
                ${repositories.map(repo => `<li><a href="${repo.html_url}" target="_blank">${repo.name}</a></li>`).join('')}
            </ul>
            <h3>Followers:</h3>
            <ul>
                ${followers.map(follower => `<li><a href="${follower.html_url}" target="_blank">${follower.login}</a></li>`).join('')}
            </ul>
        `;
    } catch (error) {
        errorMessage.textContent = error.message;
        errorMessage.classList.remove('hidden');
    }
};
