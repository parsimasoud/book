import Link from 'next/link';
import React from 'react';

import { levelthree } from '../../../../../../../data/levelthree'; // import dictionary را برداشتم چون در کد زیر استفاده نشده
import {dictionary} from '../../../../../../../data/dicthree';
// این تابع async است چون params را با await دریافت می‌کنیم
export default async function PageReaderPage({ params }) {
  // دریافت همه پارامترهای مسیر
  const { bookId, chapterId, pageNumber } =await params; // در Server Component نیازی به await نیست

  // پیدا کردن کتاب و فصل مربوطه
  const book = levelthree.books.find(b => b.id === bookId);
  const chapter = book?.chapters.find(ch => ch.id === chapterId);

  // اگر کتاب یا فصل پیدا نشد، پیام خطا نمایش داده شود
  if (!book) {
    return <div className="p-8 text-red-500">کتاب یافت نشد!</div>;
  }
  if (!chapter) {
    return <div className="p-8 text-red-500">فصل یافت نشد!</div>;
  }

  // پیدا کردن صفحه مورد نظر بر اساس chapter.pages
  // صفحه باید در nested structure باشد
  const page = chapter.pages?.find(p => p.pageNumber === parseInt(pageNumber));

  // اگر صفحه پیدا نشد، پیام خطا نمایش داده شود
  if (!page) {
    return <div className="p-8 text-red-500">صفحه {pageNumber} یافت نشد!</div>;
  }

  // منطق هایلایت کردن کلمات (اگر dictionary را دوباره import کنید، این قسمت کار می‌کند)
  const HighlightedText = ({ text }) => {
    const words = text.split(/(\s+)/);
    return (
      <span>
        {words.map((word, index) => {
          const cleanedWord = word.toLowerCase().replace(/[.,!?;:]$/, '');
          if (dictionary[cleanedWord]) { // dictionary باید import شود
            return (
              <span 
                key={index}
                className="relative inline-block cursor-pointer group  border-b-2  border-dotted  border-blue-500">        
                {/* style={{ borderBottom: '2px dotted blue' }} */}
              
                {word}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-.1 px-3 py-1 bg-black text-blue-800 text-2xl  rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  {dictionary[cleanedWord]}
                </div>
              </span>
            );
          }
          return word;
        })}
      </span>
    );
  };

  // پیدا کردن صفحات دیگر همان فصل برای نمایش لینک ناوبری (قبلی/بعدی)
  // از chapter.pages استفاده می‌کنیم
  const chapterPages = chapter.pages ?? [];
  const currentPageIndex = chapterPages.findIndex(p => p.pageNumber === parseInt(pageNumber));
  
  const nextPageNumber = currentPageIndex < chapterPages.length - 1 ? chapterPages[currentPageIndex + 1].pageNumber : null;
  const prevPageNumber = currentPageIndex > 0 ? chapterPages[currentPageIndex - 1].pageNumber : null;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">{chapter.title}</h1>
      <h2 className="text-lg font-semibold mb-4">page: {pageNumber}</h2>
      
      <div className="min-h-[70vh] flex-col items-center justify-center px-4">
        {page.image && (
          <img
            src={page.image}
            alt={`page ${pageNumber}`}
            className="w-full max-w-3xl mx-auto rounded-lg shadow mb-8"
          />
        )}
        <div className="leading-relaxed mb-8 text-2xl ">
          {page.content.split("\n").map((line, index) => (
            <React.Fragment key={index}>
              {/* اگر dictionary را import کردید، HighlightedText را فعال کنید */}
              <HighlightedText text={line} />
              {/* {line} در حال حاضر فقط متن نمایش داده می‌شود */}
              <br />
            </React.Fragment>
          ))}
        </div>
      </div>
  
      {/* ناوبری صفحه */}
      <div className="flex justify-between mt-8">
        {prevPageNumber !== null ? (
          <Link 
            href={`/levelthree/books/${bookId}/chapters/${chapterId}/pages/${prevPageNumber}`}
            className="text-blue-500 hover:underline" // px-100 حذف شد
          >
             prev page
          </Link>
        ) : (
          <span></span>
        )}
        <Link href="/">Home</Link>
        {nextPageNumber !== null ? (
          <Link 
            href={`/levelthree/books/${bookId}/chapters/${chapterId}/pages/${nextPageNumber}`}
            className="text-blue-500 hover:underline" // pr-100 حذف شد
          >
            next page
          </Link>
        ) : (
          
          <Link href={`/levelthree/books/${bookId}`}><span className="text-blue-500">End of the chapter.</span></Link>
        )}
      </div>
    </div>
  );
}
