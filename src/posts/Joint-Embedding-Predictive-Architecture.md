---
title: joint embedding predictive architecture
created_at: '2026-12-19'
updated_at: '2026-12-19'
---
## 1. Tổng quan về JEPA

**JEPA (Joint-Embedding Predictive Architecture)** là một khuôn khổ kiến trúc học biểu diễn tự giám sát (*self-supervised representation learning*) được Yann LeCun đề xuất trong bài báo định hướng nghiên cứu *A Path Towards Autonomous Machine Intelligence* (2022) [1]. Nguyên lý cốt lõi của JEPA là tối ưu hóa khả năng dự đoán biểu diễn tiềm ẩn (*latent representation*) của các phần dữ liệu bị che khuất hoặc trạng thái tương lai từ thông tin ngữ cảnh, thay vì tái tạo trực tiếp dữ liệu trong không gian quan sát nguyên thủy (như từng điểm ảnh hoặc từng token).

Về bản chất, JEPA đại diện cho một lựa chọn thiết kế về **hàm mục tiêu học máy** nhằm loại bỏ các biến thiên nhiễu không liên quan đến cấu trúc ngữ nghĩa hoặc động lực học của môi trường, qua đó tập trung dung lượng biểu diễn vào các đặc trưng có tính dự đoán cao.

### 1.1. Phân biệt JEPA với mô hình tạo sinh

Sự khác biệt cơ bản giữa mô hình tạo sinh (*generative models*) và JEPA nằm ở không gian đích của quá trình dự đoán và yêu cầu tái tạo dữ liệu quan sát:

| Tiêu chí | Mô hình tạo sinh (Generative Models) | JEPA |
| :--- | :--- | :--- |
| **Đối tượng dự đoán** | Dữ liệu quan sát hoặc phân phối xác suất của dữ liệu | Biểu diễn nhúng (*embedding*) của dữ liệu mục tiêu |
| **Không gian tối ưu hóa** | Không gian token, điểm ảnh (*pixel*) hoặc không gian tiềm ẩn của bộ tự mã hóa | Không gian biểu diễn học được từ bộ mã hóa mục tiêu |
| **Yêu cầu tái tạo quan sát** | Bắt buộc (trực tiếp hoặc thông qua bộ giải mã) | Không bắt buộc trong quá trình tiền huấn luyện |
| **Xử lý nhiễu chi tiết cao** | Phải phân bổ dung lượng để mô hình hóa cả chi tiết ngẫu nhiên | Có khả năng lọc bỏ thông tin nhiễu không thể dự đoán |
| **Khả năng sinh nội dung** | Trực tiếp sinh văn bản, hình ảnh, âm thanh hoặc video | Yêu cầu huấn luyện bổ sung một bộ giải mã (*decoder*) chuyên biệt |
| **Cơ chế lập kế hoạch** | Mô phỏng quỹ đạo quan sát hoặc trạng thái tiềm ẩn | Dự đoán quỹ đạo chuyển trạng thái trực tiếp trong không gian nhúng |

Cần lưu ý rằng các mô hình tạo sinh hiện đại (như mô hình khuếch tán tiềm ẩn — *Latent Diffusion Models*) cũng thực hiện quá trình dự đoán trong không gian tiềm ẩn trước khi giải mã. Tuy nhiên, điểm phân tách cốt lõi là mô hình tạo sinh hướng tới việc khớp phân phối dữ liệu để tái tạo đầy đủ tín hiệu quan sát, trong khi JEPA chỉ giữ lại các thông tin cần thiết để thỏa mãn bài toán dự đoán biểu diễn. Hai phương pháp này không loại trừ lẫn nhau và có thể tích hợp trong cùng một hệ thống đa nhiệm.

### 1.2. Cơ sở lý thuyết của dự đoán trong không gian biểu diễn

Trong môi trường vật lý, dữ liệu cảm biến thô chứa đồng thời hai loại thông tin: các biến trạng thái có cấu trúc (vị trí, vận tốc, quan hệ hình học, tương tác vật lý) và các yếu tố biến thiên nhiễu hoặc khó dự đoán (biến đổi ánh sáng vi mô, kết cấu bề mặt ngẫu nhiên, nhiễu cảm biến). 

Việc ép buộc mô hình dự đoán chính xác từng điểm ảnh buộc hệ thống phải tiêu tốn tham số để mô hình hóa các chi tiết ngẫu nhiên không phục vụ cho việc ra quyết định. Ngược lại, dự đoán ở mức độ biểu diễn cho phép bộ mã hóa loại bỏ các biến thiên bất định ở cấp độ thấp. Dù vậy, JEPA không tự động phân tách hoàn hảo thông tin hữu ích khỏi nhiễu; cấu trúc của các đặc trưng được giữ lại phụ thuộc chặt chẽ vào kiến trúc mạng, chiến lược che dữ liệu (*masking strategy*), hàm mục tiêu và cơ chế chống sụp đổ biểu diễn.

---

## 2. Cấu trúc toán học và các thành phần cốt lõi

Một kiến trúc JEPA tiêu chuẩn bao gồm ba thành phần chức năng:

1. **Bộ mã hóa ngữ cảnh (*Context Encoder* — $E_{\theta}$):** Tiếp nhận phần dữ liệu quan sát được $x_c$ (ví dụ: các vùng ảnh không bị che hoặc chuỗi khung hình quá khứ) và ánh xạ thành biểu diễn ngữ cảnh:

   $$
   z_c = E_{\theta}(x_c)
   $$

2. **Bộ mã hóa mục tiêu (*Target Encoder* — $E_{\bar{\theta}}$):** Tiếp nhận phần dữ liệu mục tiêu $x_t$ (ví dụ: vùng ảnh bị che hoặc khung hình tương lai) để tạo ra biểu diễn tham chiếu:

   $$
   z_t = E_{\bar{\theta}}(x_t)
   $$

3. **Bộ dự đoán (*Predictor* — $P_{\phi}$):** Sử dụng biểu diễn ngữ cảnh $z_c$ kết hợp với biến điều kiện $m$ (chẳng hạn tọa độ không gian của vùng bị che hoặc vector hành động $a_t$) để ước lượng biểu diễn mục tiêu:

   $$
   \hat{z}_t = P_{\phi}(z_c, m)
   $$

### 2.1. Hàm mục tiêu và cơ chế cập nhật tham số

Trong các triển khai phổ biến như I-JEPA và V-JEPA, hàm mất mát dự đoán được định nghĩa thông qua khoảng cách $d(\cdot, \cdot)$ (thường là chuẩn $L_1$ hoặc $L_2$) trong không gian nhúng:

$$
\mathcal{L}_{\text{pred}}(\theta, \phi) = \mathbb{E}_{(x_c, x_t, m)} \left[ d\left( P_{\phi}(E_{\theta}(x_c), m), \, \operatorname{sg}(E_{\bar{\theta}}(x_t)) \right) \right]
$$

Trong đó $\operatorname{sg}(\cdot)$ ký hiệu phép dừng gradient (*stop-gradient*). Để ngăn chặn hiện tượng sụp đổ biểu diễn (*representation collapse*) — khi cả hai bộ mã hóa cùng hội tụ về một vector hằng số nhằm triệt tiêu sai số dự đoán — tham số $\bar{\theta}$ của Target Encoder thường không được cập nhật trực tiếp bằng lan truyền ngược, mà được cập nhật theo cơ chế **Trung bình trượt hàm mũ (*Exponential Moving Average* — EMA)** từ tham số $\theta$ của Context Encoder:

$$
\bar{\theta} \leftarrow \tau \bar{\theta} + (1 - \tau)\theta
$$

với hệ số suy giảm $\tau \in [0, 1)$ thường được chọn gần $1$ (ví dụ $\tau = 0,996$). 

Về mặt định nghĩa nguyên lý, EMA và stop-gradient là các kỹ thuật ổn định hóa thực nghiệm chứ không phải điều kiện tiên quyết duy nhất. Các nghiên cứu gần đây như **LeJEPA (2025)** đã chứng minh khả năng huấn luyện JEPA trực tiếp mà không cần cơ chế teacher-student EMA hay stop-gradient thông qua các ràng buộc điều chuẩn phân phối có cơ sở lý thuyết [6].

---

## 3. Động lực học tiềm ẩn và bài toán bất định tương lai

### 3.1. Tính chất của không gian tiềm ẩn (*Latent Space*)

Không gian tiềm ẩn $z = E_{\theta}(x)$ mã hóa cấu trúc của dữ liệu đầu vào dưới dạng các vector liên tục. Tuy nhiên, về mặt hình thức, không gian này không mặc nhiên đẳng cấu với không gian trạng thái vật lý thực tế:

* Các chiều của vector $z$ không nhất thiết tương ứng trực tiếp với các biến vật lý diễn giải được (như tọa độ Descartes, vận tốc góc hay hệ số ma sát).
* Khoảng cách Euclid $\|z_i - z_j\|_2$ nhỏ trong không gian nhúng không bảo đảm rằng hai trạng thái vật lý $x_i$ và $x_j$ có thể chuyển đổi qua lại bằng một hành động đơn giản, và ngược lại.

Do đó, tính hữu dụng của một không gian tiềm ẩn đối với bài toán điều khiển phải được kiểm chứng thông qua khả năng hỗ trợ các thuật toán tối ưu hóa hành động và độ chính xác khi dự đoán hệ quả của tương tác vật lý.

### 3.2. Bài toán đa tương lai khả dĩ (*Multimodal Future Uncertainty*)

Khi mở rộng JEPA sang dự đoán chuỗi thời gian $\hat{z}_{t+k} = P_{\phi}(z_t, k)$, hệ thống phải đối mặt với tính bất định nội tại của môi trường: từ một trạng thái hiện tại $z_t$, tồn tại nhiều trạng thái tương lai $z_{t+k}$ hợp lệ (ví dụ: một vật thể tại điểm cân bằng không bền có thể ngã theo nhiều hướng).

Nếu sử dụng một Predictor tất định (*deterministic*) kết hợp với hàm mất mát bình phương ($L_2$), mô hình sẽ có xu hướng hội tụ về kỳ vọng toán học (giá trị trung bình) của tất cả các kết quả khả dĩ. Biểu diễn trung bình này thường nằm ngoài đa tạp (*manifold*) của các trạng thái vật lý hợp lệ. Để khắc phục hạn chế này trong các mô hình thế giới, kiến trúc cần tích hợp một hoặc nhiều cơ chế sau:

* **Điều kiện hóa theo hành động (*Action-Conditioning*):** Loại bỏ bất định xuất phát từ tác nhân bằng cách cung cấp chuỗi hành động $a_{t:t+k-1}$ làm đầu vào cho Predictor.
* **Biến tiềm ẩn ngẫu nhiên (*Stochastic Latent Variables*):** Bổ sung biến nhiễu $u \sim p(u)$ để tham số hóa các nhánh diễn biến khác nhau của môi trường.
* **Mô hình hóa phân phối (*Distributional Prediction*):** Dự đoán phân phối xác suất $p_{\phi}(z_{t+1} \mid z_t, a_t)$ thay vì một ước lượng điểm duy nhất.

---

## 4. Tiến trình phát triển và các biến thể tiêu biểu của JEPA

Họ kiến trúc JEPA đã được mở rộng từ xử lý ảnh tĩnh sang video, đa phương thức thị giác-ngôn ngữ, mô hình hóa phân cấp và điều khiển robot:

### 4.1. I-JEPA (2023): Học biểu diễn thị giác từ ảnh tĩnh

Được Assran và cộng sự giới thiệu năm 2023 [2], **I-JEPA (Image-based JEPA)** áp dụng cơ chế dự đoán biểu diễn trên kiến trúc Vision Transformer (ViT). Mô hình trích xuất một vùng ngữ cảnh lớn và dự đoán biểu diễn của nhiều vùng mục tiêu bị che khuất (*multi-block masking*). Phương pháp này cho phép học các đặc trưng ngữ nghĩa cấp cao mà không cần sử dụng các phép biến đổi tăng cường dữ liệu thủ công (*hand-crafted data augmentations*) như cắt xén hay biến đổi màu sắc vốn phổ biến trong học tương phản (*contrastive learning*).

### 4.2. V-JEPA (2024) và V-JEPA 2 (2025): Mở rộng sang không gian - thời gian và điều khiển

* **V-JEPA (2024):** Bardes và cộng sự mở rộng nguyên lý JEPA sang dữ liệu video bằng chiến lược che theo khối không gian-thời gian (*spatiotemporal masking*) trên tập dữ liệu 2 triệu video [3]. Phiên bản ViT-H/16 đạt độ chính xác 81,9% trên Kinetics-400, 72,2% trên Something-Something v2 và 77,9% trên ImageNet-1K mà không cần tái tạo điểm ảnh.
* **V-JEPA 2 và V-JEPA 2-AC (2025):** Công bố vào tháng 6/2025 bởi Assran và cộng sự [4], V-JEPA 2 mở rộng quy mô tiền huấn luyện lên hơn 1 triệu giờ video, đạt 77,3% top-1 accuracy trên Something-Something v2 và 39,7 recall-at-5 trên Epic-Kitchens-100. Đặc biệt, biến thể **V-JEPA 2-AC (Action-Conditioned)** được tinh chỉnh với dưới 62 giờ dữ liệu tương tác robot không nhãn từ bộ dữ liệu DROID. Hệ thống cho phép triển khai điều khiển trực tiếp (*zero-shot*) trên cánh tay robot Franka trong môi trường mới cho các tác vụ cầm nắm và di chuyển vật thể thông qua lập kế hoạch trong không gian nhúng, mặc dù vẫn phụ thuộc vào hình ảnh mục tiêu định sẵn và tốc độ của bộ tìm kiếm hành động.

### 4.3. LeJEPA (2025): Chuẩn hóa lý thuyết và chống sụp đổ biểu diễn

Do Randall Balestriero và Yann LeCun công bố cuối năm 2025 [6], **LeJEPA** giải quyết sự phụ thuộc vào các kỹ thuật kinh nghiệm (EMA, stop-gradient, lịch điều chỉnh siêu tham số phức tạp) bằng cách đề xuất hàm điều chuẩn **SIGReg (*Sketched Isotropic Gaussian Regularization*)**. 

Phương pháp này chiếu ngẫu nhiên các vector nhúng xuống không gian một chiều và sử dụng kiểm định thống kê Epps-Pulley để ép phân phối của chúng hội tụ về phân phối chuẩn đẳng hướng (*isotropic Gaussian*) — phân phối được chứng minh là tối ưu nhằm giảm thiểu độ lệch cho các bộ phân loại tuyến tính và phi tuyến hạ nguồn:

$$
\mathcal{L}_{\text{LeJEPA}} = (1 - \lambda)\mathcal{L}_{\text{pred}} + \lambda\mathcal{L}_{\text{SIGReg}}
$$

LeJEPA đạt độ phức tạp tuyến tính về thời gian và bộ nhớ theo kích thước lô (*batch size*), loại bỏ yêu cầu về mạng teacher-student và đạt 79% độ chính xác đánh giá tuyến tính trên ImageNet-1K với kiến trúc ViT-H/14.

### 4.4. VL-JEPA (2025–2026): Tích hợp thị giác và ngôn ngữ

Công bố tại ICLR 2026 bởi Chen và cộng sự [5], **VL-JEPA** thay thế cơ chế sinh văn bản tự hồi quy từng token bằng việc dự đoán trực tiếp **embedding liên tục của văn bản mục tiêu** từ đầu vào thị giác và câu truy vấn. Một bộ giải mã văn bản nhẹ chỉ được kích hoạt chọn lọc (*selective decoding*) khi cần xuất ra ngôn ngữ tự nhiên. Trong các thiết lập đối chứng, VL-JEPA sử dụng ít hơn 50% tham số huấn luyện so với các mô hình thị giác-ngôn ngữ (VLM) dự đoán token truyền thống và giảm khoảng 2,85 lần chi phí giải mã mà vẫn duy trì hiệu năng tương đương trên các tác vụ phân loại mở, truy xuất video và hỏi đáp thị giác (VQA).

### 4.5. H-JEPA (2026): Mô hình thế giới phân cấp cho lập kế hoạch dài hạn

Được Zhang và cộng sự đề xuất năm 2026 [7], **H-JEPA (Hierarchical JEPA)** giải quyết hạn chế về tầm nhìn dự đoán ngắn hạn của các JEPA phẳng bằng cách xây dựng hệ thống nhiều tầng biểu diễn tương ứng với các thang thời gian khác nhau. Tầng cao nhất loại bỏ các chi tiết biến thiên nhanh để lưu giữ các biến trạng thái vĩ mô, từ đó tạo ra các mục tiêu phụ (*sub-goals*) dẫn đường cho các tầng thấp hơn tối ưu hóa hành động chi tiết. Trên môi trường điều hướng thị giác *Visual AntMaze*, kiến trúc H-JEPA ba tầng nâng tỷ lệ hoàn thành nhiệm vụ từ 18% (ở mô hình phẳng) lên 73% với chi phí tính toán thấp hơn, đồng thời bước đầu cho thấy khả năng cải thiện độ trung thực khi lập kế hoạch ngoại tuyến trên dữ liệu robot DROID.

---

## 5. Ứng dụng JEPA trong Mô hình thế giới và Điều khiển Robot

### 5.1. Ranh giới giữa JEPA và World Model

**Mô hình thế giới (*World Model*)** là hệ thống mô phỏng động lực học của môi trường để dự đoán sự biến đổi trạng thái dưới tác động của hành động. JEPA cung cấp một nguyên lý học biểu diễn và kiến trúc dự đoán để xây dựng mô hình thế giới, nhưng hai khái niệm này không đồng nhất: các biến thể chỉ học biểu diễn thụ động như I-JEPA hay V-JEPA không có khả năng điều khiển, trong khi các mô hình thế giới như Dreamer sử dụng cơ chế tái tạo quan sát thay vì nguyên lý JEPA.

### 5.2. Lập kế hoạch dựa trên tìm kiếm trong không gian tiềm ẩn

Để chuyển hóa một mô hình dự đoán có điều kiện hành động $\hat{z}_{t+1} = P_{\phi}(z_t, a_t)$ thành hệ thống lập kế hoạch, kiến trúc cần kết hợp với cơ chế **Điều khiển dự báo theo mô hình (*Model Predictive Control* — MPC)**. Tại mỗi bước thời gian $t$, hệ thống mã hóa trạng thái hiện tại $z_t = E_{\theta}(x_t)$ và trạng thái mục tiêu $z_g = E_{\theta}(x_g)$, sau đó tìm chuỗi hành động $a_{t:t+T-1}$ tối thiểu hóa hàm chi phí tổng hợp:

$$
J(a_{t:t+T-1}) = \lambda_g \|\hat{z}_{t+T} - z_g\|_2^2 + \lambda_a \mathcal{L}_{\text{action}}(a_{t:t+T-1}) + \lambda_s \mathcal{L}_{\text{safety}}(\hat{z}_{t:t+T})
$$

Thuật toán **Cross-Entropy Method (CEM)** thường được sử dụng để tối ưu hóa hàm chi phí này thông qua lấy mẫu lặp lại mà không cần tính đạo hàm qua mô hình chuyển trạng thái. Trong thực nghiệm đối chứng trên GPU NVIDIA RTX 4090 được báo cáo cùng V-JEPA 2 [4], việc lập kế hoạch bằng CEM trên không gian nhúng của V-JEPA 2-AC mất khoảng 16 giây cho mỗi bước hành động — nhanh hơn khoảng 15 lần so với mô hình thế giới tạo sinh Cosmos (khoảng 4 phút). Tuy nhiên, độ trễ 16 giây vẫn là rào cản lớn đối với các vòng lặp điều khiển thời gian thực tần số cao.

### 5.3. Chuyển dịch sang chính sách hành động trực tiếp: INTACT (2026)

Nhằm khắc phục nút thắt cổ chai về độ trễ của thuật toán tìm kiếm CEM, Sun và cộng sự đã giới thiệu **INTACT (*INtent-To-ACTion*)** vào năm 2026 [9]. Thay vì tách rời giai đoạn dự đoán và giai đoạn tìm kiếm, INTACT sử dụng một cấu trúc đầu vào đẳng cấu (*isomorphic*) để huấn luyện đồng thời động lực học thuận và ánh xạ trực tiếp từ ý định mục tiêu sang phân phối hành động $p_{\eta}(a_t \mid z_t, z_g)$ trên dữ liệu quỹ đạo không có nhãn phần thưởng.

Theo báo cáo thực nghiệm (cập nhật tháng 12/2026), INTACT đạt tỷ lệ thành công trung bình 95,61% trên bốn tác vụ thao tác thị giác ở chế độ điều khiển trực tiếp (không cần tìm kiếm CEM), đạt độ trễ suy luận từ 3,9–4,8 ms (giảm khoảng 300 lần độ trễ lập kế hoạch so với phương pháp tìm kiếm CEM truyền thống) và đạt tỷ lệ thành công 60% trong thử nghiệm chuyển giao trực tiếp từ mô phỏng sang robot thực (*sim-to-real*). Dù vậy, đối với các môi trường có vật cản động phức tạp, việc kết hợp chính sách trực tiếp làm bộ đề xuất hành động và dùng mô hình thế giới để kiểm chứng cục bộ (*guarded verification*) vẫn là hướng tiếp cận cân bằng nhất giữa tốc độ và độ an toàn.

---

## 6. Đối chiếu JEPA với RSSM và State-Space Models

Trong nghiên cứu mô hình thế giới và mô hình hóa chuỗi, JEPA thường được đặt cạnh **RSSM (*Recurrent State-Space Model*)** và các **Mô hình không gian trạng thái (*State-Space Models* — SSM)** như S4 hay Mamba. Cần phân định rõ cấp độ khái niệm của ba phương pháp này:

| Tiêu chí | JEPA | RSSM (trong họ Dreamer) | SSM (S4, Mamba) |
| :--- | :--- | :--- | :--- |
| **Bản chất khái niệm** | Nguyên lý mục tiêu học biểu diễn dự đoán | Kiến trúc mô hình hóa động lực học tiềm ẩn | Họ kiến trúc mạng nơ-ron xử lý chuỗi |
| **Cấu trúc trạng thái** | Vector hoặc tập vector nhúng liên tục | Kết hợp trạng thái tất định ($h_t$) và ngẫu nhiên ($s_t$) | Trạng thái ẩn tuyến tính/chọn lọc theo thời gian |
| **Tái tạo dữ liệu gốc** | Không bắt buộc | Thường sử dụng bộ giải mã tái tạo quan sát | Phụ thuộc vào bài toán hạ nguồn |
| **Xử lý tính bất định** | Phụ thuộc thiết kế Predictor và biến ngẫu nhiên | Tích hợp sẵn thông qua phân phối hậu nghiệm/tiên nghiệm | Không tự xử lý bất định đa phương thức |
| **Vai trò trong hệ thống** | Xác định hàm mục tiêu và cách học đặc trưng | Đóng vai trò lõi mô hình thế giới cho học tăng cường | Đóng vai trò bộ xử lý chuỗi (xương sống kiến trúc) |

Ba khái niệm này mang tính bổ trợ thay vì loại trừ: một hệ thống hoàn chỉnh có thể sử dụng kiến trúc Mamba làm xương sống xử lý chuỗi thời gian, áp dụng cấu trúc trạng thái ngẫu nhiên của RSSM để mô hình hóa bất định, và huấn luyện toàn bộ mạng bằng hàm mục tiêu dự đoán biểu diễn của JEPA.

---

## 7. Các thách thức lý thuyết và giới hạn kỹ thuật

### 7.1. Sụp đổ biểu diễn cục bộ và hình học cung – cầu (SADL)

Ngay cả khi tránh được sự sụp đổ hoàn toàn ($E_{\theta}(x) = c$), biểu diễn học được vẫn có thể rơi vào trạng thái **sụp đổ chiều (*dimensional collapse*)**, khi các vector nhúng chỉ trải trên một không gian con có hạng thấp (*low effective rank*).

Nghiên cứu **SADL (*Supply And Demand Loss*)** của Sun và cộng sự (2026) chỉ ra một lỗ hổng quan trọng trong các kiến trúc sử dụng mạng chiếu (*projector*) [8]: các lớp chuẩn hóa như Batch Normalization trong projector có thể khuếch đại các biến thiên nhỏ để tạo ra đầu ra có phương sai cao (đáp ứng *Demand*), che giấu thực tế rằng bản thân bộ mã hóa cốt lõi (*encoder*) đã mất đi khả năng phân biệt giữa các mẫu đầu vào (thiếu hụt *Supply*). SADL khắc phục hiện tượng này bằng cách áp đặt ràng buộc trực tiếp lên sự phân tách biểu diễn tại đầu ra của encoder trước khi đi qua projector, giúp giảm tỷ lệ sụp đổ qua các hạt giống ngẫu nhiên (*random seeds*) từ 50% xuống 0% trong các thiết lập kiểm thử.

### 7.2. Sai số tích lũy và giới hạn của quan sát thị giác

* **Khuếch đại sai số tự hồi quy:** Khi dự đoán nhiều bước liên tiếp $\hat{z}_{t+k} = P_{\phi}(\hat{z}_{t+k-1}, a_{t+k-1})$, sai số dự đoán nhỏ ở mỗi bước sẽ tích lũy theo cấp số nhân, đẩy trạng thái dự đoán ra khỏi đa tạp trạng thái hợp lệ.
* **Tính quan sát bộ phận (*Partial Observability*):** Dữ liệu video RGB không chứa thông tin trực tiếp về khối lượng, phân bố trọng tâm, hệ số ma sát hay lực tiếp xúc. Do đó, các mô hình thế giới thuần thị giác gặp giới hạn vật lý cơ bản trong các tác vụ thao tác tinh vi nếu không tích hợp thêm cảm biến xúc giác, cảm biến lực – mô-men xoắn hoặc thông tin trạng thái khớp nội tại (*proprioception*).
* **Ràng buộc an toàn vật lý:** Khoảng cách gần trong không gian tiềm ẩn không bảo đảm quỹ đạo thực thi tránh được va chạm hoặc giới hạn cơ học. Trong triển khai thực tế, bộ lập kế hoạch JEPA bắt buộc phải hoạt động dưới sự giám sát của các lớp kiểm soát an toàn độc lập (*safety shields*).

---

## 8. Khung tiêu chí đánh giá chuẩn mực cho các hệ thống JEPA

Để đánh giá khách quan năng lực của một mô hình JEPA, cần tách biệt các phép đo theo bốn cấp độ độc lập, tránh suy diễn năng lực điều khiển từ các chỉ số nhận dạng thị giác:

1. **Đánh giá chất lượng biểu diễn (*Representation Quality*):** Đo lường thông qua phân loại tuyến tính (*linear probing*), truy xuất láng giềng gần nhất ($k$-NN) và chuyển giao sang các tác vụ thị giác hạ nguồn.
2. **Đánh giá chất lượng dự đoán (*Prediction Fidelity*):** Đo lường sai số dự đoán đơn bước và đa bước, độ ổn định khi tăng tầm nhìn dự đoán ($k$), và khả năng khái quát hóa với các chuỗi hành động chưa từng gặp trong tập huấn luyện.
3. **Đánh giá hiệu năng lập kế hoạch và điều khiển (*Control & Planning Metrics*):**
   * *Tỷ lệ thành công (*Success Rate*):* Tỷ lệ hoàn thành mục tiêu vật lý trong môi trường đóng.
   * *Độ trễ lập kế hoạch (*Planning Latency*):* Thời gian tính toán trên mỗi bước điều khiển.
   * *Tỷ lệ vi phạm ràng buộc (*Constraint & Collision Rate*):* Tần suất va chạm hoặc vượt giới hạn cơ cấu chấp hành.
   * *Tính khái quát ngoài phân phối (*OOD Generalization*):* Hiệu năng khi thay đổi vật thể, ánh sáng hoặc động lực học môi trường.
4. **Đánh giá hình học không gian nhúng (*Embedding Geometry Diagnostics*):** Theo dõi phổ trị riêng của ma trận hiệp phương sai, chỉ số *effective rank* và độ tương đồng cosine giữa các mẫu tại đầu ra của cả encoder lẫn projector để phát hiện sớm hiện tượng sụp đổ chiều.

---

## 9. Đánh giá tính xác thực của các tuyên bố khoa học

Vào ngày 13/12/2026, một tuyên bố trên mạng xã hội của tác giả Junhan Sun cho rằng bài toán JEPA đã được "giải quyết hoàn toàn" và sắp được công bố mã nguồn đã thu hút sự chú ý rộng rãi. Từ góc độ phương pháp luận khoa học, cần phân tách rạch ròi giữa các phát hiện đã được thẩm định và các tuyên bố mang tính khái quát hóa quá mức:

1. **Tính chất của đối tượng nghiên cứu:** JEPA là một họ kiến trúc và nguyên lý học máy bao trùm nhiều bài toán mở (chống sụp đổ biểu diễn, mô hình hóa bất định, lập kế hoạch phân cấp, tích hợp đa phương thức, khái quát hóa ngoài phân phối và an toàn vật lý). Đây không phải là một bài toán toán học đóng có một nghiệm duy nhất để có thể tuyên bố "giải quyết hoàn toàn".
2. **Giới hạn của bằng chứng hiện hành:** Các công trình công khai liên quan như INTACT [9] và SADL [8] đã cung cấp những đóng góp thực nghiệm có giá trị về việc ổn định hóa encoder và tăng tốc độ suy luận hành động trong các môi trường kiểm thử xác định. Tuy nhiên, tính đến ngày 19/12/2026, chưa có bằng chứng thực nghiệm độc lập hay bài báo khoa học được bình duyệt nào chứng minh rằng toàn bộ các thách thức lý thuyết và triển khai thực tế của họ kiến trúc JEPA đã được giải quyết triệt để [13].

---

## 10. Kết luận và các hướng nghiên cứu mở

Kiến trúc dự đoán biểu diễn nhúng kết hợp (JEPA) đã thiết lập một hướng tiếp cận có nền tảng vững chắc cho học tự giám sát và xây dựng mô hình thế giới bằng cách chuyển dịch mục tiêu tối ưu hóa từ tái tạo tín hiệu quan sát sang dự đoán cấu trúc tiềm ẩn. Sự phát triển từ I-JEPA, V-JEPA đến các biến thể có điều kiện hành động (V-JEPA 2-AC), chuẩn hóa lý thuyết (LeJEPA, SADL), đa phương thức (VL-JEPA), phân cấp (H-JEPA) và chính sách trực tiếp (INTACT) cho thấy tốc độ tiến triển nhanh chóng của lĩnh vực này.

Tuy nhiên, để hiện thực hóa các hệ thống trí tuệ nhân tạo tự chủ có khả năng tương tác tin cậy với thế giới vật lý, nghiên cứu trong giai đoạn tiếp theo cần tập trung giải quyết bốn bài toán trọng tâm:

* **Biểu diễn định hướng điều khiển:** Học các không gian tiềm ẩn bảo toàn thông tin nhân quả và khả năng điều khiển (*controllability*), loại bỏ sự phụ thuộc vào các đặc trưng chỉ phục vụ phân loại thụ động.
* **Mô hình hóa bất định và rủi ro:** Tích hợp các cơ chế dự đoán phân phối xác suất đa giả thuyết và ước lượng độ tin cậy để xử lý các môi trường ngẫu nhiên và phát hiện trạng thái ngoài phân phối.
* **Lập kế hoạch phân cấp vòng kín:** Mở rộng các kiến trúc đa thang thời gian như H-JEPA sang điều khiển vòng kín thời gian thực trên hệ thống robot đa bậc tự do.
* **Tích hợp đa phương thức vật lý:** Kết hợp dữ liệu thị giác với ngôn ngữ, âm thanh và các cảm biến tiếp xúc vật lý để khắc phục giới hạn của quan sát hình ảnh đơn thuần.

---

## Tài liệu tham khảo

* **[1]** LeCun, Y. (2022). *A Path Towards Autonomous Machine Intelligence*. OpenReview.
* **[2]** Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., & Ballas, N. (2023). *Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture (I-JEPA)*. Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR).
* **[3]** Bardes, A., Garrido, Q., Ponce, J., Chen, X., Rabbat, M., LeCun, Y., Assran, M., & Ballas, N. (2024). *Revisiting Feature Prediction for Learning Visual Representations from Video (V-JEPA)*. Transactions on Machine Learning Research (TMLR).
* **[4]** Assran, M., et al. (2025). *V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning*. Meta AI Research.
* **[5]** Chen, D., Shukor, M., Moutakanni, T., Chung, W., Yu, J., Kasarla, T., Bolourchi, A., LeCun, Y., & Fung, P. (2026). *VL-JEPA: Joint Embedding Predictive Architecture for Vision-Language*. International Conference on Learning Representations (ICLR).
* **[6]** Balestriero, R., & LeCun, Y. (2025). *LeJEPA: Provable and Scalable Self-Supervised Learning Without the Heuristics*. arXiv preprint arXiv:2511.08544.
* **[7]** Zhang, W., et al. (2026). *H-JEPA: End-to-End Learning of Hierarchical World Models for Visual Planning*. arXiv preprint arXiv:2610.06805.
* **[8]** Sun, J., et al. (2026). *SADL: Supply and Demand Loss for Preventing Representation Collapse in Joint-Embedding Predictive Architectures*.
* **[9]** Sun, J., Geng, Q., Du, J., Xu, H., Wang, Y., Liu, M., Zhao, H., & Zhang, G. (2026). *INTACT: Isomorphic Intent-to-Action Learning for Search-Free World Models*. arXiv preprint arXiv:2607.26056.
* **[11]** Hafner, D., Pasukonis, J., Ba, J., & Lillicrap, T. (2023). *Mastering Diverse Domains through World Models (DreamerV3)*. arXiv preprint arXiv:2301.04104.
* **[12]** Gu, A., & Dao, T. (2023). *Mamba: Linear-Time Sequence Modeling with Selective State Spaces*. arXiv preprint arXiv:2312.00752.
* **[13]** XROM Research Analysis (2026). *Has Junhan Sun Solved JEPA? Why World Models Matter* (Báo cáo tổng hợp ngày 15/12/2026).
