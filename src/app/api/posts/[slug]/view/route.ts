import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

/**
 * POST /api/posts/[slug]/view
 * Increments the view count for a post by 1.
 */
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const supabase = await createClient();
  const { slug } = await params;

  const { data: post, error: findError } = await supabase
    .from("posts")
    .select("id, view_count")
    .eq("slug", slug)
    .single();

  const postData = post as unknown as { id: string; view_count: number };

  if (findError || !postData) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const { error: updateError } = await supabase
    .from("posts")
    .update({ view_count: (postData.view_count ?? 0) + 1 } as never)
    .eq("id", postData.id);

  if (updateError) {
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
