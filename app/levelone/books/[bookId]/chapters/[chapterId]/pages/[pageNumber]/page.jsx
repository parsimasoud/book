import React from "react";
import connectDB from "../../../../../../../../lib/mongodb";
import Page from "../../../../../../../../models/page";
import Dictionary from "../../../../../../../../models/Dictionary";
import Link from "next/link";

export default async function PageDetail({ params }) {
  await connectDB();

  const { bookId, chapterId, pageNumber } = await params;

  const page = await Page.findOne({
    chapterId,
    number: Number(pageNumber),
  }).lean();

  if (!page) {
    return (
      <div>
        <h1>Page not found</h1>
      </div>
    );
  }

  // دریافت دیکشنری
  const dictionaryDoc = await Dictionary.findOne({
    level: "easy",
  }).lean();

  const dictionary = dictionaryDoc?.words || {};
 //
 const all = await Dictionary.find({});
 console.log("ALL DICT:", all);
  // صفحات فصل برای ناوبری
  const chapterPages = await Page.find({
    chapterId,
  })
    .sort({ number: 1 })
    .lean();

  const currentIndex = chapterPages.findIndex(
    (p) => p.number === Number(pageNumber)
  );

  const prevPage =
    currentIndex > 0 ? chapterPages[currentIndex - 1] : null;

  const nextPage =
    currentIndex < chapterPages.length - 1
      ? chapterPages[currentIndex + 1]
      : null;

  function HighlightedText({ text }) {
    const words = text.split(/(\s+)/);

    return (
      <span>
        {words.map((word, index) => {
          const cleanedWord = word
            .toLowerCase()
            .replace(/[.,!?;:]/g, "");

          if (dictionary[cleanedWord]) {
            return (
              <span
                key={index}
                className="relative inline-block cursor-pointer group border-b-2 border-dotted border-blue-500"
              >
                {word}

                <span
                  className="absolute bottom-full  left-1/2 -translate-x-1/2  mb-1  px-3 py-1 bg-black text-white rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 "
                >
                  {dictionary[cleanedWord]}
                </span>
              </span>
            );
          }

          return word;
        })}
      </span>
    );
  }
  const cleanContent = page.content.replace(/\\n/g, "\n");
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl mb-6">
        Page {page.number}
      </h1>

      {/* <div className="leading-relaxed text-2xl mb-10">
        {page.content.split("\n").map((line, index) => (
          <React.Fragment key={index}>
            <HighlightedText text={line} />
            <br />
          </React.Fragment>
        ))}
      </div> */}

        <div className="leading-8 text-2xl whitespace-pre-wrap">
          <HighlightedText text={cleanContent} />
        </div>
        <br />
        <br />
        <br />
        <br />
      <div className="flex justify-between">
        

        {prevPage ? (
          <Link
            href={`/levelone/books/${bookId}/chapters/${chapterId}/pages/${prevPage.number}`}
          >
            ← Prev Page
          </Link>
        ) : (
          <span />
        )}

        <Link href="/">Home</Link>

        {nextPage ? (
          <Link
            href={`/levelone/books/${bookId}/chapters/${chapterId}/pages/${nextPage.number}`}
          >
            Next Page →
          </Link>
        ) : (
          <Link href={`/levelone/books/${bookId}`}>
            End of Chapter
          </Link>
        )}
      </div>
    </div>
  );
}