import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { BookOpen, Lock, Clock, ArrowLeft, ChevronRight, ChevronLeft, User as UserIcon } from 'lucide-react';

const Read: React.FC = () => {
  const { books, chapters } = useData();
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  const selectedBook = books.find(b => b.id === selectedBookId);
  const bookChapters = chapters.filter(c => c.bookId === selectedBookId);
  const selectedChapter = bookChapters.find(c => c.id === selectedChapterId);

  // Reset scroll when changing views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedBookId, selectedChapterId]);

  const handleNextChapter = () => {
    if (!selectedChapter) return;
    const currentIndex = bookChapters.findIndex(c => c.id === selectedChapter.id);
    const nextChapter = bookChapters[currentIndex + 1];
    if (nextChapter && nextChapter.available) {
      setSelectedChapterId(nextChapter.id);
    }
  };

  const handlePrevChapter = () => {
    if (!selectedChapter) return;
    const currentIndex = bookChapters.findIndex(c => c.id === selectedChapter.id);
    const prevChapter = bookChapters[currentIndex - 1];
    if (prevChapter && prevChapter.available) {
      setSelectedChapterId(prevChapter.id);
    }
  };

  const statusColors = {
    'In Progress': 'text-green-400 border-green-500/30',
    'Planning': 'text-orange-400 border-orange-500/30',
    'Completed': 'text-purple-400 border-purple-500/30',
    'Outlined': 'text-cyan-400 border-cyan-500/30',
    'Hiatus': 'text-gray-400 border-gray-500/30',
  };

  // --- View 1: Book Discovery ---
  if (!selectedBook) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <span className="text-pink-500 font-mono text-sm tracking-wider uppercase mb-2 block">Global Network</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">DISCOVER DATA STREAMS</h2>
          <div className="w-24 h-1 bg-pink-500 mx-auto shadow-[0_0_10px_#ec4899]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {books.map((book) => (
            <div
              key={book.id}
              onClick={() => setSelectedBookId(book.id)}
              className={`
                group cursor-pointer relative bg-[#111] border border-gray-800 p-6 flex flex-col
                hover:border-${book.accentColor}-500 transition-all duration-300 hover:-translate-y-1
                hover:shadow-[0_0_20px_rgba(0,0,0,0.3)]
              `}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`w-2 h-2 rounded-full bg-${book.accentColor}-500 shadow-[0_0_8px_currentColor]`} />
                <span className={`text-[10px] uppercase font-bold tracking-widest border px-2 py-1 rounded bg-black ${statusColors[book.status] || 'text-gray-400 border-gray-700'}`}>
                  {book.status}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors">
                {book.title}
              </h3>
              
              <div className="flex items-center gap-2 mb-4 text-gray-500 text-sm">
                <UserIcon size={12} />
                <span className="font-mono">{book.authorName}</span>
              </div>

              {book.series && (
                <p className={`text-xs font-mono text-${book.accentColor}-400 mb-6 uppercase tracking-wider`}>
                  {book.series}
                </p>
              )}

              <div className="mt-auto flex items-center justify-between text-gray-500 group-hover:text-white transition-colors">
                 <span className="text-sm font-mono">
                   {chapters.filter(c => c.bookId === book.id).length} Entries
                 </span>
                 <ChevronRight className={`transform group-hover:translate-x-1 transition-transform text-${book.accentColor}-500`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // --- View 3: Reader Interface ---
  if (selectedChapter) {
    const currentIndex = bookChapters.findIndex(c => c.id === selectedChapter.id);
    const hasNext = currentIndex < bookChapters.length - 1 && bookChapters[currentIndex + 1].available;
    const hasPrev = currentIndex > 0 && bookChapters[currentIndex - 1].available;

    return (
      <div className="container mx-auto px-6 py-12 max-w-3xl">
         {/* Reader Header */}
        <div className="mb-8 flex items-center justify-between">
           <button 
            onClick={() => setSelectedChapterId(null)}
            className="group flex items-center gap-2 text-gray-500 hover:text-white transition-colors"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-mono uppercase tracking-wider text-xs md:text-sm">Back to Index</span>
          </button>
          
          <span className={`font-mono text-xs uppercase tracking-widest text-${selectedBook.accentColor}-500`}>
             {selectedBook.title}
          </span>
        </div>

        {/* Chapter Header */}
        <div className="text-center mb-12 pb-8 border-b border-gray-900">
           <p className="font-mono text-gray-500 mb-2 uppercase tracking-widest text-sm">
             Chapter {selectedChapter.number.toString().padStart(2, '0')}
           </p>
           <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{selectedChapter.title}</h1>
           <div className="flex justify-center gap-4 text-xs font-mono text-gray-600">
             <span>{selectedChapter.date}</span>
             <span>|</span>
             <span>{selectedChapter.wordCount} words</span>
             <span className="text-gray-500">by {selectedBook.authorName}</span>
           </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert prose-lg max-w-none mb-20 text-gray-300 leading-loose selection:bg-pink-500 selection:text-white">
          {selectedChapter.content.map((paragraph, idx) => (
             <p key={idx} className="mb-6">{paragraph}</p>
          ))}
        </div>

        {/* Reader Footer / Navigation */}
        <div className="border-t border-gray-900 pt-12 flex items-center justify-between">
          <button 
             onClick={handlePrevChapter}
             disabled={!hasPrev}
             className={`
               flex items-center gap-4 group px-4 py-2
               ${!hasPrev ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#111] cursor-pointer'}
             `}
          >
             <ChevronLeft size={24} className={hasPrev ? `group-hover:text-${selectedBook.accentColor}-500 transition-colors` : ''} />
             <div className="text-left hidden md:block">
               <p className="text-xs text-gray-500 font-mono uppercase">Previous</p>
               {hasPrev && <p className="text-sm font-bold">{bookChapters[currentIndex - 1].title}</p>}
             </div>
          </button>

          <div className="h-8 w-px bg-gray-900" />

          <button 
             onClick={handleNextChapter}
             disabled={!hasNext}
             className={`
               flex items-center gap-4 group px-4 py-2
               ${!hasNext ? 'opacity-30 cursor-not-allowed' : 'hover:bg-[#111] cursor-pointer'}
             `}
          >
             <div className="text-right hidden md:block">
               <p className="text-xs text-gray-500 font-mono uppercase">Next</p>
               {hasNext && <p className="text-sm font-bold">{bookChapters[currentIndex + 1].title}</p>}
             </div>
             <ChevronRight size={24} className={hasNext ? `group-hover:text-${selectedBook.accentColor}-500 transition-colors` : ''} />
          </button>
        </div>
      </div>
    );
  }

  // --- View 2: Chapter List ---
  return (
    <div className="container mx-auto px-6 py-12 max-w-4xl">
      <button 
        onClick={() => setSelectedBookId(null)}
        className="group flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="font-mono uppercase tracking-wider text-sm">Return to Discovery</span>
      </button>

      <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
        <div>
          {selectedBook.series && (
            <span className={`text-${selectedBook.accentColor}-500 font-mono text-sm tracking-wider uppercase mb-2 block`}>
              {selectedBook.series}
            </span>
          )}
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{selectedBook.title}</h2>
          <p className="text-gray-500 font-mono text-sm">Author: <span className="text-white">{selectedBook.authorName}</span></p>
        </div>
        <div className="mt-4 md:mt-0">
          <p className="text-gray-400 text-right font-mono text-sm">
            Status: <span className="text-white">{selectedBook.status}</span>
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {bookChapters.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-800 rounded">
            <p className="text-gray-500 font-mono">No data entries found for this encryption key.</p>
          </div>
        ) : (
          bookChapters.map((chapter) => (
            <div 
              key={chapter.id}
              onClick={() => chapter.available && setSelectedChapterId(chapter.id)}
              className={`
                group relative bg-[#111] border border-gray-800 p-6 flex items-center justify-between
                transition-all duration-300
                ${chapter.available ? `hover:border-${selectedBook.accentColor}-500 cursor-pointer hover:bg-[#151515]` : 'opacity-60 cursor-not-allowed'}
              `}
            >
              <div className="flex items-center gap-6">
                <span className={`
                  text-3xl font-bold font-mono w-16
                  ${chapter.available ? `text-${selectedBook.accentColor}-500 group-hover:text-${selectedBook.accentColor}-400` : 'text-gray-700'}
                `}>
                  {chapter.number.toString().padStart(2, '0')}
                </span>
                
                <div>
                  <h3 className={`text-xl font-medium ${chapter.available ? 'text-white' : 'text-gray-500'}`}>
                    {chapter.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-2 text-xs font-mono text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock size={12} /> {chapter.date}
                    </span>
                    <span>{chapter.wordCount} words</span>
                  </div>
                </div>
              </div>

              <div>
                {chapter.available ? (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-green-500 border border-green-500/30 px-2 py-1 rounded bg-green-950/20">
                      Available
                    </span>
                    <BookOpen className="text-gray-600 group-hover:text-white transition-colors" size={20} />
                  </div>
                ) : (
                  <Lock className="text-gray-700" size={20} />
                )}
              </div>

              {chapter.available && (
                <div className={`absolute bottom-0 left-0 h-[2px] w-0 bg-${selectedBook.accentColor}-500 group-hover:w-full transition-all duration-500`} />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Read;