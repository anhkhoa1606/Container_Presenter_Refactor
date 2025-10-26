# Container–Presenter Refactor

## Mô tả
Refactor UniFAQ (Chat) và MockTest (Reading) theo mô hình **Container–Presenter**.

### Trước (Before)
- Logic và UI nằm chung trong một component.

### Sau (After)
- Container: quản lý state, logic.
- Presenter: hiển thị giao diện.

### Chạy dự án
```bash
npm install
npm start
```

### Cấu trúc
- /UniFAQ: ChatContainer + ChatPresenter
- /MockTest: ReadingContainer + ReadingPresenter
