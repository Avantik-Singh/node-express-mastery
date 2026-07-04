// Real-world pattern: extend EventEmitter to make your own event-driven class.
const { EventEmitter } = require('node:events');

class DownloadManager extends EventEmitter {
  download(file) {
    this.emit('start', file);
    let progress = 0;
    const timer = setInterval(() => {
      progress += 25;
      this.emit('progress', file, progress);
      if (progress >= 100) {
        clearInterval(timer);
        this.emit('done', file);
      }
    }, 100);
  }
}

const dm = new DownloadManager();
dm.on('start', (f) => console.log(`Starting ${f}...`));
dm.on('progress', (f, p) => console.log(`${f}: ${p}%`));
dm.on('done', (f) => console.log(`${f} complete!`));

dm.download('movie.mp4');
