const fs = require('fs')
const path = require('path')

const srcDir = path.resolve(__dirname, '..', 'gallery')
const destDir = path.resolve(__dirname, '..', 'public', 'gallery')

if (!fs.existsSync(srcDir)) {
  console.error('Source gallery directory not found:', srcDir)
  process.exit(1)
}

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true })

const files = fs.readdirSync(srcDir).filter((f) => fs.statSync(path.join(srcDir, f)).isFile())
let copied = 0
for (const f of files) {
  const s = path.join(srcDir, f)
  const d = path.join(destDir, f)
  try {
    fs.copyFileSync(s, d)
    copied++
  } catch (err) {
    console.error('Failed to copy', s, '->', d, err)
  }
}

// generate manifest.json listing files and simple labels
const manifest = files.map((f) => {
  const lower = f.toLowerCase()
  let label = 'Cleaning'
  if (lower.includes('office')) label = 'Office Cleaning'
  else if (lower.includes('home')) label = 'Home Cleaning'
  else if (lower.includes('deep')) label = 'Deep Cleaning'
  else if (lower.includes('garbage') || lower.includes('trash')) label = 'Garbage Area Cleaning'
  return { file: f, label }
})

try {
  fs.writeFileSync(path.join(destDir, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8')
  console.log('Wrote manifest.json with', manifest.length, 'entries')
} catch (err) {
  console.error('Failed to write manifest.json', err)
}

console.log(`Copied ${copied} files from ${srcDir} to ${destDir}`)
