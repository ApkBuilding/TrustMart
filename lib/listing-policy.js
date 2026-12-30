const BLOCKED = new Set(['used','second-hand','second hand','pre-owned','refurbished','renewed']);
function validateListing(input = {}) {
  const condition = String(input.condition || '').trim().toLowerCase();
  if (condition !== 'brand new' || BLOCKED.has(condition)) {
    return { allowed: false, code: 'USED_ITEM_PROHIBITED', message: 'TrustMarty accepts brand-new products only. Used, second-hand, pre-owned and refurbished items are prohibited.' };
  }
  if (!Array.isArray(input.packagePhotos) || input.packagePhotos.length === 0) {
    return { allowed: false, code: 'PACKAGE_PHOTOS_REQUIRED', message: 'Genuine package photos are required before a listing can be submitted.' };
  }
  return { allowed: true, code: 'ELIGIBLE_FOR_REVIEW' };
}
module.exports = { validateListing };
