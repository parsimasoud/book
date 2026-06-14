import Link from 'next/link';
import { levelthree } from "@/app/data/levelthree";

export default function levelthreePage() {
    const { books } = levelthree;
  return (
    <div className="p-8">
      <div className="grid grid-cols-4 gap-20 ">
        {books.map((book) => (
          <Link href={`/levelthree/books/${book.id}`} key={book.id} className="border p-4 rounded-lg">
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