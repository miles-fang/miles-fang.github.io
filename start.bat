@echo off
chcp 65001
title Hexo 本地预览
echo 正在清理缓存...
call npx hexo clean
echo 正在启动本地服务...
call npx hexo server
pause