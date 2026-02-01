const express = require('express')
const bodyParser = require('body-parser')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(bodyParser.json())

const SESSIONS_DIR = path.join(__dirname, '..', 'sessions')
if (!fs.existsSync(SESSIONS_DIR)) fs.mkdirSync(SESSIONS_DIR, { recursive: true })

app.post('/sessions', (req, res) => {
  const session = req.body
  if (!session || !session.id) return res.status(400).send({ error: 'missing id' })
  const file = path.join(SESSIONS_DIR, session.id + '.json')
  fs.writeFileSync(file, JSON.stringify(session, null, 2))
  res.send({ ok: true, file })
})

app.get('/sessions/:id', (req, res) => {
  const file = path.join(SESSIONS_DIR, req.params.id + '.json')
  if (!fs.existsSync(file)) return res.status(404).send({ error: 'not found' })
  res.sendFile(file)
})

app.use('/', express.static(path.join(__dirname, '..', 'static')))

app.get('/donate', (req, res) => {
  // Provide sponsor/donation links (placeholders)
  res.json({
    sponsors: [
      { platform: 'github', url: 'https://github.com/sponsors/20121113jp' },
      { platform: 'ko-fi', url: 'https://ko-fi.com/yourpage' },
      { platform: 'opencollective', url: 'https://opencollective.com/yourpage' }
    ]
  })
})

app.listen(3000, () => console.log('Code-Player server listening on :3000'))
