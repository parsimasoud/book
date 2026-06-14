import connectDB from "../../../../lib/mongodb";
import Chapter from "../../../../models/chapter";
import Book from "../../../../models/Book";
import Link from "next/link";
import mongoose from "mongoose";

export default async function BookPage({ params }) {
  await connectDB();

  const { bookId } =await params;

  const chapters = await Chapter.find({
    bookId: bookId, // 👈 فقط string ساده
  }).lean();
  const book = await Book.findById(bookId).lean();  

  if (chapters.length === 0) {
    return (
      <div>
        <h1>No chapter found</h1>
        <p>Book ID: {bookId}</p>
      </div>
    );
  }
  return (
    <div className="flex">
      <div>
      <h1>{book.title}</h1>
      <h1>author : {book.author}</h1>



      <h1>Chapters</h1>

      {chapters.map((chapter) => (
        <div key={chapter._id}>

          <Link href={`/levelone/books/${bookId}/chapters/${chapter._id}`}>
            <h2>{chapter.title}</h2>
            
          </Link>
        </div>
      ))}
      </div>
{book.pic && (
  <img
    src={book.pic}
    alt={book.title}
    className="w-180 h-full object-cover pl-4"
  />
)}      </div>
  );
}