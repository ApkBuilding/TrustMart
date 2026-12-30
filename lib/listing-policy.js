const MAX_PACKAGE_PHOTOS = 8;
function validateListing(input = {}) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { allowed: false, code: 'INVALID_LISTING', message: 'A valid listing object is required.' };
  }
  const condition = String(input.condition || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (condition !== 'brand new') {
    return { allowed: false, code: 'USED_ITEM_PROHIBITED', message: 'TrustMarty accepts brand-new products only. Used, second-hand, pre-owned, refurbished and renewed items are prohibited.' };
  }
  const photos = input.packagePhotos;
  if (!Array.isArray(photos) || photos.length === 0) {
    return { allowed: false, code: 'PACKAGE_PHOTOS_REQUIRED', message: 'At least one genuine package photo reference is required.' };
  }
  if (photos.length > MAX_PACKAGE_PHOTOS || photos.some(photo =>
    typeof photo !== 'string' || photo.trim().length === 0 || photo.length > 2048 ||
    (!/^https:\/\//i.test(photo) && !/^\/uploads\/[a-zA-Z0-9._/-]+$/.test(photo)) ||
    photo.includes('..')
  )) {
    return { allowed: false, code: 'INVALID_PACKAGE_PHOTOS', message: 'Provide 1–8 valid HTTPS photo URLs or trusted /uploads/ file paths.' };
  }
  return { allowed: true, code: 'ELIGIBLE_FOR_REVIEW' };
}
module.exports = { validateListing, MAX_PACKAGE_PHOTOS };
