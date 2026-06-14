import connectDB from "../../../../../../lib/mongodb";
import Page from "../../../../../../models/page";
import Link from "next/link";

export default async function ChapterPage({ params }) {
  await connectDB();

  const { bookId, chapterId } = await params;

  const pages = await Page.find({
    chapterId: chapterId,
  }).sort({ number: 1 }).lean();

  if (!pages || pages.length === 0) {
    return (
      <div>
        <h1>No pages found</h1>
        <p>Chapter ID: {chapterId}</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Pages</h1>

      {pages.map((page) => (
        <div key={page._id}>
          <Link
            href={`/levelone/books/${bookId}/chapters/${chapterId}/pages/${page.number}`}
          >
            <h2>Page {page.number}</h2>
          </Link>
        </div>
      ))}
    </div>
  );
}