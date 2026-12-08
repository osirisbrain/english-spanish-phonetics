#!/usr/bin/env python3
"""Example: Respell English sentences into readable Spanish phonetics using the Ma' Montra 4,901-word open dataset."""
import json, re
from pathlib import Path

LEX = json.loads((Path(__file__).resolve().parent.parent / "data/english_spanish_phonetics_4901.json").read_text(encoding="utf-8"))

def respell(sentence: str) -> str:
    out = []
    for tok in sentence.split():
        m = re.match(r"^([^A-Za-z0-9']*)([A-Za-z0-9'-]+(?:'[A-Za-z]+)?)([^A-Za-z0-9']*)$", tok)
        if not m:
            out.append(tok)
            continue
        lead, core, trail = m.groups()
        out.append(f"{lead}{LEX.get(core.lower(), core.upper())}{trail}")
    return " ".join(out)

if __name__ == "__main__":
    sample = "I have an interview at the restaurant on Wednesday."
    print("EN:", sample)
    print("ES:", respell(sample))
