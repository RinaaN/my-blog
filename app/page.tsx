import { getPosts } from "@/lib/queries";

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <main style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>
        Blog Posts
      </h1>

      <ul>
        {posts.map((post: any) => (
          <li key={post._id} style={{ marginBottom: "16px" }}>
            <strong>{post.title}</strong>
          </li>
        ))}
      </ul>
    </main>
  );
}
