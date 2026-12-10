// 强行在网页的 </head> 前面注入我们的图标代码
hexo.extend.filter.register('after_render:html', function(str, data) {
  return str.replace('</head>', '<link rel="icon" href="/pic/data/favicon.png" type="image/png"></head>');
});