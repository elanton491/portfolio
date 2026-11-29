import { readFile } from 'node:fs/promises'

import { checkSiteHealth } from './checkSiteHealth.ts'

export { checkSiteHealth }

if (import.meta.main) {
  try {
    const configPath = process.argv[2] ?? new URL('./targets.json', import.meta.url)
    const config = JSON.parse(await readFile(configPath, 'utf8'))
    const report = await checkSiteHealth(config)
    console.log(JSON.stringify(report, null, 2))
    process.exitCode = report.healthy ? 0 : 1
  } catch (error) {
    console.error(error.message)
    process.exitCode = 2
  }
}
