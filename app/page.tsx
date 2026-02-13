import { client } from "./lib/sanity";

async function getPosts() {
  return client.fetch(`*[_type == "post"]{
    _id,
    title,
    slug
  }`);
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-5">Blog Posts</h1>
      {posts.map((post: any) => (
        <div key={post._id}>
          <h2 className="text-xl">{post.title}</h2>
        </div>
      ))}
    </main>
  );
}
