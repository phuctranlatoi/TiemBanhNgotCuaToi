/**
 * Layout Components Tests
 * Unit tests for Header, Footer, and MobileNav components
 * 
 * Requirements: 1.1, 2.3
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { useCartStore } from '@/store/cartStore';
import { useUserStore } from '@/store/userStore';

// Mock Next.js Link component
jest.mock('next/link', () => {
  return ({ children, href, onClick }: { children: React.ReactNode; href: string; onClick?: () => void }) => {
    return <a href={href} onClick={onClick}>{children}</a>;
  };
});

// Mock stores
jest.mock('@/store/cartStore');
jest.mock('@/store/userStore');

const mockUseCartStore = useCartStore as jest.MockedFunction<typeof useCartStore>;
const mockUseUserStore = useUserStore as jest.MockedFunction<typeof useUserStore>;

describe('Header Component', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
    
    // Default mock implementations
    mockUseCartStore.mockImplementation((selector: any) => {
      const state = {
        getTotalItems: () => 0,
      };
      return selector(state);
    });

    mockUseUserStore.mockImplementation((selector: any) => {
      const state = {
        user: null,
      };
      return selector(state);
    });
  });

  it('renders logo and navigation links', () => {
    render(<Header />);
    
    // Check for multiple Bakery text (header + mobile nav)
    const bakeryTexts = screen.getAllByText('Bakery');
    expect(bakeryTexts.length).toBeGreaterThan(0);
    
    // Check navigation links exist (will be duplicated in mobile nav)
    const homeLinks = screen.getAllByText('Trang Chủ');
    expect(homeLinks.length).toBeGreaterThan(0);
    const productLinks = screen.getAllByText('Sản Phẩm');
    expect(productLinks.length).toBeGreaterThan(0);
  });

  it('displays cart icon with item count', () => {
    mockUseCartStore.mockImplementation((selector: any) => {
      const state = {
        getTotalItems: () => 5,
      };
      return selector(state);
    });

    render(<Header />);
    
    const cartBadge = screen.getByText('5');
    expect(cartBadge).toBeInTheDocument();
  });

  it('displays 99+ when cart has more than 99 items', () => {
    mockUseCartStore.mockImplementation((selector: any) => {
      const state = {
        getTotalItems: () => 150,
      };
      return selector(state);
    });

    render(<Header />);
    
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  it('shows login button when user is not logged in', () => {
    render(<Header />);
    
    // Check for login buttons (header + mobile nav)
    const loginButtons = screen.getAllByText('Đăng Nhập');
    expect(loginButtons.length).toBeGreaterThan(0);
  });

  it('shows user name when user is logged in', () => {
    mockUseUserStore.mockImplementation((selector: any) => {
      const state = {
        user: {
          id: '1',
          email: 'test@example.com',
          displayName: 'Test User',
          role: 'CUSTOMER' as const,
          isActive: true,
          addresses: [],
          favoriteProducts: [],
          totalOrders: 0,
          totalSpent: 0,
          createdAt: new Date(),
          lastLoginAt: new Date(),
          updatedAt: new Date(),
        },
      };
      return selector(state);
    });

    render(<Header />);
    
    // Check for user name in the header (not in mobile nav)
    const userNames = screen.getAllByText('Test User');
    expect(userNames.length).toBeGreaterThan(0);
  });

  it('toggles search bar when search button is clicked', () => {
    render(<Header />);
    
    const searchButton = screen.getByLabelText('Tìm kiếm');
    
    // Search bar should not be visible initially
    expect(screen.queryByPlaceholderText('Tìm kiếm sản phẩm...')).not.toBeInTheDocument();
    
    // Click search button
    fireEvent.click(searchButton);
    
    // Search bar should be visible
    expect(screen.getByPlaceholderText('Tìm kiếm sản phẩm...')).toBeInTheDocument();
    
    // Click again to close
    fireEvent.click(searchButton);
    
    // Search bar should be hidden
    expect(screen.queryByPlaceholderText('Tìm kiếm sản phẩm...')).not.toBeInTheDocument();
  });

  it('toggles mobile menu when menu button is clicked', () => {
    render(<Header />);
    
    const menuButton = screen.getByLabelText('Menu');
    
    // Click to open
    fireEvent.click(menuButton);
    
    // Overlay should be visible
    expect(document.querySelector('.fixed.inset-0.bg-black')).toBeInTheDocument();
  });
});

describe('Footer Component', () => {
  it('renders company information', () => {
    render(<Footer />);
    
    // Use more specific query to avoid duplicate text
    const headings = screen.getAllByText('Về Chúng Tôi');
    expect(headings.length).toBeGreaterThan(0);
    expect(screen.getByText(/Chúng tôi mang đến/)).toBeInTheDocument();
  });

  it('renders contact information', () => {
    render(<Footer />);
    
    expect(screen.getByText(/123 Đường ABC/)).toBeInTheDocument();
    expect(screen.getByText(/1900-xxxx/)).toBeInTheDocument();
    expect(screen.getByText(/contact@bakery.vn/)).toBeInTheDocument();
  });

  it('renders policy links', () => {
    render(<Footer />);
    
    expect(screen.getByText('Chính Sách Giao Hàng')).toBeInTheDocument();
    expect(screen.getByText('Chính Sách Đổi Trả')).toBeInTheDocument();
    expect(screen.getByText('Chính Sách Bảo Mật')).toBeInTheDocument();
    expect(screen.getByText('Hướng Dẫn Mua Hàng')).toBeInTheDocument();
  });

  it('renders social media links', () => {
    render(<Footer />);
    
    const socialLinks = screen.getAllByRole('link', { name: /Facebook|Instagram|TikTok/ });
    expect(socialLinks).toHaveLength(3);
  });

  it('displays current year in copyright', () => {
    render(<Footer />);
    
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear}`))).toBeInTheDocument();
  });

  it('renders business hours', () => {
    render(<Footer />);
    
    expect(screen.getByText(/Thứ 2 - Thứ 7: 8:00 - 20:00/)).toBeInTheDocument();
    expect(screen.getByText(/Chủ nhật: 8:00 - 18:00/)).toBeInTheDocument();
  });
});

describe('MobileNav Component', () => {
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    
    mockUseUserStore.mockImplementation((selector: any) => {
      const state = {
        user: null,
      };
      return selector(state);
    });
  });

  it('renders when open', () => {
    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    expect(screen.getByText('Bakery')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    const { container } = render(<MobileNav isOpen={false} onClose={mockOnClose} />);
    
    const drawer = container.querySelector('.fixed.inset-y-0');
    expect(drawer).toHaveClass('-translate-x-full');
  });

  it('renders navigation links', () => {
    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    expect(screen.getByText('Trang Chủ')).toBeInTheDocument();
    expect(screen.getByText('Sản Phẩm')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('Giới Thiệu')).toBeInTheDocument();
    expect(screen.getByText('Liên Hệ')).toBeInTheDocument();
  });

  it('shows login button when user is not logged in', () => {
    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    expect(screen.getByText('Đăng Nhập')).toBeInTheDocument();
  });

  it('shows user info when user is logged in', () => {
    mockUseUserStore.mockImplementation((selector: any) => {
      const state = {
        user: {
          id: '1',
          email: 'test@example.com',
          displayName: 'Test User',
          role: 'CUSTOMER' as const,
          isActive: true,
          addresses: [],
          favoriteProducts: [],
          totalOrders: 0,
          totalSpent: 0,
          createdAt: new Date(),
          lastLoginAt: new Date(),
          updatedAt: new Date(),
        },
      };
      return selector(state);
    });

    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    expect(screen.getByText('Test User')).toBeInTheDocument();
    expect(screen.getByText('test@example.com')).toBeInTheDocument();
  });

  it('shows account links when user is logged in', () => {
    mockUseUserStore.mockImplementation((selector: any) => {
      const state = {
        user: {
          id: '1',
          email: 'test@example.com',
          displayName: 'Test User',
          role: 'CUSTOMER' as const,
          isActive: true,
          addresses: [],
          favoriteProducts: [],
          totalOrders: 0,
          totalSpent: 0,
          createdAt: new Date(),
          lastLoginAt: new Date(),
          updatedAt: new Date(),
        },
      };
      return selector(state);
    });

    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    // Check for account section heading and links
    const accountHeadings = screen.getAllByText('Tài Khoản');
    expect(accountHeadings.length).toBeGreaterThan(0);
    expect(screen.getByText('Đơn Hàng')).toBeInTheDocument();
    expect(screen.getByText('Địa Chỉ')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    const closeButton = screen.getByLabelText('Đóng menu');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when navigation link is clicked', () => {
    const { container } = render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    // Find the first home link (/) in the drawer
    const links = container.querySelectorAll('a[href="/"]');
    expect(links.length).toBeGreaterThan(0);
    
    // Click the first link
    fireEvent.click(links[0]);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('renders policy links', () => {
    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    expect(screen.getByText('Chính Sách Giao Hàng')).toBeInTheDocument();
    expect(screen.getByText('Chính Sách Đổi Trả')).toBeInTheDocument();
    expect(screen.getByText('Chính Sách Bảo Mật')).toBeInTheDocument();
  });

  it('renders social media links', () => {
    render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    const socialLinks = screen.getAllByRole('link', { name: /Facebook|Instagram|TikTok/ });
    expect(socialLinks).toHaveLength(3);
  });

  it('prevents body scroll when open', () => {
    const { rerender } = render(<MobileNav isOpen={true} onClose={mockOnClose} />);
    
    expect(document.body.style.overflow).toBe('hidden');
    
    rerender(<MobileNav isOpen={false} onClose={mockOnClose} />);
    
    expect(document.body.style.overflow).toBe('unset');
  });
});
