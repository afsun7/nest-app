// Sharp برای ویرایش و بهینه‌سازی تصاویر
import sharp from 'sharp';
// برای ساخت پوشه (Directory)
import { mkdirp } from 'mkdirp';
import { UploadFileDto } from '../blog/dtos/upload-file.dto.js';
import { join } from 'path';
import { unlink } from 'fs/promises';
import { NotFoundException } from '@nestjs/common';

export const saveImage = async (
  file: Express.Multer.File,
  body: UploadFileDto,
) => {
  // تعیین مسیر ذخیره‌سازی
  const destination = 'files/' + (body.folder || 'uploads');
  //اگر پوشه files وجود نداشته باشد، آن را می‌سازد.
  await mkdirp(destination);

  const filename = `${Date.now()}.webp`;

  //file.buffer: محتوای باینری تصویر را دریافت می‌کند
  //toFile(...) تصویر پردازش‌شده را در مسیر موردنظر ذخیره می‌کند
  await sharp(file.buffer)
    .resize(800)
    .webp({ quality: 80 })
    .toFile(destination + '/' + filename);

  return filename;
};

export const deleteImage = async (filename: string, folder = 'uploads') => {
  const filePath = join(process.cwd(), 'files', folder, filename);
  //این تابع فایل موردنظر را از روی دیسک حذف می‌کند.
  try {
    await unlink(filePath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new NotFoundException('Image not found');
    }

    throw error;
  }

  return {
    message: 'Image deleted successfully',
  };
};
