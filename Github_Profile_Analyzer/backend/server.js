require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors()); // Allow frontend requests
app.use(express.json()); // Parse JSON requests

// GitHub API Route
app.get('/api/github/:username', async (req, res) => {
    const username = req.params.username;

    try {
        const response = await axios.get(`https://api.github.com/users/${username}`, {
            headers: {
                'Authorization': `token ${process.env.GITHUB_TOKEN}`
            }
        });

        res.json(response.data);
    } catch (error) {
        res.status(404).json({ message: 'User not found' });
    }
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
