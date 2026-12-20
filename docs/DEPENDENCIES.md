# DEPENDENCIES — JCVIZ Landing Page

Sổ kiểm kê dependency có ảnh hưởng IP/giấy phép (theo CLAUDE.md IP & License Compliance).
Ghi **trước** khi tích hợp. Đây là ghi chú kỹ thuật, không phải ý kiến pháp lý.

| Package | Version | License | Nguồn | Quyền thương mại + phân phối | Dùng để | Ghi chú |
|---|---|---|---|---|---|---|
| `resend` | 6.50.0 | MIT | npm (resend.com SDK) | Cho (MIT) | Gửi email form "Send Project Brief" phía server (`app/api/brief/route.ts`) | SaaS Resend cần API key (env Vercel, KHÔNG commit). Dữ liệu gửi đi = nội dung form người dùng nhập (tên/email/SĐT/ghi chú) → gửi tới studio inbox qua Resend; không gửi dữ liệu mật/nội bộ. |
| `@sanity/orderable-document-list` | 1.5.1 | MIT | npm (@sanity) | Cho (MIT) | Kéo-thả sắp xếp document trong Studio | Chỉ dùng trong Studio (desk structure), không vào bundle public runtime theo cách tăng rủi ro. |

## Ghi chú vận hành
- Secret (RESEND_API_KEY, SANITY_* tokens) chỉ ở `.env.local` (gitignored) + env Vercel. KHÔNG commit, KHÔNG in ra log/report.
- Nội dung form người dùng rời máy chủ qua Resend (dịch vụ ngoài) — đây là chủ đích của tính năng; không đính kèm dữ liệu khách/NDA khác.
