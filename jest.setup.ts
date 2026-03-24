// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// Polyfill fetch and related APIs for Firebase in Node.js test environment
import { TextEncoder, TextDecoder } from 'util';

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder as typeof global.TextDecoder;

// Mock Response class
class MockResponse {
  ok = true;
  status = 200;
  statusText = 'OK';
  headers = new Map();
  
  async json() {
    return {};
  }
  
  async text() {
    return '';
  }
}

global.Response = MockResponse as any;

// Mock fetch for Firebase Auth
global.fetch = jest.fn(() =>
  Promise.resolve(new MockResponse())
) as jest.Mock;
