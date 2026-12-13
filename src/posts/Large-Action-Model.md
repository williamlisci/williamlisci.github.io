---
title: Large Action Model
created_at: '2026-12-13'
updated_at: '2026-12-13'
---
## Tóm tắt

Large Action Model (LAM) là thuật ngữ chỉ các mô hình AI được thiết kế để chuyển yêu cầu của người dùng thành hành động có cấu trúc, có thể thực thi trong môi trường số. Thay vì chỉ sinh câu trả lời bằng ngôn ngữ tự nhiên, các mô hình này lựa chọn công cụ, tạo tham số cho lời gọi hàm (function calling), tương tác với API hoặc điều khiển giao diện phần mềm (GUI).

Nếu mô hình ngôn ngữ lớn (LLM) tập trung vào xử lý và sinh ngôn ngữ, LAM nhấn mạnh năng lực chuyển thông tin thành hành động. Hai khái niệm không đối lập: nhiều LAM được xây dựng từ nền tảng LLM, sau đó được huấn luyện hoặc tối ưu hóa cho tác vụ sử dụng công cụ và thực thi hành động.

Cần phân biệt rõ: LAM là khái niệm về năng lực mô hình, còn AI agent là hệ thống tổ chức và thực hiện hành động hướng đến mục tiêu. Khả năng dự đoán hành động của mô hình chưa đồng nghĩa với khả năng tự vận hành quy trình hoàn chỉnh; điều đó còn phụ thuộc vào bộ điều phối, công cụ, quyền truy cập, bộ nhớ và cơ chế kiểm soát thực thi.

Sự phát triển của LAM phản ánh bước chuyển từ hệ thống chủ yếu tạo thông tin sang hệ thống có khả năng tác động trực tiếp lên môi trường số.

## 1. LAM là gì?

LAM là viết tắt của Large Action Model (Mô hình hành động quy mô lớn). Thuật ngữ này mô tả các mô hình AI có khả năng diễn giải yêu cầu và dự đoán, lựa chọn hoặc tạo ra hành động phù hợp nhằm hoàn thành nhiệm vụ.

Các hành động điển hình bao gồm:

- Gọi API của dịch vụ bên ngoài;
- Tạo lời gọi hàm (function calling) với tham số có cấu trúc;
- Nhấp chuột, nhấn phím, cuộn trang;
- Điền biểu mẫu và điều hướng giao diện;
- Truy xuất, cập nhật hoặc chuyển dữ liệu giữa các hệ thống;
- Thực hiện các bước trong quy trình nghiệp vụ.

Ví dụ: Khi người dùng yêu cầu cập nhật thông tin khách hàng trong CRM, hệ thống có khả năng hành động có thể xác định khách hàng, truy xuất hồ sơ, kiểm tra trường cần thay đổi, tạo lời gọi API hoặc thao tác trên giao diện, kiểm tra kết quả và thông báo trạng thái.

Tóm tắt vai trò:

- **LLM**: Hiểu và tạo thông tin.
- **LAM**: Lựa chọn và tạo hành động.
- **AI agent**: Kết hợp các năng lực trên để hoàn thành mục tiêu trong một hệ thống hoàn chỉnh.

### 1.1. Lưu ý về thuật ngữ

LAM hiện chưa có định nghĩa kỹ thuật thống nhất hay ranh giới kiến trúc chuẩn hóa trong cộng đồng nghiên cứu.

Trong thực tiễn, thuật ngữ được dùng theo hai hướng:

- **Nghĩa rộng**: Mô hình AI có khả năng chuyển yêu cầu thành hành động, bao gồm sử dụng công cụ, gọi hàm và tương tác với phần mềm.
- **Nghĩa hẹp**: Mô hình được huấn luyện hoặc tối ưu hóa chuyên biệt để dự đoán hành động, lựa chọn công cụ hoặc tạo chuỗi thao tác có cấu trúc.

Salesforce phát triển dòng mô hình xLAM, tập trung vào function calling, reasoning và planning. Thuật ngữ cũng từng được Rabbit giới thiệu năm 2024 gắn với thiết bị R1.

Khi nghiên cứu LAM, cần phân biệt tên gọi thương mại, năng lực thực tế của mô hình và kiến trúc hệ thống triển khai.

## 2. LAM hoạt động như thế nào?

LAM thường không hoạt động độc lập mà được tích hợp vào kiến trúc AI agent. Kiến trúc này kết hợp mô hình suy luận, bộ điều phối, công cụ thực thi và cơ chế quan sát trạng thái môi trường.

### 2.1. Nền tảng mô hình

Nhiều LAM được phát triển từ mô hình ngôn ngữ lớn hoặc mô hình đa phương thức sẵn có. Quá trình phát triển thường gồm:

- Huấn luyện bổ sung trên dữ liệu hướng dẫn thực hiện hành động;
- Fine-tuning trên dữ liệu function calling và lựa chọn công cụ;
- Học từ quỹ đạo tác vụ (task trajectories) gồm trạng thái – hành động – kết quả;
- Tối ưu hóa lập kế hoạch, dự đoán hành động và xử lý phản hồi.

Đầu vào có thể là văn bản, ảnh chụp màn hình, cấu trúc giao diện hoặc trạng thái hệ thống. Đầu ra thường là hành động có cấu trúc (tên công cụ + tham số), không phải đoạn văn bản thông thường.

### 2.2. Vòng lặp quan sát – suy luận – hành động

Hệ thống AI agent sử dụng mô hình hành động vận hành theo chu trình phản hồi:

1. **Quan sát**: Thu thập trạng thái hiện tại của môi trường.
2. **Diễn giải**: Xác định mục tiêu, ngữ cảnh và điều kiện liên quan.
3. **Lập kế hoạch**: Chia nhiệm vụ thành các bước và xác định thứ tự.
4. **Lựa chọn hành động**: Chọn công cụ hoặc thao tác, tạo tham số.
5. **Thực thi**: Gửi yêu cầu API, gọi hàm hoặc điều khiển giao diện.
6. **Xác minh**: Kiểm tra trạng thái mới sau thực thi.
7. **Điều chỉnh**: Thay đổi kế hoạch nếu gặp lỗi hoặc có thông tin mới.

Hệ thống không nên mặc định hành động thành công chỉ vì lời gọi công cụ không trả lỗi. Cần kiểm tra trạng thái thực tế sau khi thực thi.

### 2.3. Hai phương thức tương tác chính

#### a. Tương tác qua API và function calling

Mô hình lựa chọn công cụ, tạo tham số và yêu cầu hệ thống thực thi qua giao diện lập trình.

**Ưu điểm**: Cấu trúc đầu vào/đầu ra rõ ràng; tốc độ cao; ít phụ thuộc bố cục giao diện; dễ kiểm tra, phân quyền và ghi nhật ký. Phù hợp hệ thống doanh nghiệp có API ổn định.

#### b. Tương tác qua GUI

Mô hình sử dụng thông tin thị giác hoặc cấu trúc giao diện để xác định vị trí và thực hiện thao tác (nhấp chuột, nhập liệu, cuộn trang, chuyển cửa sổ).

**Ưu điểm**: Tương tác được với phần mềm không có API phù hợp; tận dụng giao diện sẵn có; phối hợp nhiều ứng dụng.

**Hạn chế**: Nhạy cảm với thay đổi bố cục; khó xác định phần tử trên giao diện phức tạp; dễ lỗi do độ trễ hoặc trạng thái tải trang.

Nguyên tắc ưu tiên: Sử dụng API khi có giao diện tích hợp ổn định; GUI là phương thức bổ sung khi API không khả dụng.

## 3. Phân biệt LAM, LLM và AI Agent

Ba khái niệm liên hệ chặt chẽ nhưng không đồng nghĩa.

| Tiêu chí              | LLM                          | LAM                                      | AI Agent                                      |
|-----------------------|------------------------------|------------------------------------------|-----------------------------------------------|
| Bản chất              | Mô hình ngôn ngữ             | Mô hình tập trung năng lực hành động     | Hệ thống thực hiện nhiệm vụ hướng mục tiêu    |
| Năng lực trọng tâm    | Hiểu và sinh ngôn ngữ        | Dự đoán, lựa chọn hoặc tạo hành động     | Lập kế hoạch, điều phối và thực thi           |
| Đầu ra điển hình      | Văn bản, mã nguồn            | Hành động hoặc lời gọi công cụ có cấu trúc | Kết quả của quy trình nhiều bước            |
| Tương tác             | Chủ yếu qua ngôn ngữ         | Công cụ, API hoặc giao diện              | Môi trường số (hoặc vật lý)                   |
| Cơ chế vận hành       | Suy luận và sinh nội dung    | Dự đoán hành động theo đầu vào           | Vòng lặp quan sát – quyết định – hành động – phản hồi |

Bảng trên mô tả khác biệt về vai trò chức năng, không phải ba nhóm công nghệ tách biệt hoàn toàn.

Một LLM có thể được trang bị khả năng gọi công cụ và trở thành thành phần cốt lõi của AI agent mà không nhất thiết được gọi là LAM. Ngược lại, một LAM có thể chỉ đảm nhận việc lựa chọn hành động, trong khi bộ điều phối bên ngoài quản lý trạng thái, quyền truy cập và thực thi.

### 3.1. Phân biệt Action Model và GUI Agent

Không nên đồng nhất LAM với mô hình điều khiển giao diện máy tính.

- **Action Model**: Mô hình dự đoán hoặc lựa chọn hành động dựa trên trạng thái và mục tiêu.
- **GUI Agent**: Hệ thống AI tương tác với giao diện đồ họa bằng cách quan sát màn hình và thực hiện thao tác.
- **Computer-Using Agent (CUA)**: Tác nhân AI sử dụng máy tính qua giao diện đồ họa, bàn phím và chuột.
- **Tool-Using Agent**: Tác nhân AI sử dụng API, function calling hoặc công cụ bên ngoài.

GUI agent có thể dùng LLM đa phương thức hoặc mô hình hành động làm lõi xử lý. Không phải mọi LAM đều là GUI agent, và không phải mọi AI agent đều cần một LAM chuyên biệt.

## 4. LAM khác gì tự động hóa truyền thống (RPA)?

Robotic Process Automation (RPA) tự động hóa quy trình bằng quy tắc và kịch bản xác định trước để thực hiện thao tác lặp lại.

Ví dụ quy trình RPA: Mở ứng dụng kế toán → truy cập trang dữ liệu → sao chép thông tin → điền vào hệ thống khác → lưu và chuyển bản ghi tiếp theo. Nếu giao diện hoặc cấu trúc dữ liệu thay đổi, kịch bản thường cần chỉnh sửa.

LAM và AI agent mở rộng cách tiếp cận này bằng khả năng diễn giải yêu cầu, lựa chọn công cụ và thích ứng với một số thay đổi trong quá trình thực hiện.

| Tiêu chí               | RPA truyền thống                  | LAM và AI Agent                              |
|------------------------|-----------------------------------|----------------------------------------------|
| Cơ chế chính           | Quy tắc và kịch bản cố định       | Mô hình suy luận và lựa chọn hành động       |
| Đầu vào                | Dữ liệu và quy trình có cấu trúc  | Ngôn ngữ tự nhiên, dữ liệu và trạng thái môi trường |
| Xử lý ngoại lệ         | Thường cần quy tắc bổ sung        | Có thể diễn giải tình huống và điều chỉnh kế hoạch |
| Thay đổi quy trình     | Thường cần sửa kịch bản           | Có thể thích ứng trong phạm vi năng lực mô hình |
| Tính xác định          | Cao khi điều kiện ổn định         | Có thể biến thiên giữa các lần thực thi      |
| Kiểm soát              | Dựa trên quy tắc và luồng xử lý   | Cần kết hợp phân quyền, xác minh và giám sát |

RPA vẫn ưu thế trong quy trình ổn định, có cấu trúc rõ và yêu cầu kết quả xác định cao. AI agent phù hợp hơn với nhiệm vụ có đầu vào đa dạng, cần diễn giải ngữ cảnh hoặc phối hợp nhiều công cụ.

**Hướng triển khai thực tế — Hybrid Automation**:

- LLM/LAM hiểu yêu cầu và xử lý tình huống không chuẩn hóa;
- API truy xuất và cập nhật dữ liệu;
- RPA thực hiện thao tác lặp lại có quy tắc rõ;
- Con người xác nhận quyết định quan trọng.

Cách tiếp cận này tận dụng ưu điểm của từng công nghệ thay vì thay thế toàn bộ hệ thống hiện có.

## 5. Ứng dụng của LAM

LAM phù hợp các quy trình số cần kết hợp hiểu ngữ cảnh, lựa chọn công cụ và thực hiện nhiều thao tác liên tiếp.

### 5.1. Chăm sóc khách hàng
- Tra cứu thông tin khách hàng;
- Kiểm tra trạng thái đơn hàng;
- Chuẩn bị yêu cầu hoàn trả;
- Cập nhật hồ sơ;
- Chuyển trường hợp phức tạp cho nhân viên.

### 5.2. Hành chính và vận hành
- Điền biểu mẫu;
- Tạo và cập nhật lịch;
- Tổng hợp dữ liệu từ nhiều hệ thống;
- Phân loại và chuyển tiếp tài liệu;
- Hỗ trợ quy trình nội bộ.

### 5.3. Bán hàng và tiếp thị
- Cập nhật CRM;
- Phân loại khách hàng tiềm năng;
- Chuẩn bị nội dung trao đổi;
- Tổng hợp dữ liệu chiến dịch;
- Tạo bản nháp báo cáo.

### 5.4. Phát triển phần mềm
- Truy xuất thông tin từ hệ thống quản lý dự án;
- Tạo hoặc cập nhật issue;
- Hỗ trợ thao tác trên môi trường phát triển;
- Chạy quy trình kiểm thử được cấp quyền;
- Tổng hợp kết quả từ công cụ phát triển.

### 5.5. AI Agent trong doanh nghiệp
Một AI agent có thể phối hợp nhiều công cụ để hoàn thành nhiệm vụ đầu-cuối. Ví dụ yêu cầu chuẩn bị báo cáo doanh thu: truy xuất dữ liệu → kiểm tra tính đầy đủ → tổng hợp chỉ số → tạo báo cáo → lưu tài liệu → thông báo người phụ trách.

Giá trị nằm ở khả năng phối hợp nhiều hành động thành quy trình có kết quả kiểm chứng được, không phải ở một hành động đơn lẻ.

## 6. Hạn chế và rủi ro

Khả năng thực thi hành động khiến phạm vi tác động của LAM và AI agent lớn hơn chatbot thông thường. Sai sót trong câu trả lời có thể gây hiểu nhầm; sai sót trong hành động có thể trực tiếp thay đổi dữ liệu hoặc trạng thái hệ thống.

### 6.1. Độ tin cậy của hành động

Mô hình có thể chọn sai công cụ, tạo tham số không hợp lệ, diễn giải sai yêu cầu, thực hiện sai thứ tự bước, hoặc đánh giá nhầm nhiệm vụ đã hoàn thành.

Cần phân biệt ba trạng thái:

- **Action generation**: Mô hình tạo ra hành động;
- **Action execution**: Hệ thống thực thi hành động;
- **Outcome verification**: Hệ thống xác minh kết quả thực tế.

Ba giai đoạn không đồng nghĩa. Tạo hành động hợp lệ không bảo đảm hành động đã được thực thi thành công.

### 6.2. Bảo mật và quyền kiểm soát

AI agent có quyền truy cập email, cơ sở dữ liệu hoặc hệ thống doanh nghiệp có thể gây rủi ro nếu lựa chọn hành động sai hoặc bị tác động bởi dữ liệu đầu vào không đáng tin cậy (prompt injection).

Rủi ro chính:

- Truy cập vượt quyền hạn;
- Tiết lộ dữ liệu nhạy cảm;
- Thực thi yêu cầu độc hại nhúng trong nội dung bên ngoài;
- Thực hiện hành động không được người dùng cho phép;
- Tạo thay đổi khó hoàn tác.

Biện pháp kiểm soát cần thiết:

- Nguyên tắc đặc quyền tối thiểu (Principle of Least Privilege);
- Phân quyền riêng cho từng công cụ và loại hành động;
- Yêu cầu xác nhận của con người trước hành động quan trọng;
- Kiểm tra tham số trước khi thực thi;
- Ghi nhật ký đầy đủ phục vụ kiểm toán;
- Giới hạn phạm vi hành động và cơ chế hoàn tác;
- Tách biệt môi trường thử nghiệm và vận hành thực tế.

### 6.3. Độ trễ và chi phí

Tác vụ nhiều bước có thể yêu cầu nhiều lần suy luận, gọi công cụ, chờ phản hồi và xác minh. Chi phí phụ thuộc vào số lượt suy luận, số lần gọi API, số lần quan sát giao diện, độ dài ngữ cảnh, số lần thử lại và chi phí dịch vụ bên ngoài.

Tác vụ GUI thường có độ trễ cao hơn lời gọi API trực tiếp.

### 6.4. Phụ thuộc môi trường

Khả năng thực thi phụ thuộc vào môi trường tương tác. Các yếu tố làm giảm độ chính xác: giao diện thay đổi, API thay đổi cấu trúc hoặc ngừng hoạt động, quyền truy cập bị thu hồi, dữ liệu đầu vào không đầy đủ, lỗi mạng, trạng thái ứng dụng không đồng bộ.

Hệ thống đáng tin cậy cần nhận diện trạng thái bất thường, dừng khi không đủ điều kiện và chuyển giao nhiệm vụ cho con người khi cần.

### 6.5. Khó đánh giá hiệu suất bằng một chỉ số duy nhất

Đánh giá LAM cần nhiều phương diện:

| Chỉ số                  | Ý nghĩa                              |
|-------------------------|--------------------------------------|
| Task Success Rate       | Tỷ lệ hoàn thành nhiệm vụ            |
| Action Accuracy         | Độ chính xác của hành động           |
| Argument Accuracy       | Độ chính xác của tham số             |
| Recovery Rate           | Khả năng phục hồi sau lỗi            |
| Execution Latency       | Độ trễ thực thi                      |
| Cost per Task           | Chi phí trung bình mỗi nhiệm vụ      |
| Safety Violation Rate   | Tỷ lệ vi phạm ràng buộc an toàn      |

Mô hình có độ chính xác hành động cao nhưng chi phí quá lớn hoặc không phục hồi được khi gặp lỗi chưa chắc phù hợp triển khai thực tế.

## 7. Khi nào nên sử dụng LAM?

LAM và hệ thống AI agent phù hợp khi nhiệm vụ có các đặc điểm:

- Đầu vào đa dạng, khó mô tả hoàn toàn bằng quy tắc cố định;
- Cần phối hợp nhiều công cụ hoặc hệ thống;
- Nhiều bước xử lý và cần duy trì ngữ cảnh;
- Cần khả năng điều chỉnh kế hoạch khi xuất hiện tình huống mới;
- Có thể xác định rõ quyền hạn, điều kiện thực thi và kết quả mong đợi.

Không nhất thiết dùng LAM khi:

- Tác vụ chỉ cần một lời gọi API cố định;
- Quy trình có cấu trúc ổn định và RPA đã đáp ứng tốt;
- Yêu cầu độ trễ cực thấp và tính xác định cao;
- Sai sót có thể gây hậu quả nghiêm trọng nhưng thiếu cơ chế xác nhận và kiểm soát;
- Chi phí vận hành lớn hơn giá trị tự động hóa mang lại.

### 7.1. Nguyên tắc lựa chọn công nghệ

| Đặc điểm nhiệm vụ                          | Giải pháp nên cân nhắc                          |
|--------------------------------------------|-------------------------------------------------|
| Quy tắc cố định, ít ngoại lệ               | RPA hoặc workflow                               |
| Dữ liệu có cấu trúc, cần truy xuất/cập nhật | API và function calling                         |
| Yêu cầu diễn giải ngôn ngữ, tạo nội dung   | LLM                                             |
| Cần lựa chọn công cụ và tạo hành động      | LAM hoặc LLM có khả năng sử dụng công cụ        |
| Nhiều bước, cần quan sát và điều chỉnh     | AI Agent                                        |
| Nhiều ứng dụng, nhiều phương thức tương tác | AI Agent kết hợp API, GUI và RPA                |

Các lựa chọn không loại trừ lẫn nhau. Kiến trúc hiệu quả có thể kết hợp tất cả tùy theo từng công đoạn.

## 8. Những luận điểm chiến lược: Từ mô hình tạo nội dung đến hạ tầng thực thi

Sự phát triển của LAM không chỉ là bổ sung khả năng nhấp chuột hoặc gọi API. Ý nghĩa lớn hơn nằm ở sự thay đổi vị trí của AI trong cấu trúc vận hành hệ thống thông tin.

### 8.1. Giá trị AI chuyển từ đầu ra thông tin sang kết quả công việc

Trong mô hình chatbot truyền thống, giá trị được đánh giá qua chất lượng câu trả lời (chính xác, đầy đủ, diễn đạt). Với AI agent có khả năng hành động, tiêu chí mở rộng sang kết quả thực tế:

- Nhiệm vụ có được hoàn thành không?
- Dữ liệu có được cập nhật chính xác không?
- Quy trình có tuân thủ quyền hạn không?
- Kết quả có thể kiểm chứng không?
- Chi phí thực hiện có thấp hơn phương án hiện tại không?

Một hệ thống không cần tạo câu trả lời dài nếu nó hoàn thành nhiệm vụ với ít thao tác, chi phí thấp và kết quả đáng tin cậy.

### 8.2. Năng lực sử dụng công cụ có thể quan trọng hơn việc mở rộng quy mô mô hình

Mô hình tham số lớn không mặc nhiên thực hiện tác vụ tốt hơn mô hình nhỏ được tối ưu hóa cho lựa chọn công cụ và tạo hành động. Trong môi trường thực tế, hiệu suất còn phụ thuộc vào chất lượng dữ liệu huấn luyện, khả năng tuân thủ định dạng đầu ra, độ chính xác lời gọi công cụ, khả năng hiểu trạng thái môi trường, xử lý ngoại lệ và hiệu quả của bộ điều phối.

Điều này mở ra hướng phát triển mô hình chuyên biệt, kích thước nhỏ hơn nhưng tối ưu cho nhóm tác vụ cụ thể (như dòng xLAM của Salesforce).

### 8.3. Lợi thế cạnh tranh chuyển dần sang hệ thống tích hợp

Khi nhiều tổ chức tiếp cận được các mô hình nền tảng tương tự, bản thân mô hình có thể không còn là yếu tố tạo lợi thế cạnh tranh duy nhất. Những yếu tố có giá trị dài hạn hơn gồm:

- Khả năng tích hợp với hệ thống nội bộ;
- Chất lượng dữ liệu nghiệp vụ;
- Bộ công cụ và API chuyên biệt;
- Quy trình kiểm soát quyền truy cập;
- Dữ liệu phản hồi từ quá trình thực thi;
- Khả năng đánh giá và cải thiện hiệu suất liên tục.

Lợi thế nằm ở khả năng xây dựng hệ thống khiến mô hình thực hiện công việc chính xác và hiệu quả, không chỉ ở việc sở hữu mô hình thông minh.

### 8.4. Quyền kiểm soát hành động trở thành lớp hạ tầng quan trọng

Khi AI có khả năng thay đổi dữ liệu, gửi thông tin hoặc kích hoạt quy trình nghiệp vụ, quyền kiểm soát không thể chỉ dựa vào nội dung yêu cầu bằng ngôn ngữ tự nhiên.

Kiến trúc triển khai an toàn cần lớp kiểm soát độc lập với mô hình, bao gồm xác thực danh tính, phân quyền hành động, kiểm tra tham số, giới hạn phạm vi thực thi, xác nhận hành động rủi ro, ghi nhật ký và kiểm toán.

Nguyên tắc kiến trúc then chốt: Không trao toàn bộ quyền thực thi cho mô hình chỉ vì mô hình có khả năng suy luận tốt. Mô hình chịu trách nhiệm đề xuất hành động; hệ thống kiểm soát chịu trách nhiệm quyết định hành động đó có được phép thực hiện hay không.

### 8.5. Tự động hóa tương lai có xu hướng chuyển sang kiến trúc lai

Không phải mọi nhiệm vụ đều cần AI agent tự chủ hoàn toàn. Kiến trúc hợp lý có thể phân chia:

- LLM xử lý yêu cầu và ngôn ngữ tự nhiên;
- LAM đảm nhiệm lựa chọn hoặc tạo hành động;
- Bộ điều phối quản lý trạng thái và trình tự tác vụ;
- API và RPA thực thi thao tác phù hợp;
- Cơ sở dữ liệu lưu trữ trạng thái và kết quả;
- Con người giám sát, phê duyệt và xử lý ngoại lệ.

Kiến trúc này kết hợp tính linh hoạt của AI với tính xác định của phần mềm truyền thống — hướng triển khai thực tế hơn so với việc cố gắng xây dựng một mô hình duy nhất xử lý mọi nhiệm vụ.

### 8.6. Từ “trả lời đúng” sang “thực thi đúng trong phạm vi quyền hạn”

Bước tiến quan trọng không chỉ là AI thực hiện được nhiều thao tác hơn, mà là AI thực hiện đúng hành động, trong đúng phạm vi quyền hạn, với kết quả có thể xác minh. Điều này đòi hỏi tổ chức xây dựng đồng thời ba lớp năng lực: năng lực mô hình, năng lực tích hợp hệ thống, và năng lực quản trị rủi ro hành động.

## 9. Kết luận

Large Action Model (LAM) đại diện cho hướng phát triển AI tập trung vào năng lực chuyển yêu cầu thành hành động có thể thực thi. Thay vì dừng lại ở việc cung cấp thông tin, các mô hình này mở rộng khả năng của AI sang lựa chọn công cụ, gọi hàm, tương tác với phần mềm và hỗ trợ hoàn thành quy trình nhiều bước.

Cần phân biệt rõ LAM với AI agent. LAM tập trung vào năng lực mô hình hóa hành động; AI agent là hệ thống rộng hơn, kết hợp mô hình, bộ điều phối, công cụ, bộ nhớ và cơ chế phản hồi để thực hiện mục tiêu.

Về mặt chiến lược, giá trị của AI đang mở rộng từ khả năng tạo nội dung sang khả năng tạo ra kết quả công việc có thể kiểm chứng. Điều này đặt ra yêu cầu mới về kiến trúc phần mềm, dữ liệu, bảo mật, phân quyền và đánh giá hiệu suất.

Bước tiến quan trọng không đơn thuần là AI có thể thực hiện nhiều thao tác hơn, mà là AI có thể thực hiện đúng hành động, trong đúng phạm vi quyền hạn, với kết quả có thể xác minh.

## Tài liệu tham khảo

1. Salesforce. *What Are Large Action Models (LAMs)?*  
   https://www.salesforce.com/agentforce/large-action-models/

2. Salesforce AI Research. *Actions Speak Louder Than Words: Introducing xLAM, Salesforce’s Family of Large Action Models* (2024).  
   https://www.salesforce.com/blog/xlam-large-action-models/

3. Salesforce AI Research. *xLAM Enters Its Next Era: The Evolution of Large Action Models* (2025).  
   https://www.salesforce.com/blog/xlam-large-action-models-v2/

4. Zhang et al. *xLAM: A Family of Large Action Models to Empower AI Agent Systems*. arXiv:2409.03215 (2024).  
   https://arxiv.org/abs/2409.03215

5. Plaat et al. *Agentic Large Language Models: A Survey*. Journal of Artificial Intelligence Research (2025).  
   https://arxiv.org/abs/2503.23037

6. Nguyen et al. *GUI Agents: A Survey*. Findings of ACL 2025.  
   https://aclanthology.org/2025.findings-acl.1158/

7. Chowa et al. *From Language to Action: A Review of Large Language Models as Autonomous Agents and Tool Users*. Artificial Intelligence Review (2026).  
   https://doi.org/10.1007/s10462-025-11471-9

8. Wang et al. *A Survey on Large Language Model Based Autonomous Agents*. Frontiers of Computer Science (2024).  
   https://doi.org/10.1007/s11704-024-40231-1
