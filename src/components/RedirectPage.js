import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import log from '../logger';

const RedirectPage = () => {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const redirect = async () => {
      try {
        await log('frontend', 'info', 'redirect', `Attempting redirect for code: ${shortcode}`);

        const res = await fetch(`https://your-backend-api.com/short/${shortcode}`);
        const data = await res.json();

        if (data.longUrl) {
          await log('frontend', 'info', 'redirect', `Redirecting to: ${data.longUrl}`);
          window.location.href = data.longUrl;
        } else {
          await log('frontend', 'error', 'redirect', `Invalid shortcode: ${shortcode}`);
          alert('Invalid or expired short URL');
          navigate('/');
        }
      } catch (error) {
        await log('frontend', 'fatal', 'redirect', `Redirection failed for code: ${shortcode}`);
        alert('Redirection failed');
        navigate('/');
      }
    };

    redirect();
  }, [shortcode, navigate]);

  return <p>Redirecting...</p>;
};

export default RedirectPage;
