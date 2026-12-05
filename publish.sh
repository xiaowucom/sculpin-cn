#!/bin/bash
# 发布本站：先构建，再同步到服务器（默认传到小吾的服务器，需先配好 SSH 免密）
set -e
cd "$(dirname "$0")"
./build.sh
rsync -avz --delete output_prod/ root@120.26.243.219:/var/www/sculpin-cn/
echo "发布完成：http://120.26.243.219/"
