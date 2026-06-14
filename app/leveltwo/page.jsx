
import Link from 'next/link';
import { leveltwo } from "@/app/data/leveltwo";

export default function leveltwoPage() {
    const { books } = leveltwo;
  return (
    <div className="p-8">
      <div className="grid grid-cols-4 gap-20 ">
        {leveltwo.books.map(book => (
          <Link href={`/leveltwo/books/${book.id}`} key={book.id} className="border p-4 rounded-lg">
            <img src={book.image} alt={book.title} className="w-full h-full" />
            {/* <h2 className="mt-2 font-bold pt-4">{book.title}</h2>
            {book.author && (<h2 className="mt-2 font-bold"> Arthor: {book.author}</h2>
)} */}
          </Link>
        ))}
      </div>
    </div>
  );
}
