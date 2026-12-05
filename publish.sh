#!/bin/bash
# 发布本站：先构建，再同步到自己的服务器（需先在下面填好服务器地址，并配好 SSH 免密）
set -e
cd "$(dirname "$0")"
./build.sh
# 把 YOUR_SERVER 换成自己的服务器地址（域名或 IP），/var/www/sculpin-cn 换成网站目录
rsync -avz --delete output_prod/ user@YOUR_SERVER:/var/www/sculpin-cn/
echo "发布完成：http://YOUR_SERVER/"
