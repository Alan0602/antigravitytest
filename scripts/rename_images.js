const fs = require('fs');
const path = require('path');

const dir = path.join(process.cwd(), 'public/sequence');

fs.readdir(dir, (err, files) => {
  if (err) {
    console.error("Could not list the directory.", err);
    process.exit(1);
  }

  // Filter for jpg files and sort them
  const jpgFiles = files.filter(file => file.endsWith('.jpg')).sort();

  console.log(`Found ${jpgFiles.length} images.`);

  jpgFiles.forEach((file, index) => {
    const oldPath = path.join(dir, file);
    const newPath = path.join(dir, `frame_${index}.jpg`);
    fs.renameSync(oldPath, newPath);
  });

  console.log("Renaming complete.");
});
