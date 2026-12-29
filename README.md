# Artist Nationality Finder

Search for an artist or celebrity and see where they're from, with their age, occupation and photo when available.

**Live demo:** https://nationality-finder-five.vercel.app/

![The search page, with a search box and a Discover Celebrity button](docs/screenshot.png)

## Features

- Search by name, with suggestions for popular artists
- Loading state while a search runs
- Last eight searches saved in the browser
- GraphQL API that falls back to other sources when one has no answer

## Built with

- **Client:** Next.js 16, React 19, Apollo Client, Tailwind CSS, Framer Motion
- **Server:** Node.js, Apollo Server, GraphQL
- **Hosting:** Vercel, with the client and server deployed separately

## How a search works

The server has one query, `getNationality`. It cleans up the name, then tries each source in order:

1. A small built-in list for a few popular artists
2. [API Ninjas](https://api-ninjas.com/) for celebrity details, with a photo from Wikipedia
3. [MusicBrainz](https://musicbrainz.org/) for musicians
4. [Nationalize.io](https://nationalize.io/), which guesses a nationality from the first name

## Run it locally

You need Node.js and a free API Ninjas key. Without the key, the server skips that source.

```bash
git clone https://github.com/itohansan/nationality-finder.git
cd nationality-finder
```

**Server**

Create `server/.env.local`:

```bash
API_NINJAS_KEY=
```

```bash
cd server
npm install
npm run dev
```

The server runs at http://localhost:4000.

**Client**

In a second terminal, from the project root:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:3000. The client uses the local server by default. To use another one, set `NEXT_PUBLIC_GRAPHQL_URL` in `client/.env.local`.

## Example query

```graphql
query {
  getNationality(name: "Rema") {
    fullName
    nationality
    age
    occupation
  }
}
```

## Known issues

- A single name can return someone else who shares it. Full names are more reliable.
- Results from Nationalize.io are guesses, and the page doesn't mark them as guesses yet.
- Failed searches don't show an error message.
- There are no automated tests.
