const test = require('node:test');
const assert = require('node:assert/strict');
const { validateListing } = require('../lib/listing-policy');
const photo = 'https://images.example.test/package.jpg';

test('rejects used and reconditioned listings', () => {
  for (const condition of ['used', 'second-hand', 'second hand', 'pre-owned', 'refurbished', 'renewed']) {
    assert.equal(validateListing({ condition, packagePhotos: [photo] }).code, 'USED_ITEM_PROHIBITED');
  }
});
test('requires brand-new condition', () => {
  assert.equal(validateListing({ condition: 'unknown', packagePhotos: [photo] }).allowed, false);
});
test('requires package photos', () => {
  assert.equal(validateListing({ condition: 'brand new', packagePhotos: [] }).code, 'PACKAGE_PHOTOS_REQUIRED');
});
test('rejects malformed listing payloads and unsafe photo references', () => {
  assert.equal(validateListing(null).code, 'INVALID_LISTING');
  assert.equal(validateListing({ condition: 'brand new', packagePhotos: ['javascript:alert(1)'] }).code, 'INVALID_PACKAGE_PHOTOS');
  assert.equal(validateListing({ condition: 'brand new', packagePhotos: ['../private.jpg'] }).code, 'INVALID_PACKAGE_PHOTOS');
});
test('limits package photo references to eight', () => {
  assert.equal(validateListing({ condition: 'brand new', packagePhotos: Array(9).fill(photo) }).code, 'INVALID_PACKAGE_PHOTOS');
});
test('accepts brand-new listings with valid photo references for review only', () => {
  assert.equal(validateListing({ condition: 'brand new', packagePhotos: [photo] }).code, 'ELIGIBLE_FOR_REVIEW');
});
