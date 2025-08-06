import React, { useEffect, useState } from 'react';
import { Paper, Typography, Divider } from '@mui/material';
import log from '../logger';

const StatsPage = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        await log('frontend', 'info', 'stats', 'Fetching statistics');

        const res = await fetch('https://your-backend-api.com/stats');
        const data = await res.json();

        setStats(data);
        await log('frontend', 'info', 'stats', 'Statistics loaded successfully');
      } catch (err) {
        await log('frontend', 'error', 'stats', 'Failed to fetch stats');
        alert('Error fetching statistics.');
      }
    };

    fetchStats();
  }, []);

  return (
    <Paper elevation={3} style={{ padding: 20, margin: 30 }}>
      <Typography variant="h4" gutterBottom>Shortened URL Statistics</Typography>

      {stats.length === 0 ? (
        <Typography>No URLs found.</Typography>
      ) : (
        stats.map((item, idx) => (
          <div key={idx} style={{ marginBottom: 25 }}>
            <Typography variant="h6">
              Short URL: <a href={`http://localhost:3000/${item.shortcode}`} target="_blank" rel="noreferrer">
                {`http://localhost:3000/${item.shortcode}`}
              </a>
            </Typography>
            <p>Long URL: {item.longUrl}</p>
            <p>Created At: {item.createdAt}</p>
            <p>Expires At: {item.expiresAt}</p>
            <p>Total Clicks: {item.clicks.length}</p>

            <Divider />
            <Typography variant="subtitle1" style={{ marginTop: 10 }}>Click Details:</Typography>
            {item.clicks.length === 0 ? (
              <p>No clicks yet.</p>
            ) : (
              item.clicks.map((click, i) => (
                <div key={i} style={{ marginBottom: 5 }}>
                  <p>🕒 {click.timestamp} | 🌐 Referrer: {click.referrer || 'N/A'} | 📍 Location: {click.location || 'Unknown'}</p>
                </div>
              ))
            )}
          </div>
        ))
      )}
    </Paper>
  );
};

export default StatsPage;
