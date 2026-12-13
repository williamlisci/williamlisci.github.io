---
title: World Models
created_at: '2026-12-13'
updated_at: '2026-12-13'
---
## 1. Khái niệm tổng quan

**Mô hình thế giới (World Model)** là hệ thống AI học biểu diễn nội tại của môi trường, từ đó mô phỏng trạng thái, dự đoán diễn biến tương lai và đánh giá hậu quả của hành động giả định trước khi thực thi trong thế giới thực.

Khác với hệ thống chỉ phản hồi theo dữ liệu đầu vào, World Model duy trì mô hình động của môi trường: vị trí và chuyển động của vật thể, tương tác giữa các thành phần, cùng sự thay đổi trạng thái khi hành động được thực hiện. Nó hoạt động như **bộ giả lập nội tại (internal simulator)**, cho phép tác nhân thử nghiệm kịch bản trong không gian tính toán, so sánh kết quả và chọn hành động phù hợp mục tiêu.

Ba năng lực cốt lõi tạo thành chu trình nhận thức – dự đoán – hành động:

- **Hiểu biết (Understanding):** Xây dựng biểu diễn trạng thái hiện tại, cấu trúc không gian, vật thể và quan hệ trong môi trường.
- **Dự đoán (Prediction):** Ước lượng trạng thái tương lai từ diễn biến hiện tại và hành động khả dĩ.
- **Lập kế hoạch (Planning):** Mô phỏng nhiều phương án, đánh giá kết quả và lựa chọn phương án có xác suất đạt mục tiêu cao nhất.

## 2. Bản chất và nguyên lý hoạt động

### 2.1. Biểu diễn nội tại trong không gian tiềm ẩn

Môi trường thực chứa số lượng biến lớn (vị trí, vận tốc, hình dạng, khối lượng, ánh sáng, tương tác…). Mô hình hóa trực tiếp toàn bộ thông tin này có chi phí tính toán cao. World Model mã hóa quan sát thành **không gian tiềm ẩn (latent space)** có kích thước nhỏ hơn, ưu tiên thông tin hữu ích cho dự đoán và điều khiển thay vì giữ mọi chi tiết cảm giác.

Ví dụ: khi quan sát quả bóng rơi, mô hình không cần tái tạo chính xác từng điểm ảnh; nó cần nắm vị trí, vận tốc, hướng chuyển động, tác động trọng lực và trạng thái sau va chạm. Mục tiêu là biểu diễn đủ thông tin để dự đoán thay đổi liên quan đến nhiệm vụ, không phải bản sao hoàn chỉnh của thế giới.

### 2.2. Mô hình hóa động lực học

**Động lực học (dynamics)** mô tả sự thay đổi trạng thái theo thời gian dưới tác động bên trong và bên ngoài. World Model học hàm chuyển trạng thái:

$$
z_{t+1} = f_\theta(z_t, a_t)
$$

trong đó $z_t$ là trạng thái tiềm ẩn tại thời điểm $t$, $a_t$ là hành động, $z_{t+1}$ là trạng thái kế tiếp và $f_\theta$ là mô hình động lực học tham số $\theta$.

Trong môi trường bất định, mô hình dự đoán phân phối xác suất:

$$
p_\theta(z_{t+1} \mid z_t, a_t)
$$

Điều này cho phép biểu diễn nhiều kết quả khả dĩ và là nền tảng cho mô phỏng giả định.

### 2.3. Mô phỏng và suy luận phản thực tế

World Model đánh giá kịch bản giả định (**counterfactual reasoning**): không chỉ dự đoán diễn biến nếu không can thiệp, mà còn đánh giá hậu quả nếu chọn hành động khác.

Ví dụ robot đứng trước hai tuyến đường: tuyến ngắn có nhiều vật cản so với tuyến dài thông thoáng. Mô hình mô phỏng các phương án, dự đoán trạng thái trung gian và rủi ro trước khi thực thi. Dự đoán phản thực tế không đồng nghĩa với xác định chắc chắn quan hệ nhân quả; nó chỉ đáng tin trong phạm vi dữ liệu và cấu trúc động lực học đã học.

### 2.4. Hai hướng biểu diễn chính

**A. Dự đoán trong không gian tiềm ẩn (latent dynamics).**  
Mô hình dự đoán thay đổi của biểu diễn trừu tượng thay vì tạo hình ảnh/video tương lai. Cách tiếp cận này nén thông tin, giảm chi phí khi lập kế hoạch và phù hợp điều khiển thời gian thực. JEPA và RSSM thuộc hướng này.

**B. Tạo sinh trạng thái tương lai (generative world modeling).**  
Mô hình tạo hình ảnh, video hoặc biểu diễn trực quan của môi trường tương lai. Hướng này hỗ trợ trực quan hóa và tạo dữ liệu tổng hợp, nhưng tốn tài nguyên khi sinh chuỗi độ phân giải cao. Sora và NVIDIA Cosmos minh họa hướng này.

Hai hướng có thể kết hợp: dự đoán tiềm ẩn phục vụ lập kế hoạch, bộ giải mã tạo hình ảnh phục vụ trực quan hóa.

## 3. Khung toán học: POMDP và latent dynamics

### 3.1. Quá trình quyết định Markov quan sát một phần (POMDP)

Nhiều bài toán World Model được mô tả bằng **Partially Observable Markov Decision Process (POMDP)**. Tác nhân không quan sát trực tiếp toàn bộ trạng thái thực $s_t$ mà chỉ nhận quan sát $o_t$ không đầy đủ.

POMDP được biểu diễn bởi bộ $\mathcal{P} = (S, A, O, T, Z, R, \gamma)$, trong đó $S$ là tập trạng thái, $A$ tập hành động, $O$ tập quan sát, $T$ hàm chuyển trạng thái, $Z$ mô hình quan sát, $R$ hàm phần thưởng và $\gamma$ hệ số chiết khấu.

Các biến chính tại thời điểm $t$:

| Biến   | Ý nghĩa                                      |
|--------|----------------------------------------------|
| $o_t$ | Quan sát từ cảm biến                         |
| $s_t$ | Trạng thái thực (thường không quan sát đầy đủ) |
| $z_t$ | Trạng thái tiềm ẩn do mô hình học            |
| $a_t$ | Hành động của tác nhân                       |
| $r_t$ | Phần thưởng                                  |

$z_t$ không nhất thiết đồng nhất với $s_t$; nó là biểu diễn được học để giữ thông tin cần thiết cho dự đoán và quyết định.

### 3.2. Tính chất Markov trong không gian tiềm ẩn

Trạng thái có tính Markov nếu trạng thái kế tiếp chỉ phụ thuộc trạng thái và hành động hiện tại. World Model hướng tới biểu diễn tiềm ẩn xấp xỉ tính chất này:

$$
p(z_{t+1} \mid z_{\leq t}, a_{\leq t}) \approx p(z_{t+1} \mid z_t, a_t)
$$

Mô hình nén thông tin lịch sử vào trạng thái hiện tại, giúp dự đoán hiệu quả hơn. Đây là tính chất cần được học và kiểm chứng, không mặc nhiên đúng với mọi biểu diễn.

### 3.3. Tối ưu hóa bằng ELBO (với mô hình biến phân)

Với kiến trúc biến phân (ví dụ RSSM trong Dreamer), huấn luyện dựa trên **Evidence Lower Bound (ELBO)**:

$$
\mathcal{L}_{\mathrm{ELBO}} = \sum_{t=1}^{T} \Big[
\mathbb{E}_{q_\phi(z_t \mid h_t, o_t)} \bigl[\ln p_\theta(o_t \mid z_t)\bigr]
- D_{\mathrm{KL}}\bigl(q_\phi(z_t \mid h_t, o_t) \Vert p_\theta(z_t \mid h_t)\bigr)
\Big]
$$

Trong đó $q_\phi$ là hậu nghiệm (posterior) kết hợp quan sát, $p_\theta$ là tiên nghiệm (prior) từ động lực học, $h_t$ là trạng thái tất định lưu lịch sử. Số hạng tái tạo khuyến khích giữ thông tin cần thiết; số hạng KL khuyến khích prior dự đoán gần posterior. Các kiến trúc như JEPA dùng mục tiêu huấn luyện khác (dự đoán embedding).

## 4. Kiến trúc từ Ha & Schmidhuber đến Dreamer

### 4.1. Kiến trúc Ha và Schmidhuber (2018)

Công trình *World Models* (Ha & Schmidhuber, 2018) đặt nền móng cho học tăng cường dựa trên mô hình. Kiến trúc gồm ba thành phần $V + M + C$:

- **Vision Model (V):** VAE nén hình ảnh thành vector tiềm ẩn $z_t \sim q_\phi(z_t \mid o_t)$.
- **Memory Model (M):** MDN-RNN (RNN + LSTM + Mixture Density Network) mô hình hóa động lực học và dự đoán phân phối trạng thái tương lai, phù hợp môi trường bất định.
- **Controller (C):** Chọn hành động $a_t = \pi_\psi(z_t, h_t)$. Controller có thể được huấn luyện hoàn toàn trong môi trường giả lập do World Model tạo ra, rồi chuyển chính sách sang môi trường thực.

### 4.2. Recurrent State-Space Model (RSSM)

RSSM (nền tảng dòng Dreamer) tách trạng thái tiềm ẩn thành:

- **Trạng thái tất định** $h_t = f_\theta(h_{t-1}, z_{t-1}, a_{t-1})$ lưu lịch sử qua mạng hồi quy.
- **Trạng thái ngẫu nhiên** biểu diễn bất định.

Prior: $\hat{z}_t \sim p_\theta(z_t \mid h_t)$ (dự đoán không cần quan sát mới).  
Posterior: $z_t \sim q_\phi(z_t \mid h_t, o_t)$ (hiệu chỉnh bằng quan sát thực).  

Cơ chế này cho phép chuyển linh hoạt giữa học từ môi trường thực và mô phỏng trong không gian tiềm ẩn.

### 4.3. Học trong trí tưởng tượng (learning in imagination)

Dreamer huấn luyện chính sách trên quỹ đạo giả lập:

$$
z_t \xrightarrow{a_t} \hat{z}_{t+1} \xrightarrow{a_{t+1}} \hat{z}_{t+2} \rightarrow \cdots
$$

Actor-Critic: Actor chọn $a_t \sim \pi_\psi(a_t \mid h_t, z_t)$; Critic ước lượng giá trị $V_\omega(h_t, z_t)$. Mục tiêu tối đa hóa phần thưởng kỳ vọng chiết khấu. Khả năng học trong tưởng tượng phụ thuộc trực tiếp độ chính xác của World Model; sai lệch mô hình có thể bị chính sách khai thác.

## 5. Hai hướng kiến trúc hiện đại

### 5.1. Generative video world models

Hướng tạo sinh dùng Diffusion, Autoregressive Transformer hoặc Spatiotemporal Latent Model để dự đoán/tái tạo diễn biến dưới dạng hình ảnh/video.

- **Sora (OpenAI):** Thể hiện tiềm năng mô phỏng từ dữ liệu video, nhưng các đánh giá độc lập cho thấy vẫn mắc lỗi vật lý cơ bản và “ảo giác” vật thể; khả năng tạo video trực quan không đồng nghĩa với hiểu biết vật lý sâu.
- **Genie (DeepMind):** Tạo môi trường tương tác từ hình ảnh/video.
- **NVIDIA Cosmos:** Nền tảng World Foundation Models hướng tới Physical AI (robot, xe tự hành), dùng kiến trúc mixture-of-transformers tích hợp pixel, hành động, âm thanh và ngôn ngữ.

**Ưu điểm:** Trực quan hóa, tạo dữ liệu tổng hợp, biểu diễn tương tác phức tạp.  
**Hạn chế:** Chi phí tính toán cao, sai lệch vật lý, tích lũy sai số trên chuỗi dài, khoảng cách giữa tạo video và điều khiển đáng tin cậy.

### 5.2. JEPA (Joint Embedding Predictive Architecture)

JEPA (LeCun và cộng sự) dự đoán trong không gian biểu diễn thay vì tái tạo dữ liệu gốc. Thành phần chính:

- Encoder: $s_x = f_\theta(x)$
- Predictor: $\hat{s}_y = g_\phi(s_x)$
- Target Encoder: $s_y = f_{\bar{\theta}}(y)$

Mục tiêu: $\mathcal{L}_{\mathrm{JEPA}} = D(\hat{s}_y, s_y)$. Cần cơ chế điều chuẩn để tránh **representation collapse**.

Biến thể quan trọng: I-JEPA (hình ảnh), V-JEPA (video), **V-JEPA 2** (2025). V-JEPA 2 được tiền huấn luyện trên dữ liệu video quy mô lớn, sau đó dùng lượng dữ liệu robot nhỏ để phát triển dự đoán có điều kiện theo hành động và lập kế hoạch zero-shot trong môi trường mới. Điều này minh họa khả năng học quy luật thế giới chủ yếu qua quan sát trước khi cần tương tác vật lý đáng kể.

### 5.3. So sánh hai hướng

| Tiêu chí              | Generative World Models                  | JEPA / Latent Predictive Models          |
|-----------------------|------------------------------------------|------------------------------------------|
| Mục tiêu              | Tạo sinh trạng thái trực quan hoặc tiềm ẩn | Dự đoán biểu diễn trừu tượng             |
| Không gian dự đoán    | Pixel, token video, latent hình ảnh      | Latent embedding                         |
| Tái tạo dữ liệu       | Thường có                                | Không bắt buộc                           |
| Chi tiết không liên quan | Có thể phải xử lý                        | Tập trung đặc trưng hữu ích              |
| Hàm mục tiêu          | Reconstruction / likelihood / denoising  | Embedding prediction + regularization    |
| Trực quan hóa         | Trực tiếp                                | Cần bộ giải mã bổ sung                   |
| Ứng dụng chính        | Mô phỏng, dữ liệu tổng hợp               | Hiểu biết, dự đoán, lập kế hoạch         |

Không có hướng nào luôn vượt trội; hiệu quả phụ thuộc nhiệm vụ. Hệ thống thực tế có thể kết hợp cả hai.

## 6. World Model khác gì so với LLM?

LLM học cấu trúc thống kê của ngôn ngữ để hiểu, dự đoán và tạo token. World Model biểu diễn trạng thái môi trường và dự đoán sự thay đổi dưới tác động của thời gian cùng hành động.

| Tiêu chí             | LLM                                      | World Model                              |
|----------------------|------------------------------------------|------------------------------------------|
| Dữ liệu chủ đạo      | Văn bản, đa phương thức                  | Hình ảnh, video, cảm biến, trạng thái–hành động |
| Đơn vị biểu diễn     | Token, embedding                         | Trạng thái môi trường, latent            |
| Mục tiêu chính       | Hiểu và tạo nội dung ngôn ngữ            | Dự đoán trạng thái, mô phỏng, hỗ trợ điều khiển |
| Quan hệ thời gian    | Chuỗi token                              | Chuyển trạng thái môi trường             |
| Hành động            | Đề xuất qua suy luận/công cụ             | Dự đoán hậu quả trong môi trường mô hình hóa |
| Đầu ra               | Văn bản, mã, đa phương thức              | Trạng thái dự đoán, quỹ đạo, dữ liệu mô phỏng |
| Ứng dụng             | Trợ lý, lập trình, phân tích             | Robot, xe tự hành, mô phỏng môi trường   |

Mô hình đa phương thức có thể học quan hệ không gian–thời gian, nhưng mô tả hiện tượng bằng ngôn ngữ không đồng nghĩa với dự đoán chính xác chuyển trạng thái khi thực hiện hành động cụ thể. Hai hệ thống bổ sung nhau: LLM phân tích mục tiêu và chuyển thành kế hoạch; World Model đánh giá hậu quả; bộ điều khiển thực thi.

## 7. Mối quan hệ với VLA và LAM

- **World Model:** Biểu diễn và dự đoán trạng thái môi trường; cung cấp thông tin cho lập kế hoạch.
- **Vision-Language-Action (VLA):** Kết hợp thị giác, ngôn ngữ và hành động. World Model hỗ trợ bằng cách dự đoán kết quả hành động trước khi thực thi.
- **Large Action Model (LAM):** Hiểu mục tiêu và thực thi chuỗi hành động qua công cụ/môi trường. World Model cung cấp môi trường dự đoán để đánh giá phương án.

Chu trình khái niệm:

$$
\text{Perception} \rightarrow \text{World Model} \rightarrow \text{Planning} \rightarrow \text{Action}
$$

## 8. Ứng dụng thực tiễn

### 8.1. Robot học
Dự đoán vị trí vật thể, đánh giá khả năng tiếp cận, mô phỏng cầm nắm và di chuyển, lập kế hoạch chuyển động và điều chỉnh khi môi trường thay đổi.

### 8.2. Xe tự hành
Dự đoán quỹ đạo phương tiện và người tham gia giao thông, mô phỏng tình huống, đánh giá nguy cơ va chạm, kiểm tra phương án điều khiển trước khi thực thi.

### 8.3. Digital Twin và môi trường mô phỏng
Digital Twin là biểu diễn số được cập nhật bằng dữ liệu thực. World Model có thể đóng vai trò thành phần dự đoán bên trong Digital Twin để mô phỏng diễn biến, đánh giá phương án vận hành và tối ưu hóa quy trình. Hai khái niệm không đồng nghĩa.

### 8.4. Điều phối hạ tầng
Mô phỏng giao thông đô thị, lưới điện, logistics, nhà máy; dự đoán tác động của thay đổi chính sách (ví dụ chu kỳ đèn tín hiệu).

### 8.5. Tạo dữ liệu tổng hợp
Bổ sung tình huống đa dạng (ánh sáng, cấu hình môi trường, tương tác hiếm) để huấn luyện AI vật lý. Dữ liệu mô phỏng cần được kiểm chứng để tránh đưa sai lệch mô hình vào quá trình học.

## 9. Thách thức và giới hạn

### 9.1. Chi phí tính toán
Xử lý đa phương thức, duy trì trạng thái theo thời gian và dự đoán chuỗi dài (đặc biệt mô hình tạo sinh video) đòi hỏi tối ưu hóa không gian biểu diễn và độ dài chân trời dự đoán.

### 9.2. Thiếu dữ liệu tương tác vật lý
Quan sát thụ động (video) không luôn đủ để học tác động của hành động cụ thể. Cần dữ liệu điều khiển hoặc giám sát phù hợp để cải thiện dự đoán có điều kiện theo hành động.

### 9.3. Tích lũy sai số (error accumulation)
Sai số nhỏ ở mỗi bước dự đoán tích lũy thành lệch lớn trên chuỗi dài. Giải pháp: huấn luyện trên chuỗi dài hơn, đánh giá đa bước, kết hợp quan sát thực, lập kế hoạch chân trời hữu hạn và Model Predictive Control (MPC).

### 9.4. Khoảng cách sim-to-real
Mô hình hoạt động tốt trong mô phỏng có thể thất bại ngoài thực tế do sai lệch cảm biến, ma sát, biến dạng vật liệu, tương tác chưa được mô hình hóa và distribution shift. Cần đánh giá và hiệu chỉnh bằng dữ liệu thực.

### 9.5. Quan hệ nhân quả
Dự đoán chính xác chuỗi quan sát không đồng nghĩa với hiểu cơ chế nhân quả. Quan hệ tương quan đã học có thể thất bại khi môi trường thay đổi hoặc xuất hiện tình huống ngoài phân phối huấn luyện.

### 9.6. Độ tin cậy và an toàn
Trong ứng dụng vật lý, dự đoán sai dẫn đến hành động nguy hiểm. Hệ thống cần biểu diễn bất định, phát hiện out-of-distribution, giới hạn hành động rủi ro cao và duy trì cơ chế giám sát/can thiệp. World Model là thành phần hỗ trợ quyết định, không phải bảo đảm tuyệt đối.

## 10. Hướng phát triển chiến lược

### 10.1. Từ quan sát sang tương tác
Chuyển từ $\text{Observation} \rightarrow \text{Prediction}$ sang $\text{Observation} + \text{Action} \rightarrow \text{State Prediction}$ để đánh giá hậu quả can thiệp.

### 10.2. Từ dự đoán thụ động sang lập kế hoạch chủ động
Sử dụng Model Predictive Control: quan sát → mô phỏng chuỗi hành động ứng viên → đánh giá → chọn và thực thi bước đầu → quan sát lại → lập kế hoạch mới. Cơ chế này liên tục điều chỉnh dựa trên dữ liệu thực.

### 10.3. Từ đặc trưng thị giác sang hiểu biết không gian–thời gian
Biểu diễn cần bao gồm hình học không gian, quan hệ vật thể, chuyển động, tương tác vật lý, trạng thái theo thời gian và quan hệ hành động–kết quả.

### 10.4. Kiến trúc đa thành phần
| Thành phần          | Chức năng                                      |
|---------------------|------------------------------------------------|
| LLM                 | Hiểu yêu cầu, suy luận ngôn ngữ, xác định mục tiêu |
| Perception Model    | Phân tích thông tin môi trường                 |
| World Model         | Biểu diễn trạng thái và dự đoán hậu quả        |
| Planner             | Xây dựng và đánh giá kế hoạch                  |
| Action Model        | Chuyển kế hoạch thành hành động                |
| Feedback System     | Thu thập phản hồi và hiệu chỉnh                |

### 10.5. Học quy mô lớn và thích nghi
Kết hợp dữ liệu video lớn (quy luật phổ quát), dữ liệu tương tác (tác động hành động), học tăng cường, transfer learning và self-supervised learning. V-JEPA 2 minh họa tiền huấn luyện video quy mô lớn + lượng dữ liệu robot nhỏ để đạt khả năng lập kế hoạch vật lý.

## 11. Nhận thức chiến lược

World Model phản ánh bước chuyển từ AI xử lý thông tin sang AI tương tác với thế giới. Bảy luận điểm chính:

1. **Dự đoán là nền tảng của hành động có định hướng.** Tác nhân chỉ phản ứng với trạng thái hiện tại bị giới hạn; mô hình dự đoán cho phép chuẩn bị trước tình huống chưa xảy ra.

2. **Biểu diễn tốt quan trọng không kém quy mô dữ liệu.** Không cần lưu mọi thông tin quan sát; cần chọn biến trạng thái ảnh hưởng đến kết quả nhiệm vụ. Biểu diễn tiềm ẩn hiệu quả giảm chi phí mà vẫn giữ khả năng dự đoán hữu ích.

3. **Mô phỏng không đồng nghĩa với hiểu hoàn chỉnh.** Video tạo ra có thể hợp lý về mặt hình ảnh nhưng sai lệch vật lý. Dự đoán đúng trong môi trường quen thuộc không bảo đảm khái quát hóa. Chất lượng cần được đánh giá bằng khả năng dự đoán, khái quát hóa và hỗ trợ hành động thực tế.

4. **Bất định phải là thành phần của quyết định.** Thế giới không hoàn toàn xác định. World Model tốt biểu diễn nhiều khả năng tương lai kèm mức độ tin cậy, thay vì một dự đoán duy nhất.

5. **Học trong mô phỏng mở rộng hiệu quả học tập**, nhưng giá trị phụ thuộc độ chính xác mô hình và khả năng kiểm chứng bằng môi trường thực.

6. **Tương lai nằm ở sự kết hợp nhiều loại trí tuệ chuyên biệt:** LLM (ngôn ngữ và tri thức), World Model (dự đoán trạng thái), planner (chuyển mục tiêu thành phương án), action model (thực thi).

7. **Thích nghi đòi hỏi vòng lặp cập nhật từ phản hồi thực tế.** World Model không phải artifact tĩnh. Distribution shift khiến mô hình chính xác trong môi trường cũ suy giảm hiệu quả ở môi trường mới. Hệ thống đáng tin cậy cần phát hiện dịch chuyển phân phối, thu thập dữ liệu tương tác mới và tinh chỉnh định kỳ. Giá trị nằm ở cả kiến trúc ban đầu lẫn khả năng duy trì thích nghi suốt vòng đời triển khai.

## 12. Kết luận

World Model học biểu diễn nội tại, mô hình hóa động lực học và dự đoán trạng thái tương lai, cho phép mô phỏng hậu quả hành động trước khi thực thi. Từ kiến trúc VAE + MDN-RNN của Ha & Schmidhuber (2018), qua RSSM trong Dreamer, đến JEPA và các mô hình tạo sinh hiện đại, lĩnh vực đang mở rộng từ học tăng cường sang hệ thống đa phương thức và AI vật lý.

Thách thức còn lại gồm độ chính xác vật lý, tích lũy sai số, khái quát hóa và khoảng cách sim-to-real. Giá trị cốt lõi không nằm ở việc tạo bản sao hoàn chỉnh của thế giới, mà ở khả năng xây dựng mô hình đủ chính xác để dự đoán thay đổi có ý nghĩa, đánh giá phương án và hỗ trợ quyết định tốt hơn.

**Một hệ thống AI tương tác hiệu quả với thế giới không chỉ cần biết thế giới đang như thế nào, mà còn cần dự đoán thế giới sẽ thay đổi ra sao khi nó hành động.**

---

## Tài liệu tham khảo

1. Ha, D., & Schmidhuber, J. (2018). World Models. *arXiv:1803.10122*. https://arxiv.org/abs/1803.10122

2. Hafner, D., et al. (2025). Mastering diverse control tasks through world models. *Nature*. https://www.nature.com/articles/s41586-025-08744-2

3. OpenAI (2024). Video generation models as world simulators. https://openai.com/index/video-generation-models-as-world-simulators/

4. Assran, M., et al. (2023). Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture. *CVPR*. https://ai.meta.com/research/publications/self-supervised-learning-from-images-with-a-joint-embedding-predictive-architecture/

5. Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning. *arXiv:2506.09985*. https://ai.meta.com/research/publications/v-jepa-2-self-supervised-video-models-enable-understanding-prediction-and-planning/

6. Meta AI (2025). Introducing the V-JEPA 2 world model and new benchmarks for physical reasoning. https://ai.meta.com/blog/v-jepa-2-world-model-benchmarks/

7. NVIDIA (2025). NVIDIA Launches Cosmos World Foundation Model Platform to Accelerate Physical AI Development. https://nvidianews.nvidia.com/news/nvidia-launches-cosmos-world-foundation-model-platform-to-accelerate-physical-ai-development

8. Motamed, S., et al. (2025/2026). Do generative video models understand physical principles? *WACV / arXiv:2501.09038*. https://arxiv.org/abs/2501.09038

9. Hafner, D., et al. (2019/2020). Dream to Control: Learning Behaviors by Latent Imagination. *arXiv:1912.01603*.
