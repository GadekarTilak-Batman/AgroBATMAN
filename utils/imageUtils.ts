/**
 * Converts any image source (SVG, PNG, uploaded file data URL) into a clean JPEG base64 string
 * suitable for the Gemini Vision API.
 */
export function prepareImageForGemini(dataUrl: string): Promise<{ base64Data: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    // If it's already a clean JPEG or PNG base64 and not an SVG
    if (dataUrl.startsWith('data:image/jpeg;base64,') || dataUrl.startsWith('data:image/png;base64,')) {
      const match = dataUrl.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/s);
      if (match) {
        resolve({ mimeType: match[1], base64Data: match[2] });
        return;
      }
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const maxDim = 1024;
        let width = img.width || 800;
        let height = img.height || 600;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          // Fallback if canvas context fails
          const parts = dataUrl.split('base64,');
          resolve({ base64Data: parts[1] || dataUrl, mimeType: 'image/jpeg' });
          return;
        }

        // Draw solid white background in case source image is transparent
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
        const base64Data = jpegDataUrl.split(',')[1];
        resolve({ base64Data, mimeType: 'image/jpeg' });
      } catch (e) {
        console.warn('Canvas conversion failed, using fallback:', e);
        const parts = dataUrl.split('base64,');
        resolve({ base64Data: parts[1] || dataUrl, mimeType: 'image/jpeg' });
      }
    };

    img.onerror = () => {
      // Fallback
      const parts = dataUrl.split('base64,');
      resolve({ base64Data: parts[1] || dataUrl, mimeType: 'image/jpeg' });
    };

    img.src = dataUrl;
  });
}
