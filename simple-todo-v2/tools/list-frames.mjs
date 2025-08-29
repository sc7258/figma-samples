import fs from 'node:fs/promises'
import path from 'node:path'

const defaultCandidates = [
  'web/design/file.json',
  'design/file.json',
]

let fileArg = process.argv[2]
if (!fileArg) {
  for (const c of defaultCandidates) {
    try {
      await fs.access(path.resolve(process.cwd(), c))
      fileArg = c
      break
    } catch {}
  }
}
fileArg = fileArg || 'design/file.json'

async function main() {
  const p = path.resolve(process.cwd(), fileArg)
  const raw = await fs.readFile(p, 'utf8')
  const data = JSON.parse(raw)
  const out = []

  function walk(node, trail = []) {
    const name = node.name || node.id
    const nextTrail = node.type && node.type !== 'DOCUMENT' ? [...trail, name] : trail
    if (node.type === 'FRAME') {
      out.push({ id: node.id, name: node.name || '', path: nextTrail.join(' / ') })
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) walk(child, nextTrail)
    }
  }

  walk(data.document, [])

  // Sort: top-level frames first, then by name
  out.sort((a, b) => a.path.localeCompare(b.path))

  for (const f of out) {
    console.log(`${f.id}\t${f.path}`)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
