const chaptersData = {
    1: {
        title: "Chương 1: Tổng quan & Cú pháp cơ bản trong Java",
        theory: `
            <h3>1. Giới thiệu Java và môi trường chạy</h3><p>Java là ngôn ngữ lập trình hướng đối tượng, có kiểu dữ liệu tĩnh và chạy trên Java Virtual Machine (JVM). Mã nguồn được biên dịch thành bytecode trong tệp <code>.class</code>; JVM thực thi bytecode trên các hệ điều hành có cài môi trường Java phù hợp.</p><h3>2. Cấu trúc chương trình</h3><pre><code>public class Main {
                public static void main(String[] args) {
                    System.out.println("Hello Java");
                }
            }</code></pre><p>Tên tệp thường trùng tên lớp <code>public</code>. Phương thức <code>main</code> là điểm bắt đầu chương trình. Java phân biệt chữ hoa/chữ thường; mỗi câu lệnh thường kết thúc bằng dấu chấm phẩy.</p><h3>3. Biến, hằng và kiểu dữ liệu</h3><p>Các kiểu nguyên thủy gồm <code>byte, short, int, long, float, double, char, boolean</code>. Kiểu tham chiếu gồm mảng, chuỗi và đối tượng. Khai báo hằng bằng <code>final</code>. Chọn kiểu dữ liệu phù hợp với miền giá trị và độ chính xác cần thiết.</p><h3>4. Toán tử và ép kiểu</h3><p>Java có toán tử số học (<code>+ - * / %</code>), so sánh, logic (<code>&& || !</code>) và gán. Chia hai số nguyên cho kết quả nguyên; muốn kết quả thực hãy ép kiểu một toán hạng sang <code>double</code>. Ép kiểu thu hẹp có thể mất dữ liệu.</p><h3>5. Nhập và xuất dữ liệu</h3><pre><code>import java.util.Scanner;
            Scanner sc = new Scanner(System.in);
            int n = sc.nextInt();
            String line = sc.nextLine();
            System.out.println(n);</code></pre><p><code>Scanner</code> hỗ trợ <code>nextInt()</code>, <code>nextDouble()</code>, <code>next()</code>, <code>nextLine()</code>. Sau khi đọc số, nếu cần đọc cả dòng tiếp theo, thường phải tiêu thụ ký tự xuống dòng còn lại bằng một lần <code>nextLine()</code>.</p><h3>6. Ghi nhớ và tự kiểm tra</h3><ul><li>Phân biệt khai báo biến và gán giá trị.</li><li>Phân biệt <code>==</code> (so sánh) với <code>=</code> (gán).</li><li>Kiểm tra kiểu dữ liệu, phạm vi giá trị và định dạng nhập trước khi tính toán.</li></ul>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Tính tổng và hiệu của 2 số nguyên a, b nhập từ bàn phím.", solution: `import java.util.Scanner;\npublic class Bai1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int a = sc.nextInt(), b = sc.nextInt();\n        System.out.println("Tong = " + (a + b) + ", Hieu = " + (a - b));\n    }\n}` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Nhập bán kính r của hình tròn, tính chu vi và diện tích.", solution: `double r = sc.nextDouble();\nSystem.out.printf("Chu vi: %.2f, Dien tich: %.2f", 2 * Math.PI * r, Math.PI * r * r);` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Giải phương trình bậc nhất ax + b = 0 với số thực a, b.", solution: `if (a == 0) System.out.println(b == 0 ? "Vo so nghiem" : "Vo nghiem");\nelse System.out.println("x = " + (-b / a));` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Nhập số nguyên dương có 3 chữ số, tính tổng chữ số và đảo ngược.", solution: `int tram = n / 100, chuc = (n / 10) % 10, donvi = n % 10;\nSystem.out.println("Tong: " + (tram + chuc + donvi) + ", Dao: " + (donvi * 100 + chuc * 10 + tram));` }
        ]
    },
    2: {
        title: "Chương 2: Cấu trúc điều khiển & Mảng một chiều",
        theory: `
            <h3>1. Câu lệnh rẽ nhánh</h3><p><code>if</code>, <code>if-else</code> và chuỗi <code>else if</code> dùng để lựa chọn nhánh theo biểu thức boolean. <code>switch</code> phù hợp khi so sánh một biểu thức với nhiều giá trị cố định; cần chú ý <code>break</code> trong dạng switch truyền thống.</p><h3>2. Vòng lặp</h3><pre><code>for (int i = 0; i &lt; n; i++) { /* xử lý */ }
            while (condition) { /* lặp khi điều kiện đúng */ }
            do { /* chạy ít nhất một lần */ } while (condition);</code></pre><p>Dùng <code>for</code> khi biết số lần lặp; <code>while</code> khi lặp phụ thuộc điều kiện; <code>do-while</code> khi thân vòng lặp cần chạy ít nhất một lần. <code>break</code> thoát vòng lặp, <code>continue</code> chuyển sang lượt kế tiếp.</p><h3>3. Mảng một chiều</h3><pre><code>int[] a = new int[5];
            int[] b = {4, 2, 8};
            for (int i = 0; i &lt; b.length; i++) System.out.println(b[i]);</code></pre><p>Mảng có kích thước cố định sau khi tạo; chỉ số bắt đầu từ 0. Truy cập ngoài phạm vi gây <code>ArrayIndexOutOfBoundsException</code>. Thuộc tính <code>length</code> cho biết số phần tử.</p><h3>4. Các thao tác thường gặp</h3><p>Duyệt mảng để tính tổng, đếm phần tử thỏa điều kiện, tìm min/max, tìm kiếm tuyến tính và sắp xếp. Khi tìm min/max, khởi tạo bằng phần tử đầu tiên thay vì một giá trị giả định, đồng thời xử lý trường hợp mảng rỗng.</p><h3>5. Thuật toán sắp xếp cơ bản</h3><p>Bubble Sort so sánh hai phần tử kề nhau và đổi chỗ nếu sai thứ tự. Độ phức tạp trung bình và xấu nhất là <code>O(n²)</code>. Với dữ liệu lớn, nên tìm hiểu các thuật toán hiệu quả hơn hoặc dùng <code>Arrays.sort()</code>.</p><h3>6. Mảng nhiều chiều</h3><p>Khai báo <code>int[][] matrix = new int[rows][cols]</code>. Duyệt ma trận bằng hai vòng lặp lồng nhau. Có thể tính tổng từng hàng/cột, đường chéo hoặc tìm phần tử lớn nhất.</p>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Tính tổng các số chẵn từ 1 đến n.", solution: `int sum = 0;\nfor (int i = 2; i <= n; i += 2) sum += i;\nSystem.out.println(sum);` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Kiểm tra số nguyên n có phải số nguyên tố hay không.", solution: `boolean prime = n >= 2;\nfor (int i = 2; i <= Math.sqrt(n); i++) if (n % i == 0) prime = false;\nSystem.out.println(prime ? "La SNT" : "Khong la SNT");` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Tìm giá trị lớn nhất và nhỏ nhất trong mảng số nguyên.", solution: `int max = arr[0], min = arr[0];\nfor (int x : arr) { if (x > max) max = x; if (x < min) min = x; }` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Sắp xếp mảng số nguyên tăng dần bằng Bubble Sort.", solution: `for (int i = 0; i < n - 1; i++)\n  for (int j = 0; j < n - i - 1; j++)\n    if (arr[j] > arr[j + 1]) { int t = arr[j]; arr[j] = arr[j + 1]; arr[j + 1] = t; }` }
        ]
    },
    3: {
        title: "Chương 3: Lập trình Hướng đối tượng (OOP)",
        theory: `
            <h3>1. Tư duy hướng đối tượng</h3><p>OOP tổ chức chương trình thành các đối tượng có trạng thái (thuộc tính) và hành vi (phương thức). Lớp là khuôn mẫu; đối tượng là một thể hiện được tạo từ lớp bằng từ khóa <code>new</code>.</p><h3>2. Đóng gói</h3><pre><code>class SinhVien {
                private String hoTen;
                public String getHoTen() { return hoTen; }
                public void setHoTen(String hoTen) { this.hoTen = hoTen; }
            }</code></pre><p>Ẩn dữ liệu bằng <code>private</code>, cung cấp phương thức truy cập có kiểm soát. Constructor khởi tạo đối tượng; có thể nạp chồng constructor với danh sách tham số khác nhau.</p><h3>3. Từ khóa this và static</h3><p><code>this</code> tham chiếu đối tượng hiện tại, thường dùng để phân biệt thuộc tính với tham số cùng tên. Thành viên <code>static</code> thuộc về lớp, có thể truy cập qua tên lớp mà không cần tạo đối tượng.</p><h3>4. Kế thừa</h3><p>Dùng <code>extends</code> để lớp con kế thừa thuộc tính/phương thức có thể truy cập từ lớp cha. <code>super</code> gọi constructor hoặc phương thức lớp cha. Java chỉ cho kế thừa trực tiếp một lớp, nhưng một lớp có thể triển khai nhiều interface.</p><h3>5. Đa hình và ghi đè</h3><p>Ghi đè phương thức bằng <code>@Override</code> cho phép lớp con cung cấp cách triển khai riêng. Khi tham chiếu kiểu cha trỏ đến đối tượng lớp con, lời gọi phương thức instance được phân giải theo kiểu thực tế của đối tượng (đa hình động).</p><h3>6. Trừu tượng và interface</h3><p>Lớp <code>abstract</code> không thể khởi tạo trực tiếp và có thể chứa phương thức trừu tượng. <code>interface</code> mô tả hợp đồng hành vi; lớp dùng <code>implements</code> để triển khai. Ưu tiên lập trình theo abstraction để giảm phụ thuộc giữa các thành phần.</p>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Tạo lớp SinhVien gồm maSV, hoTen, diemTB và phương thức in thông tin.", solution: `class SinhVien {\n    String maSV, hoTen; double diemTB;\n    void hienThi() { System.out.println(maSV + " - " + hoTen + ": " + diemTB); }\n}` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Thêm Constructor có tham số và Getter/Setter cho lớp SinhVien.", solution: `public SinhVien(String maSV, String hoTen, double diemTB) {\n    this.maSV = maSV; this.hoTen = hoTen; this.diemTB = diemTB;\n}` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Tạo lớp NhanVien và QuanLy kế thừa, ghi đè phương thức tinhLuong().", solution: `class QuanLy extends NhanVien {\n    double phuCap;\n    @Override double tinhLuong() { return super.tinhLuong() + phuCap; }\n}` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Quản lý danh sách sinh viên và lọc sinh viên có điểm TB >= 8.0.", solution: `for (SinhVien sv : list) if (sv.diemTB >= 8.0) sv.hienThi();` }
        ]
    },
    4: {
        title: "Chương 4: Xử lý Ngoại lệ (Exception) & Tập tin",
        theory: `
            <h3>1. Khái niệm ngoại lệ</h3><p>Exception là tình huống bất thường xảy ra khi chương trình chạy. Nhóm thường gặp: lỗi không kiểm tra (unchecked, như <code>NullPointerException</code>) và ngoại lệ cần xử lý/khai báo (checked, như <code>IOException</code>).</p><h3>2. try-catch-finally</h3><pre><code>try {
                int value = Integer.parseInt("123");
            } catch (NumberFormatException ex) {
                System.out.println("Dữ liệu không hợp lệ");
            } finally {
                System.out.println("Kết thúc xử lý");
            }</code></pre><p>Đặt đoạn có khả năng phát sinh lỗi trong <code>try</code>; bắt ngoại lệ cụ thể trước ngoại lệ tổng quát. <code>finally</code> thường dùng cho thao tác dọn dẹp và vẫn chạy trong hầu hết tình huống.</p><h3>3. throw và throws</h3><p><code>throw</code> chủ động ném một đối tượng ngoại lệ. <code>throws</code> khai báo ngoại lệ mà phương thức có thể chuyển cho nơi gọi xử lý. Có thể tạo lớp ngoại lệ riêng bằng cách kế thừa <code>Exception</code>.</p><h3>4. Làm việc với tập tin</h3><p>Java hỗ trợ I/O dạng byte và ký tự. <code>FileReader</code>/<code>BufferedReader</code> đọc văn bản; <code>FileWriter</code>/<code>BufferedWriter</code> ghi văn bản. Nên dùng try-with-resources để tự đóng tài nguyên.</p><pre><code>try (BufferedWriter out = new BufferedWriter(new FileWriter("data.txt"))) {
                out.write("Hello file");
            }</code></pre><h3>5. Đường dẫn và xử lý lỗi</h3><p>Đường dẫn tương đối được tính từ thư mục làm việc của chương trình. Cần kiểm tra tệp tồn tại, quyền truy cập, encoding và trường hợp dữ liệu rỗng. Với dự án mới, có thể dùng API <code>java.nio.file.Files</code> và <code>Path</code>.</p>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Bắt lỗi chia cho 0 bằng ArithmeticException.", solution: `try { System.out.println(a / b); } catch (ArithmeticException e) { System.out.println("Loi chia 0"); }` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Bắt lỗi nhập sai định dạng số bằng NumberFormatException.", solution: `try { int n = Integer.parseInt(s); } catch (NumberFormatException e) { System.out.println("Sai dinh dang"); }` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Ghi nội dung chuỗi ra tệp output.txt bằng FileWriter.", solution: `try (FileWriter fw = new FileWriter("output.txt")) { fw.write("Hoc lap trinh Java"); }` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Đọc các số nguyên từ file input.txt và tính tổng.", solution: `try (Scanner sc = new Scanner(new File("input.txt"))) {\n    int s = 0; while (sc.hasNextInt()) s += sc.nextInt(); System.out.println(s);\n}` }
        ]
    },
    5: {
        title: "Chương 5: Collections Framework & Generics",
        theory: `
            <h3>1. Vì sao cần Collections?</h3><p>Collections Framework cung cấp cấu trúc dữ liệu và thuật toán có sẵn, giúp lưu trữ, tìm kiếm và thao tác tập hợp đối tượng thuận tiện hơn mảng cố định.</p><h3>2. List</h3><p><code>List</code> duy trì thứ tự và cho phép phần tử trùng lặp. <code>ArrayList</code> truy cập theo chỉ số nhanh; <code>LinkedList</code> phù hợp một số thao tác thêm/xóa ở đầu/cuối. Các phương thức thường dùng: <code>add</code>, <code>get</code>, <code>set</code>, <code>remove</code>, <code>size</code>.</p><h3>3. Set</h3><p><code>Set</code> không lưu phần tử trùng lặp. <code>HashSet</code> không đảm bảo thứ tự; <code>LinkedHashSet</code> giữ thứ tự thêm vào; <code>TreeSet</code> sắp xếp theo thứ tự tự nhiên hoặc Comparator.</p><h3>4. Map</h3><p><code>Map&lt;K,V&gt;</code> lưu cặp khóa-giá trị, khóa không trùng. <code>HashMap</code> thường dùng cho tra cứu; các phương thức quan trọng gồm <code>put</code>, <code>get</code>, <code>getOrDefault</code>, <code>containsKey</code>, <code>entrySet</code>.</p><h3>5. Generics</h3><p>Generics cho phép chỉ định kiểu phần tử như <code>ArrayList&lt;String&gt;</code>, giúp kiểm tra kiểu ở thời điểm biên dịch và giảm ép kiểu. Không dùng kiểu nguyên thủy trực tiếp trong generic; dùng wrapper như <code>Integer</code>, <code>Double</code>.</p><h3>6. Duyệt và sắp xếp</h3><p>Dùng vòng lặp for-each, Iterator hoặc <code>forEach</code>. Có thể sắp xếp List bằng <code>Collections.sort</code> hoặc <code>list.sort(Comparator)</code>. Tránh thay đổi cấu trúc tập hợp không đúng cách khi đang duyệt bằng iterator.</p>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Tạo ArrayList<String> gồm 5 tên và in ra danh sách.", solution: `ArrayList<String> ds = new ArrayList<>(List.of("An", "Binh", "Chi", "Dung", "Em"));\nds.forEach(System.out::println);` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Tính tổng và trung bình cộng của ArrayList<Integer>.", solution: `int sum = 0; for (int x : list) sum += x;\ndouble avg = list.isEmpty() ? 0 : (double) sum / list.size();` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Loại bỏ phần tử trùng lặp trong danh sách bằng LinkedHashSet.", solution: `List<Integer> unique = new ArrayList<>(new LinkedHashSet<>(list));\nSystem.out.println(unique);` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Dùng HashMap<String, Integer> đếm tần suất xuất hiện của từ.", solution: `HashMap<String, Integer> map = new HashMap<>();\nfor (String w : words) map.put(w, map.getOrDefault(w, 0) + 1);` }
        ]
    },
    6: {
        title: "Chương 6: Xử lý Chuỗi (String) & Biểu thức chính quy (Regex)",
        theory: `
            <h3>1. String là bất biến</h3><p><code>String</code> không thay đổi nội dung sau khi tạo; các thao tác như <code>replace</code>, <code>substring</code> trả về chuỗi mới. So sánh nội dung bằng <code>equals()</code>, không dùng <code>==</code> để so sánh nội dung.</p><h3>2. Các phương thức String</h3><p>Thường dùng: <code>length()</code>, <code>charAt()</code>, <code>substring()</code>, <code>indexOf()</code>, <code>contains()</code>, <code>toLowerCase()</code>, <code>trim()</code>, <code>split()</code>, <code>replace()</code>. Chỉ số ký tự bắt đầu từ 0.</p><h3>3. StringBuilder</h3><p>Khi nối/sửa chuỗi nhiều lần trong vòng lặp, <code>StringBuilder</code> hiệu quả hơn do có thể thay đổi nội dung. Các phương thức: <code>append</code>, <code>insert</code>, <code>delete</code>, <code>reverse</code>, <code>toString</code>.</p><h3>4. Biểu thức chính quy</h3><p>Regex mô tả mẫu chuỗi. Một số ký hiệu: <code>\\d</code> chữ số, <code>\\w</code> ký tự chữ/số/gạch dưới, <code>\\s</code> khoảng trắng, <code>+</code> một hoặc nhiều, <code>*</code> không hoặc nhiều, <code>{n}</code> đúng n lần, <code>^</code> đầu chuỗi, <code>$</code> cuối chuỗi.</p><h3>5. Kiểm tra dữ liệu</h3><pre><code>boolean valid = phone.matches("^(03|05|07|08|09)[0-9]{8}$");</code></pre><p><code>matches()</code> kiểm tra toàn bộ chuỗi khớp mẫu. Trong chuỗi Java, dấu gạch chéo ngược của regex cần escape thành <code>\\</code> khi cần biểu diễn dấu gạch chéo.</p><h3>6. Unicode và tiếng Việt</h3><p>Chuỗi Java lưu văn bản Unicode. Khi chuẩn hóa, xử lý dấu tiếng Việt hoặc so sánh không phân biệt hoa thường, cần chọn quy tắc rõ ràng và kiểm thử với dữ liệu có dấu.</p>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Xóa khoảng trắng dư thừa ở đầu, cuối và giữa chuỗi.", solution: `String clean = s.trim().replaceAll("\\\\s+", " ");\nSystem.out.println(clean);` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Đảo chuỗi bằng StringBuilder và kiểm tra chuỗi đối xứng.", solution: `String rev = new StringBuilder(s).reverse().toString();\nSystem.out.println(s.equals(rev) ? "Doi xung" : "Khong doi xung");` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Đếm số nguyên âm (a, e, i, o, u) trong chuỗi.", solution: `int cnt = 0;\nfor (char c : s.toLowerCase().toCharArray()) if ("aeiou".indexOf(c) != -1) cnt++;` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Kiểm tra số điện thoại 10 số đầu 03, 05, 07, 08, 09 bằng Regex.", solution: `boolean ok = sdt.matches("^(03|05|07|08|09)[0-9]{8}$");\nSystem.out.println(ok ? "Hop le" : "Khong hop le");` }
        ]
    },
    7: {
        title: "Chương 7: Đa luồng (Multithreading) trong Java",
        theory: `
            <h3>1. Tiến trình và luồng</h3><p>Tiến trình là chương trình đang chạy; một tiến trình có thể chứa nhiều luồng. Các luồng trong cùng tiến trình chia sẻ vùng nhớ heap nên cần chú ý truy cập dữ liệu dùng chung.</p><h3>2. Tạo luồng</h3><pre><code>Runnable task = () -> System.out.println("Hello thread");
            Thread worker = new Thread(task);
            worker.start();</code></pre><p>Có thể kế thừa <code>Thread</code> hoặc triển khai <code>Runnable</code>. Gọi <code>start()</code> để JVM tạo luồng mới; gọi <code>run()</code> trực tiếp chỉ là lời gọi phương thức thông thường.</p><h3>3. Vòng đời và phối hợp</h3><p>Luồng có các trạng thái như NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING và TERMINATED. <code>sleep()</code> tạm dừng luồng hiện tại; <code>join()</code> chờ luồng khác hoàn thành.</p><h3>4. Tranh chấp dữ liệu</h3><p>Race condition xảy ra khi nhiều luồng cập nhật dữ liệu dùng chung mà không phối hợp. Từ khóa <code>synchronized</code> giúp giới hạn vùng mã chỉ một luồng sở hữu khóa tại một thời điểm.</p><h3>5. ExecutorService</h3><p>Với ứng dụng thực tế, nên cân nhắc <code>ExecutorService</code> và thread pool thay vì tự tạo quá nhiều luồng. Cần đóng executor bằng <code>shutdown()</code> sau khi hoàn thành công việc.</p><h3>6. Nguyên tắc an toàn</h3><ul><li>Giảm tối đa dữ liệu mutable dùng chung.</li><li>Giữ vùng synchronized ngắn.</li><li>Không nuốt ngoại lệ trong luồng.</li><li>Kiểm thử các tình huống chạy đồng thời và dừng chương trình.</li></ul>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Tạo luồng Runnable in 1 đến 5, nghỉ 500ms mỗi bước.", solution: `new Thread(() -> {\n    for (int i = 1; i <= 5; i++) { System.out.println(i); try { Thread.sleep(500); } catch (Exception e) {} }\n}).start();` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Chạy 2 luồng song song: 1 luồng in số chẵn, 1 luồng in số lẻ.", solution: `Thread t1 = new Thread(() -> { for (int i = 2; i <= 10; i += 2) System.out.println(i); });\nThread t2 = new Thread(() -> { for (int i = 1; i <= 9; i += 2) System.out.println(i); });\nt1.start(); t2.start();` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Đồng bộ phương thức tăng biến đếm bằng synchronized.", solution: `class Counter {\n    private int c = 0;\n    public synchronized void inc() { c++; }\n}` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Dùng join() đợi 2 luồng tính xong trước khi tổng hợp kết quả.", solution: `t1.start(); t2.start();\nt1.join(); t2.join();\nSystem.out.println("Tong: " + (sum1 + sum2));` }
        ]
    },
    8: {
        title: "Chương 8: JDBC & Kết nối Cơ sở dữ liệu",
        theory: `
            <h3>1. JDBC là gì?</h3><p>JDBC (Java Database Connectivity) là API chuẩn để ứng dụng Java kết nối và thao tác với hệ quản trị cơ sở dữ liệu thông qua JDBC Driver. Mỗi hệ quản trị có driver tương ứng.</p><h3>2. Quy trình kết nối</h3><ol><li>Thêm JDBC driver vào classpath/dependencies.</li><li>Tạo kết nối bằng <code>DriverManager.getConnection()</code>.</li><li>Tạo câu lệnh bằng <code>PreparedStatement</code>.</li><li>Thực thi truy vấn hoặc cập nhật.</li><li>Đọc <code>ResultSet</code> nếu là truy vấn.</li><li>Đóng tài nguyên bằng try-with-resources.</li></ol><h3>3. Truy vấn dữ liệu</h3><pre><code>String sql = "SELECT id, name FROM students WHERE id = ?";
            try (Connection con = DriverManager.getConnection(url, user, password);
                 PreparedStatement ps = con.prepareStatement(sql)) {
                ps.setInt(1, 10);
                try (ResultSet rs = ps.executeQuery()) {
                    while (rs.next()) System.out.println(rs.getString("name"));
                }
            }</code></pre><h3>4. PreparedStatement và bảo mật</h3><p>Ưu tiên <code>PreparedStatement</code> với tham số <code>?</code> thay vì ghép chuỗi SQL. Cách này giúp tránh SQL Injection và hỗ trợ tái sử dụng câu lệnh. Không ghi mật khẩu CSDL trực tiếp vào mã nguồn công khai.</p><h3>5. CRUD và giao dịch</h3><p>CRUD gồm Create, Read, Update, Delete. Dùng <code>executeUpdate()</code> cho INSERT/UPDATE/DELETE; <code>executeQuery()</code> cho SELECT. Giao dịch dùng <code>setAutoCommit(false)</code>, <code>commit()</code> và <code>rollback()</code> để bảo đảm tính nhất quán.</p><h3>6. Quản lý kết nối</h3><p>Luôn đóng Connection, Statement và ResultSet. Ứng dụng lớn thường dùng connection pool. Xử lý SQLException có thông báo phù hợp, không hiển thị thông tin nhạy cảm của hệ thống cho người dùng.</p>
        `,
        exercises: [
            { level: "Mức 1: Dễ", badgeClass: "lv-1", question: "Kết nối tới CSDL qua DriverManager và thông báo kết quả.", solution: `try (Connection conn = DriverManager.getConnection(url, user, pass)) {\n    System.out.println("Ket noi thanh cong!");\n}` },
            { level: "Mức 2: Trung bình", badgeClass: "lv-2", question: "Truy vấn bảng SinhVien và in maSV, hoTen bằng ResultSet.", solution: `try (Statement st = conn.createStatement(); ResultSet rs = st.executeQuery("SELECT maSV, hoTen FROM SinhVien")) {\n    while (rs.next()) System.out.println(rs.getString("maSV") + " - " + rs.getString("hoTen"));\n}` },
            { level: "Mức 3: Khó", badgeClass: "lv-3", question: "Thêm sinh viên mới bằng PreparedStatement để tránh SQL Injection.", solution: `String sql = "INSERT INTO SinhVien(maSV, hoTen, diemTB) VALUES (?, ?, ?)";\ntry (PreparedStatement ps = conn.prepareStatement(sql)) {\n    ps.setString(1, maSV); ps.setString(2, hoTen); ps.setDouble(3, diemTB);\n    ps.executeUpdate();\n}` },
            { level: "Mức 4: Nâng cao", badgeClass: "lv-4", question: "Cập nhật điểm TB theo mã SV và kiểm tra số bản ghi bị ảnh hưởng.", solution: `String sql = "UPDATE SinhVien SET diemTB = ? WHERE maSV = ?";\ntry (PreparedStatement ps = conn.prepareStatement(sql)) {\n    ps.setDouble(1, diemMoi); ps.setString(2, maSV);\n    int rows = ps.executeUpdate();\n    System.out.println(rows > 0 ? "Cap nhat thanh cong" : "Khong tim thay SV");\n}` }
        ]
    }
};

const STORAGE_KEY = "java_elearning_problems_v1";
let activeProblems = [];

function getProblems() {
    const raw = localStorage.getItem(STORAGE_KEY);
    const defaults = [
        {
            id: "prob_1",
            title: "Tính tổng hai số nguyên",
            level: "Dễ",
            type: "both",
            desc: "Nhập hai số nguyên a và b, in ra tổng a + b.",
            keyword: "Scanner",
            assigned: true,
            testCases: [
                { input: "2 3", output: "5" },
                { input: "10 20", output: "30" },
                { input: "-5 5", output: "0" },
                { input: "0 100", output: "100" },
                { input: "7 -2", output: "5" }
            ]
        },
        {
            id: "prob_2",
            title: "Kiểm tra số chẵn lẻ",
            level: "Dễ",
            type: "both",
            desc: "Nhập một số nguyên n. In CHAN nếu n chia hết cho 2, ngược lại in LE.",
            keyword: "if, toán tử %",
            assigned: true,
            testCases: [
                { input: "4", output: "CHAN" },
                { input: "7", output: "LE" },
                { input: "0", output: "CHAN" },
                { input: "-6", output: "CHAN" },
                { input: "-3", output: "LE" }
            ]
        },
        {
            id: "prob_3",
            title: "Tính tổng từ 1 đến n",
            level: "Trung bình",
            type: "both",
            desc: "Nhập số nguyên n không âm. Tính và in tổng 1 + 2 + ... + n; nếu n = 0, kết quả bằng 0.",
            keyword: "for, vòng lặp",
            assigned: true,
            testCases: [
                { input: "5", output: "15" },
                { input: "1", output: "1" },
                { input: "10", output: "55" },
                { input: "0", output: "0" },
                { input: "100", output: "5050" }
            ]
        }
    ];
    if (raw) {
        try {
            const saved = JSON.parse(raw);
            if (Array.isArray(saved) && saved.length) {
                // Giữ nguyên bài giáo viên đã tạo, chỉ bổ sung bài mẫu còn thiếu để phần Thi có đủ lựa chọn.
                const existingIds = new Set(saved.map(item => item.id));
                const merged = saved.concat(defaults.filter(item => !existingIds.has(item.id)));
                if (merged.length !== saved.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
                return merged;
            }
        } catch (e) { /* dữ liệu lỗi: khởi tạo lại danh sách mẫu */ }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults));
    return defaults;
}

function saveProblems(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function switchTab(tabName) {
    document.querySelectorAll(".tab-content").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-links a").forEach(el => el.classList.remove("active"));
    const target = document.getElementById(`tab-${tabName}`);
    if (target) target.classList.add("active");
    const nav = document.getElementById(`nav-${tabName}`);
    if (nav) nav.classList.add("active");

    if (tabName === "practice") {
        renderTeacherProblems();
        renderStudentProblemSelector();
    }
}

function selectChapter(chapNum) {
    switchTab("theory");
    document.querySelectorAll(".chap-btn").forEach(btn => btn.classList.remove("active"));
    const activeBtn = document.getElementById(`btn-chap-${chapNum}`);
    if (activeBtn) activeBtn.classList.add("active");

    const chap = chaptersData[chapNum];
    if (!chap) return;

    const exercisesHtml = chap.exercises.map((ex, idx) => `
        <div class="exercise-item">
            <span class="level-tag ${ex.badgeClass}">${ex.level}</span>
            <p><strong>Bài ${idx + 1}:</strong> ${ex.question}</p>
            <button class="btn btn-outline" style="margin-top: 8px; padding: 6px 12px; font-size: 0.85rem;" onclick="toggleSolution('sol-${chapNum}-${idx}')">
                Xem / Ẩn lời giải
            </button>
            <pre class="solution-code" id="sol-${chapNum}-${idx}">${escapeHtml(ex.solution)}</pre>
        </div>
    `).join("");

    document.getElementById("chapter-content-area").innerHTML = `
        <h2>${chap.title}</h2>
        <div class="lecture-box">${chap.theory}</div>
        <h3>Bài tập luyện tập (4 Mức độ)</h3>
        ${exercisesHtml}
    `;
}

function toggleSolution(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.display = el.style.display === "block" ? "none" : "block";
}

function escapeHtml(str) {
    return str
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function switchRole(role) {
    // Không yêu cầu mật khẩu: người dùng có thể chuyển trực tiếp giữa vai trò sinh viên và giáo viên.
    document.getElementById("role-student-btn").classList.toggle("active", role === "student");
    document.getElementById("role-teacher-btn").classList.toggle("active", role === "teacher");
    document.getElementById("teacher-panel").style.display = role === "teacher" ? "block" : "none";
    document.getElementById("student-panel").style.display = role === "student" ? "block" : "none";
    if (role === "teacher") renderTeacherProblems();
    else renderStudentProblemSelector();
}

function saveNewProblem(event) {
    event.preventDefault();
    const testCases = [];
    for (let i = 1; i <= 5; i++) {
        testCases.push({
            input: document.getElementById(`tc-in-${i}`).value.trim(),
            output: document.getElementById(`tc-out-${i}`).value.trim()
        });
    }
    const newProb = {
        id: "prob_" + Date.now(),
        title: document.getElementById("prob-title").value.trim(),
        level: document.getElementById("prob-level").value,
        type: document.getElementById("prob-type").value,
        desc: document.getElementById("prob-desc").value.trim(),
        keyword: document.getElementById("prob-keyword").value.trim(),
        assigned: true,
        testCases
    };
    const list = getProblems();
    list.push(newProb);
    saveProblems(list);
    event.target.reset();
    renderTeacherProblems();
    renderStudentProblemSelector();
    alert("Đã lưu bài tập mới vào LocalStorage!");
}

function renderTeacherProblems() {
    const container = document.getElementById("teacher-problem-list");
    if (!container) return;
    const list = getProblems();
    if (!list.length) {
        container.innerHTML = "<p>Chưa có bài tập nào.</p>";
        return;
    }
    container.innerHTML = list.map(p => `
        <div class="problem-list-item">
            <label style="display:flex; align-items:center; gap:10px; cursor:pointer;">
                <input type="checkbox" class="assign-chk" value="${p.id}" ${p.assigned ? "checked" : ""}>
                <div>
                    <strong>${escapeHtml(p.title)}</strong>
                    <div style="font-size:0.85rem; color:var(--text-muted);">Mức: ${p.level} | Phần: ${p.type} | Từ khóa: ${escapeHtml(p.keyword)}</div>
                </div>
            </label>
            <button class="btn btn-outline" style="padding:5px 10px; font-size:0.8rem;" onclick="deleteProblem('${p.id}')">Xóa</button>
        </div>
    `).join("");
}

function deleteProblem(id) {
    const updated = getProblems().filter(p => p.id !== id);
    saveProblems(updated);
    renderTeacherProblems();
    renderStudentProblemSelector();
}

function assignExamToStudents() {
    const checkedIds = new Set(Array.from(document.querySelectorAll(".assign-chk:checked")).map(el => el.value));
    const updated = getProblems().map(p => ({ ...p, assigned: checkedIds.has(p.id) }));
    saveProblems(updated);
    renderStudentProblemSelector();
    alert("Đã cập nhật danh sách bài giao cho sinh viên!");
}

function renderStudentProblemSelector() {
    const mode = document.getElementById("exam-mode")?.value || "kiemtra";
    const instruction = document.getElementById("selection-instruction");
    const container = document.getElementById("student-available-problems");
    if (!instruction || !container) return;

    instruction.textContent = mode === "kiemtra"
        ? "Chọn 1 bài tập để làm bài Kiểm tra:"
        : "Chọn từ 2 đến 3 bài tập để làm bài Thi:";

    const available = getProblems().filter(p => p.assigned && (p.type === "both" || p.type === mode));
    if (!available.length) {
        container.innerHTML = "<p>Hiện chưa có bài tập nào được giao cho phần này.</p>";
        return;
    }

    container.innerHTML = available.map(p => `
        <label class="prob-select-card">
            <input type="checkbox" class="student-prob-chk" value="${p.id}">
            <strong>${escapeHtml(p.title)}</strong>
            <div style="font-size:0.85rem; color:var(--text-muted);">Mức độ: ${p.level}</div>
        </label>
    `).join("");
}

function startCodingSession() {
    const name = document.getElementById("sv-name").value.trim();
    const id = document.getElementById("sv-id").value.trim();
    const mode = document.getElementById("exam-mode").value;
    const selectedIds = Array.from(document.querySelectorAll(".student-prob-chk:checked")).map(el => el.value);

    if (!name || !id) {
        alert("Vui lòng nhập đầy đủ Họ tên và Mã số SV!");
        return;
    }
    if (mode === "kiemtra" && selectedIds.length !== 1) {
        alert("Phần Kiểm tra yêu cầu chọn đúng 1 bài tập!");
        return;
    }
    if (mode === "thi" && (selectedIds.length < 2 || selectedIds.length > 3)) {
        alert("Phần Thi yêu cầu chọn từ 2 đến 3 bài tập!");
        return;
    }

    const all = getProblems();
    activeProblems = all.filter(p => selectedIds.includes(p.id));

    document.getElementById("active-problems-container").innerHTML = activeProblems.map((p, idx) => `
        <div class="card" style="margin-bottom: 18px;">
            <h3>Bài ${idx + 1}: ${escapeHtml(p.title)} (${p.level})</h3>
            <p style="margin: 8px 0;">${escapeHtml(p.desc)}</p>
            <p style="font-size: 0.88rem; color: var(--text-muted);">Từ khóa gợi ý/bắt buộc: <code>${escapeHtml(p.keyword)}</code> | 5 test case (mỗi test = 2đ)</p>
            <textarea class="code-editor" id="code-${p.id}" placeholder="// Viết chương trình Java hoàn chỉnh; tên lớp chính phải là Main.\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        \n    }\n}"></textarea>
        </div>
    `).join("");

    document.getElementById("coding-workspace").style.display = "block";
    document.getElementById("grading-result-box").style.display = "none";
}

function normalizeProgramOutput(value) {
    return String(value ?? "")
        .replace(/\r\n/g, "\n")
        .split("\n")
        .map(line => line.trim())
        .filter((line, index, all) => !(line === "" && (index === 0 || index === all.length - 1)))
        .join("\n")
        .trim();
}

async function runJavaTest(code, input) {
    // Cần một máy chủ chạy Java (Piston tự host hoặc dịch vụ tương đương).
    // Khai báo window.JAVA_RUNNER_URL trong file config.js sau khi có endpoint được cấp quyền.
    const runnerUrl = window.JAVA_RUNNER_URL || "/.netlify/functions/java-runner";
    if (!runnerUrl) {
        throw new Error("Chưa cấu hình máy chủ chạy Java. Website tĩnh trên Netlify không tự biên dịch Java; cần endpoint Java Runner riêng.");
    }
    const response = await fetch(runnerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            language: "java",
            version: "15.0.2",
            files: [{ name: "Main.java", content: code }],
            stdin: input || ""
        })
    });

    if (!response.ok) {
        throw new Error(`Dịch vụ chạy Java phản hồi HTTP ${response.status}.`);
    }

    const result = await response.json();
    if (result.compile && result.compile.code !== 0) {
        throw new Error(result.compile.stderr || result.compile.output || "Không biên dịch được mã Java.");
    }
    if (result.run && result.run.code !== 0) {
        throw new Error(result.run.stderr || result.run.output || "Chương trình chạy phát sinh lỗi.");
    }
    if (!result.run) {
        throw new Error("Dịch vụ không trả về kết quả chạy chương trình.");
    }
    return result.run.stdout ?? "";
}

async function submitAndGrade() {
    const name = document.getElementById("sv-name").value.trim();
    const id = document.getElementById("sv-id").value.trim();
    if (!activeProblems.length) {
        alert("Bạn chưa bắt đầu bài kiểm tra/thi.");
        return;
    }
    if (!name || !id) {
        alert("Vui lòng nhập đầy đủ Họ tên và Mã số SV.");
        return;
    }

    const submitButton = document.querySelector(".submit-bar button");
    const resultBox = document.getElementById("grading-result-box");
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Đang biên dịch và chạy 5 bộ test...";
    }
    resultBox.style.display = "block";
    resultBox.innerHTML = "<h3>Đang chấm bài</h3><p>Hệ thống đang biên dịch Java và chạy lần lượt các bộ kiểm thử. Vui lòng không đóng trang.</p>";

    let totalScore = 0;
    const maxScore = activeProblems.length * 10;
    const allDetails = [];

    try {
        for (let idx = 0; idx < activeProblems.length; idx++) {
            const p = activeProblems[idx];
            const code = document.getElementById(`code-${p.id}`)?.value || "";
            if (!code.trim()) {
                allDetails.push(`<div class="test-result-item"><strong>${escapeHtml(p.title)}</strong><p>Chưa nhập mã nguồn: 0/10 điểm.</p></div>`);
                continue;
            }

            const tests = Array.isArray(p.testCases) ? p.testCases.slice(0, 5) : [];
            if (tests.length !== 5) {
                throw new Error(`Bài "${p.title}" chưa có đủ 5 bộ Test Case. Giáo viên cần cập nhật đề.`);
            }

            let passed = 0;
            const testRows = [];
            for (let t = 0; t < tests.length; t++) {
                const test = tests[t];
                try {
                    const actual = await runJavaTest(code, test.input);
                    const expectedNorm = normalizeProgramOutput(test.output);
                    const actualNorm = normalizeProgramOutput(actual);
                    const ok = actualNorm === expectedNorm;
                    if (ok) passed++;
                    testRows.push(`
                        <li>
                            <strong>Test ${t + 1}:</strong>
                            <span style="color:${ok ? '#15803d' : '#b91c1c'};font-weight:700">${ok ? 'Đúng (+2 điểm)' : 'Sai (0 điểm)'}</span>
                            <details><summary>Xem kết quả</summary>
                                <p><b>Mong đợi:</b> <code>${escapeHtml(test.output)}</code></p>
                                <p><b>Thực tế:</b> <code>${escapeHtml(actual)}</code></p>
                            </details>
                        </li>`);
                } catch (err) {
                    testRows.push(`<li><strong>Test ${t + 1}:</strong> <span style="color:#b91c1c">Không chạy được: ${escapeHtml(err.message)}</span></li>`);
                    // Lỗi biên dịch/runtime khiến không thể xác minh các test còn lại.
                    if (/biên dịch|compile|dịch vụ|HTTP|không trả về/i.test(err.message)) {
                        throw err;
                    }
                }
            }

            const score = passed * 2;
            totalScore += score;
            allDetails.push(`
                <div style="padding:12px 0;border-bottom:1px solid #d1d5db">
                    <strong>Bài ${idx + 1} – ${escapeHtml(p.title)}: ${score}/10 điểm (${passed}/5 test đạt)</strong>
                    <ol>${testRows.join("")}</ol>
                </div>`);
        }

        resultBox.innerHTML = `
            <h3>Kết Quả Chấm Bài</h3>
            <p><strong>Sinh viên:</strong> ${escapeHtml(name)} (${escapeHtml(id)})</p>
            <p><strong>Tổng điểm:</strong> <span style="font-size:1.3rem;font-weight:700;color:var(--success)">${totalScore}/${maxScore}</span></p>
            <p class="hint">Mỗi test được so sánh đầu ra thực tế với đầu ra mẫu sau khi chuẩn hóa khoảng trắng đầu/cuối; mỗi test đúng được 2 điểm.</p>
            ${allDetails.join("")}`;
    } catch (err) {
        resultBox.innerHTML = `
            <h3>Chưa thể hoàn tất chấm điểm</h3>
            <p style="color:#b91c1c"><strong>${escapeHtml(err.message)}</strong></p>
            <p>Không tự động cho điểm khi chưa chạy và xác minh được chương trình. Hãy kiểm tra kết nối Internet, định dạng mã nguồn (dùng lớp <code>Main</code>) hoặc thử lại sau.</p>`;
    } finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "🚀 Nộp Bài & Chấm Điểm";
        }
        resultBox.scrollIntoView({ behavior: "smooth" });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    selectChapter(1);
    switchTab("intro");
    renderStudentProblemSelector();
});