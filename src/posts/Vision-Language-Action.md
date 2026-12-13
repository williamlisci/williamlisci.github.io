---
title: Vision Language Action
created_at: '2026-12-13'
updated_at: '2026-12-13'
---
## 1. Khái niệm Vision-Language-Action

Vision-Language-Action (VLA) là kiến trúc mô hình nền tảng (foundation model) dành cho robot, tích hợp ba năng lực: thị giác (Vision), ngôn ngữ (Language) và hành động (Action) trong một hệ thống thống nhất. Mô hình tiếp nhận quan sát từ môi trường, diễn giải mệnh lệnh ngôn ngữ và chuyển kết quả suy luận thành tín hiệu điều khiển vật lý có thể thực thi.

Khác với Vision-Language Model (VLM) — vốn chủ yếu xử lý hình ảnh và ngôn ngữ để sinh văn bản hoặc biểu diễn đa phương thức — VLA mở rộng không gian đầu ra sang lệnh điều khiển robot.

| Tiêu chí | VLM | VLA |
|----------|-----|-----|
| Đầu vào | Hình ảnh, văn bản | Hình ảnh, văn bản, trạng thái robot và cảm biến |
| Đầu ra | Văn bản, biểu diễn đa phương thức | Token hành động, tín hiệu điều khiển hoặc quỹ đạo |
| Mục tiêu | Nhận thức và diễn giải thông tin | Nhận thức, quyết định và thực thi hành động |
| Môi trường tương tác | Chủ yếu môi trường số | Môi trường vật lý thông qua robot |

Ví dụ: VLM có thể nhận diện một chiếc cốc và mô tả đặc điểm của nó. VLA sử dụng thông tin thị giác cùng yêu cầu ngôn ngữ để xác định chiếc cốc, sau đó sinh chuỗi lệnh giúp robot gắp và di chuyển vật thể.

VLA thuộc lĩnh vực **Embodied AI** (AI hiện thân), nơi hệ thống phải nhận thức, ra quyết định và tương tác với môi trường thông qua cơ thể vật lý.

### Phân biệt thuật ngữ liên quan

- **VLA (Vision-Language-Action)**: Kiến trúc kết hợp thị giác, ngôn ngữ và hành động, đặc biệt phổ biến trong điều khiển robot.
- **LAM (Large Action Model)**: Thuật ngữ chỉ các mô hình AI có khả năng lập kế hoạch và thực hiện chuỗi hành động phức tạp. Định nghĩa chưa thống nhất trong cộng đồng.
- **Latent Action Model**: Hướng nghiên cứu học biểu diễn hành động ẩn từ dữ liệu quan sát (thường là video), nhằm khai thác thông tin chuyển động mà không cần nhãn điều khiển robot đầy đủ.

VLA không phải nhánh phân cấp chính thức của LAM. Hai thuật ngữ mô tả các góc độ nghiên cứu khác nhau.

## 2. Nguồn gốc và quá trình phát triển

VLA hình thành từ sự hội tụ của ba dòng nghiên cứu: kiến trúc Transformer, mô hình thị giác–ngôn ngữ quy mô lớn, và học máy trong robot học.

### 2.1. Tiền đề: Robotics Transformer 1 (RT-1)

Tháng 12/2022, Google giới thiệu **RT-1** (Robotics Transformer 1) — kiến trúc Transformer dành cho điều khiển robot thực tế.

RT-1 được huấn luyện trên dữ liệu thao tác robot quy mô lớn, học cách ánh xạ quan sát môi trường và chỉ dẫn nhiệm vụ thành hành động điều khiển. Công trình chứng minh Transformer có thể xây dựng chính sách điều khiển đa nhiệm.

Hạn chế chính: RT-1 chủ yếu học từ dữ liệu robot chuyên biệt, chưa khai thác trực tiếp kiến thức ngữ nghĩa đã tích lũy trong các mô hình thị giác–ngôn ngữ tiền huấn luyện trên dữ liệu Internet.

### 2.2. Bước ngoặt: RT-2 và sự định hình VLA

Ngày 28/07/2023, Google DeepMind công bố **RT-2** qua bài báo *RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control*.

RT-2 kết hợp nền tảng điều khiển của RT-1 với hai mô hình đa phương thức quy mô lớn:

- **PaLI-X**: Mô hình thị giác–ngôn ngữ.
- **PaLM-E**: Mô hình ngôn ngữ đa phương thức tích hợp thông tin môi trường vật lý và robot.

Ý tưởng cốt lõi: đồng huấn luyện trên dữ liệu thị giác–ngôn ngữ quy mô Internet và dữ liệu quỹ đạo robot. Mô hình chuyển giao kiến thức ngữ nghĩa từ Internet sang nhiệm vụ điều khiển vật lý.

Đóng góp kỹ thuật quan trọng: biểu diễn hành động robot dưới dạng token. Các chiều điều khiển liên tục được lượng tử hóa thành 256 khoảng (bins), rồi ánh xạ thành token trong không gian đầu ra. Sinh hành động trở thành bài toán dự đoán chuỗi token, tương tự sinh văn bản.

RT-2 chứng minh việc kết hợp kiến thức Internet với dữ liệu robot cải thiện khả năng khái quát hóa đối với vật thể, ngữ cảnh và mệnh lệnh chưa xuất hiện trong dữ liệu thao tác.

### 2.3. Mở rộng kiến trúc VLA

Sau RT-2, nghiên cứu tập trung vào mở rộng dữ liệu, tối ưu tính toán, cải thiện chất lượng sinh hành động và hỗ trợ nhiều loại robot.

**OpenVLA (2024)**  
Mô hình VLA mã nguồn mở 7 tỷ tham số, huấn luyện trên khoảng 970.000 quỹ đạo từ hệ sinh thái Open X-Embodiment. Kiến trúc kết hợp Llama 2 với đặc trưng thị giác từ DINOv2 và SigLIP. Điểm nổi bật: khả năng tinh chỉnh cho nhiệm vụ khác nhau và giảm rào cản tiếp cận nhờ công bố mã nguồn cùng trọng số.

**π₀ (Pi-Zero, 2024)**  
Do Physical Intelligence phát triển. Kết hợp mô hình thị giác–ngôn ngữ với Action Expert sử dụng Conditional Flow Matching để sinh hành động liên tục. Thay vì token hóa toàn bộ chuyển động, mô hình học tạo chuỗi hành động có điều kiện, phù hợp thao tác đòi hỏi phối hợp và tính liên tục.

Các hướng tiếp theo mở rộng sang robot hai tay, robot hình người, robot di động, suy luận không gian, lập kế hoạch nhiều bước và tích hợp cảm biến xúc giác. Mục tiêu chuyển từ thao tác chuyên biệt sang chính sách điều khiển tổng quát, thích ứng với nhiều nhiệm vụ và môi trường.

## 3. Kiến trúc và cơ chế vận hành

Một hệ thống VLA có thể được phân tích thành ba thành phần chức năng (không phải kiến trúc bắt buộc của mọi mô hình).

### 3.1. Khối nhận thức thị giác (Vision Encoder)

Tiếp nhận dữ liệu từ camera và cảm biến:

- Hình ảnh RGB
- Ảnh chiều sâu (Depth Map)
- Hình ảnh đa camera
- Trạng thái khớp và cảm biến robot

Bộ mã hóa chuyển dữ liệu thành biểu diễn đặc trưng, giúp nhận diện vật thể, xác định vị trí tương đối và khai thác thông tin không gian liên quan nhiệm vụ.

### 3.2. Khối suy luận đa phương thức (VLM Backbone)

Kết hợp thông tin thị giác với mệnh lệnh ngôn ngữ để hình thành biểu diễn ngữ nghĩa chung.

Với yêu cầu *"Gắp chiếc cốc màu đỏ và đặt vào khay bên trái"*, mô hình cần:

- Xác định đối tượng yêu cầu
- Phân biệt vật thể mục tiêu với vật thể khác
- Xác định vị trí đích
- Liên kết mục tiêu ngôn ngữ với thông tin thị giác
- Xác định yếu tố liên quan thao tác

Nhờ tiền huấn luyện trên dữ liệu đa phương thức quy mô lớn, VLM Backbone cung cấp kiến thức ngữ nghĩa rộng hơn mô hình chỉ huấn luyện bằng dữ liệu robot. Tuy nhiên, kiến thức ngữ nghĩa không đồng nghĩa với hiểu biết vật lý chính xác: nhận diện đúng vật thể không bảo đảm xác định được điểm tiếp xúc, lực kẹp hay quỹ đạo phù hợp.

### 3.3. Khối giải mã hành động (Action Head)

Chuyển biểu diễn bên trong thành tín hiệu điều khiển robot có thể thực thi:

- Vị trí và hướng đầu công tác (end-effector)
- Góc và trạng thái khớp
- Trạng thái bộ kẹp
- Lực và vận tốc
- Chuỗi hành động tương lai (action chunk)

Các tín hiệu phải được chuyển sang hệ tọa độ và quy ước điều khiển tương ứng phần cứng. VLA không chỉ dự đoán hành động ở cấp ngữ nghĩa mà còn phải chuyển quyết định thành tín hiệu phù hợp khả năng vật lý của hệ thống.

## 4. Hai hướng biểu diễn và sinh hành động

Cách biểu diễn hành động quyết định khả năng học, độ chính xác và tốc độ thực thi.

### 4.1. Rời rạc hóa hành động (Action Tokenization)

Giá trị điều khiển liên tục được lượng tử hóa thành khoảng rời rạc, rồi ánh xạ thành token. Sinh hành động trở thành dự đoán token tiếp theo (next-token prediction).

RT-2 và OpenVLA là ví dụ tiêu biểu.

**Ưu điểm**  
- Tận dụng trực tiếp kiến trúc Transformer và cơ chế dự đoán token  
- Kết hợp hành động với dữ liệu ngôn ngữ–thị giác trong cùng quy trình huấn luyện  
- Tạo điều kiện chuyển giao kiến thức từ VLM sang điều khiển robot  

**Hạn chế**  
- Lượng tử hóa làm mất độ phân giải tín hiệu  
- Sai số lượng tử hóa ảnh hưởng độ chính xác vị trí và chuyển động  
- Sinh chuỗi token tự hồi quy tạo độ trễ khi dự đoán nhiều giá trị  

### 4.2. Sinh hành động liên tục (Continuous Action Generation)

Bộ giải mã chuyên biệt dự đoán trực tiếp chuỗi hành động liên tục, sử dụng biểu diễn đa phương thức làm điều kiện.

Hai kỹ thuật chính:

- **Diffusion Policy**: Học phân phối hành động qua mô hình khuếch tán; quá trình sinh bắt đầu từ nhiễu và từng bước chuyển thành hành động phù hợp quan sát.
- **Flow Matching**: Học trường vector mô tả biến đổi từ phân phối nguồn sang phân phối hành động mục tiêu; tích phân trường vector tạo chuỗi hành động liên tục.

π₀ là ví dụ tiêu biểu cho Flow Matching: VLM Backbone xử lý thông tin đa phương thức, Action Expert sinh hành động bằng Conditional Flow Matching.

**Ưu điểm**  
- Biểu diễn chuyển động liên tục, linh hoạt  
- Phù hợp thao tác phối hợp nhiều bậc tự do  
- Có khả năng mô hình hóa nhiều phương án hành động cho cùng mục tiêu  

**Hạn chế**  
- Quá trình sinh có thể đòi hỏi nhiều bước tính toán  
- Cần dữ liệu robot chất lượng cao  
- Phải tối ưu độ trễ để đáp ứng điều khiển thời gian thực  

Hai hướng không loại trừ lẫn nhau. Kiến trúc có thể dùng token ở cấp trung gian và bộ giải mã liên tục ở cấp thực thi.

## 5. Các dạng tổ chức kiến trúc VLA

### 5.1. Kiến trúc hợp nhất (Unified Architecture)

Thị giác, ngôn ngữ và hành động tích hợp trong một mô hình hoặc luồng xử lý thống nhất. RT-2 là ví dụ: cùng một mô hình xử lý dữ liệu thị giác–ngôn ngữ và sinh token hành động.

**Ưu điểm**: Giảm phân tách nhận thức–hành động; tối ưu hóa chung; tận dụng trực tiếp kiến thức mô hình đa phương thức tiền huấn luyện.  
**Hạn chế**: Tiêu tốn tài nguyên tính toán lớn; khó triển khai trên phần cứng hạn chế; thay thế từng thành phần phức tạp.

### 5.2. Kiến trúc mô-đun (Modular Architecture)

VLM xử lý thông tin thị giác–ngôn ngữ–ngữ cảnh; Action Expert tiếp nhận biểu diễn để tạo tín hiệu điều khiển. π₀ là ví dụ: VLM Backbone cung cấp biểu diễn đa phương thức, Action Expert dùng Flow Matching sinh hành động liên tục.

**Ưu điểm**: Tối ưu từng thành phần; dễ thay thế hoặc tinh chỉnh bộ giải mã; phân bổ tài nguyên linh hoạt.  
**Hạn chế**: Giao diện biểu diễn giữa mô-đun phải thiết kế phù hợp; sai lệch truyền thông tin có thể làm suy giảm hiệu quả; cần đồng bộ hóa nhận thức–điều khiển cẩn thận.

**Lưu ý phân loại**: Kiến trúc hợp nhất/mô-đun phân loại theo tổ chức hệ thống. Action Tokenization/Continuous Action Generation phân loại theo cơ chế biểu diễn và sinh hành động. Hai trục độc lập tương đối.

## 6. Vì sao VLA tạo ra bước tiến trong robot học?

Hệ thống robot truyền thống thường dùng pipeline nhiều mô-đun nối tiếp: nhận diện vật thể → ước lượng tư thế 3D → lập kế hoạch chuyển động → điều khiển khớp. Cách này dễ kiểm tra và thay thế từng phần, nhưng gặp khó khi xử lý môi trường phức tạp và nhiệm vụ chưa lập trình trước.

### 6.1. Giảm phân tách giữa nhận thức và hành động

VLA kết hợp thông tin thị giác, ngôn ngữ và hành động trong quy trình học thống nhất. Biểu diễn nhận thức được tối ưu trực tiếp theo mục tiêu điều khiển, giảm phụ thuộc giao diện trung gian thiết kế thủ công. Tuy nhiên, VLA không loại bỏ hoàn toàn mô-đun lập kế hoạch hoặc điều khiển truyền thống — chúng vẫn cần thiết để bảo đảm độ chính xác và an toàn.

### 6.2. Chuyển giao kiến thức từ dữ liệu Internet

Dữ liệu robot tốn kém (thiết bị, người vận hành, môi trường thử nghiệm). Dữ liệu hình ảnh và ngôn ngữ Internet có quy mô lớn hơn nhiều. VLA tận dụng kiến thức tiền huấn luyện VLM để hỗ trợ nhận diện khái niệm, vật thể và quan hệ ngữ nghĩa mà dữ liệu robot chưa bao phủ.

Đây là đóng góp quan trọng của RT-2. Tuy nhiên, dữ liệu Internet chủ yếu cung cấp thông tin hình ảnh–ngôn ngữ, không thay thế dữ liệu lực tiếp xúc, ma sát và động lực học.

### 6.3. Khả năng khái quát hóa

VLA hướng đến thực hiện nhiệm vụ trong điều kiện chưa xuất hiện trực tiếp trong dữ liệu huấn luyện, dựa trên đặc điểm ngữ nghĩa và ngữ cảnh thay vì danh sách đối tượng cố định.

Cần phân biệt: khái quát hóa ngữ nghĩa (nhận diện vật thể mới) khác với khái quát hóa hành động (biết cách thao tác an toàn với vật thể đó).

### 6.4. Tương tác bằng ngôn ngữ tự nhiên

Ngôn ngữ cung cấp giao diện linh hoạt. Người dùng mô tả mục tiêu thay vì cung cấp chuỗi lệnh cấp thấp. Ví dụ: *"Thu dọn bàn và đặt những vật dụng cùng loại vào một khu vực"* đòi hỏi nhận diện nhiều vật thể, hiểu quan hệ phân loại, xác định vị trí đích và tổ chức chuỗi hành động. VLA tạo nền tảng chuyển yêu cầu ngữ nghĩa thành hành vi vật lý.

## 7. Hạn chế và thách thức

### 7.1. Thiếu dữ liệu tương tác vật lý

Dữ liệu Internet cung cấp hình dạng, tên gọi và đặc điểm, nhưng không thay thế dữ liệu tương tác vật lý: lực tiếp xúc, độ trượt, vị trí/hướng tiếp xúc, phản ứng vật thể khi chịu tác động, thay đổi trạng thái trong thao tác.

Thao tác với vật thể mềm, vật thể biến dạng hoặc nhiệm vụ phối hợp hai tay vẫn là bài toán khó.

### 7.2. Độ trễ và chi phí tính toán

Mô hình VLA có thể chứa hàng tỷ tham số. Robot cần phản hồi liên tục; độ trễ suy luận ảnh hưởng trực tiếp chất lượng điều khiển.

Các hướng giải quyết: tối ưu suy luận, lượng tử hóa mô hình, nén mô hình, phân bổ tính toán, xử lý trên thiết bị biên. Action Chunking (dự đoán nhóm hành động tương lai) giảm tần suất gọi mô hình, nhưng cần cơ chế cập nhật và phản hồi khi môi trường thay đổi.

### 7.3. Khái quát hóa ngoài phân phối

Mô hình hoạt động tốt trong môi trường huấn luyện có thể thất bại khi gặp tình huống khác biệt đáng kể (ánh sáng thay đổi, vật thể bị che khuất, camera thay vị trí, vật cản mới).

Khả năng hiểu ngữ nghĩa tốt không đồng nghĩa với thích ứng vật lý hoàn hảo. Sai lệch nhỏ trong quan sát có thể dẫn đến sai lệch lớn trong hành động nếu thiếu cơ chế phản hồi và hiệu chỉnh.

### 7.4. An toàn và độ tin cậy

VLA dựa trên mô hình xác suất nên không bảo đảm mọi hành động dự đoán đều chính xác. Lệnh sai có thể gây va chạm, hỏng vật thể hoặc hành vi không mong muốn.

Hệ thống cần kết hợp: giới hạn không gian và vận tốc, kiểm tra ràng buộc động học/động lực học, cảm biến lực và phản hồi xúc giác, phát hiện va chạm, cơ chế dừng khẩn cấp, giám sát thực thi và xác nhận trạng thái sau hành động.

**Nguyên tắc**: Không giao toàn bộ quyền kiểm soát an toàn cho mô hình VLA. Ràng buộc vật lý và cơ chế bảo vệ phải được thiết kế ở cấp hệ thống.

### 7.5. Đánh giá năng lực trong môi trường thực tế

Kết quả tốt trên benchmark không bảo đảm hoạt động ổn định thực tế. Các tiêu chí cần phân biệt:

| Tiêu chí | Nội dung đánh giá |
|----------|-------------------|
| Task Success Rate | Tỷ lệ hoàn thành nhiệm vụ |
| Robustness | Khả năng duy trì hiệu suất khi môi trường thay đổi |
| Generalization | Khả năng thực hiện nhiệm vụ trong điều kiện chưa gặp |
| Latency | Thời gian từ quan sát đến hành động |
| Safety | Mức độ tuân thủ ràng buộc an toàn |
| Recovery | Khả năng phát hiện và phục hồi sau hành động thất bại |

Recovery đặc biệt quan trọng: hệ thống đáng tin cậy không chỉ thực hiện đúng trong điều kiện thuận lợi mà còn phát hiện khi kết quả thực tế khác dự đoán và điều chỉnh chiến lược.

## 8. Triển vọng và hàm ý nhận thức chiến lược

### 8.1. Mô hình đa nhiệm và đa hình thái robot

Thách thức lớn: xây dựng mô hình điều khiển nhiều loại robot (một tay, hai tay, di động, hình người) với hệ tọa độ, bậc tự do và cơ chế điều khiển khác nhau.

Bài toán **Cross-Embodiment Transfer**: chuyển giao kỹ năng giữa các hệ thống có cấu trúc vật lý khác nhau. Nếu giải quyết được, dữ liệu và kỹ năng từ một hệ thống hỗ trợ huấn luyện hệ thống khác, giảm phụ thuộc thu thập dữ liệu riêng biệt.

### 8.2. Hội tụ với World Models và World-Action Models

- **VLA**: Quan sát môi trường và sinh hành động.
- **World Model**: Dự đoán trạng thái tương lai của môi trường khi có tác động.
- **World-Action Model (WAM)**: Liên kết dự đoán trạng thái tương lai với lựa chọn và thực thi hành động.

Ví dụ: trước khi đẩy vật thể, robot dự đoán hướng di chuyển, khả năng va chạm và mức độ phù hợp mục tiêu. Cách tiếp cận này hướng đến đánh giá hậu quả trước khi thực thi, thay vì chỉ phản ứng theo trạng thái hiện tại.

Dự đoán hình ảnh tương lai không đồng nghĩa mô phỏng vật lý chính xác. World Model vẫn cần kiểm chứng bằng dữ liệu thực nghiệm và ràng buộc vật lý.

### 8.3. Tích hợp cảm biến xúc giác

Thị giác cung cấp hình dạng và vị trí nhưng không phản ánh đầy đủ lực tiếp xúc và trạng thái tương tác. Tích hợp cảm biến xúc giác, cảm biến lực và thông tin trạng thái khớp giúp hiểu rõ hơn tương tác vật lý — điều kiện quan trọng cho thao tác đòi hỏi độ chính xác cao (lắp ráp, cầm vật dễ vỡ, xử lý vật biến dạng). Đây là mở rộng từ nhận thức thị giác sang nhận thức đa giác quan.

### 8.4. Học liên tục và thích ứng

Mô hình hiện tại phụ thuộc đáng kể vào dữ liệu huấn luyện và tinh chỉnh trước triển khai. Hướng dài hạn: cho phép robot cải thiện qua tương tác, phản hồi và kinh nghiệm thực tế.

Các bài toán liên quan: Continual Learning, Online Adaptation, Transfer Learning, Imitation Learning. Học liên tục trong môi trường vật lý phải đi kèm cơ chế kiểm tra và kiểm soát an toàn — không phải mọi hành động thử nghiệm đều có thể thực thi trực tiếp trên robot thật.

### 8.5. Ba luận điểm nhận thức chiến lược

**Thứ nhất**, VLA chuyển tiêu chuẩn đánh giá AI từ năng lực diễn giải sang năng lực hành động có thể kiểm chứng.  
Mô hình ngôn ngữ có thể mô tả chính xác cách vận hành thiết bị mà không cần tương tác. VLA yêu cầu kiến thức phải chuyển thành tín hiệu điều khiển và được kiểm chứng qua kết quả thực thi. Đây là sự khác biệt giữa “biết hành động cần thực hiện như thế nào” và “thực sự thực hiện được hành động đó trong điều kiện vật lý có ràng buộc”.

**Thứ hai**, dữ liệu tương tác là tài nguyên chiến lược của Embodied AI.  
Trong AI tạo sinh, dữ liệu văn bản và hình ảnh có thể thu thập quy mô rất lớn. Trong robot học, dữ liệu hành động đòi hỏi tương tác vật lý, thiết bị chuyên dụng và chi phí cao. Lợi thế cạnh tranh không chỉ nằm ở kích thước mô hình mà còn ở chất lượng, tính đa dạng và khả năng tái sử dụng của dữ liệu tương tác. Các hướng như Latent Action Models, học từ video con người và World Models có ý nghĩa vì chúng khai thác thông tin hành động từ nguồn ít tốn kém hơn trình diễn robot được gán nhãn đầy đủ.

**Thứ ba**, năng lực hành động phải được đánh giá bằng khả năng thích ứng có kiểm soát.  
Tỷ lệ hoàn thành nhiệm vụ cao trên tập kiểm thử cố định chưa bảo đảm vận hành đáng tin cậy trong môi trường mở. Năng lực thực tế cần đánh giá qua khả năng xử lý nhiễu, thay đổi điều kiện, phát hiện sai lệch và phục hồi sau thất bại. Tiêu chuẩn phát triển Embodied AI không chỉ là thực hiện được nhiều nhiệm vụ hơn, mà còn phải thực hiện với độ chính xác, khả năng phục hồi và mức độ an toàn có thể đo lường.

## 9. Kết luận

Vision-Language-Action là bước tiến quan trọng đưa trí tuệ nhân tạo từ môi trường số sang thế giới vật lý. Điểm khác biệt cốt lõi không chỉ nằm ở việc kết hợp thị giác, ngôn ngữ và hành động, mà ở khả năng sử dụng kiến thức đa phương thức để tạo ra hành vi có thể thực thi và kiểm chứng.

Từ RT-2 đến OpenVLA và π₀, nghiên cứu đã mở rộng phương pháp biểu diễn, huấn luyện và sinh hành động. Dữ liệu tương tác hạn chế, chi phí tính toán, khả năng khái quát hóa ngoài phân phối và yêu cầu an toàn vẫn là rào cản trọng yếu.

Về dài hạn, sự hội tụ giữa VLA, World Models, cảm biến xúc giác và học liên tục có thể tạo nền tảng cho hệ thống Embodied AI có khả năng nhận thức, lập kế hoạch, hành động và thích ứng trong môi trường thực tế.

Ý nghĩa chiến lược của VLA nằm ở sự chuyển dịch từ trí tuệ xử lý thông tin sang trí tuệ có khả năng tác động lên thế giới vật lý. Khi đó, câu hỏi đánh giá AI không còn chỉ là “mô hình biết gì”, mà còn là “mô hình có thể thực hiện điều gì, với độ chính xác, độ tin cậy và mức độ an toàn nào”.

## Tài liệu tham khảo

1. Brohan, A. et al. (2022). [RT-1: Robotics Transformer for Real-World Control at Scale](https://arxiv.org/abs/2212.06817). arXiv:2212.06817.
2. Brohan, A. et al. (2023). [RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control](https://arxiv.org/abs/2307.15818). arXiv:2307.15818.
3. Google DeepMind (2023). [RT-2: New model translates vision and language into action](https://deepmind.google/blog/rt-2-new-model-translates-vision-and-language-into-action/).
4. Kim, M. J. et al. (2024). [OpenVLA: An Open-Source Vision-Language-Action Model](https://arxiv.org/abs/2406.09246). arXiv:2406.09246.
5. Black, K. et al. (2024). [π₀: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164). arXiv:2410.24164.
6. Chi, C. et al. (2023). [Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137). arXiv:2303.04137.
7. Zhong, Y. et al. (2025). [A Survey on Vision-Language-Action Models: An Action Tokenization Perspective](https://arxiv.org/abs/2507.01925). arXiv:2507.01925.
8. Lu, Z. et al. (2026). [World-Action Models for Robot Learning and Control: A Survey](https://arxiv.org/abs/2609.16074). arXiv:2609.16074.
9. Kadam, S. & Parsa, S. (2026). [Vision-Language-Action Models: A Life-Cycle Survey of Design, Training and Deployment](https://arxiv.org/abs/2611.18372). arXiv:2611.18372.
