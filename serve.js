#!/usr/bin/env node
/*
 * Daily Helper — tiny static server.
 * Uses only Node built-ins, so there is nothing to install.
 *
 *   node serve.js            -> http://localhost:8080
 *   PORT=3000 node serve.js  -> http://localhost:3000
 */
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');

const root = __dirname;
const port = Number(process.env.PORT) || 8080;
const openBrowser = process.argv.indexOf('--no-open') === -1;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const server = http.createServer(function (request, response) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch (err) {
    response.writeHead(400);
    response.end('Bad request');
    return;
  }

  const relative = pathname.replace(/^\/+/, '') || 'index.html';
  const filePath = path.normalize(path.join(root, relative));

  if (filePath !== root && filePath.indexOf(root + path.sep) !== 0) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

  fs.readFile(filePath, function (err, data) {
    if (err) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Not found: ' + relative);
      return;
    }
    response.writeHead(200, {
      'Content-Type': TYPES[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    response.end(data);
  });
});

server.on('error', function (err) {
  if (err.code === 'EADDRINUSE') {
    console.error('Port ' + port + ' is already in use. Try: PORT=8090 node serve.js');
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

server.listen(port, function () {
  const url = 'http://localhost:' + port;
  console.log('Daily Helper is running at ' + url);
  console.log('Press Ctrl+C to stop.');

  if (openBrowser) {
    const command = process.platform === 'win32' ? 'cmd'
      : process.platform === 'darwin' ? 'open' : 'xdg-open';
    const args = process.platform === 'win32' ? ['/c', 'start', '', url] : [url];
    try {
      spawn(command, args, { stdio: 'ignore', detached: true }).unref();
    } catch (err) {
      /* Opening the browser is a convenience; the URL is printed above. */
    }
  }
});
