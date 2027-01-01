// Stops the build when a claim that we removed comes back.
// Usage: node scripts/check-claims.mjs [folder]   (default: this project)
// It reads text files only. PDFs and pictures must be checked by eye.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(process.argv[2] ?? fileURLToPath(new URL('..', import.meta.url)))
const TARGETS = ['src', 'public', 'README.md', 'index.html']

// "less than", also as written in HTML and in links
const LT = '(?:<|&lt;|%3C|under |less than )\\s*(?:<strong>)?\\s*'
const BLOCKED = [
  ['28.4: fixed value in the AutoGuard code, not measured', /(?<![\d.])28\.4(?!\d|px|r?em)/],
  ['98.6: fixed value in the AutoGuard code, not measured', /(?<![\d.])98\.6(?!\d|px|r?em)/],
  ['70.2%: the difference of the two fixed values', /(?<![\d.])70\.2\s*%/],
  ['Grade A+: not measured', /grade a\+/i],
  ['run time under 30 seconds: not measured', new RegExp(`${LT}30[\\s-]*s(?:ec(?:ond)?s?)?\\b`, 'i')],
  ['50+ attacks: the code has a small fixed set', /50\+\s+(?:\S+\s+){0,3}(?:attacks?|vectors?|probes?)/i],
  ['100% coverage or 100% passing: say "21 automated tests"', /100(?:%25|%)(?:\s|%20|\)|\*)*(?:automated |test |type )*(?:coverage|pass)/i],
  ['21/21 (100%): say "21 automated tests"', /21\s*\/\s*21/],
  ['14 / 14 tests: old number', /14\s*\/\s*14/],
  ['PDPA compliance: not true for SmartFlow', /100(?:%25|%)\s*PDPA|PDPA[\s-]*complian/i],
  ['Zero-PII: not true for SmartFlow', /zero[\s-]*pii/i],
  ['client-side masking: not true for SmartFlow', /client[\s-]side/i],
  ['under 15 seconds: not measured', new RegExp(`${LT}15[\\s-]*s(?:ec(?:ond)?s?)?\\b`, 'i')],
  ['CSV: SmartFlow reads PDF and Excel only', /\bcsv\b/i],
  ['Gemini 2.5: the SmartFlow app makes no AI calls', /gemini[\s-]*2\.5/i],
  ['Next.js: SmartFlow uses Vite', /next\.js/i],
  ['DistilBERT: KSIS-TEAPS uses TextBlob', /distil\s*bert/i],
  ['transformer-based: no project uses one', /transformer[\s-]based/i],
  ['Vite 6: the site uses Vite 8', /vite(?:\s|%20)*6(?![\d.])/i],
  ['100,000+ records: no proof on file', /100[\s,]?000\s*\+|100\s*k\s*\+/i],
  ['RakyatOS does not contact Semak Mule or NSRC 997', /semak mule api|cross[\s-]*(?:check|referenc)\w*.{0,80}(?:semak|997)|fraud registr/i],
  ['RakyatOS: the source check covers links, not every sentence', /100\s*%\s*(?:official|verified)|0\s*%\s*\(hard|(?:zero|0\s*%|anti)[\s-]*hallucination/i],
  ['RakyatOS has no vector store', /vector store/i],
  ['VaultPay: Intel SGX is emulated in software', /isolated intel sgx|intel sgx tee|sgx (?:hardware )?enclave/i],
  ['Predictive Maintenance 83% precision: no proof on file', /(?<![\d.])83\s*%/],
  ['RainToday scores: no saved run, random split', /(?<![\d.])(?:83\.15|77\.23|88\.33)/],
  ['leakage-safe: two notebooks fit steps before the split', /leakage[\s-]*safe/i],
  ['production-grade or production-ready: no live service to prove it', /production[\s-]*(?:grade|ready)/i],
  ['XGBoost: not in any project', /xgboost/i],
  ['NLTK: not in the Amazon notebook', /\bnltk\b/i],
  ['VaultPay: blocked payments are not in the ledger', /(?:each|every) decision/i],
  ['hackathon result: no proof on file', /\b(?:winners?|finalists?|champions?(?:hips?)?)\b/i],
]

function* filesIn(path) {
  if (statSync(path).isFile()) return yield path
  for (const name of readdirSync(path)) yield* filesIn(join(path, name))
}

const missing = TARGETS.filter((t) => !existsSync(join(root, t)))
if (missing.length) {
  console.error(`Claim check could not run in ${root}. Missing: ${missing.join(', ')}`)
  process.exit(2)
}

const hits = []
const pdfs = []
let checked = 0
for (const target of TARGETS) {
  for (const file of filesIn(join(root, target))) {
    const name = relative(root, file)
    if (/\.pdf$/i.test(name)) pdfs.push(name)
    const data = readFileSync(file)
    if (data.subarray(0, 8000).includes(0)) continue // picture, PDF or other binary file
    if (/\.pdf$/i.test(name)) continue
    checked += 1
    data.toString('utf8').split('\n').forEach((line, i) => {
      for (const [why, pattern] of BLOCKED) {
        if (pattern.test(line)) hits.push(`${name}:${i + 1}  ${why}`)
      }
    })
  }
}

if (hits.length) {
  console.error(`Claim check failed. ${hits.length} blocked claim(s):\n  ${hits.join('\n  ')}`)
  process.exit(1)
}
console.log(`Claim check passed: ${checked} text files. Not checked: ${pdfs.length} PDF files, read them by eye.`)
