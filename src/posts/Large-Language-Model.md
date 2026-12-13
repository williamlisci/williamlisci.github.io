---
title: Large Language Model
created_at: '2026-12-13'
updated_at: '2026-12-13'
---
## 1. Tổng quan

**Mô hình ngôn ngữ lớn (Large Language Model – LLM)** là mô hình học sâu được huấn luyện trên kho dữ liệu văn bản quy mô lớn nhằm xấp xỉ phân phối xác suất có điều kiện của token tiếp theo:

$$
P_\theta(x_t \mid x_{<t})
$$

trong đó $x_t$ là token tại vị trí $t$, $x_{<t}$ là chuỗi token tiền tố, và $\theta$ là tập tham số học được. Mục tiêu dự đoán token kế tiếp này là cơ sở thống nhất cho cả năng lực lẫn giới hạn của LLM.

**Transformer**, đặc biệt biến thể **Decoder-only**, là kiến trúc nền tảng của hầu hết LLM hiện đại dùng cho sinh văn bản tự hồi quy. Cần phân biệt rõ ba khái niệm thường bị đồng nhất:

- **LLM** là lớp mô hình xác suất; có thể triển khai trên các kiến trúc khác ngoài Transformer.
- **Transformer** là họ kiến trúc mạng nơ-ron, được ứng dụng rộng rãi ngoài xử lý ngôn ngữ.
- **Chatbot** là ứng dụng tích hợp LLM với giao diện, quản lý ngữ cảnh, công cụ và cơ sở dữ liệu bên ngoài.

## 2. Nền tảng toán học và kiến trúc Transformer Decoder

### 2.1. Tokenization và Embedding

**Tokenization** phân chia văn bản thành các đơn vị rời rạc (token) — từ, subword, ký tự hoặc byte — theo các thuật toán như Byte-Pair Encoding (BPE), WordPiece hoặc Unigram Language Model. Mỗi token được ánh xạ thành chỉ số nguyên trong bộ từ vựng kích thước $V$.

Ma trận nhúng $W_E \in \mathbb{R}^{V \times d_{\text{model}}}$ chuyển chỉ số token thành vector liên tục:

$$
e_i = W_E[i,:].
$$

Với chuỗi $n$ token, đầu vào là $X \in \mathbb{R}^{n \times d_{\text{model}}}$. Các vector embedding không mang ý nghĩa cố định; chúng được điều chỉnh trong quá trình huấn luyện để hỗ trợ mục tiêu dự đoán.

### 2.2. Mã hóa vị trí: RoPE

Phép nhân ma trận trong Self-Attention không tự mã hóa thứ tự token. **Rotary Position Embedding (RoPE)** giải quyết vấn đề này bằng cách quay vector Query và Key một góc phụ thuộc vị trí tuyệt đối, sao cho tích vô hướng sau biến đổi chỉ phụ thuộc khoảng cách tương đối:

$$
(R_m q)^T (R_n k) = q^T R_{n-m} k.
$$

Tính chất này xuất phát trực tiếp từ yêu cầu rằng tích vô hướng giữa Query tại vị trí $m$ và Key tại vị trí $n$ phải là hàm của $m-n$. RoPE là lựa chọn phổ biến nhưng không phải duy nhất; sinusoidal encoding và learned positional embedding vẫn được dùng trong một số kiến trúc.

### 2.3. Khối Transformer Decoder và chuẩn hóa

Mỗi tầng Decoder gồm **Masked Multi-Head Self-Attention** và **Feed-Forward Network (FFN)**, kết nối bằng Residual Connection và các lớp chuẩn hóa. Với cấu trúc **Pre-Norm**:

$$
Y = X + \operatorname{Attention}(\operatorname{Norm}(X)), \qquad
Z = Y + \operatorname{FFN}(\operatorname{Norm}(Y)).
$$

**RMSNorm** thường thay thế LayerNorm trong các LLM hiện đại. RMSNorm bỏ bước trừ trung bình và chỉ tái chuẩn hóa theo root mean square, giảm chi phí tính toán. Về mặt lý thuyết, khi bỏ phép biến đổi affine, LayerNorm và RMSNorm không khác biệt cơ bản: LayerNorm có thể viết lại thành RMSNorm áp dụng lên đầu vào đã chiếu bỏ thành phần trung bình; gradient của hai phép chuẩn hóa chỉ khác nhau bởi một hằng số. Thực nghiệm có kiểm soát ở quy mô 550M tham số cho thấy chênh lệch training loss không đáng kể.

### 2.4. Masked Multi-Head Self-Attention

Self-Attention cho phép mỗi token tổng hợp thông tin từ các token khác thông qua ba phép chiếu tuyến tính tạo Query ($Q$), Key ($K$) và Value ($V$):

$$
Q = XW^Q, \quad K = XW^K, \quad V = XW^V.
$$

**Scaled Dot-Product Attention**:

$$
\operatorname{Attention}(Q,K,V)
=
\operatorname{softmax}
\left(
\frac{QK^T}{\sqrt{d_k}} + M
\right) V.
$$

Tích vô hướng $QK^T$ đo mức tương thích giữa Query và Key; giá trị này không nên đọc trực tiếp như “độ tương đồng ngữ nghĩa” vì $Q$ và $K$ là các biểu diễn được học để phục vụ dự đoán.

Hệ số $\sqrt{d_k}$ kiểm soát phương sai của logits trước Softmax. Khi $d_k$ tăng, tích vô hướng có xu hướng tăng phương sai; việc chia cho $\sqrt{d_k}$ giữ phân phối không quá nhọn, tránh gradient tiêu biến.

**Causal Mask** trong Decoder tự hồi quy đặt $M_{ij} = 0$ với $j \leq i$ và $M_{ij} = -\infty$ với $j > i$, bảo đảm token tại vị trí $i$ không truy cập thông tin tương lai.

**Multi-Head Attention** chạy nhiều head song song, mỗi head có phép chiếu riêng, rồi nối và chiếu lại:

$$
\operatorname{MHA}(Q,K,V)
=
\operatorname{Concat}(head_1,\ldots,head_h) W^O.
$$

**Các biến thể Attention tiết kiệm bộ nhớ.** Chi phí lưu trữ KV Cache tỉ lệ với số head Key/Value. Ba hướng tối ưu chính:

- **Multi-Query Attention (MQA):** tất cả Query head dùng chung một cặp $K,V$, giảm mạnh bộ nhớ nhưng cũng giảm số tham số attention.
- **Grouped-Query Attention (GQA):** chia Query head thành nhóm, mỗi nhóm chia sẻ một cặp $K,V$, cân bằng giữa MQA và MHA.
- **Multi-Head Latent Attention (MLA):** nén $K,V$ vào một vector tiềm ẩn thứ hạng thấp dùng chung, đồng thời tách riêng thành phần RoPE nhỏ để duy trì thông tin vị trí.

Với MLA, mỗi token chỉ cần lưu khoảng 576 scalar mỗi tầng (512 chiều latent + 64 chiều RoPE), giảm khoảng 93% so với MHA 32 head và lên tới khoảng 98% so với MHA 128 head tùy cấu hình. Ở ngữ cảnh 128k token, batch size 8, mô hình 60 tầng dùng MHA 32 head có thể cần hàng trăm GB HBM cho KV Cache; MLA đưa dung lượng xuống mức vừa với một GPU H100 80 GB trong nhiều cấu hình thực tế.

### 2.5. Feed-Forward Network

FFN xử lý từng token độc lập sau khi Attention đã tổng hợp thông tin giữa các vị trí:

$$
\operatorname{FFN}(x) = \sigma(xW_1 + b_1)W_2 + b_2.
$$

Nhiều kiến trúc hiện đại dùng **SwiGLU**:

$$
\operatorname{FFN}_{\text{SwiGLU}}(x)
=
\left[\operatorname{Swish}(xW_1) \odot (xW_3)\right] W_2.
$$

FFN đóng vai trò quan trọng trong việc lưu giữ và biến đổi biểu diễn, nhưng tri thức của mô hình là kết quả tương tác giữa Attention, FFN, residual stream và các phép chuẩn hóa — không nên quy toàn bộ cho riêng FFN.

## 3. Tầng đầu ra và sinh văn bản

Sau $L$ tầng, vector biểu diễn tại vị trí cuối $h_n$ được chiếu về không gian từ vựng:

$$
z = h_n W_U + b_U, \qquad z \in \mathbb{R}^V.
$$

**Weight Tying** — chia sẻ ma trận giữa embedding đầu vào $W_E$ và phép chiếu đầu ra $W_U$ — từng là thực hành phổ biến nhằm giảm số tham số. Phân tích gần đây cho thấy ma trận chia sẻ bị định hình chủ yếu bởi gradient từ đầu ra, khiến biểu diễn đầu vào lệch về phía không gian output; hiện tượng này có thể làm giảm hiệu quả các tầng đầu và bất lợi khi mô hình mở rộng quy mô. Weight Tying do đó là một đánh đổi thiết kế, không phải lựa chọn trung tính.

Hàm **Softmax có nhiệt độ** chuyển logits thành phân phối xác suất:

$$
P(x_{n+1} = w_i \mid x_{1:n})
=
\frac{\exp(z_i / T)}{\sum_{j=1}^{V} \exp(z_j / T)}.
$$

$T$ thấp làm phân phối tập trung; $T$ cao làm phân phối phẳng hơn. Các chiến lược giải mã gồm greedy decoding, top-$k$ và top-$p$ (nucleus sampling). Các tham số này điều chỉnh cách lấy mẫu, không thay đổi tri thức trong trọng số.

Sinh tự hồi quy phân rã xác suất chuỗi thành tích các xác suất có điều kiện:

$$
P(x_{1:N}) = \prod_{t=1}^{N} P(x_t \mid x_{<t}).
$$

## 4. Huấn luyện

### 4.1. Tiền huấn luyện và hàm mất mát

Mục tiêu phổ biến của Decoder-only LLM là **Next-Token Prediction**. Hàm mất mát Cross-Entropy trung bình trên các vị trí token hợp lệ:

$$
\mathcal{L}(\theta)
=
-\frac{1}{N} \sum_{t=1}^{N} \log P_\theta(x_t \mid x_{<t}).
$$

Tối thiểu hóa Cross-Entropy tương đương tối thiểu hóa $D_{\mathrm{KL}}(P_{\text{data}} \Vert P_\theta)$, vì entropy của phân phối dữ liệu không phụ thuộc $\theta$. Mô hình được tối ưu để phân phối dự đoán tiến gần phân phối dữ liệu huấn luyện — không phải để bảo đảm tính đúng đắn của từng câu trả lời.

Cần phân biệt Next-Token Prediction với **Masked Language Modeling** (như BERT), nơi mô hình dự đoán token bị che khuất và có thể quan sát cả hai phía ngữ cảnh.

### 4.2. Lan truyền ngược và tối ưu hóa

Gradient $\nabla_\theta \mathcal{L}$ được tính bằng Backpropagation. Quy tắc cập nhật cơ bản:

$$
\theta_{t+1} = \theta_t - \eta \nabla_\theta \mathcal{L}(\theta_t).
$$

**AdamW** là thuật toán tối ưu phổ biến, kết hợp ước lượng động lượng bậc nhất và bậc hai của gradient với Weight Decay tách biệt. Quy mô tham số lớn không tự bảo đảm chất lượng; hiệu quả phụ thuộc đồng thời vào dữ liệu, kiến trúc, quy trình tối ưu và đánh giá.

## 5. Thích nghi mô hình và mở rộng tri thức

### 5.1. Fine-tuning

Fine-tuning tiếp tục huấn luyện mô hình đã tiền huấn luyện trên dữ liệu chuyên biệt. Các hình thức chính:

- **Supervised Fine-Tuning (SFT):** học từ cặp đầu vào – đầu ra mong muốn.
- **Domain Fine-Tuning:** điều chỉnh theo lĩnh vực chuyên môn.
- **Parameter-Efficient Fine-Tuning (PEFT):** chỉ cập nhật một phần nhỏ tham số.
- **RLHF:** dùng phản hồi con người để điều chỉnh hành vi mô hình.

Fine-tuning thay đổi trọng số (hoặc một phần trọng số), khác với prompting và RAG ở chỗ nó ghi thông tin vào tham số mô hình.

### 5.2. Prompting

**Zero-shot** yêu cầu mô hình thực hiện nhiệm vụ mà không cung cấp ví dụ. **Few-shot** cung cấp một số ví dụ trong lời nhắc để định hướng định dạng và cách xử lý. Đây là thích nghi tại thời điểm suy luận, không làm thay đổi trọng số.

### 5.3. Retrieval-Augmented Generation (RAG)

RAG kết hợp LLM với hệ thống truy xuất bên ngoài:

1. Câu hỏi được mã hóa thành biểu diễn truy vấn.
2. Hệ thống truy xuất tài liệu liên quan từ cơ sở dữ liệu hoặc vector database.
3. Tài liệu truy xuất được đưa vào ngữ cảnh của LLM.
4. LLM tổng hợp thông tin và sinh câu trả lời.

RAG giúp mô hình tiếp cận dữ liệu chuyên biệt hoặc cập nhật mà không cần huấn luyện lại, nhưng không biến thông tin truy xuất thành tri thức tham số vĩnh viễn. Chất lượng đầu ra phụ thuộc vào chất lượng truy xuất, độ chính xác nguồn và khả năng tổng hợp của mô hình.

| Phương pháp   | Cơ chế                          | Thay đổi trọng số |
|---------------|---------------------------------|-------------------|
| Prompting     | Hướng dẫn trong đầu vào         | Không             |
| Fine-tuning   | Tối ưu hóa tiếp trên dữ liệu    | Có                |
| RAG           | Truy xuất dữ liệu ngoài tại suy luận | Không         |

## 6. KV Cache và chi phí suy luận

Trong sinh tự hồi quy, mỗi bước cần Attention trên toàn bộ tiền tố. Nếu tính lại Key và Value từ đầu ở mỗi bước, chi phí tăng bậc hai theo độ dài chuỗi. **KV Cache** lưu các biểu diễn $K,V$ đã tính, để bước sinh mới chỉ cần tính phần biểu diễn mới và tái sử dụng phần đã lưu.

KV Cache giảm phép tính lặp và tăng tốc sinh token, nhưng tiêu thụ bộ nhớ tỉ lệ với độ dài ngữ cảnh, số tầng và số head Key/Value. Đây là động lực chính của MQA, GQA và MLA: các kiến trúc này không chỉ giảm KV Cache mà còn thay đổi cách mô hình phân bổ năng lực biểu diễn giữa các head. **FlashAttention** tối ưu hóa phép tính Attention bằng cách giảm truy cập bộ nhớ trung gian, cải thiện tốc độ trên phần cứng phù hợp mà không thay đổi bản chất toán học của Attention.

## 7. Ứng dụng

### 7.1. Xử lý ngôn ngữ tự nhiên
Soạn thảo và biên tập, tóm tắt tài liệu dài, dịch thuật, phân loại và trích xuất thông tin, hỏi đáp dựa trên ngữ cảnh.

### 7.2. Lập trình và phát triển phần mềm
Sinh mã từ mô tả, giải thích thuật toán, hỗ trợ phát hiện lỗi, viết tài liệu kỹ thuật và hỗ trợ kiểm thử.

### 7.3. Giáo dục và nghiên cứu
Giải thích khái niệm, xây dựng tài liệu học tập, tổng hợp và phân tích tài liệu, hỗ trợ hình thành giả thuyết.

### 7.4. Tác tử (AI Agents) và tích hợp hệ thống

LLM có thể đóng vai trò bộ xử lý ngôn ngữ và bộ điều phối trong hệ thống tác tử, kết hợp Tools (công cụ thực thi), Memory (lưu trạng thái), Retrieval (truy xuất ngoài) và Planner (phân rã mục tiêu). Quy trình khái quát:

$$
\text{Input} \rightarrow \text{LLM} \rightarrow \text{Tool Selection} \rightarrow \text{Execution} \rightarrow \text{Observation} \rightarrow \text{LLM}.
$$

Khác với chatbot chỉ sinh văn bản, Agent có thể tương tác với hệ thống ngoài để thực hiện tác vụ nhiều bước. Năng lực thực thi của Agent phụ thuộc vào thiết kế công cụ, quản lý trạng thái, phân quyền, kiểm soát lỗi và cơ chế xác nhận hành động — không chỉ vào LLM.

## 8. Hạn chế và rủi ro

### 8.1. Ảo giác (Hallucination)

LLM có thể sinh thông tin không chính xác nhưng diễn đạt mạch lạc và có vẻ đáng tin. Cần phân biệt:

- **Nội tại (intrinsic) và ngoại tại (extrinsic):** nội tại là đầu ra mâu thuẫn với ngữ cảnh đầu vào; ngoại tại là đầu ra không nhất quán với dữ liệu huấn luyện hoặc thực tế.
- **Tính đúng đắn (factuality) và tính trung thành (faithfulness):** factuality là mức độ phù hợp với sự thật khách quan; faithfulness là mức độ bám sát ngữ cảnh được cung cấp.

Phân tích lý thuyết cho thấy ảo giác là **không thể tránh khỏi về mặt tính toán** ở bất kỳ LLM khả tính nào, bất kể kiến trúc hay phương pháp huấn luyện, vì mô hình không thể nén và truy xuất toàn bộ sự thật của thế giới trong một hệ tham số hữu hạn. Hệ quả chiến lược là không nên tìm cách “loại bỏ hoàn toàn” ảo giác, mà phải thiết kế **phát hiện, giảm thiểu và giám sát liên tục** như một phần của hệ thống.

Các biện pháp giảm thiểu gồm kiểm chứng nguồn độc lập, RAG có kiểm soát, yêu cầu trích dẫn, công cụ tính toán/kiểm chứng và quy trình đánh giá đầu ra. RAG giảm một số dạng sai lệch nhưng không loại bỏ ảo giác.

### 8.2. Chi phí tính toán và năng lượng

Chi phí phụ thuộc vào số tham số, độ dài ngữ cảnh, số tầng, kích thước batch, độ chính xác số học, kiến trúc phần cứng và tần suất suy luận. Các hướng giảm chi phí gồm quantization, pruning, knowledge distillation, PEFT, KV Cache và FlashAttention. Tăng kích thước mô hình thường làm tăng yêu cầu bộ nhớ và tính toán, nhưng mức tăng thực tế phụ thuộc vào kiến trúc và kỹ thuật tối ưu.

### 8.3. Thiên kiến dữ liệu

LLM học từ dữ liệu huấn luyện, nên thiên kiến ngôn ngữ, văn hóa, xã hội và chuyên ngành trong dữ liệu có thể xuất hiện trong đầu ra. Tăng kích thước mô hình không tự động loại bỏ các thiên kiến này.

### 8.4. Bảo mật và Prompt Injection

Khi LLM được kết nối với tài liệu, cơ sở dữ liệu và công cụ, hệ thống xuất hiện bề mặt tấn công mới. **Prompt Injection** khai thác cách mô hình xử lý chỉ dẫn, khiến nó thực hiện hành động ngoài mục tiêu ban đầu. Nguyên tắc bảo vệ gồm: phân biệt chỉ dẫn hệ thống với dữ liệu không đáng tin cậy; áp dụng quyền hạn tối thiểu; kiểm soát quyền truy cập công cụ; xác thực đầu vào/đầu ra; yêu cầu xác nhận với hành động quan trọng.

**LLM không phải ranh giới bảo mật.** Quyết định truy cập và thực thi phải được kiểm soát bằng cơ chế phần mềm độc lập.

### 8.5. Giới hạn của cửa sổ ngữ cảnh

**Context Window** là số token tối đa mô hình xử lý trong một lần suy luận. Cửa sổ lớn không bảo đảm khai thác chính xác mọi thông tin bên trong.

Hiện tượng **“Lost in the Middle”** — mô hình suy giảm hiệu quả với thông tin ở giữa ngữ cảnh — không phải quy luật bất biến. Khi đầu vào chiếm tới khoảng 50% cửa sổ ngữ cảnh, hiệu ứng này mạnh nhất; khi đầu vào tiến gần giới hạn cửa sổ, thiên lệch primacy suy yếu trong khi thiên lệch recency vẫn ổn định, dẫn đến thiên lệch theo khoảng cách: thông tin càng gần cuối đầu vào càng được khai thác tốt hơn. Thiết kế hệ thống cần quản lý ngữ cảnh có chọn lọc và truy xuất thông tin có mục tiêu, thay vì dựa vào độ dài cửa sổ như một bảo đảm.

## 9. Nhận thức chiến lược

### 9.1. Dự đoán token không đồng nghĩa với hiểu biết theo nghĩa con người

LLM học phân phối xác suất của chuỗi token và hình thành biểu diễn nội bộ phức tạp về ngôn ngữ và quan hệ khái niệm. Khả năng sinh câu trả lời hợp lý không tự chứng minh mô hình có nhận thức, trải nghiệm chủ quan hoặc hiểu biết giống con người. Cần phân biệt **năng lực xử lý thông tin đo lường được** với các khẳng định triết học về bản chất nhận thức.

### 9.2. Quy mô tham số không phải thước đo duy nhất

Số tham số là chỉ số quan trọng nhưng không đại diện đầy đủ cho năng lực thực tế. Chất lượng LLM còn phụ thuộc vào chất lượng và độ đa dạng dữ liệu, kiến trúc, phương pháp huấn luyện, khả năng suy luận, khả năng dùng công cụ, hiệu quả truy xuất, khả năng tuân thủ chỉ dẫn và độ tin cậy. Một mô hình nhỏ được tối ưu tốt có thể vượt mô hình lớn hơn trong nhiệm vụ cụ thể; lựa chọn mô hình phải dựa trên yêu cầu thực tế.

### 9.3. Phân biệt tri thức tham số và tri thức bên ngoài

**Parametric Knowledge** là thông tin được mã hóa trong trọng số qua huấn luyện. **Non-parametric Knowledge** là thông tin lưu bên ngoài (cơ sở dữ liệu, tài liệu, hệ tìm kiếm, vector database). Hệ thống LLM mạnh không chỉ dựa vào một trong hai, mà vào cách kết hợp chúng. RAG là ví dụ điển hình nhưng không phải cơ chế duy nhất.

### 9.4. Năng lực mô hình và độ tin cậy hệ thống là hai vấn đề khác nhau

Một LLM có năng lực ngôn ngữ cao vẫn có thể thất bại trong sản phẩm do truy xuất sai, quản lý ngữ cảnh kém, công cụ trả dữ liệu sai, bộ nhớ trạng thái không nhất quán, phân quyền không kiểm soát hoặc thiếu cơ chế xác minh. Đánh giá chất lượng AI phải bao phủ **toàn bộ chuỗi xử lý** — từ đầu vào, suy luận, truy xuất, thực thi đến kiểm chứng kết quả — không chỉ chất lượng đầu ra của mô hình nền tảng.

### 9.5. Tối ưu hóa Attention là đánh đổi có cấu trúc, không phải “tối ưu miễn phí”

MQA, GQA và MLA giảm mạnh KV Cache, nhưng cơ chế đạt được sự tiết kiệm này là giảm số head Key/Value độc lập hoặc nén chúng qua một nút thắt thông tin. MQA giảm mạnh nhất nhưng cũng giảm số tham số attention; GQA cân bằng hơn; MLA nén qua latent low-rank và tách riêng RoPE để hạn chế mất thông tin vị trí, nhưng vẫn là một nút thắt biểu diễn. Không có cấu hình nào đồng thời tối ưu cho mọi mục tiêu. Lựa chọn kiến trúc phải xuất phát từ hồ sơ triển khai cụ thể: độ dài ngữ cảnh, ngân sách bộ nhớ, yêu cầu chất lượng và phần cứng mục tiêu.

### 9.6. Từ mô hình đơn lẻ sang hệ thống AI tích hợp

LLM đang trở thành một thành phần trong hệ thống lớn hơn, kết hợp RAG, cơ sở dữ liệu có cấu trúc, công cụ tính toán, API, Agent điều phối và hệ đánh giá. Xu hướng này mở rộng sang mô hình đa phương thức và tác tử nhúng trong môi trường vật lý, nơi LLM đóng vai trò lõi nhận thức và lập kế hoạch, còn hành động được thực thi qua các tầng chuyên biệt. Giá trị thực tế của AI không chỉ nằm ở năng lực một mô hình, mà ở kiến trúc phối hợp, phân quyền, kiểm chứng và mở rộng của toàn hệ thống.

## 10. Kết luận

LLM tự hồi quy là thành tựu của học sâu, kết hợp đại số tuyến tính, xác suất thống kê, tối ưu hóa và kiến trúc Transformer để xấp xỉ phân phối token tiếp theo. Transformer cung cấp cơ chế Attention, FFN, residual connection và chuẩn hóa để khai thác quan hệ ngữ cảnh; quá trình huấn luyện tối ưu hóa Cross-Entropy bằng Backpropagation và các thuật toán như AdamW.

Năng lực sinh văn bản không đồng nghĩa với tính chính xác tuyệt đối. Ảo giác có cơ sở lý thuyết sâu xa trong cách LLM nén và truy xuất thông tin; thiên kiến dữ liệu, chi phí tính toán, giới hạn ngữ cảnh và bề mặt tấn công bảo mật là những hạn chế cấu trúc, không phải lỗi tạm thời.

Nhận thức cốt lõi: **LLM là một thành phần tính toán có năng lực biểu diễn và xử lý thông tin mạnh, nhưng không phải hệ thống tri thức độc lập có khả năng bảo đảm mọi câu trả lời.** Giá trị thực tế của nó nằm ở cách con người thiết kế, tích hợp và kiểm soát nó trong những hệ thống có dữ liệu đáng tin cậy, công cụ chuyên biệt và cơ chế kiểm chứng độc lập.

---

## Tài liệu tham khảo

### 1. Tổng quan về LLM và Transformer
- AWS – [What is a Large Language Model?](https://aws.amazon.com/vi/what-is/large-language-model/)
- Google for Developers – [Introduction to Large Language Models](https://developers.google.com/machine-learning/crash-course/llm)
- Vaswani et al. (2017). [Attention Is All You Need](https://arxiv.org/abs/1706.03762).

### 2. Nền tảng toán học và kiến trúc
- Su et al. (2021). [RoFormer: Enhanced Transformer with Rotary Position Embedding](https://arxiv.org/abs/2104.09864).
- Shazeer (2020). [GLU Variants Improve Transformer](https://arxiv.org/abs/2002.05202).
- Ainslie et al. (2023). [GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints](https://arxiv.org/abs/2305.13245).
- DeepSeek-AI et al. (2024). DeepSeek-V2 Technical Report (giới thiệu MLA).
- Ji et al. (2025). [Towards Economical Inference: Enabling DeepSeek’s Multi-Head Latent Attention in Any Transformer-based LLMs](https://arxiv.org/abs/2502.14837).
- Lopardo et al. (2026). [Weight Tying Biases Token Embeddings Towards the Output Space](https://aclanthology.org/2026.findings-acl.2027/).
- Zhuo et al. (2025). [Pre-RMSNorm and Pre-CRMSNorm Transformers](https://proceedings.neurips.cc/paper_files/paper/2025/file/23a1e7765b22c7e2ffdabf2e6b5dbc44-Paper-Conference.pdf).

### 3. Huấn luyện và thích nghi
- Ouyang et al. (2022). [Training Language Models to Follow Instructions with Human Feedback](https://arxiv.org/abs/2203.02155).
- Lewis et al. (2020). [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401).

### 4. Hạn chế, đánh giá và hệ thống
- Xu et al. (2024). [Hallucination is Inevitable: An Innate Limitation of Large Language Models](https://arxiv.org/abs/2401.11817).
- Veseli et al. (2025). [Positional Biases Shift as Inputs Approach Context Window Limits](https://arxiv.org/abs/2508.07479).
- Cossio (2025). [A comprehensive taxonomy of hallucinations in Large Language Models](https://arxiv.org/abs/2508.01781).
