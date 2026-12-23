#!/bin/sh
# sh add.sh <part number> <wav from AI Studio>: cut one recorded part into scenes, transcribe it, print what was heard.
# The part is kept as ai-studio/N.wav, so a later split does not cut finished parts again.
set -e
T=$(cd "$(dirname "$0")" && pwd)  # run it from the folder of the video the part belongs to
export PYTHONIOENCODING=utf8
ffprobe -v error -show_entries stream=sample_rate,channels,duration -of csv "$2"
cp "$2" "wav/g$1.wav"
python "$T/groups.py" split | grep -v missing
mv "wav/g$1.wav" "ai-studio/$1.wav"
python "$T/asr.py" --more; python "$T/recut.py"; python "$T/cmp.py"
python -c "
import json,sys
A=json.load(open('asr.json',encoding='utf8'))
for i in json.load(open('groups.json'))['groups'][int(sys.argv[1])-1]: print(i,A[str(i)][-1][2],' '.join(w[0] for w in A[str(i)]))" "$1"
