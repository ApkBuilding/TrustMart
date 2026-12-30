const test = require('node:test');
const assert = require('node:assert/strict');
const { validateListing } = require('../lib/listing-policy');
test('rejects second-hand listings', () => { for (const condition of ['used','second-hand','pre-owned','refurbished']) assert.equal(validateListing({condition,packagePhotos:['photo.jpg']}).allowed,false); });
test('requires brand new condition', () => { assert.equal(validateListing({condition:'unknown',packagePhotos:['photo.jpg']}).code,'USED_ITEM_PROHIBITED'); });
test('requires genuine package photos', () => { assert.equal(validateListing({condition:'brand new',packagePhotos:[]}).code,'PACKAGE_PHOTOS_REQUIRED'); });
test('accepts a brand-new listing with package photos for review', () => { assert.equal(validateListing({condition:'brand new',packagePhotos:['package.jpg']}).allowed,true); });
