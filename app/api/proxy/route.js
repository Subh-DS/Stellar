export async function GET() {
  return Response.json(
    {
      ok: false,
      message:
        "API proxy not configured. Wire this to your backend when ready (frontend-only MVP).",
    },
    { status: 501 }
  );
}

export async function POST() {
  return GET();
}
