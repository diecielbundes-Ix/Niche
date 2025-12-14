import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Book } from '../types';
import { X, Calendar, FileText, Tag, Plus, PenTool, Layout, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const statusColors = {
  'In Progress': 'text-green-400 border-green-500/50 bg-green-950/30',
  'Planning': 'text-orange-400 border-orange-500/50 bg-orange-950/30',
  'Completed': 'text-purple-400 border-purple-500/50 bg-purple-950/30',
  'Outlined': 'text-cyan-400 border-cyan-500/50 bg-cyan-950/30',
  'Hiatus': 'text-gray-400 border-gray-500/50 bg-gray-950/30',
};

const Works: React.FC = () => {
  const { user } = useAuth();
  const { books, chapters, addBook, addChapter } = useData();
  const navigate = useNavigate();
  
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [isAddingBook, setIsAddingBook] = useState(false);
  const [isAddingChapter, setIsAddingChapter] = useState(false);

  // Form States
  const [newBook, setNewBook] = useState({
    title: '',
    description: '',
    genre: '',
    status: 'Planning' as const,
    coverImage: 'https://picsum.photos/400/600?grayscale',
    accentColor: 'cyan' as const
  });

  const [newChapter, setNewChapter] = useState({
    title: '',
    content: ''
  });

  // Filter books for current user
  const myBooks = books.filter(b => b.authorId === user?.id);
  const selectedBookChapters = selectedBook ? chapters.filter(c => c.bookId === selectedBook.id) : [];

  if (!user) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <Lock className="mx-auto text-gray-600 mb-6" size={48} />
        <h2 className="text-3xl font-bold text-white mb-4">RESTRICTED ACCESS</h2>
        <p className="text-gray-400 mb-8">You must be logged in to access the Creator Dashboard.</p>
        <button 
          onClick={() => navigate('/signin')}
          className="bg-purple-600 hover:bg-purple-500 text-white px-8 py-3 font-mono font-bold uppercase tracking-wider transition-colors"
        >
          Initialize Session
        </button>
      </div>
    );
  }

  if (!user.isCreator) {
    return (
      <div className="container mx-auto px-6 py-20 text-center max-w-2xl">
        <Layout className="mx-auto text-cyan-500 mb-6" size={48} />
        <h2 className="text-3xl font-bold text-white mb-4">CREATOR PROTOCOL INACTIVE</h2>
        <p className="text-gray-400 mb-8">Your account does not currently have write-access to the repository. Elevate your clearance level to begin publishing works.</p>
        <button 
          onClick={() => navigate('/profile')}
          className="border border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black px-8 py-3 font-mono font-bold uppercase tracking-wider transition-all"
        >
          Go to Profile
        </button>
      </div>
    );
  }

  const handleCreateBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    addBook({
      id: 'book_' + Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.name || 'Anonymous',
      title: newBook.title,
      description: newBook.description,
      status: newBook.status,
      genre: newBook.genre.split(',').map(g => g.trim()),
      coverImage: newBook.coverImage,
      accentColor: newBook.accentColor,
      series: ''
    });
    setIsAddingBook(false);
    setNewBook({ title: '', description: '', genre: '', status: 'Planning', coverImage: 'https://picsum.photos/400/600?grayscale', accentColor: 'cyan' });
  };

  const handleCreateChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook) return;

    addChapter({
      id: 'ch_' + Math.random().toString(36).substr(2, 9),
      bookId: selectedBook.id,
      number: selectedBookChapters.length + 1,
      title: newChapter.title,
      content: newChapter.content.split('\n\n'),
      date: new Date().toISOString().split('T')[0],
      wordCount: newChapter.content.split(' ').length,
      available: true
    });
    setIsAddingChapter(false);
    setNewChapter({ title: '', content: '' });
  };

  const handleOpenModal = (book: Book) => {
    setSelectedBook(book);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
    setIsAddingChapter(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6 relative border-b border-gray-800 pb-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">MY WORKS</h2>
          <div className="w-24 h-1 bg-purple-500 shadow-[0_0_10px_#a855f7]" />
        </div>
        <button 
          onClick={() => setIsAddingBook(true)}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 font-mono font-bold uppercase tracking-wider transition-colors shadow-[0_0_20px_rgba(168,85,247,0.3)]"
        >
          <Plus size={18} /> New Project
        </button>
      </div>

      {myBooks.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-800 rounded bg-[#0a0a0a]">
          <p className="text-gray-500 font-mono mb-4">No data streams found in your repository.</p>
          <button 
            onClick={() => setIsAddingBook(true)}
            className="text-purple-500 hover:text-purple-400 font-mono underline uppercase tracking-wider"
          >
            Create your first work
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {myBooks.map((book) => (
            <div 
              key={book.id}
              className={`
                group relative bg-[#1a1a1a] border border-gray-800 hover:border-transparent transition-all duration-300
                hover:-translate-y-2 flex flex-col h-full
              `}
            >
              {/* Hover Glow Background */}
              <div className={`
                absolute -inset-[1px] bg-gradient-to-r from-${book.accentColor}-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-sm
              `} />
              
              {/* Card Content */}
              <div className="bg-[#1a1a1a] flex-grow p-1 z-10 flex flex-col">
                <div className="relative aspect-[2/3] overflow-hidden mb-6 bg-black">
                  <img 
                    src={book.coverImage} 
                    alt={book.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white leading-tight">{book.title}</h3>
                  </div>
                </div>

                <div className="px-5 pb-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className={`px-2 py-1 text-xs font-mono border rounded-sm ${statusColors[book.status]}`}>
                      {book.status}
                    </span>
                    <span className="text-gray-500 text-xs font-mono py-1">
                      {chapters.filter(c => c.bookId === book.id).length} Chapters
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                    {book.description}
                  </p>

                  <button 
                    onClick={() => handleOpenModal(book)}
                    className={`
                      w-full py-3 border border-gray-700 text-gray-300 hover:text-black hover:border-${book.accentColor}-500 hover:bg-${book.accentColor}-500
                      transition-all duration-300 font-mono text-sm uppercase tracking-wider
                    `}
                  >
                    Manage
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Book Modal */}
      {isAddingBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={() => setIsAddingBook(false)} />
          <div className="relative w-full max-w-2xl bg-[#111] border border-gray-700 p-8 shadow-2xl animate-in zoom-in-95">
            <h3 className="text-2xl font-bold text-white mb-6">INITIATE NEW PROJECT</h3>
            <form onSubmit={handleCreateBook} className="space-y-6">
              <div>
                <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Title</label>
                <input 
                  type="text" 
                  value={newBook.title}
                  onChange={e => setNewBook({...newBook, title: e.target.value})}
                  className="w-full bg-black border border-gray-700 p-3 text-white focus:border-purple-500 outline-none transition-colors"
                  required 
                />
              </div>
              <div>
                <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Description</label>
                <textarea 
                  value={newBook.description}
                  onChange={e => setNewBook({...newBook, description: e.target.value})}
                  className="w-full bg-black border border-gray-700 p-3 text-white focus:border-purple-500 outline-none transition-colors h-32"
                  required 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Genre (comma separated)</label>
                  <input 
                    type="text" 
                    value={newBook.genre}
                    onChange={e => setNewBook({...newBook, genre: e.target.value})}
                    className="w-full bg-black border border-gray-700 p-3 text-white focus:border-purple-500 outline-none transition-colors"
                    placeholder="Cyberpunk, Sci-Fi"
                  />
                </div>
                <div>
                  <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Status</label>
                  <select 
                    value={newBook.status}
                    onChange={e => setNewBook({...newBook, status: e.target.value as any})}
                    className="w-full bg-black border border-gray-700 p-3 text-white focus:border-purple-500 outline-none transition-colors"
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-gray-500 text-xs font-mono uppercase mb-2">Accent Color</label>
                   <select 
                     value={newBook.accentColor}
                     onChange={e => setNewBook({...newBook, accentColor: e.target.value as any})}
                     className="w-full bg-black border border-gray-700 p-3 text-white focus:border-purple-500 outline-none transition-colors"
                   >
                     <option value="purple">Purple</option>
                     <option value="cyan">Cyan</option>
                     <option value="pink">Pink</option>
                     <option value="green">Green</option>
                     <option value="orange">Orange</option>
                   </select>
                 </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-3 font-bold uppercase tracking-wider">Create</button>
                <button type="button" onClick={() => setIsAddingBook(false)} className="flex-1 border border-gray-700 text-gray-300 hover:bg-gray-800 py-3 font-bold uppercase tracking-wider">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Book Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-in fade-in duration-200">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={handleCloseModal} />
          
          <div 
            className={`
              relative w-full max-w-5xl bg-black border border-${selectedBook.accentColor}-500 
              shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row max-h-[90vh] overflow-y-auto md:overflow-hidden
              animate-in zoom-in-95 duration-300
            `}
          >
            <button 
              onClick={handleCloseModal}
              className="absolute top-4 right-4 z-20 text-white hover:text-gray-300 bg-black/50 p-2 rounded-full backdrop-blur-md"
            >
              <X size={24} />
            </button>

            {/* Modal Image - Left Side */}
            <div className="hidden md:block w-5/12 relative">
              <img 
                src={selectedBook.coverImage} 
                alt={selectedBook.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent opacity-90`} />
              <div className={`absolute inset-0 bg-${selectedBook.accentColor}-900/20 mix-blend-overlay`} />
            </div>

            {/* Modal Content - Right Side */}
            <div className="w-full md:w-7/12 p-8 md:p-12 bg-black relative flex flex-col h-full">
              {!isAddingChapter ? (
                <>
                  <div className="mb-6 border-b border-gray-800 pb-6">
                    <h2 className="text-3xl font-bold text-white mb-2">{selectedBook.title}</h2>
                    <div className="flex gap-2">
                       <span className={`px-2 py-1 text-xs font-mono border rounded-sm ${statusColors[selectedBook.status]}`}>
                         {selectedBook.status}
                       </span>
                    </div>
                  </div>

                  <div className="flex-grow overflow-y-auto pr-2 mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-bold text-gray-300">Chapters</h3>
                      <button 
                        onClick={() => setIsAddingChapter(true)}
                        className={`text-xs flex items-center gap-1 text-${selectedBook.accentColor}-500 hover:text-white transition-colors uppercase font-bold tracking-wider`}
                      >
                        <Plus size={14} /> Add Chapter
                      </button>
                    </div>

                    <div className="space-y-2">
                      {selectedBookChapters.length === 0 ? (
                        <p className="text-gray-600 text-sm font-mono italic">No chapters published yet.</p>
                      ) : (
                        selectedBookChapters.map((chapter) => (
                          <div key={chapter.id} className="flex justify-between items-center p-3 border border-gray-800 bg-[#0a0a0a] hover:border-gray-600 transition-colors">
                             <div>
                               <span className="text-gray-500 font-mono text-xs mr-3">#{chapter.number}</span>
                               <span className="text-white font-medium text-sm">{chapter.title}</span>
                             </div>
                             <div className="flex items-center gap-3">
                               <span className="text-gray-600 text-xs">{chapter.wordCount}w</span>
                               <div className={`w-2 h-2 rounded-full ${chapter.available ? 'bg-green-500' : 'bg-red-500'}`} />
                             </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col">
                  <div className="flex items-center gap-2 mb-6">
                    <button onClick={() => setIsAddingChapter(false)} className="text-gray-500 hover:text-white">
                      <X size={20} />
                    </button>
                    <h3 className="text-xl font-bold text-white">NEW DATA ENTRY</h3>
                  </div>
                  <form onSubmit={handleCreateChapter} className="flex-grow flex flex-col gap-4">
                     <div>
                        <input 
                          type="text" 
                          placeholder="Chapter Title"
                          value={newChapter.title}
                          onChange={e => setNewChapter({...newChapter, title: e.target.value})}
                          className="w-full bg-black border-b border-gray-700 p-2 text-white text-xl font-bold focus:border-white outline-none placeholder-gray-700"
                          required 
                        />
                     </div>
                     <div className="flex-grow">
                        <textarea 
                          placeholder="Begin transmission..."
                          value={newChapter.content}
                          onChange={e => setNewChapter({...newChapter, content: e.target.value})}
                          className="w-full h-full bg-[#0a0a0a] border border-gray-800 p-4 text-gray-300 focus:border-gray-600 outline-none resize-none font-mono text-sm leading-relaxed"
                          required 
                        />
                     </div>
                     <button type="submit" className={`w-full bg-${selectedBook.accentColor}-600 hover:bg-${selectedBook.accentColor}-500 text-white py-3 font-bold uppercase tracking-wider`}>
                       Publish to Stream
                     </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Works;