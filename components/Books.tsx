import React from 'react';
import { portfolioData } from '../data';
import { Book } from '../types';

const BookCard: React.FC<{ book: Book }> = ({ book }) => {
  return (
    <div className="w-full max-w-3xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-1/3 w-full h-96 lg:h-auto">
          <img src={book.image} alt={book.title} className="w-full h-full object-cover" />
        </div>
        <div className="p-8 flex-1 flex flex-col gap-4">
          <h3 className="text-2xl md:text-3xl font-bold text-white">{book.title}</h3>
          {book.description && <p className="text-slate-300">{book.description}</p>}

          <div className="mt-auto">
            <a
              href={book.purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-full bg-cyan-500 text-slate-900 font-semibold uppercase tracking-widest hover:bg-cyan-400"
            >
              Buy Now
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const Books: React.FC = () => {
  const books = portfolioData.books || [];

  if (!books.length) return null;

  return (
    <div className="container mx-auto px-6 max-w-7xl">
      <div className="text-center md:text-left mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-2">
          Books
        </div>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Books & Publications</h2>
        <p className="text-slate-400 max-w-2xl text-lg">Notable publications and writings.</p>
      </div>

      <div className="flex flex-col gap-8">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default Books;
