import React, { useState, useEffect } from 'react';
import URLForm from '../components/URLForm';
import URLList from '../components/URLList';

const ShortenerPage = () => {
const [urls, setUrls] = useState([]);

// 🟢 Load URLs from localStorage when the component mounts
useEffect(() => {
const storedUrls = localStorage.getItem('shortenedUrls');
if (storedUrls) {
setUrls(JSON.parse(storedUrls));
}
}, []);

// 🟡 Save URLs to localStorage whenever 'urls' state changes
useEffect(() => {
localStorage.setItem('shortenedUrls', JSON.stringify(urls));
}, [urls]);

const handleNewShortUrl = (newUrlObject) => {
setUrls(prev => [...prev, newUrlObject]);
};

return (
<div>
<h1>URL Shortener</h1>
<URLForm onSubmit={handleNewShortUrl} />
<URLList urls={urls} />
</div>
);
};

export default ShortenerPage;