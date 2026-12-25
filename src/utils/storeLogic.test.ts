import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, FREE_SHIPPING_THRESHOLD_EGP, STANDARD_SHIPPING_EGP } from '../data/catalog';
import {
  addCartItem,
  calculateCartSummary,
  filterProductsByCategory,
  formatEGP,
  getNextThemeIndex,
  removeCartItem,
  updateCartQuantity,
  validateCheckoutForm,
} from './storeLogic';

test('formatEGP formats Egyptian pound prices with two decimals', () => {
  assert.equal(formatEGP(310), 'LE 310.00');
  assert.equal(formatEGP(290.5), 'LE 290.50');
  assert.equal(formatEGP(-20), 'LE 0.00');
});

test('getNextThemeIndex wraps around hero themes cleanly', () => {
  assert.equal(getNextThemeIndex(0, 3), 1);
  assert.equal(getNextThemeIndex(1, 3), 2);
  assert.equal(getNextThemeIndex(2, 3), 0);
});

test('cart operations add, increment, decrement, and remove items accurately', () => {
  const firstCap = PRODUCTS[0];
  const secondCap = PRODUCTS[1];

  let cart = addCartItem([], firstCap);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addCartItem(cart, firstCap, 2);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 3);

  cart = addCartItem(cart, secondCap, 1);
  assert.equal(cart.length, 2);

  cart = updateCartQuantity(cart, firstCap.id, -1);
  assert.equal(cart[0].quantity, 2);

  cart = updateCartQuantity(cart, secondCap.id, -1);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, firstCap.id);
  assert.equal(cart.length, 0);
});

test('calculateCartSummary applies standard shipping below 1200 EGP and free shipping at or above 1200 EGP', () => {
  const cap310 = PRODUCTS.find((p) => p.priceEgp === 310) ?? PRODUCTS[0];

  const emptySummary = calculateCartSummary([]);
  assert.equal(emptySummary.itemCount, 0);
  assert.equal(emptySummary.shippingEgp, 0);
  assert.equal(emptySummary.totalEgp, 0);
  assert.equal(emptySummary.amountToFreeShippingEgp, FREE_SHIPPING_THRESHOLD_EGP);

  const threeCaps = addCartItem([], cap310, 3); // 930 EGP
  const underSummary = calculateCartSummary(threeCaps);
  assert.equal(underSummary.subtotalEgp, 930);
  assert.equal(underSummary.shippingEgp, STANDARD_SHIPPING_EGP);
  assert.equal(underSummary.totalEgp, 930 + STANDARD_SHIPPING_EGP);
  assert.equal(underSummary.qualifiesForFreeShipping, false);
  assert.equal(underSummary.amountToFreeShippingEgp, 270);

  const fourCaps = addCartItem([], cap310, 4); // 1240 EGP
  const freeSummary = calculateCartSummary(fourCaps);
  assert.equal(freeSummary.subtotalEgp, 1240);
  assert.equal(freeSummary.shippingEgp, 0);
  assert.equal(freeSummary.totalEgp, 1240);
  assert.equal(freeSummary.qualifiesForFreeShipping, true);
  assert.equal(freeSummary.amountToFreeShippingEgp, 0);
});

test('filterProductsByCategory filters correctly for all and specific collections', () => {
  assert.equal(filterProductsByCategory(PRODUCTS, 'all').length, PRODUCTS.length);
  const legends = filterProductsByCategory(PRODUCTS, 'legends');
  assert.ok(legends.length >= 1);
  assert.ok(legends.every((p) => p.category === 'legends'));
});

test('validateCheckoutForm rejects invalid phone/address and accepts valid Egyptian checkout details', () => {
  const invalid = validateCheckoutForm({
    fullName: '',
    phone: '1234',
    governorate: '',
    address: 'short',
    paymentMethod: 'cod',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.governorate);
  assert.ok(invalid.errors.address);

  const valid = validateCheckoutForm({
    fullName: 'Karim Mansour',
    phone: '01012345678',
    governorate: 'Cairo',
    address: '14 Road 9, Maadi, Apartment 4B',
    paymentMethod: 'cod',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
