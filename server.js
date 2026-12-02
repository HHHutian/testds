const http = require('http');
const fs = require('fs');
const path = require('path');

// 服务端口，与需求一致为 3000
const PORT = 3000;
// 静态页面文件路径，基于脚本所在目录，保证从任意位置启动都能定位
const INDEX_FILE = path.join(__dirname, 'index.html');

/**
 * 以 HTML 形式返回响应
 * @param {http.ServerResponse} res - 服务响应对象
 * @param {string} htmlContent - 要返回的 HTML 内容
 */
function sendHtml(res, htmlContent) {
  res.writeHead(200, {
    'Content-Type': ' text/html; charset=utf-8',
  });
  res.end(htmlContent);
}

/**
 * 处理 HTTP 请求
 * GET 请求返回静态页面，其他方法返回 405
 * @param {http.IncomingMessage} req - 请求对象
 * @param {http.ServerResponse} res - 响应对象
 */
function handleRequest(req, res) {
  // 仅支持 GET 访问静态页面，其余方法一律拒绝
  if (req.method !== 'GET') {
    res.writeHead(405, {
      'Content-Type': ' text/plain; charset=utf-8',
      'Allow': 'GET',
    });
    res.end('Method Not Allowed');
    return;
  }

  // 读取静态页面文件
  fs.readFile(INDEX_FILE, (err, data) => {
    if (err) {
      // 读取失败时返回明确的错误信息，不静默忽略
      res.writeHead(500, {
        'Content-Type': ' text/plain; charset=utf-8',
      });
      res.end('Failed to read index.html');
      return;
    }
    sendHtml(res, data);
  });
}

// 创建 HTTP 服务并监听 3000 端口
const server = http.createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`Server started, open http://localhost:${PORT} in your browser`);
});
