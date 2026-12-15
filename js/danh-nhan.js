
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

    const profileLink = createElement("a", "dn-profile-link", "Hồ sơ chi tiết →");
    profileLink.href = dnProfileHref(person);
    profileLink.setAttribute("aria-label", "Hồ sơ chi tiết: " + person.ten);
    card.appendChild(profileLink);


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

// V5.2.2 – initialize directory controls only on the directory page.
if (dnSearch && dnPeriod && dnCategory && dnReset && dnList && dnCount) {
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

}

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


/* V5.2.2 – Shared-data profile pages. */
function dnProfileId(person) {
    return normalizeText(person.ten).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function dnProfileHref(person) {
    return "danh-nhan-" + encodeURIComponent(dnProfileId(person)) + ".html";
}
function dnProfilePeriod(person) {
    return person.thoiKy === "Khác" ? "Thời kỳ khác" : person.thoiKy ? "Thời " + person.thoiKy : "Chưa có dữ liệu";
}
function dnProfileSetMeta(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("content", value);
}
function dnProfileSection(heading) {
    const section = createElement("section","dn-profile-panel");
    section.append(createElement("h2","",heading));
    return section;
}
function dnProfileSource(value) {
    const section = dnProfileSection("Nguồn tư liệu");
    const raw = String(value || "").trim();
    let link = null;
    try {
        const url = new URL(raw);
        if (url.protocol === "https:" || url.protocol === "http:") {
            link = createElement("a","dn-profile-source",raw);
            link.href = url.href; link.target = "_blank"; link.rel = "noopener noreferrer";
        }
    } catch { /* text source or missing URL */ }
    section.append(createElement("p","","Nguồn đang ghi trong hồ sơ:"));
    section.append(link || createElement("p","",raw || "Đang xác minh."));
    section.append(createElement("p","dn-profile-note","Nguồn và nội dung cần tiếp tục được đối chiếu khi sử dụng cho nghiên cứu."));
    return section;
}
function dnProfileRender() {
    const host = document.getElementById("dnProfile");
    if (!host) return;
    const id = new URLSearchParams(window.location.search).get("id");
    const matches = danhNhan.filter(person => dnProfileId(person) === id);
    const person = matches.length === 1 ? matches[0] : null;
    host.replaceChildren();

    if (!person) {
        document.title = "Không tìm thấy hồ sơ – Di sản Mộ Trạch";
        dnProfileSetMeta('meta[name="robots"]',"noindex, follow");
        const error = createElement("section","dn-profile-panel dn-profile-error");
        error.append(createElement("h1","","Không tìm thấy hồ sơ"));
        error.append(createElement("p","","Đường dẫn không hợp lệ hoặc hồ sơ đang được cập nhật."));
        const back = createElement("a","dn-profile-btn","← Trở về danh sách");
        back.href = "danh-nhan.html";
        error.append(back); host.append(error); return;
    }

    const canonical = new URL(dnProfileHref(person), "https://disanmotrach.com.vn/pages/").href;
    const title = person.ten + " – Danh nhân Mộ Trạch";
    const description = [person.chucDanh,person.moTa].filter(Boolean).join(". ");
    document.title = title;
    dnProfileSetMeta('meta[name="description"]',description);
    dnProfileSetMeta('meta[property="og:title"]',title);
    dnProfileSetMeta('meta[property="og:description"]',description);
    dnProfileSetMeta('meta[property="og:url"]',canonical);
    dnProfileSetMeta('meta[name="twitter:title"]',title);
    dnProfileSetMeta('meta[name="twitter:description"]',description);
    const link = document.createElement("link");
    link.rel = "canonical"; link.href = canonical; document.head.append(link);
    const crumb = document.getElementById("dnProfileCrumb");
    if (crumb) crumb.textContent = " / " + person.ten;

    // Heading and summary, without fabricated portrait.
    const hero = createElement("section","dn-profile-hero");
    const icon = createElement("div","dn-profile-emblem","📜"); icon.setAttribute("aria-hidden","true");
    const copy = createElement("div");
    copy.append(createElement("p","dn-profile-period",dnProfilePeriod(person)));
    copy.append(createElement("h1","",person.ten));
    if (person.chucDanh) copy.append(createElement("p","dn-profile-degree",person.chucDanh));
    if (person.moTa) copy.append(createElement("p","dn-profile-lead",person.moTa));
    hero.append(icon,copy);
    host.append(hero);

    const facts = createElement("dl","dn-profile-facts");
    const family = dnFamilyLinks[person.ten];
    const year = dnExamYear(person);
    const pairs = [["Thời kỳ",dnProfilePeriod(person)],["Nhóm hồ sơ",person.nhom === "tien-si" ? "Khoa bảng" : "Danh nhân lịch sử"]];
    if (year !== null) pairs.push(["Năm đỗ (theo hồ sơ)",String(year)]);
    if (family) pairs.push(["Chi, phái",family.chi]);
    pairs.forEach(([label,value]) => {
        const pair = createElement("div");
        pair.append(createElement("dt","",label), createElement("dd","",value));
        facts.append(pair);
    });
    host.append(facts);

    const columns = createElement("div","dn-profile-columns");
    const body = createElement("div","dn-profile-content");
    const bio = dnProfileSection("Tiểu sử và sự nghiệp");
    bio.append(createElement("p","",person.tieuSu || "Tư liệu đang được bổ sung."));
    body.append(bio,dnProfileSource(person.nguon));

    const side = createElement("aside","dn-profile-sidebar");
    const familySection = dnProfileSection("Dòng họ – Gia phả");
    if (family) {
        familySection.append(createElement("p","",family.chi));
        const fl = createElement("a","dn-profile-btn",family.nhaTho + " →");
        fl.href = "gia-pha.html?q=" + encodeURIComponent(family.nhaTho);
        familySection.append(fl);
        const related = danhNhan.filter(p => p !== person && dnFamilyLinks[p.ten]?.nhaTho === family.nhaTho);
        if (related.length) {
            familySection.append(createElement("h3","","Hồ sơ có cùng liên kết nhà thờ"));
            const list = createElement("ul","dn-profile-related");
            related.forEach(p => {
                const li = createElement("li"), a = createElement("a","",p.ten);
                a.href = dnProfileHref(p); li.append(a); list.append(li);
            });
            familySection.append(list);
        }
    } else if (dnProfileId(person) !== "vu-hon") {
        familySection.append(createElement("p","","Hồ sơ này chưa có liên kết gia phả được thiết lập."));
        const fl = createElement("a","dn-profile-btn","Tra cứu gia phả →"); fl.href = "gia-pha.html"; familySection.append(fl);
    }
    // V5.2.3: Explicitly distinguish existing family associations from
    // independently verified genealogical claims. Do not infer from surnames.
    if (family) {
        familySection.append(createElement("p","dn-profile-note","Liên kết theo danh mục gia phả hiện có; cần đối chiếu gia phả và tư liệu gốc khi nghiên cứu."));
    }
    if (dnProfileId(person) === "vu-hon") {
        const roots = createElement("a","dn-profile-link","Sơ đồ chi – phái Mộ Trạch →");
        roots.href = "gia-pha.html#gpTree";
        familySection.append(createElement("p","","Chuyên mục gia phả hiện giới thiệu Vũ Hồn là Đức Thần tổ; không xác định chi, phái cho hồ sơ này."),roots);
    }
    side.append(familySection);

    // Only one directly documented site relationship in the current website.
    // Other profiles retain the general heritage directory, with no assertion
    // of a historical connection to any specific monument.
    if (dnProfileId(person) === "vu-hon") {
        const site = dnProfileSection("Di tích liên quan");
        site.append(createElement("p","","Lăng Thần – Mộ cụ Vũ Hồn. Theo hồ sơ di tích hiện có của website."));
        const visit = createElement("a","dn-profile-btn","Xem di tích Lăng Thần →");
        visit.href = "detail.html?id=1";
        site.append(visit);
        side.append(site);
    }
    const resources = dnProfileSection("Khám phá tư liệu");
    const links = [["Di tích Mộ Trạch","heritage.html"],["Thư viện di sản số","thu-vien.html"],["Đóng góp hoặc đính chính tư liệu","lien-he.html"]];
    const resourcesList = createElement("ul","dn-profile-related");
    links.forEach(([label,href]) => {
        const li = createElement("li"), a = createElement("a","",label);
        a.href = href; li.append(a); resourcesList.append(li);
    });
    resources.append(resourcesList,createElement("p","dn-profile-note","Đây là các chuyên mục tra cứu chung; không khẳng định di tích trực tiếp gắn với danh nhân."));
    side.append(resources);
    columns.append(body,side); host.append(columns);

    const share = dnProfileSection("Chia sẻ hồ sơ");
    const field = createElement("input","dn-profile-url");
    field.type = "url"; field.readOnly = true; field.value = canonical; field.setAttribute("aria-label","Đường dẫn hồ sơ");
    const button = createElement("button","dn-profile-btn","Sao chép đường dẫn"); button.type = "button";
    const status = createElement("p","dn-profile-note"); status.setAttribute("role","status"); status.setAttribute("data-dn-copy-status","");
    button.setAttribute("data-dn-copy","");
    button.addEventListener("click",async () => {
        try {
            await navigator.clipboard.writeText(canonical);
            status.textContent = "Đã sao chép đường dẫn.";
        } catch {
            field.focus(); field.select();
            status.textContent = "Hãy nhấn Ctrl+C để sao chép đường dẫn đã chọn.";
        }
    });
    const row = createElement("div","dn-profile-share-row");
    row.append(field,button); share.append(row,status); host.append(share);
    const back = createElement("a","dn-profile-link","← Quay lại danh sách danh nhân");
    back.href = "danh-nhan.html"; host.append(back);
}

dnProfileRender();
