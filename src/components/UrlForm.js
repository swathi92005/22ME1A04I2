import React, { useState } from 'react';
import { TextField, Button, Grid, Typography, Paper } from '@mui/material';
import log from '../logger';

const UrlForm = () => {
  const [urls, setUrls] = useState([
    { longUrl: '', shortcode: '', validity: '' }
  ]);
  const [results, setResults] = useState([]);

  const handleChange = (index, field, value) => {
    const updated = [...urls];
    updated[index][field] = value;
    setUrls(updated);
  };

  const addUrlField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: '', shortcode: '', validity: '' }]);
    }
  };

  const handleSubmit = async () => {
    const validated = [];
    for (let i = 0; i < urls.length; i++) {
      const { longUrl, shortcode, validity } = urls[i];

      if (!longUrl.startsWith('http://') && !longUrl.startsWith('https://')) {
        alert(`Invalid URL at entry ${i + 1}`);
        await log('frontend', 'error', 'url-form', `Invalid URL: ${longUrl}`);
        return;
      }

      if (validity && isNaN(validity)) {
        alert(`Invalid validity for entry ${i + 1}`);
        await log('frontend', 'error', 'url-form', `Invalid validity: ${validity}`);
        return;
      }

      validated.push({
        longUrl,
        shortcode: shortcode || undefined,
        validity: validity ? parseInt(validity) : 30
      });
    }

  
    try {
      const res = await fetch('https://your-backend-api.com/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls: validated })
      });

      const data = await res.json();
      setResults(data);
      await log('frontend', 'info', 'url-form', 'Successfully submitted URLs');
    } catch (err) {
      alert('Failed to shorten URLs');
      await log('frontend', 'fatal', 'url-form', 'Backend call failed');
    }
  };

  return (
    <Paper elevation={3} style={{ padding: 20, margin: 30 }}>
      <Typography variant="h4" gutterBottom>URL Shortener</Typography>
      {urls.map((item, idx) => (
        <Grid container spacing={2} key={idx} style={{ marginBottom: 10 }}>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Long URL"
              value={item.longUrl}
              onChange={(e) => handleChange(idx, 'longUrl', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="Custom Shortcode (Optional)"
              value={item.shortcode}
              onChange={(e) => handleChange(idx, 'shortcode', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="Validity (mins)"
              value={item.validity}
              onChange={(e) => handleChange(idx, 'validity', e.target.value)}
            />
          </Grid>
        </Grid>
      ))}
      {urls.length < 5 && (
        <Button variant="outlined" onClick={addUrlField} style={{ marginTop: 10 }}>
          + Add another URL
        </Button>
      )}
      <div style={{ marginTop: 20 }}>
        <Button variant="contained" onClick={handleSubmit}>
          Shorten URLs
        </Button>
      </div>

  
      {results.length > 0 && (
        <div style={{ marginTop: 30 }}>
          <Typography variant="h5">Results</Typography>
          {results.map((res, i) => (
            <div key={i}>
              <p>Short URL: <a href={`http://localhost:3000/${res.shortcode}`} target="_blank" rel="noreferrer">http://localhost:3000/{res.shortcode}</a></p>
              <p>Expiry: {res.expiry}</p>
            </div>
          ))}
        </div>
      )}
    </Paper>
  );
};

export default UrlForm;
