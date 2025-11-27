// generate_data.js (UPDATED TO REMOVE COVER DATA)
const mm = require('music-metadata');
const fs = require('fs').promises;
const path = require('path');

const SONG_DIR = path.join(__dirname, 'public', 'songs');
const OUTPUT_FILE = path.join(__dirname, 'public', 'songs.json');

async function generate() {
  console.log(`Scanning songs in: ${SONG_DIR}...`);
  try {
    const entries = await fs.readdir(SONG_DIR);
    const files = entries.filter(f => /\.mp3$/i.test(f));
    
    const songs = await Promise.all(files.map(async (file) => {
      const full = path.join(SONG_DIR, file);
      try {
        // Use parseFile, but tell it to SKIP PICTURES to save processing time
        const metadata = await mm.parseFile(full, { native: false, skipPostHeaders: false, duration: true, includeChapters: false, skipCovers: true });
        
        const common = metadata.common || {};
        const format = metadata.format || {};
        
        // **NOTICE: The 'cover' extraction and return property is now REMOVED.**

        return {
          filename: file, // Just the filename
          title: common.title || path.basename(file, path.extname(file)),
          artist: common.artist || (common.artists ? common.artists.join(', ') : 'Unknown'),
          album: common.album || '',
          duration: format.duration || null,
          // 'cover' is gone!
        };
      } catch (err) {
        console.warn('Metadata parse failed for', file);
        return null;
      }
    }));

    const validSongs = songs.filter(s => s !== null);
    await fs.writeFile(OUTPUT_FILE, JSON.stringify(validSongs, null, 2));
    console.log(`Success! Wrote ${validSongs.length} songs to public/songs.json`);
    
  } catch (err) {
    console.error('Failed:', err.message);
  }
}

generate();