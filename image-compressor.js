/**
 * ضغط الصور في المتصفح وتحويلها إلى WebP قبل الرفع إلى Firebase Storage
 */
export async function compressImageToWebP(file, maxWidth = 800, quality = 0.78) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('صيغة الصورة غير مدعومة. يرجى اختيار JPG أو PNG أو WebP.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('حجم الصورة كبير جداً (الحد الأقصى 10 ميجابايت قبل الضغط).');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('فشل ضغط الصورة.'));
              return;
            }
            const compressedFile = new File([blob], `${Date.now()}.webp`, {
              type: 'image/webp',
              lastModified: Date.now()
            });
            resolve(compressedFile);
          },
          'image/webp',
          quality
        );
      };
      img.onerror = () => reject(new Error('تعذر قراءة ملف الصورة.'));
      img.src = event.target.result;
    };
    reader.onerror = () => reject(new Error('خطأ أثناء تحميل الملف.'));
    reader.readAsDataURL(file);
  });
}
