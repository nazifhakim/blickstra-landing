import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// The page is the Sample B mockup as static markup. Edit app/landing.html and app/globals.css.
const html = readFileSync(join(process.cwd(), 'app/landing.html'), 'utf8')

export default function Home() {
  return <div dangerouslySetInnerHTML={{ __html: html }} />
}
