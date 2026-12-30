---
title: mo hinh khuech tan tiem an
created_at: '2026-12-30'
updated_at: '2026-12-30'
---
**Mô hình khuếch tán tiềm ẩn (Latent Diffusion Models – LDM)** là kiến trúc mô hình sinh (Generative Model) kết hợp giữa mô hình khuếch tán (Diffusion Models) và bộ tự mã hóa biến phân (Variational Autoencoder – VAE). Ý tưởng cốt lõi của LDM là **thực hiện quá trình sinh và khử nhiễu trong không gian tiềm ẩn (Latent Space) thay vì trực tiếp trên không gian điểm ảnh (Pixel Space)**, qua đó giảm đáng kể chi phí tính toán và bộ nhớ mà vẫn duy trì khả năng tái tạo hình ảnh có chất lượng cao.

## 1. Vấn đề của khuếch tán trong không gian điểm ảnh

Các mô hình khuếch tán truyền thống thực hiện quá trình thêm nhiễu và khử nhiễu trực tiếp trên tensor biểu diễn hình ảnh. Mỗi hình ảnh được cấu thành từ hàng triệu giá trị điểm ảnh, khiến mô hình phải xử lý một lượng dữ liệu lớn qua nhiều bước lặp.

Chẳng hạn, một hình ảnh RGB có độ phân giải 512 × 512 chứa:

-  512 × 512 × 3 = 786.432 giá trị điểm ảnh.
-  Mỗi bước khử nhiễu phải xử lý biểu diễn có kích thước tương ứng.
-  Chi phí tính toán tăng đáng kể khi độ phân giải hình ảnh và số bước sinh tăng lên.

LDM giải quyết vấn đề này bằng cách nén hình ảnh thành một biểu diễn có kích thước nhỏ hơn trong không gian tiềm ẩn. Mô hình chỉ cần thực hiện quá trình khuếch tán trên biểu diễn nén, sau đó giải mã kết quả thành hình ảnh hoàn chỉnh.

## 2. Ba giai đoạn hoạt động của LDM

Quy trình cơ bản gồm ba giai đoạn: mã hóa, khuếch tán trong không gian tiềm ẩn và giải mã.

### Giai đoạn 1: Nén hình ảnh bằng VAE

Bộ mã hóa (Encoder) của Variational Autoencoder chuyển hình ảnh từ không gian điểm ảnh sang không gian tiềm ẩn.

Ví dụ, trong cấu hình VAE kinh điển của Stable Diffusion:

-  Ảnh đầu vào: 512 × 512 × 3.
-  Biểu diễn tiềm ẩn: 64 × 64 × 4.
-  Số lượng phần tử giảm từ 786.432 xuống 16.384, tương đương giảm 48 lần.

Điều quan trọng là VAE không đơn thuần thu nhỏ kích thước hình ảnh. Nó học cách biểu diễn những đặc trưng quan trọng của hình ảnh dưới dạng một tensor có số chiều thấp hơn, giúp mô hình xử lý thông tin trong một không gian hiệu quả hơn.

### Giai đoạn 2: Khuếch tán và khử nhiễu trong Latent Space

Đây là thành phần trung tâm của LDM.

Trong quá trình huấn luyện, mô hình học cách dự đoán và loại bỏ nhiễu được thêm vào biểu diễn tiềm ẩn. Trong quá trình sinh ảnh, nó bắt đầu từ một biểu diễn nhiễu và từng bước biến đổi thành một biểu diễn tiềm ẩn có cấu trúc.

Quá trình này có thể được điều kiện hóa (Conditioning) bằng nhiều loại thông tin:

-  **Text conditioning:** Embedding của văn bản mô tả, cho phép mô hình tạo ảnh dựa trên prompt.
-  **Image conditioning:** Hình ảnh đầu vào, hỗ trợ các tác vụ biến đổi hoặc chỉnh sửa ảnh.
-  **Additional conditioning:** Những thông tin bổ sung như độ sâu, tư thế hoặc cấu trúc không gian.

Cơ chế Cross-Attention thường được sử dụng để kết nối biểu diễn hình ảnh với thông tin điều kiện, giúp mô hình tạo ra nội dung phù hợp với yêu cầu đầu vào.

Không gian tiềm ẩn vì vậy đóng vai trò là môi trường tính toán chính, nơi mô hình hình thành bố cục, cấu trúc và các đặc trưng của hình ảnh trước khi chuyển chúng thành điểm ảnh.

### Giai đoạn 3: Giải mã bằng VAE

Sau khi hoàn thành quá trình khử nhiễu, biểu diễn tiềm ẩn được đưa vào bộ giải mã (Decoder) của VAE.

Decoder chuyển tensor tiềm ẩn trở lại không gian điểm ảnh, tạo thành hình ảnh RGB có độ phân giải mong muốn.

Có thể tóm tắt toàn bộ quy trình:

**Pixel Space → VAE Encoder → Latent Space → Diffusion / Denoising → Latent Space → VAE Decoder → Pixel Space.**

## 3. Sự chuyển dịch từ U-Net sang Diffusion Transformer

Trong các thế hệ LDM ban đầu, mạng U-Net là kiến trúc phổ biến đảm nhiệm nhiệm vụ dự đoán nhiễu và khử nhiễu.

U-Net sử dụng cấu trúc Encoder–Decoder kết hợp các kết nối tắt (Skip Connections), cho phép xử lý thông tin ở nhiều mức độ phân giải và bảo toàn đặc trưng không gian.

Tuy nhiên, sự phát triển của kiến trúc Transformer đã mở ra hướng tiếp cận mới: **Diffusion Transformer (DiT)**.

DiT sử dụng các khối Transformer để xử lý biểu diễn tiềm ẩn, tận dụng cơ chế Attention nhằm mô hình hóa mối quan hệ giữa các vùng thông tin. Kiến trúc này có khả năng mở rộng quy mô thông qua việc tăng kích thước mô hình, số lượng khối và tài nguyên huấn luyện.

Một số hướng phát triển tiêu biểu:

-  **U-Net:** Kiến trúc chủ đạo trong các thế hệ Stable Diffusion đầu tiên.
-  **DiT:** Sử dụng Transformer làm backbone cho quá trình sinh ảnh.
-  **Flow Matching:** Một phương pháp huấn luyện mô hình sinh dựa trên việc học trường vận tốc hoặc trường vector, cho phép biến đổi từ phân phối nhiễu sang phân phối dữ liệu. Phương pháp này không đồng nghĩa với DiT, nhưng có thể kết hợp với kiến trúc Transformer.

Stable Diffusion 3 và FLUX.1 là những ví dụ tiêu biểu cho xu hướng sử dụng Transformer và các phương pháp dựa trên flow matching trong mô hình sinh ảnh hiện đại.

## 4. Vì sao LDM quan trọng?

LDM tạo ra một bước tiến quan trọng trong việc tối ưu hóa mô hình sinh ảnh nhờ thay đổi không gian tính toán.

**Thứ nhất, giảm chi phí tính toán.** Việc thực hiện khuếch tán trên biểu diễn nén giúp giảm số lượng phần tử cần xử lý so với không gian điểm ảnh, đặc biệt hữu ích khi sinh ảnh có độ phân giải cao.

**Thứ hai, giảm yêu cầu bộ nhớ.** Tensor tiềm ẩn nhỏ hơn đáng kể so với tensor hình ảnh ban đầu, giúp giảm áp lực lên bộ nhớ GPU trong quá trình huấn luyện và suy luận.

**Thứ ba, duy trì đặc trưng ngữ nghĩa.** Không gian tiềm ẩn được học để giữ lại những thông tin quan trọng phục vụ tái tạo hình ảnh, cho phép mô hình hoạt động hiệu quả mà không phải xử lý trực tiếp toàn bộ giá trị điểm ảnh.

**Thứ tư, hỗ trợ nhiều tác vụ sinh ảnh.** Cùng một nguyên lý có thể được mở rộng cho text-to-image, image-to-image, inpainting và các tác vụ chỉnh sửa hình ảnh có điều kiện.

## 5. Một số giới hạn của LDM

Việc nén hình ảnh không hoàn toàn miễn phí. Quá trình mã hóa và giải mã có thể làm mất một số thông tin, đặc biệt là những chi tiết nhỏ hoặc đặc trưng tần số cao.

Ngoài ra, chất lượng hình ảnh cuối cùng phụ thuộc vào cả bộ tự mã hóa VAE lẫn mô hình khuếch tán. Một latent representation không đủ khả năng bảo toàn thông tin sẽ giới hạn chất lượng tái tạo, ngay cả khi mô hình khuếch tán được huấn luyện tốt.

Do đó, LDM là một sự đánh đổi giữa hiệu quả tính toán và độ trung thực của hình ảnh, thay vì một phương pháp nén không mất dữ liệu.

## Kết luận

Điểm đột phá của Latent Diffusion Models không nằm ở việc thay đổi hoàn toàn nguyên lý khuếch tán, mà ở việc **thay đổi không gian nơi quá trình khuếch tán diễn ra**.

Thay vì yêu cầu mô hình xử lý trực tiếp hàng trăm nghìn hoặc hàng triệu giá trị điểm ảnh, LDM chuyển hình ảnh thành một biểu diễn tiềm ẩn nhỏ gọn, thực hiện quá trình sinh trong không gian này rồi giải mã thành kết quả cuối cùng.

Sự kết hợp giữa VAE, Diffusion Models và các kiến trúc như U-Net hay Transformer đã trở thành nền tảng quan trọng của nhiều hệ thống sinh hình ảnh hiện đại.
