# MeetAI

MeetAI is a modern web application that enables AI-powered meetings and conversations. Create, manage, and enhance your meetings with intelligent AI agents.

**Live:** <https://meetai.jagratarora.com>

## Demo video (3 minutes, with sound)

[![MeetAI demo video: an AI agent answering in a live call, then the summary, transcript and Ask AI, 3 minutes, with sound](docs/demo-video.jpg)](https://www.jagratarora.com/videos/meetai-demo.mp4)

Recorded by a Playwright script against the live site: a new account makes an agent and a meeting,
asks the agent a question in a call, and reads the summary afterwards. The narrator is a local
text-to-speech voice (Piper) reading the captions, and so is the question asked in the call; the
agent's answer is its real voice, recorded from the call. The wait for the summary is cut.

## Features

- 🤖 **AI Agents**: Create and customize AI agents with specific instructions for different meeting purposes
- 📅 **Meeting Management**: Schedule, track, and manage meetings with AI agents
- 🎥 **Video Integration**: Built-in video conferencing capabilities using Stream Video
- 💬 **Chat Support**: Real-time chat functionality using Stream Chat
- 📝 **Meeting Records**: Access meeting transcripts, recordings, and AI-generated summaries
- 🔐 **Authentication**: Secure user authentication and session management
- 💾 **Database**: PostgreSQL database with Drizzle ORM for data management

## Getting Started

1. Clone the repository
2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up your environment variables (`.env` file):

```env
# Database
DATABASE_URL=your_database_url

# Auth
AUTH_SECRET=your_auth_secret

# Stream
STREAM_API_KEY=your_stream_api_key
STREAM_API_SECRET=your_stream_secret

# Other configurations...
```

4. Push the database schema:

```bash
npm run db:push
```

5. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) with React 19
- **Database**: PostgreSQL with [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication**: [@polar-sh/better-auth](https://github.com/polarsource/polar)
- **Video/Chat**: [Stream](https://getstream.io/)
- **Styling**: Tailwind CSS with [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [TanStack Query](https://tanstack.com/query)
