# server

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

To type check:

```bash
bun check
```

This project was created using `bun init` in bun v1.4.3. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.

import express from 'express';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';

const app = express();
app.use(express.json());

app.post('/api/chat', async (req, res) => {
const { messages } = req.body as { messages: UIMessage[] };

const result = streamText({
model: 'openai/gpt-4o',
instructions: 'You are a helpful assistant.',
messages: await convertToModelMessages(messages),
});

result.pipeUIMessageStreamToResponse(res);
});

app.listen(8080);

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useState } from 'react';

export function Chat() {
const { messages, sendMessage, status } = useChat({
transport: new DefaultChatTransport({
api: 'http://localhost:8080/api/chat',
}),
});

const [input, setInput] = useState('');

return (
<>
{messages.map(message => (
<div key={message.id}>
{message.role}:{' '}
{message.parts.map((part, i) =>
part.type === 'text' ? <span key={i}>{part.text}</span> : null,
)}
</div>
))}

      <form
        onSubmit={event => {
          event.preventDefault();
          if (input.trim()) {
            sendMessage({ text: input });
            setInput('');
          }
        }}
      >
        <input
          value={input}
          onChange={event => setInput(event.target.value)}
          disabled={status !== 'ready'}
        />
        <button type="submit" disabled={status !== 'ready'}>
          Send
        </button>
      </form>
    </>

);
}
