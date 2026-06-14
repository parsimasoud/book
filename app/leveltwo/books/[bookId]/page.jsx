
import Link from 'next/link';
import {leveltwo} from "../../../data/leveltwo"

// توجه کن که params را به صورت await دریافت می‌کنیم
export default async function ChaptersPage({ params }) {
  // حل کردن Promise برای پارامترها
  const { bookId } = await params;
  
  
  // فیلتر کردن فصل‌ها با استفاده از bookId که اکنون مقدار واقعی دارد
  const book = leveltwo.books.find((b) => b.id === bookId);
const chapters = book?.chapters ?? [];  

  return (
    <div className="p-8">
       <h2 className="mt-2 font-bold pt-4 text-2xl">{book.title}</h2>
            {book.author && (<h2 className="mt-2 font-bold text-2xl"> Arthor: {book.author}</h2>
            )}
      <h1 className="text-2xl font-bold mb-6">chapters</h1>
      
      {chapters.length > 0 ? (
        <div className='flex'>
          <div className="space-y-4">
          {chapters.map(ch => (
            <Link 
              href={`/leveltwo/books/${bookId}/chapters/${ch.id}`} 
              key={ch.id} 
              className="block p-4  rounded-lg hover:bg-blue-300 transition"
            >
              {ch.title}
            </Link>
          ))}
        </div>
      {book.pic &&(        <img src={book.pic} alt={book.title} className="w-180 h-full object-cover pl-4" />
)}
                   </div>
      ) : (
        <p className="text-gray-500">فصلی برای این کتاب یافت نشد (ID: {bookId})</p>
      )}
    </div>
  );
}
