// Sharp برای ویرایش و بهینه‌سازی تصاویر
import sharp from 'sharp';
// برای ساخت پوشه (Directory)
import { mkdirp } from 'mkdirp';
import { UploadFileDto } from '../blog/dtos/upload-file.dto.js';
import { UploadFilesDto } from '../blog/dtos/upload-files.dto.js';

export const saveImages = async (
  files: Array<Express.Multer.File>,
  body: UploadFilesDto,
) => {
  // تعیین مسیر ذخیره‌سازی
  const destination = 'files/' + (body.folder || 'uploads');
  //اگر پوشه files وجود نداشته باشد، آن را می‌سازد.
  await mkdirp(destination);

  const filesName: string[] = [];

  for (const file of files) {
    const filename = `${Date.now()}.webp`;

    //file.buffer: محتوای باینری تصویر را دریافت می‌کند
    //toFile(...) تصویر پردازش‌شده را در مسیر موردنظر ذخیره می‌کند
    await sharp(file.buffer)
      .resize(800)
      .webp({ quality: 80 })
      .toFile(destination + '/' + filename);
    filesName.push(filename);
  }

  return filesName;
};
