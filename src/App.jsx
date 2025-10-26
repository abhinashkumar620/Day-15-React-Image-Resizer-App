import React, { useState, useRef } from 'react';
import sample from './assets/sample.png';

const App = () => {
  const [imageurl, setImageurl] = useState(sample);
  const [resizedImage, setResizedImage] = useState(sample);
  const [format, setFormat] = useState('png'); // default format
  const downloadLinkRef = useRef(null);

  const [form, setForm] = useState({
    width: '',
    height: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const showImage = (e) => {
    const input = e.target
    const file = input.files[0]
    const url = URL.createObjectURL(file)
    setImageurl(url)

  }

  const resizeImage = (e) => {
    e.preventDefault();

    const img = new Image();
    img.src = imageurl;

    img.onload = () => {
      const canvas = document.createElement('canvas');
      const targetWidth = Number(form.width);
      const targetHeight = Number(form.height);
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      const mimeType = `image/${format}`;
      const quality = 0.92;
      const dataUrl = canvas.toDataURL(mimeType, quality);

      setResizedImage(dataUrl);
    };
  };

  const handleFormatChange = (e) => {
    setFormat(e.target.value);
  };

  const downloadImage = () => {
    if (resizedImage && resizedImage !== sample) {
      const a = downloadLinkRef.current;
      a.href = resizedImage;
      a.download = `resized-image.${format}`;
      a.click();
    }
  };

  const isDisabled = imageurl === sample;

  return (
    <div className='bg-gray-500 min-h-screen py-12 px-4'>
      <div className='max-w-6xl mx-auto bg-gray-200 rounded-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-6'>

        {/* LEFT PANEL */}
        <div className='space-y-6'>
          <h2 className='text-xl font-bold'>Image Resizer</h2>
          <div className='relative w-full h-[300px] md:h-[400px]'>
            <img
              src={imageurl}
              className='rounded-xl w-full  h-full object-contain border-4 border-slate-600'
              alt="Original"
            />
            <input
              type="file"
              accept='image/*'
              onChange={showImage}
              className='absolute inset-0 w-full h-full opacity-0 cursor-pointer'
            />
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className='space-y-6'>
          <h2 className='text-xl font-bold'>Result</h2>
          <div className='relative w-full h-[300px] md:h-[400px]'>
            <img
              src={resizedImage}
              className='rounded-xl w-full h-full object-contain border-4 border-slate-600'
              alt="Resized"
            />
          </div>
        </div>

        {/* FORM SECTION */}
        <div className='col-span-1 md:col-span-2 mt-4'>
          <form onSubmit={resizeImage} className='flex flex-col sm:flex-row flex-wrap gap-4'>

            <input
              type='number'
              name='width'
              placeholder='Width'
              onChange={handleInputChange}
              disabled={isDisabled}
              className='border border-gray-600 p-2 rounded-lg w-full sm:w-40'
            />
            <input
              type='number'
              name='height'
              placeholder='Height'
              onChange={handleInputChange}
              disabled={isDisabled}
              className='border border-gray-600 p-2 rounded-lg w-full sm:w-40'
            />

            <select
              onChange={handleFormatChange}
              value={format}
              disabled={isDisabled}
              className='border border-gray-600 p-2 rounded-lg w-full sm:w-40'
            >
              <option value="webp">WebP</option>
              <option value="jpeg">JPEG</option>
              <option value="png">PNG</option>
            </select>

            <button
              type='submit'
              disabled={isDisabled}
              className='bg-pink-500 text-white font-bold hover:bg-pink-600 duration-500 transition-transform px-6 py-2 rounded-lg w-full sm:w-auto'
            >
              Resize
            </button>

            <button
              type='button'
              onClick={downloadImage}
              disabled={resizedImage === sample}
              className='bg-green-500 text-white font-bold hover:bg-green-600 duration-500 transition-transform px-6 py-2 rounded-lg w-full sm:w-auto'
            >
              Download Now
            </button>

            {/* Hidden link to trigger download */}
            <a ref={downloadLinkRef} className='hidden'>Download</a>
          </form>
        </div>

      </div>
    </div>
  );
};

export default App;
