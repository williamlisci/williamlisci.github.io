---
title: "Giả thuyết Riemann"
created_at: '2026-11-09'
updated_at: '2026-12-10'
---

# Giả thuyết Riemann

**Giả thuyết Riemann** (*Riemann Hypothesis – RH*) do Bernhard Riemann đề xuất năm 1859 là bài toán trọng tâm của lý thuyết số giải tích, đồng thời là một trong Bảy bài toán thiên niên kỷ của Viện Toán học Clay (2000) và là bài toán duy nhất kế thừa từ danh sách Bài toán thứ 8 của David Hilbert năm 1900. Phát biểu về vị trí các không điểm của **hàm zeta Riemann** thực chất chi phối hiểu biết của chúng ta về quy luật phân bố của các số nguyên tố.

## 1. Phân bố số nguyên tố và sai số tiệm cận

Theo định lý cơ bản của số học, mọi số nguyên lớn hơn 1 đều phân tích duy nhất thành tích các số nguyên tố. Dù vậy, vị trí xuất hiện của các số nguyên tố không theo chu kỳ cố định.

Khi $x$ tăng, mật độ số nguyên tố giảm dần. Định lý số nguyên tố cho xấp xỉ tiệm cận của hàm đếm số nguyên tố $\pi(x)$:

$$
\pi(x)\sim\frac{x}{\ln x}
$$

Công thức này chỉ mô tả xu hướng trung bình. Giả thuyết Riemann nhắm tới bản chất và biên độ dao động của phần sai lệch giữa số lượng số nguyên tố thực tế và giá trị xấp xỉ.

## 2. Hàm zeta Riemann và các không điểm

Hàm zeta Riemann $\zeta(s)$ được định nghĩa ban đầu qua chuỗi Dirichlet:

$$
\zeta(s)=\sum_{n=1}^{\infty}\frac{1}{n^s}
$$

Chuỗi hội tụ với $\operatorname{Re}(s)>1$ và mở rộng giải tích ra toàn bộ mặt phẳng phức, chỉ có cực đơn tại $s=1$. Với $\operatorname{Re}(s)>1$, hàm thỏa mãn tích Euler:

$$
\zeta(s)=\prod_{p\ \text{nguyên tố}}
\frac{1}{1-p^{-s}},\qquad \operatorname{Re}(s)>1
$$

Tích Euler nối trực tiếp hàm biến phức $\zeta(s)$ với tập số nguyên tố. Các nghiệm của phương trình $\zeta(s)=0$ chia thành hai nhóm:

- **Không điểm tầm thường:** Các số nguyên âm chẵn $-2,-4,-6,\ldots$ (phát sinh từ các cực của nhân tử lượng giác/gamma trong phương trình hàm).
- **Không điểm không tầm thường:** Các không điểm nằm trong dải tới hạn $0<\operatorname{Re}(s)<1$ (*critical strip*).

## 3. Phát biểu của Giả thuyết Riemann

Giả thuyết Riemann phát biểu:

> Tất cả các không điểm không tầm thường của hàm zeta Riemann đều có phần thực bằng $\frac{1}{2}$.

Với $s=\sigma+it$, điều này tương đương:

$$
\operatorname{Re}(s)=\frac{1}{2}
$$

Đường thẳng $\operatorname{Re}(s)=\frac{1}{2}$ được gọi là **đường thẳng tới hạn** (*critical line*). Thay vì rải rác khắp dải tới hạn, toàn bộ không điểm không tầm thường được dự đoán nằm gọn trên một đường thẳng đứng duy nhất.

## 4. Ý nghĩa và hệ quả toán học

### 4.1. Biên sai số và công thức tường minh

Qua các công thức tường minh nối hàm đếm số nguyên tố với các không điểm của $\zeta(s)$, vị trí của các không điểm quyết định mức dao động của $\pi(x)$. Giả thuyết Riemann tương đương với cận sai số:

$$
\pi(x)=\operatorname{Li}(x)
+O(\sqrt{x}\ln x), \qquad \operatorname{Li}(x)=\int_2^x\frac{dt}{\ln t}
$$

Nếu RH đúng, sai lệch giữa $\pi(x)$ và tích phân logarithm $\operatorname{Li}(x)$ bị khống chế chặt theo bậc $\sqrt{x}\ln x$.

### 4.2. Định lý có điều kiện và thuật toán số học

Nhiều kết quả trong lý thuyết số giải tích là định lý có điều kiện dưới RH hoặc các dạng mở rộng như Giả thuyết Riemann mở rộng/tổng quát (ERH/GRH). Trong khoa học máy tính, công trình năm 1976 của Gary Miller cho thấy có thể xây dựng thuật toán kiểm tra tính nguyên tố thời gian đa thức tất định dưới giả định ERH—khác với thuật toán Miller–Rabin vốn là thuật toán xác suất.

### 4.3. Mật mã học và vật lý lượng tử

- **Mật mã học:** Độ an toàn của RSA dựa trên độ khó phân tích hợp số lớn ra thừa số nguyên tố. Chứng minh RH không tự động cung cấp thuật toán phân tích thừa số nhanh hay làm sụp đổ RSA.
- **Vật lý lý thuyết:** Thống kê khoảng cách giữa các không điểm $\zeta(s)$ thể hiện sự tương đồng mạnh với phân bố trị riêng của ma trận ngẫu nhiên Hermite (được Andrew Odlyzko kiểm chứng số học rộng rãi) và bài toán hỗn loạn lượng tử (*quantum chaos*). Đây là cầu nối liên ngành giàu gợi ý, chưa phải chứng minh cho RH.

## 5. Tiến triển kiểm chứng và mốc năm 2026

- **Kiểm chứng số học:** Các tính toán trên máy tính đã xác nhận hơn 10 nghìn tỷ (đạt mốc 12 nghìn tỷ) không điểm không tầm thường đầu tiên nằm trên đường thẳng tới hạn. Tuy nhiên, tập không điểm là vô hạn nên mọi kiểm chứng hữu hạn đều không thể thay thế chứng minh toán học.
- **Giả thuyết tựa Riemann (tháng 10/2026):** OpenAI công bố các kết quả về giả thuyết tựa Riemann (thu hẹp dải chứa không điểm không tầm thường, gồm bản có hình thức hóa Lean quanh miền $\frac{1}{8}$ đến $\frac{7}{8}$ và bản 49 trang liên quan ngưỡng $\frac{11}{12}$ cùng đối xứng qua $\frac{1}{2}$). Đây vẫn là kết quả yếu hơn RH và tiếp tục được giới chuyên môn rà soát.
- **Hình thức hóa Lean với AI (cuối năm 2026):** Ngày 20/11/2026, Levent Alpöge công bố chứng minh Giả thuyết Riemann dạng mã hình thức hóa Lean phát triển cùng Claude. Ngày 21/11/2026, Lean FRO và Mathlib xác nhận mã biên dịch hợp lệ và chứng minh đúng phát biểu `RiemannHypothesis` của Mathlib. Ngày 4/12/2026, Viện Toán học Clay ghi nhận cột mốc lịch sử này, đồng thời nhấn mạnh quá trình xây dựng sự thấu hiểu toán học đầy đủ vẫn phải tiếp tục.

## 6. Kết luận

Giả thuyết Riemann kết nối giải tích phức, phân bố số nguyên tố và phương pháp tính toán. Các diễn biến năm 2026 cho thấy chứng minh có hỗ trợ AI và kiểm chứng hình thức bằng Lean có thể xử lý cấu trúc lập luận quy mô rất lớn, nhưng thách thức cốt lõi không dừng ở việc vượt qua trình kiểm tra máy: cộng đồng toán học vẫn cần bóc tách ý tưởng, kiểm chứng độc lập và thẩm thấu trọn vẹn chiều sâu khái niệm của chứng minh.