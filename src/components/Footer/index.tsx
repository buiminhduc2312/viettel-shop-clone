import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wrapper">
        <div className="footer-grid">
          
          <div>
            <h4 className="footer-title">Tư Vấn Và Đặt Hàng</h4>
            <ul className="footer-list">
              <li className="footer-item">Hướng dẫn đặt hàng</li>
              <li className="footer-item">Góp ý, khiếu nại</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Chính Sách</h4>
            <ul className="footer-list">
              <li className="footer-item">Chính sách bảo hành đổi trả</li>
              <li className="footer-item">Chính sách giao hàng</li>
              <li className="footer-item">Chính sách Viettel++</li>
              <li className="footer-item">Chính sách bảo vệ dữ liệu cá nhân</li>
              <li className="footer-item">Chính sách xử lý hợp đồng</li>
              <li className="footer-item">Phương thức thanh toán</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Tra Cứu Thông Tin</h4>
            <ul className="footer-list">
              <li className="footer-item">Tra cứu hóa đơn điện tử</li>
              <li className="footer-item">Tra cứu ưu đãi của bạn</li>
              <li className="footer-item">Trung tâm bảo hành</li>
              <li className="footer-item">Tax Refund</li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Hệ Thống</h4>
            <ul className="footer-list">
              <li className="footer-item">Quy chế hoạt động website</li>
              <li className="footer-item">Siêu thị gần nhất (Hơn 400 shop)</li>
              <li className="footer-item">Chuyên trang Hóa đơn điện tử</li>
              <li className="footer-item">Chuyên trang Cộng tác viên</li>
              <li className="footer-item">Chuyên trang Công đoàn viên</li>
              <li className="footer-item">Viettel Store cần thuê mặt bằng</li>
              <li className="footer-item">Giới thiệu về Viettel Store</li>
            </ul>
            <h4 className="footer-title">Kết nối với Viettel Store</h4>
            <div className="footer-socials">
              <div className="social-btn social-fb">f</div>
              <div className="social-btn social-tiktok"><span>TikTok</span></div>
              <div className="social-btn social-yt">▶</div>
              <div className="social-btn social-ig">IG</div>
            </div>
          </div>

          <div>
            <h4 className="footer-title">Tổng đài hỗ trợ (8h00 - 22h00)</h4>
            <ul className="footer-list">
              <li>Tư vấn mua hàng: <span className="hotline-highlight">1800 8123</span> (Miễn phí)</li>
              <li>CSKH & bảo hành: <span className="hotline-highlight">1800 8323</span> (Miễn phí)</li>
              <li>Tư vấn KH Doanh nghiệp: <span className="hotline-highlight">02466599666</span></li>
              <li className="footer-item">Khảo sát mua hàng tại Viettel Store</li>
            </ul>
            <div className="badge-wrapper">
              <div className="badge-row">
                <div className="badge-bct">
                  <div className="bct-icon">✓</div>
                  <div className="bct-text">ĐÃ THÔNG BÁO<br/>BỘ CÔNG THƯƠNG</div>
                </div>
                <div className="badge-viettel">
                  <div className="viettel-text">viettel <span>money</span></div>
                </div>
              </div>
              <div className="badge-bqp">
                Cổng thông tin điện tử <br/> <span>Bộ Quốc Phòng</span>
              </div>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <div className="footer-seo">
            <div>
              Điện thoại - Điện thoại iPhone - iPhone 17 <br/>
              iPhone 17 Pro - iPhone 17 Pro Max - iPhone Air
            </div>
            <div>
              Điện thoại Samsung - Điện thoại Vivo - Điện thoại OPPO <br/>
              Galaxy S25 - Galaxy S25 Ultra - Galaxy S25 Plus
            </div>
            <div>
              Laptop - Máy tính bảng - Đồng hồ thông minh <br/>
              Phụ kiện - Tivi - Gia dụng - Sim số đẹp
            </div>
          </div>
          <p>
            © 2018 Công ty TNHH Nhà nước Một thành viên Thương mại và Xuất nhập khẩu Viettel. Đăng ký doanh nghiệp số 0104831030, do Sở Kế hoạch và Đầu tư Hà Nội cấp lần đầu ngày 25/01/2006. 
            Đăng ký thay đổi lần thứ 41, ngày 08 tháng 08 năm 2025. Địa chỉ: Số 1, Phố Giang Văn Minh, phường Kim Mã, quận Ba Đình, Thành phố Hà Nội. Chịu trách nhiệm nội dung: Đinh Đức Thành.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;