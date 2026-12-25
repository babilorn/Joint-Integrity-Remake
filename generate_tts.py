import asyncio
import json
import os
import subprocess
import time
import edge_tts

BASE = r"C:\Users\PC\.gemini\antigravity\scratch\joint-integrity-remake"

async def synth_edge(text: str, voice: str, out_mp3: str) -> bool:
    for attempt in range(3):
        try:
            comm = edge_tts.Communicate(text=text, voice=voice)
            await comm.save(out_mp3)
            if os.path.exists(out_mp3) and os.path.getsize(out_mp3) > 1000:
                return True
        except Exception as e:
            print(f"  edge-tts attempt {attempt+1} failed: {e}")
            await asyncio.sleep(2.5)
    return False

def synth_gtts(text: str, out_mp3: str):
    from gtts import gTTS
    tts = gTTS(text=text, lang="th", slow=False)
    tts.save(out_mp3)

async def main():
    with open(os.path.join(BASE, "script.json"), "r", encoding="utf-8") as f:
        data = json.load(f)

    out_dir = os.path.join(BASE, "public", "audio")
    os.makedirs(out_dir, exist_ok=True)

    # Clean up test files
    for fname in os.listdir(out_dir):
        if fname.startswith("t") or fname.startswith("s1_ps"):
            try:
                os.remove(os.path.join(out_dir, fname))
            except OSError:
                pass

    timings = []
    for s in data["scenes"]:
        out_mp3 = os.path.join(out_dir, f"{s['id']}.mp3")
        text = s["narration"]
        print(f"Synthesizing {s['id']}...")
        ok = await synth_edge(text, data["voice"], out_mp3)
        engine = "edge-tts"
        if not ok:
            print(f"  Falling back to gTTS for {s['id']}...")
            synth_gtts(text, out_mp3)
            engine = "gTTS"

        # Normalize to consistent 48kHz stereo MP3 + subtle loudness polish
        norm_mp3 = os.path.join(out_dir, f"{s['id']}_norm.mp3")
        subprocess.run(
            [
                "ffmpeg", "-y", "-i", out_mp3,
                "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
                "-ar", "48000", "-ac", "2", "-b:a", "192k",
                norm_mp3,
            ],
            capture_output=True,
            check=True,
        )
        os.replace(norm_mp3, out_mp3)

        # Measure duration via ffmpeg
        res = subprocess.run(["ffmpeg", "-i", out_mp3], capture_output=True, text=True)
        dur = 0.0
        for line in res.stderr.splitlines():
            if "Duration:" in line:
                t = line.split("Duration:")[1].split(",")[0].strip()
                h, m, sec = t.split(":")
                dur = int(h) * 3600 + int(m) * 60 + float(sec)
                break

        pad = 1.8 if s["id"] == "scene6_parallelism" else 1.2
        frames = int(round((dur + pad) * 30))
        timings.append({
            "id": s["id"],
            "title": s["title"],
            "subtitle": s["subtitle"],
            "audioFile": f"audio/{s['id']}.mp3",
            "audioDurationSec": round(dur, 3),
            "durationInFrames": frames,
            "engine": engine,
        })
        print(f"  OK ({engine}): audio={dur:.2f}s -> {frames} frames ({frames/30:.2f}s)")
        await asyncio.sleep(1.5)

    with open(os.path.join(BASE, "src", "timings.json"), "w", encoding="utf-8") as f:
        json.dump(timings, f, indent=2, ensure_ascii=False)
    print("TOTAL_FRAMES:", sum(t["durationInFrames"] for t in timings))

if __name__ == "__main__":
    asyncio.run(main())
