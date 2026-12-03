---
title: Chu Ky Ban Ra
created_at: '2026-11-29'
updated_at: '2026-12-03'
---
# Chu kỳ bán rã

## 1. Chu kỳ bán rã là gì?

**Chu kỳ bán rã** (Half-life, ký hiệu $T_{1/2}$) là khoảng thời gian cần thiết để số hạt nhân phóng xạ chưa phân rã trong một mẫu giảm xuống còn một nửa so với số lượng ban đầu.

Đây là một đại lượng vật lý đặc trưng cho từng đồng vị phóng xạ, phản ánh tốc độ phân rã tự nhiên của hạt nhân nguyên tử.

Ví dụ, giả sử ban đầu có một mẫu chứa 1.000.000 hạt nhân phóng xạ và có chu kỳ bán rã là 10 năm:

- Ban đầu: 1.000.000 hạt nhân.
- Sau 10 năm: trung bình còn 500.000 hạt nhân.
- Sau 20 năm: trung bình còn 250.000 hạt nhân.
- Sau 30 năm: trung bình còn 125.000 hạt nhân.

Điều quan trọng cần hiểu là chu kỳ bán rã không có nghĩa mỗi hạt nhân đều tồn tại đúng bằng khoảng thời gian đó rồi mới phân rã.

Sự phân rã phóng xạ là một quá trình ngẫu nhiên ở cấp độ từng hạt nhân. Không thể xác định chính xác thời điểm một hạt nhân riêng lẻ sẽ phân rã, nhưng có thể dự đoán rất chính xác quy luật thống kê của một tập hợp khổng lồ các hạt nhân.

### Chu kỳ bán rã có phụ thuộc vào môi trường không?

Trong điều kiện thông thường, chu kỳ bán rã gần như không phụ thuộc vào nhiệt độ, áp suất, trạng thái vật lý hay các phản ứng hóa học thông thường.

Nguyên nhân là sự phân rã phóng xạ chủ yếu bắt nguồn từ cấu trúc và tính chất của hạt nhân nguyên tử, trong khi các yếu tố môi trường thông thường chủ yếu tác động đến lớp electron và liên kết hóa học.

Tuy nhiên, đây không phải quy luật tuyệt đối trong mọi hoàn cảnh. Một số quá trình như phân rã bắt electron (Electron Capture) có thể chịu ảnh hưởng của mật độ electron tại vùng hạt nhân. Trong những điều kiện đặc biệt, chẳng hạn nguyên tử bị ion hóa hoàn toàn, sự khác biệt có thể đáng kể hơn.

Nhìn chung, đối với các ứng dụng vật lý và kỹ thuật thông thường, chu kỳ bán rã được xem là một hằng số đặc trưng của đồng vị.

## 2. Quy luật phân rã phóng xạ theo thời gian

Quá trình phân rã phóng xạ tuân theo quy luật hàm số mũ giảm dần.

Giả sử ban đầu có 100% số hạt nhân phóng xạ:

- Sau 1 chu kỳ bán rã: còn 50%.
- Sau 2 chu kỳ: còn 25%.
- Sau 3 chu kỳ: còn 12,5%.
- Sau 4 chu kỳ: còn 6,25%.
- Sau 5 chu kỳ: còn 3,125%.

Sau mỗi chu kỳ bán rã, số hạt nhân còn lại tiếp tục giảm một nửa.

Điểm quan trọng là lượng chất phóng xạ không giảm theo một lượng cố định sau mỗi chu kỳ, mà giảm theo một tỷ lệ cố định.

Ví dụ, nếu sau chu kỳ thứ nhất có 500.000 hạt nhân phân rã thì sau chu kỳ thứ hai chỉ có thêm 250.000 hạt nhân phân rã. Tỷ lệ phân rã vẫn là 50% số hạt nhân còn lại.

### Công thức toán học

Số hạt nhân phóng xạ còn lại tại thời điểm $t$:

$$
N(t)=N_0\cdot 2^{-t/T_{1/2}}
$$

Công thức tương đương:

$$
N(t)=N_0e^{-\lambda t}
$$

Trong đó:

- $N_0$: Số hạt nhân phóng xạ ban đầu.
- $N(t)$: Số hạt nhân chưa phân rã tại thời điểm $t$.
- $T_{1/2}$: Chu kỳ bán rã.
- $t$: Thời gian đã trôi qua.
- $\lambda$: Hằng số phân rã phóng xạ.

Mối liên hệ giữa hằng số phân rã và chu kỳ bán rã:

$$
\lambda=\frac{\ln 2}{T_{1/2}}
$$

Với:

$$
\ln 2\approx0,693147
$$

Như vậy, nếu biết chu kỳ bán rã của một đồng vị, chúng ta có thể tính được số hạt nhân còn lại tại bất kỳ thời điểm nào.

Về mặt toán học, hàm số mũ không bao giờ bằng 0 tại một thời điểm hữu hạn. Điều này có nghĩa mô hình lý tưởng không dự đoán toàn bộ hạt nhân biến mất hoàn toàn sau một số chu kỳ hữu hạn. Trong thực tế, số hạt nhân còn lại có thể trở nên rất nhỏ.

## 3. Chu kỳ bán rã và thời gian sống trung bình

Ngoài chu kỳ bán rã, vật lý hạt nhân còn sử dụng một đại lượng quan trọng khác là **thời gian sống trung bình** (Mean Lifetime), ký hiệu $\tau$.

Đây là thời gian tồn tại trung bình của một hạt nhân phóng xạ trước khi nó phân rã, xét trên một tập hợp lớn các hạt nhân.

Công thức:

$$
\tau=\frac{1}{\lambda}
$$

Kết hợp với công thức chu kỳ bán rã:

$$
\tau=\frac{T_{1/2}}{\ln 2}
$$

Hay:

$$
\tau\approx1,443T_{1/2}
$$

Điều này cho thấy thời gian sống trung bình lớn hơn chu kỳ bán rã khoảng 1,44 lần.

Hai đại lượng này có ý nghĩa khác nhau:

- Chu kỳ bán rã: Thời gian để số hạt nhân chưa phân rã giảm một nửa.
- Thời gian sống trung bình: Thời gian tồn tại trung bình của một hạt nhân.
- Hằng số phân rã: Đặc trưng cho xác suất phân rã trên một đơn vị thời gian theo mô hình thống kê.

Cần lưu ý rằng $\lambda$ không phải xác suất phân rã tích lũy trong một khoảng thời gian bất kỳ. Với một khoảng thời gian rất ngắn $\Delta t$, xác suất một hạt nhân phân rã xấp xỉ $\lambda\Delta t$.

## 4. Một số đồng vị phóng xạ có chu kỳ bán rã đặc biệt

Các đồng vị phóng xạ có chu kỳ bán rã rất khác nhau, từ những phần cực nhỏ của giây cho đến hàng tỷ năm.

**Plutoni-239 (Pu-239): Khoảng 24.110 năm**

Pu-239 là đồng vị có chu kỳ bán rã dài, phân rã chủ yếu bằng phát xạ alpha thành Uranium-235. Sau 24.110 năm, một mẫu Pu-239 lý tưởng còn lại một nửa số hạt nhân ban đầu.

**Plutoni-238 (Pu-238): Khoảng 87,7 năm**

Pu-238 phân rã alpha và giải phóng nhiệt. Đồng vị này được sử dụng trong máy phát điện nhiệt điện đồng vị phóng xạ (RTG), cung cấp điện cho các tàu thăm dò không gian hoạt động trong thời gian dài.

**Iốt-131 (I-131): Khoảng 8,02 ngày**

I-131 được sử dụng trong y học hạt nhân, đặc biệt trong điều trị một số bệnh lý tuyến giáp. Đồng vị này phát ra tia beta có tác dụng điều trị và tia gamma có thể được phát hiện từ bên ngoài cơ thể.

**Technetium-99m (Tc-99m): Khoảng 6,02 giờ**

Tc-99m là một trong những đồng vị quan trọng nhất trong chẩn đoán hình ảnh y học hạt nhân. Nó phát ra tia gamma có năng lượng khoảng 140,5 keV, thuận lợi cho việc ghi hình bằng gamma camera.

Cần phân biệt chu kỳ bán rã vật lý với thời gian chất phóng xạ tồn tại trong cơ thể. Chẳng hạn, I-131 còn có thể được đào thải thông qua các quá trình sinh học.

Do đó, khi đánh giá sự suy giảm hoạt độ phóng xạ trong cơ thể, y học sử dụng thêm khái niệm **chu kỳ bán rã hiệu dụng**:

$$
\frac{1}{T_{\text{hiệu dụng}}}
=
\frac{1}{T_{\text{vật lý}}}
+
\frac{1}{T_{\text{sinh học}}}
$$

Đại lượng này kết hợp cả sự phân rã hạt nhân và quá trình đào thải sinh học.

## 5. Làm thế nào xác định chu kỳ bán rã hàng chục nghìn năm mà không cần chờ đợi?

Đây là một trong những ứng dụng thú vị của toán học và phương pháp đo lường trong vật lý hạt nhân.

Giả sử các nhà khoa học muốn xác định chu kỳ bán rã của Pu-239, khoảng 24.110 năm.

Họ không cần phải chờ 24.110 năm để quan sát một nửa mẫu vật phân rã. Thay vào đó, họ có thể đo tốc độ phân rã hiện tại và xác định tổng số hạt nhân có trong mẫu.

Hai đại lượng này cho phép suy ngược ra chu kỳ bán rã.

### 5.1. Số lượng nguyên tử trong một mẫu vật rất lớn

Theo định luật Avogadro, một mol chất chứa khoảng:

$$
N_A=6,02214076\times10^{23}
$$

hạt.

Khối lượng mol của Pu-239 xấp xỉ 239 g/mol.

Do đó, số hạt nhân trong 1 gam Pu-239 tinh khiết được tính bằng:

$$
N=\frac{m}{M}\cdot N_A
$$

Với:

- $m=1$ gam.
- $M\approx239$ g/mol.
- $N_A\approx6,022\times10^{23}$.

Thay số:

$$
N=\frac{1}{239}\times6,022\times10^{23}
$$

$$
N\approx2,52\times10^{21}
$$

Như vậy, chỉ 1 gam Pu-239 đã chứa khoảng 2,52 tỷ tỷ hạt nhân.

Đây chính là yếu tố quan trọng giúp các nhà khoa học nghiên cứu những đồng vị có chu kỳ bán rã rất dài.

Mặc dù xác suất phân rã của từng hạt nhân trong một giây cực nhỏ, nhưng khi có một lượng hạt nhân khổng lồ, tổng số sự kiện phân rã trong mỗi giây vẫn có thể đo được.

### 5.2. Đo độ phóng xạ

Để xác định tốc độ phân rã, vật lý hạt nhân sử dụng đại lượng **độ phóng xạ** (Activity), ký hiệu $A$.

Độ phóng xạ biểu thị số sự kiện phân rã hạt nhân xảy ra trung bình trong một đơn vị thời gian.

Công thức:

$$
A=\lambda N
$$

Trong đó:

- $A$: Độ phóng xạ.
- $\lambda$: Hằng số phân rã.
- $N$: Số hạt nhân phóng xạ chưa phân rã tại thời điểm đo.

Một gam Pu-239 tinh khiết có độ phóng xạ xấp xỉ:

$$
A\approx2,3\times10^9\text{ Bq}
$$

Điều này có nghĩa mẫu vật xảy ra trung bình khoảng 2,3 tỷ sự kiện phân rã mỗi giây.

Để xác định độ phóng xạ, các nhà khoa học sử dụng những hệ thống phát hiện bức xạ đã được hiệu chuẩn, chẳng hạn đầu dò nhấp nháy hoặc hệ thống phổ kế thích hợp.

Cần phân biệt ba đại lượng:

- Số phân rã: Số sự kiện biến đổi hạt nhân thực tế.
- Số hạt bức xạ phát ra: Có thể khác số phân rã tùy theo kiểu phân rã và sản phẩm phát xạ.
- Số xung máy dò ghi nhận: Phụ thuộc vào hiệu suất phát hiện, hình học đo, khả năng hấp thụ bức xạ và nền phông.

Vì vậy, không phải cứ đo được một số xung trong máy là có thể xem trực tiếp đó là số phân rã thực tế. Phải hiệu chỉnh bằng phương pháp đo lường phù hợp.

### 5.3. Suy ngược chu kỳ bán rã bằng toán học

Từ phương trình:

$$
A=\lambda N
$$

Ta có:

$$
\lambda=\frac{A}{N}
$$

Mặt khác:

$$
T_{1/2}=\frac{\ln2}{\lambda}
$$

Kết hợp hai công thức:

$$
T_{1/2}=\frac{N\ln2}{A}
$$

Đây là nguyên lý toán học quan trọng: **Biết số hạt nhân chưa phân rã và tốc độ phân rã của chúng, chúng ta có thể suy ra chu kỳ bán rã mà không cần chờ quá trình phân rã hoàn thành.**

Ví dụ với 1 gam Pu-239:

$$
N\approx2,52\times10^{21}
$$

$$
A\approx2,3\times10^9\text{ Bq}
$$

Suy ra:

$$
T_{1/2}
=
\frac{2,52\times10^{21}\times0,693}
{2,3\times10^9}
$$

$$
T_{1/2}\approx7,59\times10^{11}\text{ giây}
$$

Đổi sang năm:

$$
T_{1/2}\approx24.100\text{ năm}
$$

Kết quả phù hợp với giá trị thực nghiệm của Pu-239.

Điều đáng chú ý là phép tính này không đòi hỏi con người phải quan sát hàng chục nghìn năm. Chỉ cần xác định được các đại lượng liên quan bằng phương pháp đo lường đủ chính xác.

## 6. Đơn vị đo độ phóng xạ và các đại lượng liên quan

Đơn vị SI của độ phóng xạ là **Becquerel (Bq)**:

$$
1\text{ Bq}=1\text{ phân rã/giây}
$$

Ngoài ra còn có đơn vị cũ là Curie (Ci):

$$
1\text{ Ci}=3,7\times10^{10}\text{ Bq}
$$

Curie ban đầu được xây dựng dựa trên độ phóng xạ của khoảng 1 gam Radium-226.

Cần phân biệt ba đại lượng thường bị nhầm lẫn:

- **Độ phóng xạ (Bq):** Số sự kiện phân rã mỗi giây.
- **Liều hấp thụ (Gy):** Năng lượng bức xạ hấp thụ trên mỗi kilôgam vật chất.
- **Liều tương đương và liều hiệu dụng (Sv):** Đánh giá tác động sinh học của bức xạ thông qua các hệ số trọng số.

Một nguồn có độ phóng xạ cao không nhất thiết gây ra liều bức xạ lớn hơn trong mọi tình huống. Tác động còn phụ thuộc vào loại bức xạ, năng lượng, khoảng cách, thời gian tiếp xúc, khả năng che chắn và đường phơi nhiễm.

## 7. Đồng vị có chu kỳ bán rã dài hơn tuổi vũ trụ vẫn có thể được phát hiện như thế nào?

Một ví dụ đặc biệt thú vị là **Bismuth-209 (Bi-209)**.

Trong thời gian dài, Bi-209 được xem là đồng vị bền nhất trong tự nhiên. Tuy nhiên, vào năm 2003, một nhóm nhà khoa học công bố đã phát hiện Bi-209 thực chất có khả năng phân rã alpha.

Kết quả thực nghiệm ban đầu xác định chu kỳ bán rã:

$$
T_{1/2}=(1,9\pm0,2)\times10^{19}\text{ năm}
$$

Giá trị này lớn hơn tuổi vũ trụ hiện nay, khoảng 13,8 tỷ năm, hơn một tỷ lần.

Tại sao việc phát hiện Bi-209 khó khăn?

Có hai nguyên nhân chính:

- Xác suất phân rã của từng hạt nhân cực kỳ nhỏ vì chu kỳ bán rã quá dài.
- Các hạt alpha phát ra có năng lượng tương đối thấp, khiến việc phân biệt tín hiệu với nhiễu nền trở nên khó khăn.

Nhóm nghiên cứu đã sử dụng kỹ thuật đo nhiệt lượng ở nhiệt độ cực thấp, với các đầu dò hoạt động ở khoảng 20 millikelvin (0,02 K).

Kỹ thuật này cho phép phát hiện năng lượng rất nhỏ được giải phóng trong từng sự kiện phân rã.

Đây là một ví dụ quan trọng cho thấy sự phát triển của công nghệ đo lường có thể giúp con người phát hiện những hiện tượng vật lý mà trước đây gần như không thể quan sát.

## 8. Ứng dụng của chu kỳ bán rã trong khoa học và công nghệ

### 8.1. Y học hạt nhân

Các đồng vị phóng xạ được sử dụng để chẩn đoán và điều trị bệnh.

- Tc-99m: Dùng trong chẩn đoán hình ảnh, giúp quan sát hoạt động của tim, xương, thận và nhiều cơ quan khác.
- I-131: Sử dụng trong điều trị một số bệnh lý tuyến giáp.
- Ir-192: Được sử dụng trong xạ trị áp sát (Brachytherapy), đưa nguồn bức xạ đến gần hoặc bên trong vùng cần điều trị.

Việc lựa chọn đồng vị phụ thuộc vào chu kỳ bán rã, loại bức xạ, năng lượng phát ra và đặc tính sinh học của dược chất phóng xạ.

### 8.2. Công nghiệp

Các đồng vị như Ir-192 và Co-60 được sử dụng trong kỹ thuật chụp ảnh phóng xạ công nghiệp.

Phương pháp này cho phép kiểm tra cấu trúc bên trong của vật liệu mà không cần phá hủy chúng.

Ứng dụng tiêu biểu:

- Kiểm tra chất lượng mối hàn.
- Phát hiện khuyết tật bên trong đường ống.
- Kiểm tra các kết cấu kim loại.
- Đánh giá chất lượng linh kiện và thiết bị công nghiệp.

### 8.3. Khảo cổ học và nghiên cứu lịch sử

Carbon-14 (C-14) có chu kỳ bán rã khoảng 5.730 năm, được sử dụng rộng rãi trong phương pháp định tuổi bằng đồng vị phóng xạ Carbon-14.

Khi một sinh vật còn sống, nó liên tục trao đổi carbon với môi trường. Sau khi chết, quá trình trao đổi này chấm dứt và lượng C-14 trong vật chất hữu cơ giảm dần theo quy luật phóng xạ.

Bằng cách đo tỷ lệ C-14 còn lại và sử dụng mô hình phân rã, các nhà khoa học có thể ước tính thời điểm sinh vật chết.

Phương pháp này được ứng dụng để xác định niên đại của:

- Xương động vật và con người.
- Gỗ và thực vật cổ.
- Vải vóc và các vật liệu hữu cơ.
- Những di tích khảo cổ có nguồn gốc sinh học.

Phạm vi ứng dụng thông thường vào khoảng 50.000 năm, tùy điều kiện mẫu và kỹ thuật đo.

### 8.4. Năng lượng và khám phá không gian

Một ứng dụng đặc biệt quan trọng của Pu-238 là chế tạo máy phát điện nhiệt điện đồng vị phóng xạ (RTG).

Nguyên lý hoạt động:

1. Đồng vị phóng xạ tự phân rã và giải phóng năng lượng.
2. Năng lượng phân rã chuyển hóa thành nhiệt.
3. Các cặp nhiệt điện chuyển một phần nhiệt năng thành điện năng.
4. Điện năng cung cấp cho hệ thống điện tử và thiết bị khoa học của tàu vũ trụ.

Pu-238 có chu kỳ bán rã khoảng 87,7 năm, đồng thời giải phóng nhiệt tương đối lớn trên mỗi đơn vị khối lượng.

Đặc tính này giúp RTG có thể cung cấp điện trong nhiều thập kỷ mà không phụ thuộc trực tiếp vào ánh sáng Mặt Trời.

## 9. Ý nghĩa sâu hơn

Chu kỳ bán rã là một ví dụ điển hình về cách con người nghiên cứu những hiện tượng không thể dự đoán chính xác ở cấp độ vi mô nhưng lại có thể mô tả chính xác ở cấp độ vĩ mô.

Ở cấp độ một hạt nhân, thời điểm phân rã mang tính ngẫu nhiên. Không có cách nào xác định chắc chắn một hạt nhân cụ thể sẽ tồn tại thêm bao nhiêu giây hay bao nhiêu năm.

Nhưng khi số lượng hạt nhân lên đến hàng tỷ tỷ, các quy luật thống kê xuất hiện rất rõ ràng.

Từ đó, con người có thể sử dụng toán học để mô tả quá trình phân rã, xây dựng mô hình dự đoán và suy ra những đại lượng không thể quan sát trực tiếp trong khoảng thời gian thực nghiệm.

Điều thú vị là chúng ta không cần quan sát toàn bộ một quá trình mới có thể hiểu được quy luật của nó. Chỉ cần đo một số đại lượng có liên hệ toán học với nhau, chúng ta đã có thể suy ra những đặc tính quan trọng của hệ thống.

Nguyên lý này không chỉ xuất hiện trong vật lý hạt nhân mà còn có vai trò trong nhiều lĩnh vực khác như thống kê, sinh học, hóa học, vật lý lượng tử và khoa học dữ liệu.

**Chu kỳ bán rã vì thế không đơn thuần là một khái niệm về phóng xạ. Nó còn là minh chứng cho sức mạnh của tư duy xác suất, mô hình toán học và phương pháp suy luận khoa học.**
