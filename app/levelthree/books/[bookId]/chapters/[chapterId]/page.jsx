import Link from 'next/link';
import { levelthree } from '../../../../../data/levelthree';

export default async function NumberPage({ params }) {
  const { bookId, chapterId } = await params; // در Server Component معمولاً نیازی به await نیست

  const book = levelthree.books.find(b => b.id === bookId);
  const chapter = book?.chapters.find(ch => ch.id === chapterId);

  const pages = (chapter?.pages ?? []).sort(
    (a, b) => a.pageNumber - b.pageNumber
  );

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Pages</h1>

      {pages.length > 0 ? (
        <div className="space-y-4">
          {pages.map(p => (
            <Link
              key={p.pageNumber}
              href={`/levelthree/books/${bookId}/chapters/${chapterId}/pages/${p.pageNumber}`}
              className="block p-4 border rounded-lg hover:bg-blue-200 transition"
            >
              page {p.pageNumber}
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-500">
          صفحه‌ای برای این فصل یافت نشد (bookId: {bookId} - chapterId: {chapterId})
        </p>
      )}
    </div>
  );
}
