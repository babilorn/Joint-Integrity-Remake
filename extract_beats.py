import base64
import concurrent.futures
import json
import os
import urllib.request
from pathlib import Path

ROOT = Path(r"C:\Users\PC\.gemini\antigravity\scratch\joint-integrity-remake")
AUDIO_DIR = ROOT / "public" / "audio_full"

def get_api_key() -> str:
    for line in (ROOT / ".env").read_text(encoding="utf-8").splitlines():
        if line.strip().startswith("GEMINI_API_KEY="):
            return line.strip().split("=", 1)[1].strip()
    raise RuntimeError("GEMINI_API_KEY missing in .env")

SCENE_CUES = {
    "s02_case_study": {
        "case1": "when narrator starts talking about Case 1 'Heat Exchanger E-1606'",
        "case2": "when narrator starts talking about Case 2 'GC4TA2019'",
    },
    "s03_roadmap_roles": {
        "step1": "when narrator says 'Up Skill'",
        "step2": "when narrator says 'ลดความผิดพลาด'",
        "step3": "when narrator says 'Flange Assurance'",
        "step4": "when narrator says 'Zero Leak'",
        "roles": "when narrator starts listing the 3 roles 'Contractor Flange Assembly'",
        "topics": "when narrator starts listing the 5 topics 'Alignment, Gasket'",
    },
    "s04_standards": {
        "b165": "when narrator says 'ASME B16.5'",
        "b1647": "when narrator says 'ASME B16.47'",
        "series_ab": "when narrator says 'Series A'",
    },
    "s05_flange_types": {
        "wn": "when narrator says 'Welding Neck' or 'แบบแรก'",
        "so": "when narrator says 'Slip-On' or 'แบบที่สอง'",
        "sw": "when narrator says 'Socket Weld' or 'แบบที่สาม'",
        "th": "when narrator says 'Threaded' or 'แบบที่สี่'",
        "bl": "when narrator says 'Blind Flange' or 'แบบที่ห้า'",
    },
    "s06_flange_faces": {
        "rf": "when narrator says 'Raised Face' or 'แบบแรก'",
        "ff": "when narrator says 'Flat Face' or 'แบบที่สอง'",
        "rtj": "when narrator says 'Ring Type Joint' or 'แบบที่สาม'",
    },
    "s07_flange_code": {
        "t0": "when narrator says 'ตราผู้ผลิต'",
        "t1": "when narrator says 'ขนาดหน้าแปลน 10 นิ้ว'",
        "t2": "when narrator says 'ชนิดหน้าแปลนและหน้าสัมผัส WN RTJ'",
        "t3": "when narrator says 'ระดับความดัน Class 900'",
        "t4": "when narrator says 'ความหนาท่อ XS'",
        "t5": "when narrator says 'มาตรฐาน ASME B16.5'",
        "t6": "when narrator says 'สเปกวัสดุ'",
    },
    "s08_alignment_overview": {
        "p1": "when narrator says 'หนึ่ง Centerline'",
        "p2": "when narrator says 'สอง Parallelism'",
        "p3": "when narrator says 'สาม Rotational Two-Hole'",
        "p4": "when narrator says 'สี่ Flange Gap'",
    },
    "s09_two_hole": {
        "align_start": "when narrator says '3 มิลลิเมตร' or starts explaining checking with a square",
        "align_done": "when narrator says 'สอดสตัดโบลต์' (bolt insertion)",
    },
    "s10_flange_gap": {
        "close_start": "when narrator says '3 มิลลิเมตร'",
        "close_done": "when narrator says 'บีบอัด' (gasket compression)",
    },
    "s11_surface_cleaning": {
        "damage": "when narrator says 'Fingernail Test' or 'เทคนิคง่ายๆ'",
    },
    "s12_roughness_table": {
        "soft": "when narrator says 'Spiral Wound'",
        "metal": "when narrator says 'Metal Jacketed'",
        "defect": "when narrator says 'รอยหลุม' or 'Inspector'",
    },
    "s14_iso_drawing": {
        "explode": "when narrator says 'ขนาดหน้าแปลน' or 'Class Rating'",
        "job_owner": "when narrator says 'หากข้อมูลไม่ตรงกัน' or 'Job Owner'",
    },
    "s15_check_sheet": {
        "check_sheet": "when narrator says 'Flange Assembly Check Sheet'",
        "alignment_focus": "when narrator says 'Flange Alignment' or 'Joint Checker'",
    },
    "s16_centerline": {
        "four_angles": "when narrator says '4 มุม' or '90 องศา'",
        "val_05": "when narrator says '0.5 มิลลิเมตร' for the first time",
    },
    "s17_parallelism": {
        "align_start": "when narrator says '0.8 มิลลิเมตร'",
        "val_00": "when narrator says '0 มิลลิเมตร' for the first time",
        "passed": "when narrator says 'ผ่านเกณฑ์'",
    },
}

def analyze_scene(api_key: str, sid: str, cues: dict[str, str]) -> tuple[str, dict[str, float]]:
    mp3_bytes = (AUDIO_DIR / f"{sid}.mp3").read_bytes()
    b64 = base64.b64encode(mp3_bytes).decode("ascii")
    cue_lines = "\n".join(f'- "{k}": {v}' for k, v in cues.items())
    prompt = (
        "Listen carefully to this Thai industrial training narration audio.\n"
        "Return ONLY a valid JSON object (no markdown fences) mapping each key below to the EXACT "
        "timestamp in seconds (float, 1 decimal place) when the narrator begins speaking that cue:\n"
        f"{cue_lines}\n"
        "Be very precise to the actual audio timeline."
    )
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    body = {
        "contents": [{
            "parts": [
                {"inline_data": {"mime_type": "audio/mp3", "data": b64}},
                {"text": prompt},
            ]
        }],
        "generationConfig": {"responseMimeType": "application/json", "temperature": 0.0},
    }
    req = urllib.request.Request(url, data=json.dumps(body).encode("utf-8"), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=90) as resp:
        res = json.loads(resp.read().decode("utf-8"))
    raw = res["candidates"][0]["content"]["parts"][0]["text"].strip()
    parsed = json.loads(raw)
    # Coerce all values to float
    out = {k: round(float(parsed.get(k, 0.0)), 2) for k in cues}
    print(f"  {sid}: {out}", flush=True)
    return sid, out

def main():
    api_key = get_api_key()
    results = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(analyze_scene, api_key, sid, cues) for sid, cues in SCENE_CUES.items()]
        for f in concurrent.futures.as_completed(futs):
            sid, out = f.result()
            results[sid] = out

    ordered = {k: results[k] for k in SCENE_CUES}
    out_path = ROOT / "src" / "beats_full.json"
    out_path.write_text(json.dumps(ordered, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"\nSaved {out_path}")

if __name__ == "__main__":
    main()
