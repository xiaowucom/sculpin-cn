#!/bin/bash
# 构建本站：生成静态文件到 output_prod/，再生成搜索索引 search.json
set -e
cd "$(dirname "$0")"
PHP_BIN="${PHP_BIN:-php8.5}"
./vendor/bin/sculpin generate --env=prod
"$PHP_BIN" tools/build-search-index.php output_prod
echo "构建完成：output_prod/"
