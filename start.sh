#!/bin/zsh

cd "/Users/roudrakshdarbari/Documents/New project/CV" || exit 1
PATH="/Users/roudrakshdarbari/Documents/New project/CV/.tools/node/bin:/bin:/usr/bin:/usr/local/bin:$PATH" ./.tools/node/bin/npm run dev -- --host
