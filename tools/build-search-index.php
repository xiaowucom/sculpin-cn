<?php
/**
 * 生成文章搜索索引 search.json（供顶栏搜索框读取）。
 * 用法：php tools/build-search-index.php [输出目录，默认 output_prod]
 * 扫描 source/_posts/*.md，按 Sculpin 的 permalink 规则拼出文章地址。
 */

$outDir = $argv[1] ?? __DIR__ . '/../output_prod';
$postsDir = __DIR__ . '/../source/_posts';

$items = [];
foreach (glob($postsDir . '/*.md') as $file) {
    $base = basename($file, '.md');
    if (!preg_match('/^(\d{4})-(\d{2})-(\d{2})-(.+)$/', $base, $m)) {
        continue;
    }
    [, $year, $month, $day, $slug] = $m;
    $text = file_get_contents($file);

    $title = $slug;
    $tags = [];
    if (preg_match('/^---\s*(.*?)\s*^---/ms', $text, $fm)) {
        $front = $fm[1];
        if (preg_match('/^title:\s*(.+)$/m', $front, $t)) {
            $title = trim($t[1]);
        }
        if (preg_match('/^tags:\s*\n((?:\s*-\s*.+\n?)+)/m', $front, $tg)) {
            preg_match_all('/^\s*-\s*(.+)$/m', $tg[1], $all);
            $tags = array_map('trim', $all[1]);
        }
    }

    // 正文：去掉 front matter，再去掉 Markdown 记号，取前 120 字做摘要
    $body = preg_replace('/^---\s*.*?\s*^---/ms', '', $text, 1);
    $body = preg_replace('/```.*?```/s', ' ', $body);
    $body = preg_replace('/[`#>*\-]/', ' ', $body);
    $body = preg_replace('/\[([^\]]+)\]\([^)]+\)/', '$1', $body);
    $body = preg_replace('/\s+/', ' ', $body);
    $excerpt = mb_substr(trim($body), 0, 120, 'UTF-8');

    $items[] = [
        'title' => $title,
        'url' => "/blog/{$year}/{$month}/{$day}/{$slug}/",
        'date' => "{$year}年" . (int)$month . "月" . (int)$day . "日",
        'tags' => $tags,
        'excerpt' => $excerpt,
    ];
}

// 按日期倒序
usort($items, function ($a, $b) { return strcmp($b['url'], $a['url']); });

if (!is_dir($outDir)) {
    mkdir($outDir, 0777, true);
}
file_put_contents($outDir . '/search.json', json_encode($items, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
echo 'search.json: ' . count($items) . " 篇文章已写入 {$outDir}/search.json\n";
