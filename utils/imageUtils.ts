const MAX_SIZE_MB = 5;
const TARGET_MAX_WIDTH = 1024;
const TARGET_MAX_HEIGHT = 1024;

export const fileToBase64 = async (file: File): Promise<string> => {
  if (!file.type.startsWith('image/')) {
    throw new Error('File is not an image.');
  }

  if (file.size > MAX_SIZE_MB * 1024 * 1024) {
    throw new Error(`File is too large. Maximum size is ${MAX_SIZE_MB}MB.`);
  }

  let imageBitmap: ImageBitmap | null = null;
  try {
    // createImageBitmap is a more modern and efficient way to handle images.
    // It decodes the image off the main thread and provides a simpler, promise-based API.
    imageBitmap = await createImageBitmap(file);
    
    const canvas = document.createElement('canvas');
    let { width, height } = imageBitmap;

    // Calculate new dimensions while maintaining aspect ratio
    if (width > height) {
      if (width > TARGET_MAX_WIDTH) {
        height = Math.round((height * TARGET_MAX_WIDTH) / width);
        width = TARGET_MAX_WIDTH;
      }
    } else {
      if (height > TARGET_MAX_HEIGHT) {
        width = Math.round((width * TARGET_MAX_HEIGHT) / height);
        height = TARGET_MAX_HEIGHT;
      }
    }

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get canvas context.');
    }
    
    ctx.drawImage(imageBitmap, 0, 0, width, height);

    // Convert canvas to base64 JPEG, which also compresses the image
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    return dataUrl.split(',')[1];

  } catch (error) {
    console.error("Error processing image:", error);
    // Re-throw a more user-friendly error to be caught by the UI
    throw new Error('Image could not be processed. It might be corrupted or in an unsupported format.');
  } finally {
    // Ensure the bitmap is always closed to prevent memory leaks,
    // even if an error occurs after it has been created.
    imageBitmap?.close();
  }
};
