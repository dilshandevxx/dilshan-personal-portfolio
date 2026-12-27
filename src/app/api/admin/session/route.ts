import { isAdmin, sameOrigin, signIn, signOut } from "../session";

export async function GET() {
  return Response.json({ signedIn: await isAdmin() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  const body = await req.json().catch(() => null);
  const signedIn = await signIn(body?.password);
  return Response.json({ signedIn }, { status: signedIn ? 200 : 401 });
}

export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  await signOut();
  return new Response(null, { status: 204 });
}
