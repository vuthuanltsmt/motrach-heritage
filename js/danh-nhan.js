
/* =====================================
   DANH NHAN - KHOA BANG MO TRACH
   Quan ly du lieu va tim kiem
===================================== */

"use strict";

/* DU LIEU DANH NHAN */


/* =====================================
   DU LIEU DANH NHAN MO TRACH
   Dot 1 - 12 ho so tieu bieu
===================================== */

const danhNhan = [

    {
        ten: "Vũ Hồn",
        thoiKy: "Khác",
        nhom: "danh-nhan",
        chucDanh: "Đức Thần tổ Vũ – Võ",
        moTa: "Nhân vật gắn liền với lịch sử hình thành làng Mộ Trạch.",
        tieuSu: "Theo thần tích và tộc phả họ Vũ, Vũ Hồn (804–853) là người có công khai lập vùng đất Khả Mộ, gắn với nguồn cội và truyền thống của làng Mộ Trạch. Ông được hậu thế tôn kính là Đức Thần tổ.",
        nguon: "https://haiphong.nssc.gov.vn/lang-tien-si-mo-trach/"
    },

    {
        ten: "Vũ Nghiêu Tá",
        thoiKy: "Trần",
        nhom: "tien-si",
        chucDanh: "Tiến sĩ khoa Giáp Thìn (1304)",
        moTa: "Một trong những người mở đầu truyền thống khoa bảng Mộ Trạch.",
        tieuSu: "Theo tư liệu giới thiệu lịch sử làng Mộ Trạch, ông cùng em trai Vũ Hán Bi đỗ đại khoa năm 1304, dưới thời vua Trần Anh Tông.",
        nguon: "https://thanhnien.vn/tham-lang-co-co-nhieu-tien-si-nhat-viet-nam-185230627140640693.htm"
    },

    {
        ten: "Vũ Hán Bi",
        thoiKy: "Trần",
        nhom: "tien-si",
        chucDanh: "Tiến sĩ khoa Giáp Thìn (1304)",
        moTa: "Danh nhân khoa bảng thời Trần.",
        tieuSu: "Ông cùng anh trai Vũ Nghiêu Tá đỗ đại khoa năm 1304, là một trong những gương mặt tiêu biểu của truyền thống hiếu học buổi đầu tại Mộ Trạch.",
        nguon: "https://thanhnien.vn/tham-lang-co-co-nhieu-tien-si-nhat-viet-nam-185230627140640693.htm"
    },

    {
        ten: "Vũ Hữu",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Hoàng giáp năm 1463 – Trạng toán",
        moTa: "Nhà toán học tiêu biểu của Đại Việt.",
        tieuSu: "Vũ Hữu đỗ Hoàng giáp khoa Quý Mùi năm 1463. Ông nổi tiếng về tài năng toán học và là tác giả của Lập thành toán pháp, một công trình có giá trị trong lịch sử toán học Việt Nam.",
        nguon: "https://haiphong.nssc.gov.vn/vu-huu/"
    },

    {
        ten: "Vũ Quỳnh",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Hoàng giáp năm 1478",
        moTa: "Danh nhân văn hóa và sử học thời Lê sơ.",
        tieuSu: "Vũ Quỳnh đỗ Hoàng giáp năm 1478. Ông có đóng góp trong lĩnh vực sử học và văn học, gắn với việc hiệu đính tác phẩm Lĩnh Nam chích quái.",
        nguon: "https://voer.edu.vn/m/mo-trach/89bb937e"
    },

    {
        ten: "Vũ Cán",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Hoàng giáp năm 1502",
        moTa: "Danh nhân khoa bảng và văn chương.",
        tieuSu: "Vũ Cán đỗ Hoàng giáp năm 1502. Những tác phẩm gắn với tên tuổi ông gồm Tùng Hiên thi tập và Tùng Hiên văn tập.",
        nguon: "https://voer.edu.vn/m/mo-trach/89bb937e"
    },

    {
        ten: "Lê Nại",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Trạng nguyên khoa Ất Sửu (1505)",
        moTa: "Vị Trạng nguyên tiêu biểu của làng Mộ Trạch.",
        tieuSu: "Lê Nại đỗ Trạng nguyên năm 1505 dưới thời Lê sơ. Thành tích khoa cử của ông là một dấu ấn nổi bật trong lịch sử hiếu học của quê hương.",
        nguon: "https://voer.edu.vn/m/mo-trach/89bb937e"
    },

    {
        ten: "Lê Quang Bí",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Hoàng giáp năm 1526",
        moTa: "Danh nhân khoa bảng của dòng họ Lê tại Mộ Trạch.",
        tieuSu: "Lê Quang Bí đỗ Hoàng giáp năm 1526, là một trong những nhân vật góp phần làm phong phú truyền thống khoa bảng của làng.",
        nguon: "https://voer.edu.vn/m/mo-trach/89bb937e"
    },

    {
        ten: "Vũ Tĩnh",
        thoiKy: "Mạc",
        nhom: "tien-si",
        chucDanh: "Tiến sĩ năm 1562",
        moTa: "Danh nhân khoa bảng thời nhà Mạc.",
        tieuSu: "Vũ Tĩnh được ghi nhận trong danh sách những người đỗ đại khoa của làng Mộ Trạch, với năm đỗ là 1562. Các tư liệu chi tiết về cuộc đời và sự nghiệp đang được bổ sung.",
        nguon: "https://voer.edu.vn/m/mo-trach/89bb937e"
    },

    {
        ten: "Vũ Bạt Tụy",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Đình nguyên Hoàng giáp năm 1634",
        moTa: "Danh nhân tiêu biểu thời Lê trung hưng.",
        tieuSu: "Vũ Bạt Tụy sinh năm 1602, đỗ Đình nguyên Hoàng giáp năm 1634. Ông là người mở đầu truyền thống ba đời liên tiếp đỗ Tiến sĩ của một chi họ Vũ tại Mộ Trạch.",
        nguon: "https://baohaiphong.vn/mot-chi-ho-vu-lang-mo-trach-hai-duong-3-doi-lien-tiep-co-nguoi-do-tien-si-385105.html"
    },

    {
        ten: "Vũ Duy Đoán",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Tiến sĩ năm 1664",
        moTa: "Danh thần thời Lê trung hưng.",
        tieuSu: "Vũ Duy Đoán là con trai trưởng của Vũ Bạt Tụy, đỗ Tiến sĩ khoa Giáp Thìn năm 1664. Ông từng giữ chức Thượng thư Bộ Công và được biết đến với khí tiết của một nhà nho.",
        nguon: "https://baohaiphong.vn/mot-chi-ho-vu-lang-mo-trach-hai-duong-3-doi-lien-tiep-co-nguoi-do-tien-si-385105.html"
    },

    {
        ten: "Vũ Duy Khuông",
        thoiKy: "Lê",
        nhom: "tien-si",
        chucDanh: "Tiến sĩ năm 1670",
        moTa: "Thế hệ thứ ba nối tiếp truyền thống khoa bảng.",
        tieuSu: "Vũ Duy Khuông là cháu nội của Vũ Bạt Tụy, nối tiếp truyền thống đỗ đại khoa của ông và cha, góp phần tạo nên danh tiếng Thế Khoa Đường tại Mộ Trạch.",
        nguon: "https://baohaiphong.vn/mot-chi-ho-vu-lang-mo-trach-hai-duong-3-doi-lien-tiep-co-nguoi-do-tien-si-385105.html"
    }

];


/* =====================================
   BO SUNG DU LIEU KHOA BANG - DOT 2
===================================== */

const nguonKhoaBang =
    "https://voer.edu.vn/m/mo-trach/89bb937e";

const khoaBangBoSung = [

    ["Vũ Đức Lâm", 1448, "Lê", "Tiến sĩ"],
    ["Vũ Ứng Khang", 1472, "Lê", "Hoàng giáp"],
    ["Vũ Đôn", 1487, "Lê", "Hoàng giáp"],
    ["Vũ Tụ", 1493, "Lê", "Hoàng giáp"],
    ["Vũ Thuận Trinh", 1499, "Lê", "Hoàng giáp"],
    ["Lê Tư", 1511, "Lê", "Hoàng giáp"],
    ["Vũ Lân Chỉ", 1520, "Lê", "Tiến sĩ"],
    ["Vũ Đường", 1565, "Mạc", "Tiến sĩ"],
    ["Vũ Lương", 1643, "Lê", "Tiến sĩ"],
    ["Vũ Trác Oánh", 1656, "Lê", "Tiến sĩ"],
    ["Vũ Đăng Long", 1656, "Lê", "Tiến sĩ"],
    ["Vũ Công Lượng", 1656, "Lê", "Tiến sĩ"],
    ["Vũ Cầu Hối", 1659, "Lê", "Tiến sĩ"],
    ["Vũ Bật Hài", 1659, "Lê", "Tiến sĩ"],
    ["Vũ Công Đạo", 1659, "Lê", "Tiến sĩ"],
    ["Lê Công Triều", 1659, "Lê", "Tiến sĩ"],
    ["Vũ Công Bình", 1664, "Lê", "Tiến sĩ"],
    ["Vũ Đình Lâm", 1670, "Lê", "Hoàng giáp"],
    ["Vũ Đình Thiều", 1680, "Lê", "Tiến sĩ"],
    ["Vũ Trọng Trình", 1685, "Lê", "Tiến sĩ"],
    ["Nguyễn Thường Thịnh", 1703, "Lê", "Tiến sĩ"],
    ["Vũ Đình Ân", 1712, "Lê", "Tiến sĩ"],
    
["Vũ Huyên", 1712, "Lê", "Tiến sĩ – Trạng Cờ"],
["Vũ Phương Đề", 1736, "Lê", "Tiến sĩ"],
["Vũ Huy Đĩnh", 1754, "Lê", "Tiến sĩ"]


];

khoaBangBoSung.forEach(function (item) {

    const [ten, namDo, thoiKy, hocVi] = item;

    // Kiem tra trung lap ho so

    if (danhNhan.some(person => person.ten === ten)) {
        return;
    }

    danhNhan.push({

        ten: ten,

        thoiKy: thoiKy,

        nhom: "tien-si",

        namDo: namDo,

        chucDanh: hocVi + " năm " + namDo,

        moTa:
            "Danh nhân khoa bảng Mộ Trạch thời " +
            thoiKy + ".",

        tieuSu:
            "Theo danh sách khoa bảng tham khảo, " +
            ten + " đỗ " + hocVi +
            " năm " + namDo +
            ". Tư liệu chi tiết về thân thế, " +
            "sự nghiệp và công trạng đang được " +
            "sưu tầm, đối chiếu và bổ sung.",

        nguon: nguonKhoaBang

    });

});

/* KET THUC BO SUNG DU LIEU DOT 2 */

/* LAY CAC THANH PHAN GIAO DIEN */

const dnSearch = document.getElementById("dnSearch");
const dnPeriod = document.getElementById("dnPeriod");
const dnCategory = document.getElementById("dnCategory");
const dnReset = document.getElementById("dnReset");
const dnList = document.getElementById("dnList");
const dnCount = document.getElementById("dnCount");
const dnSort = document.getElementById("dnSort");

/* CHUAN HOA TIENG VIET */

function normalizeText(value) {
    return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();
}

/* TAO PHAN TU AN TOAN */

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;
}

/* TAO HO SO DANH NHAN */

/* =====================================
   LIEN KET DANH NHAN VOI NHA THO
===================================== */

const dnFamilyLinks = {

    "Vũ Bạt Tụy": {
        chi: "Hậu Ngũ Chi – Chi Nhị",
        nhaTho: "Thế Khoa Đường"
    },

    "Vũ Duy Đoán": {
        chi: "Hậu Ngũ Chi – Chi Nhị",
        nhaTho: "Thế Khoa Đường"
    },

    "Vũ Duy Khuông": {
        chi: "Hậu Ngũ Chi – Chi Nhị",
        nhaTho: "Thế Khoa Đường"
    },

    "Vũ Hữu": {
        chi: "Tiền Ngũ Chi – Chi Tam",
        nhaTho: "Hiển Đức Đường"
    }

};

function createCard(person) {

    const card = createElement("article", "dn-card");

    card.appendChild(
        createElement("div", "dn-card-icon", "📜")
    );

    card.appendChild(
        createElement(
            "span",
            "dn-card-period",
            person.thoiKy === "Khác"
    ? "Thời kỳ khác"
    : (person.thoiKy
        ? "Thời " + person.thoiKy
        : "Đang cập nhật")
        )
    );

    card.appendChild(
        createElement("h3", "", person.ten)
    );

    card.appendChild(
        createElement(
            "p",
            "",
            person.chucDanh || ""
        )
    );

    card.appendChild(
        createElement(
            "p",
            "",
            person.moTa || "Tư liệu đang được cập nhật."
        )
    );

    const details = createElement("details");

    details.appendChild(
        createElement("summary", "", "Xem tiểu sử →")
    );

    details.appendChild(
        createElement(
            "p",
            "",
            person.tieuSu || "Tư liệu đang được bổ sung."
        )
    );

    details.appendChild(
        createElement(
            "p",
            "dn-source",
            "Nguồn tư liệu: " +
            (person.nguon || "Đang xác minh")
        )
    );

    card.appendChild(details);

/* HIEN THI LIEN KET GIA PHA */

const family = dnFamilyLinks[person.ten];

if (family) {

    const familyBox =
        document.createElement("div");

    familyBox.className = "dn-family-box";

    const heading = document.createElement("h4");

    heading.textContent = "🌳 Dòng họ – Gia phả";

    familyBox.appendChild(heading);

    const branch = document.createElement("p");

    branch.textContent = family.chi;

    familyBox.appendChild(branch);

    const link = document.createElement("a");

    link.className = "dn-family-link";

    link.textContent = family.nhaTho + " →";

    link.href =
        "gia-pha.html?q=" +
        encodeURIComponent(family.nhaTho);

    familyBox.appendChild(link);

    card.appendChild(familyBox);

}

/* KET THUC LIEN KET GIA PHA */

    return card;
}

/* HIEN THI DANH SACH */

function renderDanhNhan() {

    const keyword = normalizeText(dnSearch.value);
    const period = dnPeriod.value;
    const category = dnCategory.value;

    const results = danhNhan.filter(person => {

        const content = normalizeText([
            person.ten,
            person.chucDanh,
            person.moTa,
            person.tieuSu
        ].join(" "));

        const matchKeyword = content.includes(keyword);

        const matchPeriod =
            !period || person.thoiKy === period;

        const matchCategory =
            !category || person.nhom === category;

        return matchKeyword &&
               matchPeriod &&
               matchCategory;
    });

    // V5.2.1 – sort the filtered copy; do not reorder the source data.
    const sortMode = dnSort ? dnSort.value : "default";
    if (sortMode === "year-asc" || sortMode === "year-desc") {
        results.sort((a, b) => {
            const ya = dnExamYear(a), yb = dnExamYear(b);
            if (ya === null && yb === null) return 0;
            if (ya === null) return 1;
            if (yb === null) return -1;
            return sortMode === "year-asc" ? ya - yb : yb - ya;
        });
    } else if (sortMode === "name") {
        results.sort((a, b) => a.ten.localeCompare(b.ten, "vi"));
    }

    dnList.replaceChildren();

    dnCount.textContent =
        "Số hồ sơ hiển thị: " + results.length;

    if (results.length === 0) {

        const empty = createElement("div", "dn-empty");

        empty.appendChild(
            createElement("div", "dn-empty-icon", "📚")
        );

        empty.appendChild(
            createElement(
                "h3",
                "",
                danhNhan.length === 0
                    ? "Kho tư liệu danh nhân Mộ Trạch"
                    : "Không tìm thấy danh nhân phù hợp"
            )
        );

        empty.appendChild(
            createElement(
                "p",
                "",
                danhNhan.length === 0
                    ? "Tư liệu lịch sử đang được sưu tầm, đối chiếu và cập nhật."
                    : "Vui lòng thử từ khóa hoặc bộ lọc khác."
            )
        );

        dnList.appendChild(empty);

        return;
    }

    results.forEach(person => {
        dnList.appendChild(createCard(person));
    });
}

/* SU KIEN TIM KIEM */

dnSearch.addEventListener("input", renderDanhNhan);

dnPeriod.addEventListener("change", renderDanhNhan);

dnCategory.addEventListener("change", renderDanhNhan);
if (dnSort) dnSort.addEventListener("change", renderDanhNhan);

/* DAT LAI BO LOC */

dnReset.addEventListener("click", function () {

    dnSearch.value = "";
    dnPeriod.value = "";
    dnCategory.value = "";
    if (dnSort) dnSort.value = "default";

    renderDanhNhan();

    dnSearch.focus();
});

/* LIEN KET TU CAC CHUYEN MUC */

document.querySelectorAll("[data-category]")
    .forEach(link => {

        link.addEventListener("click", function () {

            dnSearch.value = "";
            dnPeriod.value = "";
            dnCategory.value = link.dataset.category;

            renderDanhNhan();
        });
    });

/* KHOI TAO */

renderDanhNhan();
dnRenderOverview();

/* TIM KIEM DANH NHAN TU LIEN KET */

(function () {

    const params = new URLSearchParams(
        window.location.search
    );

    const keyword = params.get("q");

    const search = document.getElementById("dnSearch");

    if (keyword && search) {

        search.value = keyword;

        search.dispatchEvent(
            new Event("input", {
                bubbles: true
            })
        );

        search.scrollIntoView({
            behavior: "auto",
            block: "center"
        });

    }

})();

/* V5.2.1 – Thống kê từ dữ liệu hiện có, không thêm dữ kiện lịch sử. */
function dnExamYear(person) {
    if (person.nhom !== "tien-si") return null;
    if (Number.isInteger(person.namDo) && person.namDo >= 1000 && person.namDo <= 9999) return person.namDo;
    // Only use an unambiguous four-digit year in the existing degree field.
    const matches = String(person.chucDanh || "").match(/\b\d{4}\b/g) || [];
    return matches.length === 1 ? Number(matches[0]) : null;
}

function dnRevealPerson(person) {
    dnSearch.value = person.ten;
    dnPeriod.value = "";
    dnCategory.value = "";
    renderDanhNhan();
    const card = Array.from(dnList.children).find(el => el.querySelector("h3")?.textContent === person.ten);
    if (card) {
        const details = card.querySelector("details");
        if (details) details.open = true;
        card.tabIndex = -1;
        card.focus({preventScroll:true});
        card.scrollIntoView({behavior:"auto",block:"start"});
    }
}

function dnRenderOverview() {
    const overview = document.getElementById("dnOverview");
    if (!overview) return; // compatible with the earlier HTML
    const get = id => document.getElementById(id);
    const ids = ["dnTotalProfiles","dnTotalScholars","dnTotalDated","dnPeriodChart","dnTimelineRange","dnTimeline","dnTimelineMore","dnTimelineMoreLabel","dnTimelineRest"];
    if (ids.some(id => !get(id))) return;
    const scholars = danhNhan.filter(p => p.nhom === "tien-si");
    const dated = scholars.map(p => ({person:p, year:dnExamYear(p)}))
        .filter(item => item.year !== null).sort((a,b) => a.year - b.year);
    get("dnTotalProfiles").textContent = String(danhNhan.length);
    get("dnTotalScholars").textContent = String(scholars.length);
    get("dnTotalDated").textContent = String(dated.length);

    const periods = Array.from(dnPeriod.options).filter(o => o.value)
        .map(o => ({value:o.value,label:o.textContent,count:danhNhan.filter(p => p.thoiKy === o.value).length}));
    const chart = get("dnPeriodChart");
    chart.replaceChildren();
    periods.forEach(period => {
        const button = createElement("button","dn-period-button");
        button.type = "button";
        button.disabled = period.count === 0;
        const label = createElement("span","dn-period-label");
        label.append(createElement("span","",period.label),createElement("span","",String(period.count)));
        const track = createElement("span","dn-period-track");
        track.setAttribute("aria-hidden","true");
        const fill = createElement("span","dn-period-fill");
        fill.style.width = (danhNhan.length ? period.count / danhNhan.length * 100 : 0) + "%";
        track.append(fill);
        button.append(label,track);
        button.addEventListener("click",() => {
            dnSearch.value = ""; dnPeriod.value = period.value; dnCategory.value = "";
            renderDanhNhan(); dnPeriod.focus();
            document.getElementById("danh-sach")?.scrollIntoView({behavior:"auto",block:"start"});
        });
        chart.append(button);
    });

    const years = new Map();
    dated.forEach(({year,person}) => {
        if (!years.has(year)) years.set(year,[]);
        years.get(year).push(person);
    });
    get("dnTimelineRange").textContent = dated.length
        ? "Các năm ghi trong hồ sơ: " + dated[0].year + "–" + dated[dated.length-1].year
        : "Chưa có hồ sơ ghi năm đỗ.";
    const primary = get("dnTimeline"), rest = get("dnTimelineRest");
    primary.replaceChildren(); rest.replaceChildren();
    Array.from(years.entries()).forEach(([year,people],index) => {
        const item = createElement("li");
        item.append(createElement("span","dn-timeline-year",String(year)));
        const names = createElement("div","dn-timeline-names");
        people.forEach(person => {
            const button = createElement("button","dn-name-button",person.ten);
            button.type="button";
            button.addEventListener("click",() => dnRevealPerson(person));
            names.append(button);
        });
        item.append(names);
        (index < 6 ? primary : rest).append(item);
    });
    get("dnTimelineMore").hidden = years.size <= 6;
    get("dnTimelineMoreLabel").textContent = "Xem " + Math.max(0,years.size-6) + " mốc tiếp theo";
    overview.hidden = false;
}
