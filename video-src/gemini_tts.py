"""Text file (UTF-8) -> WAV with Gemini TTS. Usage: python gemini_tts.py in.txt out.wav [extra style]
Key: GEMINI_API_KEY (process env, else the Windows user env). Exit code 2 = quota used up (429); never retried."""
import base64, json, os, sys, urllib.error, urllib.request, wave

URL = "https://generativelanguage.googleapis.com/v1beta/interactions"


def api_key():
    key = os.environ.get("GEMINI_API_KEY")
    if not key and os.name == "nt":
        import winreg
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER, "Environment") as k:
                key = winreg.QueryValueEx(k, "GEMINI_API_KEY")[0]
        except OSError:
            pass
    return key or sys.exit("GEMINI_API_KEY is not set")


def audio_bytes(reply):
    parts = [c["data"] for s in reply.get("steps", []) if s.get("type") == "model_output"
             for c in s.get("content", []) if c.get("type") == "audio"]
    if not parts:
        sys.exit("no audio in the reply")
    return b"".join(base64.b64decode(p) for p in parts)


def save_wav(data, path):
    if data[:4] == b"RIFF":
        with open(path, "wb") as f:
            f.write(data)
    else:  # headerless PCM: 24 kHz mono 16-bit
        with wave.open(path, "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(data)


def main(src, out, extra=""):
    text = open(src, encoding="utf-8").read().strip()
    body = {
        "model": "gemini-3.8-flash-tts",
        "input": [{"type": "user_input", "content": [{
            "type": "text", "text": text,
            "annotations": [{"type": "speech_metadata", "style": "natural Egyptian Arabic, warm and friendly" + extra}]}]}],
        "response_format": {"type": "audio"},
        "generation_config": {"speech_config": [{"voice": "Puck"}]},
    }
    req = urllib.request.Request(URL, json.dumps(body).encode(), {"x-goog-api-key": api_key(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            reply = json.load(r)
    except urllib.error.HTTPError as e:
        print(f"HTTP {e.code}: {e.read(400).decode('utf-8', 'replace')}", file=sys.stderr)
        sys.exit(2 if e.code == 429 else 1)
    save_wav(audio_bytes(reply), out)


if __name__ == "__main__":
    main(*sys.argv[1:4])
