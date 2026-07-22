import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { mockCategories } from '../data/mockPosts';
import { 
  Bold, Italic, Underline, UploadCloud, X, FileImage
} from 'lucide-react';

export default function CreatePost() {
  const [title, setTitle] = useState('');
  const [coverImage, setCoverImage] = useState(null); // Base64 or object URL
  const [coverImageName, setCoverImageName] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser(user);
      }
    });
  }, []);

  const handleFormat = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
      editorRef.current.focus();
    }
  };

  const handleFontSize = (e) => {
    const size = e.target.value;
    if (!size) return;
    
    document.execCommand('fontSize', false, '7');
    const fonts = editorRef.current.getElementsByTagName('font');
    for (let i = 0; i < fonts.length; i++) {
      if (fonts[i].size == '7') {
        fonts[i].removeAttribute('size');
        fonts[i].style.fontSize = size + 'px';
      }
    }
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setCoverImageName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setCoverImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !category || !content) {
      alert('Please fill out title, category, and content.');
      return;
    }
    
    setLoading(true);
    try {
      let finalImageUrl = null;

      // Handle Image Upload to Storage
      if (coverImage && coverImage.startsWith('data:image')) {
        // Convert base64 back to Blob
        const fetchResponse = await fetch(coverImage);
        const blob = await fetchResponse.blob();
        const fileExt = blob.type.split('/')[1] || 'jpeg';
        const fileName = `${Math.random()}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('blog-images')
          .upload(filePath, blob);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('blog-images')
          .getPublicUrl(filePath);
          
        finalImageUrl = publicUrl;
      }

      // Strip HTML tags for the excerpt
      const plainText = content.replace(/<[^>]+>/g, '');
      
      const { data, error } = await supabase.from('posts').insert([
        {
          title,
          excerpt: plainText.substring(0, 100) + '...',
          content,
          category,
          author_name: user?.email?.split('@')[0] || 'Unknown Author',
          user_id: user.id,
          cover_image: finalImageUrl
        }
      ]).select();

      if (error) throw error;
      
      alert('Post published successfully!');
      navigate('/');
    } catch (err) {
      alert('Error publishing post: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-800">
      <Navbar />
      <main className="flex-1 max-w-[1100px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Top Row: Title & Cover Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 flex flex-col">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your title here"
                className="w-full flex-1 px-4 py-3 bg-white border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-slate-400"
              />
            </div>
            
            <div className="lg:col-span-4">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Cover Image</label>
              <div 
                className={`relative h-24 border-2 border-dashed rounded-lg overflow-hidden flex items-center justify-center transition-all ${
                  coverImage ? 'border-slate-300 bg-slate-50' : 'border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50 cursor-pointer'
                }`}
                onClick={() => !coverImage && fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/gif, image/webp"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  className="hidden"
                />
                
                {coverImage ? (
                  <div className="flex flex-col items-center p-4">
                    <FileImage className="w-8 h-8 text-blue-500 mb-2" />
                    <span className="text-sm font-semibold text-slate-800 text-center truncate max-w-[200px]">
                      {coverImageName || 'Image Uploaded'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setCoverImage(null); setCoverImageName(''); }}
                      className="absolute top-1 right-1 p-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-full transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-slate-500">
                    <UploadCloud className="w-5 h-5 mb-1" />
                    <span className="text-xs font-medium">Click or drag photo</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Content Editor */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Content</label>
            <div className="border border-slate-300 rounded-lg overflow-hidden flex flex-col bg-white focus-within:ring-1 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
              
              {/* Toolbar */}
              <div className="flex flex-wrap items-center gap-1 p-3 border-b border-slate-200 bg-white">
                <button type="button" onMouseDown={(e) => { e.preventDefault(); handleFormat('bold'); }} className="p-2 hover:bg-slate-100 rounded text-slate-600 transition-colors"><Bold className="w-4 h-4" /></button>
                <button type="button" onMouseDown={(e) => { e.preventDefault(); handleFormat('italic'); }} className="p-2 hover:bg-slate-100 rounded text-slate-600 transition-colors"><Italic className="w-4 h-4" /></button>
                <button type="button" onMouseDown={(e) => { e.preventDefault(); handleFormat('underline'); }} className="p-2 hover:bg-slate-100 rounded text-slate-600 transition-colors"><Underline className="w-4 h-4" /></button>
                
                <div className="w-px h-5 bg-slate-200 mx-2"></div>
                
                <div className="flex items-center gap-2">
                  <label htmlFor="fontSizeInput" className="text-sm font-medium text-slate-600">Size:</label>
                  <input 
                    id="fontSizeInput"
                    type="number" 
                    list="fontSizes" 
                    placeholder="16"
                    className="w-16 px-2 py-1 text-sm border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-700"
                    onChange={handleFontSize}
                  />
                  <datalist id="fontSizes">
                    <option value="12" />
                    <option value="14" />
                    <option value="16" />
                    <option value="18" />
                    <option value="20" />
                    <option value="24" />
                    <option value="28" />
                    <option value="32" />
                    <option value="36" />
                    <option value="48" />
                  </datalist>
                </div>
                
                <div className="w-px h-5 bg-slate-200 mx-2"></div>
                
                <select 
                  onChange={(e) => handleFormat('formatBlock', e.target.value)}
                  className="bg-transparent border-none text-sm font-medium text-slate-600 outline-none cursor-pointer px-2 py-1"
                >
                  <option value="DIV">Normal</option>
                  <option value="H1">Heading 1</option>
                  <option value="H2">Heading 2</option>
                  <option value="BLOCKQUOTE">Blockquote</option>
                </select>
              </div>

              {/* Text Area (contentEditable) */}
              <div className="relative">
                <div
                  ref={editorRef}
                  contentEditable
                  onInput={(e) => setContent(e.currentTarget.innerHTML)}
                  className="w-full h-[400px] p-6 outline-none overflow-y-auto text-slate-700 leading-relaxed prose prose-slate max-w-none empty:before:content-['Enter_your_content_here...'] empty:before:text-slate-400 empty:before:pointer-events-none"
                />
                <div className="absolute bottom-4 left-6 text-sm font-medium text-slate-400">
                  {content.replace(/<[^>]+>/g, '').length} characters
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Dropdowns (Only Category now) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-200">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-600 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>Select Category</option>
                {mockCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            {/* Empty space for layout balance */}
            <div className="md:col-span-2 flex items-end justify-end gap-4">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-colors shadow-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-[#1A73E8] text-white rounded-lg font-semibold hover:bg-[#1557B0] transition-colors shadow-sm disabled:opacity-50"
              >
                {loading ? 'Publishing...' : 'Publish This Content'}
              </button>
            </div>
          </div>

        </form>
      </main>
    </div>
  );
}
