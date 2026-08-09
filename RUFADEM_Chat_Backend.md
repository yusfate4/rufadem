# RUFADEM AI Chat — Backend Setup Guide

The frontend chat widget is ready. You just need a backend that:
- Receives messages from the browser
- Forwards them to Claude API
- Returns the reply

Choose the option that fits your stack.

---

## OPTION A — Laravel (Recommended — you already know this)

### 1. Install HTTP client (if not already)
```bash
composer require guzzlehttp/guzzle
```

### 2. Add to .env
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```
Get your key at: https://console.anthropic.com → API Keys

### 3. Create the controller
```bash
php artisan make:controller ChatController
```

Paste into `app/Http/Controllers/ChatController.php`:
```php
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class ChatController extends Controller
{
    public function reply(Request $request)
    {
        $messages = $request->input('messages', []);
        $system   = $request->input('system', '');

        // Keep last 10 messages to stay within token limit
        $messages = array_slice($messages, -10);

        $response = Http::withHeaders([
            'x-api-key'         => env('ANTHROPIC_API_KEY'),
            'anthropic-version' => '2023-06-01',
            'Content-Type'      => 'application/json',
        ])->post('https://api.anthropic.com/v1/messages', [
            'model'      => 'claude-haiku-4-5-20251001',  // Fast + cheap
            'max_tokens' => 400,
            'system'     => $system,
            'messages'   => $messages,
        ]);

        if ($response->failed()) {
            return response()->json(['error' => 'AI unavailable'], 500);
        }

        $reply = $response->json('content.0.text');
        return response()->json(['reply' => $reply]);
    }
}
```

### 4. Add route to routes/api.php
```php
use App\Http\Controllers\ChatController;

Route::post('/chat', [ChatController::class, 'reply']);

// Allow CORS from your React frontend
Route::options('/chat', function() {
    return response('', 200)
        ->header('Access-Control-Allow-Origin', 'http://localhost:5173')
        ->header('Access-Control-Allow-Methods', 'POST')
        ->header('Access-Control-Allow-Headers', 'Content-Type');
});
```

### 5. Update CHAT_ENDPOINT in AIChat.jsx
```js
const CHAT_ENDPOINT = 'https://your-laravel-app.com/api/chat'
```

---

## OPTION B — Netlify Functions (if deploying to Netlify)

Create file: `netlify/functions/chat.js`

```js
const https = require('https')

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' }
  }

  const { messages, system } = JSON.parse(event.body)

  const payload = JSON.stringify({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 400,
    system,
    messages: messages.slice(-10),
  })

  return new Promise((resolve) => {
    const req = https.request({
      hostname: 'api.anthropic.com',
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      },
    }, (res) => {
      let data = ''
      res.on('data', chunk => data += chunk)
      res.on('end', () => {
        const parsed = JSON.parse(data)
        resolve({
          statusCode: 200,
          headers: { 'Access-Control-Allow-Origin': '*' },
          body: JSON.stringify({ reply: parsed.content?.[0]?.text }),
        })
      })
    })
    req.write(payload)
    req.end()
  })
}
```

Set env in Netlify dashboard: `ANTHROPIC_API_KEY = sk-ant-your-key`

Update CHAT_ENDPOINT in AIChat.jsx:
```js
const CHAT_ENDPOINT = '/.netlify/functions/chat'
```

---

## OPTION C — Quick local test (Dev only — never deploy this)

In AIChat.jsx, change:
```js
const USE_DIRECT_API = true
const DIRECT_API_KEY = 'sk-ant-your-key'  // Never commit this!
```

---

## Training the AI / Updating knowledge

All training happens in the SYSTEM_PROMPT inside AIChat.jsx.
It already contains all RUFADEM services, contact info, and response guidelines.

To update:
- Change a service description → edit SYSTEM_PROMPT
- Add pricing tiers → add to SYSTEM_PROMPT
- Add FAQs → add Q&A pairs to SYSTEM_PROMPT
- Change tone → edit the "HOW YOU RESPOND" section

No retraining, no uploads. Just edit the text and redeploy.

---

## Cost estimate (Claude Haiku)
- ~1,000 conversations/month ≈ $0.50–2.00
- Very affordable for a business website
