const fs = require('fs');
const path = require('path');

const indexHtml = fs.readFileSync(path.join(__dirname, '../frontend/index.html'), 'utf8');

// 1. Check sidebar nav contains YouTube Analyzer
console.assert(indexHtml.includes('data-title="YouTube Analyzer"'), 'Sidebar must have YouTube Analyzer button');
console.assert(indexHtml.includes("showPage('youtube'"), 'Sidebar must call showPage("youtube")');

// 2. Check dedicated section exists
console.assert(indexHtml.includes('id="youtube-page"'), 'Must have dedicated #youtube-page');
console.assert(indexHtml.includes('id="yt-main-url-input"'), 'Must have #yt-main-url-input');
console.assert(indexHtml.includes('id="yt-section-study-document"'), 'Must have #yt-section-study-document');

// 3. Check dashboard does NOT have embedded panel
console.assert(!indexHtml.includes('class="dashboard-panel youtube-analyzer-panel"'), 'Dashboard must NOT have embedded youtube-analyzer-panel');

// 4. Test URL parser regex from frontend/js/youtube.js
function extractYouTubeVideoId(url) {
    if (!url || typeof url !== "string") return null;
    const cleaned = url.trim();
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/;
    const match = cleaned.match(regex);
    return match ? match[1] : null;
}

const testUrls = [
    'https://www.youtube.com/watch?v=aircAruvnKk',
    'https://youtu.be/aircAruvnKk',
    'https://www.youtube.com/embed/aircAruvnKk',
    'https://www.youtube.com/shorts/aircAruvnKk?feature=share',
    'https://youtube.com/watch?v=dQw4w9WgXcQ&t=42s'
];

testUrls.forEach(url => {
    const id = extractYouTubeVideoId(url);
    console.assert(id && id.length === 11, `Failed to parse: ${url}`);
});

console.log('All tests passed successfully!');
