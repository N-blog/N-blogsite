const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

// 静的ファイル（CSS, JS）の提供
app.use(express.static('public'));

// 最近のプロジェクトを取得
app.get('/api/AcountPrjTen', async (req, res) => {
    try {
        const response = await axios.get('https://api.scratch.mit.edu/users/N-blogacount/projects');
        res.json(response.data.slice(0, 10)); // 最近10個のプロジェクト
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch recent projects.' });
    }
});

// LIVE配信ステータス
app.get('/api/livestasus', async (req, res) => {
    try {
        const response = await axios.get('https://scratch.mit.edu/projects/1209216408/');
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch live status.' });
    }
});

// スタジオの作品を取得
app.get('/api/scstudio/:studioId', async (req, res) => {
    const studioId = req.params.studioId;
    try {
        const response = await axios.get(`https://api.scratch.mit.edu/studios/${studioId}/projects`);
        res.json(response.data.slice(0, 10));
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch studio projects.' });
    }
});

// サーバー起動
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
