import { mkdir, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'

const directory = process.env.PAYVANTA_INQUIRIES_DIR || join(homedir(), '.payvanta', 'inquiries')
const limits = { name: 100, email: 200, phone: 20, role: 40, message: 1500, topic: 10 }

export async function inquiries(request, response) {
  function reply(status) {
    response.writeHead(status, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify({ saved: status === 201 }))
  }
  if (request.method !== 'POST') return reply(405)
  if (request.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415)

  let body = ''
  request.setEncoding('utf8')
  for await (const chunk of request) {
    body += chunk
    if (body.length > 10000) return reply(413)
  }
  let input
  try {
    input = JSON.parse(body)
  } catch {
    return reply(400)
  }

  const inquiry = { received: new Date().toISOString() }
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof input?.[field] !== 'string') return reply(400)
    const value = input[field].trim()
    if ((!value && field !== 'phone') || value.length > limit) return reply(400)
    inquiry[field] = value
  }
  if (!/^[^\s@]+@[^\s@]+$/.test(inquiry.email)) return reply(400)
  if (inquiry.phone && !/^[+0-9 ()-]{7,20}$/.test(inquiry.phone)) return reply(400)

  try {
    await mkdir(directory, { recursive: true, mode: 0o700 })
    await writeFile(join(directory, randomUUID() + '.json'), JSON.stringify(inquiry, null, 2), {
      mode: 0o600, flag: 'wx',
    })
    reply(201)
  } catch {
    reply(500)
  }
}
