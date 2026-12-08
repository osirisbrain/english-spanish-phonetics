# English-Spanish CEFR Phonetic Pronunciation Dataset (4,901 Words)

Open-source linguistic dataset mapping **4,901 high-frequency CEFR English words (Pre-A1 to C2)** and **110 irregular verbs** to human-readable **Spanish phonetic respelling** (with stressed syllables in **UPPERCASE + Spanish accent mark**), built by [**Ma' Montra — Aprende Inglés Leyendo Cómo Suena**](https://mamontra.com/).

> **Try the live interactive tools (free, no signup):**
> - [Aprende Inglés Desde Cero — Guía Completa A1–C2](https://mamontra.com/aprender-ingles-desde-cero/)
> - [Convertidor Fonético Gratis (Inglés → Cómo Suena en Español)](https://mamontra.com/traductor-fonetico/)
> - [Test de Nivel de Inglés Gratis (20 preguntas CEFR)](https://mamontra.com/test-nivel-ingles/)
> - [110 Verbos Irregulares en Inglés con Audio y Fonética](https://mamontra.com/verbos-irregulares-en-ingles/)
> - [Diccionario de 639 Palabras: Cómo Se Pronuncian en Inglés](https://mamontra.com/como-se-pronuncia/)
> - [Estudio Original 2026: 8 Patrones de Errores de Pronunciación (4,901 palabras)](https://mamontra.com/estudio-errores-pronunciacion-ingles/)

---

## Why Spanish Phonetic Respelling?

Most Spanish speakers struggle to speak English not because of grammar, but because English orthography does not match spoken American English (`comfortable` → **`KÁMF-ta-bol`**, `Wednesday` → **`UÉNS-dei`**, `receipt` → **`ri-SÍT`**, `schedule` → **`SKÉ-yul`**). Standard IPA symbols (`/ˈkʌmftərbəl/`) require linguistics training that beginners lack.

Our respelling convention makes any English sentence immediately readable aloud by Spanish speakers:
- **Stressed syllable** in `UPPERCASE` with Spanish accent (`KÁMF-ta-bol`, `on-tre-pre-NÚR`)
- **Silent letters removed** (`island` → `ÁI-land`, `knife` → `NÁIF`, `receipt` → `ri-SÍT`)
- **Aspirated English H** written as soft `J` (`house` → `JÁUS`, `hungry` → `JÁN-gri`)
- **No phantom Spanish `e`** before `S + consonant` (`school` → `SKUL`, `squirrel` → `SKUÉ-rol`)

---

## Included Files

| File | Records | Description |
|---|---:|---|
| [`data/english_spanish_phonetics_4901.json`](data/english_spanish_phonetics_4901.json) | 4,901 | Key-value JSON map (`english_word -> spanish_phonetic`) |
| [`data/english_spanish_phonetics_4901.csv`](data/english_spanish_phonetics_4901.csv) | 4,901 | Tabular CSV with Hispanic pronunciation trap flags (`has_th`, `starts_s_cluster`, `has_gh`, `starts_h`) |
| [`data/irregular_verbs_110_phonetics.csv`](data/irregular_verbs_110_phonetics.csv) | 110 | Complete irregular verbs (Infinitive, Past Simple, Past Participle) with Spanish phonetics & memory groups (`AAA`, `ABB`, `ABA`, `ABC`) |
| [`js/respell.js`](js/respell.js) | — | Zero-dependency Node.js sentence respeller |
| [`examples/demo.py`](examples/demo.py) | — | Zero-dependency Python 3 sentence respeller |

---

## Quick Start

### Node.js
```bash
node js/respell.js "Are you comfortable with our Wednesday schedule?"
# EN: Are you comfortable with our Wednesday schedule?
# ES Phonetic: ar yu KÁMF-ta-bol uid áu-er UÉNS-dei SKÉ-yul?
```

### Python 3
```bash
python3 examples/demo.py
# EN: I have an interview at the restaurant on Wednesday.
# ES: ai jav an ÍN-ter-viu at de RÉS-to-rant on UÉNS-dei.
```

---

## Sample Entries

| English | Spanish Phonetic | Meaning | Interactive Audio Guide |
|---|---|---|---|
| `Squirrel` | **SKUÉ-rol** | Ardilla | [mamontra.com/como-se-pronuncia/squirrel/](https://mamontra.com/como-se-pronuncia/squirrel/) |
| `Comfortable` | **KÁMF-ta-bol** | Cómodo | [mamontra.com/como-se-pronuncia/comfortable/](https://mamontra.com/como-se-pronuncia/comfortable/) |
| `Entrepreneur` | **on-tre-pre-NÚR** | Emprendedor | [mamontra.com/como-se-pronuncia/entrepreneur/](https://mamontra.com/como-se-pronuncia/entrepreneur/) |
| `Wednesday` | **UÉNS-dei** | Miércoles | [mamontra.com/como-se-pronuncia/wednesday/](https://mamontra.com/como-se-pronuncia/wednesday/) |
| `Schedule` | **SKÉ-yul** | Horario | [mamontra.com/como-se-pronuncia/schedule/](https://mamontra.com/como-se-pronuncia/schedule/) |
| `Receipt` | **ri-SÍT** | Recibo | [mamontra.com/como-se-pronuncia/receipt/](https://mamontra.com/como-se-pronuncia/receipt/) |
| `Worcestershire` | **UÚS-ter-sher** | Salsa inglesa | [mamontra.com/como-se-pronuncia/worcestershire/](https://mamontra.com/como-se-pronuncia/worcestershire/) |

---

## About Ma' Montra (OsirisBrain)

[**Ma' Montra**](https://mamontra.com/) is a 100% offline iOS & Android English academy with **108 CEFR units (Pre-A1 to C2)**, **36 COPPA-safe Kids units**, **12 specialized career tracks**, and **1,262 broadcast-normalized human studio voices**.

- Website (Español): https://mamontra.com/
- Website (English): https://mamontra.com/en/
- Free English Academy Hub: https://mamontra.com/guia-de-ingles/
- License: MIT (see [`LICENSE`](LICENSE))
