---
title: Mat Ma Hau Luong Tu
created_at: '2026-12-11'
updated_at: '2026-12-11'
---
**Mật mã hậu lượng tử (Post-Quantum Cryptography – PQC)** là hệ thống thuật toán mật mã khóa công khai được thiết kế để vận hành trên hạ tầng máy tính cổ điển nhưng vẫn duy trì khả năng kháng cự trước các cuộc tấn công từ máy tính lượng tử có khả năng giải mã quy mô lớn (*Cryptographically Relevant Quantum Computer* – CRQC).

Khác với mật mã lượng tử (như phân phối khóa lượng tử QKD vốn đòi hỏi kênh truyền vật lý chuyên biệt), PQC thuần túy là giải pháp toán học và phần mềm. Độ an toàn của PQC dựa trên các bài toán được đánh giá là nan giải đối với cả thuật toán cổ điển lẫn thuật toán lượng tử hiện biết, tập trung vào ba họ cấu trúc chính: **mạng tinh thể (lattice-based)**, **hàm băm (hash-based)** và **mã sửa lỗi (code-based)**.

Quá trình chuyển dịch sang PQC không đơn thuần là bài toán thay thế thư viện RSA hay ECC. Đây là cuộc tái cấu trúc toàn diện về kiến trúc phần mềm, chuỗi cung ứng phần cứng, hiệu năng giao thức và năng lực quản trị vòng đời mật mã trong dài hạn.

---

## 1. Bốn rào cản hệ thống cản trở quá trình thay thế mật mã truyền thống

Ngày 13/08/2024, Viện Tiêu chuẩn và Công nghệ Quốc gia Hoa Kỳ (NIST) chính thức ban hành ba tiêu chuẩn PQC đầu tiên:  
* **FIPS 203 (ML-KEM):** Cơ chế đóng gói khóa dựa trên mạng tinh thể.  
* **FIPS 204 (ML-DSA):** Thuật toán chữ ký số dựa trên mạng tinh thể.  
* **FIPS 205 (SLH-DSA):** Thuật toán chữ ký số dựa trên hàm băm không trạng thái.

Tuy nhiên, việc hoàn tất chuẩn hóa chỉ giải quyết bài toán lý thuyết. Khi đưa vào vận hành thực tế, các tổ chức phải đối mặt với bốn rào cản mang tính hệ thống.

### 1.1. Nợ kỹ thuật và sự phụ thuộc chuỗi cung ứng
Báo cáo công bố tháng 10/2026 của Văn phòng Trách nhiệm Giải trình Chính phủ Hoa Kỳ (mã hiệu **GAO-27-108740**) sau khi rà soát 24 cơ quan liên bang cho thấy: **0/24 cơ quan** hoàn thành đầy đủ các thực hành chuẩn bị cốt lõi theo khung đánh giá (bao gồm kiểm kê tài sản mật mã dễ tổn thương, dự toán ngân sách và lập lộ trình chuyển đổi).

Trong khu vực tư nhân, mức độ phức tạp còn gia tăng theo cấp số nhân do tính liên kết chéo của chuỗi cung ứng phần mềm. Một ứng dụng lõi có thể đã kích hoạt PQC, nhưng toàn bộ chuỗi bảo mật vẫn bị vô hiệu hóa nếu các dịch vụ phụ thuộc—như cổng thanh toán, hệ thống quản lý định danh (IAM), cơ sở dữ liệu phân tán hoặc API của bên thứ ba—vẫn duy trì xác thực bằng RSA và ECC.

### 1.2. Ảo giác an toàn từ lớp bảo vệ biên và bài toán phình to PKI
Báo cáo *2026 State of PQC on the Web* (tháng 09/2026) của F5 Labs ghi nhận khoảng **54%** trong số một triệu website hàng đầu thế giới đã hỗ trợ trao đổi khóa hậu lượng tử. Tuy nhiên, khi loại trừ các tên miền sử dụng mạng phân phối nội dung (CDN) của Cloudflare khỏi mẫu thống kê, tỷ lệ này giảm sâu xuống còn **22%**.

Con số chênh lệch 32 điểm phần trăm phản ánh một thực tế: mức độ phổ cập PQC hiện nay chủ yếu đến từ cơ chế bật tự động tại lớp biên (edge infrastructure) của các nhà cung cấp lớn, thay vì năng lực chuyển đổi nội tại của từng doanh nghiệp. Việc mã hóa PQC dừng lại ở điểm cuối CDN trong khi lưu lượng nội bộ (từ CDN về máy chủ gốc, giữa các vi dịch vụ và cơ sở dữ liệu) vẫn dùng TLS cổ điển sẽ tạo ra **ảo giác an toàn** trên bình diện bảo mật đầu cuối (*end-to-end security*).

Bên cạnh đó, việc chuyển đổi từ khóa công khai sang **xác thực hậu lượng tử** gặp phải rào cản hạ tầng nghiêm trọng: kích thước chữ ký PQC lớn gấp hàng chục lần ECDSA khiến dung lượng lưu trữ của hệ thống nhật ký Minh bạch Chứng chỉ (Certificate Transparency – CT logs) có nguy cơ phình to gấp **40 lần**, gây tắc nghẽn băng thông bắt tay TLS nếu giữ nguyên kiến trúc WebPKI truyền thống.

### 1.3. Phần cứng và hệ thống nhúng có vòng đời dài
Nhiều hạ tầng trọng yếu lưu trữ nguyên thủy mật mã trực tiếp trong phần cứng hoặc vi chương trình (firmware), tiêu biểu như mô-đun nền tảng tin cậy (TPM), vi mạch chuyên dụng (ASIC), thẻ thông minh, bộ điều khiển công nghiệp (ICS/SCADA) và thiết bị viễn thông.

Khi thuật toán RSA hoặc ECC được cố định bằng phần cứng (*hard-coded*), việc nâng cấp không thể thực hiện qua bản vá phần mềm mà đòi hỏi thay thế vật lý hoặc thiết kế lại vi mạch. Đối với các hệ thống năng lượng, hàng không hoặc vệ tinh có vòng đời khai thác từ 15 đến 30 năm, thiết bị vẫn hoạt động ổn định về mặt chức năng nhưng đã lỗi thời về mặt mật mã—tạo ra khoản nợ kỹ thuật vật lý cực kỳ tốn kém để xử lý.

### 1.4. Chi phí tài nguyên và bài toán đánh đổi tham số
Các thuật toán PQC đòi hỏi chi phí truyền tải và lưu trữ cao hơn đáng kể so với mật mã đường cong elliptic (ECC):  
* Chữ ký số **SLH-DSA** có kích thước dao động từ **7.856 byte đến 49.856 byte** tùy cấp độ bảo mật (so với 64 byte của ECDSA P-256).  
* Trong khi đó, thuật toán chữ ký dựa trên mạng tinh thể NTRU (**Falcon-512**) chỉ tạo ra chữ ký khoảng **666 byte**, nhưng lại đòi hỏi thuật toán lấy mẫu phức tạp.

Sự chênh lệch này tác động trực tiếp đến kích thước gói tin bắt tay (gây phân mảnh gói tin UDP/TCP), dung lượng bộ nhớ RAM trên vi điều khiển nhúng và độ trễ xác thực. Không tồn tại một thuật toán PQC tối ưu cho mọi kịch bản; kỹ sư hệ thống buộc phải cân bằng giữa mức độ an toàn, băng thông và năng lực tính toán của thiết bị đích.

---

## 2. Lộ trình chuyển đổi: Phân tách tính bí mật và tính xác thực

Mối đe dọa lượng tử không chỉ nằm ở thì tương lai. Kẻ tấn công đang áp dụng chiến thuật **Harvest Now, Decrypt Later (HNDL – Thu thập trước, giải mã sau)**: đánh cắp và lưu trữ các bản mã giao dịch ngay từ hôm nay để chờ giải mã khi máy tính lượng tử hoàn thiện.

Về mặt nhận thức chiến lược, cần phân tách rạch ròi hai mục tiêu bảo mật:  
1. **Bảo mật nội dung (Confidentiality / Trao đổi khóa):** Phải triển khai PQC **ngay lập tức** đối với dữ liệu có vòng đời nhạy cảm kéo dài, vì dữ liệu bị thu thập hôm nay không thể bảo vệ hồi tố.  
2. **Bảo mật xác thực (Authentication / Chữ ký số):** Việc giả mạo chữ ký trong tương lai không làm lộ nội dung các phiên giao dịch đã kết thúc trong quá khứ. Do đó, xác thực PQC chỉ cần hoàn tất *trước* thời điểm CRQC xuất hiện—tuy nhiên, tốc độ phát triển của trí tuệ nhân tạo đang thu hẹp đáng kể quỹ thời gian chuẩn bị này.

Lộ trình chuyển đổi chuẩn hóa gồm bốn giai đoạn:

### 2.1. Giai đoạn 1 – Kiểm kê và phân loại theo vòng đời dữ liệu (Cryptographic Discovery)
Tổ chức cần quét tự động để lập danh mục toàn bộ tài sản mật mã trên toàn hạ tầng: thuật toán, độ dài khóa, chứng chỉ số, thư viện mã nguồn, giao thức mạng (TLS, SSH, IPsec) và phần cứng nhúng.

Thay vì nâng cấp dàn trải, thứ tự ưu tiên phải được xác định dựa trên **vòng đời bảo mật của dữ liệu** (*Shelf-life*) cộng với **thời gian chuyển đổi hệ thống** (*Migration time*) so với thời điểm xuất hiện CRQC (định lý Mosca). Hồ sơ y tế, bí mật quốc gia, sở hữu trí tuệ cốt lõi và dữ liệu tài chính dài hạn phải được ưu tiên hàng đầu.

### 2.2. Giai đoạn 2 – Xây dựng tính linh hoạt mật mã (Crypto-agility)
**Crypto-agility** là năng lực kiến trúc cho phép thay thế thuật toán, độ dài khóa và giao thức mật mã thông qua cấu hình tập trung mà không phải viết lại mã nguồn ứng dụng hay gián đoạn dịch vụ. Việc tách biệt lớp nghiệp vụ khỏi lớp thực thi mật mã (thông qua các giao diện trừu tượng hóa KMS hoặc mô-đun PKCS#11) là điều kiện tiên quyết giúp tổ chức phản ứng nhanh nếu một tiêu chuẩn PQC hiện tại bị phát hiện lỗ hổng trong tương lai.

### 2.3. Giai đoạn 3 – Triển khai cơ chế lai (Hybrid Cryptography)
Trong giai đoạn chuyển tiếp, các giao thức truyền thông kết hợp đồng thời một thuật toán cổ điển và một thuật toán hậu lượng tử để thiết lập khóa phiên—tiêu biểu là nhóm lai **X25519MLKEM768** trong TLS 1.3. Cơ chế này bảo đảm tính an toàn kép: kết nối vẫn được bảo vệ ngay cả khi thuật toán PQC mới phát sinh lỗi thiết kế chưa lường trước, hoặc khi thuật toán cổ điển bị máy tính lượng tử phá vỡ. Tuy nhiên, cần lưu ý rằng trao đổi khóa lai mới chỉ bảo vệ lớp mã hóa đường truyền, chưa thay thế lớp xác thực chứng chỉ số.

### 2.4. Giai đoạn 4 – Chuyển đổi toàn diện và các mốc áp lực ngành (Cutover)
Tổ chức cần ấn định thời hạn ngừng hỗ trợ thuật toán cổ điển (*cutover*) bám sát các mốc thay đổi chính sách của hệ sinh thái trình duyệt và hạ tầng đám mây (tính đến tháng 12/2026):  
* **01/01/2027:** Các sản phẩm mua sắm mới cho Hệ thống An ninh Quốc gia Hoa Kỳ (NSS) bắt buộc hỗ trợ bộ thuật toán CNSA 2.0 của NSA.
* **15/03/2027:** Google Chrome và Microsoft Edge dự kiến ngừng tin cậy các Tổ chức Cấp phát Chứng chỉ (CA) sử dụng khóa ECDSA P-256 trong chuỗi chứng chỉ, đồng thời rút ngắn thời hạn tối đa của chứng chỉ website công khai từ 200 ngày xuống còn **100 ngày**.
* **Quý I – Cuối năm 2027:** Cloudflare dự kiến phát hành rộng rãi chứng chỉ hậu lượng tử sử dụng cấu trúc **Merkle Tree Certificates (MTC)** (giải quyết bài toán phình to CT logs) trong Quý I/2027 và hoàn tất chuyển đổi toàn bộ sản phẩm lẫn hạ tầng nội bộ sang trạng thái hậu lượng tử thuần túy trước hết năm 2027.

---

## 3. ML-KEM: Cơ chế toán học và khả năng kháng tấn công lượng tử

**ML-KEM** (*Module-Lattice-Based Key-Encapsulation Mechanism*, tiền thân là CRYSTALS-Kyber) được chuẩn hóa tại **FIPS 203** với ba bộ tham số tương ứng các cấp độ bảo mật NIST 1, 3 và 5: **ML-KEM-512**, **ML-KEM-768** và **ML-KEM-1024**.

Cả ba bộ tham số đều thực hiện phép toán trên vành đa thức thương:

$$
R_q = \mathbb{Z}_q[X]/(X^{256}+1), \quad \text{với } q = 3329
$$

Mỗi phần tử trong $R_q$ là một đa thức bậc nhỏ hơn $256$ với các hệ số nguyên thuộc trường $\mathbb{Z}_{3329}$.

### 3.1. Mạng tinh thể và các bài toán cơ sở
Một mạng tinh thể (lattice) $\mathcal{L}$ trong không gian $n$ chiều là tập hợp tất cả các tổ hợp tuyến tính nguyên của một hệ $n$ vector cơ sở độc lập tuyến tính $\mathbf{b}_1, \dots, \mathbf{b}_n$:

$$
\mathcal{L} = \left\{ \sum_{i=1}^{n} z_i \mathbf{b}_i \;\middle|\; z_i \in \mathbb{Z} \right\}
$$

Hai bài toán nền tảng định hình độ khó tính toán trên mạng tinh thể gồm:
* **SVP (Shortest Vector Problem):** Tìm một vector khác vector không có chuẩn Euclid nhỏ nhất trong mạng $\mathcal{L}$.
* **CVP (Closest Vector Problem):** Cho một điểm bất kỳ nằm ngoài mạng, tìm điểm thuộc mạng $\mathcal{L}$ có khoảng cách gần điểm đó nhất.

Khi số chiều $n$ lên tới hàng trăm hoặc hàng nghìn, việc tìm ra các cơ sở trực giao tốt để giải SVP/CVP đòi hỏi chi phí tính toán tăng theo hàm mũ.

### 3.2. Bài toán Module-LWE
Bài toán **Learning With Errors (LWE)** thiết lập một hệ phương trình tuyến tính bị làm nhiễu bởi các giá trị ngẫu nhiên nhỏ:

$$
\mathbf{b} = \mathbf{A}\mathbf{s} + \mathbf{e} \pmod q
$$

Trong đó $\mathbf{A}$ là ma trận công khai, $\mathbf{s}$ là vector bí mật và $\mathbf{e}$ là vector nhiễu có các hệ số được lấy mẫu từ phân phối nhị thức tâm không. Nếu khuyết thành phần $\mathbf{e}$, hệ phương trình dễ dàng bị giải bằng phép khử Gauss trong thời gian đa thức. Sự hiện diện của nhiễu $\mathbf{e}$ phá vỡ cấu trúc đại số tuyến tính thông thường, biến việc khôi phục $\mathbf{s}$ từ cặp $(\mathbf{A}, \mathbf{b})$ thành bài toán cực kỳ khó.

**Module-LWE** nâng cấp cấu trúc này từ vector số nguyên sang module trên vành đa thức $R_q$. Cấu trúc đại số có vòng lặp giúp giảm đáng kể kích thước khóa công khai và tăng tốc độ nhân đa thức thông qua Biến đổi Số học Nhanh (NTT – *Number Theoretic Transform*), đồng thời duy trì mức độ bảo mật linh hoạt bằng cách thay đổi hạng của module ($k \in \{2, 3, 4\}$).

### 3.3. Ba pha vận hành của ML-KEM
1. **Tạo khóa (Key Generation):** Hệ thống sinh ma trận công khai $\mathbf{A} \in R_q^{k \times k}$, vector bí mật $\mathbf{s} \in R_q^k$ và vector nhiễu $\mathbf{e} \in R_q^k$, sau đó tính:

   $$
   \mathbf{t} = \mathbf{A}\mathbf{s} + \mathbf{e} \pmod q
   $$

   Khóa công khai gồm cặp $(\mathbf{A}, \mathbf{t})$ đã được nén; khóa bí mật lưu trữ $\mathbf{s}$.
2. **Đóng gói khóa (Encapsulation):** Bên gửi sinh giá trị ngẫu nhiên, mã hóa thông điệp thành bản mã $\mathbf{c} = (\mathbf{u}, v)$ bằng khóa công khai $(\mathbf{A}, \mathbf{t})$ kèm các thành phần nhiễu mới, đồng thời dẫn xuất khóa phiên dùng chung $K$.
3. **Giải đóng gói (Decapsulation):** Bên nhận dùng khóa bí mật $\mathbf{s}$ tính hiệu $v - \mathbf{s}^T \mathbf{u} \pmod q$. Nhờ tính giao hoán của phép nhân đa thức, các thành phần bí mật triệt tiêu lẫn nhau, chỉ để lại thông điệp gốc cộng với một lượng nhiễu tổng hợp nhỏ. Thuật toán thực hiện làm tròn để loại bỏ nhiễu và tái tạo chính xác khóa phiên $K$ (kèm cơ chế biến đổi Fujisaki-Okamoto nhằm chống tấn công bản mã chọn lọc IND-CCA2).

### 3.4. Giới hạn của thuật toán Shor và đánh giá độ phức tạp lượng tử
Thuật toán Shor khai thác Biến đổi Fourier Lượng tử (QFT) để tìm chu kỳ của hàm số, qua đó giải quyết hiệu quả bài toán phân tích thừa số nguyên (phá vỡ RSA) và logarit rời rạc (phá vỡ ECC). Tuy nhiên, cấu trúc mạng tinh thể có nhiễu của Module-LWE không sở hữu tính chất chu kỳ nhóm ẩn (*Hidden Subgroup Problem* giao hoán) mà thuật toán Shor khai thác.

Dù vậy, miễn nhiễm với Shor không đồng nghĩa với an toàn tuyệt đối. Khi định cỡ tham số cho ML-KEM, các nhà mật mã học phải tính đến thuật toán tìm kiếm lượng tử Grover (làm giảm một nửa số bit an toàn của hàm băm đối xứng) cùng các thuật toán sàng mạng tinh thể (*lattice sieving*) chạy trên máy tính lượng tử. Độ phức tạp tấn công thực tế phụ thuộc vào chi phí giải bài toán SVP lõi thông qua thuật toán BKZ, chứ không thể ước lượng thô sơ theo một hàm mũ đơn giản của số chiều. Về mặt lý thuyết, độ tin cậy của LWE được bảo chứng nhờ các định lý giảm độ khó từ bài toán mạng tinh thể **trường hợp xấu nhất (worst-case)** sang LWE **trường hợp trung bình (average-case)** của Regev.

---

## 4. ML-DSA: Chữ ký số mạng tinh thể và kỹ thuật Fiat-Shamir có hủy bỏ

**ML-DSA** (*Module-Lattice-Based Digital Signature Algorithm*, tiền thân là CRYSTALS-Dilithium) được chuẩn hóa trong **FIPS 204**, vận hành trên vành đa thức:

$$
R_q = \mathbb{Z}_q[X]/(X^{256}+1), \quad \text{với } q = 2^{23} - 2^{13} + 1 = 8380417
$$

Độ an toàn của ML-DSA dựa trên sự kết hợp của hai bài toán khó:  
* **Module-LWE:** Bảo vệ khóa bí mật không bị suy ngược từ khóa công khai.  
* **Module-SIS (Module Short Integer Solution):** Yêu cầu tìm một vector khác không có chuẩn ngắn thỏa mãn phương trình đồng dư tuyến tính thuần nhất—đây là chốt chặn ngăn cản kẻ tấn công giả mạo chữ ký.

### 4.1. Tạo khóa
Thuật toán sinh ma trận công khai $\mathbf{A} \in R_q^{k \times l}$ cùng hai vector bí mật có hệ số nhỏ $\mathbf{s}_1 \in R_q^l$ và $\mathbf{s}_2 \in R_q^k$, sau đó tính:

$$
\mathbf{t} = \mathbf{A}\mathbf{s}_1 + \mathbf{s}_2 \pmod q
$$

Để tối ưu dung lượng, khóa công khai chỉ công bố các bit trọng số cao $\mathbf{t}_1$ của $\mathbf{t}$, trong khi các bit trọng số thấp $\mathbf{t}_0$ được giữ lại trong khóa bí mật để phục vụ việc tạo dữ liệu gợi ý khi ký.

### 4.2. Quy trình ký: Fiat-Shamir với cơ chế lấy mẫu có từ chối
ML-DSA áp dụng biến thể **Fiat-Shamir with Aborts** của Lyubashevsky:
1. Người ký sinh vector che giấu ngẫu nhiên $\mathbf{y} \in R_q^l$ với các hệ số nằm trong khoảng giới hạn $[-\gamma_1 + 1, \gamma_1]$.
2. Tính $\mathbf{w} = \mathbf{A}\mathbf{y} \pmod q$ và trích xuất phần bit cao $\mathbf{w}_1$.
3. Băm thông điệp $\mu$ cùng $\mathbf{w}_1$ để sinh đa thức thử thách thưa $c \in R_q$.
4. Tính vector ứng viên chữ ký:

   $$
   \mathbf{z} = \mathbf{y} + c\mathbf{s}_1
   $$

Nếu công bố trực tiếp $\mathbf{z}$, phân phối thống kê của nó sẽ bị lệch theo hướng của khóa bí mật $\mathbf{s}_1$, cho phép kẻ tấn công khôi phục $\mathbf{s}_1$ sau khi thu thập đủ số lượng chữ ký. Để triệt tiêu rò rỉ thông tin thống kê, ML-DSA áp dụng **cơ chế từ chối (Rejection Sampling)**: thuật toán kiểm tra chuẩn vô cùng của $\mathbf{z}$ và phần bit thấp của $\mathbf{w} - c\mathbf{s}_2$. Nếu vượt ngưỡng an toàn, ứng viên bị hủy bỏ và quy trình lặp lại với vector $\mathbf{y}$ mới cho đến khi phân phối của $\mathbf{z}$ hoàn toàn độc lập với khóa bí mật.

### 4.3. Xác minh chữ ký
Bên xác minh kiểm tra các điều kiện biên về độ lớn của $\mathbf{z}$, sử dụng vector gợi ý (*hint*) đính kèm trong chữ ký để tái tạo chính xác phần bit cao $\mathbf{w}'_1$ từ biểu thức $\mathbf{A}\mathbf{z} - c\mathbf{t}_1 \cdot 2^d \pmod q$, sau đó băm lại với thông điệp để đối chiếu với thử thách $c$.

### 4.4. Đánh giá an toàn trong mô hình QROM
Ngoài việc kháng thuật toán Shor, phân tích bảo mật của ML-DSA được thực hiện trong **Mô hình Tiên tri Ngẫu nhiên Lượng tử (Quantum Random Oracle Model – QROM)**, cho phép kẻ tấn công truy vấn hàm băm ở trạng thái chồng chập lượng tử. Tuy nhiên, chứng minh bảo mật trong QROM chỉ bảo đảm tính vững chắc của thiết kế toán học; trong triển khai thực tế, hệ thống vẫn phải được bảo vệ trước các tấn công kênh bên (*side-channel attacks*) như phân tích điện năng tiêu thụ hoặc thời gian thực thi vòng lặp từ chối.

---

## 5. Đa dạng hóa hệ sinh thái PQC: Tránh rủi ro tập trung giả định toán học

Cả ML-KEM và ML-DSA đều thuộc họ mạng tinh thể có cấu trúc (*structured lattices*). Để tránh kịch bản toàn bộ hạ tầng bảo mật sụp đổ đồng loạt nếu một đột phá toán học phá vỡ cấu trúc vành đa thức $R_q$, NIST duy trì chiến lược đa dạng hóa nền tảng toán học.

### 5.1. Các thuật toán chữ ký số bổ sung
* **SLH-DSA (FIPS 205, tiền thân: SPHINCS+):** Xây dựng hoàn toàn trên hàm băm mật mã (SHA-2 hoặc SHAKE) và cây băm Merkle không trạng thái. SLH-DSA không phụ thuộc vào bất kỳ giả định cấu trúc đại số hay mạng tinh thể nào, đóng vai trò chốt chặn dự phòng tối hậu. Đánh đổi lại là kích thước chữ ký rất lớn (từ 7,8 KB đến gần 50 KB) và tốc độ ký chậm, phù hợp cho ký mã nguồn (code signing) hoặc chứng chỉ gốc (Root CA) ít thay đổi.
* **FN-DSA (dự thảo FIPS 206, tiền thân: Falcon):** Dựa trên mạng tinh thể NTRU, mang lại kích thước chữ ký cực nhỏ (khoảng **666 byte** cho cấp độ 1), lý tưởng cho giao thức mạng hạn chế băng thông. Tuy nhiên, quá trình ký đòi hỏi lấy mẫu Gaussian rời rạc trên cây FFT với độ chính xác cao, rất dễ phát sinh lỗ hổng kênh bên nếu lập trình thiếu cẩn trọng. Tính đến tháng 12/2026, tiêu chuẩn **FIPS 206 vẫn đang trong quá trình hoàn thiện** (NIST đã điều chỉnh thiết kế sang số học dấu phẩy tĩnh – *fixed-point arithmetic* vào tháng 09/2026 để chuẩn hóa kiểm thử) và chưa được ban hành chính thức.

### 5.2. Các thuật toán đóng gói khóa dự phòng
* **HQC (Hamming Quasi-Cyclic):** Ngày 11/03/2025, NIST chính thức lựa chọn HQC sau vòng đánh giá thứ tư để chuẩn hóa làm **cơ chế KEM dự phòng** cho ML-KEM (dự kiến hoàn tất tiêu chuẩn năm 2027). HQC dựa trên bài toán giải mã mã sửa lỗi tuyến tính ngẫu nhiên cấu trúc vòng (*quasi-cyclic codes*), hoàn toàn độc lập với mạng tinh thể.
* **Classic McEliece:** Dựa trên mã Goppa nhị phân với lịch sử hơn 45 năm kiểm chứng. Thuật toán có bản mã cực nhỏ và giải mã rất nhanh, nhưng kích thước khóa công khai lên tới từ **261 KB đến hơn 1,3 MB**, khiến nó khó ứng dụng trong giao thức bắt tay TLS thông thường nhưng phù hợp cho các kênh truyền cố định có thể trao đổi khóa công khai trước.
* **FrodoKEM:** Sử dụng bài toán LWE không cấu trúc (*unstructured LWE*), loại bỏ hoàn toàn cấu trúc vành đa thức để tối đa hóa sự thận trọng về mặt lý thuyết, đổi lại kích thước khóa và băng thông tiêu tốn gấp nhiều lần ML-KEM.

### 5.3. Bảng đối chiếu hệ sinh thái thuật toán PQC

| Thuật toán | Chức năng | Nền tảng toán học | Trạng thái (12/2026) | Đặc điểm kỹ thuật nổi bật |
| :--- | :--- | :--- | :--- | :--- |
| **ML-KEM** | Đóng gói khóa (KEM) | Module-LWE | Tiêu chuẩn **FIPS 203** | Cân bằng tối ưu giữa tốc độ và kích thước khóa/bản mã |
| **HQC** | Đóng gói khóa (KEM) | Mã sửa lỗi (Quasi-cyclic) | Được NIST chọn (dự kiến 2027) | Phương án dự phòng độc lập hoàn toàn với mạng tinh thể |
| **Classic McEliece** | Đóng gói khóa (KEM) | Mã Goppa nhị phân | Ứng viên vòng 4 (tham chiếu) | Bản mã cực nhỏ, nhưng khóa công khai rất lớn (> 260 KB) |
| **FrodoKEM** | Đóng gói khóa (KEM) | LWE không cấu trúc | Tiêu chuẩn hóa ISO (tham chiếu) | Bảo thủ cao về giả định toán học, chi phí băng thông lớn |
| **ML-DSA** | Chữ ký số | Module-LWE & Module-SIS | Tiêu chuẩn **FIPS 204** | Hiệu năng cao, lựa chọn mặc định cho xác thực đa dụng |
| **SLH-DSA** | Chữ ký số | Hàm băm (Cây Merkle) | Tiêu chuẩn **FIPS 205** | Độ tin cậy tối đa, chữ ký lớn (7,8 KB – 49,8 KB), ký chậm |
| **FN-DSA** | Chữ ký số | Mạng tinh thể NTRU | Dự thảo **FIPS 206** (chưa ban hành) | Chữ ký nhỏ (~666 B), triển khai phức tạp, nhạy cảm kênh bên |

---

## 6. Nghịch lý kiểm chứng và vai trò kép của trí tuệ nhân tạo

### 6.1. Thời gian kiểm chứng là thước đo thực sự của độ an toàn
Việc một thuật toán vượt qua nhiều vòng thẩm định quốc tế không đồng nghĩa với sự bất khả xâm phạm. Lịch sử PQC từng ghi nhận bài học đắt giá từ **SIKE** (*Supersingular Isogeny Key Encapsulation*). Từng lọt vào vòng 4 của NIST nhờ kích thước khóa nhỏ nhất, nhưng đến tháng 07/2022, hai nhà nghiên cứu Wouter Castryck và Thomas Decru đã công bố thuật toán tấn công khôi phục khóa dựa trên định lý hình học đại số Kani, phá vỡ hoàn toàn SIKE chỉ trong vài chục phút trên một máy tính cá nhân thông thường.

### 6.2. AI tác động đến biên giới nghiên cứu mật mã và chứng minh hình thức
Sự hội tụ giữa trí tuệ nhân tạo và toán học lý thuyết đang tạo ra hai xu hướng đối nghịch:  
1. **Tăng tốc phát hiện cấu trúc tấn công mới:** Ngày 30/11/2026, Anthropic công bố bốn công trình nghiên cứu toán học được hỗ trợ bởi một phiên bản mô hình Claude nội bộ, đề xuất thuật toán lượng tử có độ phức tạp *quasi-polynomial* nhắm vào một số biến thể của mạng tinh thể có cấu trúc (Ring-LWE và Module-LWE). Tuy nhiên, đánh giá độc lập ngay sau đó của **Cryptography Incident Review Group (CIRG)**—quy tụ 21 chuyên gia mật mã hàng đầu—xác nhận thuật toán này thuộc nhóm *"galactic algorithm"* (đòi hỏi hơn $2^{1000}$ phép toán lượng tử, vượt xa số nguyên tử trong vũ trụ quan sát được) và **không gây ra bất kỳ nguy cơ thực tế nào** đối với ML-KEM hay ML-DSA. Dẫu vậy, phát hiện này chứng minh AI có khả năng tìm ra các đường tắt tiệm cận mà trực giác con người dễ bỏ sót, buộc giới nghiên cứu phải liên tục rà soát cách thức mở rộng tham số của mạng tinh thể.  
2. **Tự động hóa kiểm chứng hình thức (Formal Verification):** Điểm sáng mang tính bước ngoặt trong sự kiện tháng 11/2026 là việc mô hình AI đã tự động chuyển dịch và kiểm chứng toàn bộ **132 định lý chính** của nghiên cứu sang ngôn ngữ chứng minh hình thức **Lean 4**. Trong kỹ thuật phòng thủ, năng lực chứng minh có kiểm chứng máy móc (*machine-checked proofs*) giúp loại bỏ sai sót logic của con người khi thẩm định các chứng minh bảo mật phức tạp và kiểm tra tính đúng đắn của mã nguồn thực thi các thuật toán PQC.

AI vì thế đóng vai trò kép: vừa là công cụ thăm dò điểm yếu toán học, vừa là lá chắn giúp tăng tốc kiểm chứng hình thức và phát hiện lỗi triển khai kênh bên trước khi tin tặc kịp khai thác.

---

## 7. Tổng kết nhận thức chiến lược

Chuyển đổi sang mật mã hậu lượng tử không phải là một dự án nâng cấp phần mềm có điểm kết thúc cố định, mà là sự chuyển dịch sang một mô hình quản trị an ninh mạng thích ứng liên tục dựa trên ba nguyên tắc cốt lõi:

1. **Quản trị rủi ro theo vòng đời dữ liệu và bất đối xứng giao thức:** Ưu tiên triển khai ngay cơ chế trao đổi khóa lai cho dữ liệu dài hạn để vô hiệu hóa nguy cơ HNDL, đồng thời lập lộ trình chuyển đổi xác thực PKI trước các mốc áp đặt của trình duyệt và hệ thống quốc gia trong giai đoạn 2027–2030.
2. **Đa dạng hóa nền tảng toán học song hành cùng Crypto-agility:** Không đặt cược toàn bộ hạ tầng vào một họ thuật toán duy nhất; kết hợp linh hoạt mạng tinh thể, mã sửa lỗi và hàm băm trên một kiến trúc tách biệt lớp mật mã khỏi mã nguồn nghiệp vụ.
3. **Duy trì cảnh giác khoa học:** Tiêu chuẩn hóa là điểm khởi đầu của triển khai thực tế, không phải điểm kết thúc của nghiên cứu. An toàn mật mã chỉ được bảo đảm thông qua phản biện công khai, kiểm chứng hình thức và khả năng nâng cấp hệ thống không gián đoạn.

---

## Tài liệu tham khảo

1. **NIST (2024).** *FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard*; *FIPS 204: Module-Lattice-Based Digital Signature Standard*; *FIPS 205: Stateless Hash-Based Digital Signature Standard*.
2. **NIST (2025).** *NIST IR 8545: Status Report on the Fourth Round of the NIST Post-Quantum Cryptography Standardization Process* (Lựa chọn HQC, tháng 03/2025).
3. **U.S. Government Accountability Office – GAO (2026).** *GAO-27-108740: Quantum Computing: Federal Actions Needed to Prepare for Emerging Cyber Threat* (Tháng 10/2026).
4. **F5 Labs (2026).** *2026 State of PQC on the Web* (Tháng 09/2026).
5. **Cloudflare (2026).** *Project Quantum Leap: Cloudflare will be fully post-quantum in 2027* & *Building a post-quantum certificate authority with Merkle Tree Certificates*.
6. **Anthropic & CIRG (2026).** *Four Papers on Lattices: A Lean 4 Formalization* & *Initial Assessment of Anthropic’s Findings on Lattice Cryptography* (Tháng 11/2026).
7. **Castryck, W., & Decru, T. (2022).** *An Efficient Key Recovery Attack on SIDH*. EUROCRYPT 2023.
