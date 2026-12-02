
import { describe, it, expect } from 'vitest';

import { calculateOrder } from './orderCalculator';

describe('calculateOrder', () => {

  // ทดสอบกรณีปกติ
  it('should calculate order correctly', () => {
    const items = [
      { name: 'Coffee', price: 50, quantity: 2 },
      { name: 'Milk Tea', price: 40, quantity: 1 }
    ];

    const result = calculateOrder(items, 'CASH');

    expect(result.subtotal).toBe(140);
    expect(result.discount).toBe(0);
    expect(result.total).toBe(140);
    expect(result.paymentType).toBe('CASH');
  });

  // ทดสอบกรณีไม่มีสินค้า
  it('should throw error when items are empty', () => {
    expect(() =>
      calculateOrder([], 'CASH')
    ).toThrow('Order items cannot be empty');
  });

  // ทดสอบกรณีราคาติดลบ
  it('should throw error when price is invalid', () => {
    const items = [
      { name: 'Coffee', price: -50, quantity: 2 }
    ];

    expect(() =>
      calculateOrder(items, 'CASH')
    ).toThrow('Price must be greater than 0');
  });

  // ทดสอบกรณีจำนวนสินค้าเป็นศูนย์
  it('should throw error when quantity is invalid', () => {
    const items = [
      { name: 'Coffee', price: 50, quantity: 0 }
    ];

    expect(() =>
      calculateOrder(items, 'CASH')
    ).toThrow('Quantity must be a positive integer');
  });

  // ทดสอบกรณีชื่อสินค้าว่าง
  it('should throw error when name is empty', () => {
    const items = [
      { name: '', price: 50, quantity: 1 }
    ];

    expect(() =>
      calculateOrder(items, 'CASH')
    ).toThrow('Product name is required');
  });

  // ทดสอบกรณีจำนวนสินค้าเป็นทศนิยม
  it('should throw error when quantity is decimal', () => {
    const items = [
      { name: 'Coffee', price: 50, quantity: 1.5 }
    ];

    expect(() =>
      calculateOrder(items, 'CASH')
    ).toThrow('Quantity must be a positive integer');
  });

});

