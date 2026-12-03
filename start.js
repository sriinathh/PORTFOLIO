const { spawn, execFile } = require('child_process');
const http = require('http');
require('dotenv').config();

if (process.env.RENDER === 'true' || process.env.NODE_ENV === 'production') {
  console.log('Production/Render environment detected. Starting server directly...');
  require('./server.js');
} else {
  const PORT = process.env.PORT || 5000;
  const url = `http://localhost:${PORT}`;
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';

  console.log('Starting the backend server...');
  const server = spawn(npm, ['run', 'server'], { stdio: 'inherit', shell: true });
  let browserOpened = false;

  const openBrowser = () => {
    const [command, args] = process.platform === 'win32'
      ? ['cmd', ['/c', 'start', '', url]]
      : process.platform === 'darwin'
        ? ['open', [url]]
        : ['xdg-open', [url]];

    execFile(command, args, (error) => {
      if (error) console.error(`Failed to open browser: ${error.message}`);
    });
  };

  const waitForServer = () => {
    const request = http.get(`${url}/health`, (response) => {
      response.resume();
      if (response.statusCode === 200) {
        if (!browserOpened) {
          browserOpened = true;
          console.log(`Server ready. Opening ${url}...`);
          openBrowser();
        }
      } else if (!browserOpened && server.exitCode === null) {
        setTimeout(waitForServer, 500);
      }
    });

    request.setTimeout(1000, () => request.destroy());
    request.on('error', () => {
      if (!browserOpened && server.exitCode === null) setTimeout(waitForServer, 500);
    });
  };

  server.once('spawn', waitForServer);
  server.once('error', (error) => console.error(`Failed to start server: ${error.message}`));
  server.once('exit', (code) => {
    if (code !== 0 && code !== null) console.error(`Server process exited with code ${code}.`);
  });

  const stopServer = (signal) => {
    server.kill(signal);
    process.exit();
  };
  process.on('SIGINT', () => stopServer('SIGINT'));
  process.on('SIGTERM', () => stopServer('SIGTERM'));
}
