import connectDB from "../../lib/mongodb";
import Book from "../../models/Book";
import Link from "next/link";

export default async function LevelOnePage() {
  await connectDB();

  const books = await Book.find({ level: "easy" }).lean();

  return (
    <div className="p-8">
      <h1 className="text-3xl mb-8">Easy Books 📚</h1>

      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        <div className="grid grid-cols-4 gap-6">
          {books.map((book) => (
  <Link
    key={book._id}
    href={`/levelone/books/${book._id}`}
  >
    <div className="border p-4 rounded-lg cursor-pointer">
      <img src={book.image} alt={book.title} />
    
    </div>
  </Link>
))}
        </div>
      )}
    </div>
  );
}
// import connectDB from "../../lib/mongodb";
// import Book from "../../models/Book";
// export default async function LevelOnePage() {
//   await connectDB();

//   const books = await Book.find();
//   console.log(books);

//   return (
//     <div>
//       ...
//     </div>
//   );
// }