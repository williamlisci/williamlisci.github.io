---
title: AI
created_at: '2026-08-16'
updated_at: '2026-12-11'
---


# Lịch sử phát triển AI

Sự phát triển của trí tuệ nhân tạo (Artificial Intelligence – AI) là kết quả của quá trình đồng tiến hóa giữa thuật toán, kiến trúc mô hình và hạ tầng tính toán. Từ các hệ thống suy luận dựa trên luật định đến Machine Learning, Deep Learning và Large Language Models (LLM), mỗi giai đoạn đều gắn liền với sự thay đổi về năng lực tính toán, băng thông bộ nhớ và kiến trúc hệ thống.

Thuật ngữ Artificial Intelligence được đề xuất năm 1955 và chính thức định hình thành một lĩnh vực nghiên cứu độc lập tại Hội thảo Dartmouth năm 1956. Từ cột mốc này, tiến trình phát triển của AI vận động qua hai trục song song: **thuật toán và kiến trúc mô hình**; **phần cứng và hạ tầng tính toán**.

## 1. Thuật toán và kiến trúc mô hình


-  **1955–1956 – Sự ra đời của Artificial Intelligence.** John McCarthy, Marvin Minsky, Nathaniel Rochester và Claude Shannon đề xuất tổ chức Dartmouth Summer Research Project on Artificial Intelligence, diễn ra năm 1956 và thiết lập AI như một ngành nghiên cứu riêng biệt.


-  **1958 – Perceptron.** Frank Rosenblatt giới thiệu Perceptron, mô hình mạng nơ-ron có khả năng cập nhật trọng số từ dữ liệu để thực hiện phân loại tuyến tính.


-  **1959 – Machine Learning.** Arthur Samuel xây dựng chương trình chơi cờ đam cải thiện hiệu suất qua kinh nghiệm và tự chơi, góp phần định hình khái niệm Machine Learning.


-  **1960s – AI biểu tượng (Symbolic AI).** Nghiên cứu tập trung vào biểu diễn tri thức, suy diễn logic và tìm kiếm heuristic với các hệ thống tiêu biểu như Logic Theorist và General Problem Solver.


-  **1966 – ELIZA.** Joseph Weizenbaum phát triển ELIZA, một trong những chương trình hội thoại sớm nhất sử dụng quy tắc đối sánh mẫu và biến đổi câu.


-  **1969 – Giới hạn của Perceptron.** Marvin Minsky và Seymour Papert phân tích hạn chế của Perceptron đơn tầng trên các bài toán không phân tách tuyến tính như XOR, làm giảm sự chú ý vào mạng nơ-ron trong thời gian dài.


-  **1974–1980 – AI winter lần thứ nhất.** Kỳ vọng vượt quá năng lực tính toán, dữ liệu và độ tổng quát thực tế dẫn đến sự thu hẹp ngân sách và mức độ quan tâm dành cho AI.


-  **1980 – Neocognitron.** Kunihiko Fukushima đề xuất mạng nơ-ron nhiều lớp nhận dạng mẫu phân cấp, đặt nền tảng khái niệm cho Convolutional Neural Networks (CNN).


-  **1980–1987 – Hệ chuyên gia (Expert Systems).** AI chuyển trọng tâm sang các hệ thống dựa trên cơ sở tri thức và luật suy diễn, tiêu biểu là MYCIN (y sinh) và XCON (cấu hình hệ thống máy tính).


-  **1986 – Backpropagation.** David Rumelhart, Geoffrey Hinton và Ronald Williams phổ biến thuật toán lan truyền ngược sai số (Backpropagation) kết hợp Gradient Descent để huấn luyện mạng nơ-ron nhiều lớp.


-  **1987–1993 – AI winter lần thứ hai.** Chi phí duy trì cơ sở tri thức và tính kém linh hoạt của hệ chuyên gia khiến đầu tư vào lĩnh vực này suy giảm.


-  **1989 – LeNet và CNN.** Yann LeCun cùng cộng sự áp dụng Backpropagation cho mạng nơ-ron tích chập trong bài toán nhận dạng chữ số viết tay, mở đường cho thị giác máy tính hiện đại.


-  **1997 – Deep Blue và LSTM.** IBM Deep Blue đánh bại nhà vô địch cờ vua Garry Kasparov nhờ tìm kiếm cây trạng thái và đánh giá nước đi quy mô lớn; cùng năm, kiến trúc Long Short-Term Memory (LSTM) giải quyết bài toán phụ thuộc dài hạn trong chuỗi dữ liệu.


-  **2006 – Deep Belief Networks.** Geoffrey Hinton và cộng sự đề xuất cách khởi tạo và huấn luyện mạng sâu bằng Restricted Boltzmann Machines, thúc đẩy sự quay trở lại của Deep Learning.


-  **2012 – AlexNet và Deep Learning.** AlexNet, kiến trúc CNN gồm 5 lớp convolutional và 3 lớp fully connected, đạt top-5 error 15,3% (tổ hợp mô hình) và 18,2% (mô hình đơn tốt nhất) tại ImageNet 2012, khẳng định hiệu quả của Deep Learning khi kết hợp dữ liệu lớn với GPU.


-  **2014 – Generative Adversarial Networks (GANs).** Ian Goodfellow và cộng sự giới thiệu mô hình sinh đối nghịch gồm generator và discriminator để học phân phối dữ liệu và tạo dữ liệu tổng hợp.


-  **2015 – ResNet.** Kaiming He và cộng sự giới thiệu kết nối tắt (Residual Connections), cho phép huấn luyện các mạng nơ-ron rất sâu và nâng cao hiệu năng nhận dạng ảnh.


-  **2016 – AlphaGo và Deep Reinforcement Learning.** AlphaGo kết hợp Deep Learning, Reinforcement Learning và Monte Carlo Tree Search để đánh bại kỳ thủ Lee Sedol trong cờ vây.


-  **2017 – Transformer.** Bài báo *Attention Is All You Need* giới thiệu kiến trúc Transformer dựa trên cơ chế self-attention, loại bỏ xử lý tuần tự của mạng hồi quy và tăng khả năng song song hóa chuỗi dữ liệu.


-  **2018 – BERT và GPT-1.** BERT học biểu diễn ngữ cảnh hai chiều qua masked language modeling; GPT-1 sử dụng Transformer decoder kết hợp pre-training trên tập dữ liệu lớn.


-  **2019 – GPT-2.** OpenAI công bố GPT-2 với 1,5 tỷ tham số, thể hiện khả năng thực hiện nhiều tác vụ ngôn ngữ thông qua prompting mà không cần huấn luyện lại cho từng tác vụ riêng lẻ.


-  **2020 – GPT-3 và Scaling Laws.** GPT-3 đạt 175 tỷ tham số với khả năng few-shot learning và in-context learning; các nghiên cứu Scaling Laws định lượng quy luật mở rộng hiệu năng theo số tham số, dữ liệu và ngân sách tính toán.


-  **2020 – AlphaFold 2.** AlphaFold 2 đạt trung vị GDT_TS 92,4 tại CASP14, tạo bước tiến lớn trong dự đoán cấu trúc không gian của protein.


-  **2021 – CLIP và DALL·E.** Các mô hình đa phương thức liên kết không gian biểu diễn văn bản và hình ảnh, mở rộng khả năng hiểu và sinh nội dung đa dạng thức.


-  **2022 – ChatGPT và Generative AI.** ChatGPT đưa LLM đến người dùng phổ thông, cùng với Stable Diffusion thúc đẩy mạnh mẽ các mô hình sinh ảnh từ văn bản (Text-to-Image).


-  **2023 – Multimodal AI và mô hình quy mô lớn.** Các mô hình tích hợp xử lý văn bản, hình ảnh, âm thanh trong kiến trúc thống nhất và được nhúng sâu vào công cụ phần mềm, quy trình làm việc.


-  **2024–nay – Reasoning và Agentic AI.** Các mô hình reasoning tăng cường suy luận nhiều bước thông qua mở rộng tính toán tại thời điểm suy luận (test-time compute); AI Agents phát triển khả năng lập kế hoạch, gọi công cụ và thực thi chuỗi tác vụ tự chủ.

## 2. Phần cứng và hạ tầng tính toán


-  **1950s–1960s – Mainframe và máy tính khoa học.** Các hệ thống như IBM 704 cung cấp năng lực tính toán ban đầu cho xử lý ký hiệu, logic và mô phỏng mạng nơ-ron.


-  **1970s–1980s – Vi xử lý và máy tính cá nhân.** Sự phổ biến của microprocessor, bộ nhớ bán dẫn và máy tính cá nhân mở rộng khả năng tiếp cận phần cứng tính toán, dù còn hạn chế trước các mô hình lớn.


-  **1990s – Workstation và GPU.** Máy trạm khoa học và đồ họa phát triển; năm 1999, NVIDIA ra mắt GeForce 256 và phổ biến khái niệm Graphics Processing Unit (GPU).


-  **2000–2005 – Tính toán song song và cụm máy tính.** Các hệ thống High-Performance Computing (HPC), cụm máy tính và vi xử lý đa lõi mở rộng năng lực tính toán cho khoa học dữ liệu và Machine Learning.


-  **2006 – CUDA và GPGPU.** NVIDIA giới thiệu Compute Unified Device Architecture (CUDA), cho phép lập trình GPU cho tính toán song song đa dụng thay vì chỉ xử lý đồ họa.


-  **2009–2012 – ImageNet và GPU Computing.** Tập dữ liệu gắn nhãn quy mô lớn ImageNet kết hợp với CNN và GPU tạo điều kiện cho bước tiến của AlexNet năm 2012.


-  **2015–2018 – ASIC chuyên dụng và Google TPU.** Google triển khai TPU v1 (2015) dùng mảng tâm thu (Systolic Array) tối ưu cho inference; TPU v2 (2017) hỗ trợ training và `bfloat16`; TPU v3 (2018) tăng năng lực tính toán và áp dụng làm mát bằng chất lỏng.


-  **2016–2020 – GPU chuyên dụng cho AI.** Các kiến trúc GPU như Pascal, Volta và Ampere tích hợp Tensor Cores cùng hỗ trợ tính toán độ chính xác thấp, tăng tốc đáng kể phép nhân ma trận và tensor.


-  **2020–nay – Siêu máy tính AI và trung tâm dữ liệu quy mô lớn.** Hạ tầng mở rộng thành cụm hàng nghìn đến hàng chục nghìn bộ tăng tốc kết hợp High Bandwidth Memory (HBM), mạng liên kết tốc độ cao và lưu trữ phân tán.


-  **2020–nay – Phân hóa bộ tăng tốc AI.** GPU và TPU phục vụ training và inference quy mô lớn; NPU tối ưu inference tiết kiệm năng lượng trên thiết bị biên; DPU xử lý mạng, lưu trữ và bảo mật trong trung tâm dữ liệu để giảm tải cho CPU.

## 3. Cộng hưởng đồng tiến hóa (Hardware–Software Co-design)


-  **Từ AI biểu tượng đến Machine Learning:** Hệ thống dựa trên luật suy diễn chủ yếu phụ thuộc vào CPU và bộ nhớ; khi Machine Learning mở rộng, nhu cầu tính toán số học và xử lý dữ liệu tăng cao.


-  **Từ mạng nơ-ron đến Deep Learning:** Backpropagation, CNN và mạng sâu đòi hỏi lượng phép tính lớn, khiến GPU và CUDA trở thành yếu tố then chốt rút ngắn thời gian huấn luyện.


-  **Từ GPU đến Transformer:** Khả năng tính toán song song trên GPU và TPU thúc đẩy các kiến trúc dễ song song hóa như Transformer thay cho mô hình tuần tự.


-  **Tối ưu hóa nhận thức phần cứng (Hardware-aware Algorithms):** Nút thắt bộ nhớ và băng thông thúc đẩy lượng tử hóa (Quantization), định dạng số học FP16, BF16, FP8 và các thuật toán tối ưu truy xuất bộ nhớ như FlashAttention.


-  **Mở rộng quy mô mô hình:** Scaling Laws làm gia tăng nhu cầu về GPU, TPU, HBM, mạng kết nối tốc độ cao và huấn luyện phân tán cho các mô hình hàng tỷ đến hàng nghìn tỷ tham số.


-  **Dịch chuyển tải tính toán:** Generative AI, Reasoning và AI Agents đẩy mạnh khối lượng inference, yêu cầu hạ tầng cân bằng giữa năng lực training, độ trễ, thông lượng, dung lượng bộ nhớ và hiệu suất năng lượng trên mỗi watt.

## 4. Kết luận

Từ năm 1955 đến nay, lịch sử AI cho thấy tiến bộ của lĩnh vực này không xuất phát từ một thuật toán đơn lẻ hay sức mạnh phần cứng riêng rẽ, mà từ sự tương tác liên tục giữa kiến trúc mô hình, dữ liệu, thuật toán tối ưu và hạ tầng tính toán.

Trong dài hạn, hiệu quả của AI tiếp tục phụ thuộc vào khả năng đồng thiết kế phần cứng–phần mềm (Hardware–Software Co-design) trên toàn bộ hệ thống, từ vi mạch, bộ nhớ và mạng kết nối đến các cụm tính toán quy mô lớn.