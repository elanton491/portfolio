import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'

import { checkSiteHealth } from '../src/service/site-health.mjs'

const config = JSON.parse(await readFile(new URL('../src/service/targets.json', import.meta.url), 'utf8'))
const port = Number(process.env.PORT ?? 3001)

const server = createServer(async (request, response) => {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.setHeader('Cache-Control', 'no-store')

  if (request.url?.split('?', 1)[0] !== '/api/site-health') {
    response.writeHead(404).end(JSON.stringify({ error: 'Not found' }))
    return
  }

  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' }).end(JSON.stringify({ error: 'Method not allowed' }))
    return
  }

  try {
    const report = await checkSiteHealth(config)
    response.writeHead(200).end(JSON.stringify(report))
  } catch (error) {
    console.error('Site health check failed:', error)
    response.writeHead(500).end(JSON.stringify({ error: 'Unable to check site health' }))
  }
})

server.listen(port, () => {
  console.log(`Site health API listening on port ${server.address().port}`)
})
